/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * lib/intelligence/cwl/evaluate-cwl-attack.ts
 *
 * Responsabilidade:
 * Avaliar competitivamente um ataque a partir do contexto
 * reconstruído imediatamente antes de sua realização.
 *
 * Princípios:
 *
 * - resultado e contexto são avaliados separadamente;
 * - atacar cedo ou tarde não gera bônus ou penalidade;
 * - atacar abaixo não é automaticamente penalizado;
 * - a liberdade real de escolha precisa ser considerada;
 * - limpezas e fechamentos preservam seu contexto;
 * - ataques contra vilas já fechadas continuam sendo
 *   analisados normalmente;
 * - recuperação de falhas anteriores é identificada
 *   independentemente de existirem outras vilas abertas;
 * - utilizar posição de mapa como refinamento contextual;
 * - manter CV como indicador estrutural primário;
 * - este módulo não calcula a classificação final do jogador.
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

import type { CwlAttackContext } from "./build-cwl-attack-context";

export type CwlAttackDifficulty =
  | "harder"
  | "equivalent"
  | "easier_constrained"
  | "easier_optional";

export type CwlAttackClosure = "first_attempt" | "cleanup" | "already_closed";

export type CwlAttackEvaluation = {
  attackerTag: string;

  source: CwlAttackContext["source"];

  attackOrder: number;

  result: {
    stars: number;
    destruction: number;
    isTriple: boolean;
  };

  impact: {
    previousStars: number;
    previousDestruction: number;

    starsAdded: number;
    destructionImprovement: number;

    closedByCurrentAttack: boolean;
    attackedAlreadyClosedTarget: boolean;
  };

  difficulty: {
    classification: CwlAttackDifficulty;

    townHallDifference: number;

    mapPositionDifference: number;

    mapPositionContext: "higher_target" | "similar_position" | "lower_target";

    compatibleTargetsAvailable: number;
    harderTargetsAvailable: number;
    easierTargetsAvailable: number;

    hadEquivalentAlternative: boolean;
  };

  closure: {
    classification: CwlAttackClosure;

    previousAttempts: number;

    closedByCurrentAttack: boolean;

    recoveredPreviousFailure: boolean;

    /**
     * Quantidade de ataques anteriores que não conseguiram
     * fechar a vila com 3 estrelas.
     */
    previousFailedAttempts: number;

    /**
     * Melhor resultado registrado antes do ataque atual.
     */
    bestPreviousStars: number;

    bestPreviousDestruction: number;
  };

  battlefield: {
    openTargets: number;
    closedTargets: number;
  };
};

function classifyDifficulty(context: CwlAttackContext): CwlAttackDifficulty {
  const { selectedTargetDifficulty, compatibleTargets } =
    context.battlefieldBeforeAttack;

  if (selectedTargetDifficulty === "harder") {
    return "harder";
  }

  if (selectedTargetDifficulty === "equivalent") {
    return "equivalent";
  }

  /**
   * Atacar abaixo não representa automaticamente uma escolha
   * competitivamente mais fácil.
   *
   * Se não existia nenhum alvo aberto do mesmo CV do atacante,
   * tratamos a escolha como condicionada pelo estado do campo.
   */
  if (compatibleTargets === 0) {
    return "easier_constrained";
  }

  return "easier_optional";
}

function classifyMapPosition(
  context: CwlAttackContext,
): "higher_target" | "similar_position" | "lower_target" {
  const difference = context.matchup.mapPositionDifference;

  /**
   * A posição de mapa é utilizada como refinamento contextual,
   * nunca como substituta do nível de Centro de Vila.
   *
   * Diferenças pequenas são tratadas como posições comparáveis
   * para evitar atribuir significado excessivo a uma variação
   * mínima dentro da escalação.
   */
  if (Math.abs(difference) <= 2) {
    return "similar_position";
  }

  if (difference > 2) {
    return "higher_target";
  }

  return "lower_target";
}

function classifyClosure(context: CwlAttackContext): CwlAttackClosure {
  if (context.impact.attackedAlreadyClosedTarget) {
    return "already_closed";
  }

  if (context.targetBeforeAttack.previousAttempts > 0) {
    return "cleanup";
  }

  return "first_attempt";
}

/**
 * Conta quantas tentativas anteriores não conseguiram
 * fechar a vila com 3 estrelas.
 *
 * Importante:
 *
 * - 3 estrelas = vila fechada;
 * - 0, 1 ou 2 estrelas = tentativa que não fechou a vila;
 * - o cálculo é feito sobre o histórico da própria vila;
 * - o estado geral do campo não interfere;
 * - openTargets = 0 não elimina essa evidência.
 */
function countPreviousFailedAttempts(context: CwlAttackContext): number {
  return context.targetBeforeAttack.previousAttacks.filter(
    (attack) => attack.stars < 3,
  ).length;
}

export function evaluateCwlAttack(
  context: CwlAttackContext,
): CwlAttackEvaluation {
  const isTriple = context.result.stars === 3;

  const closureClassification = classifyClosure(context);

  const previousStars =
    context.targetBeforeAttack.bestPreviousResult?.stars ?? 0;

  const previousDestruction =
    context.targetBeforeAttack.bestPreviousResult?.destruction ?? 0;

  const previousFailedAttempts = countPreviousFailedAttempts(context);

  const starsAdded = Math.max(0, context.result.stars - previousStars);

  const destructionImprovement =
    context.result.stars === previousStars
      ? Math.max(0, context.result.destruction - previousDestruction)
      : 0;

  /**
   * Recuperação de falha:
   *
   * O jogador atual conseguiu 3 estrelas
   * em uma vila que possuía pelo menos
   * uma tentativa anterior sem 3 estrelas.
   *
   * Isso independe de existirem outras
   * vilas abertas no campo.
   */
  const recoveredPreviousFailure = isTriple && previousFailedAttempts > 0;

  return {
    attackerTag: context.attacker.tag,

    source: context.source,

    attackOrder: context.attackOrder,

    result: {
      stars: context.result.stars,

      destruction: context.result.destruction,

      isTriple,
    },

    impact: {
      previousStars,

      previousDestruction,

      starsAdded,

      destructionImprovement,

      closedByCurrentAttack: context.impact.closedByCurrentAttack,

      attackedAlreadyClosedTarget: context.impact.attackedAlreadyClosedTarget,
    },

    difficulty: {
      classification: classifyDifficulty(context),

      townHallDifference: context.matchup.townHallDifference,

      mapPositionDifference: context.matchup.mapPositionDifference,

      mapPositionContext: classifyMapPosition(context),

      compatibleTargetsAvailable:
        context.battlefieldBeforeAttack.compatibleTargets,

      harderTargetsAvailable: context.battlefieldBeforeAttack.harderTargets,

      easierTargetsAvailable: context.battlefieldBeforeAttack.easierTargets,

      hadEquivalentAlternative:
        context.battlefieldBeforeAttack.compatibleTargets > 0,
    },

    closure: {
      classification: closureClassification,

      previousAttempts: context.targetBeforeAttack.previousAttempts,

      closedByCurrentAttack: context.impact.closedByCurrentAttack,

      recoveredPreviousFailure,

      previousFailedAttempts,

      bestPreviousStars: previousStars,

      bestPreviousDestruction: previousDestruction,
    },

    battlefield: {
      openTargets: context.battlefieldBeforeAttack.openTargets,

      closedTargets: context.battlefieldBeforeAttack.closedTargets,
    },
  };
}
