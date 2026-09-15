/**
 * @file team-logos.ts
 * @description TI2026 战队队标与 Logo 解析映射库
 * 提供全部 16 支 TI2026 正赛队伍及其历史缩写、别名到官方 Logo 的映射，
 * 并提供可靠的 SVG 数据兜底与防抖动 onError 处理器，杜绝死循环和图标闪烁。
 */

import React from 'react';

// 内联高清晰 SVG 战队占位图标 (Data URI, 绝对不会 404 或触发死循环)
export const FALLBACK_TEAM_LOGO_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <defs>
    <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1e293b"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="14" fill="url(#shieldGrad)"/>
  <path d="M32 12 L48 18 V34 C48 43 41 50 32 54 C23 50 16 43 16 34 V18 Z" fill="none" stroke="#64748b" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M32 20 L42 24 V33 C42 39 37 45 32 48 C27 45 22 39 22 33 V24 Z" fill="#334155" opacity="0.6"/>
  <circle cx="32" cy="32" r="3" fill="#94a3b8"/>
</svg>
`)}`;

/**
 * 战队别名标准化映射（覆盖 EWC 2026 与 TI 2026 全部 24 支职业战队及各种历史/赛制缩写）
 */
const TEAM_ALIAS_MAP: Record<string, string> = {
  // Team Falcons
  'falcons': 'falcons',
  'team falcons': 'falcons',
  'flcn': 'falcons',
  
  // _PowerRangers
  'pr': 'powerrangers',
  '_powerrangers': 'powerrangers',
  'powerrangers': 'powerrangers',
  'power rangers': 'powerrangers',

  // MOUZ / mousesports
  'mouz': 'mouz',
  'mousesports': 'mouz',
  'mouse sports': 'mouz',

  // REKONIX
  'rkx': 'rekonix',
  'rekonix': 'rekonix',

  // PTime
  'pt': 'ptime',
  'ptime': 'ptime',

  // Level UP esports
  'levelup': 'levelup',
  'level up': 'levelup',
  'level up esports': 'levelup',
  'lu': 'levelup',

  // PVISION / Team Vision
  'pv': 'pvision',
  'pvision': 'pvision',
  'vision': 'vision',
  'team vision': 'vision',
  'team vision (pari)': 'vision',

  // Inner Circle x Insanity
  'icxi': 'icxi',
  'inner circle x insanity': 'icxi',
  'inner circle': 'icxi',
  'insanity': 'icxi',
  'ic': 'icxi',

  // Nigma Galaxy
  'nigma': 'nigma',
  'nigma galaxy': 'nigma',
  'ng': 'nigma',
  'ngx': 'nigma',

  // Team Yandex
  'yandex': 'yandex',
  'team yandex': 'yandex',
  'ty': 'yandex',

  // Virtus.pro
  'vp': 'vp',
  'virtus.pro': 'vp',
  'virtus pro': 'vp',
  'virtuspro': 'vp',

  // Team Nemesis
  'nmss': 'nemesis',
  'nemesis': 'nemesis',
  'team nemesis': 'nemesis',

  // Rune Eaters
  're': 'runeeaters',
  'rune eaters': 'runeeaters',
  'runeeaters': 'runeeaters',

  // LGD Gaming
  'lgd': 'lgd',
  'lgd gaming': 'lgd',
  'psg.lgd': 'lgd',

  // Team Resilience
  'resilience': 'resilience',
  'team resilience': 'resilience',
  'tr': 'resilience',

  // 1win / Iron Wing / 1w
  '1win': '1win',
  '1w': '1win',
  'iron wing': '1win',
  'iw': '1win',

  // BetBoom Team / BoomBoys
  'betboom': 'betboom',
  'betboom team': 'betboom',
  'bb': 'betboom',
  'boomboys': 'betboom',

  // OG
  'og': 'og',

  // Team Liquid
  'liquid': 'liquid',
  'team liquid': 'liquid',
  'tl': 'liquid',

  // Vici Gaming
  'vg': 'vg',
  'vici': 'vg',
  'vici gaming': 'vg',

  // GamerLegion
  'gl': 'gl',
  'gamerlegion': 'gl',
  'gamer legion': 'gl',

  // Aurora Gaming
  'aurora': 'aurora',
  'aurora gaming': 'aurora',

  // Team Spirit
  'spirit': 'spirit',
  'team spirit': 'spirit',
  'ts': 'spirit',

  // Xtreme Gaming
  'xg': 'xg',
  'xtreme': 'xg',
  'xtreme gaming': 'xg',

  // L1ga Team / HULIGANI
  'l1ga': 'l1ga',
  'l1ga team': 'l1ga',
  'liga': 'l1ga',
  'huligani': 'l1ga',
};

/**
 * 官方队标 CDN 资源地址（覆盖全部 24 支 S-Tier 赛事战队）
 */
export const OFFICIAL_TEAM_LOGOS: Record<string, string> = {
  'falcons': 'https://cdn.steamusercontent.com/ugc/2314350571781870059/2B5C9FE9BA0A2DC303A13261444532AA08352843/',
  'powerrangers': 'https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/55.png',
  'mouz': 'https://cdn.steamusercontent.com/ugc/14936784213521439739/3EA33A8516BDE538B7963F044CD1B7AB4B0BB60D/',
  'rekonix': 'https://cdn.steamusercontent.com/ugc/16170413258693955016/5ABDC787F5CF4BBDD603F15933D9F5B0F8EB0D8A/',
  'ptime': 'https://cdn.steamusercontent.com/ugc/11500438161201190376/E39F14A796FD1B573A0DFBF774B134837FC1D13A/',
  'levelup': 'https://cdn.steamusercontent.com/ugc/11124972020884745329/AB3238A17EE9950F7532A26B1EAAFCF2086FB37A/',
  'pvision': 'https://cdn.steamusercontent.com/ugc/11751543457229798134/1569CC553CB72963C8EC4C3F807EE50DA925BDC2/',
  'vision': 'https://cdn.steamusercontent.com/ugc/10380389074903512947/5D074799695A862D17D4205285315FE20399B28D/',
  'icxi': 'https://cdn.steamusercontent.com/ugc/9964979241844276783/64DDB27F8A50FEA6869CFD8392ED29CE674E26C1/',
  'nigma': 'https://cdn.steamusercontent.com/ugc/16959999218725724364/1D334B91A52606CA3E0027832D6F646E2A094391/',
  'yandex': 'https://cdn.steamusercontent.com/ugc/12970505637628494427/B04C3358F4E815ADFC2F8B1B8BE3AB0CE75C8881/',
  'vp': 'https://cdn.steamusercontent.com/ugc/13061694558372404982/7AC363D410AC6F2F4B016EE7D73B7C266D0113F9/',
  'nemesis': 'https://cdn.steamusercontent.com/ugc/16578975333650734744/040492179D9E0E83DA0559848D88CFC17A1EFCAC/',
  'runeeaters': 'https://cdn.steamusercontent.com/ugc/11845515088670662060/69AF28B666A859915784A1FF3C77F23E29057C3F/',
  'lgd': 'https://cdn.steamusercontent.com/ugc/10055782735581672481/2B2BCEA9CC05286D7164E4548A2EB64CDBC77F31/',
  'resilience': 'https://cdn.steamusercontent.com/ugc/14326265454983833183/734A1D8A0938380A48221CDAE1AACB0C5C0AB585/',
  '1win': 'https://cdn.steamusercontent.com/ugc/16903873521422862552/02513782FE03E7A567B8B8955A0DEF415EF2B624/',
  'betboom': 'https://cdn.steamusercontent.com/ugc/9995426432403529725/51E13136D4CCC8C7D8062861541A1D13B8ED87E0/',
  'og': 'https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2586976.png',
  'liquid': 'https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2163.png',
  'vg': 'https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/726228.png',
  'gl': 'https://cdn.steamusercontent.com/ugc/13245379764580870318/1048428BEFAC87EC1C64E15706A4758A173B5BFB/',
  'aurora': 'https://cdn.steamusercontent.com/ugc/13052583756685508/22B0338D7E09FB2F021E5DB5BBEFFD170D5E5E1A/',
  'spirit': 'https://cdn.steamusercontent.com/ugc/1839179120711951766/CD7E0885CB527334205CC7885E9C101B7BC17702/',
  'xg': 'https://cdn.steamusercontent.com/ugc/2402194226059610590/E3CF4B6C4B2CFB974A9B415141E4A37317AD4D80/',
  'l1ga': 'https://cdn.steamusercontent.com/ugc/14844266645370842778/47230D9640A722EAF06548C2EEB813ED4296AE3F/',
};

/**
 * 根据战队标签或队名获取官方 Logo 地址
 * 优先路由至后端专属缓存代理 `/api/team-logo/:tag`，同时支持直接回退
 */
export function getTeamLogoUrl(tagOrName?: string | null): string {
  if (!tagOrName) return FALLBACK_TEAM_LOGO_SVG;
  const key = tagOrName.trim().toLowerCase();
  const canonical = TEAM_ALIAS_MAP[key] || key;
  
  // 命中官方队伍配置
  if (OFFICIAL_TEAM_LOGOS[canonical]) {
    return `/api/team-logo/${encodeURIComponent(canonical)}`;
  }

  // 模糊匹配
  for (const [alias, target] of Object.entries(TEAM_ALIAS_MAP)) {
    if (key.includes(alias) || alias.includes(key)) {
      return `/api/team-logo/${encodeURIComponent(target)}`;
    }
  }

  return FALLBACK_TEAM_LOGO_SVG;
}

/**
 * 针对纯白色队标（Nigma, Liquid, Spirit, GL, Rune Eaters）提供专属深色底框样式，确保在任何浅色卡片中都清晰立体
 */
export function getTeamLogoBgClass(tagOrName?: string | null): string {
  if (!tagOrName) return 'bg-white border-slate-200';
  const tag = tagOrName.toLowerCase().trim();
  if (tag.includes('liquid') || tag === 'tl') return 'bg-[#0b1d33] border-[#162d4a]';
  if (tag.includes('spirit') || tag === 'ts') return 'bg-[#11161d] border-slate-700';
  if (tag.includes('nigma') || tag === 'ng' || tag === 'ngx') return 'bg-[#161331] border-purple-950/60';
  if (tag.includes('gl') || tag.includes('gamerlegion')) return 'bg-[#17181f] border-slate-700';
  if (tag.includes('rune') || tag.includes('eaters') || tag === 're') return 'bg-[#14151a] border-slate-800';
  return 'bg-white border-slate-200';
}

/**
 * 安全的队标图片加载异常处理器
 * 核心：立即切断 onerror 监听防止死循环重试，并置换为内联 SVG，彻底消除界面闪烁！
 */
export function handleTeamLogoError(e: React.SyntheticEvent<HTMLImageElement, Event>) {
  const img = e.currentTarget;
  img.onerror = null;
  img.src = FALLBACK_TEAM_LOGO_SVG;
}
