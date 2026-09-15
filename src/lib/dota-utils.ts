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
export function getRankName(rankOrSkill: number | null | undefined, leaderboardRank?: number | null): string {
  const info = getRankInfo(rankOrSkill, leaderboardRank);
  return info.name;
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
  return fallback || (heroIdOrName ? `Hero ${heroIdOrName}` : '未知英雄');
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
  if (!str || str === '0') return '';

  // 移除 query string 参数（如 ?t=...），防止浏览器缓存重载闪烁
  str = str.split('?')[0].trim();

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
  if (meta && meta.code) {
    return `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/${meta.code}.png`;
  }

  // 4. 清理可能的后缀后拼接
  const cleanCode = str.replace(/\.png$/i, '');
  return `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/${cleanCode}.png`;
}

/**
 * 获取物品装备中文或官方名称
 */
export function getItemName(itemIdOrCode: number | string | undefined | null): string {
  if (!itemIdOrCode && itemIdOrCode !== 0) return '';
  const meta = getItemMeta(itemIdOrCode);
  if (meta) {
    return meta.zhName || meta.name;
  }
  return itemIdOrCode ? `物品 #${itemIdOrCode}` : '';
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


