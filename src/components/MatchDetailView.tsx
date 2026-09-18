/**
 * @file MatchDetailView.tsx
 * @description 单场比赛深度复盘数据看板组件
 * 仪表盘与系列赛通用的标准 10 人比赛战报视图：包含对阵比分横幅、天辉/夜魇全员数据表、伤害进度条、装备/A杖/魔晶与展开明细
 */

import React, { useState, useMemo } from 'react';
import { MatchDetail, PlayerDetail } from '../types';
import { 
  cn, 
  formatDuration, 
  getHeroImageUrl, 
  getItemImageUrl, 
  hasAghanimsScepter, 
  hasAghanimsShard,
  getHeroChineseName,
  formatDotaPatch
} from '../lib/dota-utils';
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
  AlertCircle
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

export default function MatchDetailView({
  match,
  heroes = {},
  itemsById: propItemsById,
  abilitiesById = {},
  showParseAction = false,
  onParseRequest,
  isParsing = false,
  parseStatus = null,
  gameTitle,
}: MatchDetailViewProps) {
  // 展开的选手 Key 集合
  const [expandedPlayers, setExpandedPlayers] = useState<Set<number>>(new Set());

  const togglePlayerExpand = (playerKey: number) => {
    setExpandedPlayers(prev => {
      const next = new Set(prev);
      if (next.has(playerKey)) {
        next.delete(playerKey);
      } else {
        next.add(playerKey);
      }
      return next;
    });
  };

  const expandAll = () => {
    const allKeys = match.players.map((p, idx) => p.account_id || p.hero_id || idx);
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
        name: meta.code,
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

  const radiantTotalDamage = useMemo(() => radiantPlayers.reduce((sum, p) => sum + (p.hero_damage || 0), 0), [radiantPlayers]);
  const direTotalDamage = useMemo(() => direPlayers.reduce((sum, p) => sum + (p.hero_damage || 0), 0), [direPlayers]);
  const radiantTotalKills = useMemo(() => radiantPlayers.reduce((sum, p) => sum + (p.kills || 0), 0), [radiantPlayers]);
  const direTotalKills = useMemo(() => direPlayers.reduce((sum, p) => sum + (p.kills || 0), 0), [direPlayers]);

  const PlayerRow: React.FC<{ player: PlayerDetail; pKey: number }> = ({ player, pKey }) => {
    const heroMeta = heroes[player.hero_id] || DOTA_HEROES_DICT[player.hero_id];
    const heroNameZh = getHeroChineseName(player.hero_id) || heroMeta?.localized_name || heroMeta?.zhName || `英雄 #${player.hero_id}`;
    
    const playerItems = [player.item_0, player.item_1, player.item_2, player.item_3, player.item_4, player.item_5].map(id => itemsById[id]);
    const backpackItems = [player.backpack_0, player.backpack_1, player.backpack_2].map(id => itemsById[id]);
    const neutralItem = itemsById[player.item_neutral];

    const teamTotalDamage = player.isRadiant ? radiantTotalDamage : direTotalDamage;
    const teamTotalKills = player.isRadiant ? radiantTotalKills : direTotalKills;
    const damagePercent = teamTotalDamage > 0 ? ((player.hero_damage || 0) / teamTotalDamage * 100).toFixed(1) : '0.0';

    const scepterPurchased = hasAghanimsScepter(player);
    const shardPurchased = hasAghanimsShard(player);

    const isExpanded = expandedPlayers.has(pKey);

    return (
      <React.Fragment>
        <tr 
          onClick={() => togglePlayerExpand(pKey)}
          className={cn(
            "border-b border-slate-100 transition-colors cursor-pointer select-none group",
            isExpanded ? "bg-slate-50/90 shadow-2xs" : "hover:bg-slate-50/60"
          )}
        >
          {/* 英雄与选手 */}
          <td className="px-4 py-3">
            <div className="flex items-center gap-3">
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

              <div className="w-11 h-6 bg-slate-100 rounded overflow-hidden border border-slate-200 flex-shrink-0 shadow-inner">
                <img 
                  src={getHeroImageUrl(heroMeta?.img || heroMeta?.name || player.hero_id)} 
                  alt={heroNameZh}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 min-w-0">
                  <p className="font-bold text-slate-800 text-xs truncate max-w-[120px] sm:max-w-[160px]" title={player.name || player.personaname}>
                    {player.name || player.personaname || 'Anonymous'}
                  </p>
                  {player.steam_persona && player.steam_persona !== (player.name || player.personaname) && (
                    <span 
                      className="text-[10px] text-slate-400 font-mono font-normal truncate max-w-[85px] hidden sm:inline"
                      title={`Steam 账号昵称: ${player.steam_persona}`}
                    >
                      ({player.steam_persona})
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-slate-400 font-semibold truncate">
                  {heroNameZh}
                </p>
              </div>
            </div>
          </td>

          {/* 等级 */}
          <td className="px-4 py-3 text-center">
            <p className="text-[10px] font-bold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded inline-block font-mono">
              LV {player.level || 25}
            </p>
          </td>

          {/* K / D / A */}
          <td className="px-4 py-3 text-xs font-mono tracking-tight text-slate-600 whitespace-nowrap">
            <span className="font-bold text-slate-900">{player.kills}</span> / <span className="font-bold text-rose-500">{player.deaths}</span> / <span className="font-bold text-slate-600">{player.assists}</span>
          </td>

          {/* 伤害 / 治疗 */}
          <td className="px-4 py-3">
            <div className="flex flex-col gap-1 min-w-[120px]">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  <Swords size={11} className="text-rose-400" />
                  <span className="text-xs font-mono font-bold text-slate-700">
                    {player.hero_damage && player.hero_damage > 0 ? player.hero_damage.toLocaleString() : '-'}
                  </span>
                </div>
                {teamTotalDamage > 0 && Number(damagePercent) > 0 && (
                  <span className="text-[9px] font-bold text-slate-400 bg-slate-100 px-1 rounded">{damagePercent}%</span>
                )}
              </div>
              {teamTotalDamage > 0 && Number(damagePercent) > 0 && (
                <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    style={{ width: `${damagePercent}%` }}
                    className="h-full bg-rose-400 rounded-full"
                  />
                </div>
              )}
              {player.hero_healing > 0 && (
                <div className="flex items-center gap-1 mt-0.5">
                  <Shield size={10} className="text-emerald-400" />
                  <span className="text-[9px] font-mono text-slate-500">{(player.hero_healing || 0).toLocaleString()}</span>
                </div>
              )}
            </div>
          </td>

          {/* 经济 (GPM / XPM) */}
          <td className="px-4 py-3">
            <div className="flex flex-col gap-0.5 text-[10px] font-mono text-slate-500 whitespace-nowrap">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 bg-amber-400 rounded-full flex-shrink-0" />
                <span>GPM <strong className="text-slate-700 font-bold">{player.gold_per_min}</strong></span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 bg-blue-400 rounded-full flex-shrink-0" />
                <span>XPM <strong className="text-slate-700 font-bold">{player.xp_per_min}</strong></span>
              </div>
            </div>
          </td>

          {/* 装备 & A杖/魔晶 */}
          <td className="px-4 py-3">
            <div className="flex items-center gap-2.5">
              {/* 物品栏与背包 */}
              <div className="flex flex-col gap-1">
                <div className="flex gap-0.5">
                  {playerItems.map((item, idx) => (
                    <div key={idx} className="w-7 h-5 bg-slate-100 rounded border border-slate-200 relative overflow-hidden" title={item?.dname || ''}>
                      {item && (
                        <img 
                          src={getItemImageUrl(item.img || item.id)} 
                          alt={item.dname || ''}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex gap-0.5 opacity-60">
                  {backpackItems.map((item, idx) => (
                    <div key={idx} className="w-6 h-4 bg-slate-100 rounded border border-slate-200 relative overflow-hidden" title={item?.dname || ''}>
                      {item && (
                        <img 
                          src={getItemImageUrl(item.img || item.id)} 
                          alt={item.dname || ''}
                          className="w-full h-full object-cover grayscale"
                          referrerPolicy="no-referrer"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* 中立物品 */}
              {neutralItem ? (
                <div className="w-6 h-6 rounded-full border border-slate-300 overflow-hidden bg-slate-100 flex-shrink-0 shadow-2xs" title={`中立装备: ${neutralItem.dname || neutralItem.name}`}>
                  <img 
                    src={getItemImageUrl(neutralItem.img || neutralItem.id)} 
                    alt={neutralItem.dname || ''}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ) : (
                <div className="w-6 h-6 rounded-full border border-slate-200 border-dashed bg-slate-50 flex-shrink-0" title="未装备中立物品" />
              )}

              {/* A杖 & 魔晶 */}
              <div className="flex flex-col gap-1 pl-1 border-l border-slate-200">
                <div 
                  className={cn(
                    "w-5 h-5 rounded overflow-hidden border flex items-center justify-center transition-all cursor-help relative",
                    scepterPurchased 
                      ? "border-sky-400 bg-sky-50 shadow-xs ring-1 ring-sky-300" 
                      : "border-slate-200 bg-slate-100 opacity-25 grayscale border-dashed"
                  )}
                  title={scepterPurchased ? "阿哈利姆神杖 (A杖) - 已拥有/已激活" : "阿哈利姆神杖 (A杖) - 未购买"}
                >
                  <img 
                    src="https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/ultimate_scepter.png" 
                    alt="A杖"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div 
                  className={cn(
                    "w-5 h-5 rounded overflow-hidden border flex items-center justify-center transition-all cursor-help relative",
                    shardPurchased 
                      ? "border-purple-400 bg-purple-50 shadow-xs ring-1 ring-purple-300" 
                      : "border-slate-200 bg-slate-100 opacity-25 grayscale border-dashed"
                  )}
                  title={shardPurchased ? "阿哈利姆魔晶 - 已激活/已购买" : "阿哈利姆魔晶 - 未购买"}
                >
                  <img 
                    src="https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/aghanims_shard.png" 
                    alt="魔晶"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </td>
        </tr>

        {/* 展开的深度战绩卡片 */}
        {isExpanded && (
          <tr className="bg-slate-50/50">
            <td colSpan={6} className="p-0 border-b border-slate-200">
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
              >
                <MatchPlayerDetailCard 
                  player={player}
                  match={match}
                  allPlayers={match.players}
                  heroes={heroes}
                  itemsById={itemsById}
                  abilitiesById={abilitiesById}
                  teamTotalDamage={teamTotalDamage}
                  teamTotalKills={teamTotalKills}
                />
              </motion.div>
            </td>
          </tr>
        )}
      </React.Fragment>
    );
  };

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
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="bg-slate-50 p-4 sm:p-6 md:p-8 border-b border-slate-100">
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
                    <p className={cn("text-3xl sm:text-5xl font-light tracking-tighter font-mono", match.radiant_win ? "text-emerald-600 font-bold" : "text-slate-400")}>
                      {radiantTotalKills}
                    </p>
                    <p className="text-[10px] text-slate-500 font-bold uppercase mt-1 max-w-[110px] sm:max-w-none truncate">
                      {match.radiant_team?.name || '天辉 (Radiant)'}
                    </p>
                  </div>
                </div>

                <div className="text-lg sm:text-2xl font-light text-slate-300">VS</div>

                <div className="flex items-center gap-3">
                  <div className="text-center md:text-right">
                    <p className={cn("text-3xl sm:text-5xl font-light tracking-tighter font-mono", !match.radiant_win ? "text-rose-600 font-bold" : "text-slate-400")}>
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
                "text-base sm:text-xl md:text-2xl font-black uppercase tracking-tight px-4 sm:px-6 py-2 rounded-xl border-b-2 shadow-2xs",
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
            <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
              <h3 className="text-xs font-black text-slate-700 uppercase tracking-wider sm:tracking-widest flex items-center gap-1.5 sm:gap-2 truncate">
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
              </h3>
              <div className="flex-1 h-px bg-slate-100" />
              <span className="text-[10px] sm:text-[11px] font-mono font-bold text-slate-400 shrink-0">
                总伤害 {radiantTotalDamage > 0 ? radiantTotalDamage.toLocaleString() : '-'}
              </span>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200 scrollbar-thin">
              <table className="w-full text-left min-w-[650px] lg:min-w-full">
                <thead>
                  <tr className="text-[9px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/80 border-b border-slate-200">
                    <th className="px-3 sm:px-4 py-3">英雄 / 选手</th>
                    <th className="px-3 sm:px-4 py-3 text-center">等级</th>
                    <th className="px-3 sm:px-4 py-3">K / D / A</th>
                    <th className="px-3 sm:px-4 py-3">伤害 / 治疗</th>
                    <th className="px-3 sm:px-4 py-3">经济 (G/XPM)</th>
                    <th className="px-3 sm:px-4 py-3">装备 & A杖/魔晶</th>
                  </tr>
                </thead>
                <tbody>
                  {radiantPlayers.map((p, idx) => (
                    <PlayerRow 
                      key={p.account_id || p.hero_id || `radiant-${idx}`} 
                      pKey={p.account_id || p.hero_id || idx} 
                      player={p} 
                    />
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 夜魇方 */}
          <div>
            <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
              <h3 className="text-xs font-black text-slate-700 uppercase tracking-wider sm:tracking-widest flex items-center gap-1.5 sm:gap-2 truncate">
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
              </h3>
              <div className="flex-1 h-px bg-slate-100" />
              <span className="text-[10px] sm:text-[11px] font-mono font-bold text-slate-400 shrink-0">
                总伤害 {direTotalDamage > 0 ? direTotalDamage.toLocaleString() : '-'}
              </span>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200 scrollbar-thin">
              <table className="w-full text-left min-w-[650px] lg:min-w-full">
                <thead>
                  <tr className="text-[9px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/80 border-b border-slate-200">
                    <th className="px-3 sm:px-4 py-3">英雄 / 选手</th>
                    <th className="px-3 sm:px-4 py-3 text-center">等级</th>
                    <th className="px-3 sm:px-4 py-3">K / D / A</th>
                    <th className="px-3 sm:px-4 py-3">伤害 / 治疗</th>
                    <th className="px-3 sm:px-4 py-3">经济 (G/XPM)</th>
                    <th className="px-3 sm:px-4 py-3">装备 & A杖/魔晶</th>
                  </tr>
                </thead>
                <tbody>
                  {direPlayers.map((p, idx) => (
                    <PlayerRow 
                      key={p.account_id || p.hero_id || `dire-${idx}`} 
                      pKey={p.account_id || p.hero_id || (idx + 10)} 
                      player={p} 
                    />
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
