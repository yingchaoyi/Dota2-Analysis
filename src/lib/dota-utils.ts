import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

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

export function getHeroImageUrl(heroName: string | undefined) {
  if (!heroName) return '';
  const name = heroName.replace('npc_dota_hero_', '').toLowerCase();
  
  if (name === 'dawnbreaker') {
    return 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/dawnbreaker.png';
  }
  
  return `http://cdn.dota2.com/apps/dota2/images/heroes/${name}_full.png`;
}

export function getItemImageUrl(itemImg: string | undefined) {
  if (!itemImg) return '';
  return `http://cdn.dota2.com${itemImg}`;
}

export function getAbilityImageUrl(abilityImg: string | undefined) {
  if (!abilityImg) return '';
  return `http://cdn.dota2.com${abilityImg}`;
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
