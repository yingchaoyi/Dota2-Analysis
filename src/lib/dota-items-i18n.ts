/**
 * @file dota-items-i18n.ts
 * @description Dota 2 物品中英文双语字典与属性/机制本地化工具
 * 支持 7.42 最新装备（如血腥投带、双蛇杖、瑞斯图尔的奉献、莫尔迪基安的护足、破天之矛、锻星炉、大战斗号角与 4 级中立圣物）、基础配件、合成神装与消耗品的中英文映射，
 * 并提供属性条目翻译、品质标签翻译、施法行为翻译以及合成/升级图谱计算。
 */

import { Language } from '../context/AppSettingsContext';
import { DOTA_ITEMS_MAP } from './dota-items';

/**
 * 物品英文内部代号 -> 官方简体中文名称映射表
 * 补充 DOTA_ITEMS_MAP 中缺失或仍为英文的条目，以及最新 7.42 版本新增/回归装备
 */
export const ITEM_ZH_NAMES_BY_CODE: Record<string, string> = {
  // 基础与配件 (Components & Secret Shop)
  blink: '闪烁匕首 (跳刀)',
  blades_of_attack: '攻击之爪',
  broadsword: '阔剑',
  chainmail: '锁子甲',
  claymore: '大剑',
  helm_of_iron_will: '铁意头盔',
  javelin: '标枪',
  mithril_hammer: '秘银锤',
  platemail: '板甲',
  quarterstaff: '短棍',
  quelling_blade: '压制之刃 (补刀斧)',
  ring_of_protection: '守护指环',
  gauntlets: '力量手套',
  slippers: '敏捷便鞋',
  mantle: '智力斗篷',
  branches: '铁树枝干',
  belt_of_strength: '力量腰带',
  boots_of_elves: '精灵布袋',
  robe: '法师长袍',
  circlet: '圆环',
  ogre_axe: '食人魔之斧',
  blade_of_alacrity: '欢欣之刃',
  staff_of_wizardry: '魔力法杖',
  diadem: '王冠',
  ultimate_orb: '极限法球',
  gloves: '加速手套',
  lifesteal: '吸血面具',
  ring_of_regen: '回复指环',
  sobi_mask: '贤者面罩',
  boots: '速度之靴',
  cloak: '抗魔斗篷',
  talisman_of_evasion: '闪避护符',
  ghost: '幽魂权杖',
  shadow_amulet: '暗影护符',
  ring_of_health: '治疗指环',
  void_stone: '虚无宝石',
  energy_booster: '能量之球',
  vitality_booster: '活力之球',
  point_booster: '精气之球',
  hyperstone: '振奋宝石',
  demon_edge: '恶魔刀锋',
  mystic_staff: '神秘法杖',
  reaver: '掠夺者之斧',
  eagle: '鹰歌弓',
  relic: '圣者遗物',
  cornucopia: '丰饶之环',
  tiara_of_selemene: '赛丽蒙妮之冠',
  blitz_knuckles: '闪电指套',
  voodoo_mask: '巫毒面具',
  fluffy_hat: '毛毛帽',
  wind_lace: '风灵之纹',
  orb_of_venom: '淬毒之珠',
  blight_stone: '枯萎之珠',
  infused_raindrop: '凝魂之露',
  ring_of_tarrasque: '恐鳌之戒',
  wizard_hat: '巫师帽',
  crown: '王冠',
  chasm_stone: '裂隙之石',
  splintmail: '片甲',
  shawl: '披巾',
  soul_booster: '振魂石',

  // 消耗品 (Consumables)
  tpscroll: '回城卷轴',
  clarity: '净化药水',
  faerie_fire: '仙灵之火',
  smoke_of_deceit: '诡计之雾',
  ward_observer: '侦查守卫 (假眼)',
  ward_sentry: '岗哨守卫 (真眼)',
  ward_dispenser: '侦查与岗哨守卫',
  enchanted_mango: '魔法芒果',
  flask: '治疗药膏',
  tango: '树之祭祀 (吃树)',
  tango_single: '树之祭祀 (共享)',
  dust: '显影之尘',
  gem: '真视宝石',
  bottle: '魔瓶',
  blood_grenade: '血腥榴弹',
  famango: '治疗莲花',
  great_famango: '大治疗莲花',
  greater_famango: '巨型治疗莲花',
  aegis: '不朽之守护',
  cheese: '奶酪',
  refresher_shard: '刷新球碎片',
  roshans_banner: '肉山的战旗',
  aghanims_shard: '阿哈利姆魔晶',
  aghanims_shard_roshan: '阿哈利姆魔晶 (肉山)',
  moon_shard: '银月之晶',
  courier: '动物信使',
  flying_courier: '飞行信使',

  // 常见基础升级 (Common / Boots / Early)
  magic_stick: '魔棒',
  magic_wand: '大魔棒',
  bracer: '护腕',
  wraith_band: '怨灵系带',
  null_talisman: '空灵挂件',
  soul_ring: '魂之戒',
  orb_of_corrosion: '腐蚀之球',
  orb_of_frost: '冰霜之珠',
  falcon_blade: '猎鹰战刃',
  power_treads: '动力鞋 (假腿)',
  phase_boots: '相位鞋',
  tranquil_boots: '静谧之鞋',
  arcane_boots: '秘法鞋',
  travel_boots: '远行鞋',
  travel_boots_2: '远行鞋 II',
  oblivion_staff: '空明杖',
  pers: '坚韧球',
  hand_of_midas: '迈达斯之手 (点金手)',
  headdress: '恢复头巾',
  buckler: '玄冥盾牌',
  ring_of_basilius: '王者之戒',
  urn_of_shadows: '影之灵龛 (骨灰盒)',
  pavise: '长盾',

  // 辅助与功能装 (Support / Utility)
  mekansm: '梅肯斯姆',
  vladmir: '弗拉迪米尔的祭品',
  pipe: '洞察烟斗',
  guardian_greaves: '卫士胫甲 (大鞋)',
  boots_of_bearing: '宽容之靴 (大绿鞋)',
  spirit_vessel: '魂之灵瓮 (大骨灰)',
  holy_locket: '圣洁吊坠',
  glimmer_cape: '微光披风',
  force_staff: '原力法杖 (推推棒)',
  aether_lens: '以太透镜',
  veil_of_discord: '纷争面纱',
  solar_crest: '炎阳纹章',
  ancient_janggo: '韧鼓',
  rod_of_atos: '阿托斯之棍',
  cyclone: 'Eul的神圣法杖 (吹风)',
  wind_waker: '风之杖 (大吹风)',
  solar_crest_2: '炎阳纹章',
  helm_of_the_dominator: '支配头盔',
  helm_of_the_overlord: '统御头盔 (大支配)',

  // 法系核心装 (Magical / Caster)
  dagon: '达贡之神力',
  dagon_2: '达贡之神力 2级',
  dagon_3: '达贡之神力 3级',
  dagon_4: '达贡之神力 4级',
  dagon_5: '达贡之神力 5级',
  orchid: '紫怨',
  bloodthorn: '血棘',
  ultimate_scepter: '阿哈利姆神杖 (A杖)',
  ultimate_scepter_2: '阿哈利姆福佑 (吞A)',
  ultimate_scepter_roshan: '阿哈利姆福佑 (肉山)',
  refresher: '刷新球',
  sheepstick: '邪恶镰刀 (羊刀)',
  octarine_core: '玲珑心',
  kaya: '慧光',
  kaya_and_sange: '慧夜对剑',
  yasha_and_kaya: '散慧对剑',
  phylactery: '灵匣',
  angels_demise: '绝刃',
  khanda: '绝刃',
  ethereal_blade: '虚灵之刃 (虚灵刀)',
  witch_blade: '巫师之刃',
  devastator: '圣斧 (魔斧)',
  parasma: '圣斧 (帕拉斯玛)',
  gungir: '缚灵索 (大电锤)',
  meteor_hammer: '陨星锤',
  revenants_brooch: '亡灵胸针',
  shivas_guard: '希瓦的守护 (冰甲)',
  bloodstone: '血精石',
  eternal_shroud: '永世法衣',

  // 防御与生存装 (Armor / Defense)
  hood_of_defiance: '挑战头巾',
  vanguard: '先锋盾',
  crimson_guard: '赤红甲',
  blade_mail: '刃甲',
  aeon_disk: '永恒之盘 (盘子)',
  lotus_orb: '清莲宝珠 (莲花)',
  sphere: '林肯法球',
  hurricane_pike: '飓风长戟 (大推推)',
  black_king_bar: '黑皇杖 (BKB)',
  linkens_sphere: '林肯法球',
  heart: '恐鳌之心 (龙心)',
  assault: '强袭胸甲',
  heavens_halberd: '天堂之戟',
  pipe_of_insight: '洞察烟斗',
  overwhelming_blink: '盛势闪烁匕首 (力量跳)',
  swift_blink: '迅疾闪烁匕首 (敏捷跳)',
  arcane_blink: '秘奥闪烁匕首 (智力跳)',

  // 物理输出与攻击特效装 (Weapons / Carry)
  dragon_lance: '魔龙枪',
  sange: '散华',
  yasha: '夜叉',
  sange_and_yasha: '散夜对剑 (双刀)',
  manta: '幻影斧 (分身斧)',
  armlet: '莫尔迪基安的臂章',
  invis_sword: '影刃 (隐刀)',
  silver_edge: '白银之锋 (大隐刀)',
  basher: '碎颅锤 (晕锤)',
  abyssal_blade: '深渊之刃 (大晕锤)',
  bfury: '狂战斧',
  monkey_king_bar: '金箍棒',
  radiance: '辉耀',
  lesser_crit: '水晶剑',
  greater_crit: '代达罗斯之殇 (大炮)',
  butterfly: '蝴蝶',
  rapier: '圣剑',
  desolator: '黯灭',
  diffusal_blade: '净魂之刃 (散失)',
  disperser: '散魂剑 (大散失)',
  maelstrom: '漩涡 (电锤)',
  mjollnir: '雷神之锤 (大电锤)',
  echo_sabre: '回音战刃 (连击刀)',
  harpoon: '鱼叉',
  mage_slayer: '法师克星',
  nullifier: '否决坠饰',
  satanic: '撒旦之邪力',
  skadi: '斯嘉蒂之眼 (冰眼)',
  mask_of_madness: '疯狂面具 (疯脸)',
  helm_of_the_undying: '不朽头盔',
  hydras_breath: '怪蛇之息',
  specialists_array: '行家阵列',
  crellas_crozier: '克莱拉牧杖',
  consecrated_wraps: '圣化护服',
  essence_distiller: '精之灵器',
  wraith_pact: '怨灵之契',

  // 7.42 新增装备与魔方掉落 (Patch 7.42 New Items)
  bloodslinger: '血腥投带',
  caduceus: '双蛇杖',
  ristuls_devotion: '瑞斯图尔的奉献',
  berserkers_sabatons: '莫尔迪基安的护足',
  skypiercer: '破天之矛',
  starforge: '锻星炉',
  horn_of_battle_greater: '大战斗号角',
  red_ledger: '悬红',
  brick: '板砖',
  balmhook: '镇痛之钩',
  vile_phial: '邪恶药瓶',
  helm_of_the_hivemind: '虫巢思维头盔',
  imp_claw: '魔童之爪',

  weighted_dice: '加重骰子',
  chipped_vest: '碎裂背心',
  ash_legion_shield: '余烬军团战盾',
  riftshadow_prism: '影墟棱晶',
  metamorphic_mandible: '变态上颚',
  idol_of_screeauk: '丝奎奥克神像',
  flayers_bota: '剥皮血囊',
  spellslinger: '咏咒之坠',
  prophets_pendulum: '先知灵摆',
  stonefeather_satchel: '石羽小包',
  enchanters_bauble: '附魔师之椟',
  harmonizer: '协和',
  conjurers_catalyst: '咒术师触媒',
  foragers_kit: '采菌套具',
  partisans_brand: '天游烙印',
  unrelenting_eye: '不屈之眼',
  crippling_crossbow: '致残之弩',
  gunpowder_gauntlets: '火药手套',
  searing_signet: '灼热印戒',
  serrated_shiv: '锯齿短刀',
  kobold_cup: '狗头人酒杯',
  dormant_curio: '休眠珍品',
  jidi_pollen_bag: '基迪花粉袋',
  sisters_shroud: '修女裹尸布',
  gale_guard: '狂风护卫',
  magnifying_monocle: '放大单片镜',
  dagger_of_ristul: '瑞斯图尔匕首',
  possessed_mask: '附魂面具',
  avianas_feather: '艾维娜之羽',
  whisper_of_the_dread: '恐惧低语',
  heavy_blade: '行巫之祸',
  demonicon: '冥灵书',
  minotaur_horn: '恶牛角',
  pogo_stick: '杂技玩具',

  // 常见中立物品 (Neutral Items)
  arcane_ring: '奥术指环',
  broom_handle: '扫帚柄',
  faded_broach: '暗淡胸针',
  iron_talon: '寒铁钢爪',
  keen_optic: '基恩镜片',
  ocean_heart: '海洋之心',
  poor_mans_shield: '穷鬼盾',
  royal_jelly: '蜂王浆',
  trusty_shovel: '可靠铁铲',
  fairys_trinket: '仙灵饰品',
  pig_pole: '豚杆',
  tumblers_toy: '杂技玩具',
  lance_of_pursuit: '追击之矛',
  occult_bracelet: '玄奥手镯',
  seeds_of_serenity: '宁静之种',
  duelist_gloves: '决斗家手套',
  spark_of_courage: '勇气之光',
  safety_bubble: '安全泡泡',
  mana_draught: '魔力药水',
  sister_shroud: '修女裹尸布',
  rippers_lash: '开膛手鞭',
  polliwog_charm: '蝌蚪护符',
  orb_of_destruction: '毁灭灵球',
  vambrace: '臂甲',
  dragon_scale: '炎龙之鳞',
  essence_ring: '精华指环',
  grove_bow: '林野长弓',
  nether_shawl: '幽冥披巾',
  philosophers_stone: '贤者石',
  pupils_gift: '学徒之礼',
  ring_of_aquila: '天鹰之戒',
  quicksilver_amulet: '银水护符',
  bullwhip: '蛮牛鞭',
  brigands_blade: '强盗之刃',
  eye_of_the_vizier: '维齐尔之眼',
  gossamer_cape: '蛛丝斗篷',
  vampire_fangs: '吸血鬼獠牙',
  light_collector: '聚光器',
  ironwood_tree: '铁木之树',
  ceremonial_robe: '祭礼长袍',
  cloak_of_flames: '火焰斗篷',
  elven_tunic: '精灵外衣',
  enchanted_quiver: '魔力箭袋',
  mind_breaker: '破心者',
  paladin_sword: '圣骑士之剑',
  quickening_charm: '加速护符',
  spider_legs: '网虫腿',
  titan_sliver: '泰坦残片',
  blast_rig: '爆破装置',
  psychic_headband: '通灵头带',
  dandelion_amulet: '蒲公英护符',
  defiant_shell: '不屈甲壳',
  doubloon: '双倍金币',
  nemesis_curse: '天罚诅咒',
  craggy_coat: '崎岖外衣',
  flicker: '闪灵',
  havoc_hammer: '浩劫巨锤',
  illusionists_cape: '幻术师披风',
  magic_lamp: '神灯',
  ninja_gear: '忍者用具',
  penta_edged_sword: '五锋长剑',
  princes_knife: '亲王短刀',
  spell_prism: '法术棱镜',
  the_leveller: '平世剑',
  timeless_relic: '永恒遗物',
  trickster_cloak: '诡计之披风',
  ascetic_cap: '苦行僧之帽',
  stormcrafter: '风暴宝器',
  martyrs_plate: '殉道者板甲',
  rattlecage: '响尾囚笼',
  ancient_guardian: '远古守护者',
  apex: '极',
  ballista: '弩炮',
  book_of_the_dead: '死灵之书',
  ex_machina: '机械之心',
  fallen_sky: '天崩',
  force_boots: '原力鞋',
  giants_ring: '巨人之戒',
  mirror_shield: '神镜盾',
  pirate_hat: '海盗帽',
  seer_stone: '先哲之石',
  stygian_desolator: '寂灭',
  arcanists_armor: '奥术师铠甲',
  force_field: '原力场',
  unwavering_condition: '坚定信念',
  magic_needle: '魔力缝衣针',
  book_of_shadows: '暗影之书',
  outworld_staff: '星界法杖',
  pyrrhic_cloak: '惨胜斗篷',
  dezun_bloodrite: '德尊血祭',
  giant_maul: '巨人战锤',
  divine_regalia: '神圣王权',
  miniboss_minion_summoner: '魔方信物',
};

/**
 * 获取物品的本地化主名称
 */
export function getLocalizedItemName(item: any, language: Language = 'zh'): string {
  if (!item) return '';
  const code = String(item.key || item.name || item.code || '').trim();
  const numId = Number(item.id);
  const enName = item.enName || item.dname || (numId && DOTA_ITEMS_MAP[numId]?.name) || code.replace(/_/g, ' ');

  if (language === 'en') {
    return enName || (numId ? `Item #${numId}` : '');
  }

  // 中文模式：优先字典中文名 -> DOTA_ITEMS_MAP 中文名（且不等于英文名） -> 英文名兜底
  const zhFromDict = code ? ITEM_ZH_NAMES_BY_CODE[code] : undefined;
  if (zhFromDict) return zhFromDict;

  if (item.zhName && item.zhName !== enName) return item.zhName;

  if (numId && DOTA_ITEMS_MAP[numId]?.zhName) {
    const mapZh = DOTA_ITEMS_MAP[numId].zhName!;
    if (mapZh !== DOTA_ITEMS_MAP[numId].name) {
      return mapZh;
    }
  }

  // 如果是卷轴
  if (code.startsWith('recipe_')) {
    const baseCode = code.replace(/^recipe_/, '');
    const baseZh = ITEM_ZH_NAMES_BY_CODE[baseCode];
    if (baseZh) return `${baseZh} 制作卷轴`;
    return `${enName.replace(/\s*Recipe$/i, '')} 制作卷轴`;
  }

  return enName || (numId ? `物品 #${numId}` : '');
}

/**
 * 获取副标题 (中文模式下展示英文官方原名对照；若本身相同则返回空)
 */
export function getItemSubtitle(item: any, language: Language = 'zh'): string {
  if (!item) return '';
  const primary = getLocalizedItemName(item, language);
  const code = String(item.key || item.name || item.code || '').trim();
  const numId = Number(item.id);
  const enName = item.enName || item.dname || (numId && DOTA_ITEMS_MAP[numId]?.name) || '';

  if (language === 'zh' && enName && primary !== enName && !primary.includes(enName)) {
    return enName;
  }
  if (language === 'en' && code) {
    return code;
  }
  return '';
}

/**
 * 物品品质 / 中立等级翻译
 */
export function translateQuality(qual?: string, tier?: number, language: Language = 'zh'): { label: string; colorClass: string } {
  if (tier && tier >= 1 && tier <= 5) {
    const tierNamesZh = ['', '一级中立装备', '二级中立装备', '三级中立装备', '四级中立装备', '五级中立装备'];
    const tierColors = [
      '',
      'text-slate-600 dark:text-slate-300',
      'text-emerald-600 dark:text-emerald-400',
      'text-sky-600 dark:text-sky-400',
      'text-purple-600 dark:text-purple-400',
      'text-amber-600 dark:text-amber-400',
    ];
    return {
      label: language === 'zh' ? tierNamesZh[tier] : `Tier ${tier} Neutral`,
      colorClass: tierColors[tier] || 'text-slate-600 dark:text-slate-300',
    };
  }

  const q = (qual || '').toLowerCase();
  if (q === 'artifact') {
    return {
      label: language === 'zh' ? '神器装备' : 'Artifact',
      colorClass: 'text-amber-600 dark:text-amber-400',
    };
  }
  if (q === 'epic') {
    return {
      label: language === 'zh' ? '史诗装备' : 'Epic',
      colorClass: 'text-purple-600 dark:text-purple-400',
    };
  }
  if (q === 'rare') {
    return {
      label: language === 'zh' ? '稀有装备' : 'Rare',
      colorClass: 'text-sky-600 dark:text-sky-400',
    };
  }
  if (q === 'common') {
    return {
      label: language === 'zh' ? '普通装备' : 'Common',
      colorClass: 'text-emerald-600 dark:text-emerald-400',
    };
  }
  if (q === 'secret_shop') {
    return {
      label: language === 'zh' ? '神秘商店' : 'Secret Shop',
      colorClass: 'text-indigo-600 dark:text-indigo-400',
    };
  }
  if (q.includes('consumable')) {
    return {
      label: language === 'zh' ? '消耗品' : 'Consumable',
      colorClass: 'text-teal-600 dark:text-teal-400',
    };
  }
  if (q === 'component') {
    return {
      label: language === 'zh' ? '基础配件' : 'Component',
      colorClass: 'text-slate-600 dark:text-slate-300',
    };
  }
  return {
    label: language === 'zh' ? '标准装备' : 'Standard',
    colorClass: 'text-slate-600 dark:text-slate-300',
  };
}

/**
 * 技能释放类型翻译 (active / passive / use / upgrade / toggle)
 */
export function translateAbilityType(type: string, language: Language = 'zh'): string {
  const t = (type || '').toLowerCase();
  if (language === 'en') {
    return t ? t.charAt(0).toUpperCase() + t.slice(1) : 'Effect';
  }
  const map: Record<string, string> = {
    active: '主动技能',
    passive: '被动效果',
    use: '消耗使用',
    upgrade: '升级强化',
    toggle: '切换开关',
  };
  return map[t] || '技能效果';
}

/**
 * 施法行为翻译
 */
const BEHAVIOR_ZH_MAP: Record<string, string> = {
  'No Target': '无目标',
  'Unit Target': '单位目标',
  'Point Target': '地点目标',
  'Passive': '被动',
  'Instant Cast': '瞬发',
  'AOE': '范围效果',
  'Channeled': '持续施法',
  'Autocast': '自动施法',
  'Toggle': '开关',
  'Directional': '方向性',
};

export function formatBehaviors(behavior: string | string[] | undefined, language: Language = 'zh'): string[] {
  if (!behavior) return [];
  const arr = Array.isArray(behavior) ? behavior : [behavior];
  return arr
    .filter(b => typeof b === 'string' && b.trim() && b !== 'Hidden')
    .map(b => (language === 'zh' ? (BEHAVIOR_ZH_MAP[b] || b) : b));
}

/**
 * 属性显示文本翻译 (如 "+ 15 Strength" -> "+ 15 力量")
 */
const ATTRIB_LABEL_ZH: Array<[RegExp, string]> = [
  [/All Attributes/gi, '全属性'],
  [/All Stats/gi, '全属性'],
  [/Primary Attribute/gi, '主属性'],
  [/Strength/gi, '力量'],
  [/Agility/gi, '敏捷'],
  [/Intelligence/gi, '智力'],
  [/Attack Speed/gi, '攻击速度'],
  [/Attack Range \(Ranged Only\)/gi, '攻击距离（仅远程）'],
  [/Attack Range \(Melee Only\)/gi, '攻击距离（仅近战）'],
  [/Attack Range/gi, '攻击距离'],
  [/Cast Range/gi, '施法距离'],
  [/Movement Speed/gi, '移动速度'],
  [/Move Speed/gi, '移动速度'],
  [/Health Regeneration/gi, '生命恢复'],
  [/Mana Regeneration/gi, '魔法恢复'],
  [/Health Regen/gi, '生命恢复'],
  [/Mana Regen/gi, '魔法恢复'],
  [/Health Restoration/gi, '生命恢复增强'],
  [/Max Health/gi, '最大生命值'],
  [/Max Mana/gi, '最大魔法值'],
  [/Health/gi, '生命值'],
  [/Mana/gi, '魔法值'],
  [/Magic Resistance/gi, '魔法抗性'],
  [/Status Resistance/gi, '状态抗性'],
  [/Slow Resistance/gi, '减速抗性'],
  [/Spell Amplification/gi, '技能增强'],
  [/Spell Amp/gi, '技能增强'],
  [/Spell Lifesteal/gi, '技能吸血'],
  [/Lifesteal/gi, '攻击吸血'],
  [/Cooldown Reduction/gi, '冷却时间减少'],
  [/Mana Cost Reduction/gi, '魔法消耗减少'],
  [/Evasion/gi, '闪避'],
  [/Armor/gi, '护甲'],
  [/Damage/gi, '攻击力'],
  [/Projectile Speed/gi, '弹道速度'],
  [/AoE Radius/gi, '技能作用范围'],
  [/Area of Effect/gi, '技能作用范围'],
  [/Gold Per Minute/gi, '每分钟金钱'],
  [/Night Vision/gi, '夜间视野'],
  [/Day Vision/gi, '白天视野'],
  [/Vision Range/gi, '视野范围'],
  [/Heal Amplification/gi, '治疗增强'],
  [/HP Regen Amplification/gi, '生命恢复增强'],
  [/Mana Regen Amplification/gi, '魔法恢复增强'],
  [/Debuff Duration Amplification/gi, '负面效果持续时间延长'],
  [/Model Scale/gi, '模型体积'],
];

const PARAM_KEY_ZH: Record<string, string> = {
  duration: '持续时间',
  radius: '作用范围',
  aura_radius: '光环范围',
  blink_range: '闪烁距离',
  blink_damage_cooldown: '受击禁用时间',
  proc_chance: '触发几率 (%)',
  proc_dmg_pct: '额外弹道普攻伤害 (%)',
  proc_dmg_pct_primary_tooltip: '主目标普攻伤害 (%)',
  base_proc_dmg: '额外基础伤害',
  base_attack_range: '基础攻击距离加成',
  damage: '伤害',
  damage_base: '基础伤害',
  damage_bonus: '额外伤害（近战）',
  damage_bonus_ranged: '额外伤害（远程）',
  bonus_damage: '攻击力加成',
  bonus_strength: '力量加成',
  bonus_agility: '敏捷加成',
  bonus_intellect: '智力加成',
  bonus_intelligence: '智力加成',
  bonus_all_stats: '全属性加成',
  bonus_stat: '切换属性加成',
  bonus_armor: '护甲加成',
  bonus_health: '生命值加成',
  bonus_mana: '魔法值加成',
  bonus_health_regen: '生命恢复加成',
  bonus_mana_regen: '魔法恢复加成',
  bonus_movement_speed: '移动速度加成',
  bonus_movement_speed_melee: '移动速度加成（近战）',
  bonus_movement_speed_ranged: '移动速度加成（远程）',
  bonus_primary_stat: '主属性加成',
  bonus_secondary_stat: '次属性加成',
  bonus_spell_amp: '技能增强 (%)',
  bonus_magic_resistance: '魔法抗性 (%)',
  bonus_attack_speed: '攻击速度',
  bonus_evasion: '闪避几率 (%)',
  evasion: '闪避几率 (%)',
  movement_slow: '移动速度减缓 (%)',
  slow: '移动速度减缓 (%)',
  slow_duration: '减速持续 (秒)',
  attack_slow: '攻击速度减缓',
  lifetime: '持续时间 (秒)',
  vision_range_tooltip: '视野范围',
  health: '生命值',
  health_regen: '每秒生命恢复',
  health_restore: '生命恢复总量',
  mana_restore: '魔法恢复总量',
  restore_time: '恢复时间 (秒)',
  replenish_amount: '恢复量',
  replenish_radius: '恢复范围',
  aura_mana_regen: '光环回蓝',
  aura_health_regen: '光环回血',
  aura_armor: '光环护甲',
  aura_attack_speed: '光环攻速',
  aura_damage: '每秒灼烧伤害',
  aura_damage_illusions: '幻象每秒灼烧伤害',
  poison_duration: '中毒持续 (秒)',
  poison_damage_per_second: '每秒最大生命值伤害 (%)',
  count: '额外目标数',
  secondary_target_range_bonus: '额外搜索距离',
  secondary_target_angle: '扇形角度',
  spell_reduce: '魔抗提升 (%)',
  active_mres_reduction: '降低魔抗 (%)',
  int_damage_multiplier: '智力伤害倍率',
  illusion_duration: '幻象持续 (秒)',
  images_count: '幻象数量',
  invuln_duration: '无敌时间 (秒)',
  damage_block_melee: '近战格挡',
  damage_block_ranged: '远程格挡',
  block_chance: '格挡几率 (%)',
  block_cooldown: '抵挡冷却 (秒)',
  crit_chance: '暴击几率 (%)',
  crit_multiplier: '暴击倍率 (%)',
  crit_mult: '暴击倍率 (%)',
  cleave_damage_percent: '分裂伤害 (%)',
  cleave_ending_width: '分裂末端宽度',
  cleave_distance: '分裂距离',
  bash_chance_melee: '重击几率（近战 %）',
  bash_chance_ranged: '重击几率（远程 %）',
  bash_duration: '眩晕时间 (秒)',
  bash_cooldown: '重击内置冷却 (秒)',
  lifesteal_percent: '攻击吸血 (%)',
  spell_lifesteal: '技能吸血 (%)',
  creep_lifesteal_reduction_pct: '非英雄吸血衰减 (%)',
  heal_amount: '治疗量',
  mana_amount: '回蓝量',
  max_charges: '最大充能',
  initial_charges: '初始充能',
  tooltip_charges: '可用次数',
  buff_duration: '增益持续 (秒)',
  debuff_duration: '减益持续 (秒)',
  windwalk_duration: '隐身持续 (秒)',
  windwalk_movement_speed: '隐身移速加成 (%)',
  windwalk_bonus_damage: '破隐一击伤害',
  backstab_duration: '破坏被动持续 (秒)',
  max_movement_speed: '目标移速上限',
  enemy_length: '敌我推开距离',
  push_length: '推进距离',
  max_attacks: '无视距离攻击次数',
  range_duration: '攻击加成持续 (秒)',
  cast_range_enemy: '对敌施法距离',
  cast_range_bonus: '施法距离加成',
  mana_cost_tooltip: '魔法消耗',
  rune_expire_time: '神符自动激活 (秒)',
  passive_cooldown: '被动触发间隔 (秒)',
  status_resistance: '状态抗性 (%)',
  hp_regen_amp: '生命恢复增强 (%)',
  heal_amp: '治疗增强 (%)',
  mp_regen_amp: '魔法恢复增强 (%)',
  cooldown_reduction: '冷却缩减 (%)',
  mana_cost_reduction: '魔耗降低 (%)',
  silence_duration: '沉默持续 (秒)',
  silence_damage_percent: '结算额外伤害 (%)',
  sheep_duration: '妖术持续 (秒)',
  break_duration: '破坏持续 (秒)',
  chain_damage: '连环闪电伤害',
  chain_strikes: '跳跃次数',
  chain_radius: '跳跃范围',
  static_damage: '静电反击伤害',
  static_strikes: '静电目标数',
  barrier_amount: '护盾吸收量',
  barrier_duration: '护盾持续 (秒)',
  spell_barrier_amount: '魔法护盾吸收量',
  // 7.42 新增装备机制参数
  impact_damage: '命中伤害',
  impact_damage_units: '冲击伤害（单位）',
  impact_radius: '冲击范围',
  burn_dps_units: '每秒灼烧伤害',
  burn_duration: '灼烧持续 (秒)',
  stun_duration: '眩晕时间 (秒)',
  land_time: '陨石落地延迟 (秒)',
  max_duration: '持续施法时间 (秒)',
  movespeed_slow_max: '最高减速 (%)',
  movespeed_slow_min: '最低减速 (%)',
  tick_rate: '伤害间隔 (秒)',
  damage_over_time: '持续伤害',
  bonus_spell_damage: '额外技能伤害',
  enemy_proc_cooldown: '对敌触发冷却 (秒)',
  ally_proc_cooldown: '对友触发冷却 (秒)',
  enemy_cast_range: '对敌施法距离',
  lifesteal_aura: '光环攻击吸血 (%)',
  spell_lifesteal_aura: '光环技能吸血 (%)',
  damage_aura: '光环攻击力加成 (%)',
  mana_regen_aura: '光环魔法恢复',
  armor_aura: '光环护甲',
  lifesteal_creeps_tooltip: '非英雄吸血比例 (%)',
  unholy_bonus_damage: '开启额外攻击力',
  unholy_bonus_strength: '开启额外力量',
  unholy_bonus_armor: '开启额外护甲',
  phase_movement_speed: '近战移速加成 (%)',
  phase_movement_speed_ranged: '远程移速加成 (%)',
  disarm_duration: '缴械持续 (秒)',
  close_radius: '近身触发范围',
  buff_cooldown_acceleration_pct: '冷却加速 (%)',
  cast_range: '施法距离加成',
  bonus_cast_range: '每名同化英雄额外施法距离',
  hp_loss_pct: '每名同化英雄生命值降低 (%)',
};

const TOKEN_ZH_DICT: Record<string, string> = {
  bonus: '加成',
  base: '基础',
  proc: '触发',
  dmg: '伤害',
  damage: '伤害',
  pct: '(%)',
  percent: '(%)',
  primary: '主目标',
  secondary: '次要目标',
  tooltip: '',
  duration: '持续时间',
  radius: '范围',
  range: '距离',
  cooldown: '冷却',
  chance: '几率',
  speed: '速度',
  movement: '移动',
  attack: '攻击',
  armor: '护甲',
  magic: '魔法',
  resistance: '抗性',
  health: '生命',
  mana: '魔法',
  regen: '恢复',
  heal: '治疗',
  slow: '减速',
  stun: '眩晕',
  silence: '沉默',
  max: '最大',
  min: '最小',
  melee: '近战',
  ranged: '远程',
  illusion: '幻象',
  illusions: '幻象',
  aura: '光环',
  stack: '叠加',
  stacks: '层数',
  charge: '充能',
  charges: '充能',
  reduction: '降低',
  amp: '增强',
  lifesteal: '吸血',
  spell: '技能',
  crit: '暴击',
  barrier: '护盾',
  block: '格挡',
  cast: '施法',
  extra: '额外',
  target: '目标',
  targets: '目标',
  enemy: '敌人',
  ally: '友军',
  creep: '小兵',
  hero: '英雄',
  tick: '间隔',
  interval: '间隔',
  threshold: '阈值',
  multiplier: '倍率',
  scale: '缩放',
  vision: '视野',
  angle: '角度',
  count: '数量',
  amount: '数值',
};

function translateParamKeyFallback(rawKey: string): string {
  const lower = rawKey.toLowerCase();
  if (PARAM_KEY_ZH[lower]) return PARAM_KEY_ZH[lower];

  const parts = lower
    .split('_')
    .filter((p) => p && p !== 'tooltip');
  const translated = parts.map((p) => TOKEN_ZH_DICT[p]).filter(Boolean);
  if (translated.length >= Math.max(1, Math.ceil(parts.length * 0.6))) {
    return translated.join(' ');
  }
  return rawKey.replace(/_/g, ' ').replace(/\b\w/g, (c: string) => c.toUpperCase());
}

export interface FormattedAttribRow {
  key: string;
  text: string;
  isPrimaryStat: boolean;
  label: string;
  value: string;
}

export function formatItemAttributes(
  attrib: any[] | undefined,
  language: Language = 'zh',
  specialValueLabels?: Record<string, string>
): {
  primaryStats: FormattedAttribRow[];
  mechanicParams: FormattedAttribRow[];
} {
  if (!Array.isArray(attrib) || attrib.length === 0) {
    return { primaryStats: [], mechanicParams: [] };
  }

  const IGNORED_KEYS = new Set([
    'max_level',
    'model_scale',
    'tooltip_damage_outgoing_melee',
    'tooltip_damage_outgoing_ranged',
    'tooltip_damage_incoming_total_pct',
    'images_do_damage_percent_melee',
    'images_do_damage_percent_ranged',
    'images_take_damage_percent',
  ]);

  const primaryStats: FormattedAttribRow[] = [];
  const mechanicParams: FormattedAttribRow[] = [];

  attrib.forEach((entry) => {
    if (!entry || !entry.key || IGNORED_KEYS.has(entry.key)) return;
    const valStr = String(entry.value ?? '').trim();
    if (!valStr) return;

    const lowerKey = String(entry.key).toLowerCase();

    if (entry.display && typeof entry.display === 'string') {
      let formatted = entry.display.replace(/\{value\}/g, valStr).replace(/%%/g, '%').trim();
      if (language === 'zh') {
        ATTRIB_LABEL_ZH.forEach(([regex, zh]) => {
          formatted = formatted.replace(regex, zh);
        });
      }
      primaryStats.push({
        key: entry.key,
        text: formatted,
        isPrimaryStat: true,
        label: formatted,
        value: valStr,
      });
    } else if (entry.key.startsWith('bonus_') && PARAM_KEY_ZH[lowerKey]) {
      const label = language === 'zh' ? PARAM_KEY_ZH[lowerKey] : entry.key.replace(/^bonus_/, '').replace(/_/g, ' ');
      primaryStats.push({
        key: entry.key,
        text: `+ ${valStr} ${label}`,
        isPrimaryStat: true,
        label,
        value: valStr,
      });
    } else {
      const readableEn = entry.key.replace(/_/g, ' ').replace(/\b\w/g, (c: string) => c.toUpperCase());
      const valveLabel = specialValueLabels?.[lowerKey];
      const label =
        language === 'zh'
          ? (PARAM_KEY_ZH[lowerKey] || valveLabel || translateParamKeyFallback(entry.key))
          : readableEn;
      mechanicParams.push({
        key: entry.key,
        text: `${label}: ${valStr}`,
        isPrimaryStat: false,
        label,
        value: valStr,
      });
    }
  });

  return { primaryStats, mechanicParams };
}

/**
 * 格式化冷却 / 魔法消耗 / 生命消耗字段
 */
export function formatResourceValue(val: number | boolean | string | number[] | undefined): string | null {
  if (val === undefined || val === null || val === false || val === 0 || val === '0') return null;
  if (Array.isArray(val)) {
    const filtered = val.filter(v => v !== null && v !== undefined && Number(v) > 0);
    return filtered.length > 0 ? filtered.join(' / ') : null;
  }
  const str = String(val).trim();
  if (!str || str === 'false' || str === '0') return null;
  return str;
}

/**
 * 清理有效的合成配件列表，并计算制作卷轴费用与可合成上级装备
 */
export function getCleanComponents(components: any): string[] {
  if (!Array.isArray(components)) return [];
  return components
    .filter((c): c is string => typeof c === 'string' && c.trim().length > 0 && c !== 'ability_base');
}

export function computeRecipeCost(item: any, itemsMap: Record<string, any>): number {
  if (!item || !item.cost) return 0;
  const comps = getCleanComponents(item.components);
  if (comps.length === 0) return 0;
  const compSum = comps.reduce((sum, slug) => {
    const comp = itemsMap[slug];
    return sum + (comp && typeof comp.cost === 'number' ? comp.cost : 0);
  }, 0);
  const diff = Number(item.cost) - compSum;
  return diff > 0 ? diff : 0;
}
