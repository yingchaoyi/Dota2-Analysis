/**
 * @file dota-shop-layout.ts
 * @description Dota 2 7.42 游戏内商店标准三栏（基础物品 / 升级物品 / 中立物品）分类与顺序布局定义
 * 严格同步 Dota 2 7.42 官方 shops.txt 与中立物品 4 级圣物池结构：
 * - 新增：血腥投带、双蛇杖、瑞斯图尔的奉献、莫尔迪基安的护足、破天之矛、锻星炉、大战斗号角，以及回归的短棍与片甲
 * - 移除：标枪、统御头盔、绝刃（英灵胸针移入 3 级中立物品）
 * - 中立物品：由 5 级精简为 4 级（0:00 / 15:00 / 30:00 / 50:00），每级 12 件圣物（4 池 × 3 件）
 */

export const CURRENT_DOTA_PATCH = '7.42';

export interface ShopSubSection {
  id: string;
  enTitle: string;
  zhTitle: string;
  timeHint?: string;
  items: string[];
  isSecretShop?: boolean;
}

export interface NeutralTierSection {
  tier: number;
  enTitle: string;
  zhTitle: string;
  timeHint: string;
  items: string[];
}

export interface ShopMainColumn {
  id: 'basics' | 'upgrades' | 'neutral';
  enTitle: string;
  zhTitle: string;
  sections: ShopSubSection[];
}

export const SHOP_BASICS_SECTIONS: ShopSubSection[] = [
  {
    id: 'consumables',
    enTitle: 'CONSUMABLES',
    zhTitle: '消耗品',
    items: [
      'tpscroll',
      'clarity',
      'faerie_fire',
      'smoke_of_deceit',
      'ward_observer',
      'ward_sentry',
      'enchanted_mango',
      'flask',
      'tango',
      'blood_grenade',
      'dust',
      'bottle',
      'infused_raindrop',
      'aghanims_shard',
    ],
  },
  {
    id: 'attributes',
    enTitle: 'ATTRIBUTES',
    zhTitle: '属性',
    items: [
      'branches',
      'gauntlets',
      'slippers',
      'mantle',
      'circlet',
      'belt_of_strength',
      'boots_of_elves',
      'robe',
      'crown',
      'ogre_axe',
      'blade_of_alacrity',
      'staff_of_wizardry',
      'diadem',
      'ghost',
    ],
  },
  {
    id: 'equipment',
    enTitle: 'EQUIPMENT',
    zhTitle: '军备',
    items: [
      'quelling_blade',
      'ring_of_protection',
      'blades_of_attack',
      'orb_of_frost',
      'gloves',
      'chainmail',
      'broadsword',
      'blight_stone',
      'quarterstaff',
      'splintmail',
      'claymore',
      'orb_of_venom',
      'blitz_knuckles',
      'helm_of_iron_will',
      'mithril_hammer',
    ],
  },
  {
    id: 'miscellaneous',
    enTitle: 'MISCELLANEOUS',
    zhTitle: '奥术',
    items: [
      'ring_of_regen',
      'sobi_mask',
      'wind_lace',
      'magic_stick',
      'fluffy_hat',
      'wizard_hat',
      'boots',
      'voodoo_mask',
      'shawl',
      'shadow_amulet',
      'gem',
      'lifesteal',
      'cloak',
      'chasm_stone',
      'blink',
    ],
  },
  {
    id: 'secret_shop',
    enTitle: 'SECRET SHOP',
    zhTitle: '神秘商店',
    isSecretShop: true,
    items: [
      'ring_of_health',
      'void_stone',
      'talisman_of_evasion',
      'platemail',
      'ring_of_tarrasque',
      'tiara_of_selemene',
      'hyperstone',
      'demon_edge',
      'vitality_booster',
      'energy_booster',
      'point_booster',
      'relic',
      'reaver',
      'eagle',
      'mystic_staff',
      'ultimate_orb',
    ],
  },
];

export const SHOP_UPGRADES_SECTIONS: ShopSubSection[] = [
  {
    id: 'accessories',
    enTitle: 'ACCESSORIES',
    zhTitle: '配件',
    items: [
      'magic_wand',
      'bracer',
      'wraith_band',
      'null_talisman',
      'power_treads',
      'soul_ring',
      'orb_of_corrosion',
      'bloodslinger',
      'phase_boots',
      'falcon_blade',
      'pers',
      'oblivion_staff',
      'travel_boots',
      'mask_of_madness',
      'hand_of_midas',
      'moon_shard',
    ],
  },
  {
    id: 'support',
    enTitle: 'SUPPORT',
    zhTitle: '辅助',
    items: [
      'ring_of_basilius',
      'headdress',
      'urn_of_shadows',
      'tranquil_boots',
      'arcane_boots',
      'mekansm',
      'essence_distiller',
      'ancient_janggo',
      'force_staff',
      'guardian_greaves',
      'spirit_vessel',
      'boots_of_bearing',
      'caduceus',
      'holy_locket',
      'glimmer_cape',
      'pipe',
    ],
  },
  {
    id: 'magical',
    enTitle: 'MAGICAL',
    zhTitle: '法术',
    items: [
      'veil_of_discord',
      'rod_of_atos',
      'cyclone',
      'meteor_hammer',
      'bloodstone',
      'gungir',
      'wind_waker',
      'starforge',
      'aether_lens',
      'phylactery',
      'dagon',
      'orchid',
      'ultimate_scepter',
      'crellas_crozier',
      'octarine_core',
      'bloodthorn',
      'ultimate_scepter_2',
      'refresher',
      'ethereal_blade',
      'sheepstick',
    ],
  },
  {
    id: 'armor',
    enTitle: 'ARMOR',
    zhTitle: '防具',
    items: [
      'buckler',
      'pavise',
      'vanguard',
      'armlet',
      'vladmir',
      'solar_crest',
      'crimson_guard',
      'berserkers_sabatons',
      'ristuls_devotion',
      'blade_mail',
      'helm_of_the_dominator',
      'consecrated_wraps',
      'soul_booster',
      'aeon_disk',
      'lotus_orb',
      'black_king_bar',
      'shivas_guard',
      'sphere',
      'assault',
      'heart',
    ],
  },
  {
    id: 'weapons',
    enTitle: 'WEAPONS',
    zhTitle: '武器',
    items: [
      'lesser_crit',
      'basher',
      'maelstrom',
      'invis_sword',
      'greater_crit',
      'abyssal_blade',
      'mjollnir',
      'silver_edge',
      'mage_slayer',
      'heavens_halberd',
      'desolator',
      'bfury',
      'nullifier',
      'skypiercer',
      'manta',
      'radiance',
      'monkey_king_bar',
      'satanic',
      'butterfly',
      'rapier',
    ],
  },
  {
    id: 'artifacts',
    enTitle: 'ARTIFACTS',
    zhTitle: '圣物',
    items: [
      'sange',
      'yasha',
      'kaya',
      'dragon_lance',
      'kaya_and_sange',
      'sange_and_yasha',
      'yasha_and_kaya',
      'hurricane_pike',
      'echo_sabre',
      'diffusal_blade',
      'witch_blade',
      'specialists_array',
      'harpoon',
      'disperser',
      'devastator',
      'hydras_breath',
      'overwhelming_blink',
      'swift_blink',
      'arcane_blink',
      'skadi',
    ],
  },
];

/**
 * 7.42 官方 4 级中立物品圣物池 (每级 4 池 × 3 件 = 12 件)
 */
export const NEUTRAL_TIER_META: NeutralTierSection[] = [
  {
    tier: 1,
    enTitle: 'TIER 1',
    zhTitle: '一级中立',
    timeHint: '0:00+',
    items: [
      'chipped_vest',
      'ash_legion_shield',
      'possessed_mask',
      'dormant_curio',
      'red_ledger',
      'weighted_dice',
      'polliwog_charm',
      'seeds_of_serenity',
      'foragers_kit',
      'kobold_cup',
      'stonefeather_satchel',
      'pogo_stick',
    ],
  },
  {
    tier: 2,
    enTitle: 'TIER 2',
    zhTitle: '二级中立',
    timeHint: '15:00+',
    items: [
      'psychic_headband',
      'safety_bubble',
      'metamorphic_mandible',
      'jidi_pollen_bag',
      'brick',
      'crippling_crossbow',
      'imp_claw',
      'gunpowder_gauntlets',
      'defiant_shell',
      'partisans_brand',
      'spellslinger',
      'mana_draught',
    ],
  },
  {
    tier: 3,
    enTitle: 'TIER 3',
    zhTitle: '三级中立',
    timeHint: '30:00+',
    items: [
      'prophets_pendulum',
      'dandelion_amulet',
      'idol_of_screeauk',
      'balmhook',
      'rattlecage',
      'stormcrafter',
      'enchanters_bauble',
      'ceremonial_robe',
      'harmonizer',
      'vile_phial',
      'serrated_shiv',
      'revenants_brooch',
    ],
  },
  {
    tier: 4,
    enTitle: 'TIER 4',
    zhTitle: '四级中立',
    timeHint: '50:00+',
    items: [
      'fallen_sky',
      'flicker',
      'minotaur_horn',
      'mind_breaker',
      'divine_regalia',
      'heavy_blade',
      'helm_of_the_hivemind',
      'dezun_bloodrite',
      'conjurers_catalyst',
      'giants_ring',
      'demonicon',
      'riftshadow_prism',
    ],
  },
];

/**
 * 肉山、魔方与莲花池掉落物（包含 7.42 新增魔方掉落：大战斗号角）
 */
export const SHOP_SPECIAL_DROPS_SECTION: ShopSubSection = {
  id: 'roshan_tormentor',
  enTitle: 'ROSHAN & TORMENTOR',
  zhTitle: '肉山 / 魔方 / 莲花',
  items: [
    'horn_of_battle_greater',
    'aegis',
    'cheese',
    'refresher_shard',
    'roshans_banner',
    'famango',
    'great_famango',
    'greater_famango',
  ],
};

/**
 * 7.42 中立装备 slug -> 等级 (1-4) 映射表，兜底 dotaconstants 中缺失的 tier 字段
 */
export const NEUTRAL_ITEM_TIER_BY_CODE: Record<string, number> = NEUTRAL_TIER_META.reduce(
  (acc, sec) => {
    sec.items.forEach((slug) => {
      acc[slug] = sec.tier;
    });
    return acc;
  },
  {} as Record<string, number>
);

export const SECRET_SHOP_CODES = new Set([
  'ring_of_health',
  'void_stone',
  'talisman_of_evasion',
  'platemail',
  'ring_of_tarrasque',
  'tiara_of_selemene',
  'hyperstone',
  'demon_edge',
  'vitality_booster',
  'energy_booster',
  'point_booster',
  'relic',
  'reaver',
  'eagle',
  'mystic_staff',
  'ultimate_orb',
]);

/**
 * 7.42 新增或回归装备代号集合
 */
export const PATCH_742_NEW_ITEM_CODES = new Set([
  'bloodslinger',
  'caduceus',
  'ristuls_devotion',
  'berserkers_sabatons',
  'skypiercer',
  'starforge',
  'quarterstaff',
  'horn_of_battle_greater',
  'red_ledger',
  'brick',
  'balmhook',
  'vile_phial',
  'helm_of_the_hivemind',
  'imp_claw',
  'flicker',
  'giants_ring',
  'mind_breaker',
]);

/**
 * 截至 7.42 已从商店移除的旧版装备（用于过滤可合成路线，同时仍兼容旧比赛详情跳转）
 */
export const REMOVED_OR_LEGACY_ITEM_CODES = new Set([
  'javelin',
  'helm_of_the_overlord',
  'angels_demise',
  'wraith_pact',
  'eternal_shroud',
  'necronomicon',
  'necronomicon_2',
  'necronomicon_3',
  'trident',
  'medallion_of_courage',
  'iron_talon',
  'diffusal_blade_2',
  'hood_of_defiance',
  'cornucopia',
]);
