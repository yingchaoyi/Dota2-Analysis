import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { DOTA_HEROES_DICT, getHeroInfo } from './dota-heroes-zh';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const DOTA_RANKS = {
  1: 'Herald',
  2: 'Guardian',
  3: 'Crusader',
  4: 'Archon',
  5: 'Legend',
  6: 'Ancient',
  7: 'Divine',
  8: 'Immortal',
};

export function getRankName(rankOrSkill: number | null) {
  if (!rankOrSkill) return 'Unknown';
  
  // If it's a skill bracket (1, 2, 3)
  if (rankOrSkill === 1) return 'Normal Skill';
  if (rankOrSkill === 2) return 'High Skill';
  if (rankOrSkill === 3) return 'Very High Skill';

  // If it's a rank tier (e.g., 81)
  const tier = Math.floor(rankOrSkill / 10);
  return DOTA_RANKS[tier as keyof typeof DOTA_RANKS] || 'Unknown';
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
