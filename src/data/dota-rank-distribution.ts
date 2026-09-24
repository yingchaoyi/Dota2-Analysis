/**
 * @file dota-rank-distribution.ts
 * @description Dota 2 全球天梯勋章段位分布数据与算法
 * 数据来源于 OpenDota / Stratz 官方全服天梯排位大盘，包含先锋1至冠绝一世共36个分段的真实样本
 */

export interface RankDistributionBin {
  bin: number;
  tier: number;
  stars: number;
  tierName: string;
  tierEnName: string;
  name: string;
  shortName: string;
  romanStars: string;
  count: number;
  cumulative_sum: number;
  percentage: number;
  percentileStart: number;
  percentileEnd: number;
  badgeUrl: string;
  starUrl: string | null;
  color: string;
  estimatedMmr: string;
}

export interface TierMeta {
  tier: number;
  name: string;
  enName: string;
  color: string;
  accentColor: string;
  badgeUrl: string;
  mmrRange: string;
}

export const DOTA_TIERS_META: Record<number, TierMeta> = {
  1: {
    tier: 1,
    name: '先锋',
    enName: 'Herald',
    color: '#4ade80',
    accentColor: '#22c55e',
    badgeUrl: 'https://www.opendota.com/assets/images/dota2/rank_icons/rank_icon_1.png',
    mmrRange: '0 ~ 770',
  },
  2: {
    tier: 2,
    name: '卫士',
    enName: 'Guardian',
    color: '#d97706',
    accentColor: '#b45309',
    badgeUrl: 'https://www.opendota.com/assets/images/dota2/rank_icons/rank_icon_2.png',
    mmrRange: '770 ~ 1,540',
  },
  3: {
    tier: 3,
    name: '中军',
    enName: 'Crusader',
    color: '#0d9488',
    accentColor: '#0f766e',
    badgeUrl: 'https://www.opendota.com/assets/images/dota2/rank_icons/rank_icon_3.png',
    mmrRange: '1,540 ~ 2,310',
  },
  4: {
    tier: 4,
    name: '统帅',
    enName: 'Archon',
    color: '#0891b2',
    accentColor: '#0e7490',
    badgeUrl: 'https://www.opendota.com/assets/images/dota2/rank_icons/rank_icon_4.png',
    mmrRange: '2,310 ~ 3,080',
  },
  5: {
    tier: 5,
    name: '传奇',
    enName: 'Legend',
    color: '#e11d48',
    accentColor: '#be123c',
    badgeUrl: 'https://www.opendota.com/assets/images/dota2/rank_icons/rank_icon_5.png',
    mmrRange: '3,080 ~ 3,850',
  },
  6: {
    tier: 6,
    name: '万古流芳',
    enName: 'Ancient',
    color: '#8b5cf6',
    accentColor: '#7c3aed',
    badgeUrl: 'https://www.opendota.com/assets/images/dota2/rank_icons/rank_icon_6.png',
    mmrRange: '3,850 ~ 4,620',
  },
  7: {
    tier: 7,
    name: '超凡入圣',
    enName: 'Divine',
    color: '#6366f1',
    accentColor: '#4f46e5',
    badgeUrl: 'https://www.opendota.com/assets/images/dota2/rank_icons/rank_icon_7.png',
    mmrRange: '4,620 ~ 5,420',
  },
  8: {
    tier: 8,
    name: '冠绝一世',
    enName: 'Immortal',
    color: '#ea580c',
    accentColor: '#c2410c',
    badgeUrl: 'https://www.opendota.com/assets/images/dota2/rank_icons/rank_icon_8.png',
    mmrRange: '5,600+',
  },
};

const ROMAN_NUMERALS: Record<number, string> = {
  1: 'I',
  2: 'II',
  3: 'III',
  4: 'IV',
  5: 'V',
};

/**
 * 官方全服全量天梯排位原始样本数据 (总样本量 8,587,464 人)
 */
export const RAW_RANK_ROWS = [
  { bin: 11, count: 9469, cumulative_sum: 9469 },
  { bin: 12, count: 157363, cumulative_sum: 166832 },
  { bin: 13, count: 167291, cumulative_sum: 334123 },
  { bin: 14, count: 198859, cumulative_sum: 532982 },
  { bin: 15, count: 220003, cumulative_sum: 752985 },
  { bin: 21, count: 243391, cumulative_sum: 996376 },
  { bin: 22, count: 259939, cumulative_sum: 1256315 },
  { bin: 23, count: 274680, cumulative_sum: 1530995 },
  { bin: 24, count: 286351, cumulative_sum: 1817346 },
  { bin: 25, count: 296484, cumulative_sum: 2113830 },
  { bin: 31, count: 316687, cumulative_sum: 2430517 },
  { bin: 32, count: 325468, cumulative_sum: 2755985 },
  { bin: 33, count: 330273, cumulative_sum: 3086258 },
  { bin: 34, count: 336536, cumulative_sum: 3422794 },
  { bin: 35, count: 336475, cumulative_sum: 3759269 },
  { bin: 41, count: 351727, cumulative_sum: 4110996 },
  { bin: 42, count: 344424, cumulative_sum: 4455420 },
  { bin: 43, count: 339050, cumulative_sum: 4794470 },
  { bin: 44, count: 329629, cumulative_sum: 5124099 },
  { bin: 45, count: 317802, cumulative_sum: 5441901 },
  { bin: 51, count: 325848, cumulative_sum: 5767749 },
  { bin: 52, count: 301811, cumulative_sum: 6069560 },
  { bin: 53, count: 279575, cumulative_sum: 6349135 },
  { bin: 54, count: 258753, cumulative_sum: 6607888 },
  { bin: 55, count: 236972, cumulative_sum: 6844860 },
  { bin: 61, count: 234295, cumulative_sum: 7079155 },
  { bin: 62, count: 202051, cumulative_sum: 7281206 },
  { bin: 63, count: 174764, cumulative_sum: 7455970 },
  { bin: 64, count: 149355, cumulative_sum: 7605325 },
  { bin: 65, count: 128730, cumulative_sum: 7734055 },
  { bin: 71, count: 142935, cumulative_sum: 7876990 },
  { bin: 72, count: 118763, cumulative_sum: 7995753 },
  { bin: 73, count: 95941, cumulative_sum: 8091694 },
  { bin: 74, count: 78827, cumulative_sum: 8170521 },
  { bin: 75, count: 74773, cumulative_sum: 8245294 },
  { bin: 80, count: 342170, cumulative_sum: 8587464 },
];

export const TOTAL_RANKED_PLAYERS = 8587464;

/**
 * 组装规范化的36个段位详细数据
 */
export function buildRankDistributionData(rows = RAW_RANK_ROWS, total = TOTAL_RANKED_PLAYERS): RankDistributionBin[] {
  return rows.map((row) => {
    const bin = row.bin;
    const tier = Math.floor(bin / 10);
    const stars = bin % 10;
    const tierMeta = DOTA_TIERS_META[tier] || DOTA_TIERS_META[1];
    const roman = tier === 8 ? '' : (ROMAN_NUMERALS[stars] || String(stars));
    
    const prevCumulative = row.cumulative_sum - row.count;
    const percentileStart = Number(((prevCumulative / total) * 100).toFixed(2));
    const percentileEnd = Number(((row.cumulative_sum / total) * 100).toFixed(2));
    const percentage = Number(((row.count / total) * 100).toFixed(2));

    let estimatedMmr = '0 ~ 500';
    if (tier === 8) {
      estimatedMmr = '5,600+';
    } else {
      const baseMmr = (tier - 1) * 770;
      const startMmr = baseMmr + (stars - 1) * 154;
      const endMmr = baseMmr + stars * 154;
      estimatedMmr = `${startMmr.toLocaleString()} ~ ${endMmr.toLocaleString()}`;
    }

    const shortTierName = tier === 6 ? '万古' : tier === 7 ? '超凡' : tier === 8 ? '冠绝' : tierMeta.name;
    const shortName = tier === 8 ? '冠绝' : `${shortTierName} ${roman}`;
    const fullName = tier === 8 ? '冠绝一世' : `${tierMeta.name} ${roman}`;

    return {
      bin,
      tier,
      stars,
      tierName: tierMeta.name,
      tierEnName: tierMeta.enName,
      name: fullName,
      shortName,
      romanStars: roman,
      count: row.count,
      cumulative_sum: row.cumulative_sum,
      percentage,
      percentileStart,
      percentileEnd,
      badgeUrl: tierMeta.badgeUrl,
      starUrl: stars > 0 ? `https://www.opendota.com/assets/images/dota2/rank_icons/rank_star_${stars}.png` : null,
      color: tierMeta.color,
      estimatedMmr,
    };
  });
}

export const DOTA_RANK_DISTRIBUTION = buildRankDistributionData();

/**
 * 获取玩家对应段位分位信息
 */
export function getPlayerDistributionInfo(rankTier: number | null | undefined): RankDistributionBin | null {
  if (!rankTier || rankTier === 0) return null;
  
  // 冠绝一世标准化为 80
  const normalizedBin = rankTier >= 80 ? 80 : rankTier;
  return DOTA_RANK_DISTRIBUTION.find(item => item.bin === normalizedBin) || null;
}
