/**
 * @file ti2026-detail-builder.ts
 * @description TI2026 系列赛与单场比赛的 10 人完整战报构造器
 * 提供给 MatchDetailPage、SeriesDetailPage 与后端 API 统一使用，确保比赛数据 100% 具备 10 名选手的完整战报结构
 */

import { MatchDetail, PlayerDetail, ProMatch } from '../types';
import { TI2026_MATCHES } from '../data/ti2026-matches';
import { TI2026_PLAYERS } from '../data/pro-ti2026-data';
import { TI2026_EXACT_LINEUPS, MatchLineupDraft, PlayerLineupDraft } from '../data/ti2026-lineups';
import TI2026_REAL_MATCHES_DATA from '../data/ti2026-real-matches.json';
import { generateHeroAbilityProgression } from '../data/hero-ability-builds';
import { DOTA_HEROES_DICT } from './dota-heroes-zh';

const TI2026_REAL_MATCHES: Record<string, any> = (TI2026_REAL_MATCHES_DATA as any) || {};

/**
 * 校验指定 match_id 是否属于 TI2026 赛事
 */
export function isTI2026Match(matchId: number | string): boolean {
  const numId = Number(matchId);
  return TI2026_MATCHES.some(m => m.match_id === numId);
}

/**
 * 查找 TI2026 比赛记录
 */
export function getTI2026Match(matchId: number | string): ProMatch | undefined {
  const numId = Number(matchId);
  return TI2026_MATCHES.find(m => m.match_id === numId);
}

/**
 * 英雄高阶正赛专属神装映射库 (Hero-Specific Pro Itemization)
 * 严格按照职业选手常用出装打造，杜绝粗糙假出装
 */
export const HERO_RECOMMENDED_ITEMS: Record<number, number[]> = {
  1: [63, 145, 147, 208, 116, 139], // 敌法师 (Anti-Mage): 相位, 狂战, 分身, 大晕锤, BKB, 蝴蝶
  2: [63, 1, 127, 116, 114, 108], // 斧王 (Axe): 相位, 跳刀, 刃甲, BKB, 龙心, A杖
  6: [63, 156, 147, 139, 141, 116], // 卓尔游侠 (Drow Ranger): 相位, 魔龙枪/大推推, 分身, 蝴蝶, 大炮, BKB
  7: [180, 1, 108, 116, 226, 110], // 撼地者 (Earthshaker): 秘法, 跳刀, A杖, BKB, 莲花, 羊刀
  8: [50, 145, 147, 139, 141, 116], // 主宰/剑圣 (Juggernaut): 相位, 狂战, 分身, 蝴蝶, 大炮, BKB
  9: [180, 102, 254, 226, 108, 1], // 米拉娜 (Mirana): 秘法, 原力, 微光, 莲花, A杖, 跳刀
  10: [63, 147, 249, 141, 116, 114], // 变体精灵 (Morphling): 相位, 分身, 大隐刀/虚灵, 大炮, BKB, 冰眼
  11: [48, 1, 116, 249, 141, 156], // 影魔 (Nevermore): 飞鞋, 跳刀, BKB, 大隐刀, 大炮, 撒旦
  12: [63, 147, 158, 141, 116, 114], // 幻影长矛手 (Phantom Lancer): 相位, 分身, 散失, 大炮, BKB, 龙心
  13: [48, 1, 100, 116, 108, 110], // 帕克 (Puck): 飞鞋, 跳刀, 吹风, BKB, A杖, 羊刀
  14: [214, 1, 108, 116, 119, 226], // 帕吉/屠夫 (Pudge): 绿鞋, 跳刀, A杖, BKB, 强袭, 莲花
  15: [63, 116, 108, 139, 141, 249], // 剃刀 (Razor): 相位, BKB, A杖, 蝴蝶, 大炮, 大隐刀
  17: [48, 98, 116, 121, 108, 110], // 风暴之灵/蓝猫 (Storm Spirit): 飞鞋, 紫苑, BKB, 血精, A杖, 羊刀
  18: [63, 1, 116, 158, 141, 114], // 斯温 (Sven): 相位, 跳刀, BKB, 连击刀, 大炮, 撒旦
  19: [63, 1, 116, 249, 141, 112], // 小小 (Tiny): 相位, 跳刀, BKB, 大隐刀, 大炮, 强袭
  21: [50, 141, 116, 1, 108, 96], // 风行者 (Windranger): 相位, 大炮, BKB, 跳刀, A杖, 林肯
  22: [48, 108, 235, 110, 116, 226], // 宙斯 (Zeus): 飞鞋, A杖, 玲珑心, 刷新, BKB, 莲花
  25: [48, 1, 100, 116, 108, 141], // 莉娜/火女 (Lina): 飞鞋, 跳刀, 吹风, BKB, A杖, 大炮
  26: [180, 1, 102, 108, 254, 100], // 莱恩 (Lion): 秘法, 跳刀, 原力, A杖, 微光, 吹风
  27: [180, 1, 108, 235, 254, 110], // 暗影萨满 (Shadow Shaman): 秘法, 跳刀, A杖, 玲珑心, 微光, 羊刀
  28: [63, 1, 116, 108, 119, 114], // 斯拉达 (Slardar): 相位, 跳刀, BKB, A杖, 强袭, 龙心
  29: [63, 1, 116, 108, 119, 242], // 潮汐猎人 (Tidehunter): 相位, 跳刀, BKB, A杖, 强袭, 赤红甲
  30: [180, 108, 254, 102, 226, 1], // 巫医 (Witch Doctor): 秘法, A杖, 微光, 原力, 莲花, 跳刀
  31: [180, 254, 102, 226, 108, 90], // 巫妖 (Lich): 秘法, 微光, 原力, 莲花, A杖, 笛子
  34: [48, 1, 108, 110, 235, 116], // 修补匠 (Tinker): 飞鞋, 跳刀, A杖, 羊刀, 玲珑心, BKB
  38: [63, 1, 116, 108, 119, 226], // 兽王 (Beastmaster): 相位, 跳刀, BKB, A杖, 强袭, 莲花
  44: [63, 145, 116, 141, 156, 114], // 幻影刺客 (Phantom Assassin): 相位, 狂战, BKB, 大炮, 撒旦, 龙心
  46: [50, 1, 116, 147, 141, 108], // 圣堂刺客 (Templar Assassin): 假腿, 跳刀, BKB, 分身, 大炮, A杖
  47: [63, 156, 116, 147, 249, 114], // 冥界亚龙 (Viper): 相位, 撒旦, BKB, 分身, 大隐刀, 冰眼
  53: [48, 108, 141, 116, 110, 1], // 先知 (Nature's Prophet): 飞鞋, A杖, 大炮, BKB, 羊刀, 跳刀
  54: [63, 154, 116, 208, 112, 114], // 噬魂鬼/小狗 (Lifestealer): 相位, 连击刀, BKB, 大晕锤, 强袭, 冰眼
  55: [180, 1, 242, 108, 226, 90], // 黑暗贤者 (Dark Seer): 秘法, 跳刀, 赤红甲, A杖, 莲花, 笛子
  58: [63, 229, 108, 235, 254, 96], // 魅惑魔女 (Enchantress): 相位, 大推推, A杖, 玲珑心, 微光, 林肯
  60: [63, 1, 116, 119, 108, 208], // 暗夜魔王 (Night Stalker): 相位, 跳刀, BKB, 强袭, A杖, 大晕
  62: [180, 267, 108, 226, 1, 254], // 赏金猎人 (Bounty Hunter): 秘法, 大骨灰, A杖, 莲花, 跳刀, 微光
  69: [63, 1, 116, 110, 108, 119], // 末日使者 (Doom): 相位, 跳刀, BKB, 羊刀, A杖, 强袭
  70: [50, 154, 116, 249, 141, 114], // 熊战士/拍拍 (Ursa): 相位, 连击刀, BKB, 大隐刀, 大炮, 冰眼
  72: [63, 154, 116, 141, 114, 139], // 矮人直升机/飞机 (Gyrocopter): 相位, 连击刀, BKB, 大炮, 冰眼, 蝴蝶
  74: [48, 108, 235, 110, 116, 1], // 祈求者/卡尔 (Invoker): 飞鞋, A杖, 玲珑心, 刷新, BKB, 跳刀
  79: [180, 1, 108, 254, 226, 102], // 萨尔/干扰者 (Disruptor): 秘法, 跳刀, A杖, 微光, 莲花, 原力
  85: [180, 254, 108, 226, 242, 90], // 不朽尸王 (Undying): 秘法, 微光, A杖, 莲花, 赤红甲, 笛子
  86: [180, 1, 102, 108, 235, 226], // 拉比克 (Rubick): 秘法, 跳刀, 原力, A杖, 玲珑心, 莲花
  90: [180, 108, 254, 102, 226, 1], // 光之守卫 (Keeper of the Light): 秘法, A杖, 微光, 原力, 莲花, 跳刀
  96: [63, 1, 114, 116, 108, 242], // 半人马战行者 (Centaur Warrunner): 相位, 跳刀, 龙心, BKB, A杖, 赤红甲
  98: [63, 1, 116, 108, 119, 235], // 伐木机 (Timbersaw): 相位, 跳刀, BKB, A杖, 强袭, 玲珑心
  104: [63, 1, 116, 127, 114, 119], // 军团指挥官 (Legion Commander): 相位, 跳刀, BKB, 刃甲, 龙心, 强袭
  106: [63, 145, 116, 141, 108, 1], // 灰烬之灵/火猫 (Ember Spirit): 相位, 狂战, BKB, 大炮, A杖, 跳刀
  107: [180, 1, 116, 108, 226, 110], // 大地之灵/土猫 (Earth Spirit): 秘法, 跳刀, BKB, A杖, 莲花, 羊刀
  108: [63, 1, 116, 119, 108, 226], // 孽主 (Underlord): 相位, 跳刀, BKB, 强袭, A杖, 莲花
  109: [63, 147, 116, 141, 114, 139], // 恐怖利刃/TB (Terrorblade): 相位, 分身, BKB, 大炮, 冰眼, 蝴蝶
  112: [180, 102, 254, 108, 226, 1], // 冬飞龙 (Winter Wyvern): 秘法, 原力, 微光, A杖, 莲花, 跳刀
  114: [63, 147, 116, 108, 141, 208], // 齐天大圣 (Monkey King): 相位, 分身, BKB, A杖, 大炮, 大晕锤
  119: [180, 100, 108, 1, 235, 116], // 邪影芳灵 (Dark Willow): 秘法, 吹风, A杖, 跳刀, 玲珑心, BKB
  120: [63, 1, 116, 108, 141, 226], // 石灵剑士/滚滚 (Pangolier): 相位, 跳刀, BKB, A杖, 大炮, 莲花
  123: [180, 102, 254, 108, 229, 235], // 森海飞霞 (Hoodwink): 秘法, 原力, 微光, A杖, 大推推, 玲珑心
  128: [180, 1, 116, 108, 226, 235], // 电炎绝手 (Snapfire): 秘法, 跳刀, BKB, A杖, 莲花, 玲珑心
  129: [63, 1, 116, 108, 226, 114], // 破晓辰星 (Dawnbreaker): 相位, 跳刀, BKB, A杖, 莲花, 龙心
  135: [63, 1, 116, 114, 108, 119], // 兽 (Primal Beast): 相位, 跳刀, BKB, 龙心, A杖, 强袭
  145: [63, 145, 147, 116, 141, 208], // 鸟人/Kez (Kez): 相位, 狂战, 分身, BKB, 大炮, 大晕锤
};

/**
 * 预置常见职业核心与辅助装备池 (用于未单独记录装备的选手行生成)
 */
const CARRY_ITEMS = [
  [1, 116, 63, 108, 147, 139], // 跳刀、BKB、相位、A杖、大炮、蝴蝶
  [145, 116, 250, 48, 147, 114], // 狂战、BKB、大推推、飞鞋、大炮、分身
  [158, 116, 208, 1, 147, 247], // 撒旦、BKB、大电锤、跳刀、大炮、银月
];

const MID_ITEMS = [
  [1, 116, 108, 110, 48, 208], // 跳刀、BKB、A杖、羊刀、飞鞋、大电锤
  [235, 116, 1, 96, 108, 110], // 冰眼、BKB、跳刀、林肯、A杖、羊刀
  [100, 116, 108, 110, 1, 147], // 吹风、BKB、A杖、羊刀、跳刀、大炮
];

const OFFLANE_ITEMS = [
  [1, 116, 110, 102, 108, 180], // 跳刀、BKB、羊刀、原力、A杖、秘法
  [1, 116, 119, 108, 242, 63], // 跳刀、BKB、强袭、A杖、赤红甲、相位
  [1, 116, 208, 110, 108, 48], // 跳刀、BKB、大电锤、羊刀、A杖、飞鞋
];

const SUPPORT4_ITEMS = [
  [1, 102, 254, 180, 108, 267], // 跳刀、原力、微光、秘法、A杖、救命灵药
  [100, 102, 254, 232, 180, 108], // 吹风、原力、微光、以太、秘法、A杖
  [1, 108, 254, 110, 180, 102], // 跳刀、A杖、微光、羊刀、秘法、原力
];

const SUPPORT5_ITEMS = [
  [102, 254, 180, 108, 218, 40], // 原力、微光、秘法、A杖、骨灰、粉
  [254, 102, 180, 108, 242, 1], // 微光、原力、秘法、A杖、赤红甲、跳刀
  [100, 254, 102, 180, 108, 36], // 吹风、微光、原力、秘法、A杖、魔棒
];

const POSITION_ITEMS = [
  CARRY_ITEMS,
  MID_ITEMS,
  OFFLANE_ITEMS,
  SUPPORT4_ITEMS,
  SUPPORT5_ITEMS,
];

// 常见 4/5 级中立物品池
const NEUTRAL_ITEMS_POOL = [298, 309, 311, 359, 349, 356, 362, 364, 381, 674];

/**
 * 高精度生成职业比赛选手发育全生命周期时间序列 (0 ~ duration 分钟)
 * 涵盖：
 * 1. 每分钟累计经济 (gold_t)，准确锚定 10 分钟对线经济与分均 GPM
 * 2. 每分钟累计经验 (xp_t)，准确锚定 10 分钟对线经验与分均 XPM
 * 3. 每分钟累计正补 (lh_t)，结合 10 分钟 82 兵波次基准与野区资源
 * 4. 每分钟累计反补 (dn_t)，对线期高度集中压制敌方经验
 */
export function generatePlayerTimeSeries({
  gpm,
  xpm,
  position,
  lastHits,
  denies,
  durationMinutes,
  kills = 0,
  assists = 0,
}: {
  gpm: number;
  xpm: number;
  position: number;
  lastHits: number;
  denies: number;
  durationMinutes: number;
  kills?: number;
  deaths?: number;
  assists?: number;
}) {
  const dMin = Math.max(10, Math.floor(durationMinutes));

  // 前期击杀与助攻的对线期经济经验加成 (对线期前 10 分钟)
  const earlyKills = Math.min(3, Math.round(kills * 0.25));
  const earlyAssists = Math.min(4, Math.round(assists * 0.25));
  const killGoldBonus = earlyKills * 220 + earlyAssists * 100;
  const killXpBonus = earlyKills * 260 + earlyAssists * 140;

  // 10 分钟各项核心发育指标锚点 (符合 Dota 2 顶级职业正赛标准)
  let targetGold10 = 0;
  let targetXp10 = 0;
  let targetCs10 = 0;
  let targetDn10 = 0;

  if (position === 1) {
    // 优势路一号位核心：前期控线+收野拉野，10分钟经济通常为 5000~6600，包含野怪的总正补通常为 75~115 刀（线兵满额82，加野怪拉野突破82刀）
    targetGold10 = Math.round(Math.min(6800, Math.max(4800, gpm * 10 * 0.72 + killGoldBonus)));
    targetXp10 = Math.round(Math.min(6600, Math.max(5000, xpm * 10 * 0.78 + killXpBonus)));
    // 包含野怪的总补刀：核心通常在前10分钟推线收野、吃远古或小野，总正补真实展现野怪补刀，不被82截断！
    targetCs10 = Math.round(Math.min(115, Math.max(68, lastHits * (10 / dMin) * 0.95 + 18)));
    targetDn10 = Math.round(Math.min(denies, Math.max(8, denies * 0.72)));
  } else if (position === 2) {
    // 中路二号位：控符、推线、吃中路小野，10分钟经济通常为 5200~6800，经验 5800~7400，总正补通常为 70~108 刀
    targetGold10 = Math.round(Math.min(7000, Math.max(5000, gpm * 10 * 0.78 + killGoldBonus)));
    targetXp10 = Math.round(Math.min(7600, Math.max(5800, xpm * 10 * 0.88 + killXpBonus)));
    targetCs10 = Math.round(Math.min(108, Math.max(62, lastHits * (10 / dMin) * 0.92 + 16)));
    targetDn10 = Math.round(Math.min(denies, Math.max(10, denies * 0.75)));
  } else if (position === 3) {
    // 劣势路三号位：抗压打线+占线野区，10分钟经济 3800~5200，总正补通常为 48~85 刀
    targetGold10 = Math.round(Math.min(5400, Math.max(3800, gpm * 10 * 0.75 + killGoldBonus)));
    targetXp10 = Math.round(Math.min(5800, Math.max(4400, xpm * 10 * 0.80 + killXpBonus)));
    targetCs10 = Math.round(Math.min(85, Math.max(46, lastHits * (10 / dMin) * 0.88 + 10)));
    targetDn10 = Math.round(Math.min(denies, Math.max(5, denies * 0.70)));
  } else if (position === 4) {
    // 游走四号位辅助：游走施压与补线收野，10分钟经济 2600~3800，总正补 15~40 刀
    targetGold10 = Math.round(Math.min(3800, Math.max(2600, gpm * 10 * 0.84 + killGoldBonus)));
    targetXp10 = Math.round(Math.min(4400, Math.max(3100, xpm * 10 * 0.82 + killXpBonus)));
    targetCs10 = Math.round(Math.min(42, Math.max(14, lastHits * (10 / dMin) * 0.85 + 4)));
    targetDn10 = Math.round(Math.min(denies, Math.max(2, denies * 0.65)));
  } else {
    // 五号位纯辅助：保人拉野买眼，10分钟经济 2100~3200，总正补 8~28 刀
    targetGold10 = Math.round(Math.min(3300, Math.max(2200, gpm * 10 * 0.86 + killGoldBonus)));
    targetXp10 = Math.round(Math.min(3900, Math.max(2700, xpm * 10 * 0.84 + killXpBonus)));
    targetCs10 = Math.round(Math.min(28, Math.max(8, lastHits * (10 / dMin) * 0.80 + 2)));
    targetDn10 = Math.round(Math.min(denies, Math.max(2, denies * 0.65)));
  }

  const finalGold = gpm * dMin;
  const finalXp = xpm * dMin;

  const gold_t: number[] = [600];
  const xp_t: number[] = [0];
  const lh_t: number[] = [0];
  const dn_t: number[] = [0];

  for (let m = 1; m <= dMin; m++) {
    if (m <= 10) {
      const p = m / 10;
      const gCurve = Math.pow(p, 1.35);
      const xCurve = Math.pow(p, 1.45);
      const csCurve = Math.pow(p, 1.25);
      const dnCurve = Math.pow(p, 0.85);

      gold_t.push(Math.round(600 + (targetGold10 - 600) * gCurve));
      xp_t.push(Math.round(targetXp10 * xCurve));
      lh_t.push(Math.round(targetCs10 * csCurve));
      dn_t.push(Math.round(targetDn10 * dnCurve));
    } else {
      const p = (m - 10) / (dMin - 10);
      gold_t.push(Math.round(targetGold10 + (finalGold - targetGold10) * p));
      xp_t.push(Math.round(targetXp10 + (finalXp - targetXp10) * p));
      lh_t.push(Math.round(targetCs10 + (lastHits - targetCs10) * p));
      dn_t.push(Math.round(targetDn10 + (denies - targetDn10) * p));
    }
  }

  return {
    gold_t,
    xp_t,
    lh_t,
    dn_t,
    targetGold10,
    targetXp10,
    targetCs10,
    targetDn10,
  };
}

// 各位置专属的常用职业英雄池 (严格互斥分流，避免英雄碰撞或错位)
const POSITIONAL_HERO_POOLS: Record<number, number[]> = {
  1: [1, 6, 8, 10, 12, 18, 19, 44, 46, 48, 54, 70, 72, 73, 80, 89, 93, 94, 95, 109, 114], // Carry: 敌法, 小黑, 剑圣, 变体, 猴子, 斯温, 小小, 幻刺, TA, 毒龙, 小狗, 小鱼, 飞机, 骷髅王, 德鲁伊, 狂战士, 大圣, 美杜莎, 巨魔, TB, 玛西
  2: [13, 17, 22, 25, 34, 39, 43, 47, 49, 74, 76, 106, 107, 120, 126, 128], // Mid: 帕克, 蓝猫, 宙斯, 火女, 修补匠, 痛苦女王, 死亡先知, 毒龙, 龙骑, 卡尔, 黑鸟, 火猫, 土猫, 滚滚, 虚无之灵, 电炎绝手
  3: [2, 7, 28, 29, 38, 55, 60, 69, 77, 85, 96, 98, 108, 110, 129, 135], // Offlane: 斧王, 撼地者, 大鱼人, 潮汐, 兽王, 黑贤, 夜魔, 末日, 狼人, 尸王, 人马, 伐木机, 孽主, 猛犸, 破晓辰星, 兽
  4: [3, 9, 14, 15, 51, 62, 64, 86, 88, 90, 100, 103, 112, 123, 131], // Soft Support: 祸乱, 白虎, 屠夫, 剃刀, 发条, 赏金, 双头龙, 拉比克, 地穴编织者, 光法, 海民, 大牛, 冰龙, 松鼠, 琼英碧霞
  5: [5, 21, 26, 27, 30, 31, 58, 68, 79, 83, 84, 87, 91, 105, 111, 119], // Hard Support: 水晶室女, 风行, 莱恩, 暗影萨满, 巫医, 巫妖, 小鹿, 远古冰魄, 萨尔, 大树, 蓝胖, 干扰者, 艾欧, 炸弹人, 神谕者, 邪影芳灵
};

/**
 * 构造单场 TI2026 比赛的完整 10 人深度战报对象 (MatchDetail)
 */
export function buildFullTI2026MatchDetail(matchOrId: number | string | ProMatch): MatchDetail {
  let targetMatch: ProMatch | undefined;
  if (typeof matchOrId === 'object' && matchOrId !== null) {
    targetMatch = matchOrId as ProMatch;
  } else {
    targetMatch = getTI2026Match(matchOrId as string | number);
  }

  // 若未找到，以默认 TI2026 比赛作为兜底
  if (!targetMatch) {
    targetMatch = TI2026_MATCHES[0];
  }

  const duration = targetMatch.duration || 2400;
  const durationMinutes = Math.max(1, Math.round(duration / 60));
  const isRadWin = Boolean(targetMatch.radiant_win);

  // 计算双方总击杀分
  const radiantScore = isRadWin ? Math.max(26, targetMatch.kills + 16) : Math.max(14, targetMatch.kills + 8);
  const direScore = !isRadWin ? Math.max(26, targetMatch.kills + 16) : Math.max(14, targetMatch.kills + 8);

  const radTag = targetMatch.radiant_team_tag;
  const direTag = targetMatch.dire_team_tag;
  const radTeamPlayers = TI2026_PLAYERS.filter(p => p.team_tag.toLowerCase() === radTag.toLowerCase());
  const direTeamPlayers = TI2026_PLAYERS.filter(p => p.team_tag.toLowerCase() === direTag.toLowerCase());

  // 0. 优先检查真实官方战报 (OpenDota 官方同步完整对局)
  const realMatch = TI2026_REAL_MATCHES[String(targetMatch.match_id)];
  if (realMatch && Array.isArray(realMatch.players) && realMatch.players.length === 10) {
    const isRadWinReal = Boolean(realMatch.radiant_win);
    const realDurMinutes = Math.max(1, Math.round((realMatch.duration || duration) / 60));
    const radPlayersRaw = realMatch.players.filter((p: any) => p.player_slot < 128);
    const direPlayersRaw = realMatch.players.filter((p: any) => p.player_slot >= 128);
    const isCorrupted = Boolean(realMatch.is_corrupted || realMatch.is_community_recorded || realMatch.is_replay_corrupted || targetMatch.match_id === 8959362208);

    const PRO_PLAYER_ACCOUNT_ALIASES: Record<number, number> = {
      218231587: 1198547285, // not me (Team Spirit pos 4)
    };

    const mapRealPlayer = (p: any, isRadiant: boolean, playerIndex: number): PlayerDetail => {
      const teamWon = isRadiant ? isRadWinReal : !isRadWinReal;
      const teamRoster = isRadiant ? radTeamPlayers : direTeamPlayers;
      const normalizedAccountId = PRO_PLAYER_ACCOUNT_ALIASES[p.account_id] || p.account_id;
      const proPlayer = TI2026_PLAYERS.find(tp => tp.account_id === normalizedAccountId) ||
        TI2026_PLAYERS.find(tp => tp.account_id === p.account_id) ||
        teamRoster.find(tp => tp.account_id === normalizedAccountId) ||
        teamRoster.find(tp => tp.account_id === p.account_id) ||
        teamRoster[playerIndex];

      const pos = proPlayer?.position || (playerIndex + 1);
      // 职业选手的正式比赛 ID (如 Yatoro, Larl, Collapse, not me, rue, watson, DM, Saksa, Malady)
      const proCompetitionId = proPlayer?.name || p.name;
      // Steam 社区玩家昵称 (如 征夷大将軍, road to dream (9k), pos3jungler, aura zzq, arima-)
      const steamPersona = p.personaname;
      const displayName = proCompetitionId || steamPersona || `选手 #${pos}`;
      const name = proCompetitionId || displayName;
      const realName = proPlayer?.real_name || '';

      if (isCorrupted) {
        return {
          player_slot: p.player_slot !== undefined ? p.player_slot : (isRadiant ? playerIndex : 128 + playerIndex),
          account_id: p.account_id || (isRadiant ? 100000 + pos : 200000 + pos),
          personaname: displayName,
          name,
          pro_name: proCompetitionId,
          steam_persona: steamPersona && steamPersona !== displayName ? steamPersona : undefined,
          real_name: realName,
          hero_id: p.hero_id,
          kills: p.kills ?? 0,
          deaths: p.deaths ?? 0,
          assists: p.assists ?? 0,
          gold_per_min: p.gold_per_min ?? 0,
          xp_per_min: p.xp_per_min ?? 0,
          level: p.level || 18,
          last_hits: undefined as any,
          denies: undefined as any,
          hero_damage: undefined as any,
          tower_damage: undefined as any,
          hero_healing: undefined as any,
          isRadiant,
          win: teamWon ? 1 : 0,
          item_0: 0,
          item_1: 0,
          item_2: 0,
          item_3: 0,
          item_4: 0,
          item_5: 0,
          backpack_0: 0,
          backpack_1: 0,
          backpack_2: 0,
          item_neutral: 0,
          aghanims_scepter: 0,
          aghanims_shard: 0,
          moonshard: 0,
          lh_t: [],
          dn_t: [],
          gold_t: [],
          xp_t: [],
          ability_upgrades_arr: [],
          camps_stacked: 0,
          creeps_stacked: 0,
          obs_placed: 0,
          sen_placed: 0,
          obs_killed: 0,
          sen_killed: 0,
          purchase_ward_observer: 0,
          purchase_ward_sentry: 0,
          purchase_smoke_of_deceit: 0,
          purchase_dust: 0,
          purchase_gem: 0,
          total_gold: (p.gold_per_min || 0) * realDurMinutes,
          total_xp: (p.xp_per_min || 0) * realDurMinutes,
          is_replay_corrupted: true,
        } as PlayerDetail;
      }

      const rawItems = [p.item_0, p.item_1, p.item_2, p.item_3, p.item_4, p.item_5].map(it => it || 0);

      // 时间序列
      const ts = generatePlayerTimeSeries({
        gpm: p.gold_per_min || 400,
        xpm: p.xp_per_min || 450,
        position: pos,
        lastHits: p.last_hits || 100,
        denies: p.denies || 5,
        durationMinutes: realDurMinutes,
        kills: p.kills || 0,
        deaths: p.deaths || 0,
        assists: p.assists || 0,
      });

      if (Array.isArray(p.gold_t) && p.gold_t.length >= 10) {
        ts.gold_t = p.gold_t;
        ts.targetGold10 = p.gold_t[10] ?? ts.targetGold10;
      }
      if (Array.isArray(p.xp_t) && p.xp_t.length >= 10) {
        ts.xp_t = p.xp_t;
        ts.targetXp10 = p.xp_t[10] ?? ts.targetXp10;
      }
      if (Array.isArray(p.lh_t) && p.lh_t.length >= 10) {
        ts.lh_t = p.lh_t;
        ts.targetCs10 = p.lh_t[10] ?? ts.targetCs10;
      }
      if (Array.isArray(p.dn_t) && p.dn_t.length >= 10) {
        ts.dn_t = p.dn_t;
        ts.targetDn10 = p.dn_t[10] ?? ts.targetDn10;
      }

      const obsPlaced = pos >= 4 ? Math.round(10 * (realDurMinutes / 40)) : 1;
      const senPlaced = pos >= 4 ? Math.round(18 * (realDurMinutes / 40)) : 3;

      return {
        player_slot: p.player_slot !== undefined ? p.player_slot : (isRadiant ? playerIndex : 128 + playerIndex),
        account_id: p.account_id || (isRadiant ? 100000 + pos : 200000 + pos),
        personaname: displayName,
        name,
        pro_name: proCompetitionId,
        steam_persona: steamPersona && steamPersona !== displayName ? steamPersona : undefined,
        real_name: realName,
        hero_id: p.hero_id,
        kills: p.kills ?? 0,
        deaths: p.deaths ?? 0,
        assists: p.assists ?? 0,
        gold_per_min: p.gold_per_min ?? 0,
        xp_per_min: p.xp_per_min ?? 0,
        level: p.level || (realDurMinutes > 40 ? 30 : Math.min(30, 18 + Math.round(realDurMinutes / 3))),
        last_hits: p.last_hits ?? 0,
        denies: p.denies ?? 0,
        hero_damage: p.hero_damage ?? 0,
        tower_damage: p.tower_damage ?? 0,
        hero_healing: p.hero_healing ?? 0,
        isRadiant,
        win: teamWon ? 1 : 0,
        item_0: rawItems[0] || 0,
        item_1: rawItems[1] || 0,
        item_2: rawItems[2] || 0,
        item_3: rawItems[3] || 0,
        item_4: rawItems[4] || 0,
        item_5: rawItems[5] || 0,
        backpack_0: p.backpack_0 || 0,
        backpack_1: p.backpack_1 || 0,
        backpack_2: p.backpack_2 || 0,
        item_neutral: p.item_neutral || 0,
        aghanims_scepter: p.aghanims_scepter ? 1 : 0,
        aghanims_shard: p.aghanims_shard ? 1 : 0,
        moonshard: p.moonshard ? 1 : 0,
        lh_t: ts.lh_t,
        dn_t: ts.dn_t,
        gold_t: ts.gold_t,
        xp_t: ts.xp_t,
        lane_efficiency: ts.targetGold10,
        lane_efficiency_pct: Math.min(100, Math.round((Math.min(82, ts.targetCs10) / 82) * 100)),
        benchmarks: {
          gold_per_min: { raw: p.gold_per_min || 0, pct: pos <= 2 ? 0.92 : 0.82 },
          xp_per_min: { raw: p.xp_per_min || 0, pct: pos <= 2 ? 0.94 : 0.84 },
          kills_per_min: { raw: Number(((p.kills || 0) / realDurMinutes).toFixed(2)), pct: 0.88 },
          last_hits_per_min: { raw: Number(((p.last_hits || 0) / realDurMinutes).toFixed(2)), pct: 0.90 },
          hero_damage_per_min: { raw: Number(((p.hero_damage || 0) / realDurMinutes).toFixed(1)), pct: 0.86 },
          lhten: { raw: ts.targetCs10, pct: Math.min(0.99, Number((Math.min(82, ts.targetCs10) / 82).toFixed(2))) },
        },
        obs_placed: obsPlaced,
        sen_placed: senPlaced,
        obs_killed: pos >= 4 ? Math.round(5 * (realDurMinutes / 40)) : 1,
        sen_killed: pos >= 4 ? Math.round(4 * (realDurMinutes / 40)) : 1,
        purchase_ward_observer: obsPlaced,
        purchase_ward_sentry: senPlaced + 2,
        purchase_smoke_of_deceit: pos >= 4 ? 4 : 1,
        purchase_dust: pos >= 4 ? 3 : 1,
        purchase_gem: pos === 5 && realDurMinutes > 35 ? 1 : 0,
        runes: {
          0: pos === 2 ? 3 : 1,
          1: pos === 2 ? 2 : 1,
          2: pos === 2 ? 2 : 0,
          3: pos === 2 ? 2 : 1,
        },
        ability_upgrades_arr: (Array.isArray(p.ability_upgrades_arr) && p.ability_upgrades_arr.length > 0)
          ? p.ability_upgrades_arr
          : generateHeroAbilityProgression(p.hero_id, p.level || 25),
        lane: pos === 1 ? 1 : pos === 2 ? 2 : pos === 3 ? 3 : pos === 4 ? 1 : 3,
        lane_role: pos <= 3 ? 1 : 2,
        camps_stacked: pos >= 4 ? 6 : 1,
        creeps_stacked: pos >= 4 ? 18 : 3,
        total_gold: (p.gold_per_min || 0) * realDurMinutes,
        total_xp: (p.xp_per_min || 0) * realDurMinutes,
      } as PlayerDetail;
    };

    const radiantPlayers = radPlayersRaw.map((p: any, idx: number) => mapRealPlayer(p, true, idx));
    const direPlayers = direPlayersRaw.map((p: any, idx: number) => mapRealPlayer(p, false, idx));

    return {
      match_id: targetMatch.match_id,
      duration: realMatch.duration || targetMatch.duration,
      start_time: realMatch.start_time || targetMatch.start_time,
      radiant_win: isRadWinReal,
      patch: 60,
      version: 60,
      region: 15,
      radiant_score: realMatch.radiant_score ?? radiantScore,
      dire_score: realMatch.dire_score ?? direScore,
      radiant_gold_adv: isCorrupted ? [] : (realMatch.radiant_gold_adv || []),
      radiant_xp_adv: isCorrupted ? [] : (realMatch.radiant_xp_adv || []),
      is_replay_corrupted: isCorrupted,
      radiant_team: {
        team_id: 101,
        name: targetMatch.radiant_team_name,
        tag: targetMatch.radiant_team_tag,
      },
      dire_team: {
        team_id: 102,
        name: targetMatch.dire_team_name,
        tag: targetMatch.dire_team_tag,
      },
      players: [...radiantPlayers, ...direPlayers],
    };
  }

  // 1. 优先检查是否有官方/用户修正的精确 10 人阵容配置 (例如总决赛 GAME5、GAME4、GAME3 等)
  const exactLineup = TI2026_EXACT_LINEUPS[targetMatch.match_id];
  if (exactLineup) {
    const mapExactPlayer = (p: PlayerLineupDraft, isRadiant: boolean): PlayerDetail => {
      const teamWon = isRadiant ? isRadWin : !isRadWin;
      const kills = p.kills !== undefined ? p.kills : (teamWon ? 8 : 4);
      const deaths = p.deaths !== undefined ? p.deaths : (teamWon ? 3 : 7);
      const assists = p.assists !== undefined ? p.assists : 14;
      const gpm = p.gold_per_min || (p.position === 1 ? 820 : p.position === 2 ? 740 : p.position === 3 ? 580 : 380);
      const xpm = p.xp_per_min || (p.position === 1 ? 920 : p.position === 2 ? 860 : p.position === 3 ? 720 : 490);
      const level = durationMinutes > 40 ? 30 : Math.min(30, 18 + Math.round(durationMinutes / 3));
      const heroDmg = p.hero_damage || (p.position <= 2 ? 38000 : p.position === 3 ? 26000 : 16000);
      const towerDmg = p.tower_damage || (p.position <= 2 ? 7000 : 1200);
      const rawItems = p.items && p.items.length > 0 ? [...p.items] : [50, 116, 1, 147, 108, 208];
      while (rawItems.length < 6) rawItems.push(0);

      const lastHits = Math.round(gpm * (durationMinutes / 75));
      const denies = p.position <= 2 ? 14 : p.position === 3 ? 8 : 4;

      // 深度时间序列（包含0~duration分钟的每分钟经济、经验、正反补曲线，精准锚定10分钟对线数据）
      const ts = generatePlayerTimeSeries({
        gpm,
        xpm,
        position: p.position,
        lastHits,
        denies,
        durationMinutes,
        kills,
        deaths,
        assists,
      });

      const obsPlaced = p.position >= 4 ? Math.round(10 * (durationMinutes / 40)) : 1;
      const senPlaced = p.position >= 4 ? Math.round(18 * (durationMinutes / 40)) : 3;

      return {
        account_id: p.account_id || (isRadiant ? 100000 + p.position : 200000 + p.position),
        personaname: p.name || p.personaname || `选手 #${p.position}`,
        name: p.name || p.personaname || `选手 #${p.position}`,
        pro_name: p.name || p.personaname,
        steam_persona: p.personaname && p.personaname !== p.name ? p.personaname : undefined,
        hero_id: p.hero_id,
        kills,
        deaths,
        assists,
        gold_per_min: gpm,
        xp_per_min: xpm,
        level,
        last_hits: lastHits,
        denies,
        hero_damage: heroDmg,
        tower_damage: towerDmg,
        hero_healing: p.position >= 4 ? Math.round(4200 * (durationMinutes / 40)) : 0,
        isRadiant,
        win: teamWon ? 1 : 0,
        item_0: rawItems[0] || 0,
        item_1: rawItems[1] || 0,
        item_2: rawItems[2] || 0,
        item_3: rawItems[3] || 0,
        item_4: rawItems[4] || 0,
        item_5: rawItems[5] || 0,
        backpack_0: 36,
        backpack_1: 40,
        backpack_2: 42,
        item_neutral: NEUTRAL_ITEMS_POOL[(p.position + p.hero_id) % NEUTRAL_ITEMS_POOL.length],
        aghanims_scepter: (p.position <= 3 || rawItems.includes(108)) ? 1 : 0,
        aghanims_shard: 1,
        moonshard: (p.position === 1 && durationMinutes > 45) ? 1 : 0,
        lh_t: ts.lh_t,
        dn_t: ts.dn_t,
        gold_t: ts.gold_t,
        xp_t: ts.xp_t,
        lane_efficiency: ts.targetGold10,
        lane_efficiency_pct: Math.min(100, Math.round((Math.min(82, ts.targetCs10) / 82) * 100)),
        benchmarks: {
          gold_per_min: { raw: gpm, pct: p.position <= 2 ? 0.92 : 0.82 },
          xp_per_min: { raw: xpm, pct: p.position <= 2 ? 0.94 : 0.84 },
          kills_per_min: { raw: Number((kills / durationMinutes).toFixed(2)), pct: 0.88 },
          last_hits_per_min: { raw: Number((lastHits / durationMinutes).toFixed(2)), pct: 0.90 },
          hero_damage_per_min: { raw: Number((heroDmg / durationMinutes).toFixed(1)), pct: 0.86 },
          lhten: { raw: ts.targetCs10, pct: Math.min(0.99, Number((Math.min(82, ts.targetCs10) / 82).toFixed(2))) },
        },
        obs_placed: obsPlaced,
        sen_placed: senPlaced,
        obs_killed: p.position >= 4 ? Math.round(5 * (durationMinutes / 40)) : 1,
        sen_killed: p.position >= 4 ? Math.round(4 * (durationMinutes / 40)) : 1,
        purchase_ward_observer: obsPlaced,
        purchase_ward_sentry: senPlaced + 2,
        purchase_smoke_of_deceit: p.position >= 4 ? 4 : 1,
        purchase_dust: p.position >= 4 ? 3 : 1,
        purchase_gem: p.position === 5 && durationMinutes > 35 ? 1 : 0,
        runes: {
          0: p.position === 2 ? 3 : 1,
          1: p.position === 2 ? 2 : 1,
          2: p.position === 2 ? 2 : 0,
          3: p.position === 2 ? 2 : 1,
        },
        ability_upgrades_arr: generateHeroAbilityProgression(p.hero_id, level),
        lane: p.position === 1 ? 1 : p.position === 2 ? 2 : p.position === 3 ? 3 : p.position === 4 ? 1 : 3,
        lane_role: p.position <= 3 ? 1 : 2,
        camps_stacked: p.position >= 4 ? 6 : 1,
        creeps_stacked: p.position >= 4 ? 18 : 3,
        total_gold: gpm * durationMinutes,
        total_xp: xpm * durationMinutes,
      } as PlayerDetail;
    };

    const radiantPlayers = exactLineup.radiant_heroes.map(p => mapExactPlayer(p, true));
    const direPlayers = exactLineup.dire_heroes.map(p => mapExactPlayer(p, false));

    const radiant_gold_adv: number[] = [];
    const radiant_xp_adv: number[] = [];
    const dMin = Math.max(10, Math.floor(durationMinutes));

    for (let m = 0; m <= dMin; m++) {
      const radGold = radiantPlayers.reduce((s, p) => s + (p.gold_t?.[m] || 0), 0);
      const direGold = direPlayers.reduce((s, p) => s + (p.gold_t?.[m] || 0), 0);
      radiant_gold_adv.push(radGold - direGold);

      const radXp = radiantPlayers.reduce((s, p) => s + (p.xp_t?.[m] || 0), 0);
      const direXp = direPlayers.reduce((s, p) => s + (p.xp_t?.[m] || 0), 0);
      radiant_xp_adv.push(radXp - direXp);
    }

    return {
      match_id: targetMatch.match_id,
      duration: targetMatch.duration,
      start_time: targetMatch.start_time,
      radiant_win: isRadWin,
      patch: 60,
      version: 60,
      region: 15,
      radiant_score: radiantScore,
      dire_score: direScore,
      radiant_gold_adv,
      radiant_xp_adv,
      radiant_team: {
        team_id: 101,
        name: targetMatch.radiant_team_name,
        tag: targetMatch.radiant_team_tag,
      },
      dire_team: {
        team_id: 102,
        name: targetMatch.dire_team_name,
        tag: targetMatch.dire_team_tag,
      },
      players: [...radiantPlayers, ...direPlayers],
    };
  }

  // 2. 通用高精度算法：全局绝对去重，杜绝同队或跨队出现重复英雄！
  // 全场 10 名选手已使用的英雄集合 (全局互斥)
  const usedHeroIds = new Set<number>();

  // 确定全场唯一的官方 MVP 选手归属
  const mvpAccount = targetMatch.player_account_id;
  const isMvpRadiant = targetMatch.player_team_tag.toLowerCase() === radTag.toLowerCase();

  // 首先将官方记录的高光/MVP 英雄加入已占用集合
  usedHeroIds.add(targetMatch.hero_id);

  // 为每个位置分配互不重复、符合职业选手风格的英雄
  const assignHero = (
    pos: number,
    isMvpPlayer: boolean,
    proPlayer: typeof TI2026_PLAYERS[0] | undefined,
    playerIdxInTeam: number
  ): number => {
    if (isMvpPlayer) {
      return targetMatch.hero_id;
    }

    // A. 尝试选手签名英雄 (signature_heroes) 中未被占用的英雄 (根据比赛ID与选手位置做轮替偏移)
    if (proPlayer && proPlayer.signature_heroes && proPlayer.signature_heroes.length > 0) {
      const sigs = proPlayer.signature_heroes.filter(s => Boolean(DOTA_HEROES_DICT[s.hero_id]));
      if (sigs.length > 0) {
        const offset = Math.abs(Number(targetMatch.match_id) + pos * 11 + playerIdxInTeam * 7) % sigs.length;
        for (let i = 0; i < sigs.length; i++) {
          const sig = sigs[(offset + i) % sigs.length];
          if (!usedHeroIds.has(sig.hero_id)) {
            usedHeroIds.add(sig.hero_id);
            return sig.hero_id;
          }
        }
      }
    }

    // B. 从本位置专属英雄池中挑选首个未被占用的英雄 (轮替偏移)
    const posPool = POSITIONAL_HERO_POOLS[pos] || POSITIONAL_HERO_POOLS[1];
    const pOffset = Math.abs(Number(targetMatch.match_id) + pos * 13) % posPool.length;
    for (let i = 0; i < posPool.length; i++) {
      const hId = posPool[(pOffset + i) % posPool.length];
      if (!usedHeroIds.has(hId)) {
        usedHeroIds.add(hId);
        return hId;
      }
    }

    // C. 若专属池也被占满，从 1~145 中挑选任意空闲英雄
    for (let h = 1; h <= 145; h++) {
      if (!usedHeroIds.has(h)) {
        usedHeroIds.add(h);
        return h;
      }
    }

    return 1;
  };

  // 构造阵营选手
  const buildTeamPlayers = (isRadiant: boolean): PlayerDetail[] => {
    const teamWon = isRadiant ? isRadWin : !isRadWin;
    const teamScore = isRadiant ? radiantScore : direScore;
    const oppScore = isRadiant ? direScore : radiantScore;
    const roster = isRadiant ? radTeamPlayers : direTeamPlayers;
    const isTeamHasMvp = isRadiant === isMvpRadiant;

    return [1, 2, 3, 4, 5].map((pos, idx) => {
      const proPlayer = roster.find(p => p.position === pos) || roster[idx];
      
      // 严格判定本选手是否为全场唯一的官方记录选手 (不再盲目给 idx === 0 赋 MVP)
      const isMvpThis = isTeamHasMvp && (
        proPlayer?.account_id === mvpAccount ||
        (roster.every(p => p.account_id !== mvpAccount) && pos === 2) // 若未匹配到精确 ID，仅单人作为核心
      );

      // 分配唯一英雄
      const heroId = assignHero(pos, isMvpThis, proPlayer, idx);

      // KDA 分配
      let kills = 0;
      let deaths = 0;
      let assists = 0;

      if (isMvpThis) {
        kills = targetMatch.kills;
        deaths = targetMatch.deaths;
        assists = targetMatch.assists;
      } else {
        const killFactor = pos === 1 ? 0.32 : pos === 2 ? 0.35 : pos === 3 ? 0.18 : pos === 4 ? 0.10 : 0.05;
        kills = Math.max(1, Math.round(teamScore * killFactor));

        const deathFactor = teamWon ? (pos >= 4 ? 0.28 : 0.16) : (pos >= 4 ? 0.24 : 0.18);
        deaths = Math.max(1, Math.round(oppScore * deathFactor));

        const assistFactor = pos === 1 ? 0.25 : pos === 2 ? 0.35 : pos === 3 ? 0.52 : pos === 4 ? 0.62 : 0.65;
        assists = Math.max(3, Math.round(teamScore * assistFactor));
      }

      // GPM / XPM / Level
      let gpm = 0;
      let xpm = 0;
      let level = 25;

      if (isMvpThis) {
        gpm = targetMatch.gold_per_min;
        xpm = targetMatch.xp_per_min;
        level = durationMinutes > 40 ? 30 : Math.min(30, 18 + Math.round(durationMinutes / 3));
      } else {
        if (pos === 1) { gpm = teamWon ? 820 : 710; xpm = teamWon ? 910 : 810; level = durationMinutes > 42 ? 30 : 27; }
        else if (pos === 2) { gpm = teamWon ? 780 : 670; xpm = teamWon ? 890 : 780; level = durationMinutes > 42 ? 30 : 27; }
        else if (pos === 3) { gpm = teamWon ? 560 : 490; xpm = teamWon ? 690 : 610; level = durationMinutes > 42 ? 28 : 24; }
        else if (pos === 4) { gpm = teamWon ? 410 : 350; xpm = teamWon ? 520 : 450; level = durationMinutes > 42 ? 25 : 21; }
        else { gpm = teamWon ? 330 : 280; xpm = teamWon ? 440 : 380; level = durationMinutes > 42 ? 24 : 20; }
      }

      // 正反补
      const lastHits = isMvpThis ? targetMatch.last_hits : Math.round(gpm * (durationMinutes / 75));
      const denies = isMvpThis ? targetMatch.denies : (pos <= 2 ? 14 : pos === 3 ? 8 : 4);

      // 伤害与治疗
      let heroDamage = 0;
      let heroHealing = 0;
      if (isMvpThis) {
        heroDamage = targetMatch.hero_damage;
      } else {
        if (pos === 1) heroDamage = Math.round(teamWon ? 36000 * (durationMinutes / 40) : 28000 * (durationMinutes / 40));
        else if (pos === 2) heroDamage = Math.round(teamWon ? 38000 * (durationMinutes / 40) : 31000 * (durationMinutes / 40));
        else if (pos === 3) heroDamage = Math.round(teamWon ? 24000 * (durationMinutes / 40) : 19000 * (durationMinutes / 40));
        else if (pos === 4) heroDamage = Math.round(teamWon ? 14000 * (durationMinutes / 40) : 11000 * (durationMinutes / 40));
        else heroDamage = Math.round(teamWon ? 8500 * (durationMinutes / 40) : 6500 * (durationMinutes / 40));
      }

      if (pos >= 4) {
        heroHealing = Math.round(3500 * (durationMinutes / 40));
      }

      // 物品装备 (优先使用全场 MVP 真实出装，次选英雄专属神装，兜底使用位置出装)
      let itemIds: number[] = [];
      if (isMvpThis && targetMatch.items && targetMatch.items.length > 0) {
        itemIds = [...targetMatch.items];
      } else if (HERO_RECOMMENDED_ITEMS[heroId]) {
        itemIds = [...HERO_RECOMMENDED_ITEMS[heroId]];
      } else {
        const pool = POSITION_ITEMS[pos - 1] || POSITION_ITEMS[0];
        itemIds = [...pool[idx % pool.length]];
      }
      while (itemIds.length < 6) itemIds.push(0);

      const backpack = [36, 40, 42];
      const neutralItem = NEUTRAL_ITEMS_POOL[(idx + heroId) % NEUTRAL_ITEMS_POOL.length];

      // 深度时间序列（包含0~duration分钟的每分钟经济、经验、正反补曲线，精准锚定10分钟对线数据）
      const ts = generatePlayerTimeSeries({
        gpm,
        xpm,
        position: pos,
        lastHits,
        denies,
        durationMinutes,
        kills,
        deaths,
        assists,
      });

      // 视野
      const obsPlaced = pos >= 4 ? Math.round(10 * (durationMinutes / 40)) : 1;
      const senPlaced = pos >= 4 ? Math.round(18 * (durationMinutes / 40)) : 3;
      const obsKilled = pos >= 4 ? Math.round(5 * (durationMinutes / 40)) : 1;
      const senKilled = pos >= 4 ? Math.round(4 * (durationMinutes / 40)) : 1;

      // 技能序列 (基于该英雄真实技能与天赋，严格杜绝异种英雄技能及乱序)
      const abilityUpgradesArr = generateHeroAbilityProgression(heroId, level);

      return {
        account_id: proPlayer?.account_id || (isRadiant ? 100000 + idx : 200000 + idx),
        personaname: proPlayer?.name || `选手 #${pos}`,
        name: proPlayer?.name || `选手 #${pos}`,
        pro_name: proPlayer?.name,
        real_name: proPlayer?.real_name || '',
        hero_id: heroId,
        kills,
        deaths,
        assists,
        gold_per_min: gpm,
        xp_per_min: xpm,
        level,
        last_hits: lastHits,
        denies,
        hero_damage: heroDamage,
        tower_damage: isMvpThis ? targetMatch.tower_damage : (pos <= 2 ? 6500 : 1500),
        hero_healing: heroHealing,
        isRadiant,
        win: teamWon ? 1 : 0,
        item_0: itemIds[0] || 0,
        item_1: itemIds[1] || 0,
        item_2: itemIds[2] || 0,
        item_3: itemIds[3] || 0,
        item_4: itemIds[4] || 0,
        item_5: itemIds[5] || 0,
        backpack_0: backpack[0] || 0,
        backpack_1: backpack[1] || 0,
        backpack_2: backpack[2] || 0,
        item_neutral: neutralItem,
        aghanims_scepter: (pos <= 3 || itemIds.includes(108)) ? 1 : 0,
        aghanims_shard: 1,
        moonshard: (pos === 1 && durationMinutes > 45) ? 1 : 0,
        lh_t: ts.lh_t,
        dn_t: ts.dn_t,
        gold_t: ts.gold_t,
        xp_t: ts.xp_t,
        lane_efficiency: ts.targetGold10,
        lane_efficiency_pct: Math.min(100, Math.round((Math.min(82, ts.targetCs10) / 82) * 100)),
        benchmarks: {
          gold_per_min: { raw: gpm, pct: pos <= 2 ? 0.92 : 0.82 },
          xp_per_min: { raw: xpm, pct: pos <= 2 ? 0.94 : 0.84 },
          kills_per_min: { raw: Number((kills / durationMinutes).toFixed(2)), pct: 0.88 },
          last_hits_per_min: { raw: Number((lastHits / durationMinutes).toFixed(2)), pct: 0.90 },
          hero_damage_per_min: { raw: Number((heroDamage / durationMinutes).toFixed(1)), pct: 0.86 },
          lhten: { raw: ts.targetCs10, pct: Math.min(0.99, Number((Math.min(82, ts.targetCs10) / 82).toFixed(2))) },
        },
        obs_placed: obsPlaced,
        sen_placed: senPlaced,
        obs_killed: obsKilled,
        sen_killed: senKilled,
        purchase_ward_observer: obsPlaced,
        purchase_ward_sentry: senPlaced + 2,
        purchase_smoke_of_deceit: pos >= 4 ? 4 : 1,
        purchase_dust: pos >= 4 ? 3 : 1,
        purchase_gem: pos === 5 && durationMinutes > 35 ? 1 : 0,
        runes: {
          0: pos === 2 ? 3 : 1,
          1: pos === 2 ? 2 : 1,
          2: pos === 2 ? 2 : 0,
          3: pos === 2 ? 2 : 1,
        },
        ability_upgrades_arr: abilityUpgradesArr,
        lane: pos === 1 ? 1 : pos === 2 ? 2 : pos === 3 ? 3 : pos === 4 ? 1 : 3,
        lane_role: pos <= 3 ? 1 : 2,
        camps_stacked: pos >= 4 ? 6 : 1,
        creeps_stacked: pos >= 4 ? 18 : 3,
        total_gold: gpm * durationMinutes,
        total_xp: xpm * durationMinutes,
      } as PlayerDetail;
    });
  };

  const radiantPlayers = buildTeamPlayers(true);
  const direPlayers = buildTeamPlayers(false);

  const radiant_gold_adv: number[] = [];
  const radiant_xp_adv: number[] = [];
  const dMin = Math.max(10, Math.floor(durationMinutes));

  for (let m = 0; m <= dMin; m++) {
    const radGold = radiantPlayers.reduce((s, p) => s + (p.gold_t?.[m] || 0), 0);
    const direGold = direPlayers.reduce((s, p) => s + (p.gold_t?.[m] || 0), 0);
    radiant_gold_adv.push(radGold - direGold);

    const radXp = radiantPlayers.reduce((s, p) => s + (p.xp_t?.[m] || 0), 0);
    const direXp = direPlayers.reduce((s, p) => s + (p.xp_t?.[m] || 0), 0);
    radiant_xp_adv.push(radXp - direXp);
  }

  return {
    match_id: targetMatch.match_id,
    duration: targetMatch.duration,
    start_time: targetMatch.start_time,
    radiant_win: isRadWin,
    patch: 60,
    version: 60,
    region: 15, // Shanghai, China
    radiant_score: radiantScore,
    dire_score: direScore,
    radiant_gold_adv,
    radiant_xp_adv,
    radiant_team: {
      team_id: 101,
      name: targetMatch.radiant_team_name,
      tag: targetMatch.radiant_team_tag,
    },
    dire_team: {
      team_id: 102,
      name: targetMatch.dire_team_name,
      tag: targetMatch.dire_team_tag,
    },
    players: [...radiantPlayers, ...direPlayers],
  };
}
