import React from 'react';
import { getRankInfo, cn } from '../lib/dota-utils';

export interface DotaRankBadgeProps {
  rankTier?: number | null;
  leaderboardRank?: number | null;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  textFormat?: 'full' | 'short' | 'en' | 'tierOnly';
  iconOnly?: boolean;
  className?: string;
  badgeClassName?: string;
  textClassName?: string;
  showStarsBadge?: boolean;
  interactive?: boolean;
}

const SIZE_MAP = {
  xs: { icon: 20, starOffset: 0, text: 'text-[11px]' },
  sm: { icon: 28, starOffset: 0, text: 'text-xs' },
  md: { icon: 38, starOffset: 0, text: 'text-sm' },
  lg: { icon: 52, starOffset: 0, text: 'text-base' },
  xl: { icon: 68, starOffset: 0, text: 'text-lg' },
};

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
}) => {
  const rankInfo = getRankInfo(rankTier, leaderboardRank);
  const sizeConfig = SIZE_MAP[size] || SIZE_MAP.sm;
  const iconPx = sizeConfig.icon;

  let displayText = rankInfo.name;
  if (textFormat === 'short') displayText = rankInfo.shortName;
  if (textFormat === 'en') displayText = rankInfo.enName;
  if (textFormat === 'tierOnly') displayText = rankInfo.tierName;

  const tooltipTitle = `${rankInfo.name} (${rankInfo.enName})`;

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
          alt={rankInfo.name}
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
