"use client";

/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * components/home/KodaCompetitiveHome.tsx
 *
 * Responsabilidade:
 * Renderizar a Home estratégica do Kings of Doom Command
 * Center, integrando identidade visual e inteligência
 * competitiva da KODA.
 *
 * Funcionalidades:
 * - apresenta o Hero principal do ecossistema Kings of Doom;
 * - integra KODA, King e a identidade visual K.O.D.;
 * - apresenta o panorama do pool competitivo;
 * - alterna entre as formações de K.O.D. e K.O.D.rec;
 * - exibe titulares e reservas sugeridos pela KODA;
 * - apresenta vagas competitivas e necessidades de recrutamento;
 * - resume os critérios de elegibilidade competitiva;
 * - mantém a decisão final das escalações com a liderança.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 20/09/2026
 *
 * Versão:
 * 1.1.0
 *
 * Status:
 * Em desenvolvimento
 * ==========================================================
 */

import Image from "next/image";
import Link from "next/link";

import { getCwlLeagueAsset } from "@/lib/cwl/cwl-league-assets";
import type { Clan } from "@/types/clan";

import type { CurrentWarResult } from "@/types/war";

import type {
  CwlRosterAllocation,
  CwlRosterSlot,
} from "@/lib/intelligence/cwl/allocate-cwl-roster";

import type { CwlCompetitiveEvidence } from "@/lib/intelligence/cwl/build-cwl-competitive-evidence";

import { rankCwlFallbackPlayers } from "@/lib/intelligence/cwl/rank-cwl-players";

import type { CwlEligibilityEvaluation } from "@/lib/intelligence/cwl/evaluate-cwl-eligibility";

type PlayerEvaluation = {
  evidence: CwlCompetitiveEvidence;

  eligibility: CwlEligibilityEvaluation;
};

type KodaCompetitiveHomeProps = {
  locale: string;

  clanSlug: "kod" | "kod-rec";

  clan: Clan;

  currentWar: CurrentWarResult;

  allocation: CwlRosterAllocation;

  evaluations: PlayerEvaluation[];

  summary: {
    totalPlayers: number;

    eligiblePlayers: number;

    provisionalPlayers: number;

    ineligiblePlayers: number;
  };
};

export function KodaCompetitiveHome({
  locale,

  clanSlug,

  clan,

  currentWar,

  allocation,

  evaluations,

  summary,
}: KodaCompetitiveHomeProps) {
  const isKod = clanSlug === "kod";

  const clanName = isKod ? "K.O.D." : "K.O.D.rec";

  const clanPresentation = isKod
    ? {
        title: "👑 Kings of Doom 👑",

        description:
          "Clã competitivo focado em guerras,\nCWL, push e evolução constante.",

        values: "★ Organização • Respeito • Compromisso ★",

        motto: "★ Veni • Vidi • Vici ★",
      }
    : {
        title: "👑 Kings of Doom Recruta 👑",

        description:
          "Clã competitivo focado em guerras,\nCWL, push e evolução constante.",

        values: "★ Organização • Respeito • Compromisso ★",

        motto: "★ Veni • Vidi • Vici ★",
      };

  const starters = isKod ? allocation.kod : allocation.kodRec;

  const reserves = isKod ? allocation.kodReserves : allocation.kodRecReserves;

  const startersFilled = countFilled(starters);

  const reservesFilled = countFilled(reserves);

  const starterOpen = starters.length - startersFilled;

  const reserveOpen = reserves.length - reservesFilled;

  const warClan = currentWar.available ? currentWar.war.clan : undefined;

  const warOpponent = currentWar.available
    ? currentWar.war.opponent
    : undefined;

  const hasCurrentWar = Boolean(warClan && warOpponent);

  const leagueAsset = getCwlLeagueAsset(clan.warLeague?.name);

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="relative isolate select-none overflow-hidden border-b border-slate-800 bg-slate-950">
        {/* Atmosfera geral */}

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(245,158,11,0.12),transparent_28%),radial-gradient(circle_at_16%_45%,rgba(127,29,29,0.12),transparent_30%),radial-gradient(circle_at_84%_45%,rgba(30,41,59,0.55),transparent_32%)]" />

        <div className="pointer-events-none absolute inset-0 opacity-[0.035]">
          <div className="h-full w-full bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:64px_64px]" />
        </div>

        <div className="relative mx-auto min-h-[680px] w-full overflow-hidden px-4 sm:min-h-[760px] sm:px-6 lg:min-h-[820px] lg:px-8">
          <div className="pointer-events-none absolute bottom-[-12px] left-[-112px] z-10 w-[330px] sm:bottom-[-18px] sm:left-[-70px] sm:w-[430px] lg:bottom-[-26px] lg:left-[-45px] lg:w-[560px] xl:left-0 xl:w-[620px]">
            <Image
              src="/koda-home.png"
              alt="KODA"
              width={900}
              height={1400}
              priority
              className="h-auto w-full object-contain drop-shadow-[0_0_32px_rgba(185,28,28,0.18)]"
            />
          </div>

          <div className="pointer-events-none absolute bottom-0 right-[-112px] z-10 w-[330px] sm:right-[-70px] sm:w-[430px] lg:bottom-[-2px] lg:right-[-45px] lg:w-[560px] xl:right-0 xl:w-[620px]">
            <Image
              src="/king-home.png"
              alt="King"
              width={900}
              height={1400}
              priority
              className="h-auto w-full object-contain drop-shadow-[0_0_32px_rgba(245,158,11,0.12)]"
            />
          </div>

          <div className="relative z-20 mx-auto flex min-h-[680px] max-w-3xl flex-col items-center justify-center py-16 text-center sm:min-h-[760px] lg:min-h-[820px]">
            <div className="relative z-20 flex flex-col items-center -translate-y-8 sm:translate-y-0 lg:-translate-y-10">
              <div className="-translate-y-20 rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-2 backdrop-blur-md sm:translate-y-0">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-amber-300 sm:text-xs">
                  Kings of Doom · Command Center
                </p>
              </div>

              <div className="relative mt-[-4px] flex h-[170px] w-[170px] -translate-y-8 items-center justify-center sm:mt-7 sm:h-[220px] sm:w-[220px] sm:translate-y-0 lg:h-[250px] lg:w-[250px]">
                <div className="absolute inset-0 animate-pulse rounded-full bg-amber-400/20 blur-[70px]" />

                <div className="absolute inset-2 rounded-full border border-amber-400/20 shadow-[0_0_70px_rgba(245,158,11,0.20)]" />

                <div className="absolute inset-6 rounded-full border border-slate-700/50" />

                <div className="absolute inset-10 rounded-full border border-slate-800/80" />

                <Image
                  src="/kod-logo.png"
                  alt="Kings of Doom"
                  width={260}
                  height={260}
                  priority
                  unoptimized
                  className="relative z-10 h-auto w-[145px] animate-[kodFloat_4s_ease-in-out_infinite] object-contain drop-shadow-[0_0_24px_rgba(245,158,11,0.35)] sm:w-[185px] lg:w-[205px]"
                />
              </div>
            </div>

            <div className="relative z-20 translate-y-12 sm:translate-y-0 lg:-translate-y-10">
              <p
                className="mt-7 text-[10px] font-black uppercase tracking-[0.38em] text-white sm:text-xs"
                style={{
                  WebkitTextStroke: "0.35px rgba(0,0,0,0.9)",

                  textShadow:
                    "0 1px 2px rgba(0,0,0,1), 0 2px 8px rgba(0,0,0,0.85)",
                }}
              >
                Força · Inteligência · Performance
              </p>

              <h1
                className="mt-4 max-w-3xl text-4xl font-black uppercase leading-[0.92] tracking-[-0.045em] text-white sm:text-6xl lg:text-7xl"
                style={{
                  WebkitTextStroke: "0.5px rgba(0,0,0,0.9)",

                  textShadow:
                    "0 2px 3px rgba(0,0,0,0.95), 0 4px 14px rgba(0,0,0,0.65)",
                }}
              >
                Dados vencem
                <span className="block text-amber-400">guerras.</span>
              </h1>

              <p
                className="mt-6 max-w-xl rounded-2xl border border-white/5 bg-slate-950/55 px-4 py-3 text-sm font-medium leading-6 text-white shadow-2xl backdrop-blur-md sm:px-5 sm:text-base sm:leading-7"
                style={{ textShadow: "0 1px 3px rgba(0,0,0,0.95)" }}
              >
                A força dos Kings of Doom encontra a inteligência da KODA para
                transformar dados competitivos em decisões de guerra.
              </p>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-40 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />
        </div>
      </section>

      <section className="border-b border-slate-800 bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-4 lg:grid-cols-2">
            {/* Guerra agora */}

            <div className="flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-amber-400">
                Guerra agora
              </p>

              {hasCurrentWar && warClan && warOpponent ? (
                <>
                  <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
                    <div className="min-w-0 text-center">
                      <img
                        src={warClan.badgeUrls.small}
                        alt=""
                        className="mx-auto mb-1.5 h-9 w-9 object-contain"
                      />

                      <p className="truncate text-base font-black text-white sm:text-lg">
                        {warClan.name}
                      </p>

                      <p className="mt-1 text-2xl font-black text-amber-400">
                        {warClan.stars} ★
                      </p>
                    </div>

                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-800 bg-slate-950 text-[10px] font-black uppercase text-slate-500">
                      VS
                    </div>

                    <div className="min-w-0 text-center">
                      <img
                        src={warOpponent.badgeUrls.small}
                        alt=""
                        className="mx-auto mb-1.5 h-9 w-9 object-contain"
                      />

                      <p className="truncate text-base font-black text-white sm:text-lg">
                        {warOpponent.name}
                      </p>

                      <p className="mt-1 text-2xl font-black text-amber-400">
                        {warOpponent.stars} ★
                      </p>
                    </div>
                  </div>

                  <div className="mt-auto grid grid-cols-3 divide-x divide-slate-800 border-t border-slate-800 pt-3 text-center">
                    <div className="px-2">
                      <p className="text-[9px] font-black uppercase tracking-wider text-slate-600">
                        Destruição
                      </p>

                      <p className="mt-1 text-xs font-black text-slate-300">
                        {warClan.destructionPercentage.toLocaleString("pt-BR", {
                          maximumFractionDigits: 2,
                        })}
                        %
                      </p>
                    </div>

                    <div className="px-2">
                      <p className="text-[9px] font-black uppercase tracking-wider text-slate-600">
                        Ataques
                      </p>

                      <p className="mt-1 text-xs font-black text-slate-300">
                        {warClan.attacks}
                      </p>
                    </div>

                    <div className="px-2">
                      <p className="text-[9px] font-black uppercase tracking-wider text-slate-600">
                        Guerra
                      </p>

                      <p className="mt-1 text-xs font-black text-slate-300">
                        {currentWar.available
                          ? `${currentWar.war.teamSize ?? "—"} x ${
                              currentWar.war.teamSize ?? "—"
                            }`
                          : "—"}
                      </p>
                    </div>
                  </div>
                </>
              ) : (
                <div className="mt-4 flex min-h-24 items-center justify-center rounded-xl border border-slate-800 bg-slate-950/40 px-4">
                  <p className="text-sm font-bold text-slate-500">
                    Nenhuma guerra disponível no momento.
                  </p>
                </div>
              )}
            </div>

            {/* Informações do clã */}

            <div className="flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <p className="text-[10px] font-black uppercase tracking-[0.25em] text-amber-400">
                    Informações do clã
                  </p>

                  <div className="shrink-0 rounded-lg border border-amber-400/20 bg-amber-400/5 px-3 py-1.5 text-xs font-black text-amber-400">
                    Nível {clan.clanLevel}
                  </div>
                </div>

                <div className="mt-2 grid flex-1 items-center gap-5 sm:grid-cols-[180px_minmax(0,1fr)]">
                  {/* Identidade do clã */}

                  <div className="flex min-w-0 flex-col items-center justify-center text-center sm:border-r sm:border-slate-800 sm:pr-5">
                    {clan.badgeUrls?.small && (
                      <img
                        src={clan.badgeUrls.small}
                        alt=""
                        className="mb-1 h-12 w-12 object-contain"
                      />
                    )}

                    <p className="whitespace-nowrap text-base font-black text-white sm:text-lg">
                      {clan.name}
                    </p>

                    <p className="mt-0.5 text-[11px] font-bold text-slate-500">
                      {clan.tag}
                    </p>
                  </div>

                  {/* Apresentação editorial */}

                  <div className="min-w-0 text-center">
                    <p className="text-xs font-black text-slate-100">
                      {clanPresentation.title}
                    </p>

                    <p className="mt-1 text-xs font-medium leading-5 text-slate-400 whitespace-pre-line">
                      {clanPresentation.description}
                    </p>

                    <p className="mt-1 text-xs font-bold text-slate-400">
                      {clanPresentation.values}
                    </p>

                    <p className="mt-1 text-xs font-black text-amber-400">
                      {clanPresentation.motto}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 divide-x divide-slate-800 border-t border-slate-800 pt-3 text-center">
                <div className="px-2">
                  <p className="text-[9px] font-black uppercase tracking-wider text-slate-600">
                    Membros
                  </p>

                  <p className="mt-1 text-xs font-black text-slate-300">
                    {clan.members}/50
                  </p>
                </div>

                <div className="px-2">
                  <p className="text-[9px] font-black uppercase tracking-wider text-slate-600">
                    Liga
                  </p>

                  <p className="mt-1 flex items-center justify-center gap-1 text-xs font-black text-slate-300">
                    {leagueAsset && (
                      <Image src={leagueAsset} alt="" width={20} height={20} className="shrink-0 object-contain" />
                    )}
                    <span className="min-w-0">{clan.warLeague?.name ?? "Indisponível"}</span>
                  </p>
                </div>

                <div className="px-2">
                  <p className="text-[9px] font-black uppercase tracking-wider text-slate-600">
                    Pontos
                  </p>

                  <p className="mt-1 text-xs font-black text-slate-300">
                    {clan.clanPoints.toLocaleString("pt-BR")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.25em] text-amber-400">
                Formação sugerida
              </p>

              <h2 className="mt-2 text-3xl font-black">
                Escalação competitiva
              </h2>

              <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400">
                O pool de K.O.D. e K.O.D.rec é analisado em conjunto. A
                associação atual do jogador a um dos clãs não garante posição na
                formação sugerida.
              </p>
            </div>
          </div>

          <div className="relative mt-8 overflow-hidden rounded-3xl border border-amber-400/25 bg-slate-900/60 p-5 shadow-[0_0_40px_rgba(251,191,36,0.06)] sm:p-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/70 to-transparent"
            />

            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">
                  Formação KODA
                </p>

                <h3 className="mt-2 text-2xl font-black text-white">
                  {clanName}
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                <SmallMetric label="Titulares" value={`${startersFilled}/15`} />

                <SmallMetric label="Reservas" value={`${reservesFilled}/3`} />

                <SmallMetric label="Vagas" value={starterOpen + reserveOpen} />
              </div>
            </div>

            <div className="mt-8">
              <SectionHeading
                eyebrow="Formação principal"
                title="Titulares"
                counter={`${startersFilled}/15`}
              />

              <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {starters.map((slot) => (
                  <PlayerSlot
                    key={`${slot.clan}-starter-${slot.slot}`}
                    slot={slot}
                    locale={locale}
                    clanSlug={clanSlug}
                  />
                ))}
              </div>
            </div>

            <div className="mt-10 border-t border-slate-800 pt-8">
              <SectionHeading
                eyebrow="Banco competitivo"
                title="Reservas"
                counter={`${reservesFilled}/3`}
              />

              <div className="mt-4 grid gap-3 md:grid-cols-3">
                {reserves.map((slot) => (
                  <PlayerSlot
                    key={`${slot.clan}-reserve-${slot.slot}`}
                    slot={slot}
                    reserve
                    locale={locale}
                    clanSlug={clanSlug}
                  />
                ))}
              </div>
            </div>
          </div>

          <UnallocatedPlayers
            locale={locale}
            clanSlug={clanSlug}
            evaluations={evaluations}
            eligiblePlayers={allocation.unallocatedEligiblePlayers}
          />
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-6">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-amber-400">
                Critérios KODA
              </p>

              <h2 className="mt-2 text-2xl font-black">
                Elegibilidade competitiva
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                A elegibilidade é avaliada antes da classificação. Um desempenho
                forte em um indicador não compensa a reprovação em outro
                critério obrigatório.
              </p>

              <div className="mt-6 space-y-3">
                <Criterion title="Atividade competitiva" value="12+ ataques" />

                <Criterion
                  title="Comprometimento"
                  value="90%+ dos ataques disponíveis"
                />

                <Criterion title="Média de estrelas" value="2,60+" />

                <Criterion title="Destruição média" value="90%+" />

                <Criterion title="Taxa de PT" value="80%+" />
              </div>

              <p className="mt-5 text-xs leading-5 text-slate-500">
                Janela competitiva móvel de 30 dias. Na configuração atual, CWL
                e guerras normais compõem as evidências.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-6">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-amber-400">
                Necessidade competitiva
              </p>

              <h2 className="mt-2 text-2xl font-black">Recrutamento</h2>

              <div className="mt-6">
                <p className="text-5xl font-black text-white">
                  {allocation.summary.recruitmentNeed}
                </p>

                <p className="mt-2 text-sm font-bold text-slate-400">
                  vagas titulares sem jogador elegível
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3">
                <SmallMetric
                  label="K.O.D."
                  value={`${allocation.summary.kodOpen} abertas`}
                />

                <SmallMetric
                  label="K.O.D.rec"
                  value={`${allocation.summary.kodRecOpen} abertas`}
                />
              </div>

              <p className="mt-6 text-sm leading-6 text-slate-400">
                A KODA não completa a escalação artificialmente. Quando o pool
                não possui jogadores elegíveis suficientes, a posição permanece
                aberta e se torna uma necessidade objetiva de recrutamento.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-3xl border border-slate-800 bg-slate-900/30 p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">
                  Universo analisado
                </p>

                <p className="mt-2 font-bold text-slate-300">
                  {evaluations.length} jogadores com evidência competitiva
                </p>
              </div>

              <p className="max-w-xl text-xs leading-5 text-slate-500 sm:text-right">
                A classificação apresentada é uma ferramenta de apoio à decisão.
                A definição final das escalações permanece com a liderança Kings
                of Doom.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

const eligibilityCriterionLabels = {
  activity: "Ataques válidos",
  reliability: "Utilização dos ataques",
  averageStars: "Média de estrelas",
  averageDestruction: "Destruição média",
  tripleRate: "Taxa de PT",
};

function UnallocatedPlayers({
  locale,
  clanSlug,
  evaluations,
  eligiblePlayers,
}: {
  locale: string;
  clanSlug: "kod" | "kod-rec";
  evaluations: PlayerEvaluation[];
  eligiblePlayers: CwlRosterAllocation["unallocatedEligiblePlayers"];
}) {
  const eligibleRanks = new Map(eligiblePlayers.map(player => [player.playerTag, player.rank]));
  const fallbackRanks = new Map(
    rankCwlFallbackPlayers(evaluations.map(({ evidence }) => evidence))
      .map(player => [player.playerTag, player.rank]),
  );
  const reviewGroup = ({ eligibility }: PlayerEvaluation) => {
    if (eligibleRanks.has(eligibility.playerTag)) return 0;
    if (eligibility.summary.attacksUsed === 0) return 3;
    return eligibility.criteria.activity.passed ? 1 : 2;
  };
  const players = evaluations
    .filter(({ eligibility }) => eligibility.status !== "eligible" || eligibleRanks.has(eligibility.playerTag))
    .sort((a, b) => {
      const aTag = a.eligibility.playerTag;
      const bTag = b.eligibility.playerTag;
      return reviewGroup(a) - reviewGroup(b) ||
        (eligibleRanks.get(aTag) ?? fallbackRanks.get(aTag) ?? 0) -
          (eligibleRanks.get(bTag) ?? fallbackRanks.get(bTag) ?? 0);
    });
  const percentage = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 });
  const decimal = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });

  return (
    <details className="relative mt-6 overflow-hidden rounded-3xl border border-amber-400/25 bg-slate-900/60 shadow-[0_0_40px_rgba(251,191,36,0.06)]">
      <summary className="cursor-pointer px-5 py-4 text-lg font-bold text-white sm:px-7">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/70 to-transparent"
        />
        <span id="unallocated-players">Fora da escalação sugerida</span>{" "}
        <span className="text-sm text-amber-400">({players.length})</span>
      </summary>
      <div className="space-y-3 px-5 pb-5 sm:px-7 sm:pb-7">
        <p className="text-sm text-slate-400">
          Ordem sugerida para preencher vagas de K.O.D. e K.O.D.rec. Primeiro vêm os elegíveis sem vaga, depois os candidatos com amostra suficiente, os de amostra insuficiente e os sem ataques válidos. Dentro de cada grupo, vale a ordem competitiva da KODA. A liderança decide a convocação.
        </p>
        {players.length === 0 && (
          <p className="text-sm text-slate-400">Nenhum jogador com evidência ficou sem vaga nesta janela.</p>
        )}
        <ol className="space-y-2">
          {players.map(({ eligibility }, index) => {
            const { playerTag, playerName, status, summary, criteria, failedCriteria } = eligibility;
            const rank = eligibleRanks.get(playerTag);
            const href = `/${locale}/cwl/${clanSlug}/jogadores/${encodeURIComponent(playerTag.replace(/^#/, ""))}`;

            return (
              <li key={playerTag} className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-bold text-white">
                      {summary.attacksUsed > 0 && <span className="mr-2 text-amber-400">{index + 1}º</span>}
                      {playerName ?? playerTag}
                    </p>
                    <p className="text-xs text-slate-400">
                      {status === "eligible" ? `Elegível sem vaga · #${rank}` :
                        summary.attacksUsed === 0 ? "Sem ataques válidos para recomendar" :
                        !criteria.activity.passed ? "Amostra insuficiente · avaliar com cautela" : "Abaixo da régua · convocação excepcional"}
                    </p>
                  </div>
                  <Link href={href} className="text-sm font-semibold text-amber-400 hover:underline">
                    Análise completa<span className="sr-only"> de {playerName ?? playerTag}</span>
                  </Link>
                </div>
                <p className="mt-3 text-sm text-slate-300">
                  Ataques {summary.attacksUsed}/{summary.attacksAvailable} · Utilização {percentage.format(summary.reliabilityRate)} · PT {percentage.format(summary.tripleRate)} · Estrelas {decimal.format(summary.averageStars)} · Destruição {percentage.format(summary.averageDestruction / 100)}
                </p>
                {failedCriteria.length > 0 && (
                  <ul className="mt-2 space-y-1 text-xs text-slate-400">
                    {failedCriteria.map(key => {
                      const { value, required } = criteria[key];
                      const format = (n: number) => key === "averageDestruction" ? percentage.format(n / 100) :
                        key === "reliability" || key === "tripleRate" ? percentage.format(n) : decimal.format(n);
                      return <li key={key}>{eligibilityCriterionLabels[key]} · {format(value)} de {format(required)} exigidos</li>;
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </details>
  );
}

function PlayerSlot({
  slot,
  reserve = false,
  locale,
  clanSlug,
}: {
  slot: CwlRosterSlot;
  reserve?: boolean;
  locale: string;
  clanSlug: "kod" | "kod-rec";
}) {
  const player = slot.player;

  if (!player) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/5 text-sm font-black text-amber-400">
            #{String(slot.globalPosition).padStart(2, "0")}
          </div>

          <div className="min-w-0 flex-1">
            <p className="font-black text-slate-500">
              {reserve ? "Reserva em aberto" : "Vaga competitiva aberta"}
            </p>
            <p className="mt-2 text-xs leading-5 text-slate-600">
              Nenhum jogador elegível disponível para esta posição.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const playerHref = `/${locale}/cwl/${clanSlug}/jogadores/${encodeURIComponent(
    player.playerTag.replace("#", ""),
  )}`;

  return (
    <Link
      href={playerHref}
      className="block rounded-2xl border border-amber-400/25 bg-slate-950/80 p-4 transition hover:border-amber-400/50 hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
      aria-label={`Ver análise completa de ${player.playerName ?? player.playerTag}`}
    >
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/5 text-sm font-black text-amber-400">
          #{String(slot.globalPosition).padStart(2, "0")}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3">
            <p className="truncate font-black text-white">
              {player.playerName ?? player.playerTag}
            </p>

            <span className="shrink-0 text-xs font-black text-amber-400">
              Análise completa →
            </span>
          </div>

          <p className="mt-1 truncate text-xs text-slate-500">
            {player.playerTag}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            <span className="font-black text-slate-300">
              🎯 {(player.metrics.tripleRate * 100).toFixed(1)}%
            </span>
            <span className="font-black text-slate-300">
              ★ {player.metrics.averageStars.toFixed(2)}
            </span>
            <span className="font-black text-slate-300">
              💥 {player.metrics.averageDestruction.toFixed(1)}%
            </span>
            <span className="font-black text-slate-300">
              ⚔ {player.metrics.attacksUsed}/{player.metrics.attacksAvailable}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

function SmallMetric({
  label,

  value,
}: {
  label: string;

  value: string | number;
}) {
  return (
    <div className="min-w-28 rounded-xl border border-slate-800 bg-slate-950 px-4 py-3">
      <p className="text-[10px] font-black uppercase tracking-wider text-slate-500">
        {label}
      </p>

      <p className="mt-1 text-lg font-black text-white">{value}</p>
    </div>
  );
}

function SectionHeading({
  eyebrow,

  title,

  counter,
}: {
  eyebrow: string;

  title: string;

  counter: string;
}) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">
          {eyebrow}
        </p>

        <h3 className="mt-1 text-xl font-black text-white">{title}</h3>
      </div>

      <p className="text-sm font-black text-slate-500">{counter}</p>
    </div>
  );
}

function Criterion({ title, value }: { title: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3">
      <span className="text-sm font-bold text-slate-300">{title}</span>

      <span className="text-sm font-black text-amber-400 max-sm:text-right">{value}</span>
    </div>
  );
}

function countFilled(slots: CwlRosterSlot[]): number {
  return slots.filter((slot) => slot.status === "filled").length;
}
