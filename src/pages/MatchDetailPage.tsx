/**
 * @file MatchDetailPage.tsx
 * @description 单场比赛深度复盘详情页面
 * 包含天辉/夜魇全场总览、经济经验领先曲线、10 名选手全景战绩表、录像解析触发器 (Request Parse)、以及每位选手的战术明细卡片
 */

import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { MatchDetail, PlayerDetail } from '../types';
import { 
  cn, 
  formatDuration, 
  formatTimeAgo, 
  getHeroImageUrl, 
  getItemImageUrl, 
  getAbilityImageUrl,
  hasAghanimsScepter,
  hasAghanimsShard,
  hasMoonShard,
} from '../lib/dota-utils';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Swords, 
  Shield, 
  Coins, 
  TrendingUp, 
  Zap, 
  History, 
  ChevronDown, 
  ChevronUp, 
  RefreshCw, 
  Sparkles,
  CheckCircle2,
  Layers,
  Info
} from 'lucide-react';
import Footer from '../components/Footer';
import MatchPlayerDetailCard from '../components/MatchPlayerDetailCard';

/**
 * 单场比赛深度详情页面组件
 */
export default function MatchDetailPage() {
  const { id } = useParams();
  const [match, setMatch] = useState<MatchDetail | null>(null);
  const [heroes, setHeroes] = useState<any>({});
  const [items, setItems] = useState<any>({});
  const [abilities, setAbilities] = useState<any>({});
  const [abilityIds, setAbilityIds] = useState<any>({});
  const [loading, setLoading] = useState(true);
  
  // 记录展开详情的选手 Key 集合
  const [expandedPlayers, setExpandedPlayers] = useState<Set<number>>(new Set());
  
  // 录像深度解析状态
  const [isParsing, setIsParsing] = useState(false);
  const [parseStatus, setParseStatus] = useState<string | null>(null);
  const navigate = useNavigate();

  // 切换单个选手卡片展开/收起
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

  // 一键展开 / 折叠全部 10 名选手卡片
  const expandAll = () => {
    if (!match) return;
    const allKeys = match.players.map((p, idx) => p.account_id || p.hero_id || idx);
    if (expandedPlayers.size === allKeys.length) {
      setExpandedPlayers(new Set());
    } else {
      setExpandedPlayers(new Set(allKeys));
    }
  };

  // 向 OpenDota 队列提交录像深度解析请求
  const handleRequestParse = async () => {
    if (!id || isParsing) return;
    setIsParsing(true);
    setParseStatus('正在向 OpenDota 请求解析录像...');
    try {
      const res = await axios.post(`/api/matches/${id}/request_parse`);
      if (res.data?.job?.jobId || res.data?.success) {
        setParseStatus('已提交录像解析队列，正在后台抓取深度事件...');
        // 延时 3.5 秒后重新拉取解析后的深度比赛详情
        setTimeout(async () => {
          try {
            const refreshed = await axios.get(`/api/matches/${id}`);
            if (refreshed.data && refreshed.data.match_id) {
              setMatch(refreshed.data);
              setParseStatus('解析数据已更新！');
            }
          } catch (e) {}
          setIsParsing(false);
        }, 3500);
      } else {
        setParseStatus('已向解析队列发送请求');
        setIsParsing(false);
      }
    } catch (e) {
      setParseStatus('请求失败，稍后请重试');
      setIsParsing(false);
    }
  };

  // 物品 ID 到元数据对象的快速哈希映射
  const itemsById = useMemo(() => {
    const map: any = {};
    Object.values(items).forEach((item: any) => {
      map[item.id] = item;
    });
    return map;
  }, [items]);

  // 技能 ID 到技能名称及属性图标的哈希映射
  const abilitiesById = useMemo(() => {
    const map: Record<string | number, any> = {};
    if (!abilityIds || !abilities) return map;

    Object.entries(abilityIds).forEach(([id, name]) => {
      const abilityName = name as string;
      const abilityDetail = abilities[abilityName];
      const numId = Number(id);
      
      const isAttributeBonus = 
        abilityName === 'special_bonus_attributes' || 
        abilityName === 'attribute_bonus' || 
        abilityName === 'invoker_attribute_bonus' ||
        numId === 730 || 
        numId === 5002 || 
        numId === 5690;

      const isTalent = !isAttributeBonus && (
        abilityName.startsWith('special_bonus_') || 
        abilityName.startsWith('talent_') ||
        abilityName.includes('_talent_')
      );
      
      map[id] = {
        id: numId,
        name: abilityName,
        dname: abilityDetail?.dname || (isAttributeBonus ? '+2 全属性 (属性点)' : abilityName.replace(/_/g, ' ')),
        img: abilityDetail?.img || `/apps/dota2/images/dota_react/abilities/${abilityName}.png`,
        isTalent,
        isAttributeBonus,
        behavior: abilityDetail?.behavior,
        desc: abilityDetail?.desc,
      };
    });
    return map;
  }, [abilityIds, abilities]);

  const { radiantPlayers, direPlayers } = useMemo(() => {
    if (!match) return { radiantPlayers: [], direPlayers: [] };
    return {
      radiantPlayers: match.players.filter(p => p.isRadiant),
      direPlayers: match.players.filter(p => !p.isRadiant)
    };
  }, [match]);

  const radiantTotalDamage = useMemo(() => radiantPlayers.reduce((sum, p) => sum + (p.hero_damage || 0), 0), [radiantPlayers]);
  const direTotalDamage = useMemo(() => direPlayers.reduce((sum, p) => sum + (p.hero_damage || 0), 0), [direPlayers]);
  const radiantTotalKills = useMemo(() => radiantPlayers.reduce((sum, p) => sum + (p.kills || 0), 0), [radiantPlayers]);
  const direTotalKills = useMemo(() => direPlayers.reduce((sum, p) => sum + (p.kills || 0), 0), [direPlayers]);

  useEffect(() => {
    async function fetchData() {
      try {
        const [matchRes, heroesRes, itemsRes, abilitiesRes, abilityIdsRes] = await Promise.all([
          axios.get(`/api/matches/${id}`),
          axios.get('/api/constants/heroes'),
          axios.get('/api/constants/items'),
          axios.get('/api/constants/abilities'),
          axios.get('/api/constants/ability_ids'),
        ]);
        setMatch(matchRes.data);
        setHeroes(heroesRes.data);
        setItems(itemsRes.data);
        setAbilities(abilitiesRes.data);
        setAbilityIds(abilityIdsRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [id]);

  if (loading) return <div className="p-16 text-center text-slate-500 font-bold">正在加载比赛详情...</div>;
  if (!match) return <div className="p-16 text-center text-rose-500 font-bold">未找到比赛信息</div>;

  const PlayerRow = ({ player, pKey }: { player: PlayerDetail; pKey: number; key?: any }) => {
    const hero = heroes[player.hero_id];
    const playerItems = [player.item_0, player.item_1, player.item_2, player.item_3, player.item_4, player.item_5].map(id => itemsById[id]);
    const backpackItems = [player.backpack_0, player.backpack_1, player.backpack_2].map(id => itemsById[id]);
    const neutralItem = itemsById[player.item_neutral];

    const teamTotalDamage = player.isRadiant ? radiantTotalDamage : direTotalDamage;
    const teamTotalKills = player.isRadiant ? radiantTotalKills : direTotalKills;
    const damagePercent = teamTotalDamage > 0 ? ((player.hero_damage || 0) / teamTotalDamage * 100).toFixed(1) : '0.0';

    // A杖与魔晶状态判断
    const scepterPurchased = hasAghanimsScepter(player);
    const shardPurchased = hasAghanimsShard(player);
    const moonshardPurchased = hasMoonShard(player);

    const isExpanded = expandedPlayers.has(pKey);

    return (
      <React.Fragment>
        <tr 
          onClick={() => togglePlayerExpand(pKey)}
          className={cn(
            "border-b border-slate-100 transition-all cursor-pointer select-none group",
            isExpanded ? "bg-slate-50/90 shadow-2xs" : "hover:bg-slate-50/60"
          )}
        >
          {/* Hero & Player */}
          <td className="px-4 py-3">
            <div className="flex items-center gap-3">
              <button 
                type="button"
                className={cn(
                  "p-1 rounded-md transition-colors text-slate-400 group-hover:text-slate-700",
                  isExpanded && "bg-slate-200/80 text-slate-800"
                )}
                title={isExpanded ? "收起详情" : "展开深度数据"}
              >
                {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>

              <div className="w-11 h-6 bg-slate-100 rounded overflow-hidden border border-slate-200 flex-shrink-0 shadow-inner">
                <img 
                  src={getHeroImageUrl(hero?.img || hero?.name || player.hero_id)} 
                  alt={hero?.localized_name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="font-bold text-slate-800 text-xs truncate max-w-[130px] sm:max-w-[160px]">
                  {player.personaname || player.name || 'Anonymous'}
                </p>
                <p className="text-[9px] text-slate-400 font-bold uppercase truncate">
                  {hero?.localized_name || `Hero ${player.hero_id}`}
                </p>
              </div>
            </div>
          </td>

          {/* Level */}
          <td className="px-4 py-3 text-center">
            <p className="text-[10px] font-bold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded inline-block font-mono">
              LV {player.level}
            </p>
          </td>

          {/* KDA */}
          <td className="px-4 py-3 text-xs font-mono tracking-tight text-slate-600 whitespace-nowrap">
            <span className="font-bold text-slate-800">{player.kills}</span> / <span className="font-bold text-rose-500">{player.deaths}</span> / <span className="font-bold text-slate-600">{player.assists}</span>
          </td>

          {/* Damage / Healing */}
          <td className="px-4 py-3">
            <div className="flex flex-col gap-1 min-w-[120px]">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  <Swords size={11} className="text-rose-400" />
                  <span className="text-xs font-mono font-bold text-slate-700">{(player.hero_damage || 0).toLocaleString()}</span>
                </div>
                <span className="text-[9px] font-bold text-slate-400 bg-slate-100 px-1 rounded">{damagePercent}%</span>
              </div>
              <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  style={{ width: `${damagePercent}%` }}
                  className="h-full bg-rose-400 rounded-full"
                />
              </div>
              {player.hero_healing > 0 && (
                <div className="flex items-center gap-1 mt-0.5">
                  <Shield size={10} className="text-emerald-400" />
                  <span className="text-[9px] font-mono text-slate-500">{(player.hero_healing || 0).toLocaleString()}</span>
                </div>
              )}
            </div>
          </td>

          {/* Economy GPM/XPM */}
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

          {/* ITEMS (Inventory + Backpack + Neutral + A杖/魔晶) */}
          <td className="px-4 py-3">
            <div className="flex items-center gap-2.5">
              {/* Main & Backpack Inventory */}
              <div className="flex flex-col gap-1">
                <div className="flex gap-0.5">
                  {playerItems.map((item, idx) => (
                    <div key={idx} className="w-7 h-5 bg-slate-100 rounded border border-slate-200 relative overflow-hidden" title={item?.dname}>
                      {item && (
                        <img 
                          src={getItemImageUrl(item.img)} 
                          alt={item.dname}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex gap-0.5 opacity-60">
                  {backpackItems.map((item, idx) => (
                    <div key={idx} className="w-6 h-4 bg-slate-100 rounded border border-slate-200 relative overflow-hidden" title={item?.dname}>
                      {item && (
                        <img 
                          src={getItemImageUrl(item.img)} 
                          alt={item.dname}
                          className="w-full h-full object-cover grayscale"
                          referrerPolicy="no-referrer"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Neutral Item */}
              {neutralItem ? (
                <div className="w-6 h-6 rounded-full border border-slate-300 overflow-hidden bg-slate-100 flex-shrink-0 shadow-2xs" title={`中立装备: ${neutralItem.dname}`}>
                  <img 
                    src={getItemImageUrl(neutralItem.img)} 
                    alt={neutralItem.dname}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ) : (
                <div className="w-6 h-6 rounded-full border border-slate-200 border-dashed bg-slate-50 flex-shrink-0" title="未装备中立物品" />
              )}

              {/* Dedicated A杖 (Scepter) & 魔晶 (Shard) Indicator Box */}
              <div className="flex flex-col gap-1 pl-1 border-l border-slate-200">
                {/* Scepter */}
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

                {/* Shard */}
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

        {/* Expanded Detailed Accordion Card */}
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Back and Action Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-colors group text-xs font-bold uppercase tracking-widest"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          返回战友总览
        </button>

        <div className="flex items-center gap-3">
          {/* Replay Parse Button */}
          <button
            onClick={handleRequestParse}
            disabled={isParsing}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border shadow-2xs",
              isParsing 
                ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed" 
                : "bg-white text-slate-700 hover:bg-slate-50 border-slate-200 hover:border-slate-300"
            )}
            title="向 OpenDota 发送录像解析请求，获取更精准的补刀/控符/排眼时间线"
          >
            <RefreshCw size={13} className={cn("text-slate-500", isParsing && "animate-spin text-amber-500")} />
            <span>{isParsing ? '解析请求中...' : '刷新 / 解析深度战报'}</span>
          </button>

          {/* Expand/Collapse All Button */}
          <button
            onClick={expandAll}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 transition-all shadow-xs"
          >
            <Layers size={13} />
            <span>{expandedPlayers.size === match.players.length ? '收起全部卡片' : '展开全部玩家详情'}</span>
          </button>
        </div>
      </div>

      {parseStatus && (
        <div className="mb-6 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium flex items-center gap-2 shadow-2xs">
          <Info size={15} className="text-amber-600 flex-shrink-0" />
          <span>{parseStatus}</span>
        </div>
      )}

      {/* Deep Parse Reminder Notice */}
      <div className="mb-6 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 text-xs flex items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-2.5">
          <Sparkles size={16} className="text-indigo-500 flex-shrink-0" />
          <span>
            <strong>深度战报数据提示：</strong>点击玩家行展开的<strong>控符情况明细、对线发育与10分钟正反补、堆野与精确排眼、辅助道具购买</strong>等高阶数据来源于比赛 Replay 录像解析。若数据显示为 0 或未解析，可点击右上角的<strong>【刷新 / 解析深度战报】</strong>向 OpenDota 请求后台录像解析。
          </span>
        </div>
      </div>

      {/* Match Result Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm mb-8">
        <div className="bg-slate-50 p-6 sm:p-8 border-b border-slate-100">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2 font-mono">
                MATCH ID: {match.match_id}
              </span>
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <p className={cn("text-5xl font-light tracking-tighter font-mono", match.radiant_win ? "text-emerald-500 font-bold" : "text-slate-400")}>
                    {radiantTotalKills}
                  </p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">天辉 (Radiant)</p>
                </div>
                <div className="text-2xl font-light text-slate-300">VS</div>
                <div className="text-center">
                  <p className={cn("text-5xl font-light tracking-tighter font-mono", !match.radiant_win ? "text-rose-500 font-bold" : "text-slate-400")}>
                    {direTotalKills}
                  </p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">夜魇 (Dire)</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center md:items-end gap-2 text-right">
              <div className={cn(
                "text-2xl font-black uppercase tracking-tight px-6 py-2 rounded-xl border-b-2 shadow-2xs",
                match.radiant_win ? "bg-emerald-50 text-emerald-600 border-emerald-200" : "bg-rose-50 text-rose-600 border-rose-200"
              )}>
                {match.radiant_win ? '天辉 获胜 (Radiant Victory)' : '夜魇 获胜 (Dire Victory)'}
              </div>
              <div className="flex gap-4 text-[11px] text-slate-400 font-bold tracking-wider">
                <span className="flex items-center gap-1.5"><History size={13} /> {formatDuration(match.duration)}</span>
                <span className="flex items-center gap-1.5"><TrendingUp size={13} /> 版本 {match.patch || '7.38'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Match Tables */}
        <div className="p-4 sm:p-6 md:p-8 space-y-10">
          {/* Radiant Team */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <h3 className="text-xs font-black text-slate-600 uppercase tracking-widest flex items-center gap-2">
                天辉战队 (Team Radiant)
                {match.radiant_win && <Shield size={14} className="text-amber-500" />}
              </h3>
              <div className="flex-1 h-px bg-slate-100" />
              <span className="text-[11px] font-mono font-bold text-slate-400">总伤害 {radiantTotalDamage.toLocaleString()}</span>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[9px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/80 border-b border-slate-200">
                    <th className="px-4 py-3">英雄 / 玩家</th>
                    <th className="px-4 py-3 text-center">等级</th>
                    <th className="px-4 py-3">K / D / A</th>
                    <th className="px-4 py-3">伤害 / 治疗</th>
                    <th className="px-4 py-3">经济 (G/XPM)</th>
                    <th className="px-4 py-3">装备 & A杖/魔晶</th>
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

          {/* Dire Team */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <h3 className="text-xs font-black text-slate-600 uppercase tracking-widest flex items-center gap-2">
                夜魇战队 (Team Dire)
                {!match.radiant_win && <Shield size={14} className="text-amber-500" />}
              </h3>
              <div className="flex-1 h-px bg-slate-100" />
              <span className="text-[11px] font-mono font-bold text-slate-400">总伤害 {direTotalDamage.toLocaleString()}</span>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[9px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/80 border-b border-slate-200">
                    <th className="px-4 py-3">英雄 / 玩家</th>
                    <th className="px-4 py-3 text-center">等级</th>
                    <th className="px-4 py-3">K / D / A</th>
                    <th className="px-4 py-3">伤害 / 治疗</th>
                    <th className="px-4 py-3">经济 (G/XPM)</th>
                    <th className="px-4 py-3">装备 & A杖/魔晶</th>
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
      <Footer />
    </div>
  );
}
