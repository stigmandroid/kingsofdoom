/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * app/[locale]/members/[clan]/[playerTag]/page.tsx
 *
 * Responsabilidade:
 * Renderizar o perfil individual de um jogador pertencente
 * ao clã selecionado.
 *
 * A página apresenta:
 * • identidade atual do jogador;
 * • dados competitivos atuais;
 * • atividade recente da temporada;
 * • heróis da Vila Principal;
 * • equipamentos atualmente utilizados;
 * • Liga de Troféus e contribuição estimada ao clã.
 *
 * Futuras evoluções:
 * • histórico de guerras;
 * • histórico da CWL;
 * • Raid Weekend;
 * • Jogos do Clã;
 * • inteligência histórica de desempenho.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 25/12/2026
 *
 * Versão:
 * 0.9.0
 *
 * Status:
 * 🚧 Em desenvolvimento
 * ==========================================================
 */

import { UiText } from "@/components/ui/UiText";
import { localizeLeague, localizeClanRole } from "@/i18n/game-terms";
import {
  equipmentAssets, heroAssets, petAssets, siegeMachineAssets,
  spellAssets, squadAssets, troopAssets,
} from "@/config/assets";
import { ArsenalCollection } from "@/components/player/ArsenalCollection";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import ArmyTabs from "@/components/player/ArmyTabs";
import { notFound } from "next/navigation";

import { getTrophyLeagueContribution } from "@/lib/trophy-league";
import { getClanBySlug } from "@/config/clans";
import { getClan } from "@/services/clan.service";
import { getPlayer } from "@/services/player.service";
import { HeroTile } from "@/components/player/HeroTile";
import { EquipmentTile } from "@/components/player/EquipmentTile";
import { TroopTile } from "@/components/player/TroopTile";
import { SpellTile } from "@/components/player/SpellTile";
import { SiegeMachineTile } from "@/components/player/SiegeMachineTile";
import { PetTile } from "@/components/player/PetTile";
import { TrophyLeaguePanel } from "@/components/player/TrophyLeaguePanel";
import { captureTrophyLeagueSnapshot } from "@/services/trophy-league-snapshot.service";
import { getTrophyLeaguePlayerSeasonHistory } from "@/services/trophy-league-season-history.service";
import { getTrophyLeagueBattles } from "@/services/trophy-league-battle.service";
import { PlayerWarHistoryPanel } from "@/components/player/PlayerWarHistoryPanel";
import { PlayerCwlHistoryPanel } from "@/components/player/PlayerCwlHistoryPanel";
import { getPlayerCwlHistory } from "@/services/player-cwl-history.service";
import { getPlayerWarHistory } from "@/services/player-war-history.service";
import { PlayerClanGamesHistoryPanel } from "@/components/player/PlayerClanGamesHistoryPanel";
import { getPlayerClanGamesHistory } from "@/services/player-clan-games-history.service";
import { PlayerRaidHistoryPanel } from "@/components/player/PlayerRaidHistoryPanel";
import { getPlayerRaidHistory } from "@/services/player-raid-history.service";

type PlayerProfilePageProps = {
  params: Promise<{
    locale: string;
    clan: string;
    playerTag: string;
  }>;
};

const numberFormatter = new Intl.NumberFormat("pt-BR");

/**
 * Normaliza tags da Clash API e da URL para permitir
 * comparação segura independentemente da presença de "#".
 */
function normalizeClashTag(tag: string): string {
  return tag.trim().replace(/^#/, "").toUpperCase();
}

export default async function PlayerProfilePage({
  params,
}: PlayerProfilePageProps) {
  const { locale, clan: clanSlug, playerTag } = await params;

  /**
   * Valida o clã informado na URL.
   */
  const clanConfig = getClanBySlug(clanSlug);

  if (!clanConfig) {
    notFound();
  }

  /**
   * O caractere "#" não deve fazer parte da URL,
   * pois representa fragmentos no navegador.
   *
   * Portanto:
   *
   * /members/kod/9C9QUPVQL
   *
   * torna-se:
   *
   * #9C9QUPVQL
   */
  const normalizedPlayerTag = `#${normalizeClashTag(playerTag)}`;

  /**
   * Consulta o clã e o jogador simultaneamente.
   */
  const [clan, player] = await Promise.all([
    getClan(clanConfig.tag),
    getPlayer(normalizedPlayerTag),
  ]);

  /**
   * Garante que o jogador consultado realmente pertence
   * ao clã informado na URL.
   */
  const normalizedPlayerTagValue = normalizeClashTag(playerTag);

  const clanMember = clan.memberList.find(
    (member) => normalizeClashTag(member.tag) === normalizedPlayerTagValue,
  );

  if (!clanMember) {
    console.error("[PlayerProfile] Jogador não encontrado no memberList", {
      clanSlug,
      playerTag,
      normalizedPlayerTag,
      normalizedPlayerTagValue,
      memberTags: clan.memberList.map((member) => member.tag),
    });

    notFound();
  }

  /**
   * Liga atual.
   */
  const leagueName =
    player.leagueTier?.name ?? player.league?.name ?? "Sem liga";

  const leagueIcon =
    player.leagueTier?.iconUrls?.large ??
    player.leagueTier?.iconUrls?.medium ??
    player.leagueTier?.iconUrls?.small ??
    player.league?.iconUrls?.medium ??
    player.league?.iconUrls?.small;

  const trophyLeagueContribution = getTrophyLeagueContribution({
    leagueName,
    trophies: player.trophies,
  });

  /**
   * ========================================================
   * SNAPSHOT E HISTÓRICO DA LIGA DE TROFÉUS
   * ========================================================
   *
   * O estado atual do jogador deve ser persistido antes da
   * leitura do histórico.
   *
   * Isso garante que, já na primeira abertura do perfil, a
   * temporada atual esteja disponível para renderização.
   */

  /**
   * Persiste o estado atual da Liga de Troféus somente
   * quando houver mudança relevante em relação ao último
   * snapshot salvo.
   */
  captureTrophyLeagueSnapshot(player);

  /**
   * Recupera o histórico já considerando o snapshot atual.
   */
  const trophyLeagueSeasonHistory = getTrophyLeaguePlayerSeasonHistory(
    player.tag,
  );

  const currentTrophyLeagueSeason =
    trophyLeagueSeasonHistory.seasons[0] ?? null;

  /**
   * Melhor resultado disponível no sistema
   * ranqueado atual.
   */
  const bestSeason = player.legendStatistics?.bestSeason;

  /**
   * ========================================================
   * BATALHAS REAIS DA LIGA DE TROFÉUS
   * ========================================================
   */

  let trophyLeagueBattles = null;

  try {
    trophyLeagueBattles = await getTrophyLeagueBattles(player);
  } catch (error) {
    console.error(
      "[PlayerProfile] Não foi possível carregar as batalhas da Liga de Troféus:",
      {
        playerTag: player.tag,

        error,
      },
    );
  }

  const rarityOrder = { legendary: 0, epic: 1, common: 2 };
  const orderedEquipment = Object.entries(equipmentAssets).sort(
    ([, a], [, b]) => rarityOrder[a.rarity] - rarityOrder[b.rarity],
  );
  const tArsenal = await getTranslations({ locale, namespace: "Arsenal" });
  const lockedLabel = tArsenal("locked");
  const getItemLabel = (name: string, fallback: string) => {
    const key = `items.${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
    return tArsenal.has(key) ? tArsenal(key) : fallback;
  };

  /**
   * ========================================================
   * HISTÓRICO INDIVIDUAL DE GUERRAS
   * ========================================================
   */

  let playerWarHistory = null;

  try {
    playerWarHistory = getPlayerWarHistory(player.tag);
  } catch (error) {
    console.error(
      "[PlayerProfile] Não foi possível carregar o histórico de guerras:",
      {
        playerTag: player.tag,

        error,
      },
    );
  }

  /**
   * ========================================================
   * HISTÓRICO INDIVIDUAL DE CWL
   * ========================================================
   */

  let playerCwlHistory = null;

  try {
    playerCwlHistory = getPlayerCwlHistory(player.tag);
  } catch (error) {
    console.error(
      "[PlayerProfile] Não foi possível carregar o histórico de CWL:",
      {
        playerTag: player.tag,

        error,
      },
    );
  }

  /**
   * ========================================================
   * HISTÓRICO INDIVIDUAL DE JOGOS DO CLÃ
   * ========================================================
   */

  let playerClanGamesHistory = null;

  try {
    playerClanGamesHistory = getPlayerClanGamesHistory(player.tag);
  } catch (error) {
    console.error(
      "[PlayerProfile] Não foi possível carregar o histórico de Jogos do Clã:",
      {
        playerTag: player.tag,
        error,
      },
    );
  }

  /**
   * ========================================================
   * HISTÓRICO INDIVIDUAL DE RAID WEEKEND
   * ========================================================
   */

  let playerRaidHistory = null;

  try {
    playerRaidHistory = getPlayerRaidHistory(player.tag);
  } catch (error) {
    console.error(
      "[PlayerProfile] Não foi possível carregar o histórico de Raid Weekend:",
      {
        playerTag: player.tag,
        error,
      },
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/**
       * ======================================================
       * CABEÇALHO DO PERFIL
       * ======================================================
       */}

      <section data-kod-reveal data-kod-ambient className="border-b border-slate-800 bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <Link
            href={`/${locale}/members/${clanSlug}`}
            className="inline-flex min-h-11 items-center text-sm font-bold text-slate-400 transition hover:text-white"
          >
            <UiText value="← Voltar para membros" />
          </Link>

          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0">
              <p className="text-xs font-black uppercase tracking-[0.28em] text-amber-400">
                <UiText value="Perfil do jogador" />
              </p>

              <h1
                translate="no"
                className="notranslate mt-3 break-words text-3xl font-black tracking-tight text-white sm:text-5xl"
              >
                {player.name}
              </h1>

              <p
                translate="no"
                className="notranslate mt-2 text-sm font-semibold text-slate-500"
              >
                {player.tag}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
                <span
                  translate="no"
                  className="notranslate rounded-full border border-slate-700 bg-slate-900 px-3 py-1.5 font-bold text-slate-200"
                >
                  {clan.name}
                </span>

                <span className="rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1.5 font-bold text-sky-300">
                  {localizeClanRole(clanMember.role, locale)}
                </span>

                <span className="rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1.5 font-bold text-amber-300">
                  #{clanMember.clanRank} no clã
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
              {leagueIcon ? (
                <img
                  src={leagueIcon}
                  alt=""
                  aria-hidden="true"
                  className="h-14 w-14 shrink-0 object-contain sm:h-16 sm:w-16"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-xl"
                >
                  ★
                </div>
              )}

              <div className="min-w-0">
                <p className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                  <UiText value="Liga atual" />
                </p>

                <p className="mt-1 truncate text-base font-black text-white">
                  {localizeLeague(leagueName, locale)}
                </p>

                <p className="mt-1 text-sm font-bold text-amber-300">
                  {numberFormatter.format(
                    player.trophies ?? clanMember.trophies,
                  )}{" "}
                  troféus
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/**
       * ======================================================
       * MÉTRICAS PRINCIPAIS
       * ======================================================
       */}

      <section data-kod-reveal className="border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <ProfileMetric
              label="Centro de Vila"
              value={`TH${player.townHallLevel ?? clanMember.townHallLevel}`}
            />

            <ProfileMetric
              label="Experiência"
              value={numberFormatter.format(
                player.expLevel ?? clanMember.expLevel,
              )}
            />

            <ProfileMetric
              label="Estrelas de guerra"
              value={numberFormatter.format(player.warStars ?? 0)}
            />

            <ProfileMetric
              label="Melhor marca"
              value={
                typeof bestSeason?.trophies === "number"
                  ? numberFormatter.format(bestSeason.trophies)
                  : "—"
              }
              detail={
                typeof bestSeason?.rank === "number"
                  ? `#${numberFormatter.format(bestSeason.rank)}`
                  : undefined
              }
            />
          </div>
        </div>
      </section>

      {/**
       * ======================================================
       * ATIVIDADE
       * ======================================================
       */}

      <section data-kod-reveal className="border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Atividade"
            title="Temporada atual"
            description="Indicadores atuais retornados pelo perfil do jogador."
          />

          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <ProfileMetric
              label="Doações"
              value={numberFormatter.format(
                player.donations ?? clanMember.donations,
              )}
            />

            <ProfileMetric
              label="Recebidas"
              value={numberFormatter.format(
                player.donationsReceived ?? clanMember.donationsReceived,
              )}
            />

            <ProfileMetric
              label="Ataques vencidos"
              value={numberFormatter.format(player.attackWins ?? 0)}
            />

            <ProfileMetric
              label="Defesas vencidas"
              value={numberFormatter.format(player.defenseWins ?? 0)}
            />
          </div>
        </div>
      </section>

      {/**
       * ======================================================
       * LIGA DE TROFÉUS
       * ======================================================
       */}

      <TrophyLeaguePanel
        leagueName={localizeLeague(trophyLeagueContribution.leagueName, locale)}
        leagueIcon={leagueIcon}
        baseScore={trophyLeagueContribution.baseScore}
        seasonalScore={trophyLeagueContribution.seasonalScore}
        estimatedClanContribution={
          trophyLeagueContribution.estimatedClanContribution
        }
        bestTrophies={player.bestTrophies}
        isLegendOne={trophyLeagueContribution.isLegendOne}
        season={currentTrophyLeagueSeason}
        battles={trophyLeagueBattles}
      />

      {/**
       * ======================================================
       * EXÉRCITO
       * ======================================================
       *
       * As sete categorias principais do exército são
       * apresentadas dentro de uma única área navegável.
       *
       * Isso reduz o comprimento da página sem remover
       * nenhuma informação já existente.
       */}

      <ArmyTabs
        heroes={
          <ArsenalCollection
            assets={Object.entries(heroAssets)}
            items={player.heroes}
            lockedLabel={lockedLabel}
            getItemLabel={getItemLabel}
            heroLayout
            renderUnlocked={(item, label) => <HeroTile hero={item} displayName={label} />}
          />
        }
        equipment={
          <ArsenalCollection
            assets={orderedEquipment}
            items={player.heroEquipment}
            lockedLabel={lockedLabel}
            getItemLabel={getItemLabel}
            renderUnlocked={(item, label) => <EquipmentTile equipment={item} displayName={label} />}
          />
        }
        troops={
          <ArsenalCollection
            assets={Object.entries(troopAssets)}
            items={player.troops}
            lockedLabel={lockedLabel}
            getItemLabel={getItemLabel}
            renderUnlocked={(item, label) => <TroopTile troop={item} displayName={label} />}
          />
        }
        squads={
          <ArsenalCollection
            assets={Object.entries(squadAssets)}
            items={player.troops}
            lockedLabel={lockedLabel}
            getItemLabel={getItemLabel}
            renderUnlocked={(item, label) => <TroopTile troop={item} displayName={label} />}
          />
        }
        spells={
          <ArsenalCollection
            assets={Object.entries(spellAssets)}
            items={player.spells}
            lockedLabel={lockedLabel}
            getItemLabel={getItemLabel}
            renderUnlocked={(item, label) => <SpellTile spell={item} displayName={label} />}
          />
        }
        siege={
          <ArsenalCollection
            assets={Object.entries(siegeMachineAssets)}
            items={player.troops}
            lockedLabel={lockedLabel}
            getItemLabel={getItemLabel}
            renderUnlocked={(item, label) => <SiegeMachineTile siegeMachine={item} displayName={label} />}
          />
        }
        pets={
          <ArsenalCollection
            assets={Object.entries(petAssets)}
            items={player.troops}
            lockedLabel={lockedLabel}
            getItemLabel={getItemLabel}
            renderUnlocked={(item, label) => <PetTile pet={item} displayName={label} />}
          />
        }
      />

      {/**
       * ======================================================
       * PRÓXIMOS MÓDULOS
       * ======================================================
       */}

      <section>
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="text-xs font-black uppercase tracking-[0.28em] text-sky-400">
            <UiText value="Player Intelligence" />
          </p>

          <h2 className="mt-3 text-2xl font-black text-white sm:text-3xl">
            <UiText value="Histórico e inteligência" />
          </h2>

          <p className="mt-3 max-w-3xl leading-7 text-slate-400">
            <UiText value="Histórico consolidado de guerras, CWL, Jogos do Clã e Raid Weekend para acompanhar participação, consistência, eficiência e evolução do jogador ao longo do tempo." />
          </p>

          <div className="mt-6 grid gap-4 xl:grid-cols-3">
            <PlayerWarHistoryPanel history={playerWarHistory} />

            <PlayerCwlHistoryPanel history={playerCwlHistory} />

            <div className="flex min-w-0 flex-col gap-4">
              {playerClanGamesHistory && (
                <PlayerClanGamesHistoryPanel history={playerClanGamesHistory} />
              )}

              {playerRaidHistory && (
                <PlayerRaidHistoryPanel history={playerRaidHistory} />
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

/**
 * Métrica simples utilizada em diferentes áreas do perfil.
 */
function ProfileMetric({
  label,
  value,
  detail,
}: {
  label: string;
  value: string;
  detail?: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 sm:p-5">
      <p className="text-[10px] font-black uppercase tracking-wider text-slate-500">
        <UiText value={label} />
      </p>

      <div className="mt-2 flex flex-wrap items-baseline gap-2">
        <p className="text-xl font-black text-white sm:text-2xl">{value}</p>

        {detail && (
          <span className="text-xs font-bold text-slate-500">{detail}</span>
        )}
      </div>
    </div>
  );
}

/**
 * Cabeçalho reutilizável das áreas do perfil.
 */
function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div>
      <p className="text-xs font-black uppercase tracking-[0.28em] text-amber-400">
        <UiText value={eyebrow} />
      </p>

      <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">
        <UiText value={title} />
      </h2>

      <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
        <UiText value={description} />
      </p>
    </div>
  );
}

function FutureModule({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-900/30 p-5">
      <p className="font-black text-white"><UiText value={title} /></p>

      <p className="mt-2 text-sm leading-6 text-slate-500"><UiText value={description} /></p>
    </div>
  );
}
