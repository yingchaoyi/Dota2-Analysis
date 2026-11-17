/**
 * @file RankDistributionPage.tsx
 * @description 全服段位分布与已登记战友段位全景
 * 采用简约白底黑灰极简风格，适配手机端与全服 36 个分段人数分布柱状图，支持战友全量联动
 */

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate, useSearchParams, useParams } from 'react-router-dom';
import axios from 'axios';
import { 
  ArrowLeft, 
  Users, 
  Trophy, 
  Search, 
  Info,
  Target
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  DOTA_RANK_DISTRIBUTION, 
  DOTA_TIERS_META, 
  TOTAL_RANKED_PLAYERS, 
  RankDistributionBin,
  getPlayerDistributionInfo,
  buildRankDistributionData
} from '../data/dota-rank-distribution';
import { DEFAULT_FRIENDS } from '../data/friends';
import DotaRankBadge from '../components/DotaRankBadge';
import { cn } from '../lib/dota-utils';
import { useAppSettings } from '../context/AppSettingsContext';

interface SquadMemberRank {
  id: string;
  name: string;
  avatar: string;
  rank_tier: number | null;
  leaderboard_rank: number | null;
  steamPersona?: string;
  isPro?: boolean;
}

// 柔和简约的 8 大段位色阶（简约素雅，非高饱和刺眼霓虹色）
const SOFT_TIER_COLORS: Record<number, { bar: string; barHover: string; barDark: string; badge: string; text: string }> = {
  1: { bar: '#93c5fd', barHover: '#60a5fa', barDark: '#3b82f6', badge: '#eff6ff', text: '#1e40af' }, // 先锋: 柔蓝
  2: { bar: '#fcd34d', barHover: '#fbbf24', barDark: '#f59e0b', badge: '#fefce8', text: '#854d0e' }, // 卫士: 柔琥珀
  3: { bar: '#5eead4', barHover: '#2dd4bf', barDark: '#14b8a6', badge: '#f0fdfa', text: '#0f766e' }, // 中军: 柔青
  4: { bar: '#67e8f9', barHover: '#22d3ee', barDark: '#06b6d4', badge: '#ecfeff', text: '#0e7490' }, // 统帅: 柔天蓝
  5: { bar: '#fca5a5', barHover: '#f87171', barDark: '#ef4444', badge: '#fef2f2', text: '#991b1b' }, // 传奇: 柔绯红
  6: { bar: '#d8b4fe', barHover: '#c084fc', barDark: '#a855f7', badge: '#faf5ff', text: '#6b21a8' }, // 万古: 柔紫
  7: { bar: '#a5b4fc', barHover: '#818cf8', barDark: '#6366f1', badge: '#eef2ff', text: '#3730a3' }, // 超凡: 柔靛蓝
  8: { bar: '#fdba74', barHover: '#fb923c', barDark: '#f97316', badge: '#fff7ed', text: '#9a3412' }, // 冠绝: 柔暖橙
};

export default function RankDistributionPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { playerId: routePlayerId } = useParams();
  const { theme } = useAppSettings();
  const isDark = theme === 'dark';
  const chartContainerRef = useRef<HTMLDivElement>(null);

  // 选中的选手 ID（默认比卡超 172306454）
  const initialPlayerId = routePlayerId || searchParams.get('playerId') || '172306454';
  const [selectedPlayerId, setSelectedPlayerId] = useState<string>(initialPlayerId);

  // 全服段位大盘数据
  const [distributionData, setDistributionData] = useState<RankDistributionBin[]>(DOTA_RANK_DISTRIBUTION);
  const [totalPlayers, setTotalPlayers] = useState<number>(TOTAL_RANKED_PLAYERS);

  // 战友段位列表数据（完整 19 位）
  const [squadMembers, setSquadMembers] = useState<SquadMemberRank[]>([]);
  const [squadFilterTier, setSquadFilterTier] = useState<number | 'all'>('all');
  const [squadSearchText, setSquadSearchText] = useState<string>('');

  // 交互悬浮/选中状态
  const [hoveredBin, setHoveredBin] = useState<RankDistributionBin | null>(null);

  // 1. 初始化全服分布数据
  useEffect(() => {
    async function fetchDistribution() {
      try {
        const res = await axios.get('/api/distributions').catch(() => null);
        if (res?.data?.ranks?.rows && res.data.ranks.rows.length > 0) {
          const total = res.data.ranks.sum?.count || TOTAL_RANKED_PLAYERS;
          setTotalPlayers(total);
          setDistributionData(buildRankDistributionData(res.data.ranks.rows, total));
        }
      } catch (err) {
        console.warn('Using default rank distribution data:', err);
      }
    }
    fetchDistribution();
  }, []);

  // 2. 初始化战友段位数据（完整全部战友）
  useEffect(() => {
    async function fetchSquadRanks() {
      try {
        const res = await axios.get('/api/squad/ranks').catch(() => null);
        if (Array.isArray(res?.data) && res.data.length > 0) {
          setSquadMembers(res.data);
        } else {
          const fallbackList: SquadMemberRank[] = DEFAULT_FRIENDS.map(f => ({
            id: f.id,
            name: f.name,
            avatar: f.avatar || '',
            rank_tier: f.rank_tier || null,
            leaderboard_rank: f.leaderboard_rank || null,
          }));
          setSquadMembers(fallbackList);
        }
      } catch (err) {
        console.warn('Failed to fetch squad ranks:', err);
      }
    }
    fetchSquadRanks();
  }, []);

  // 3. 当前选中的玩家信息
  const selectedPlayer = useMemo(() => {
    return squadMembers.find(m => m.id === selectedPlayerId) || null;
  }, [squadMembers, selectedPlayerId]);

  // 当前选中玩家的对应分段
  const playerActiveBin = useMemo(() => {
    if (!selectedPlayer || !selectedPlayer.rank_tier) return null;
    const tier = selectedPlayer.rank_tier >= 80 ? 80 : selectedPlayer.rank_tier;
    return distributionData.find(d => d.bin === tier) || null;
  }, [selectedPlayer, distributionData]);

  // 战友按分段分组映射
  const squadByBinMap = useMemo(() => {
    const map = new Map<number, SquadMemberRank[]>();
    squadMembers.forEach(member => {
      if (member.rank_tier) {
        const bin = member.rank_tier >= 80 ? 80 : member.rank_tier;
        const list = map.get(bin) || [];
        list.push(member);
        map.set(bin, list);
      }
    });
    return map;
  }, [squadMembers]);

  // 战友段位层级统计 (0~8)
  const squadTierStats = useMemo(() => {
    const stats: Record<number, SquadMemberRank[]> = {
      8: [], 7: [], 6: [], 5: [], 4: [], 3: [], 2: [], 1: [], 0: []
    };
    squadMembers.forEach(m => {
      if (!m.rank_tier) {
        stats[0].push(m);
      } else {
        const tier = Math.floor(m.rank_tier / 10);
        const normalizedTier = tier >= 8 ? 8 : tier;
        if (stats[normalizedTier]) {
          stats[normalizedTier].push(m);
        } else {
          stats[0].push(m);
        }
      }
    });
    return stats;
  }, [squadMembers]);

  // 筛选后的战友列表
  const filteredSquadMembers = useMemo(() => {
    let list = [...squadMembers];
    if (squadFilterTier !== 'all') {
      if (squadFilterTier === 0) {
        list = list.filter(m => !m.rank_tier || m.rank_tier === 0);
      } else {
        list = list.filter(m => m.rank_tier && Math.floor(m.rank_tier / 10) === squadFilterTier);
      }
    }
    if (squadSearchText.trim()) {
      const q = squadSearchText.toLowerCase().trim();
      list = list.filter(m => 
        m.name.toLowerCase().includes(q) || 
        m.id.includes(q) ||
        (m.steamPersona && m.steamPersona.toLowerCase().includes(q))
      );
    }
    return list.sort((a, b) => {
      const rankA = a.rank_tier || 0;
      const rankB = b.rank_tier || 0;
      if (rankA !== rankB) return rankB - rankA;
      return a.id.localeCompare(b.id);
    });
  }, [squadMembers, squadFilterTier, squadSearchText]);

  // 战友定位联动
  const handleSelectSquadMember = (member: SquadMemberRank) => {
    setSelectedPlayerId(member.id);
    if (member.rank_tier) {
      const bin = member.rank_tier >= 80 ? 80 : member.rank_tier;
      const targetBin = distributionData.find(d => d.bin === bin) || null;
      setHoveredBin(targetBin);
    }
  };

  const handleFocusPlayerAndScroll = (member: SquadMemberRank) => {
    handleSelectSquadMember(member);
    chartContainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // 最大 Y 轴刻度 (360,000)
  const maxBarCount = 360000;

  // 36 个分段按 8 个勋章组分类
  const tierGroups = useMemo(() => {
    const groups: { tier: number; meta: typeof DOTA_TIERS_META[1]; bins: RankDistributionBin[] }[] = [];
    for (let t = 1; t <= 8; t++) {
      const bins = distributionData.filter(d => d.tier === t);
      groups.push({
        tier: t,
        meta: DOTA_TIERS_META[t],
        bins,
      });
    }
    return groups;
  }, [distributionData]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20 selection:bg-slate-900/10">
      
      {/* 顶部常规流返回与标题栏（去除 sticky 防遮挡，与全站风格统一） */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 sm:py-3.5 space-y-3">
          
          {/* 第一行：返回按钮与标题 */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate(selectedPlayerId ? `/?playerId=${selectedPlayerId}` : '/')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-100 border border-slate-200 transition-colors shadow-2xs cursor-pointer"
              >
                <ArrowLeft size={14} />
                <span>返回</span>
              </button>
              <div className="h-4 w-px bg-slate-200" />
              <div className="flex items-center gap-2">
                <Trophy size={16} className="text-slate-700" />
                <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                  全服段位分布
                </h1>
              </div>
            </div>
            
            <span className="text-xs text-slate-400 font-mono hidden md:inline-block">
              总样本: {totalPlayers.toLocaleString()} 人
            </span>
          </div>

          {/* 第二行：聚焦战友（完整展示全部 19 位战友，支持横向平滑滑动与自适应换行） */}
          <div className="flex items-center gap-2 pt-1 border-t border-slate-100">
            <span className="text-xs font-semibold text-slate-500 shrink-0 flex items-center gap-1">
              <Users size={13} className="text-slate-400" /> 聚焦战友:
            </span>
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1 flex-nowrap sm:flex-wrap">
              {squadMembers.map(m => {
                const isSelected = m.id === selectedPlayerId;
                return (
                  <button
                    key={m.id}
                    onClick={() => handleSelectSquadMember(m)}
                    className={cn(
                      "px-2.5 py-1 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 shrink-0 select-none cursor-pointer border",
                      isSelected 
                        ? "bg-slate-900 text-white font-bold border-slate-900 shadow-xs" 
                        : "bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 border-slate-200"
                    )}
                  >
                    {m.avatar && (
                      <img src={m.avatar} alt="" className="w-3.5 h-3.5 rounded-full object-cover" />
                    )}
                    <span>{m.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-5 sm:space-y-6">
        
        {/* 当前选手段位信息卡（简约纯白卡片，已按要求移除高亮柱状图定位与查看个人大盘按钮） */}
        {selectedPlayer && (
          <motion.div 
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs"
          >
            <div className="flex items-center gap-3.5 flex-wrap">
              <img 
                src={selectedPlayer.avatar || 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/invoker.png'} 
                alt={selectedPlayer.name}
                className="w-12 h-12 rounded-xl object-cover border border-slate-200 shadow-2xs shrink-0"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-base sm:text-lg font-bold text-slate-900">{selectedPlayer.name}</h2>
                  {selectedPlayer.steamPersona && selectedPlayer.steamPersona !== selectedPlayer.name && (
                    <span className="text-xs text-slate-400 font-normal">({selectedPlayer.steamPersona})</span>
                  )}
                  <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                    ID: {selectedPlayer.id}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                  <div className="bg-slate-50 border border-slate-200/80 px-2 py-0.5 rounded-lg flex items-center">
                    <DotaRankBadge 
                      rankTier={selectedPlayer.rank_tier} 
                      leaderboardRank={selectedPlayer.leaderboard_rank}
                      size="xs"
                      showText={true}
                      textClassName="text-xs font-bold text-slate-800"
                    />
                  </div>
                  {playerActiveBin ? (
                    <span className="text-xs font-semibold text-slate-700 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-lg">
                      全服分位: 超越 {playerActiveBin.percentileStart}% 玩家 · 前 {(100 - playerActiveBin.percentileStart).toFixed(1)}%
                    </span>
                  ) : (
                    <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                      暂未定级
                    </span>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ========== 核心大盘：全服段位分布柱状图（白底简约，去除累积分位折线与右侧百分比） ========== */}
        <div 
          ref={chartContainerRef}
          onMouseLeave={() => setHoveredBin(null)}
          className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-xs relative overflow-hidden"
        >
          {/* 标题栏 */}
          <div className="flex items-center justify-between gap-3 mb-4 sm:mb-6 flex-wrap">
            <div>
              <h2 className="text-base sm:text-xl font-black text-slate-900 tracking-tight">
                全服段位分布
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                全服天梯有效排位样本: <span className="font-mono text-slate-900 dark:text-white font-bold">{totalPlayers.toLocaleString()}</span> 人 · 涵盖先锋1至冠绝一世36个星级分段人数分布
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-1 rounded-lg text-slate-600 dark:text-slate-300">
                <span className={cn("w-2.5 h-2.5 rounded-xs inline-block", isDark ? "bg-sky-400" : "bg-slate-900")} />
                <span>当前聚焦分段</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-1 rounded-lg text-slate-600 dark:text-slate-300">
                <span className="w-2.5 h-2.5 rounded-xs bg-slate-300 dark:bg-slate-600 inline-block" />
                <span>其他天梯分段</span>
              </div>
            </div>
          </div>

          {/* 移动端横向滑动操作提示 */}
          <div className="sm:hidden text-[11px] text-slate-500 mb-3 flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-2.5 py-1.5 rounded-xl">
            <Info size={13} className="text-slate-400 shrink-0" />
            <span>手机端支持左右滑动查看全部分段，轻触柱状图可弹出对应分段信息框</span>
          </div>

          {/* 图表主区域 */}
          <div 
            onMouseLeave={() => setHoveredBin(null)}
            className="relative w-full overflow-x-auto scrollbar-thin pb-2 pt-2"
          >
            <div className="min-w-[760px] relative h-[360px] sm:h-[400px] pl-10 pr-4 pt-10 select-none">
              
              {/* Y轴左侧人数刻度 (360千, 270千, 180千, 90千, 0) */}
              <div className="absolute left-0 top-10 bottom-16 w-10 flex flex-col justify-between text-right text-[11px] font-mono text-slate-400 pointer-events-none">
                <span>360千</span>
                <span>270千</span>
                <span>180千</span>
                <span>90千</span>
                <span>0</span>
              </div>

              {/* 背景水平网格线（无折线，无右轴） */}
              <div className="absolute left-10 right-4 top-10 bottom-16 flex flex-col justify-between pointer-events-none">
                <div className="w-full border-b border-slate-100" />
                <div className="w-full border-b border-slate-100" />
                <div className="w-full border-b border-slate-100" />
                <div className="w-full border-b border-slate-100" />
                <div className="w-full border-b border-slate-200" />
              </div>

              {/* 36 根柱状图布局 */}
              <div 
                onMouseLeave={() => setHoveredBin(null)}
                className="absolute left-10 right-4 top-10 bottom-16 flex items-end justify-between"
              >
                {tierGroups.map((group) => {
                  const softColor = SOFT_TIER_COLORS[group.tier] || SOFT_TIER_COLORS[1];
                  return (
                    <div 
                      key={group.tier} 
                      className="flex items-end h-full gap-1 sm:gap-1.5 flex-1 mx-1 first:ml-0 last:mr-0 justify-center"
                    >
                      {group.bins.map((binItem) => {
                        const isPlayerBar = Boolean(playerActiveBin && playerActiveBin.bin === binItem.bin);
                        const isHovered = Boolean(hoveredBin && hoveredBin.bin === binItem.bin);
                        const heightPercent = Math.min(100, Math.max(3, (binItem.count / maxBarCount) * 100));
                        const friendsAtBin = squadByBinMap.get(binItem.bin) || [];

                        return (
                          <div
                            key={binItem.bin}
                            onMouseEnter={() => setHoveredBin(binItem)}
                            onClick={() => setHoveredBin(binItem)}
                            title={`${binItem.shortName} · 玩家: ${binItem.count.toLocaleString()} · 占比: ${Math.round(binItem.percentage)}% · MMR: ${binItem.estimatedMmr}${friendsAtBin.length > 0 ? ` · 战友: ${friendsAtBin.map(f => f.name).join('、')}` : ''}`}
                            className="relative flex flex-col items-center justify-end h-full flex-1 max-w-[20px] sm:max-w-[24px] cursor-pointer group py-1"
                          >
                            {/* 当前聚焦选手的柱顶指示器（增加顶部留白，彻底解决汽包遮挡与显示不全） */}
                            {isPlayerBar && (
                              <div className="absolute -top-7 z-20 flex flex-col items-center pointer-events-none">
                                <span className={cn(
                                  "px-2 py-0.5 rounded-md font-bold text-[10px] whitespace-nowrap shadow-md",
                                  isDark ? "bg-sky-400 text-slate-950 font-black" : "bg-slate-900 text-white"
                                )}>
                                  {selectedPlayer?.name || '您在此'}
                                </span>
                                <div className={cn("w-1.5 h-1.5 rotate-45 -mt-0.5", isDark ? "bg-sky-400" : "bg-slate-900")} />
                              </div>
                            )}

                            {/* 其他战友圆点徽标 */}
                            {!isPlayerBar && friendsAtBin.length > 0 && (
                              <div className="absolute -top-6 z-10 flex items-center justify-center">
                                <span 
                                  className="w-4 h-4 rounded-full bg-slate-700 dark:bg-slate-600 text-white font-bold text-[9px] flex items-center justify-center shadow-xs"
                                  title={`战友: ${friendsAtBin.map(f => f.name).join('、')}`}
                                >
                                  {friendsAtBin.length}
                                </span>
                              </div>
                            )}

                            {/* 柱体本尊（以柔和色与黑灰对比为主） */}
                            <div
                              style={{ 
                                height: `${heightPercent}%`,
                                backgroundColor: isPlayerBar 
                                  ? (isDark ? '#38bdf8' : '#0f172a') 
                                  : isHovered 
                                    ? (isDark ? '#cbd5e1' : '#334155') 
                                    : (isDark ? (softColor.barDark || softColor.bar) : softColor.bar),
                              }}
                              className={cn(
                                "w-full rounded-t-xs transition-all duration-150 relative",
                                isPlayerBar && (isDark ? "ring-2 ring-sky-400 shadow-sm shadow-sky-500/30" : "ring-2 ring-slate-900 shadow-sm"),
                                isHovered && !isPlayerBar && (isDark ? "ring-1 ring-slate-400" : "ring-1 ring-slate-600")
                              )}
                            />
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>

              {/* 底部 8 个官方段位图标 */}
              <div className="absolute left-10 right-4 bottom-0 h-16 flex items-center justify-between border-t border-slate-200 pt-1">
                {tierGroups.map((group) => {
                  const isTierActive = (hoveredBin && hoveredBin.tier === group.tier) || (playerActiveBin && playerActiveBin.tier === group.tier);
                  return (
                    <div 
                      key={group.tier}
                      className={cn(
                        "flex flex-col items-center justify-center flex-1 transition-all cursor-pointer py-1 rounded-lg",
                        isTierActive ? "opacity-100" : "opacity-75 hover:opacity-100"
                      )}
                      onClick={() => {
                        const firstBin = group.bins[0];
                        if (firstBin) setHoveredBin(firstBin);
                      }}
                    >
                      <div className="w-8 h-8 sm:w-9 sm:h-9 relative flex items-center justify-center">
                        <img 
                          src={group.meta.badgeUrl} 
                          alt={group.meta.name}
                          className="w-full h-full object-contain"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <span 
                        className={cn(
                          "text-[10px] sm:text-[11px] font-bold tracking-tight mt-0.5",
                          isTierActive ? "text-slate-900" : "text-slate-500"
                        )}
                      >
                        {group.meta.name}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* 悬停时在大盘内弹出的白色信息框；鼠标移开时立即消失 */}
              {hoveredBin && (() => {
                const binIdx = distributionData.findIndex(d => d.bin === hoveredBin.bin);
                const rawLeft = binIdx >= 0 ? (binIdx / (distributionData.length - 1)) * 100 : 50;
                const clampedLeft = Math.max(26, Math.min(74, rawLeft));

                return (
                  <div 
                    className="absolute z-30 pointer-events-none transition-all duration-150 ease-out"
                    style={{
                      left: `${clampedLeft}%`,
                      top: '36%',
                      transform: 'translate(-50%, -50%)',
                    }}
                  >
                    <div className="bg-white/98 border border-slate-200/90 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 shadow-xl shadow-slate-900/10 flex items-center gap-3.5 min-w-[310px] max-w-sm">
                      {/* 左侧勋章立绘与星级 */}
                      <div className="w-14 h-14 relative shrink-0 flex items-center justify-center">
                        <img 
                          src={hoveredBin.badgeUrl} 
                          alt={hoveredBin.name}
                          className="w-full h-full object-contain"
                          referrerPolicy="no-referrer"
                        />
                        {hoveredBin.starUrl && (
                          <img 
                            src={hoveredBin.starUrl} 
                            alt="" 
                            className="absolute inset-0 w-full h-full object-contain"
                            referrerPolicy="no-referrer"
                          />
                        )}
                      </div>

                      {/* 右侧数据卡 */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
                            {hoveredBin.shortName}
                          </h4>
                          <span className="text-[10px] font-bold px-1.5 py-0.2 rounded font-mono bg-slate-100 text-slate-700">
                            {hoveredBin.estimatedMmr} MMR
                          </span>
                        </div>

                        {/* 三列数据 */}
                        <div className="grid grid-cols-3 gap-2 mt-2 pt-2 border-t border-slate-100 text-left">
                          <div>
                            <p className="text-[10px] text-slate-400">玩家</p>
                            <p className="text-xs font-bold text-slate-900 font-mono mt-0.5">
                              {hoveredBin.count.toLocaleString()}
                            </p>
                          </div>
                          <div>
                            <p className="text-[10px] text-slate-400">总玩家数的%</p>
                            <p className="text-xs font-bold text-slate-900 font-mono mt-0.5">
                              {Math.round(hoveredBin.percentage)}%
                            </p>
                          </div>
                          <div>
                            <p className="text-[10px] text-slate-400">百分等级范围</p>
                            <p className="text-xs font-bold text-emerald-600 font-mono mt-0.5">
                              {hoveredBin.percentileStart} - {hoveredBin.percentileEnd}
                            </p>
                          </div>
                        </div>

                        {/* 战友提示 */}
                        {squadByBinMap.has(hoveredBin.bin) && (
                          <div className="mt-2 pt-1.5 border-t border-slate-100 flex items-center gap-1 text-[11px] text-slate-700 font-medium">
                            <Users size={12} className="shrink-0 text-slate-500" />
                            <span className="truncate">
                              在榜战友: {squadByBinMap.get(hoveredBin.bin)!.map(f => f.name).join('、')}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })()}

            </div>
          </div>
        </div>

        {/* ========== 下方重点：所有已经登记战友的段位分布图与明细榜单 ========== */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-xs space-y-6">
          
          {/* 模块标题栏 */}
          <div className="flex items-center justify-between gap-4 flex-wrap pb-4 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2">
                <Users size={18} className="text-slate-700" />
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  已登记战友段位分布
                </h3>
                <span className="text-xs font-bold text-slate-600 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-full">
                  共 {squadMembers.length} 位战友
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                对比战友在全服天梯梯队中的位置，点击「在上方定位」可直接在柱状图中高亮对应分段
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap text-xs">
              <div className="bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">
                <span className="text-slate-500 mr-1.5">最高段位:</span>
                <span className="font-bold text-slate-900">
                  {squadTierStats[8].length > 0 ? `冠绝一世 (${squadTierStats[8].map(m => m.name).join('、')})` : '万古流芳'}
                </span>
              </div>
              <div className="bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">
                <span className="text-slate-500 mr-1.5">主力段位:</span>
                <span className="font-bold text-slate-900">万古流芳 ~ 传奇</span>
              </div>
            </div>
          </div>

          {/* 8 个段位统计概览卡片 */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
            {[8, 7, 6, 5, 4, 3, 2, 1].map(tier => {
              const meta = DOTA_TIERS_META[tier];
              const members = squadTierStats[tier] || [];
              const isSelectedTier = squadFilterTier === tier;
              return (
                <button
                  key={tier}
                  onClick={() => setSquadFilterTier(prev => prev === tier ? 'all' : tier)}
                  className={cn(
                    "p-2.5 rounded-xl border transition-all text-left flex flex-col justify-between cursor-pointer select-none",
                    isSelectedTier 
                      ? "bg-slate-900 text-white border-slate-900 shadow-xs" 
                      : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800"
                  )}
                >
                  <div className="flex items-center justify-between gap-1">
                    <img 
                      src={meta.badgeUrl} 
                      alt={meta.name} 
                      className="w-6 h-6 object-contain"
                    />
                    <span className={cn(
                      "text-sm font-black font-mono",
                      isSelectedTier ? "text-white" : members.length > 0 ? "text-slate-900" : "text-slate-400"
                    )}>
                      {members.length}
                    </span>
                  </div>
                  <div className="mt-2">
                    <p className={cn("text-xs font-bold truncate", isSelectedTier ? "text-white" : "text-slate-800")}>
                      {meta.name}
                    </p>
                    <p className={cn("text-[10px] truncate mt-0.5", isSelectedTier ? "text-slate-300" : "text-slate-400")}>
                      {members.length > 0 ? members.map(m => m.name).join('、') : '暂无'}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* 筛选与搜索控制器 */}
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs text-slate-500 mr-1">段位筛选:</span>
              <button
                onClick={() => setSquadFilterTier('all')}
                className={cn(
                  "px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer",
                  squadFilterTier === 'all' 
                    ? "bg-slate-900 text-white" 
                    : "bg-slate-100 text-slate-600 hover:text-slate-900"
                )}
              >
                全部 ({squadMembers.length})
              </button>
              {[8, 6, 5, 4, 3].map(t => {
                const count = (squadTierStats[t] || []).length;
                if (count === 0) return null;
                return (
                  <button
                    key={t}
                    onClick={() => setSquadFilterTier(t)}
                    className={cn(
                      "px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1",
                      squadFilterTier === t 
                        ? "bg-slate-900 text-white" 
                        : "bg-slate-100 text-slate-600 hover:text-slate-900"
                    )}
                  >
                    <span>{DOTA_TIERS_META[t].name}</span>
                    <span className="font-mono text-[11px] opacity-75">({count})</span>
                  </button>
                );
              })}
              {squadTierStats[0].length > 0 && (
                <button
                  onClick={() => setSquadFilterTier(0)}
                  className={cn(
                    "px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer",
                    squadFilterTier === 0 
                      ? "bg-slate-900 text-white" 
                      : "bg-slate-100 text-slate-600 hover:text-slate-900"
                  )}
                >
                  未定级 ({squadTierStats[0].length})
                </button>
              )}
            </div>

            <div className="relative w-full sm:w-60">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={squadSearchText}
                onChange={(e) => setSquadSearchText(e.target.value)}
                placeholder="搜索战友昵称或 ID..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-hidden focus:border-slate-400 transition-colors"
              />
            </div>
          </div>

          {/* 战友段位全员明细表格 */}
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white scrollbar-thin">
            <table className="w-full text-left min-w-[650px]">
              <thead>
                <tr className="text-[11px] font-bold text-slate-500 uppercase tracking-wider bg-slate-50/90 border-b border-slate-200">
                  <th className="px-4 py-3 whitespace-nowrap min-w-[160px]">战友 / 选手</th>
                  <th className="px-4 py-3 whitespace-nowrap min-w-[150px]">天梯勋章段位</th>
                  <th className="px-4 py-3 whitespace-nowrap min-w-[190px]">全服段位超越分位</th>
                  <th className="px-4 py-3 whitespace-nowrap min-w-[110px]">预估天梯分</th>
                  <th className="px-4 py-3 text-right whitespace-nowrap min-w-[100px]">大盘定位</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredSquadMembers.map((member) => {
                  const isSelected = member.id === selectedPlayerId;
                  const distInfo = getPlayerDistributionInfo(member.rank_tier);

                  return (
                    <tr 
                      key={member.id}
                      onClick={() => handleSelectSquadMember(member)}
                      className={cn(
                        "hover:bg-slate-50/80 cursor-pointer transition-colors",
                        isSelected && "bg-slate-50"
                      )}
                    >
                      {/* 战友选手 */}
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <img 
                            src={member.avatar || 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/invoker.png'} 
                            alt={member.name}
                            className="w-8 h-8 rounded-lg object-cover border border-slate-200 shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-slate-900 text-xs truncate max-w-[120px]">
                                {member.name}
                              </span>
                              {isSelected && (
                                <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-slate-900 text-white">
                                  聚焦
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-400 font-mono mt-0.5 truncate">
                              ID: {member.id}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* 天梯段位徽章 */}
                      <td className="px-4 py-3 whitespace-nowrap">
                        <DotaRankBadge 
                          rankTier={member.rank_tier} 
                          leaderboardRank={member.leaderboard_rank}
                          size="sm"
                          showText={true}
                          textClassName="text-xs font-bold text-slate-800"
                        />
                      </td>

                      {/* 全服超越百分比 */}
                      <td className="px-4 py-3 whitespace-nowrap">
                        {distInfo ? (
                          <div className="space-y-1 max-w-[160px]">
                            <div className="flex items-center justify-between text-xs font-mono">
                              <span className="text-slate-800 font-bold">
                                超越 {distInfo.percentileStart}%
                              </span>
                              <span className="text-[10px] text-slate-400">
                                前 {(100 - distInfo.percentileStart).toFixed(1)}%
                              </span>
                            </div>
                            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                              <div 
                                className="h-full rounded-full transition-all bg-slate-800"
                                style={{ width: `${distInfo.percentileStart}%` }}
                              />
                            </div>
                          </div>
                        ) : (
                          <span className="text-xs text-slate-400">
                            暂未定级
                          </span>
                        )}
                      </td>

                      {/* 预估天梯分 */}
                      <td className="px-4 py-3 whitespace-nowrap font-mono text-xs text-slate-700 font-medium">
                        {distInfo ? distInfo.estimatedMmr : '-'}
                      </td>

                      {/* 定位按钮 */}
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleFocusPlayerAndScroll(member);
                          }}
                          className={cn(
                            "px-2.5 py-1 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition-all cursor-pointer",
                            isSelected 
                              ? "bg-slate-900 text-white" 
                              : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                          )}
                        >
                          <Target size={12} />
                          <span>在上方定位</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

        </div>

      </div>
    </div>
  );
}
