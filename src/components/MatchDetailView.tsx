/**
 * @file MatchDetailView.tsx
 * @description 单场比赛深度复盘数据看板组件
 * 仪表盘与系列赛通用的标准 10 人比赛战报视图：包含对阵比分横幅、天辉/夜魇全员数据表、伤害进度条、装备/A杖/魔晶与展开明细
 */

import React, { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { MatchDetail, PlayerDetail } from '../types';
import { 
  cn, 
  formatDuration, 
  getHeroImageUrl, 
  getItemImageUrl, 
  hasAghanimsScepter, 
  hasAghanimsShard,
  getHeroChineseName,
  getLocalizedHeroName,
  formatDotaPatch,
  detectTeamParties,
  getPlayerKey,
  PlayerPartyInfo
} from '../lib/dota-utils';
import { getLocalizedItemName } from '../lib/dota-items-i18n';
import { useAppSettings } from '../context/AppSettingsContext';
import { DEFAULT_FRIENDS } from '../data/friends';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Swords, 
  Shield, 
  TrendingUp, 
  History, 
  ChevronDown, 
  ChevronUp, 
  RefreshCw, 
  Sparkles,
  Layers,
  Info,
  AlertCircle,
  Users,
  Castle
} from 'lucide-react';
import MatchPlayerDetailCard from './MatchPlayerDetailCard';
import { DOTA_HEROES_DICT } from '../lib/dota-heroes-zh';
import { DOTA_ITEMS_MAP } from '../lib/dota-items';
import { getTeamLogoUrl, handleTeamLogoError, getTeamLogoBgClass } from '../lib/team-logos';

export interface MatchDetailViewProps {
  key?: React.Key;
  /** 比赛完整战报数据 */
  match: MatchDetail;
  /** 英雄常量 (可选，具备内置中文兜底) */
  heroes?: any;
  /** 物品常量字典 (可选) */
  itemsById?: any;
  /** 技能元数据字典 (可选) */
  abilitiesById?: Record<string | number, any>;
  /** 好友列表名单 (可选，默认使用核心名册) */
  friends?: Array<{ id: string | number; name: string }>;
  /** 是否展示录像深度解析提示/按钮 (针对 OpenDota 战友局) */
  showParseAction?: boolean;
  /** 录像解析触发回调 */
  onParseRequest?: () => void;
  /** 是否正在解析 */
  isParsing?: boolean;
  /** 解析状态提示文案 */
  parseStatus?: string | null;
  /** 顶部自定义标题 (如 第 1 局) */
  gameTitle?: string;
}

interface PlayerRowProps {
  player: PlayerDetail;
  pKey: string | number;
  partyInfo?: PlayerPartyInfo;
  isPartyHovered: boolean;
  isExpanded: boolean;
  onToggleExpand: (pKey: string | number) => void;
  onHoverParty: (partyKey: string | null) => void;
  heroes: Record<string | number, any>;
  itemsById: Record<string | number, any>;
  abilitiesById: Record<string | number, any>;
  match: MatchDetail;
  teamTotalDamage: number;
  teamTotalTowerDamage: number;
  teamTotalKills: number;
}

const PlayerRow = React.memo(function PlayerRow({
  player,
  pKey,
  partyInfo,
  isPartyHovered,
  isExpanded,
  onToggleExpand,
  onHoverParty,
  heroes,
  itemsById,
  abilitiesById,
  match,
  teamTotalDamage,
  teamTotalTowerDamage,
  teamTotalKills,
}: PlayerRowProps) {
  const navigate = useNavigate();
  const { language } = useAppSettings();

  const heroMeta = heroes[player.hero_id] || DOTA_HEROES_DICT[player.hero_id];
  const heroNameZh = getLocalizedHeroName(player.hero_id, heroMeta, language) || getHeroChineseName(player.hero_id) || `英雄 #${player.hero_id}`;
  
  const displayName = partyInfo?.isSquadParty 
    ? (partyInfo.members.find(m => m.playerKey === pKey)?.squadFriendName || player.name || player.personaname || 'Anonymous')
    : (player.name || player.personaname || 'Anonymous');

  const handleItemClick = (e: React.MouseEvent, itemOrKey: any) => {
    if (!itemOrKey) return;
    e.stopPropagation();
    const target = typeof itemOrKey === 'object'
      ? (itemOrKey.key || itemOrKey.name || itemOrKey.id)
      : itemOrKey;
    if (target) {
      navigate(`/item/${target}`);
    }
  };

  const resolveItem = (itemId: any) => {
    if (!itemId || itemId === 0 || itemId === '0') return null;
    const num = Number(itemId);
    if (isNaN(num) || num <= 0) return null;
    const item = itemsById[num] || itemsById[itemId];
    if (!item || item.id === 0 || item.name === 'ability_base' || item.code === 'ability_base') return null;
    return item;
  };

  const playerItems = [player.item_0, player.item_1, player.item_2, player.item_3, player.item_4, player.item_5].map(resolveItem);
  const backpackItems = [player.backpack_0, player.backpack_1, player.backpack_2].map(resolveItem);
  const neutralItem = resolveItem(player.item_neutral);

  // 德鲁伊熊灵 (Spirit Bear) 装备解析
  const spiritBearUnit = player.additional_units?.find(u => u.unitname === 'spirit_bear' || u.unitname?.includes('bear')) || 
    (player.hero_id === 80 && player.additional_units?.[0] ? player.additional_units[0] : null);
  const bearItems = spiritBearUnit 
    ? [spiritBearUnit.item_0, spiritBearUnit.item_1, spiritBearUnit.item_2, spiritBearUnit.item_3, spiritBearUnit.item_4, spiritBearUnit.item_5].map(resolveItem)
    : null;
  const bearBackpackItems = spiritBearUnit 
    ? [spiritBearUnit.backpack_0, spiritBearUnit.backpack_1, spiritBearUnit.backpack_2].map(resolveItem)
    : null;
  const bearNeutralItem = spiritBearUnit ? resolveItem(spiritBearUnit.item_neutral || (spiritBearUnit as any).item_neutral2) : null;

  const damagePercent = teamTotalDamage > 0 ? ((player.hero_damage || 0) / teamTotalDamage * 100).toFixed(1) : '0.0';
  const towerDamagePercent = teamTotalTowerDamage > 0 ? ((player.tower_damage || 0) / teamTotalTowerDamage * 100).toFixed(1) : '0.0';

  const scepterPurchased = hasAghanimsScepter(player);
  const shardPurchased = hasAghanimsShard(player);

  return (
    <React.Fragment>
      <tr 
        onClick={() => onToggleExpand(pKey)}
        onMouseEnter={() => {
          if (partyInfo) onHoverParty(partyInfo.partyKey);
        }}
        onMouseLeave={() => {
          if (partyInfo) onHoverParty(null);
        }}
        className={cn(
          "border-b border-slate-100 dark:border-white/8 transition-colors cursor-pointer select-none group relative",
          isExpanded
            ? "bg-slate-50/90 dark:bg-slate-800/80 shadow-2xs"
            : "hover:bg-slate-50/60 dark:hover:bg-slate-800/60",
          isPartyHovered && partyInfo && `${partyInfo.colorTheme.activeBg}`
        )}
      >
        {/* 英雄与选手 */}
        <td className={cn(
          "px-3 sm:px-4 py-2.5 sm:py-3 relative transition-all whitespace-nowrap min-w-[170px] sm:min-w-[210px]",
          partyInfo && `border-l-4 ${partyInfo.colorTheme.borderLeft}`
        )}>
          <div className="flex items-center gap-2 sm:gap-3">
            <button 
              type="button"
              className={cn(
                "p-1 rounded-md transition-colors text-slate-400 group-hover:text-slate-700 shrink-0",
                isExpanded && "bg-slate-200/80 text-slate-800"
              )}
              title={isExpanded ? "收起详情" : "展开深度数据"}
            >
              {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>

            <div className="w-10 sm:w-11 h-5.5 sm:h-6 bg-slate-100 rounded overflow-hidden border border-slate-200 flex-shrink-0 shadow-inner">
              <img 
                src={getHeroImageUrl(heroMeta?.img || heroMeta?.name || player.hero_id)} 
                alt={heroNameZh}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 min-w-0">
                <p className="font-bold text-slate-800 dark:text-white text-xs truncate max-w-[85px] sm:max-w-[140px]" title={player.name || player.personaname}>
                  {displayName}
                </p>

                {/* 开黑识别徽章 */}
                {partyInfo && (
                  <span 
                    onClick={(e) => e.stopPropagation()}
                    className={cn(
                      "inline-flex items-center gap-0.5 sm:gap-1 px-1 sm:px-1.5 py-0.5 rounded text-[10px] font-bold border shrink-0 shadow-2xs select-none whitespace-nowrap",
                      partyInfo.colorTheme.badgeBg,
                      partyInfo.colorTheme.badgeText,
                      partyInfo.colorTheme.badgeBorder
                    )}
                    title={partyInfo.tooltip}
                  >
                    <Users size={10} className="shrink-0" />
                    <span className="hidden sm:inline">{partyInfo.label}</span>
                    <span className="sm:hidden">{partyInfo.shortLabel}</span>
                  </span>
                )}

                {player.steam_persona && player.steam_persona !== (player.name || player.personaname) && (
                  <span 
                    className="text-[10px] text-slate-400 dark:text-slate-500 font-mono font-normal truncate max-w-[85px] hidden sm:inline"
                    title={`Steam 账号昵称: ${player.steam_persona}`}
                  >
                    ({player.steam_persona})
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-400 dark:text-slate-400 truncate">
                {heroNameZh}
              </p>
            </div>
          </div>
        </td>

        {/* 等级 - 严密防折行与自适应固定宽 */}
        <td className="px-2 sm:px-4 py-2.5 sm:py-3 text-center whitespace-nowrap w-[72px] min-w-[72px]">
          <span className="inline-flex items-center justify-center font-mono text-xs font-bold text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 whitespace-nowrap tabular-nums shadow-2xs">
            LV&nbsp;{player.level || '-'}
          </span>
        </td>

        {/* K / D / A */}
        <td className="px-3 sm:px-4 py-2.5 sm:py-3 whitespace-nowrap min-w-[85px] sm:min-w-[100px]">
          <div className="font-mono text-xs font-black tracking-tight whitespace-nowrap">
            <span className="text-slate-900 dark:text-white">{player.kills ?? 0}</span>
            <span className="text-slate-300 dark:text-slate-600 font-normal mx-1 sm:mx-1.5">/</span>
            <span className="text-rose-600 dark:text-rose-400 font-bold">{player.deaths ?? 0}</span>
            <span className="text-slate-300 dark:text-slate-600 font-normal mx-1 sm:mx-1.5">/</span>
            <span className="text-slate-500 dark:text-slate-400 font-semibold">{player.assists ?? 0}</span>
          </div>
        </td>

        {/* 伤害 / 塔伤 / 治疗 */}
        <td className="px-2.5 sm:px-4 py-2 sm:py-3 whitespace-nowrap min-w-[125px] sm:min-w-[145px]">
          <div className="space-y-1">
            {/* 1. 英雄伤害主行与全队伤害占比 */}
            <div className="flex items-center gap-1 sm:gap-1.5 font-mono text-xs">
              <Swords size={12} className="text-rose-500/90 dark:text-rose-400 shrink-0" />
              <span className="font-bold text-slate-800 dark:text-white" title={`英雄总伤害: ${player.hero_damage ? player.hero_damage.toLocaleString() : 0}`}>
                {player.hero_damage ? player.hero_damage.toLocaleString() : '-'}
              </span>
              <span className="text-[9px] sm:text-[10px] text-slate-400 dark:text-slate-400 font-bold bg-slate-100 dark:bg-slate-800 px-1 py-0.2 rounded border border-slate-200 dark:border-slate-700" title="全队伤害占比">
                {damagePercent}%
              </span>
            </div>

            {/* 伤害占比迷你进度条 */}
            <div className="w-20 sm:w-24 h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-rose-500/90 dark:bg-rose-500/80 rounded-full" 
                style={{ width: `${Math.min(100, Number(damagePercent))}%` }}
              />
            </div>

            {/* 2. 塔伤 (建筑伤害) 与 治疗量 (英雄治疗) */}
            <div className="flex items-center gap-1.5 sm:gap-2 font-mono text-[10px] leading-tight pt-0.5">
              {/* 塔伤 */}
              <div 
                className="flex items-center gap-0.5 text-slate-600 dark:text-slate-300 font-semibold"
                title={`建筑/防御塔伤害: ${player.tower_damage ? player.tower_damage.toLocaleString() : 0}${Number(towerDamagePercent) > 0 ? ` (全队塔伤占比 ${towerDamagePercent}%)` : ''}`}
              >
                <Castle size={11} className="text-amber-500 dark:text-amber-400 shrink-0" />
                <span className="text-slate-700 dark:text-slate-200 font-medium">
                  {player.tower_damage !== undefined && player.tower_damage !== null 
                    ? player.tower_damage.toLocaleString() 
                    : '0'}
                </span>
                {Number(towerDamagePercent) > 0 && (
                  <span className="text-[9px] text-amber-600 dark:text-amber-400 font-normal hidden sm:inline">
                    ({Math.round(Number(towerDamagePercent))}%)
                  </span>
                )}
              </div>

              {/* 治疗量 (若大于0展示) */}
              {player.hero_healing && player.hero_healing > 0 ? (
                <div 
                  className="flex items-center gap-0.5 text-emerald-600 dark:text-emerald-400 font-bold"
                  title={`英雄治疗量: ${player.hero_healing.toLocaleString()}`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                  <span>{player.hero_healing.toLocaleString()}</span>
                </div>
              ) : null}
            </div>
          </div>
        </td>

        {/* 经济 (GPM / XPM) */}
        <td className="px-3 sm:px-4 py-2.5 sm:py-3 font-mono text-xs whitespace-nowrap min-w-[95px] sm:min-w-[110px]">
          <div className="space-y-0.5">
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400/90 shrink-0" />
              <span className="text-[10px] text-slate-400 dark:text-slate-400 font-bold uppercase">GPM</span>
              <span className="font-bold text-slate-800 dark:text-white">{player.gold_per_min || '-'}</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400/90 shrink-0" />
              <span className="text-[10px] text-slate-400 dark:text-slate-400 font-bold uppercase">XPM</span>
              <span className="font-bold text-slate-700 dark:text-slate-200">{player.xp_per_min || '-'}</span>
            </div>
          </div>
        </td>

        {/* 装备 & A杖/魔晶 (支持德鲁伊小熊灵熊双物品栏) */}
        <td className="px-3 sm:px-4 py-2.5 sm:py-3 whitespace-nowrap min-w-[215px] sm:min-w-[245px]">
          <div className="flex flex-col gap-2">
            {/* 1. 英雄本体物品栏 */}
            <div className="flex items-center gap-2.5">
              {/* 物品栏与背包 */}
              <div className="flex flex-col gap-1">
                <div className="flex gap-0.5">
                  {playerItems.map((item, idx) => {
                    const imgUrl = item ? getItemImageUrl(item.img || item.id) : '';
                    const itemLabel = item ? getLocalizedItemName(item, language) : undefined;
                    return item && imgUrl ? (
                      <button
                        key={idx}
                        type="button"
                        onClick={(e) => handleItemClick(e, item)}
                        className="w-7 h-5 bg-slate-100 dark:bg-slate-800/80 rounded border border-slate-200 dark:border-slate-700/80 relative overflow-hidden flex items-center justify-center shrink-0 shadow-2xs cursor-pointer hover:ring-2 hover:ring-amber-400/90 hover:scale-105 hover:z-10 transition-all"
                        title={itemLabel}
                      >
                        <img
                          src={imgUrl}
                          alt={itemLabel || ''}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                          }}
                        />
                      </button>
                    ) : (
                      <div
                        key={idx}
                        className="w-7 h-5 bg-slate-100 dark:bg-slate-800/80 rounded border border-slate-200 dark:border-slate-700/80 relative overflow-hidden flex items-center justify-center shrink-0 shadow-2xs"
                      />
                    );
                  })}
                </div>
                <div className="flex gap-0.5 opacity-65 hover:opacity-100 transition-opacity">
                  {backpackItems.map((item, idx) => {
                    const imgUrl = item ? getItemImageUrl(item.img || item.id) : '';
                    const itemLabel = item ? getLocalizedItemName(item, language) : undefined;
                    return item && imgUrl ? (
                      <button
                        key={idx}
                        type="button"
                        onClick={(e) => handleItemClick(e, item)}
                        className="w-6 h-4 bg-slate-100 dark:bg-slate-800/80 rounded border border-slate-200 dark:border-slate-700/80 relative overflow-hidden flex items-center justify-center shrink-0 cursor-pointer hover:ring-2 hover:ring-amber-400/90 hover:scale-105 hover:z-10 transition-all"
                        title={itemLabel ? `${language === 'zh' ? '背包' : 'Backpack'}: ${itemLabel}` : undefined}
                      >
                        <img
                          src={imgUrl}
                          alt={itemLabel || ''}
                          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                          }}
                        />
                      </button>
                    ) : (
                      <div
                        key={idx}
                        className="w-6 h-4 bg-slate-100 dark:bg-slate-800/80 rounded border border-slate-200 dark:border-slate-700/80 relative overflow-hidden flex items-center justify-center shrink-0"
                      />
                    );
                  })}
                </div>
              </div>

              {/* 中立物品 */}
              {(() => {
                const neutralImgUrl = neutralItem ? getItemImageUrl(neutralItem.img || neutralItem.id) : '';
                const neutralLabel = neutralItem ? getLocalizedItemName(neutralItem, language) : '';
                return neutralItem && neutralImgUrl ? (
                  <button
                    type="button"
                    onClick={(e) => handleItemClick(e, neutralItem)}
                    className="w-6 h-6 rounded-full border border-slate-300 dark:border-slate-600 overflow-hidden bg-slate-100 dark:bg-slate-800 flex-shrink-0 shadow-2xs cursor-pointer hover:ring-2 hover:ring-amber-400/90 hover:scale-105 transition-all"
                    title={`${language === 'zh' ? '中立装备' : 'Neutral'}: ${neutralLabel}`}
                  >
                    <img
                      src={neutralImgUrl}
                      alt={neutralLabel}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  </button>
                ) : (
                  <div
                    className="w-6 h-6 rounded-full border border-slate-200 dark:border-slate-700 border-dashed bg-slate-50 dark:bg-slate-800/50 flex-shrink-0"
                    title={language === 'zh' ? '未装备中立物品' : 'No Neutral Item'}
                  />
                );
              })()}

              {/* A杖 & 魔晶 */}
              <div className="flex flex-col gap-1 pl-1 border-l border-slate-200 dark:border-slate-700">
                <button
                  type="button"
                  onClick={(e) => handleItemClick(e, 'ultimate_scepter')}
                  className={cn(
                    "w-5 h-5 rounded overflow-hidden border flex items-center justify-center transition-all cursor-pointer relative hover:scale-110 hover:ring-2 hover:ring-sky-400/80",
                    scepterPurchased
                      ? "border-sky-400 bg-sky-50 dark:bg-sky-950/40 dark:border-sky-500/60 shadow-xs ring-1 ring-sky-300 dark:ring-sky-500/40"
                      : "border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/40 opacity-30 grayscale hover:opacity-75 hover:grayscale-0 border-dashed"
                  )}
                  title={
                    language === 'zh'
                      ? (scepterPurchased ? '阿哈利姆神杖 (A杖) - 已拥有/已激活' : '阿哈利姆神杖 (A杖) - 未购买 (点击查看详情)')
                      : (scepterPurchased ? "Aghanim's Scepter - Active" : "Aghanim's Scepter - Not Purchased")
                  }
                >
                  <img
                    src="https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/ultimate_scepter.png"
                    alt="Aghanim's Scepter"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </button>
                <button
                  type="button"
                  onClick={(e) => handleItemClick(e, 'aghanims_shard')}
                  className={cn(
                    "w-5 h-5 rounded overflow-hidden border flex items-center justify-center transition-all cursor-pointer relative hover:scale-110 hover:ring-2 hover:ring-purple-400/80",
                    shardPurchased
                      ? "border-purple-400 bg-purple-50 dark:bg-purple-950/40 dark:border-purple-500/60 shadow-xs ring-1 ring-purple-300 dark:ring-purple-500/40"
                      : "border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/40 opacity-30 grayscale hover:opacity-75 hover:grayscale-0 border-dashed"
                  )}
                  title={
                    language === 'zh'
                      ? (shardPurchased ? '阿哈利姆魔晶 - 已激活/已购买' : '阿哈利姆魔晶 - 未购买 (点击查看详情)')
                      : (shardPurchased ? "Aghanim's Shard - Active" : "Aghanim's Shard - Not Purchased")
                  }
                >
                  <img
                    src="https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/aghanims_shard.png"
                    alt="Aghanim's Shard"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </button>
              </div>
            </div>

            {/* 2. 德鲁伊专属：小熊 (Spirit Bear) 装备栏 */}
            {bearItems && (
              <div className="pt-1.5 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center gap-2">
                <div className="flex items-center gap-1 shrink-0 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200/80 dark:border-amber-700/60 rounded px-1.5 py-0.5" title="德鲁伊召唤物：灵熊 (Spirit Bear) 装备栏">
                  <span className="text-[10px] font-black tracking-tight flex items-center gap-0.5">
                    🐻 <span className="font-sans">{language === 'zh' ? '小熊' : 'Bear'}</span>
                  </span>
                </div>

                <div className="flex flex-col gap-0.5">
                  <div className="flex gap-0.5">
                    {bearItems.map((item, idx) => {
                      const imgUrl = item ? getItemImageUrl(item.img || item.id) : '';
                      const itemLabel = item ? getLocalizedItemName(item, language) : '';
                      return item && imgUrl ? (
                        <button
                          key={idx}
                          type="button"
                          onClick={(e) => handleItemClick(e, item)}
                          className="w-6 h-4.5 bg-slate-100 dark:bg-slate-800/80 rounded border border-amber-200/80 dark:border-amber-700/60 relative overflow-hidden flex items-center justify-center shrink-0 shadow-2xs cursor-pointer hover:ring-2 hover:ring-amber-400/90 hover:scale-105 hover:z-10 transition-all"
                          title={`${language === 'zh' ? '小熊装备' : 'Bear Item'}: ${itemLabel}`}
                        >
                          <img
                            src={imgUrl}
                            alt={itemLabel}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = 'none';
                            }}
                          />
                        </button>
                      ) : (
                        <div
                          key={idx}
                          className="w-6 h-4.5 bg-slate-100 dark:bg-slate-800/80 rounded border border-amber-200/80 dark:border-amber-700/60 relative overflow-hidden flex items-center justify-center shrink-0 shadow-2xs"
                          title={language === 'zh' ? '小熊空装备栏' : 'Empty Bear Slot'}
                        />
                      );
                    })}
                  </div>
                  {bearBackpackItems && bearBackpackItems.some(Boolean) && (
                    <div className="flex gap-0.5 opacity-65 hover:opacity-100 transition-opacity">
                      {bearBackpackItems.map((item, idx) => {
                        const imgUrl = item ? getItemImageUrl(item.img || item.id) : '';
                        const itemLabel = item ? getLocalizedItemName(item, language) : '';
                        return item && imgUrl ? (
                          <button
                            key={idx}
                            type="button"
                            onClick={(e) => handleItemClick(e, item)}
                            className="w-5 h-3.5 bg-slate-100 dark:bg-slate-800/80 rounded border border-slate-200 dark:border-slate-700/80 relative overflow-hidden flex items-center justify-center shrink-0 cursor-pointer hover:ring-2 hover:ring-amber-400/90 hover:scale-105 hover:z-10 transition-all"
                            title={`${language === 'zh' ? '小熊背包' : 'Bear Backpack'}: ${itemLabel}`}
                          >
                            <img
                              src={imgUrl}
                              alt={itemLabel}
                              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all"
                              referrerPolicy="no-referrer"
                              onError={(e) => {
                                (e.target as HTMLImageElement).style.display = 'none';
                              }}
                            />
                          </button>
                        ) : (
                          <div
                            key={idx}
                            className="w-5 h-3.5 bg-slate-100 dark:bg-slate-800/80 rounded border border-slate-200 dark:border-slate-700/80 relative overflow-hidden flex items-center justify-center shrink-0"
                          />
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* 小熊中立装备 */}
                {(() => {
                  const neutralImgUrl = bearNeutralItem ? getItemImageUrl(bearNeutralItem.img || bearNeutralItem.id) : '';
                  const neutralLabel = bearNeutralItem ? getLocalizedItemName(bearNeutralItem, language) : '';
                  return bearNeutralItem && neutralImgUrl ? (
                    <button
                      type="button"
                      onClick={(e) => handleItemClick(e, bearNeutralItem)}
                      className="w-5 h-5 rounded-full border border-amber-300 dark:border-amber-600 overflow-hidden bg-slate-100 dark:bg-slate-800 flex-shrink-0 shadow-2xs cursor-pointer hover:ring-2 hover:ring-amber-400/90 hover:scale-110 transition-all"
                      title={`${language === 'zh' ? '小熊中立装备' : 'Bear Neutral'}: ${neutralLabel}`}
                    >
                      <img
                        src={neutralImgUrl}
                        alt={neutralLabel}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    </button>
                  ) : null;
                })()}
              </div>
            )}
          </div>
        </td>
      </tr>

      {/* 展开的深度战绩卡片 */}
      {isExpanded && (
        <tr 
          className="bg-slate-50/50"
          onMouseEnter={() => {
            if (partyInfo) onHoverParty(partyInfo.partyKey);
          }}
          onMouseLeave={() => {
            if (partyInfo) onHoverParty(null);
          }}
        >
          <td colSpan={6} className="p-0 border-b border-slate-200 dark:border-slate-800">
            <div className="sticky left-0 w-[calc(100vw-2.25rem)] sm:w-[calc(100vw-4rem)] lg:w-full max-w-full box-border overflow-hidden">
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
              >
                <MatchPlayerDetailCard 
                  player={player}
                  partyInfo={partyInfo}
                  match={match}
                  allPlayers={match.players}
                  heroes={heroes}
                  itemsById={itemsById}
                  abilitiesById={abilitiesById}
                  teamTotalDamage={teamTotalDamage}
                  teamTotalKills={teamTotalKills}
                />
              </motion.div>
            </div>
          </td>
        </tr>
      )}
    </React.Fragment>
  );
});

export default function MatchDetailView({
  match,
  heroes = {},
  itemsById: propItemsById,
  abilitiesById = {},
  friends = DEFAULT_FRIENDS,
  showParseAction = false,
  onParseRequest,
  isParsing = false,
  parseStatus = null,
  gameTitle,
}: MatchDetailViewProps) {
  // 展开的选手 Key 集合
  const [expandedPlayers, setExpandedPlayers] = useState<Set<string | number>>(new Set());
  // 鼠标悬停高亮的开黑组 Key
  const [hoveredPartyKey, setHoveredPartyKey] = useState<string | null>(null);

  const handleToggleExpand = useCallback((playerKey: string | number) => {
    setExpandedPlayers(prev => {
      const next = new Set(prev);
      if (next.has(playerKey)) {
        next.delete(playerKey);
      } else {
        next.add(playerKey);
      }
      return next;
    });
  }, []);

  const handleHoverParty = useCallback((partyKey: string | null) => {
    setHoveredPartyKey(partyKey);
  }, []);

  const expandAll = () => {
    const allKeys = match.players.map((p, idx) => getPlayerKey(p, idx));
    if (expandedPlayers.size === allKeys.length) {
      setExpandedPlayers(new Set());
    } else {
      setExpandedPlayers(new Set(allKeys));
    }
  };

  // 物品字典 (优先外部，兜底内置)
  const itemsById = useMemo(() => {
    if (propItemsById && Object.keys(propItemsById).length > 0) {
      return propItemsById;
    }
    const map: Record<string | number, any> = {};
    Object.entries(DOTA_ITEMS_MAP).forEach(([id, meta]) => {
      map[id] = {
        id: Number(id),
        key: meta.code,
        name: meta.code,
        enName: meta.name,
        zhName: meta.zhName || meta.name,
        dname: meta.zhName || meta.name,
        img: meta.code,
      };
    });
    return map;
  }, [propItemsById]);

  // 拆分天辉与夜魇选手
  const { radiantPlayers, direPlayers } = useMemo(() => {
    return {
      radiantPlayers: match.players.filter(p => p.isRadiant),
      direPlayers: match.players.filter(p => !p.isRadiant)
    };
  }, [match]);

  // 计算双方阵营开黑组队识别
  const radiantPartyAnalysis = useMemo(() => {
    return detectTeamParties(radiantPlayers, true, friends);
  }, [radiantPlayers, friends]);

  const direPartyAnalysis = useMemo(() => {
    return detectTeamParties(direPlayers, false, friends);
  }, [direPlayers, friends]);

  const radiantTotalDamage = useMemo(() => radiantPlayers.reduce((sum, p) => sum + (p.hero_damage || 0), 0), [radiantPlayers]);
  const direTotalDamage = useMemo(() => direPlayers.reduce((sum, p) => sum + (p.hero_damage || 0), 0), [direPlayers]);
  const radiantTotalTowerDamage = useMemo(() => radiantPlayers.reduce((sum, p) => sum + (p.tower_damage || 0), 0), [radiantPlayers]);
  const direTotalTowerDamage = useMemo(() => direPlayers.reduce((sum, p) => sum + (p.tower_damage || 0), 0), [direPlayers]);
  const radiantTotalKills = useMemo(() => radiantPlayers.reduce((sum, p) => sum + (p.kills || 0), 0), [radiantPlayers]);
  const direTotalKills = useMemo(() => direPlayers.reduce((sum, p) => sum + (p.kills || 0), 0), [direPlayers]);

  return (
    <div className="space-y-6">
      {/* 顶部工具栏 (展开/折叠、录像解析状态) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {gameTitle && (
            <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-xs font-bold font-mono shadow-2xs">
              {gameTitle}
            </span>
          )}
          <span className="text-xs font-bold text-slate-500">
            单场战报复盘 · {match.players.length} 名选手全景数据
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          {showParseAction && onParseRequest && (
            <button
              onClick={onParseRequest}
              disabled={isParsing}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border shadow-2xs cursor-pointer",
                isParsing 
                  ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed" 
                  : "bg-white text-slate-700 hover:bg-slate-50 border-slate-200 hover:border-slate-300"
              )}
              title="向 OpenDota 请求录像深度解析"
            >
              <RefreshCw size={13} className={cn("text-slate-500", isParsing && "animate-spin text-amber-500")} />
              <span>{isParsing ? '解析中...' : '刷新 / 解析录像'}</span>
            </button>
          )}

          <button
            onClick={expandAll}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 transition-all shadow-xs cursor-pointer"
          >
            <Layers size={13} />
            <span>{expandedPlayers.size === match.players.length ? '收起全部卡片' : '展开全部选手详情'}</span>
          </button>
        </div>
      </div>

      {parseStatus && (
        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium flex items-center gap-2 shadow-2xs">
          <Info size={15} className="text-amber-600 flex-shrink-0" />
          <span>{parseStatus}</span>
        </div>
      )}

      {/* 比赛结果大横幅 (Match Result Banner) */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="bg-slate-50 dark:bg-slate-900/60 p-3.5 sm:p-6 md:p-8 border-b border-slate-100 dark:border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6">
            <div className="text-center md:text-left">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2 font-mono">
                MATCH ID: {match.match_id}
              </span>
              <div className="flex items-center justify-center md:justify-start gap-4 sm:gap-6">
                <div className="flex items-center gap-3">
                  {match.radiant_team && (
                    <img
                      src={getTeamLogoUrl(match.radiant_team.tag || match.radiant_team.name)}
                      alt={match.radiant_team.name}
                      className={cn(
                        "w-10 h-10 sm:w-12 sm:h-12 rounded-xl p-1 border object-contain shrink-0 shadow-2xs",
                        getTeamLogoBgClass(match.radiant_team.tag || match.radiant_team.name)
                      )}
                      referrerPolicy="no-referrer"
                      onError={handleTeamLogoError}
                    />
                  )}
                  <div className="text-center md:text-left">
                    <p className={cn("text-3xl sm:text-5xl font-light tracking-tighter font-mono", match.radiant_win ? "text-emerald-600 dark:text-emerald-400 font-bold" : "text-slate-400")}>
                      {radiantTotalKills}
                    </p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase mt-1 max-w-[110px] sm:max-w-none truncate">
                      {match.radiant_team?.name || '天辉 (Radiant)'}
                    </p>
                  </div>
                </div>

                <div className="text-lg sm:text-2xl font-light text-slate-300 dark:text-slate-600">VS</div>

                <div className="flex items-center gap-3">
                  <div className="text-center md:text-right">
                    <p className={cn("text-3xl sm:text-5xl font-light tracking-tighter font-mono", !match.radiant_win ? "text-rose-600 dark:text-rose-400 font-bold" : "text-slate-400")}>
                      {direTotalKills}
                    </p>
                    <p className="text-[10px] text-slate-500 font-bold uppercase mt-1 max-w-[110px] sm:max-w-none truncate">
                      {match.dire_team?.name || '夜魇 (Dire)'}
                    </p>
                  </div>
                  {match.dire_team && (
                    <img
                      src={getTeamLogoUrl(match.dire_team.tag || match.dire_team.name)}
                      alt={match.dire_team.name}
                      className={cn(
                        "w-10 h-10 sm:w-12 sm:h-12 rounded-xl p-1 border object-contain shrink-0 shadow-2xs",
                        getTeamLogoBgClass(match.dire_team.tag || match.dire_team.name)
                      )}
                      referrerPolicy="no-referrer"
                      onError={handleTeamLogoError}
                    />
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center md:items-end gap-2 text-center md:text-right">
              <div className={cn(
                "text-sm sm:text-xl md:text-2xl font-black uppercase tracking-tight px-3.5 sm:px-6 py-2 rounded-xl border-b-2 shadow-2xs",
                match.radiant_win ? "bg-emerald-50 text-emerald-600 border-emerald-200" : "bg-rose-50 text-rose-600 border-rose-200"
              )}>
                {match.radiant_win 
                  ? `${match.radiant_team?.tag || '天辉'} 获胜 (Radiant Victory)` 
                  : `${match.dire_team?.tag || '夜魇'} 获胜 (Dire Victory)`}
              </div>
              <div className="flex gap-4 text-[11px] text-slate-400 font-bold tracking-wider">
                <span className="flex items-center gap-1.5"><History size={13} /> {formatDuration(match.duration)}</span>
                <span className="flex items-center gap-1.5"><TrendingUp size={13} /> 版本 {formatDotaPatch(match.patch)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 选手战绩明细数据表 */}
        <div className="p-3 sm:p-6 md:p-8 space-y-8 sm:space-y-10">
          {match.is_replay_corrupted && (
            <div className="bg-amber-50/90 border border-amber-200/80 rounded-xl p-3.5 sm:p-4 text-xs text-amber-900 flex items-start gap-3 shadow-2xs">
              <AlertCircle size={17} className="text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold text-amber-950 text-sm">V社官方比赛录像损坏说明</p>
                <p className="text-amber-800/90 text-xs leading-relaxed">
                  本场比赛（Match ID: {match.match_id}）由于 Valve 官方比赛录像文件损坏，无法提取深层录像日志（包括技能升级时序、每分钟金钱经验波动图与伤害详情）。系统严格遵照真实社区记录展示比分及选手 K/D/A、等级、GPM/XPM 等核心战绩，缺失数据按真实情况空白/横杠显示，绝不自行编造。
                </p>
              </div>
            </div>
          )}

          {/* 天辉方 */}
          <div>
            <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4 flex-wrap sm:flex-nowrap">
              <h3 className="text-xs font-black text-slate-700 dark:text-slate-200 uppercase tracking-wider sm:tracking-widest flex items-center gap-1.5 sm:gap-2 truncate">
                {match.radiant_team && (
                  <img
                    src={getTeamLogoUrl(match.radiant_team.tag || match.radiant_team.name)}
                    alt=""
                    className={cn(
                      "w-5 h-5 rounded-md p-0.5 border object-contain shrink-0",
                      getTeamLogoBgClass(match.radiant_team.tag || match.radiant_team.name)
                    )}
                    referrerPolicy="no-referrer"
                    onError={handleTeamLogoError}
                  />
                )}
                <span className="truncate">天辉战队 · {match.radiant_team?.name || 'Team Radiant'}</span>
                {match.radiant_win && <Shield size={14} className="text-amber-500 shrink-0" />}
                {radiantPartyAnalysis.composition.hasParty && (
                  <span 
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-700/60 shadow-2xs shrink-0"
                    title={`天辉组队分布: ${radiantPartyAnalysis.composition.summaryText}`}
                  >
                    <Users size={10} className="text-indigo-600 dark:text-indigo-400 shrink-0" />
                    <span className="truncate max-w-[140px] sm:max-w-xs">{radiantPartyAnalysis.composition.summaryText}</span>
                  </span>
                )}
              </h3>
              <div className="flex-1 h-px bg-slate-100 dark:bg-slate-800 hidden sm:block" />
              <div className="flex items-center gap-2 sm:gap-3 shrink-0 ml-auto sm:ml-0 flex-wrap justify-end">
                <span className="text-[10px] text-slate-400 font-medium sm:hidden">
                  (左右滑动查看)
                </span>
                <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] font-mono font-bold text-slate-500 dark:text-slate-400">
                  <span title="团队英雄总伤害">总伤 <strong className="text-slate-800 dark:text-white font-bold">{radiantTotalDamage > 0 ? radiantTotalDamage.toLocaleString() : '-'}</strong></span>
                  <span className="text-slate-200 dark:text-slate-700">/</span>
                  <span className="text-amber-700 dark:text-amber-400" title="团队建筑防御塔总伤害">塔伤 <strong className="font-bold">{radiantTotalTowerDamage > 0 ? radiantTotalTowerDamage.toLocaleString() : '-'}</strong></span>
                </div>
              </div>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 scrollbar-thin">
              <table className="w-full text-left min-w-[750px] sm:min-w-[780px] lg:min-w-full">
                <thead>
                  <tr className="text-[9px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/80 dark:bg-slate-850 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800">
                    <th className="px-3 sm:px-4 py-2.5 sm:py-3 whitespace-nowrap min-w-[170px] sm:min-w-[210px]">英雄 / 选手</th>
                    <th className="px-2 sm:px-4 py-2.5 sm:py-3 text-center whitespace-nowrap w-[72px] min-w-[72px]">等级</th>
                    <th className="px-3 sm:px-4 py-2.5 sm:py-3 whitespace-nowrap min-w-[85px] sm:min-w-[100px]">K / D / A</th>
                    <th className="px-2.5 sm:px-4 py-2.5 sm:py-3 whitespace-nowrap min-w-[125px] sm:min-w-[145px]">伤害 / 塔伤 / 治疗</th>
                    <th className="px-3 sm:px-4 py-2.5 sm:py-3 whitespace-nowrap min-w-[95px] sm:min-w-[110px]">经济 (G/XPM)</th>
                    <th className="px-3 sm:px-4 py-2.5 sm:py-3 whitespace-nowrap min-w-[215px] sm:min-w-[230px]">装备 & A杖/魔晶</th>
                  </tr>
                </thead>
                <tbody>
                  {radiantPlayers.map((p, idx) => {
                    const pKey = getPlayerKey(p, idx);
                    const partyInfo = radiantPartyAnalysis.playerPartyMap.get(pKey);
                    const isPartyHovered = Boolean(partyInfo && hoveredPartyKey === partyInfo.partyKey);
                    return (
                      <PlayerRow 
                        key={pKey} 
                        pKey={pKey} 
                        player={p} 
                        partyInfo={partyInfo}
                        isPartyHovered={isPartyHovered}
                        isExpanded={expandedPlayers.has(pKey)}
                        onToggleExpand={handleToggleExpand}
                        onHoverParty={handleHoverParty}
                        heroes={heroes}
                        itemsById={itemsById}
                        abilitiesById={abilitiesById}
                        match={match}
                        teamTotalDamage={radiantTotalDamage}
                        teamTotalTowerDamage={radiantTotalTowerDamage}
                        teamTotalKills={radiantTotalKills}
                      />
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* 夜魇方 */}
          <div>
            <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4 flex-wrap sm:flex-nowrap">
              <h3 className="text-xs font-black text-slate-700 dark:text-slate-200 uppercase tracking-wider sm:tracking-widest flex items-center gap-1.5 sm:gap-2 truncate">
                {match.dire_team && (
                  <img
                    src={getTeamLogoUrl(match.dire_team.tag || match.dire_team.name)}
                    alt=""
                    className={cn(
                      "w-5 h-5 rounded-md p-0.5 border object-contain shrink-0",
                      getTeamLogoBgClass(match.dire_team.tag || match.dire_team.name)
                    )}
                    referrerPolicy="no-referrer"
                    onError={handleTeamLogoError}
                  />
                )}
                <span className="truncate">夜魇战队 · {match.dire_team?.name || 'Team Dire'}</span>
                {!match.radiant_win && <Shield size={14} className="text-amber-500 shrink-0" />}
                {direPartyAnalysis.composition.hasParty && (
                  <span 
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-700/60 shadow-2xs shrink-0"
                    title={`夜魇组队分布: ${direPartyAnalysis.composition.summaryText}`}
                  >
                    <Users size={10} className="text-indigo-600 dark:text-indigo-400 shrink-0" />
                    <span className="truncate max-w-[140px] sm:max-w-xs">{direPartyAnalysis.composition.summaryText}</span>
                  </span>
                )}
              </h3>
              <div className="flex-1 h-px bg-slate-100 dark:bg-slate-800 hidden sm:block" />
              <div className="flex items-center gap-2 sm:gap-3 shrink-0 ml-auto sm:ml-0 flex-wrap justify-end">
                <span className="text-[10px] text-slate-400 font-medium sm:hidden">
                  (左右滑动查看)
                </span>
                <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] font-mono font-bold text-slate-500 dark:text-slate-400">
                  <span title="团队英雄总伤害">总伤 <strong className="text-slate-800 dark:text-white font-bold">{direTotalDamage > 0 ? direTotalDamage.toLocaleString() : '-'}</strong></span>
                  <span className="text-slate-200 dark:text-slate-700">/</span>
                  <span className="text-amber-700 dark:text-amber-400" title="团队建筑防御塔总伤害">塔伤 <strong className="font-bold">{direTotalTowerDamage > 0 ? direTotalTowerDamage.toLocaleString() : '-'}</strong></span>
                </div>
              </div>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 scrollbar-thin">
              <table className="w-full text-left min-w-[750px] sm:min-w-[780px] lg:min-w-full">
                <thead>
                  <tr className="text-[9px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/80 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800">
                    <th className="px-3 sm:px-4 py-2.5 sm:py-3 whitespace-nowrap min-w-[170px] sm:min-w-[210px]">英雄 / 选手</th>
                    <th className="px-2 sm:px-4 py-2.5 sm:py-3 text-center whitespace-nowrap w-[72px] min-w-[72px]">等级</th>
                    <th className="px-3 sm:px-4 py-2.5 sm:py-3 whitespace-nowrap min-w-[85px] sm:min-w-[100px]">K / D / A</th>
                    <th className="px-2.5 sm:px-4 py-2.5 sm:py-3 whitespace-nowrap min-w-[125px] sm:min-w-[145px]">伤害 / 塔伤 / 治疗</th>
                    <th className="px-3 sm:px-4 py-2.5 sm:py-3 whitespace-nowrap min-w-[95px] sm:min-w-[110px]">经济 (G/XPM)</th>
                    <th className="px-3 sm:px-4 py-2.5 sm:py-3 whitespace-nowrap min-w-[215px] sm:min-w-[230px]">装备 & A杖/魔晶</th>
                  </tr>
                </thead>
                <tbody>
                  {direPlayers.map((p, idx) => {
                    const pKey = getPlayerKey(p, idx + 10);
                    const partyInfo = direPartyAnalysis.playerPartyMap.get(pKey);
                    const isPartyHovered = Boolean(partyInfo && hoveredPartyKey === partyInfo.partyKey);
                    return (
                      <PlayerRow 
                        key={pKey} 
                        pKey={pKey} 
                        player={p} 
                        partyInfo={partyInfo}
                        isPartyHovered={isPartyHovered}
                        isExpanded={expandedPlayers.has(pKey)}
                        onToggleExpand={handleToggleExpand}
                        onHoverParty={handleHoverParty}
                        heroes={heroes}
                        itemsById={itemsById}
                        abilitiesById={abilitiesById}
                        match={match}
                        teamTotalDamage={direTotalDamage}
                        teamTotalTowerDamage={direTotalTowerDamage}
                        teamTotalKills={direTotalKills}
                      />
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
