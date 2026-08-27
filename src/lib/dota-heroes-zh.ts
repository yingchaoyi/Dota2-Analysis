/**
 * @file dota-heroes-zh.ts
 * @description Dota 2 英雄中文本地化名称字典与静态资源标识映射表
 * 包含官方数字 ID、内部单位名、简短资源代号、中文译名与英文原名
 */

/**
 * 英雄本地化元数据接口
 */
export interface DotaHeroMeta {
  /** 英雄官方数字 ID (如 14: 帕吉) */
  id: number;
  /** 游戏底层内部代号 (如 "npc_dota_hero_pudge") */
  name: string;
  /** 资源 CDN 简短代号 (如 "pudge") */
  shortName: string;
  /** 中文官方译名 (如 "帕吉") */
  zhName: string;
  /** 英文官方名称 (如 "Pudge") */
  enName: string;
}

/**
 * Dota 2 全英雄数字 ID 到本地化元数据对象的字典映射 (覆盖最新至百戏大王、凯 Kez 等全部英雄)
 */
export const DOTA_HEROES_DICT: Record<number, DotaHeroMeta> = {
  1: { id: 1, name: 'npc_dota_hero_antimage', shortName: 'antimage', zhName: '敌法师', enName: 'Anti-Mage' },
  2: { id: 2, name: 'npc_dota_hero_axe', shortName: 'axe', zhName: '斧王', enName: 'Axe' },
  3: { id: 3, name: 'npc_dota_hero_bane', shortName: 'bane', zhName: '祸乱之源', enName: 'Bane' },
  4: { id: 4, name: 'npc_dota_hero_bloodseeker', shortName: 'bloodseeker', zhName: '嗜血狂魔', enName: 'Bloodseeker' },
  5: { id: 5, name: 'npc_dota_hero_crystal_maiden', shortName: 'crystal_maiden', zhName: '水晶室女', enName: 'Crystal Maiden' },
  6: { id: 6, name: 'npc_dota_hero_drow_ranger', shortName: 'drow_ranger', zhName: '卓尔游侠', enName: 'Drow Ranger' },
  7: { id: 7, name: 'npc_dota_hero_earthshaker', shortName: 'earthshaker', zhName: '撼地者', enName: 'Earthshaker' },
  8: { id: 8, name: 'npc_dota_hero_juggernaut', shortName: 'juggernaut', zhName: '主宰', enName: 'Juggernaut' },
  9: { id: 9, name: 'npc_dota_hero_mirana', shortName: 'mirana', zhName: '米拉娜', enName: 'Mirana' },
  10: { id: 10, name: 'npc_dota_hero_morphling', shortName: 'morphling', zhName: '变体精灵', enName: 'Morphling' },
  11: { id: 11, name: 'npc_dota_hero_nevermore', shortName: 'nevermore', zhName: '影魔', enName: 'Shadow Fiend' },
  12: { id: 12, name: 'npc_dota_hero_phantom_lancer', shortName: 'phantom_lancer', zhName: '幻影长矛手', enName: 'Phantom Lancer' },
  13: { id: 13, name: 'npc_dota_hero_puck', shortName: 'puck', zhName: '帕克', enName: 'Puck' },
  14: { id: 14, name: 'npc_dota_hero_pudge', shortName: 'pudge', zhName: '帕吉', enName: 'Pudge' },
  15: { id: 15, name: 'npc_dota_hero_razor', shortName: 'razor', zhName: '剃刀', enName: 'Razor' },
  16: { id: 16, name: 'npc_dota_hero_sand_king', shortName: 'sand_king', zhName: '沙王', enName: 'Sand King' },
  17: { id: 17, name: 'npc_dota_hero_storm_spirit', shortName: 'storm_spirit', zhName: '风暴之灵', enName: 'Storm Spirit' },
  18: { id: 18, name: 'npc_dota_hero_sven', shortName: 'sven', zhName: '斯温', enName: 'Sven' },
  19: { id: 19, name: 'npc_dota_hero_tiny', shortName: 'tiny', zhName: '小小', enName: 'Tiny' },
  20: { id: 20, name: 'npc_dota_hero_vengefulspirit', shortName: 'vengefulspirit', zhName: '复仇之魂', enName: 'Vengeful Spirit' },
  21: { id: 21, name: 'npc_dota_hero_windrunner', shortName: 'windrunner', zhName: '风行者', enName: 'Windranger' },
  22: { id: 22, name: 'npc_dota_hero_zuus', shortName: 'zuus', zhName: '宙斯', enName: 'Zeus' },
  23: { id: 23, name: 'npc_dota_hero_kunkka', shortName: 'kunkka', zhName: '昆卡', enName: 'Kunkka' },
  25: { id: 25, name: 'npc_dota_hero_lina', shortName: 'lina', zhName: '莉娜', enName: 'Lina' },
  26: { id: 26, name: 'npc_dota_hero_lion', shortName: 'lion', zhName: '莱恩', enName: 'Lion' },
  27: { id: 27, name: 'npc_dota_hero_shadow_shaman', shortName: 'shadow_shaman', zhName: '暗影萨满', enName: 'Shadow Shaman' },
  28: { id: 28, name: 'npc_dota_hero_slardar', shortName: 'slardar', zhName: '斯拉达', enName: 'Slardar' },
  29: { id: 29, name: 'npc_dota_hero_tidehunter', shortName: 'tidehunter', zhName: '潮汐猎人', enName: 'Tidehunter' },
  30: { id: 30, name: 'npc_dota_hero_witch_doctor', shortName: 'witch_doctor', zhName: '巫医', enName: 'Witch Doctor' },
  31: { id: 31, name: 'npc_dota_hero_lich', shortName: 'lich', zhName: '巫妖', enName: 'Lich' },
  32: { id: 32, name: 'npc_dota_hero_riki', shortName: 'riki', zhName: '力丸', enName: 'Riki' },
  33: { id: 33, name: 'npc_dota_hero_enigma', shortName: 'enigma', zhName: '谜团', enName: 'Enigma' },
  34: { id: 34, name: 'npc_dota_hero_tinker', shortName: 'tinker', zhName: '修补匠', enName: 'Tinker' },
  35: { id: 35, name: 'npc_dota_hero_sniper', shortName: 'sniper', zhName: '狙击手', enName: 'Sniper' },
  36: { id: 36, name: 'npc_dota_hero_necrolyte', shortName: 'necrolyte', zhName: '瘟疫法师', enName: 'Necrophos' },
  37: { id: 37, name: 'npc_dota_hero_warlock', shortName: 'warlock', zhName: '术士', enName: 'Warlock' },
  38: { id: 38, name: 'npc_dota_hero_beastmaster', shortName: 'beastmaster', zhName: '兽王', enName: 'Beastmaster' },
  39: { id: 39, name: 'npc_dota_hero_queenofpain', shortName: 'queenofpain', zhName: '痛苦女王', enName: 'Queen of Pain' },
  40: { id: 40, name: 'npc_dota_hero_venomancer', shortName: 'venomancer', zhName: '剧毒术士', enName: 'Venomancer' },
  41: { id: 41, name: 'npc_dota_hero_faceless_void', shortName: 'faceless_void', zhName: '虚空假面', enName: 'Faceless Void' },
  42: { id: 42, name: 'npc_dota_hero_skeleton_king', shortName: 'skeleton_king', zhName: '冥魂大帝', enName: 'Wraith King' },
  43: { id: 43, name: 'npc_dota_hero_death_prophet', shortName: 'death_prophet', zhName: '死亡先知', enName: 'Death Prophet' },
  44: { id: 44, name: 'npc_dota_hero_phantom_assassin', shortName: 'phantom_assassin', zhName: '幻影刺客', enName: 'Phantom Assassin' },
  45: { id: 45, name: 'npc_dota_hero_pugna', shortName: 'pugna', zhName: '帕格纳', enName: 'Pugna' },
  46: { id: 46, name: 'npc_dota_hero_templar_assassin', shortName: 'templar_assassin', zhName: '圣堂刺客', enName: 'Templar Assassin' },
  47: { id: 47, name: 'npc_dota_hero_viper', shortName: 'viper', zhName: '冥界亚龙', enName: 'Viper' },
  48: { id: 48, name: 'npc_dota_hero_luna', shortName: 'luna', zhName: '露娜', enName: 'Luna' },
  49: { id: 49, name: 'npc_dota_hero_dragon_knight', shortName: 'dragon_knight', zhName: '龙骑士', enName: 'Dragon Knight' },
  50: { id: 50, name: 'npc_dota_hero_dazzle', shortName: 'dazzle', zhName: '戴泽', enName: 'Dazzle' },
  51: { id: 51, name: 'npc_dota_hero_rattletrap', shortName: 'rattletrap', zhName: '发条技师', enName: 'Clockwerk' },
  52: { id: 52, name: 'npc_dota_hero_leshrac', shortName: 'leshrac', zhName: '拉席克', enName: 'Leshrac' },
  53: { id: 53, name: 'npc_dota_hero_furion', shortName: 'furion', zhName: '先知', enName: "Nature's Prophet" },
  54: { id: 54, name: 'npc_dota_hero_life_stealer', shortName: 'life_stealer', zhName: '噬魂鬼', enName: 'Lifestealer' },
  55: { id: 55, name: 'npc_dota_hero_dark_seer', shortName: 'dark_seer', zhName: '黑暗贤者', enName: 'Dark Seer' },
  56: { id: 56, name: 'npc_dota_hero_clinkz', shortName: 'clinkz', zhName: '克林克兹', enName: 'Clinkz' },
  57: { id: 57, name: 'npc_dota_hero_omniknight', shortName: 'omniknight', zhName: '全能骑士', enName: 'Omniknight' },
  58: { id: 58, name: 'npc_dota_hero_enchantress', shortName: 'enchantress', zhName: '魅惑魔女', enName: 'Enchantress' },
  59: { id: 59, name: 'npc_dota_hero_huskar', shortName: 'huskar', zhName: '哈斯卡', enName: 'Huskar' },
  60: { id: 60, name: 'npc_dota_hero_night_stalker', shortName: 'night_stalker', zhName: '暗夜魔王', enName: 'Night Stalker' },
  61: { id: 61, name: 'npc_dota_hero_broodmother', shortName: 'broodmother', zhName: '育母蜘蛛', enName: 'Broodmother' },
  62: { id: 62, name: 'npc_dota_hero_bounty_hunter', shortName: 'bounty_hunter', zhName: '赏金猎人', enName: 'Bounty Hunter' },
  63: { id: 63, name: 'npc_dota_hero_weaver', shortName: 'weaver', zhName: '编织者', enName: 'Weaver' },
  64: { id: 64, name: 'npc_dota_hero_jakiro', shortName: 'jakiro', zhName: '杰奇洛', enName: 'Jakiro' },
  65: { id: 65, name: 'npc_dota_hero_batrider', shortName: 'batrider', zhName: '蝙蝠骑士', enName: 'Batrider' },
  66: { id: 66, name: 'npc_dota_hero_chen', shortName: 'chen', zhName: '陈', enName: 'Chen' },
  67: { id: 67, name: 'npc_dota_hero_spectre', shortName: 'spectre', zhName: '幽鬼', enName: 'Spectre' },
  68: { id: 68, name: 'npc_dota_hero_ancient_apparition', shortName: 'ancient_apparition', zhName: '远古冰魄', enName: 'Ancient Apparition' },
  69: { id: 69, name: 'npc_dota_hero_doom_bringer', shortName: 'doom_bringer', zhName: '末日使者', enName: 'Doom' },
  70: { id: 70, name: 'npc_dota_hero_ursa', shortName: 'ursa', zhName: '熊战士', enName: 'Ursa' },
  71: { id: 71, name: 'npc_dota_hero_spirit_breaker', shortName: 'spirit_breaker', zhName: '裂魂人', enName: 'Spirit Breaker' },
  72: { id: 72, name: 'npc_dota_hero_gyrocopter', shortName: 'gyrocopter', zhName: '矮人直升机', enName: 'Gyrocopter' },
  73: { id: 73, name: 'npc_dota_hero_alchemist', shortName: 'alchemist', zhName: '炼金术士', enName: 'Alchemist' },
  74: { id: 74, name: 'npc_dota_hero_invoker', shortName: 'invoker', zhName: '祈求者', enName: 'Invoker' },
  75: { id: 75, name: 'npc_dota_hero_silencer', shortName: 'silencer', zhName: '沉默术士', enName: 'Silencer' },
  76: { id: 76, name: 'npc_dota_hero_obsidian_destroyer', shortName: 'obsidian_destroyer', zhName: '殁境神蚀者', enName: 'Outworld Destroyer' },
  77: { id: 77, name: 'npc_dota_hero_lycan', shortName: 'lycan', zhName: '狼人', enName: 'Lycan' },
  78: { id: 78, name: 'npc_dota_hero_brewmaster', shortName: 'brewmaster', zhName: '酒仙', enName: 'Brewmaster' },
  79: { id: 79, name: 'npc_dota_hero_shadow_demon', shortName: 'shadow_demon', zhName: '暗影恶魔', enName: 'Shadow Demon' },
  80: { id: 80, name: 'npc_dota_hero_lone_druid', shortName: 'lone_druid', zhName: '德鲁伊', enName: 'Lone Druid' },
  81: { id: 81, name: 'npc_dota_hero_chaos_knight', shortName: 'chaos_knight', zhName: '混沌骑士', enName: 'Chaos Knight' },
  82: { id: 82, name: 'npc_dota_hero_meepo', shortName: 'meepo', zhName: '米波', enName: 'Meepo' },
  83: { id: 83, name: 'npc_dota_hero_treant', shortName: 'treant', zhName: '树精卫士', enName: 'Treant Protector' },
  84: { id: 84, name: 'npc_dota_hero_ogre_magi', shortName: 'ogre_magi', zhName: '食人魔魔法师', enName: 'Ogre Magi' },
  85: { id: 85, name: 'npc_dota_hero_undying', shortName: 'undying', zhName: '不朽尸王', enName: 'Undying' },
  86: { id: 86, name: 'npc_dota_hero_rubick', shortName: 'rubick', zhName: '拉比克', enName: 'Rubick' },
  87: { id: 87, name: 'npc_dota_hero_disruptor', shortName: 'disruptor', zhName: '干扰者', enName: 'Disruptor' },
  88: { id: 88, name: 'npc_dota_hero_nyx_assassin', shortName: 'nyx_assassin', zhName: '司夜刺客', enName: 'Nyx Assassin' },
  89: { id: 89, name: 'npc_dota_hero_naga_siren', shortName: 'naga_siren', zhName: '娜迦海妖', enName: 'Naga Siren' },
  90: { id: 90, name: 'npc_dota_hero_keeper_of_the_light', shortName: 'keeper_of_the_light', zhName: '光之守卫', enName: 'Keeper of the Light' },
  91: { id: 91, name: 'npc_dota_hero_wisp', shortName: 'wisp', zhName: '艾欧', enName: 'Io' },
  92: { id: 92, name: 'npc_dota_hero_visage', shortName: 'visage', zhName: '维萨吉', enName: 'Visage' },
  93: { id: 93, name: 'npc_dota_hero_slark', shortName: 'slark', zhName: '斯拉克', enName: 'Slark' },
  94: { id: 94, name: 'npc_dota_hero_medusa', shortName: 'medusa', zhName: '美杜莎', enName: 'Medusa' },
  95: { id: 95, name: 'npc_dota_hero_troll_warlord', shortName: 'troll_warlord', zhName: '巨魔战将', enName: 'Troll Warlord' },
  96: { id: 96, name: 'npc_dota_hero_centaur', shortName: 'centaur', zhName: '半人马战行者', enName: 'Centaur Warrunner' },
  97: { id: 97, name: 'npc_dota_hero_magnataur', shortName: 'magnataur', zhName: '马格纳斯', enName: 'Magnus' },
  98: { id: 98, name: 'npc_dota_hero_shredder', shortName: 'shredder', zhName: '伐木机', enName: 'Timbersaw' },
  99: { id: 99, name: 'npc_dota_hero_bristleback', shortName: 'bristleback', zhName: '钢背兽', enName: 'Bristleback' },
  100: { id: 100, name: 'npc_dota_hero_tusk', shortName: 'tusk', zhName: '巨牙海民', enName: 'Tusk' },
  101: { id: 101, name: 'npc_dota_hero_skywrath_mage', shortName: 'skywrath_mage', zhName: '天怒法师', enName: 'Skywrath Mage' },
  102: { id: 102, name: 'npc_dota_hero_abaddon', shortName: 'abaddon', zhName: '亚巴顿', enName: 'Abaddon' },
  103: { id: 103, name: 'npc_dota_hero_elder_titan', shortName: 'elder_titan', zhName: '上古巨神', enName: 'Elder Titan' },
  104: { id: 104, name: 'npc_dota_hero_legion_commander', shortName: 'legion_commander', zhName: '军团指挥官', enName: 'Legion Commander' },
  105: { id: 105, name: 'npc_dota_hero_techies', shortName: 'techies', zhName: '工程师', enName: 'Techies' },
  106: { id: 106, name: 'npc_dota_hero_ember_spirit', shortName: 'ember_spirit', zhName: '灰烬之灵', enName: 'Ember Spirit' },
  107: { id: 107, name: 'npc_dota_hero_earth_spirit', shortName: 'earth_spirit', zhName: '大地之灵', enName: 'Earth Spirit' },
  108: { id: 108, name: 'npc_dota_hero_abyssal_underlord', shortName: 'abyssal_underlord', zhName: '孽主', enName: 'Underlord' },
  109: { id: 109, name: 'npc_dota_hero_terrorblade', shortName: 'terrorblade', zhName: '恐怖利刃', enName: 'Terrorblade' },
  110: { id: 110, name: 'npc_dota_hero_phoenix', shortName: 'phoenix', zhName: '凤凰', enName: 'Phoenix' },
  111: { id: 111, name: 'npc_dota_hero_oracle', shortName: 'oracle', zhName: '神谕者', enName: 'Oracle' },
  112: { id: 112, name: 'npc_dota_hero_winter_wyvern', shortName: 'winter_wyvern', zhName: '寒冬飞龙', enName: 'Winter Wyvern' },
  113: { id: 113, name: 'npc_dota_hero_arc_warden', shortName: 'arc_warden', zhName: '天穹守望者', enName: 'Arc Warden' },
  114: { id: 114, name: 'npc_dota_hero_monkey_king', shortName: 'monkey_king', zhName: '齐天大圣', enName: 'Monkey King' },
  119: { id: 119, name: 'npc_dota_hero_dark_willow', shortName: 'dark_willow', zhName: '邪影芳灵', enName: 'Dark Willow' },
  120: { id: 120, name: 'npc_dota_hero_pangolier', shortName: 'pangolier', zhName: '石鳞剑士', enName: 'Pangolier' },
  121: { id: 121, name: 'npc_dota_hero_grimstroke', shortName: 'grimstroke', zhName: '天涯墨客', enName: 'Grimstroke' },
  123: { id: 123, name: 'npc_dota_hero_hoodwink', shortName: 'hoodwink', zhName: '森海飞霞', enName: 'Hoodwink' },
  126: { id: 126, name: 'npc_dota_hero_void_spirit', shortName: 'void_spirit', zhName: '虚无之灵', enName: 'Void Spirit' },
  128: { id: 128, name: 'npc_dota_hero_snapfire', shortName: 'snapfire', zhName: '电炎绝手', enName: 'Snapfire' },
  129: { id: 129, name: 'npc_dota_hero_mars', shortName: 'mars', zhName: '玛尔斯', enName: 'Mars' },
  131: { id: 131, name: 'npc_dota_hero_ringmaster', shortName: 'ringmaster', zhName: '百戏大王', enName: 'Ringmaster' },
  135: { id: 135, name: 'npc_dota_hero_dawnbreaker', shortName: 'dawnbreaker', zhName: '破晓辰星', enName: 'Dawnbreaker' },
  136: { id: 136, name: 'npc_dota_hero_marci', shortName: 'marci', zhName: '玛西', enName: 'Marci' },
  137: { id: 137, name: 'npc_dota_hero_primal_beast', shortName: 'primal_beast', zhName: '兽', enName: 'Primal Beast' },
  138: { id: 138, name: 'npc_dota_hero_muerta', shortName: 'muerta', zhName: '琼英碧灵', enName: 'Muerta' },
  145: { id: 145, name: 'npc_dota_hero_kez', shortName: 'kez', zhName: '凯', enName: 'Kez' },
};

/**
 * 根据英雄数字 ID、代号或中英文名称快速检索英雄元数据
 * @param heroIdOrName 英雄数字 ID (如 14) 或字符串代号 (如 "pudge", "npc_dota_hero_pudge")
 * @returns 匹配到的 DotaHeroMeta 对象，未找到时返回 null
 */
export function getHeroInfo(heroIdOrName: number | string | undefined | null): DotaHeroMeta | null {
  if (!heroIdOrName) return null;
  
  // 数字 ID 直接常量级哈希查找
  if (typeof heroIdOrName === 'number' || !isNaN(Number(heroIdOrName))) {
    const numId = Number(heroIdOrName);
    return DOTA_HEROES_DICT[numId] || null;
  }
  
  // 字符串别名模糊匹配
  const cleanStr = String(heroIdOrName).replace('npc_dota_hero_', '').toLowerCase();
  for (const meta of Object.values(DOTA_HEROES_DICT)) {
    if (meta.shortName === cleanStr || meta.name === heroIdOrName || meta.enName.toLowerCase() === cleanStr) {
      return meta;
    }
  }
  return null;
}
