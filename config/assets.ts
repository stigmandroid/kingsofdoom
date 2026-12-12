/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * config/assets.ts
 *
 * Responsabilidade:
 * Centralizar os caminhos e os ajustes visuais dos recursos
 * gráficos utilizados pela aplicação.
 *
 * Cada Centro de Vila pode possuir uma escala própria,
 * permitindo que todas as imagens tenham aproximadamente
 * o mesmo peso visual sem perder sua proporção original.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 26/07/2026
 * ==========================================================
 */

/**
 * Representa a configuração visual de uma imagem de
 * Centro de Vila.
 */
export type TownHallAsset = {
  /**
   * Caminho público da imagem.
   */
  src: string;

  /**
   * Texto alternativo utilizado por tecnologias assistivas.
   */
  alt: string;

  /**
   * Fator de escala aplicado somente à imagem.
   *
   * Exemplos:
   *
   * 1    = tamanho normal;
   * 1.1  = 10% maior;
   * 0.9  = 10% menor.
   */
  scale: number;

  /**
   * Ajuste horizontal opcional.
   *
   * Valores positivos movem a imagem para a direita.
   * Valores negativos movem para a esquerda.
   */
  translateX?: number;

  /**
   * Ajuste vertical opcional.
   *
   * Valores positivos movem a imagem para baixo.
   * Valores negativos movem para cima.
   */
  translateY?: number;
};

/**
 * Configuração centralizada das imagens dos Centros de Vila.
 *
 * Os valores de escala abaixo são um ponto inicial.
 * Eles podem ser ajustados visualmente durante os testes.
 */
export const townHallAssets = {
  12: {
    src: "/town-halls/th-12.webp",
    alt: "Centro de Vila nível 12",
    scale: 1,
  },

  13: {
    src: "/town-halls/th-13.webp",
    alt: "Centro de Vila nível 13",
    scale: 1.13,
  },

  14: {
    src: "/town-halls/th-14.webp",
    alt: "Centro de Vila nível 14",
    scale: 1.08,
  },

  15: {
    src: "/town-halls/th-15.webp",
    alt: "Centro de Vila nível 15",
    scale: 1.06,
  },

  16: {
    src: "/town-halls/th-16.webp",
    alt: "Centro de Vila nível 16",
    scale: 1.02,
  },

  17: {
    src: "/town-halls/th-17.webp",
    alt: "Centro de Vila nível 17",
    scale: 0.94,
  },

  18: {
    src: "/town-halls/th-18.webp",
    alt: "Centro de Vila nível 18",
    scale: 1.04,
    translateY: 1,
  },
  19: {
    src: "/town-halls/th-19.png",
    alt: "Centro de Vila nível 19",
    scale: 1.8,
    translateY: -3,
  },
} as const satisfies Record<number, TownHallAsset>;

/**
 * Tipo composto pelos níveis que possuem uma imagem
 * configurada no projeto.
 */
export type SupportedTownHallLevel = keyof typeof townHallAssets;

/**
 * Verifica se um nível possui uma imagem configurada.
 *
 * O type predicate informa ao TypeScript que, após essa
 * validação, o nível pode ser utilizado com segurança para
 * acessar townHallAssets.
 */
export function isSupportedTownHallLevel(
  level: number,
): level is SupportedTownHallLevel {
  return level in townHallAssets;
}

/**
 * Retorna a configuração visual de um Centro de Vila.
 *
 * Quando o nível ainda não estiver cadastrado, a função
 * retorna undefined e o componente poderá apresentar um
 * fallback textual.
 */
export function getTownHallAsset(level: number): TownHallAsset | undefined {
  if (!isSupportedTownHallLevel(level)) {
    return undefined;
  }

  return townHallAssets[level];
}

/**
 * ==========================================================
 * PLAYER ASSETS
 * ==========================================================
 */

/**
 * Configuração visual genérica para recursos do jogo.
 *
 * O mesmo contrato poderá ser reutilizado futuramente para
 * heróis, equipamentos, tropas, feitiços, pets e máquinas
 * de cerco.
 */
export type GameAsset = {
  src: string;
  alt: string;
  scale?: number;
  translateX?: number;
  translateY?: number;
};

/**
 * Recursos visuais dos heróis da Vila Principal.
 *
 * As chaves correspondem exatamente aos nomes retornados
 * pela Clash of Clans API.
 */
export const heroAssets: Record<string, GameAsset> = {
  "Barbarian King": {
    src: "/game-assets/heroes/barbarian-king.png",
    alt: "Rei Bárbaro",
    scale: 1.1,
    translateX: 0,
    translateY: 5,
  },

  "Archer Queen": {
    src: "/game-assets/heroes/archer-queen.png",
    alt: "Rainha Arqueira",
  },

  "Grand Warden": {
    src: "/game-assets/heroes/grand-warden.png",
    alt: "Grande Guardião",
    scale: 1.2,
    translateX: 0,
    translateY: 11,
  },

  "Royal Champion": {
    src: "/game-assets/heroes/royal-champion.png",
    alt: "Campeã Real",
  },

  "Minion Prince": {
    src: "/game-assets/heroes/minion-prince.png",
    alt: "Príncipe Servo",
  },

  "Dragon Duke": {
    src: "/game-assets/heroes/dragon-duke.png",
    alt: "Duque Dracônico",
  },
};

/**
 * Recupera o recurso visual correspondente ao herói.
 */
export function getHeroAsset(
  heroName: string | undefined,
): GameAsset | undefined {
  if (!heroName) {
    return undefined;
  }

  return heroAssets[heroName];
}

/**
 * ==========================================================
 * EQUIPAMENTOS DE HERÓI
 * ==========================================================
 */

/**
 * Raridades atualmente utilizadas pelos equipamentos de
 * herói.
 *
 * A raridade pertence ao catálogo visual e não deve ser
 * inferida pelo componente responsável pela apresentação.
 */
export type EquipmentRarity = "common" | "epic" | "legendary";

/**
 * Representa um asset específico de equipamento de herói.
 *
 * Além das propriedades visuais genéricas, cada equipamento
 * possui sua raridade explicitamente cadastrada.
 */
export type EquipmentAsset = GameAsset & {
  /**
   * Raridade oficial do equipamento.
   */
  rarity: EquipmentRarity;
};

/**
 * Catálogo visual dos equipamentos de herói.
 *
 * As chaves correspondem exatamente aos nomes retornados
 * pela Clash of Clans API.
 *
 * Estratégia:
 *
 * • common = equipamento comum;
 * • epic   = equipamento épico.
 *
 * A raridade permanece explícita para evitar que a interface
 * dependa do nível máximo atual do equipamento.
 */
export const equipmentAssets: Record<string, EquipmentAsset> = {
  /**
   * ========================================================
   * EQUIPAMENTOS ÉPICOS
   * ========================================================
   */

  "Giant Gauntlet": {
    src: "/game-assets/equipment/giant-gauntlet.png",
    alt: "Manopla Agigantadora",
    rarity: "epic",
  },

  "Rocket Spear": {
    src: "/game-assets/equipment/rocket-spear-v2.png",
    alt: "Lança Brutal",
    rarity: "epic",
  },

  "Portal Pendant": {
    src: "/game-assets/equipment/portal-pendant.png",
    alt: "Portal Portátil",
    rarity: "epic",
  },

  "Blizzard Axe": {
    src: "/game-assets/equipment/blizzard-axe.png",
    alt: "Machado Nevado",
    rarity: "legendary",
  },
  "Spiky Ball": {
    src: "/game-assets/equipment/spiky-ball.png",
    alt: "Bola de Espinhos",
    rarity: "epic",
  },

  "Frozen Arrow": {
    src: "/game-assets/equipment/frozen-arrow.png",
    alt: "Flecha Congelante",
    rarity: "epic",
  },

  "Monolith Arrow": {
    src: "/game-assets/equipment/monolith-arrow.png",
    alt: "Flecha Monolítica",
    rarity: "epic",
  },

  "Heroic Torch": {
    src: "/game-assets/equipment/heroic-torch.png",
    alt: "Tocha Heroica",
    rarity: "epic",
    scale: 1.2,
    translateX: 10,
    translateY: -6,
  },

  Fireball: {
    src: "/game-assets/equipment/fireball.png",
    alt: "Bola de Fogo",
    rarity: "epic",
  },

  "Snake Bracelet": {
    src: "/game-assets/equipment/snake-bracelet.png",
    alt: "Bracelete Ofídico",
    rarity: "epic",
  },

  "Dark Crown": {
    src: "/game-assets/equipment/dark-crown.png",
    alt: "Coroa Sombria",
    rarity: "epic",
  },

  "Magic Mirror": {
    src: "/game-assets/equipment/magic-mirror.png",
    alt: "Espelho Mágico",
    rarity: "epic",
  },

  "Electro Boots": {
    src: "/game-assets/equipment/electro-boots.png",
    alt: "Botas Elétricas",
    rarity: "epic",
  },

  "Lavaloon Puppet": {
    src: "/game-assets/equipment/lavaloon-puppet.png",
    alt: "Boneco de Lavalão",
    rarity: "epic",
  },

  "Action Figure": {
    src: "/game-assets/equipment/action-figure.png",
    alt: "Boneco Gigante",
    rarity: "epic",
  },

  "Meteor Staff": {
    src: "/game-assets/equipment/meteor-staff.png",
    alt: "Bastão de Meteoros",
    rarity: "epic",
  },

  "Frost Flake": {
    src: "/game-assets/equipment/frost-flake.png",
    alt: "Floco de Gelo",
    rarity: "epic",
    scale: 1.5,
    translateX: 23,
    translateY: 20,
  },

  "Stick Horse": {
    src: "/game-assets/equipment/stick-horse.png",
    alt: "Cavalo de Pau",
    rarity: "epic",
  },

  "Rocket Backpack": {
    src: "/game-assets/equipment/rocket-backpack.png",
    alt: "Mochila-Foguete",
    rarity: "epic",
  },

  "Revenge Deck": {
    src: "/game-assets/equipment/revenge-deck.png",
    alt: "Baralho Vingativo",
    rarity: "epic",
  },

  /**
   * ========================================================
   * EQUIPAMENTOS COMUNS
   * ========================================================
   */

  "Barbarian Puppet": {
    src: "/game-assets/equipment/barbarian-puppet.png",
    alt: "Boneco de Bárbaro",
    rarity: "common",
  },

  "Rage Vial": {
    src: "/game-assets/equipment/rage-vial.png",
    alt: "Frasco de Fúria",
    rarity: "common",
  },

  "Archer Puppet": {
    src: "/game-assets/equipment/archer-puppet.png",
    alt: "Boneco de Arqueira",
    rarity: "common",
  },

  "Invisibility Vial": {
    src: "/game-assets/equipment/invisibility-vial.png",
    alt: "Frasco de Invisibilidade",
    rarity: "common",
    translateX: 0,
    translateY: -5,
  },

  "Eternal Tome": {
    src: "/game-assets/equipment/eternal-tome.png",
    alt: "Tomo Eterno",
    rarity: "common",
  },

  "Life Gem": {
    src: "/game-assets/equipment/life-gem.png",
    alt: "Gema da Vida",
    rarity: "common",
  },

  "Seeking Shield": {
    src: "/game-assets/equipment/seeking-shield.png",
    alt: "Escudo Escaldante",
    rarity: "common",
    translateX: 0,
    translateY: -2,
  },

  "Royal Gem": {
    src: "/game-assets/equipment/royal-gem.png",
    alt: "Gema Real",
    rarity: "common",
  },

  "Earthquake Boots": {
    src: "/game-assets/equipment/earthquake-boots.png",
    alt: "Bota Terremoto",
    rarity: "common",
  },

  "Hog Rider Puppet": {
    src: "/game-assets/equipment/hog-rider-puppet.png",
    alt: "Boneco de Corredor",
    rarity: "common",
  },

  Vampstache: {
    src: "/game-assets/equipment/vampstache.png",
    alt: "Bigode Vampiro",
    rarity: "common",
  },

  "Haste Vial": {
    src: "/game-assets/equipment/haste-vial.png",
    alt: "Frasco de Aceleração",
    rarity: "common",
  },

  "Giant Arrow": {
    src: "/game-assets/equipment/giant-arrow.png",
    alt: "Flecha Gigante",
    rarity: "common",
  },

  "Healer Puppet": {
    src: "/game-assets/equipment/healer-puppet.png",
    alt: "Boneco de Curadora",
    rarity: "common",
  },

  "Rage Gem": {
    src: "/game-assets/equipment/rage-gem.png",
    alt: "Gema de Fúria",
    rarity: "common",
  },

  "Healing Tome": {
    src: "/game-assets/equipment/healing-tome.png",
    alt: "Tomo de Cura",
    rarity: "common",
  },

  "Henchmen Puppet": {
    src: "/game-assets/equipment/henchmen-puppet.png",
    alt: "Marionete de Capanga",
    rarity: "common",
  },

  "Dark Orb": {
    src: "/game-assets/equipment/dark-orb.png",
    alt: "Orbe Sombrio",
    rarity: "common",
  },

  "Metal Pants": {
    src: "/game-assets/equipment/metal-pants.png",
    alt: "Calça de Metal",
    rarity: "common",
    translateX: 0,
    translateY: -4,
  },

  "Noble Iron": {
    src: "/game-assets/equipment/icon-noble-iron.png",
    alt: "Ferro Nobre",
    rarity: "common",
  },

  "Fire Heart": {
    src: "/game-assets/equipment/fire-heart.png",
    alt: "Coração em Chamas",
    rarity: "common",
  },

  "Stun Blaster": {
    src: "/game-assets/equipment/stun-blaster.png",
    alt: "Choque Atordoante",
    rarity: "common",
  },

  "Flame Blower": {
    src: "/game-assets/equipment/flame-blower.png",
    alt: "Fole Flamejante",
    rarity: "common",
  },

  "Electro Fangs": {
    src: "/game-assets/equipment/electro-fangs.png",
    alt: "Presa Elétrica",
    rarity: "common",
  },
};

/**
 * Recupera o recurso visual correspondente ao equipamento.
 *
 * A função centraliza o acesso ao catálogo para impedir que
 * componentes da interface precisem conhecer diretamente os
 * caminhos dos arquivos ou suas raridades.
 *
 * @param equipmentName Nome retornado pela Player API.
 * @returns Configuração visual ou undefined.
 */
export function getEquipmentAsset(
  equipmentName: string | undefined,
): EquipmentAsset | undefined {
  if (!equipmentName) {
    return undefined;
  }

  return equipmentAssets[equipmentName];
}

/**
 * ==========================================================
 * TROPAS DA VILA PRINCIPAL
 * ==========================================================
 */

/**
 * Catálogo visual das tropas da Vila Principal.
 *
 * As chaves correspondem exatamente aos nomes retornados
 * pela Clash of Clans API.
 */
export const troopAssets: Record<string, GameAsset> = {
  Barbarian: {
    src: "/game-assets/troops/barbarian.png",
    alt: "Bárbaro",
  },

  Archer: {
    src: "/game-assets/troops/archer.png",
    alt: "Arqueira",
  },

  Goblin: {
    src: "/game-assets/troops/goblin.png",
    alt: "Goblin",
  },

  Giant: {
    src: "/game-assets/troops/giant.png",
    alt: "Gigante",
  },

  "Wall Breaker": {
    src: "/game-assets/troops/wall-breaker.png",
    alt: "Quebra-Muros",
  },

  Balloon: {
    src: "/game-assets/troops/balloon.png",
    alt: "Balão",
  },

  Wizard: {
    src: "/game-assets/troops/wizard.png",
    alt: "Mago",
  },

  Healer: {
    src: "/game-assets/troops/healer.png",
    alt: "Curadora",
  },

  Dragon: {
    src: "/game-assets/troops/dragon.png",
    alt: "Dragão",
  },

  "P.E.K.K.A": {
    src: "/game-assets/troops/pekka.png",
    alt: "P.E.K.K.A",
  },

  Minion: {
    src: "/game-assets/troops/minion.png",
    alt: "Servo",
  },

  "Hog Rider": {
    src: "/game-assets/troops/hog-rider.png",
    alt: "Corredor",
  },

  Valkyrie: {
    src: "/game-assets/troops/valkyrie.png",
    alt: "Valquíria",
  },

  Golem: {
    src: "/game-assets/troops/golem.png",
    alt: "Golem",
  },

  Witch: {
    src: "/game-assets/troops/witch.png",
    alt: "Bruxa",
  },

  "Lava Hound": {
    src: "/game-assets/troops/lava-hound.png",
    alt: "Lava Hound",
  },

  Bowler: {
    src: "/game-assets/troops/bowler.png",
    alt: "Lançador",
  },

  "Baby Dragon": {
    src: "/game-assets/troops/baby-dragon.png",
    alt: "Bebê Dragão",
  },

  Miner: {
    src: "/game-assets/troops/miner.png",
    alt: "Mineiro",
  },

  Yeti: {
    src: "/game-assets/troops/yeti.png",
    alt: "Yeti",
  },

  "Ice Golem": {
    src: "/game-assets/troops/ice-golem.png",
    alt: "Golem de Gelo",
    scale: 1.2,
    translateX: 0,
    translateY: 1,
  },

  "Electro Dragon": {
    src: "/game-assets/troops/electro-dragon.png",
    alt: "Dragão Elétrico",
  },

  "Dragon Rider": {
    src: "/game-assets/troops/dragon-rider.png",
    alt: "Dragão Dirigível",
  },

  Headhunter: {
    src: "/game-assets/troops/headhunter.png",
    alt: "Caçadora de Heróis",
    scale: 1.5,
    translateX: 0,
    translateY: 0,
  },

  "Electro Titan": {
    src: "/game-assets/troops/electro-titan.png",
    alt: "Titã Elétrica",
  },

  "Apprentice Warden": {
    src: "/game-assets/troops/apprentice-warden.png",
    alt: "Guardião Aprendiz",
  },

  "Root Rider": {
    src: "/game-assets/troops/root-rider.png",
    alt: "Poderosa Hera",
    scale: 1.2,
    translateX: 0,
    translateY: 1,
  },

  Druid: {
    src: "/game-assets/troops/icon-druid.png",
    alt: "Druida",
  },

  Thrower: {
    src: "/game-assets/troops/icon-thrower.png",
    alt: "Ciclope",
  },

  Furnace: {
    src: "/game-assets/troops/furnace.png",
    alt: "Fornalha",
    scale: 1.5,
    translateX: 0,
    translateY: 15,
  },

  "Meteor Golem": {
    src: "/game-assets/troops/icon-meteor-golem.png",
    alt: "Golem Meteoro",
  },

  "Ruin Witch": {
    src: "/game-assets/troops/icon-ruin-witch.png",
    alt: "Bruxa das Ruínas",
  },
};

/**
 * Recupera o asset visual correspondente à tropa.
 */
export const squadAssets: Record<string, GameAsset> = {
  "Barch Squad": { src: "/game-assets/squads/barcher-squad.png", alt: "Barch Squad" },
  "Giant Wizard Squad": { src: "/game-assets/squads/giant-wizard-squad.png", alt: "Giant Wizard Squad" },
  "Wall Breaker Squad": { src: "/game-assets/squads/wall-breaker-squad.png", alt: "Wall Breaker Squad" },
  "Minion Squad": { src: "/game-assets/squads/minion-squad.png", alt: "Minion Squad" },
  "Balloon Squad": { src: "/game-assets/squads/balloon-squad.png", alt: "Balloon Squad" },
  "Golem Witch Squad": { src: "/game-assets/squads/golem-witch-squad.png", alt: "Golem Witch Squad" },
  "Hog Rider Squad": { src: "/game-assets/squads/hog-rider-squad.png", alt: "Hog Rider Squad" },
  "Miner Squad": { src: "/game-assets/squads/miner-squad.png", alt: "Miner Squad" },
  "Healer Squad": { src: "/game-assets/squads/healer-squad.png", alt: "Healer Squad" },
  "P.E.K.K.A Titan Squad": { src: "/game-assets/squads/pekka-etitan-squad.png", alt: "P.E.K.K.A Titan Squad" },
  "Dragons Squad": { src: "/game-assets/squads/dragon-squad.png", alt: "Dragons Squad" },
  "Baby Dragon Squad": { src: "/game-assets/squads/baby-dragon-squad.png", alt: "Baby Dragon Squad" },
};

export function getTroopAsset(
  troopName: string | undefined,
): GameAsset | undefined {
  if (!troopName) {
    return undefined;
  }

  return troopAssets[troopName] ?? squadAssets[troopName];
}

/**
 * ==========================================================
 * FEITIÇOS DA VILA PRINCIPAL
 * ==========================================================
 */

/**
 * Catálogo visual dos feitiços da Vila Principal.
 *
 * As chaves correspondem exatamente aos nomes retornados
 * pela Clash of Clans API.
 */
export const spellAssets: Record<string, GameAsset> = {
  "Lightning Spell": {
    src: "/game-assets/spells/lightning-spell.png",
    alt: "Feitiço de Relâmpago",
  },

  "Healing Spell": {
    src: "/game-assets/spells/healing-spell.png",
    alt: "Feitiço de Cura",
  },

  "Heroic Spell": {
    src: "/game-assets/spells/heroic-spell.png",
    alt: "Feiti\u00e7o Heroico",
  },
  "Rage Spell": {
    src: "/game-assets/spells/rage-spell.png",
    alt: "Feitiço de Fúria",
  },

  "Jump Spell": {
    src: "/game-assets/spells/jump-spell.png",
    alt: "Feitiço de Salto",
  },

  "Freeze Spell": {
    src: "/game-assets/spells/freeze-spell.png",
    alt: "Feitiço de Gelo",
  },

  "Poison Spell": {
    src: "/game-assets/spells/poison-spell.png",
    alt: "Feitiço de Veneno",
  },

  "Earthquake Spell": {
    src: "/game-assets/spells/earthquake-spell.png",
    alt: "Feitiço de Terremoto",
  },

  "Haste Spell": {
    src: "/game-assets/spells/haste-spell.png",
    alt: "Feitiço de Aceleração",
  },

  "Clone Spell": {
    src: "/game-assets/spells/clone-spell.png",
    alt: "Feitiço de Clone",
  },

  "Skeleton Spell": {
    src: "/game-assets/spells/skeleton-spell.png",
    alt: "Feitiço de Esqueletos",
  },

  "Bat Spell": {
    src: "/game-assets/spells/bat-spell.png",
    alt: "Feitiço Morcego",
  },

  "Invisibility Spell": {
    src: "/game-assets/spells/invisibility-spell.png",
    alt: "Feitiço de Invisibilidade",
  },

  "Recall Spell": {
    src: "/game-assets/spells/recall-spell.png",
    alt: "Feitiço de Retorno",
  },

  "Overgrowth Spell": {
    src: "/game-assets/spells/overgrowth-spell.png",
    alt: "Feitiço de Raízes",
  },

  "Revive Spell": {
    src: "/game-assets/spells/revive-spell.png",
    alt: "Feitiço de Reanimação",
  },

  "Ice Block Spell": {
    src: "/game-assets/spells/ice-block-spell.png",
    alt: "Feitiço do Escudo de Gelo",
  },

  "Totem Spell": {
    src: "/game-assets/spells/totem-spell.png",
    alt: "Feitiço de Totem",
  },

  "Angry Spell": {
    src: "/game-assets/spells/angry-spell.png",
    alt: "Feitiço Raiva Liquida",
  },
};

/**
 * Recupera o asset visual correspondente ao feitiço.
 */
export function getSpellAsset(
  spellName: string | undefined,
): GameAsset | undefined {
  if (!spellName) {
    return undefined;
  }

  return spellAssets[spellName];
}

/**
 * ==========================================================
 * MÁQUINAS DE CERCO
 * ==========================================================
 */

/**
 * Catálogo visual das Máquinas de Cerco.
 *
 * As chaves correspondem exatamente aos nomes retornados
 * pela Clash of Clans API.
 */
export const siegeMachineAssets: Record<string, GameAsset> = {
  "Wall Wrecker": {
    src: "/game-assets/siege-machines/wall-wrecker.png",
    alt: "Destruidorn de Muros",
  },

  "Battle Blimp": {
    src: "/game-assets/siege-machines/battle-blimp.png",
    alt: "Dirigível Bélico",
  },

  "Stone Slammer": {
    src: "/game-assets/siege-machines/icon-stone-slammer.png",
    alt: "Quebradora de Pedras",
  },

  "Siege Barracks": {
    src: "/game-assets/siege-machines/siege-barracks.png",
    alt: "Quartel de Cerco",
  },

  "Log Launcher": {
    src: "/game-assets/siege-machines/log-launcher.png",
    alt: "Lançador de Troncos",
  },

  "Flame Flinger": {
    src: "/game-assets/siege-machines/flame-flinger.png",
    alt: "Trabuco Flamejante",
  },

  "Battle Drill": {
    src: "/game-assets/siege-machines/battle-drill.png",
    alt: "Escavadeira Bélica",
  },

  "Troop Launcher": {
    src: "/game-assets/siege-machines/troop-launcher.png",
    alt: "Lança-Tropas",
  },

  "Sky Wagon": {
    src: "/game-assets/siege-machines/icon-sky-wagon.png",
    alt: "Aerotáxi",
  },
};

/**
 * Recupera o asset visual correspondente à Máquina de Cerco.
 */
export function getSiegeMachineAsset(
  siegeMachineName: string | undefined,
): GameAsset | undefined {
  if (!siegeMachineName) {
    return undefined;
  }

  return siegeMachineAssets[siegeMachineName];
}

/**
 * ==========================================================
 * PETS
 * ==========================================================
 */

/**
 * Catálogo visual dos Pets.
 *
 * As chaves correspondem exatamente aos nomes retornados
 * pela Clash of Clans API.
 */
export const petAssets: Record<string, GameAsset> = {
  "L.A.S.S.I": {
    src: "/game-assets/pets/lassi.png",
    alt: "L.A.S.S.I",
  },

  "Mighty Yak": {
    src: "/game-assets/pets/mighty-yak.png",
    alt: "Poderoso Iaque",
  },

  "Electro Owl": {
    src: "/game-assets/pets/electro-owl.png",
    alt: "Coruja Elétrica",
  },

  Unicorn: {
    src: "/game-assets/pets/unicorn.png",
    alt: "Unicórnio",
  },

  Phoenix: {
    src: "/game-assets/pets/phoenix.png",
    alt: "Fênix",
  },

  "Poison Lizard": {
    src: "/game-assets/pets/poison-lizard.png",
    alt: "Peçonha",
  },

  Diggy: {
    src: "/game-assets/pets/diggy.png",
    alt: "Pangolim Blindado",
  },

  Frosty: {
    src: "/game-assets/pets/frosty.png",
    alt: "Morsa Glacial",
  },

  "Spirit Fox": {
    src: "/game-assets/pets/spirit-fox.png",
    alt: "Raposa Espiritual",
  },

  "Angry Jelly": {
    src: "/game-assets/pets/icon-angry-jelly.png",
    alt: "Raiva-Viva",
    translateX: 0,
    translateY: -3,
    scale: 1.1,
  },

  Sneezy: {
    src: "/game-assets/pets/sneezy.png",
    alt: "Meleca",
    translateX: 0,
    translateY: 18,
    scale: 2,
  },

  "Greedy Raven": {
    src: "/game-assets/pets/icon-greedy-raven.png",
    alt: "Corvo Cobiçoso",
  },
};

/**
 * Recupera o asset visual correspondente ao Pet.
 */
export function getPetAsset(
  petName: string | undefined,
): GameAsset | undefined {
  if (!petName) {
    return undefined;
  }

  return petAssets[petName];
}
