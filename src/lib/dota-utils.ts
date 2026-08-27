import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { DOTA_HEROES_DICT, getHeroInfo } from './dota-heroes-zh';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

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

export interface RankInfo {
  tier: number; // 0..8
  stars: number; // 0..5
  tierName: string; // e.g. "统帅", "万古流芳", "冠绝一世"
  tierEnName: string; // e.g. "Archon", "Ancient", "Immortal"
  name: string; // e.g. "万古流芳2", "冠绝一世 #23", "统帅2", "暂未定级"
  shortName: string; // e.g. "万古2", "统帅2", "冠绝"
  enName: string; // e.g. "Ancient [2]", "Archon [2]", "Immortal"
  badgeUrl: string; // official base badge URL
  starUrl: string | null; // official star overlay URL
  leaderboardRank: number | null;
  isCalibrated: boolean;
}

export function getRankInfo(rankOrSkill: number | null | undefined, leaderboardRank?: number | null): RankInfo {
  const lbRank = leaderboardRank && leaderboardRank > 0 ? leaderboardRank : null;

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

  // If it's a match skill bracket (1: Normal, 2: High, 3: Very High)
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

  // If it's a rank tier number (e.g., 61, 80, 44, 8)
  let tier = Math.floor(rankOrSkill / 10);
  let stars = rankOrSkill % 10;

  // Single digit tier (e.g., 1..8)
  if (rankOrSkill >= 1 && rankOrSkill <= 8) {
    tier = rankOrSkill;
    stars = 0;
  }

  // Safety clamps
  tier = Math.min(8, Math.max(1, tier));
  stars = tier === 8 ? 0 : Math.min(5, Math.max(0, stars));

  const tierMeta = DOTA_RANK_TIERS[tier] || { name: '未知', enName: 'Unknown', short: '未知' };

  // Determine official badge URL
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

  // Determine star overlay URL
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

export function getRankName(rankOrSkill: number | null | undefined, leaderboardRank?: number | null): string {
  const info = getRankInfo(rankOrSkill, leaderboardRank);
  return info.name;
}

export function getHeroImageUrl(heroIdOrNameOrImg: string | number | undefined | null) {
  if (heroIdOrNameOrImg === undefined || heroIdOrNameOrImg === null || heroIdOrNameOrImg === '') return '';

  const str = String(heroIdOrNameOrImg);

  // If numeric ID (e.g. 14, "14")
  if (!isNaN(Number(str)) && !str.startsWith('/') && !str.startsWith('http')) {
    const info = DOTA_HEROES_DICT[Number(str)];
    if (info) {
      return `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/${info.shortName}.png`;
    }
  }

  // If full URL with http:// or https://
  if (str.startsWith('http://') || str.startsWith('https://')) {
    return str.replace('http://', 'https://');
  }

  // If absolute path like /apps/dota2/images/...
  if (str.startsWith('/')) {
    return `https://cdn.cloudflare.steamstatic.com${str}`;
  }

  const cleanName = str
    .replace('npc_dota_hero_', '')
    .toLowerCase()
    .trim();

  return `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/${cleanName}.png`;
}

export function getHeroChineseName(heroIdOrName: number | string | undefined | null, fallback?: string): string {
  const info = getHeroInfo(heroIdOrName);
  if (info) return info.zhName;
  return fallback || (heroIdOrName ? `Hero ${heroIdOrName}` : '未知英雄');
}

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

export function getItemImageUrl(itemImg: string | undefined) {
  if (!itemImg) return '';

  if (itemImg.startsWith('http://') || itemImg.startsWith('https://')) {
    return itemImg.replace('http://', 'https://');
  }

  if (itemImg.startsWith('/')) {
    return `https://cdn.cloudflare.steamstatic.com${itemImg}`;
  }

  return `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/${itemImg}.png`;
}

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

export function formatDuration(seconds: number) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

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

export const LOBBY_TYPES = {
  0: 'Normal',
  7: 'Ranked',
  9: 'Battle Cup',
};

export const GAME_MODES = {
  2: 'Captains Mode',
  3: 'Random Draft',
  4: 'Single Draft',
  5: 'All Random',
  22: 'All Pick',
  23: 'Turbo',
};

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

export const DOTA_LANES: Record<number, string> = {
  1: '优势路 (Safe Lane)',
  2: '中路 (Mid Lane)',
  3: '劣势路 (Off Lane)',
  4: '打野 (Jungle)',
  5: '游走 (Roaming)',
};

/**
 * Check if player acquired Aghanim's Scepter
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
 * Check if player acquired Aghanim's Shard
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
 * Check if player consumed Moon Shard
 */
export function hasMoonShard(player: any): boolean {
  if (!player) return false;
  if (player.moonshard === 1) return true;
  if (player.permanent_buffs?.some((b: any) => b.permanent_buff === 1)) return true;
  return false;
}

