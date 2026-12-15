/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * lib/cwl/cwl-league-assets.ts
 *
 * Responsabilidade:
 * Resolver os assets visuais oficiais das ligas da CWL.
 *
 * Funcionalidades:
 *
 * - converte o nome da liga em seu badge correspondente;
 * - centraliza os caminhos dos assets da CWL;
 * - evita caminhos hardcoded nos componentes visuais;
 * - permite atualização automática da interface quando
 *   a liga do clã mudar.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 20/09/2026
 *
 * Versão:
 * 1.0.0
 *
 * Status:
 * Em desenvolvimento
 * ==========================================================
 */

const CWL_LEAGUE_ASSET_BASE_PATH = "/game-assets/cwl-leagues";

const cwlLeagueAssets: Record<string, string> = {
  "Champion League I": "icon-hv-cwl-champion-1.png",
  "Champion League II": "icon-hv-cwl-champion-2.png",
  "Champion League III": "icon-hv-cwl-champion-3.png",

  "Master League I": "icon-hv-cwl-master-1.png",
  "Master League II": "icon-hv-cwl-master-2.png",
  "Master League III": "icon-hv-cwl-master-3.png",

  "Crystal League I": "icon-hv-cwl-crystal-1.png",
  "Crystal League II": "icon-hv-cwl-crystal-2.png",
  "Crystal League III": "icon-hv-cwl-crystal-3.png",

  "Gold League I": "icon-hv-cwl-gold-1.png",
  "Gold League II": "icon-hv-cwl-gold-2.png",
  "Gold League III": "icon-hv-cwl-gold-3.png",

  "Bronze League I": "icon-hv-cwl-bronze-1.png",
  "Bronze League II": "icon-hv-cwl-bronze-2.png",
  "Bronze League III": "icon-hv-cwl-bronze-3.png",

  "Titan League I": "cwl-titan.png",
  "Titan League II": "cwl-titan.png",
  "Titan League III": "cwl-titan.png",

  "Legend League": "cwl-legend.png",
};

export function getCwlLeagueAsset(
  leagueName: string | null | undefined,
): string | null {
  if (!leagueName) {
    return null;
  }

  const asset = cwlLeagueAssets[leagueName];

  if (!asset) {
    return null;
  }

  return `${CWL_LEAGUE_ASSET_BASE_PATH}/${asset}`;
}
