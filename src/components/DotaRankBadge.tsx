/**
 * @file DotaRankBadge.tsx
 * @description Dota 2 官方天梯段位徽章渲染组件
 * 支持先锋、卫士、中军、统帅、传奇、万古流芳、超凡入圣、冠绝一世以及未定级徽章与星级叠加层的多尺寸渲染
 */

import React from 'react';
import { getRankInfo, cn } from '../lib/dota-utils';
import { useAppSettings } from '../context/AppSettingsContext';

/**
 * 段位徽章组件属性接口
 */
export interface DotaRankBadgeProps {
  /** OpenDota / Stratz 返回的 rank_tier 数值 (如 61 代表万古流芳1, 80 代表冠绝一世) */
  rankTier?: number | null;
  /** 冠绝一世天梯排名数字 (如 23 代表冠绝 #23) */
  leaderboardRank?: number | null;
  /** 徽章尺寸尺寸阶梯 */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** 是否在徽章旁展示文字名称 */
  showText?: boolean;
  /** 文字格式 ('full': 万古流芳1 | 'short': 万古1 | 'en': Ancient 1 | 'tierOnly': 万古流芳) */
  textFormat?: 'full' | 'short' | 'en' | 'tierOnly';
  /** 仅展示图标（强制隐藏文字） */
  iconOnly?: boolean;
  /** 外层容器自定义 CSS 类名 */
  className?: string;
  /** 图标容器自定义 CSS 类名 */
  badgeClassName?: string;
  /** 文字容器自定义 CSS 类名 */
  textClassName?: string;
  /** 是否渲染星级叠加图层 */
  showStarsBadge?: boolean;
  /** 是否具备交互悬浮效果 */
  interactive?: boolean;
  /** 可选语言覆盖 */
  language?: 'zh' | 'en';
}

/**
 * 各尺寸图标像素与文字尺寸映射表
 */
const SIZE_MAP = {
  xs: { icon: 20, starOffset: 0, text: 'text-[11px]' },
  sm: { icon: 28, starOffset: 0, text: 'text-xs' },
  md: { icon: 38, starOffset: 0, text: 'text-sm' },
  lg: { icon: 52, starOffset: 0, text: 'text-base' },
  xl: { icon: 68, starOffset: 0, text: 'text-lg' },
};

/**
 * 段位徽章渲染组件
 */
export const DotaRankBadge: React.FC<DotaRankBadgeProps> = ({
  rankTier,
  leaderboardRank,
  size = 'sm',
  showText = false,
  textFormat = 'full',
  iconOnly = false,
  className,
  badgeClassName,
  textClassName,
  showStarsBadge = true,
  interactive = false,
  language: languageProp,
}) => {
  const { language: ctxLanguage } = useAppSettings();
  const effectiveLang = languageProp ?? ctxLanguage;

  const rankInfo = getRankInfo(rankTier, leaderboardRank);
  const sizeConfig = SIZE_MAP[size] || SIZE_MAP.sm;
  const iconPx = sizeConfig.icon;

  let displayText: string;
  if (textFormat === 'en' || effectiveLang === 'en') {
    displayText = textFormat === 'tierOnly' ? rankInfo.tierEnName : rankInfo.enName;
  } else if (textFormat === 'short') {
    displayText = rankInfo.shortName;
  } else if (textFormat === 'tierOnly') {
    displayText = rankInfo.tierName;
  } else {
    displayText = rankInfo.name;
  }

  const tooltipTitle = effectiveLang === 'en'
    ? `${rankInfo.enName} (${rankInfo.name})`
    : `${rankInfo.name} (${rankInfo.enName})`;

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 select-none",
        interactive && "cursor-pointer hover:opacity-90 transition-opacity",
        className
      )}
      title={tooltipTitle}
    >
      {/* Official Rank Badge Container */}
      <div 
        className={cn(
          "relative flex-shrink-0 flex items-center justify-center",
          badgeClassName
        )}
        style={{ width: iconPx, height: iconPx }}
      >
        {/* Base Rank Icon */}
        <img
          src={rankInfo.badgeUrl}
          alt={effectiveLang === 'en' ? rankInfo.enName : rankInfo.name}
          className="w-full h-full object-contain filter drop-shadow-xs"
          referrerPolicy="no-referrer"
          loading="lazy"
        />

        {/* Official Star Overlay */}
        {showStarsBadge && rankInfo.starUrl && (
          <img
            src={rankInfo.starUrl}
            alt={rankInfo.name}
            className="absolute inset-0 w-full h-full object-contain pointer-events-none"
            referrerPolicy="no-referrer"
            loading="lazy"
          />
        )}

        {/* Top Immortal Leaderboard Rank Badge */}
        {rankInfo.tier === 8 && rankInfo.leaderboardRank && (
          <span 
            className="absolute bottom-0 inset-x-0 text-center font-black text-amber-300 font-mono drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]"
            style={{ fontSize: Math.max(8, Math.round(iconPx * 0.22)) }}
          >
            {rankInfo.leaderboardRank}
          </span>
        )}
      </div>

      {/* Optional Rank Text */}
      {showText && !iconOnly && (
        <span 
          className={cn(
            "font-semibold whitespace-nowrap tracking-tight",
            sizeConfig.text,
            rankInfo.tier === 8 ? "text-amber-600 font-bold" :
            rankInfo.tier >= 6 ? "text-indigo-700 font-semibold" :
            rankInfo.tier >= 4 ? "text-sky-700" :
            rankInfo.tier >= 1 ? "text-slate-700" : "text-slate-400",
            textClassName
          )}
        >
          {displayText}
        </span>
      )}
    </div>
  );
};

export default DotaRankBadge;
