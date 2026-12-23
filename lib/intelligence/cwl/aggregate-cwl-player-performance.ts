/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * lib/intelligence/cwl/aggregate-cwl-player-performance.ts
 *
 * Responsabilidade:
 * Agregar a evidência competitiva contextual dos ataques
 * de cada jogador sem produzir ranking ou pontuação.
 *
 * Princípios:
 *
 * - preservar separadamente resultado e contexto;
 * - não atribuir pesos arbitrários;
 * - não transformar contexto em bônus ou penalidade;
 * - manter CWL e guerra normal identificáveis;
 * - ataques contra vilas já fechadas continuam sendo analisados;
 * - recuperações preservam a quantidade de falhas anteriores;
 * - uma mesma falha histórica não deve ser contada novamente
 *   apenas porque a vila recebeu ataques posteriores;
 * - produzir evidência explicável para a camada de ranking.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 30/09/2026
 *
 * Versão:
 * 0.3.0
 *
 * Status:
 * Em desenvolvimento
 * ==========================================================
 */

import type {
  CompetitiveAttackEvidence,
  CwlCompetitiveEvidence,
} from "./build-cwl-competitive-evidence";

export type CwlPlayerPerformanceAggregate = {
  playerTag: string;
  playerName: string | null;

  activity: {
    attacksUsed: number;
    attacksAvailable: number;
    attacksMissed: number;
    reliabilityRate: number;
  };

  execution: {
    stars: number;
    triples: number;

    tripleRate: number;
    averageStars: number;
    averageDestruction: number;
  };

  sources: {
    cwl: {
      attacks: number;
    };

    regularWar: {
      attacks: number;
    };
  };

  matchup: {
    townHall: {
      harder: number;
      equivalent: number;
      easierConstrained: number;
      easierOptional: number;
    };

    mapPosition: {
      higherTarget: number;
      similarPosition: number;
      lowerTarget: number;
    };
  };

  contextualExecution: {
    harder: {
      attacks: number;
      triples: number;
      starsAdded: number;
    };

    equivalent: {
      attacks: number;
      triples: number;
      starsAdded: number;
    };

    easierConstrained: {
      attacks: number;
      triples: number;
      starsAdded: number;
    };

    easierOptional: {
      attacks: number;
      triples: number;
      starsAdded: number;
    };
  };

  closure: {
    firstAttempt: number;
    cleanup: number;
    alreadyClosed: number;

    basesClosed: number;

    /**
     * Quantidade de ataques que recuperaram uma vila
     * após pelo menos uma tentativa anterior sem 3 estrelas.
     */
    recoveredPreviousFailures: number;

    /**
     * Quantidade de tentativas anteriores registradas
     * nos ataques de fechamento/recuperação analisados.
     */
    totalPreviousAttempts: number;

    /**
     * Quantidade de falhas anteriores efetivamente observadas
     * nos ataques de fechamento/recuperação.
     *
     * Esta métrica não conta novamente o mesmo histórico
     * apenas porque a vila recebeu ataques posteriores.
     */
    totalPreviousFailedAttempts: number;

    cleanupAttacks: number;

    cleanupBasesClosed: number;

    cleanupStarsAdded: number;

    cleanupDestructionImprovement: number;

    /**
     * Quantidade de falhas anteriores acumuladas
     * especificamente nas recuperações realizadas pelo jogador.
     */
    recoveryPreviousFailedAttempts: number;

    /**
     * Maior dificuldade histórica encontrada em uma recuperação.
     */
    hardestRecovery: {
      previousFailedAttempts: number;
      previousAttempts: number;
      bestPreviousStars: number;
      bestPreviousDestruction: number;
    } | null;
  };

  contribution: {
    starsAdded: number;
    destructionImprovement: number;

    attacksAddingStars: number;
    attacksImprovingDestruction: number;

    attacksOnAlreadyClosedTargets: number;
    avoidableAlreadyClosedTargetAttacks: number;
  };
};

function percentage(numerator: number, denominator: number): number {
  if (denominator === 0) {
    return 0;
  }

  return (numerator / denominator) * 100;
}

function average(values: number[]): number {
  if (values.length === 0) {
    return 0;
  }

  return values.reduce((total, value) => total + value, 0) / values.length;
}

function countAttacks(
  attacks: CompetitiveAttackEvidence[],
  predicate: (attack: CompetitiveAttackEvidence) => boolean,
): number {
  return attacks.filter(predicate).length;
}

function aggregateContextualExecution(
  attacks: CompetitiveAttackEvidence[],
  classification:
    | "harder"
    | "equivalent"
    | "easier_constrained"
    | "easier_optional",
): {
  attacks: number;
  triples: number;
  starsAdded: number;
} {
  const contextualAttacks = attacks.filter(
    (attack) => attack.evaluation.difficulty.classification === classification,
  );

  return {
    attacks: contextualAttacks.length,

    triples: contextualAttacks.filter(
      (attack) => attack.evaluation.result.isTriple,
    ).length,

    starsAdded: contextualAttacks.reduce(
      (total, attack) => total + attack.evaluation.impact.starsAdded,
      0,
    ),
  };
}

/**
 * Recuperações são ataques que:
 *
 * - ocorreram depois de pelo menos uma tentativa;
 * - tiveram pelo menos uma tentativa anterior sem 3 estrelas;
 * - conseguiram fechar a vila com 3 estrelas.
 *
 * A existência de outras vilas abertas não participa dessa
 * definição. Portanto, a recuperação continua válida quando
 * openTargets === 0.
 */
function isRecoveryAttack(attack: CompetitiveAttackEvidence): boolean {
  return (
    attack.evaluation.result.isTriple &&
    attack.evaluation.closure.previousFailedAttempts > 0
  );
}

/**
 * Retorna a recuperação mais difícil observada.
 *
 * Critérios, em ordem:
 *
 * 1. maior quantidade de falhas anteriores;
 * 2. maior quantidade de tentativas anteriores;
 * 3. menor melhor resultado anterior em estrelas;
 * 4. menor melhor resultado anterior em destruição.
 *
 * Quanto mais falhas e tentativas foram necessárias antes
 * do fechamento, maior é a dificuldade histórica observada.
 */
function getHardestRecovery(
  attacks: CompetitiveAttackEvidence[],
): CwlPlayerPerformanceAggregate["closure"]["hardestRecovery"] {
  const recoveryAttacks = attacks.filter(isRecoveryAttack);

  if (recoveryAttacks.length === 0) {
    return null;
  }

  const hardest = [...recoveryAttacks].sort((a, b) => {
    const failedAttemptsDifference =
      b.evaluation.closure.previousFailedAttempts -
      a.evaluation.closure.previousFailedAttempts;

    if (failedAttemptsDifference !== 0) {
      return failedAttemptsDifference;
    }

    const previousAttemptsDifference =
      b.evaluation.closure.previousAttempts -
      a.evaluation.closure.previousAttempts;

    if (previousAttemptsDifference !== 0) {
      return previousAttemptsDifference;
    }

    const previousStarsDifference =
      a.evaluation.closure.bestPreviousStars -
      b.evaluation.closure.bestPreviousStars;

    if (previousStarsDifference !== 0) {
      return previousStarsDifference;
    }

    return (
      a.evaluation.closure.bestPreviousDestruction -
      b.evaluation.closure.bestPreviousDestruction
    );
  })[0];

  return {
    previousFailedAttempts: hardest.evaluation.closure.previousFailedAttempts,

    previousAttempts: hardest.evaluation.closure.previousAttempts,

    bestPreviousStars: hardest.evaluation.closure.bestPreviousStars,

    bestPreviousDestruction: hardest.evaluation.closure.bestPreviousDestruction,
  };
}

export function aggregateCwlPlayerPerformance(
  evidence: CwlCompetitiveEvidence,
): CwlPlayerPerformanceAggregate {
  const attacks = evidence.attacks;

  const triples = countAttacks(
    attacks,
    (attack) => attack.evaluation.result.isTriple,
  );

  const stars = attacks.reduce(
    (total, attack) => total + attack.evaluation.result.stars,
    0,
  );

  const cleanupAttacks = attacks.filter(
    (attack) => attack.evaluation.closure.classification === "cleanup",
  );

  /**
   * Ataques que efetivamente fecharam a vila
   * depois de ela já possuir tentativas anteriores.
   */
  const recoveryAttacks = attacks.filter(isRecoveryAttack);

  const cleanupBasesClosed = countAttacks(
    cleanupAttacks,
    (attack) => attack.evaluation.closure.closedByCurrentAttack,
  );

  /**
   * Histórico anterior só é agregado para ataques
   * que realmente representam uma tentativa de fechamento
   * após histórico prévio.
   *
   * Isso evita contar repetidamente o mesmo histórico
   * quando uma vila já fechada recebe novos ataques.
   */
  const historicalClosureAttacks = attacks.filter(
    (attack) =>
      attack.evaluation.closure.previousAttempts > 0 &&
      attack.evaluation.closure.classification !== "already_closed",
  );

  const totalPreviousAttempts = historicalClosureAttacks.reduce(
    (total, attack) => total + attack.evaluation.closure.previousAttempts,
    0,
  );

  const totalPreviousFailedAttempts = historicalClosureAttacks.reduce(
    (total, attack) => total + attack.evaluation.closure.previousFailedAttempts,
    0,
  );

  /**
   * Aqui contamos somente a dificuldade histórica
   * encontrada nas recuperações efetivamente realizadas.
   *
   * Exemplo:
   *
   * Vila:
   * 1★ → 2★ → 3★
   *
   * A recuperação representa 2 falhas anteriores.
   * Esse "2" não será somado novamente por ataques
   * posteriores contra a vila já fechada.
   */
  const recoveryPreviousFailedAttempts = recoveryAttacks.reduce(
    (total, attack) => total + attack.evaluation.closure.previousFailedAttempts,
    0,
  );

  const cleanupStarsAdded = cleanupAttacks.reduce(
    (total, attack) => total + attack.evaluation.impact.starsAdded,
    0,
  );

  const cleanupDestructionImprovement = cleanupAttacks.reduce(
    (total, attack) => total + attack.evaluation.impact.destructionImprovement,
    0,
  );

  return {
    playerTag: evidence.playerTag,

    playerName: evidence.playerName,

    activity: {
      attacksUsed: evidence.total.attacksUsed,

      attacksAvailable: evidence.total.attacksAvailable,

      attacksMissed: evidence.total.attacksMissed,

      reliabilityRate: percentage(
        evidence.total.attacksUsed,
        evidence.total.attacksAvailable,
      ),
    },

    execution: {
      stars,

      triples,

      tripleRate: percentage(triples, attacks.length),

      averageStars: average(
        attacks.map((attack) => attack.evaluation.result.stars),
      ),

      averageDestruction: average(
        attacks.map((attack) => attack.evaluation.result.destruction),
      ),
    },

    sources: {
      cwl: {
        attacks: countAttacks(attacks, (attack) => attack.source === "cwl"),
      },

      regularWar: {
        attacks: countAttacks(
          attacks,
          (attack) => attack.source === "regular_war",
        ),
      },
    },

    matchup: {
      townHall: {
        harder: countAttacks(
          attacks,
          (attack) => attack.evaluation.difficulty.classification === "harder",
        ),

        equivalent: countAttacks(
          attacks,
          (attack) =>
            attack.evaluation.difficulty.classification === "equivalent",
        ),

        easierConstrained: countAttacks(
          attacks,
          (attack) =>
            attack.evaluation.difficulty.classification ===
            "easier_constrained",
        ),

        easierOptional: countAttacks(
          attacks,
          (attack) =>
            attack.evaluation.difficulty.classification === "easier_optional",
        ),
      },

      mapPosition: {
        higherTarget: countAttacks(
          attacks,
          (attack) =>
            attack.evaluation.difficulty.mapPositionContext === "higher_target",
        ),

        similarPosition: countAttacks(
          attacks,
          (attack) =>
            attack.evaluation.difficulty.mapPositionContext ===
            "similar_position",
        ),

        lowerTarget: countAttacks(
          attacks,
          (attack) =>
            attack.evaluation.difficulty.mapPositionContext === "lower_target",
        ),
      },
    },

    contextualExecution: {
      harder: aggregateContextualExecution(attacks, "harder"),

      equivalent: aggregateContextualExecution(attacks, "equivalent"),

      easierConstrained: aggregateContextualExecution(
        attacks,
        "easier_constrained",
      ),

      easierOptional: aggregateContextualExecution(attacks, "easier_optional"),
    },

    closure: {
      firstAttempt: countAttacks(
        attacks,
        (attack) =>
          attack.evaluation.closure.classification === "first_attempt",
      ),

      cleanup: cleanupAttacks.length,

      alreadyClosed: countAttacks(
        attacks,
        (attack) =>
          attack.evaluation.closure.classification === "already_closed",
      ),

      basesClosed: countAttacks(
        attacks,
        (attack) => attack.evaluation.closure.closedByCurrentAttack,
      ),

      recoveredPreviousFailures: recoveryAttacks.length,

      totalPreviousAttempts,

      totalPreviousFailedAttempts,

      cleanupAttacks: cleanupAttacks.length,

      cleanupBasesClosed,

      cleanupStarsAdded,

      cleanupDestructionImprovement,

      recoveryPreviousFailedAttempts,

      hardestRecovery: getHardestRecovery(attacks),
    },

    contribution: {
      starsAdded: attacks.reduce(
        (total, attack) => total + attack.evaluation.impact.starsAdded,
        0,
      ),

      destructionImprovement: attacks.reduce(
        (total, attack) =>
          total + attack.evaluation.impact.destructionImprovement,
        0,
      ),

      attacksAddingStars: countAttacks(
        attacks,
        (attack) => attack.evaluation.impact.starsAdded > 0,
      ),

      attacksImprovingDestruction: countAttacks(
        attacks,
        (attack) => attack.evaluation.impact.destructionImprovement > 0,
      ),

      attacksOnAlreadyClosedTargets: countAttacks(
        attacks,
        (attack) => attack.evaluation.impact.attackedAlreadyClosedTarget,
      ),

      avoidableAlreadyClosedTargetAttacks: countAttacks(
        attacks,
        (attack) =>
          attack.evaluation.impact.attackedAlreadyClosedTarget &&
          attack.evaluation.battlefield.openTargets > 0,
      ),
    },
  };
}
