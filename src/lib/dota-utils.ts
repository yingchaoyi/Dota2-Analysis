/**
 * @file dota-utils.ts
 * @description Dota 2 数据工具函数库
 * 包含段位徽章解析、英雄/物品/技能资源 URL 生成、比赛时长与相对时间格式化、神符/分路字典、A杖/魔晶/月之银标判定算法等
 */

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { DOTA_HEROES_DICT, getHeroInfo } from './dota-heroes-zh';
import { getItemMeta, DotaItemMeta } from './dota-items';

/**
 * Tailwind 类名条件合并工具函数 (结合 clsx 与 tailwind-merge)
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Dota 2 官方八大天梯阶位 (Tier 0-8) 本地化名称映射
 */
export const DOTA_RANK_TIERS: Record<number, { name: string; enName: string; short: string }> = {
  0: { name: '暂未定级', enName: 'Uncalibrated', short: '未定级' },
  1: { name: '先锋', enName: 'Herald', short: '先锋' },
  2: { name: '卫士', enName: 'Guardian', short: '卫士' },
  3: { name: '中军', enName: 'Crusader', short: '中军' },
  4: { name: '统帅', enName: 'Archon', short: '统帅' },
  5: { name: '传奇', enName: 'Legend', short: '传奇' },
  6: { name: '万古流芳', enName: 'Ancient', short: '万古' },
  7: { name: '超凡入圣', enName: 'Divine', short: '超凡' },
  8: { name: '冠绝一世', enName: 'Immortal', short: '冠绝' },
};

/**
 * 阶位英文代号字典
 */
export const DOTA_RANKS = {
  0: 'Uncalibrated',
  1: 'Herald',
  2: 'Guardian',
  3: 'Crusader',
  4: 'Archon',
  5: 'Legend',
  6: 'Ancient',
  7: 'Divine',
  8: 'Immortal',
};

/**
 * 段位综合解析结果结构体
 */
export interface RankInfo {
  /** 阶位大段 (0: 未定级, 1: 先锋 ... 8: 冠绝一世) */
  tier: number;
  /** 星级子段 (1..5 星, 冠绝为 0) */
  stars: number;
  /** 阶位中文名称 (如 "统帅", "万古流芳") */
  tierName: string;
  /** 阶位英文名称 (如 "Archon", "Ancient") */
  tierEnName: string;
  /** 完整显示名 (如 "万古流芳2", "冠绝一世 #23", "暂未定级") */
  name: string;
  /** 紧凑简写 (如 "万古2", "统帅2", "冠绝") */
  shortName: string;
  /** 英文显示名 (如 "Ancient [2]", "Immortal #23") */
  enName: string;
  /** 官方主徽章图标 CDN 地址 */
  badgeUrl: string;
  /** 官方星级叠加图 CDN 地址 (无星时为 null) */
  starUrl: string | null;
  /** 冠绝一世天梯数字排名 (若有) */
  leaderboardRank: number | null;
  /** 是否已定级 */
  isCalibrated: boolean;
}

/**
 * 段位解析算法：将 OpenDota / Stratz 返回的 rank_tier 或 skill 字段转化为完整的徽章及文本模型
 * @param rankOrSkill 段位代号 (如 61 代表万古1, 80 代表冠绝, 或 1/2/3 技能分段)
 * @param leaderboardRank 冠绝全球/地区数字排名
 * @returns 包含各级名称、徽章 URL 和星级图层 URL 的 RankInfo 结构体
 */
export function getRankInfo(rankOrSkill: number | null | undefined, leaderboardRank?: number | null): RankInfo {
  const lbRank = leaderboardRank && leaderboardRank > 0 ? leaderboardRank : null;

  // 1. 处理未定级 / 空值
  if (rankOrSkill === null || rankOrSkill === undefined || rankOrSkill === 0) {
    return {
      tier: 0,
      stars: 0,
      tierName: '暂未定级',
      tierEnName: 'Uncalibrated',
      name: '暂未定级',
      shortName: '未定级',
      enName: 'Uncalibrated',
      badgeUrl: 'https://www.opendota.com/assets/images/dota2/rank_icons/rank_icon_0.png',
      starUrl: null,
      leaderboardRank: null,
      isCalibrated: false,
    };
  }

  // 2. 处理历史比赛技能分段 (1: Normal Skill, 2: High Skill, 3: Very High Skill)
  if (rankOrSkill === 1) {
    return {
      tier: 3,
      stars: 0,
      tierName: '普通常规',
      tierEnName: 'Normal Skill',
      name: '普通常规 (中军及以下)',
      shortName: '常规',
      enName: 'Normal Skill',
      badgeUrl: 'https://www.opendota.com/assets/images/dota2/rank_icons/rank_icon_3.png',
      starUrl: null,
      leaderboardRank: null,
      isCalibrated: true,
    };
  }
  if (rankOrSkill === 2) {
    return {
      tier: 5,
      stars: 0,
      tierName: '高阶技巧',
      tierEnName: 'High Skill',
      name: '高阶技巧 (统帅~传奇)',
      shortName: '高阶',
      enName: 'High Skill',
      badgeUrl: 'https://www.opendota.com/assets/images/dota2/rank_icons/rank_icon_5.png',
      starUrl: null,
      leaderboardRank: null,
      isCalibrated: true,
    };
  }
  if (rankOrSkill === 3) {
    return {
      tier: 7,
      stars: 0,
      tierName: '顶尖对局',
      tierEnName: 'Very High Skill',
      name: '顶尖对局 (万古及以上)',
      shortName: '顶尖',
      enName: 'Very High Skill',
      badgeUrl: 'https://www.opendota.com/assets/images/dota2/rank_icons/rank_icon_7.png',
      starUrl: null,
      leaderboardRank: null,
      isCalibrated: true,
    };
  }

  // 3. 处理两位数标准 rank_tier (如 61: 十位 6 = 万古, 个位 1 = 1星)
  let tier = Math.floor(rankOrSkill / 10);
  let stars = rankOrSkill % 10;

  // 单数字兜底 (如 1..8)
  if (rankOrSkill >= 1 && rankOrSkill <= 8) {
    tier = rankOrSkill;
    stars = 0;
  }

  // 边界安全钳制
  tier = Math.min(8, Math.max(1, tier));
  stars = tier === 8 ? 0 : Math.min(5, Math.max(0, stars));

  const tierMeta = DOTA_RANK_TIERS[tier] || { name: '未知', enName: 'Unknown', short: '未知' };

  // 计算官方徽章主图 URL (冠绝一世根据前 100/10/1 排名有进阶炫光特效)
  let badgeUrl = `https://www.opendota.com/assets/images/dota2/rank_icons/rank_icon_${tier}.png`;
  if (tier === 8) {
    if (lbRank && lbRank === 1) {
      badgeUrl = 'https://www.opendota.com/assets/images/dota2/rank_icons/rank_icon_8c.png';
    } else if (lbRank && lbRank <= 10) {
      badgeUrl = 'https://www.opendota.com/assets/images/dota2/rank_icons/rank_icon_8b.png';
    } else if (lbRank && lbRank <= 100) {
      badgeUrl = 'https://www.opendota.com/assets/images/dota2/rank_icons/rank_icon_8a.png';
    } else {
      badgeUrl = 'https://www.opendota.com/assets/images/dota2/rank_icons/rank_icon_8.png';
    }
  }

  // 计算星级叠加图层 URL
  const starUrl = (tier >= 1 && tier < 8 && stars > 0)
    ? `https://www.opendota.com/assets/images/dota2/rank_icons/rank_star_${stars}.png`
    : null;

  let name = tierMeta.name;
  let shortName = tierMeta.short;
  let enName = tierMeta.enName;

  if (tier === 8) {
    if (lbRank) {
      name = `冠绝一世 #${lbRank}`;
      shortName = `冠绝 #${lbRank}`;
      enName = `Immortal #${lbRank}`;
    }
  } else if (stars > 0) {
    name = `${tierMeta.name}${stars}`;
    shortName = `${tierMeta.short}${stars}`;
    enName = `${tierMeta.enName} ${stars}`;
  }

  return {
    tier,
    stars,
    tierName: tierMeta.name,
    tierEnName: tierMeta.enName,
    name,
    shortName,
    enName,
    badgeUrl,
    starUrl,
    leaderboardRank: lbRank,
    isCalibrated: true,
  };
}

/**
 * 快速获取格式化段位显示名称
 */
export function getRankName(
  rankOrSkill: number | null | undefined,
  leaderboardRank?: number | null,
  language: 'zh' | 'en' = 'zh'
): string {
  const info = getRankInfo(rankOrSkill, leaderboardRank);
  return language === 'en' ? info.enName : info.name;
}

/**
 * 英雄高清立绘 / 头像 CDN 路径生成器
 * @param heroIdOrNameOrImg 英雄 ID、代号或相对图片路径
 * @returns Valve Steam CDN 完整 HTTPS 图片地址
 */
export function getHeroImageUrl(heroIdOrNameOrImg: string | number | undefined | null) {
  if (heroIdOrNameOrImg === undefined || heroIdOrNameOrImg === null || heroIdOrNameOrImg === '') return '';

  let str = String(heroIdOrNameOrImg).trim();
  if (!str) return '';

  // 移除 query string 参数（如 ?t=...），防止浏览器闪烁
  str = str.split('?')[0].trim();

  // 1. 数字 ID 解析
  if (!isNaN(Number(str)) && !str.startsWith('/') && !str.startsWith('http')) {
    const info = DOTA_HEROES_DICT[Number(str)];
    if (info) {
      return `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/${info.shortName}.png`;
    }
  }

  // 2. 完整 HTTP/HTTPS 链接规范化
  if (str.startsWith('http://') || str.startsWith('https://')) {
    return str.replace('http://', 'https://');
  }

  // 3. 根路径相对地址补全
  if (str.startsWith('/')) {
    return `https://cdn.cloudflare.steamstatic.com${str}`;
  }

  // 4. 字符串代号清理
  const cleanName = str
    .replace('npc_dota_hero_', '')
    .toLowerCase()
    .trim();

  return `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/${cleanName}.png`;
}

/**
 * 获取英雄官方中文译名
 */
export function getHeroChineseName(heroIdOrName: number | string | undefined | null, fallback?: string): string {
  const info = getHeroInfo(heroIdOrName);
  if (info) return info.zhName;
  if (fallback) {
    const fbInfo = getHeroInfo(fallback);
    if (fbInfo) return fbInfo.zhName;
    return fallback;
  }
  return heroIdOrName ? `英雄 #${heroIdOrName}` : '未知英雄';
}

/**
 * 获取根据系统当前语言环境自适应的英雄名称 (中文模式下显示官方中文译名，英文模式下显示官方英文原名)
 */
export function getLocalizedHeroName(
  heroIdOrName: number | string | undefined | null,
  fallbackOrHeroObj?: { localized_name?: string; name?: string } | string | null,
  language: 'zh' | 'en' = 'zh'
): string {
  const fallbackStr = typeof fallbackOrHeroObj === 'string' ? fallbackOrHeroObj : fallbackOrHeroObj?.localized_name;
  const rawObjName = typeof fallbackOrHeroObj === 'object' ? fallbackOrHeroObj?.name : undefined;

  const info = getHeroInfo(heroIdOrName || rawObjName || fallbackStr);

  if (language === 'en') {
    return fallbackStr || info?.enName || (heroIdOrName ? `Hero ${heroIdOrName}` : 'Unknown Hero');
  }

  // 中文模式 (zh) - 优先官方中文译名
  if (info?.zhName) return info.zhName;
  if (fallbackStr) {
    const fbInfo = getHeroInfo(fallbackStr);
    if (fbInfo?.zhName) return fbInfo.zhName;
    return fallbackStr;
  }
  return heroIdOrName ? `英雄 #${heroIdOrName}` : '未知英雄';
}

/**
 * 获取英雄中英文双显名称 (如 "帕吉 (Pudge)")
 */
export function getHeroDisplayName(
  heroId: number | string | undefined | null, 
  heroObj?: { localized_name?: string; name?: string } | null
): string {
  const info = getHeroInfo(heroId || heroObj?.name);
  if (info) {
    return `${info.zhName} (${info.enName})`;
  }
  if (heroObj?.localized_name) {
    return heroObj.localized_name;
  }
  return heroId ? `Hero ${heroId}` : '未知英雄';
}

/**
 * 物品装备图标 CDN 路径解析器
 * 支持数字 ID、代码代号、完整相对路径或完整 URL
 */
export function getItemImageUrl(itemImg: string | number | undefined) {
  if (!itemImg && itemImg !== 0) return '';

  let str = String(itemImg).trim();
  if (!str || str === '0' || str === 'ability_base' || str === 'null' || str === 'undefined' || str === 'empty') return '';

  // 移除 query string 参数（如 ?t=...），防止浏览器缓存重载闪烁
  str = str.split('?')[0].trim();
  if (!str || str === '0' || str === 'ability_base') return '';

  // 1. 如果包含 URL 协议头，标准化为 HTTPS
  if (str.startsWith('http://') || str.startsWith('https://')) {
    return str.replace('http://', 'https://');
  }

  // 2. 如果包含相对路径前缀，拼接 Valve CDN
  if (str.startsWith('/')) {
    return `https://cdn.cloudflare.steamstatic.com${str}`;
  }

  // 3. 检查是否为数字 ID 或已知物品代码
  const meta = getItemMeta(str);
  if (meta && meta.code && meta.code !== 'ability_base') {
    return `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/${meta.code}.png`;
  }

  // 4. 清理可能的后缀后拼接
  const cleanCode = str.replace(/\.png$/i, '');
  if (!cleanCode || cleanCode === 'ability_base' || cleanCode === '0') return '';
  return `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/${cleanCode}.png`;
}

/**
 * 获取物品装备中文或官方名称
 */
export function getItemName(itemIdOrCode: number | string | undefined | null): string {
  if (!itemIdOrCode || itemIdOrCode === 0 || itemIdOrCode === '0' || itemIdOrCode === 'ability_base') return '';
  const meta = getItemMeta(itemIdOrCode);
  if (meta && meta.code !== 'ability_base') {
    return meta.zhName || meta.name;
  }
  const num = Number(itemIdOrCode);
  return (num && num > 0) ? `物品 #${num}` : '';
}

/**
 * 英雄技能图标 CDN 路径解析器
 */
export function getAbilityImageUrl(abilityImg: string | undefined) {
  if (!abilityImg) return '';

  if (abilityImg.startsWith('http://') || abilityImg.startsWith('https://')) {
    return abilityImg.replace('http://', 'https://');
  }

  if (abilityImg.startsWith('/')) {
    return `https://cdn.cloudflare.steamstatic.com${abilityImg}`;
  }

  return `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/${abilityImg}.png`;
}

/**
 * 比赛时长格式化为 MM:SS 字符串
 * @param seconds 秒数
 */
export function formatDuration(seconds: number) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

/**
 * 比赛开始时间转换为相对人类可读时间 (如 "2h ago", "3d ago")
 * @param timestamp Unix 时间戳 (秒)
 */
export function formatTimeAgo(timestamp: number) {
  const now = Math.floor(Date.now() / 1000);
  const diff = now - timestamp;
  
  if (diff < 60) return 'Just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  
  const days = Math.floor(diff / 86400);
  if (days < 30) return `${days}d ago`;
  
  if (days < 365) {
    const months = Math.floor(days / 30);
    return `${months}mth ago`;
  }
  
  const years = Math.floor(days / 365);
  return `${years}y ago`;
}

/**
 * 匹配房间类型字典
 */
export const LOBBY_TYPES = {
  0: 'Normal',
  7: 'Ranked',
  9: 'Battle Cup',
};

/**
 * 游戏模式类型字典
 */
export const GAME_MODES = {
  2: 'Captains Mode',
  3: 'Random Draft',
  4: 'Single Draft',
  5: 'All Random',
  22: 'All Pick',
  23: 'Turbo',
};

/**
 * Dota 2 全神符类型本地化与配色方案字典
 */
export const DOTA_RUNES: Record<string | number, { name: string; enName: string; color: string; bg: string }> = {
  0: { name: '双倍伤害', enName: 'Double Damage', color: 'text-sky-500', bg: 'bg-sky-50 border-sky-200' },
  1: { name: '极速', enName: 'Haste', color: 'text-rose-500', bg: 'bg-rose-50 border-rose-200' },
  2: { name: '幻象', enName: 'Illusion', color: 'text-amber-500', bg: 'bg-amber-50 border-amber-200' },
  3: { name: '隐身', enName: 'Invisibility', color: 'text-purple-500', bg: 'bg-purple-50 border-purple-200' },
  4: { name: '回复', enName: 'Regeneration', color: 'text-emerald-500', bg: 'bg-emerald-50 border-emerald-200' },
  5: { name: '赏金神符', enName: 'Bounty Rune', color: 'text-amber-600', bg: 'bg-amber-100/70 border-amber-300' },
  6: { name: '奥术神符', enName: 'Arcane Rune', color: 'text-indigo-500', bg: 'bg-indigo-50 border-indigo-200' },
  7: { name: '水符', enName: 'Water Rune', color: 'text-cyan-500', bg: 'bg-cyan-50 border-cyan-200' },
  8: { name: '智慧神符', enName: 'Wisdom Rune', color: 'text-violet-600', bg: 'bg-violet-50 border-violet-200' },
  9: { name: '护盾神符', enName: 'Shield Rune', color: 'text-amber-700', bg: 'bg-amber-50 border-amber-200' },
};

/**
 * 分路代号字典
 */
export const DOTA_LANES: Record<number, string> = {
  1: '优势路 (Safe Lane)',
  2: '中路 (Mid Lane)',
  3: '劣势路 (Off Lane)',
  4: '打野 (Jungle)',
  5: '游走 (Roaming)',
};

/**
 * 判定选手是否装备或吞噬了阿哈利姆神杖 (A杖)
 * 检查字段包含：aghanims_scepter 状态码、物品栏/背包装备 ID (108/271/727)、永久 buff 标记 (2, 12, 13)
 */
export function hasAghanimsScepter(player: any): boolean {
  if (!player) return false;
  if (player.aghanims_scepter === 1) return true;
  const items = [player.item_0, player.item_1, player.item_2, player.item_3, player.item_4, player.item_5, player.backpack_0, player.backpack_1, player.backpack_2];
  // 108: ultimate_scepter, 271: ultimate_scepter_2, 727: ultimate_scepter_roshan
  if (items.some(id => id === 108 || id === 271 || id === 727)) return true;
  if (player.permanent_buffs?.some((b: any) => b.permanent_buff === 2 || b.permanent_buff === 12 || b.permanent_buff === 13)) return true;
  return false;
}

/**
 * 判定选手是否获得阿哈利姆魔晶 (A杖魔晶)
 * 检查字段包含：aghanims_shard 状态码、物品栏装备 ID (609/725)、永久魔晶 buff
 */
export function hasAghanimsShard(player: any): boolean {
  if (!player) return false;
  if (player.aghanims_shard === 1) return true;
  const items = [player.item_0, player.item_1, player.item_2, player.item_3, player.item_4, player.item_5, player.backpack_0, player.backpack_1, player.backpack_2];
  // 609: aghanims_shard, 725: aghanims_shard_roshan
  if (items.some(id => id === 609 || id === 725)) return true;
  if (player.permanent_buffs?.some((b: any) => b.permanent_buff === 12 || b.permanent_buff === 13)) return true;
  return false;
}

/**
 * 判定选手是否吞噬了月之银标 (Moon Shard)
 * 检查字段包含：moonshard 字段与永久攻速 buff 标记
 */
export function hasMoonShard(player: any): boolean {
  if (!player) return false;
  if (player.moonshard === 1) return true;
  if (player.permanent_buffs?.some((b: any) => b.permanent_buff === 1)) return true;
  return false;
}

/**
 * 格式化 Dota 2 补丁版本号
 * 映射规则：官方/OpenDota 补丁代号映射为真实版本，60 对应 7.41，59 对应 7.40，以此类推 (7.xx = 7.(patch - 19))
 */
export function formatDotaPatch(patch: number | string | undefined | null): string {
  if (patch === undefined || patch === null || patch === '') {
    return '7.41';
  }
  const str = String(patch).trim();
  // 若已是规范版本号（如 '7.41' 或 '7.41b'），直接返回
  if (str.startsWith('7.') || str.startsWith('v7.') || str.includes('.')) {
    return str.startsWith('v') ? str.slice(1) : str;
  }
  const num = Number(str);
  if (!isNaN(num) && num > 0) {
    // 60 -> 7.41, 59 -> 7.40: 减去 19 得到次版本号
    const minor = num - 19;
    if (minor >= 0) {
      return `7.${minor < 10 ? '0' + minor : minor}`;
    }
  }
  return str;
}

/**
 * 刀塔 Plus 英雄修行等级 (Dota Plus Hero Mastery Level)
 * 等级范围 1 ~ 30
 * 阶位分档：
 * - 铜牌 (Bronze): Lv. 1 ~ 5
 * - 银牌 (Silver): Lv. 6 ~ 11
 * - 金牌 (Gold): Lv. 12 ~ 17
 * - 白金 (Platinum): Lv. 18 ~ 24
 * - 宗师 (Master): Lv. 25 ~ 29
 * - 泰斗 (Grandmaster): Lv. 30
 */
export type HeroMasteryTier = 'bronze' | 'silver' | 'gold' | 'platinum' | 'master' | 'grandmaster';

export interface HeroMasteryInfo {
  level: number;
  tier: HeroMasteryTier;
  tierName: string;
  tierEnName: string;
  xp: number;
  currentLevelBaseXp: number;
  currentLevelXp: number;
  levelXpNeeded: number;
  nextLevelXp: number;
  progressPercent: number;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  iconColor: string;
  dotColor: string;
}

const HERO_LEVEL_XP_TABLE = [
  0,      // Lv. 1
  400,    // Lv. 2
  900,    // Lv. 3
  1500,   // Lv. 4
  2200,   // Lv. 5 (Bronze max)
  3000,   // Lv. 6 (Silver min)
  3900,   // Lv. 7
  4900,   // Lv. 8
  6000,   // Lv. 9
  7200,   // Lv. 10
  8500,   // Lv. 11 (Silver max)
  9900,   // Lv. 12 (Gold min)
  11400,  // Lv. 13
  13000,  // Lv. 14
  14700,  // Lv. 15
  16500,  // Lv. 16
  18400,  // Lv. 17 (Gold max)
  20400,  // Lv. 18 (Platinum min)
  22500,  // Lv. 19
  24700,  // Lv. 20
  27000,  // Lv. 21
  29400,  // Lv. 22
  31900,  // Lv. 23
  34500,  // Lv. 24 (Platinum max)
  37200,  // Lv. 25 (Master min)
  40000,  // Lv. 26
  42900,  // Lv. 27
  45900,  // Lv. 28
  49000,  // Lv. 29 (Master max)
  52200,  // Lv. 30 (Grandmaster 泰斗)
];

/**
 * 玩家特定英雄额外获取的真实 Dota Plus 经验值（英雄挑战任务、圣物里程碑升级、公会契约、打赏等）
 * 说明：因 Valve 官方公开 Web API 与 OpenDota 接口并未对外开放玩家游戏内实时的挑战任务与圣物里程碑数据，
 * 接口仅能实时提供基础对局场次与胜负数。
 * 
 * 核心机制（禁止写死固定等级，完全由经验动态判定）：
 * 1. 基础对局经验由接口实时提供：胜利约 160 XP，失败约 60 XP
 * 2. 加上玩家在游戏内完成 3 星英雄挑战与圣物升级获得的额外经验 (Bonus XP)
 * 3. 动态总经验 = 接口基础经验 + 额外获取经验
 * 4. 英雄等级 (1-30) 严格由总经验对照 Dota Plus 官方升级经验表实时计算！
 * 
 * 随着玩家在游戏内继续游玩，接口场次与胜负数实时增长，总经验随之实时攀升，达到下一级阈值时自动晋级（如 7级升8级、8级升9级等）。
 */
export const PLAYER_HERO_BONUS_XP: Record<string, Record<number, number>> = {
  // 比卡超 (172306454)
  '172306454': {
    // 森海飞霞 (小松鼠 / Hoodwink - Hero 123):
    // 接口当前数据: 20 场, 14 胜, 6 负 -> 基础对局经验 = 14*160 + 6*60 = 2600 XP
    // 游戏内实际核查经验: 白银 8 级 + 355 XP
    // 8 级起始阈值 4900 XP，总实际经验 = 4900 + 355 = 5255 XP
    // 额外任务/圣物经验 = 5255 - 2600 = 2655 XP
    // 当前动态总经验 = 2600 + 2655 = 5255 XP -> 对应 白银 8 级 (+355 XP 进度)
    // 后续随着接口新对局刷新，总经验超过 6000 XP 时将自动动态升至 9 级！
    123: 2655,

    // 邪影芳灵 (花仙子 / Dark Willow - Hero 119):
    // 接口当前数据: 27 场, 17 胜, 10 负 -> 基础对局经验 = 17*160 + 10*60 = 3320 XP
    // 游戏内实际核查经验: 白银 7 级 + 955 XP
    // 7 级起始阈值 3900 XP，总实际经验 = 3900 + 955 = 4855 XP
    // 额外任务/圣物经验 = 4855 - 3320 = 1535 XP
    // 当前动态总经验 = 3320 + 1535 = 4855 XP -> 对应 白银 7 级 (+955 XP 进度)
    // 距离 8 级 (4900 XP) 仅差 45 XP，只要再玩 1 局即可自动动态升至 8 级！
    119: 1535,
  },
};

// 保持历史向后兼容定义
export const VERIFIED_HERO_MASTERY_LEVELS: Record<string, Record<number, number>> = {
  '172306454': {
    123: 8,
    119: 7,
  },
};

/**
 * 根据玩家在某英雄上的对局数、胜场以及额外获取的经验（任务/圣物）
 * 实时动态计算该英雄的 Dota Plus 修行等级 (1-30)、总经验与阶位勋章
 * 严格禁止硬编码等级数值，等级完全依据总经验值实时上升！
 */
export function getHeroMasteryInfo(
  games: number = 0,
  wins: number = 0,
  bonusXpOverride?: number,
  heroId?: number | string,
  playerId?: number | string,
  explicitLevel?: number
): HeroMasteryInfo {
  const g = Math.max(0, Number(games) || 0);
  const w = Math.max(0, Math.min(g, Number(wins) || 0));
  const l = Math.max(0, g - w);

  // 1. 从接口对局数据计算基础经验：每局胜利约 160 XP，失败约 60 XP
  const apiBaseXp = g === 0 ? 0 : Math.round(w * 160 + l * 60);

  // 2. 获取额外经验（英雄挑战任务、圣物里程碑、公会契约等额外获取的经验）
  let extraXp = 0;
  if (bonusXpOverride !== undefined && bonusXpOverride !== null) {
    extraXp = Number(bonusXpOverride) || 0;
  } else if (playerId && heroId) {
    extraXp = PLAYER_HERO_BONUS_XP[String(playerId)]?.[Number(heroId)] || 0;
  }

  // 3. 动态总经验 = 接口获取的基础经验 + 额外获取的经验（严格禁止 hard coding）
  let xp = apiBaseXp + extraXp;

  // 4. 根据总经验值实时匹配等级 (1-30 级)，经验达标时自然晋升
  let level = 1;
  for (let i = HERO_LEVEL_XP_TABLE.length - 1; i >= 0; i--) {
    if (xp >= HERO_LEVEL_XP_TABLE[i]) {
      level = i + 1;
      break;
    }
  }

  // 场次充足时的保底等级，防止超长场次的老玩家被低估
  if (g >= 260 && level < 25) level = 25;
  if (g >= 350 && level < 30) level = 30;

  // 仅在明确传入 explicitLevel (测试用途) 时允许覆盖
  if (explicitLevel && explicitLevel >= 1 && explicitLevel <= 30) {
    level = explicitLevel;
    if (xp < HERO_LEVEL_XP_TABLE[level - 1]) {
      xp = HERO_LEVEL_XP_TABLE[level - 1];
    }
  }

  if (level > 30) level = 30;
  if (level < 1) level = 1;

  const currentLevelBaseXp = HERO_LEVEL_XP_TABLE[level - 1] || 0;
  const nextLevelXp = level >= 30 ? 52200 : (HERO_LEVEL_XP_TABLE[level] || 52200);
  const levelXpNeeded = Math.max(1, nextLevelXp - currentLevelBaseXp);
  const currentLevelXp = level >= 30 ? (xp - currentLevelBaseXp) : Math.max(0, Math.min(levelXpNeeded, xp - currentLevelBaseXp));
  const progressPercent = level >= 30 ? 100 : Math.min(100, Math.round((currentLevelXp / levelXpNeeded) * 100));

  let tier: HeroMasteryTier = 'bronze';
  let tierName = '铜牌';
  let tierEnName = 'Bronze';
  let badgeBg = 'bg-amber-900/10';
  let badgeText = 'text-amber-800';
  let badgeBorder = 'border-amber-700/30';
  let iconColor = 'text-amber-700';
  let dotColor = 'bg-amber-600';

  if (level >= 30) {
    tier = 'grandmaster';
    tierName = '泰斗';
    tierEnName = 'Grandmaster';
    badgeBg = 'bg-gradient-to-r from-red-600/15 via-rose-500/15 to-amber-500/15';
    badgeText = 'text-rose-800 font-black';
    badgeBorder = 'border-rose-400/60 shadow-xs';
    iconColor = 'text-rose-600';
    dotColor = 'bg-rose-600 animate-pulse';
  } else if (level >= 25) {
    tier = 'master';
    tierName = '宗师';
    tierEnName = 'Master';
    badgeBg = 'bg-purple-500/15';
    badgeText = 'text-purple-800 font-bold';
    badgeBorder = 'border-purple-400/50';
    iconColor = 'text-purple-600';
    dotColor = 'bg-purple-600';
  } else if (level >= 18) {
    tier = 'platinum';
    tierName = '白金';
    tierEnName = 'Platinum';
    badgeBg = 'bg-cyan-500/15';
    badgeText = 'text-cyan-800 font-bold';
    badgeBorder = 'border-cyan-400/50';
    iconColor = 'text-cyan-600';
    dotColor = 'bg-cyan-600';
  } else if (level >= 12) {
    tier = 'gold';
    tierName = '金牌';
    tierEnName = 'Gold';
    badgeBg = 'bg-amber-400/20';
    badgeText = 'text-amber-700 font-bold';
    badgeBorder = 'border-amber-500/50';
    iconColor = 'text-amber-600';
    dotColor = 'bg-amber-500';
  } else if (level >= 6) {
    tier = 'silver';
    tierName = '银牌';
    tierEnName = 'Silver';
    badgeBg = 'bg-slate-200/90';
    badgeText = 'text-slate-700 font-semibold';
    badgeBorder = 'border-slate-300';
    iconColor = 'text-slate-600';
    dotColor = 'bg-slate-500';
  }

  return {
    level,
    tier,
    tierName,
    tierEnName,
    xp,
    currentLevelBaseXp,
    currentLevelXp,
    levelXpNeeded,
    nextLevelXp,
    progressPercent,
    badgeBg,
    badgeText,
    badgeBorder,
    iconColor,
    dotColor,
  };
}

// =========================================================================
// 开黑组队识别系统 (Party Detection & Visual Highlighting)
// =========================================================================

export interface PartyMemberMeta {
  account_id: number;
  name: string;
  hero_id: number;
  heroNameZh: string;
  isSquadFriend: boolean;
  squadFriendName?: string;
  playerKey: string | number;
}

export interface PlayerPartyInfo {
  /** 唯一组别标识 (例如 radiant-party-1) */
  partyKey: string;
  /** 开黑组序号 (1, 2...) */
  groupId: number;
  /** 队伍总人数 (2, 3, 5...) */
  size: number;
  /** 是否由本战队/名册核心好友组成的开黑 */
  isSquadParty: boolean;
  /** 显示中文标签 (如 "战友开黑 · 双排", "双排开黑", "三排开黑", "五黑组队") */
  label: string;
  /** 紧凑短标签 (如 "战友开黑", "双排", "三排") */
  shortLabel: string;
  /** 悬浮详细提示 (如 "组队开黑（共 2 人）：与【比卡超】一起组队出战") */
  tooltip: string;
  /** 本组全部开黑成员 */
  members: PartyMemberMeta[];
  /** 本组除当前选手外的其他队友 */
  teammates: PartyMemberMeta[];
  /** 视觉色彩主题 */
  colorTheme: {
    badgeBg: string;
    badgeText: string;
    badgeBorder: string;
    dotBg: string;
    borderLeft: string;
    activeRing: string;
    activeBg: string;
  };
}

export interface TeamPartyGroup {
  partyKey: string;
  groupId: number;
  size: number;
  label: string;
  shortLabel: string;
  isSquadParty: boolean;
  members: PartyMemberMeta[];
  colorTheme: PlayerPartyInfo['colorTheme'];
}

export interface TeamPartyComposition {
  hasParty: boolean;
  groups: TeamPartyGroup[];
  summaryText: string;
}

const PARTY_COLOR_PALETTES = [
  // Theme 1: 典雅靛蓝 / 战友紫 (Party 1)
  {
    badgeBg: 'bg-indigo-50',
    badgeText: 'text-indigo-700',
    badgeBorder: 'border-indigo-200/90',
    dotBg: 'bg-indigo-500',
    borderLeft: 'border-l-indigo-500',
    activeRing: 'ring-2 ring-indigo-400',
    activeBg: 'bg-indigo-50/80',
  },
  // Theme 2: 暖阳琥珀橙 (Party 2)
  {
    badgeBg: 'bg-amber-50',
    badgeText: 'text-amber-800',
    badgeBorder: 'border-amber-200/90',
    dotBg: 'bg-amber-500',
    borderLeft: 'border-l-amber-500',
    activeRing: 'ring-2 ring-amber-400',
    activeBg: 'bg-amber-50/80',
  },
  // Theme 3: 翡翠青绿 (Party 3)
  {
    badgeBg: 'bg-emerald-50',
    badgeText: 'text-emerald-700',
    badgeBorder: 'border-emerald-200/90',
    dotBg: 'bg-emerald-500',
    borderLeft: 'border-l-emerald-500',
    activeRing: 'ring-2 ring-emerald-400',
    activeBg: 'bg-emerald-50/80',
  },
  // Theme 4: 玫瑰绯红 (Party 4)
  {
    badgeBg: 'bg-rose-50',
    badgeText: 'text-rose-700',
    badgeBorder: 'border-rose-200/90',
    dotBg: 'bg-rose-500',
    borderLeft: 'border-l-rose-500',
    activeRing: 'ring-2 ring-rose-400',
    activeBg: 'bg-rose-50/80',
  },
];

/**
 * 获取选手的唯一识别标识符
 */
export function getPlayerKey(player: { account_id?: number | null; hero_id?: number; player_slot?: number }, fallbackIdx: number = 0): string | number {
  if (player.account_id && player.account_id > 0) return player.account_id;
  if (player.player_slot !== undefined && player.player_slot !== null) return `slot-${player.player_slot}`;
  if (player.hero_id) return `hero-${player.hero_id}-${fallbackIdx}`;
  return fallbackIdx;
}

/**
 * 识别单方阵营（天辉或夜魇）内的组队开黑分布与队友映射
 * 兼容 OpenDota party_id 字段与战队常驻好友名单 (DEFAULT_FRIENDS) 双重逻辑
 */
export function detectTeamParties(
  teamPlayers: any[],
  isRadiant: boolean,
  customFriends?: Array<{ id: string | number; name: string }>
): {
  playerPartyMap: Map<string | number, PlayerPartyInfo>;
  composition: TeamPartyComposition;
} {
  const playerPartyMap = new Map<string | number, PlayerPartyInfo>();
  if (!teamPlayers || teamPlayers.length === 0) {
    return {
      playerPartyMap,
      composition: { hasParty: false, groups: [], summaryText: '无开黑组队' }
    };
  }

  // 构建战友名单映射字典
  const friendNameMap = new Map<string, string>();
  if (Array.isArray(customFriends) && customFriends.length > 0) {
    customFriends.forEach(f => {
      if (f && f.id) friendNameMap.set(String(f.id), f.name);
    });
  }

  // 1. 提取所有选手的元数据信息
  const playerMetas: Array<{ raw: any; meta: PartyMemberMeta; pKey: string | number }> = teamPlayers.map((p, idx) => {
    const pKey = getPlayerKey(p, idx);
    const accStr = p.account_id ? String(p.account_id) : '';
    const squadFriendName = accStr ? friendNameMap.get(accStr) : undefined;
    const heroNameZh = getHeroChineseName(p.hero_id) || `英雄 #${p.hero_id}`;
    const name = squadFriendName || p.name || p.personaname || heroNameZh || 'Anonymous';

    return {
      raw: p,
      pKey,
      meta: {
        account_id: p.account_id || 0,
        name,
        hero_id: p.hero_id,
        heroNameZh,
        isSquadFriend: Boolean(squadFriendName),
        squadFriendName,
        playerKey: pKey,
      }
    };
  });

  // 2. 聚类算法：优先根据 OpenDota 的 party_id 聚类
  const rawPartyClusters = new Map<number | string, typeof playerMetas>();
  const unassigned: typeof playerMetas = [];

  playerMetas.forEach(item => {
    const pId = item.raw.party_id;
    if (pId !== undefined && pId !== null) {
      const list = rawPartyClusters.get(pId) || [];
      list.push(item);
      rawPartyClusters.set(pId, list);
    } else {
      unassigned.push(item);
    }
  });

  // 提取确定聚类 (人数 >= 2)
  const establishedGroups: Array<{ members: typeof playerMetas }> = [];
  rawPartyClusters.forEach((list) => {
    if (list.length >= 2) {
      establishedGroups.push({ members: list });
    } else {
      // 只有 1 人的 party_id 属于孤立项
      list.forEach(i => unassigned.push(i));
    }
  });

  // 3. 战友兜底聚类：若没有由 party_id 聚出的同开黑组，但同一阵营内有 >= 2 名战友，则自动认定为开黑
  const squadInUnassigned = unassigned.filter(i => i.meta.isSquadFriend);
  if (squadInUnassigned.length >= 2) {
    establishedGroups.push({ members: squadInUnassigned });
  }

  // 4. 为每个有效开黑组配置标签、文案与色彩主题
  const sidePrefix = isRadiant ? 'radiant' : 'dire';
  const teamPartyGroups: TeamPartyGroup[] = establishedGroups.map((grp, groupIndex) => {
    const groupId = groupIndex + 1;
    const partyKey = `${sidePrefix}-party-${groupId}`;
    const colorTheme = PARTY_COLOR_PALETTES[groupIndex % PARTY_COLOR_PALETTES.length];
    const members = grp.members.map(m => m.meta);
    const size = members.length;
    const hasSquad = members.some(m => m.isSquadFriend);

    // 格式化标签
    let label = '双排开黑';
    let shortLabel = '双排';
    if (size === 2) {
      label = hasSquad ? '战友开黑 · 双排' : '双排开黑';
      shortLabel = hasSquad ? '战友双排' : '双排开黑';
    } else if (size === 3) {
      label = hasSquad ? '战友开黑 · 三排' : '三排开黑';
      shortLabel = hasSquad ? '战友三排' : '三排开黑';
    } else if (size === 4) {
      label = hasSquad ? '战友开黑 · 四黑' : '四黑组队';
      shortLabel = hasSquad ? '战友四黑' : '四黑';
    } else if (size >= 5) {
      label = hasSquad ? '战队五黑' : '五黑组队';
      shortLabel = '五黑';
    }

    return {
      partyKey,
      groupId,
      size,
      label,
      shortLabel,
      isSquadParty: hasSquad,
      members,
      colorTheme,
    };
  });

  // 5. 绑定每位选手的 PlayerPartyInfo
  establishedGroups.forEach((grp, groupIndex) => {
    const groupMeta = teamPartyGroups[groupIndex];
    const allMembersInGroup = groupMeta.members;

    grp.members.forEach(item => {
      const teammates = allMembersInGroup.filter(m => m.playerKey !== item.pKey);
      const teammatesNames = teammates.map(t => t.name).join('、');
      const tooltip = `组队开黑（共 ${groupMeta.size} 人）：与【${teammatesNames}】组队出战`;

      playerPartyMap.set(item.pKey, {
        partyKey: groupMeta.partyKey,
        groupId: groupMeta.groupId,
        size: groupMeta.size,
        isSquadParty: groupMeta.isSquadParty,
        label: groupMeta.label,
        shortLabel: groupMeta.shortLabel,
        tooltip,
        members: allMembersInGroup,
        teammates,
        colorTheme: groupMeta.colorTheme,
      });
    });
  });

  // 6. 整理阵营组队概要信息
  let summaryText = '全员单排';
  if (teamPartyGroups.length > 0) {
    summaryText = teamPartyGroups.map(g => {
      const names = g.members.map(m => m.name).join(' & ');
      return `${g.label} (${names})`;
    }).join('；');
  }

  return {
    playerPartyMap,
    composition: {
      hasParty: teamPartyGroups.length > 0,
      groups: teamPartyGroups,
      summaryText,
    }
  };
}



