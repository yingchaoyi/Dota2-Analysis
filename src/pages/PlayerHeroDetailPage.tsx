/**
 * @file PlayerHeroDetailPage.tsx
 * @description 单个选手的特定专属英雄深度绝活数据分析页面
 * 包含该英雄的生涯场次胜率、英雄天梯评分与全球百分位、KDA/GPM/XPM均值、以及近期该英雄比赛表现与胜负曲线
 */

import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'motion/react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, ReferenceLine
} from 'recharts';
import { 
  ArrowLeft, Trophy, Swords, Shield, Zap, Sparkles, 
  TrendingUp, TrendingDown, Target, HeartHandshake,
  Activity, ExternalLink, Calendar, Clock,
  Eye, ChevronLeft, ChevronRight, BarChart2, Flame, Award
} from 'lucide-react';
import { Friend, Hero, Match, WL } from '../types';
import { cn, formatDuration, formatTimeAgo, getRankName, getRankInfo, getHeroImageUrl, getLocalizedHeroName } from '../lib/dota-utils';
import DotaRankBadge from '../components/DotaRankBadge';
import HeroMasteryBadge from '../components/HeroMasteryBadge';
import { DEFAULT_FRIENDS } from '../data/friends';
import { getDotaConstants } from '../lib/dota-constants-cache';
import { useAppSettings } from '../context/AppSettingsContext';

/**
 * OpenDota 单英雄天梯评分与分段排名接口
 */
interface HeroRanking {
  hero_id: number;
  score: number;
  percent_rank: number;
}

/**
 * 选手单英雄深度绝活主页面组件
 */
export default function PlayerHeroDetailPage() {
  const { playerId, heroId } = useParams<{ playerId: string; heroId: string }>();
  const navigate = useNavigate();
  const { language } = useAppSettings();

  const [friend, setFriend] = useState<Friend | null>(null);
  const [playerInfo, setPlayerInfo] = useState<any>(null);
  const [heroes, setHeroes] = useState<Record<string | number, Hero>>(() => getDotaConstants().heroes as any);
  const [heroRankings, setHeroRankings] = useState<HeroRanking[]>([]);
  const [totals, setTotals] = useState<any[]>([]);
  const [wl, setWl] = useState<WL>({ win: 0, lose: 0 });
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  // 比赛列表分页状态
  const [matchPage, setMatchPage] = useState(0);
  const matchesPerPage = 15;

  // 战力/胜负走势图时间跨度
  const [chartRange, setChartRange] = useState<'all' | '20' | '50'>('all');

  // 1. 初始化并行拉取该选手的该英雄专属场次、胜负、累积均值与天梯评分
  useEffect(() => {
    async function loadData() {
      if (!playerId || !heroId) return;
      setLoading(true);
      try {
        const [
          friendsRes,
          playerRes,
          heroesRes,
          rankingsRes,
          totalsRes,
          wlRes,
          matchesRes
        ] = await Promise.all([
          axios.get('/api/friends').catch(() => ({ data: DEFAULT_FRIENDS })),
          axios.get(`/api/players/${playerId}`).catch(() => ({ data: null })),
          axios.get('/api/constants/heroes').catch(() => ({ data: getDotaConstants().heroes })),
          axios.get(`/api/players/${playerId}/rankings`).catch(() => ({ data: [] })),
          axios.get(`/api/players/${playerId}/totals`, { params: { hero_id: heroId } }).catch(() => ({ data: [] })),
          axios.get(`/api/players/${playerId}/wl`, { params: { hero_id: heroId } }).catch(() => ({ data: { win: 0, lose: 0 } })),
          axios.get(`/api/players/${playerId}/matches`, { params: { hero_id: heroId, limit: 500 } }).catch(() => ({ data: [] })),
        ]);

        const currentFriend = (friendsRes.data || []).find((f: Friend) => f.id === playerId) || {
          id: playerId,
          name: playerRes.data?.profile?.personaname || `Player ${playerId}`,
        };

        setFriend(currentFriend);
        setPlayerInfo(playerRes.data);
        if (heroesRes.data && Object.keys(heroesRes.data).length > 0) {
          setHeroes(heroesRes.data);
        }
        setHeroRankings(rankingsRes.data || []);
        setTotals(totalsRes.data || []);
        setWl(wlRes.data || { win: 0, lose: 0 });
        setMatches(matchesRes.data || []);
      } catch (err) {
        console.warn('Error fetching player hero detail, using fallback:', err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [playerId, heroId]);

  // 获取当前英雄的字典对象
  const currentHero = useMemo(() => {
    if (!heroId || !heroes) return null;
    return heroes[heroId] || null;
  }, [heroId, heroes]);

  // 获取当前选手在该英雄上的全球天梯评分排位
  const currentHeroRanking = useMemo(() => {
    if (!heroId || !heroRankings) return null;
    return heroRankings.find(r => r.hero_id === parseInt(heroId)) || null;
  }, [heroId, heroRankings]);

  /**
   * 汇总计算核心指标（KDA、GPM、XPM、伤害、参战、击杀死亡比）
   * 优先使用 totals 统计聚合值，缺失时回退至 matches 样本均值计算
   */
  const heroStats = useMemo(() => {
    const totalGames = (wl.win || 0) + (wl.lose || 0) || matches.length;
    const wins = wl.win || matches.filter(m => (m.player_slot < 128 ? m.radiant_win : !m.radiant_win)).length;
    const losses = totalGames - wins;
    const winRate = totalGames > 0 ? ((wins / totalGames) * 100).toFixed(1) : '0.0';

    const getFieldAvg = (field: string, fallbackKey?: keyof Match) => {
      const item = totals.find((t: any) => t.field === field);
      if (item && item.n > 0) {
        return item.sum / item.n;
      }
      if (fallbackKey && matches.length > 0) {
        const valid = matches.filter(m => m[fallbackKey] !== undefined && m[fallbackKey] !== null);
        if (valid.length > 0) {
          const sum = valid.reduce((acc, m) => acc + (Number(m[fallbackKey]) || 0), 0);
          return sum / valid.length;
        }
      }
      return 0;
    };

    const avgKills = getFieldAvg('kills', 'kills');
    const avgDeaths = getFieldAvg('deaths', 'deaths');
    const avgAssists = getFieldAvg('assists', 'assists');
    const avgGpm = getFieldAvg('gold_per_min', 'gold_per_min');
    const avgXpm = getFieldAvg('xp_per_min', 'xp_per_min');
    const avgLh = getFieldAvg('last_hits', 'last_hits');
    const avgDn = getFieldAvg('denies', 'denies');
    const avgHeroDmg = getFieldAvg('hero_damage', 'hero_damage');
    const avgTowerDmg = getFieldAvg('tower_damage', 'tower_damage');
    const avgHealing = getFieldAvg('hero_healing', 'hero_healing');

    const totalKills = avgKills * totalGames;
    const totalDeaths = avgDeaths * totalGames;
    const totalAssists = avgAssists * totalGames;
    const kdRatio = totalDeaths > 0 ? (totalKills / totalDeaths).toFixed(2) : totalKills.toFixed(2);
    const kdaRatio = totalDeaths > 0 ? ((totalKills + totalAssists) / totalDeaths).toFixed(2) : (totalKills + totalAssists).toFixed(2);

    // Hero MMR / Score
    const heroScore = currentHeroRanking ? Math.floor(currentHeroRanking.score) : null;
    const heroPercentRank = currentHeroRanking ? (currentHeroRanking.percent_rank * 100).toFixed(1) : null;

    // Highest records
    let maxKills = 0;
    let maxGpm = 0;
    let maxDamage = 0;
    matches.forEach(m => {
      if (m.kills && m.kills > maxKills) maxKills = m.kills;
      if (m.gold_per_min && m.gold_per_min > maxGpm) maxGpm = m.gold_per_min;
      if (m.hero_damage && m.hero_damage > maxDamage) maxDamage = m.hero_damage;
    });

    return {
      totalGames,
      wins,
      losses,
      winRate,
      kdRatio,
      kdaRatio,
      heroScore,
      heroPercentRank,
      avgKills: avgKills.toFixed(1),
      avgDeaths: avgDeaths.toFixed(1),
      avgAssists: avgAssists.toFixed(1),
      avgGpm: Math.round(avgGpm),
      avgXpm: Math.round(avgXpm),
      avgLh: Math.round(avgLh),
      avgDn: Math.round(avgDn),
      avgHeroDmg: Math.round(avgHeroDmg),
      avgTowerDmg: Math.round(avgTowerDmg),
      avgHealing: Math.round(avgHealing),
      maxKills,
      maxGpm,
      maxDamage,
    };
  }, [wl, totals, matches, currentHeroRanking]);

  // 计算该玩家使用此英雄的场均终局等级 (1-30)
  const avgEndGameLevel = useMemo(() => {
    if (!matches || matches.length === 0) return null;
    const matchesWithLevel = matches.filter((m: any) => typeof m.level === 'number' && m.level > 0);
    if (matchesWithLevel.length === 0) return null;
    const sum = matchesWithLevel.reduce((acc: number, m: any) => acc + m.level, 0);
    return (sum / matchesWithLevel.length).toFixed(1);
  }, [matches]);

  // MMR Trend Chart Data computation
  const chartData = useMemo(() => {
    if (!matches || matches.length === 0) return [];

    // Sort chronologically (earliest to latest)
    const sorted = [...matches].sort((a, b) => a.start_time - b.start_time);
    
    // Filter range if specified
    const filtered = chartRange === '20' 
      ? sorted.slice(-20) 
      : chartRange === '50' 
        ? sorted.slice(-50) 
        : sorted;

    // Anchor baseline rating: use hero ranking score or 4000 baseline
    const baseScore = currentHeroRanking?.score ? Math.round(currentHeroRanking.score) : 4000;
    
    // Calculate simulated cumulative MMR progression
    let netScore = 0;
    const deltas: number[] = [];
    filtered.forEach(m => {
      const isRadiant = m.player_slot < 128;
      const isWin = isRadiant ? m.radiant_win : !m.radiant_win;
      const delta = isWin ? 25 : -25;
      netScore += delta;
      deltas.push(delta);
    });

    // Start point calibrated to end up at baseScore
    let runningMmr = baseScore - netScore;

    return filtered.map((m, idx) => {
      const isRadiant = m.player_slot < 128;
      const isWin = isRadiant ? m.radiant_win : !m.radiant_win;
      const delta = isWin ? 25 : -25;
      runningMmr += delta;

      const dateStr = new Date(m.start_time * 1000).toLocaleDateString('zh-CN', {
        month: 'numeric',
        day: 'numeric',
      });

      const kills = m.kills || 0;
      const deaths = m.deaths || 0;
      const assists = m.assists || 0;
      const kda = deaths > 0 ? ((kills + assists) / deaths).toFixed(1) : (kills + assists).toFixed(1);

      return {
        matchId: m.match_id,
        index: idx + 1,
        date: dateStr,
        fullDate: new Date(m.start_time * 1000).toLocaleDateString('zh-CN', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }),
        isWin,
        resultText: isWin ? '胜利' : '失败',
        mmr: runningMmr,
        kda,
        kills,
        deaths,
        assists,
        gpm: m.gold_per_min || 0,
        xpm: m.xp_per_min || 0,
        damage: m.hero_damage || 0,
      };
    });
  }, [matches, chartRange, currentHeroRanking]);

  // Paginated matches
  const paginatedMatches = useMemo(() => {
    const start = matchPage * matchesPerPage;
    return matches.slice(start, start + matchesPerPage);
  }, [matches, matchPage]);

  const totalPages = Math.ceil(matches.length / matchesPerPage);

  const getAttrColor = (attr?: string) => {
    switch (attr) {
      case 'str': return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'agi': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'int': return 'bg-sky-50 text-sky-700 border-sky-200';
      case 'all': return 'bg-purple-50 text-purple-700 border-purple-200';
      default: return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const getAttrLabel = (attr?: string) => {
    switch (attr) {
      case 'str': return '力量 (Strength)';
      case 'agi': return '敏捷 (Agility)';
      case 'int': return '智力 (Intelligence)';
      case 'all': return '全才 (Universal)';
      default: return '核心';
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin mb-4" />
        <p className="text-slate-500 font-medium text-sm">正在加载英雄深度战绩数据...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 animate-fadeIn">
      {/* Top Breadcrumb & Return navigation */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-2 text-xs text-slate-500 font-medium flex-wrap">
          <Link to={`/${playerId}`} className="hover:text-slate-900 transition-colors flex items-center gap-1">
            <ChevronLeft size={14} />
            <span>个人仪表盘</span>
          </Link>
          <span className="text-slate-300">/</span>
          <Link 
            to={`/player/${playerId}/heroes`} 
            className="hover:text-indigo-600 font-semibold text-slate-600 transition-colors flex items-center gap-1"
          >
            <BarChart2 size={12} className="text-indigo-500" />
            <span>全英雄战绩</span>
          </Link>
          <span className="text-slate-300">/</span>
          <span className="text-slate-700 font-semibold">{friend?.name}</span>
          <span className="text-slate-300">/</span>
          <span className="text-slate-900 font-bold">{getLocalizedHeroName(heroId, currentHero, language)}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate(`/player/${playerId}/heroes`)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100/80 text-xs font-bold text-emerald-800 shadow-2xs transition-all"
            title="返回该玩家全英雄战绩详情页"
          >
            <BarChart2 size={13} className="text-emerald-600" />
            返回全英雄战绩
          </button>
          <button
            onClick={() => navigate(`/${playerId}`)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 shadow-2xs transition-all"
          >
            <ArrowLeft size={13} />
            返回个人主页
          </button>
        </div>
      </div>

      {/* Hero & Player Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-4 sm:p-6 md:p-8 relative overflow-hidden">
        {/* Subtle decorative background glow */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-slate-100 rounded-full blur-3xl opacity-60 pointer-events-none" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-4 sm:gap-5">
            {/* Hero Large Avatar */}
            <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-slate-200 bg-slate-900 flex-shrink-0 shadow-md group relative">
              <img 
                src={getHeroImageUrl(currentHero?.img || currentHero?.name)} 
                alt={getLocalizedHeroName(heroId, currentHero, language)}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
            </div>

            {/* Hero Information */}
            <div className="space-y-1.5 sm:space-y-2 min-w-0">
              <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
                <h1 className="text-xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  {getLocalizedHeroName(heroId, currentHero, language)}
                </h1>
                <span className="text-xs text-slate-400 font-mono">
                  {currentHero?.name?.replace('npc_dota_hero_', '')}
                </span>
              </div>

              {/* Tags & Attribute badges */}
              <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                <span className={cn("text-[11px] font-bold px-2 sm:px-2.5 py-0.5 rounded-md border", getAttrColor(currentHero?.primary_attr))}>
                  {getAttrLabel(currentHero?.primary_attr)}
                </span>
                <span className="text-[11px] font-medium px-2 sm:px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200">
                  {currentHero?.attack_type === 'Melee' ? '近战 (Melee)' : '远程 (Ranged)'}
                </span>
                {currentHero?.roles?.slice(0, 3).map((r, i) => (
                  <span key={i} className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-50 text-slate-500 border border-slate-200/60">
                    {r}
                  </span>
                ))}
              </div>

              {/* Player connection badge */}
              <div className="flex items-center gap-2 text-xs text-slate-500 pt-0.5 sm:pt-1 flex-wrap">
                <span className="text-[11px]">战友档案：</span>
                <span className="font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded text-[11px]">
                  {friend?.name}
                </span>
                {playerInfo?.rank_tier && (
                  <button 
                    onClick={() => navigate(`/rank-distribution?playerId=${playerId}`)}
                    className="inline-flex items-center bg-slate-100 hover:bg-slate-200 px-1.5 py-0.5 rounded-lg border border-slate-200/60 transition-colors cursor-pointer"
                    title="点击查看官方天梯全服段位分布及战友分布图"
                  >
                    <DotaRankBadge 
                      rankTier={playerInfo?.rank_tier} 
                      leaderboardRank={playerInfo?.leaderboard_rank}
                      size="xs" 
                      showText={true}
                      textClassName="text-[10px]"
                    />
                  </button>
                )}
                <span className="text-slate-400 text-[10px] font-mono">(ID: {playerId})</span>
              </div>
            </div>
          </div>

          {/* Quick High-Level Highlight Pills (Fully Mobile Responsive) */}
          <div className="flex flex-col items-stretch md:items-end justify-between w-full md:w-auto gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
            {/* Top row: Hero Mastery Badge + MMR Score (never squeezed) */}
            <div className="flex items-center justify-between md:justify-end gap-3 sm:gap-4 bg-slate-50/70 md:bg-transparent p-3 md:p-0 rounded-xl md:rounded-none border border-slate-200/60 md:border-0">
              {/* 英雄修行等级勋章（大号展示于天梯分 6568 左侧） */}
              <HeroMasteryBadge 
                games={heroStats.totalGames} 
                win={heroStats.wins} 
                heroId={heroId}
                playerId={playerId}
                size="xl" 
                showTierName={true}
                avgEndGameLevel={avgEndGameLevel}
              />

              {heroStats.heroScore && (
                <div className="text-right shrink-0">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">英雄天梯评分 (MMR)</span>
                  <div className="flex items-baseline justify-end gap-1.5 mt-0.5">
                    <span className="text-2xl sm:text-3xl font-black text-emerald-600 tracking-tight">{heroStats.heroScore}</span>
                    <span className="text-xs font-bold text-slate-500">MMR</span>
                  </div>
                  {heroStats.heroPercentRank && (
                    <span className="inline-block text-[10px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 whitespace-nowrap mt-0.5">
                      超越全服 {heroStats.heroPercentRank}% 玩家
                    </span>
                  )}
                </div>
              )}
            </div>
            
            {/* Bottom row on mobile: 胜率 and 总场次 pills in balanced 2-column grid */}
            <div className="grid grid-cols-2 md:flex items-center gap-2 w-full md:w-auto">
              <div className="px-3 py-2 md:py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-center flex-1 md:flex-initial">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">胜率</span>
                <span className={cn(
                  "text-sm font-black whitespace-nowrap",
                  parseFloat(heroStats.winRate) >= 55 ? "text-emerald-600" : parseFloat(heroStats.winRate) <= 45 ? "text-rose-600" : "text-slate-800"
                )}>
                  {heroStats.winRate}%
                </span>
              </div>
              <div className="px-3 py-2 md:py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-center flex-1 md:flex-initial">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">总场次</span>
                <span className="text-sm font-black text-slate-800 whitespace-nowrap">{heroStats.totalGames} 场</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 13-Metric Hero Stats Grid Table */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-5 bg-slate-900 rounded-full shrink-0" />
            <h2 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
              英雄综合数据表 (Hero Statistics)
            </h2>
          </div>
          <span className="text-xs text-slate-400">基于近 {heroStats.totalGames} 场有效对局统计</span>
        </div>

        {/* 13 Key Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3 sm:gap-4">
          {/* 1. 总场次 */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:border-slate-300 transition-colors">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">1. 总场次</span>
            <div className="text-xl font-black text-slate-900 tracking-tight">{heroStats.totalGames} <span className="text-xs font-normal text-slate-400">G</span></div>
            <div className="text-[10px] text-slate-500 mt-1">{heroStats.wins} 胜 {heroStats.losses} 负</div>
          </div>

          {/* 2. 胜率 */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:border-slate-300 transition-colors">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">2. 胜率</span>
            <div className={cn(
              "text-xl font-black tracking-tight",
              parseFloat(heroStats.winRate) >= 55 ? "text-emerald-600" : parseFloat(heroStats.winRate) <= 45 ? "text-rose-600" : "text-slate-800"
            )}>
              {heroStats.winRate}%
            </div>
            <div className="w-full bg-slate-100 h-1 rounded-full mt-2 overflow-hidden">
              <div 
                className={cn("h-full", parseFloat(heroStats.winRate) >= 50 ? "bg-emerald-500" : "bg-rose-500")}
                style={{ width: `${Math.min(100, Math.max(0, parseFloat(heroStats.winRate)))}%` }}
              />
            </div>
          </div>

          {/* 3. KD / KDA */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:border-slate-300 transition-colors">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">3. KD / KDA</span>
            <div className="text-xl font-black text-slate-900 tracking-tight">{heroStats.kdRatio} <span className="text-xs font-normal text-slate-400">KD</span></div>
            <div className="text-[10px] text-emerald-600 font-semibold mt-1">KDA: {heroStats.kdaRatio}</div>
          </div>

          {/* 4. MMR */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:border-slate-300 transition-colors">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">4. 英雄 MMR</span>
            <div className="text-xl font-black text-emerald-600 tracking-tight">
              {heroStats.heroScore ? `${heroStats.heroScore}` : '--'}
            </div>
            <div className="text-[10px] text-slate-500 mt-1">
              {heroStats.heroPercentRank ? `前 ${ (100 - parseFloat(heroStats.heroPercentRank)).toFixed(1) }%` : '排位评级中'}
            </div>
          </div>

          {/* 5. 场均击杀 */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:border-slate-300 transition-colors">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">5. 场均击杀</span>
            <div className="text-xl font-black text-slate-900 tracking-tight">{heroStats.avgKills}</div>
            <div className="text-[10px] text-slate-400 mt-1">最高单场: {heroStats.maxKills}</div>
          </div>

          {/* 6. 场均死亡 */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:border-slate-300 transition-colors">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">6. 场均死亡</span>
            <div className="text-xl font-black text-slate-900 tracking-tight">{heroStats.avgDeaths}</div>
            <div className="text-[10px] text-slate-400 mt-1">场均阵亡次数</div>
          </div>

          {/* 7. 场均主动 / 助攻 */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:border-slate-300 transition-colors">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">7. 场均助攻(主动)</span>
            <div className="text-xl font-black text-slate-900 tracking-tight">{heroStats.avgAssists}</div>
            <div className="text-[10px] text-slate-400 mt-1">参战支援贡献</div>
          </div>

          {/* 8. 场均GPM */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:border-slate-300 transition-colors">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">8. 场均 GPM</span>
            <div className="text-xl font-black text-amber-600 tracking-tight">{heroStats.avgGpm}</div>
            <div className="text-[10px] text-slate-400 mt-1">每分钟金钱 (最高: {heroStats.maxGpm})</div>
          </div>

          {/* 9. 场均XPM */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:border-slate-300 transition-colors">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">9. 场均 XPM</span>
            <div className="text-xl font-black text-indigo-600 tracking-tight">{heroStats.avgXpm}</div>
            <div className="text-[10px] text-slate-400 mt-1">每分钟经验值获取</div>
          </div>

          {/* 10. 场均正反补 */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:border-slate-300 transition-colors">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">10. 场均正反补</span>
            <div className="text-xl font-black text-slate-900 tracking-tight">
              {heroStats.avgLh} <span className="text-xs text-slate-400 font-normal">/ {heroStats.avgDn}</span>
            </div>
            <div className="text-[10px] text-slate-400 mt-1">正补(LH) / 反补(DN)</div>
          </div>

          {/* 11. 场均伤害 */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:border-slate-300 transition-colors">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">11. 场均伤害</span>
            <div className="text-xl font-black text-rose-600 tracking-tight">
              {heroStats.avgHeroDmg.toLocaleString()}
            </div>
            <div className="text-[10px] text-slate-400 mt-1">对英雄造成伤害</div>
          </div>

          {/* 12. 场均治疗 */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:border-slate-300 transition-colors">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">12. 场均治疗</span>
            <div className="text-xl font-black text-teal-600 tracking-tight">
              {heroStats.avgHealing.toLocaleString()}
            </div>
            <div className="text-[10px] text-slate-400 mt-1">队友与自身生命恢复</div>
          </div>

          {/* 13. 场均建筑伤害 */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:border-slate-300 transition-colors col-span-2 sm:col-span-1 lg:col-span-2 xl:col-span-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">13. 场均建筑伤害</span>
            <div className="text-xl font-black text-amber-700 tracking-tight">
              {heroStats.avgTowerDmg.toLocaleString()}
            </div>
            <div className="text-[10px] text-slate-400 mt-1">防御塔与基地推塔伤害</div>
          </div>
        </div>
      </div>

      {/* MMR 趋势图 (MMR Trend Chart) */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-7 shadow-sm space-y-5 sm:space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <TrendingUp size={18} className="text-emerald-600 shrink-0" />
              <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
                玩家该英雄 MMR 趋势图 (MMR Trajectory)
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              按时间顺序追踪该英雄在天梯/匹配中的胜负演进与 MMR 变动轨迹
            </p>
          </div>

          {/* Range Controls */}
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs max-w-full">
            <button
              onClick={() => setChartRange('all')}
              className={cn(
                "px-3 py-1 rounded-lg font-medium transition-all",
                chartRange === 'all' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
              )}
            >
              全部对局 ({matches.length})
            </button>
            {matches.length > 20 && (
              <button
                onClick={() => setChartRange('20')}
                className={cn(
                  "px-3 py-1 rounded-lg font-medium transition-all",
                  chartRange === '20' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
                )}
              >
                近 20 场
              </button>
            )}
            {matches.length > 50 && (
              <button
                onClick={() => setChartRange('50')}
                className={cn(
                  "px-3 py-1 rounded-lg font-medium transition-all",
                  chartRange === '50' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
                )}
              >
                近 50 场
              </button>
            )}
          </div>
        </div>

        {/* Chart Visualization */}
        {chartData.length > 0 ? (
          <div className="h-[280px] sm:h-[320px] w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 15, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="heroMmrGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis 
                  dataKey="date" 
                  stroke="#94a3b8" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={{ stroke: '#e2e8f0' }} 
                />
                <YAxis 
                  stroke="#94a3b8" 
                  fontSize={10} 
                  domain={['dataMin - 100', 'dataMax + 100']}
                  tickLine={false} 
                  axisLine={false}
                  tickFormatter={(val) => `${Math.round(val)}`}
                />
                <Tooltip 
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-white/95 backdrop-blur-sm border border-slate-200 rounded-xl p-3.5 shadow-xl text-xs space-y-1.5 min-w-[170px]">
                          <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                            <span className="font-bold text-slate-700">第 {data.index} 场</span>
                            <span className={cn(
                              "font-bold px-1.5 py-0.5 rounded text-[10px]",
                              data.isWin ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"
                            )}>
                              {data.resultText}
                            </span>
                          </div>
                          <div className="text-slate-500 text-[11px]">{data.fullDate}</div>
                          <div className="flex justify-between items-center pt-1 font-semibold">
                            <span className="text-slate-500">MMR 评分：</span>
                            <span className="text-emerald-600 font-bold text-sm font-mono">{data.mmr}</span>
                          </div>
                          <div className="flex justify-between items-center text-slate-600">
                            <span>KDA 战绩：</span>
                            <span className="font-mono font-medium">{data.kills}/{data.deaths}/{data.assists} ({data.kda})</span>
                          </div>
                          {data.gpm > 0 && (
                            <div className="flex justify-between items-center text-slate-500 text-[11px]">
                              <span>GPM / XPM：</span>
                              <span className="font-mono">{data.gpm} / {data.xpm}</span>
                            </div>
                          )}
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="mmr" 
                  stroke="#10b981" 
                  strokeWidth={2.5} 
                  fillOpacity={1} 
                  fill="url(#heroMmrGradient)"
                  dot={({ cx, cy, payload }) => (
                    <circle
                      key={payload.matchId}
                      cx={cx}
                      cy={cy}
                      r={3.5}
                      className={cn(
                        "transition-transform hover:scale-150 stroke-white stroke-2",
                        payload.isWin ? "fill-emerald-500" : "fill-rose-500"
                      )}
                    />
                  )}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-48 flex flex-col items-center justify-center text-slate-400 bg-slate-50 rounded-xl border border-dashed border-slate-200">
            <BarChart2 size={32} className="mb-2 opacity-50" />
            <p className="text-xs">暂无充足的比赛数据生成 MMR 趋势图</p>
          </div>
        )}
      </div>

      {/* 比赛战绩列表 (All Match Records List for this Hero) */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm space-y-0">
        <div className="p-5 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-slate-50/50">
          <div>
            <h3 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <Award size={18} className="text-slate-700" />
              该英雄全部比赛战绩列表 ({matches.length} 场)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">按比赛时间从近到远倒序排列</p>
          </div>

          <div className="text-xs text-slate-400">
            第 {matchPage + 1} / {totalPages || 1} 页
          </div>
        </div>

        {/* Matches Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse min-w-[680px]">
            <thead className="bg-slate-50/80 text-slate-500 border-b border-slate-100 font-semibold">
              <tr>
                <th className="px-5 py-3">对局结果</th>
                <th className="px-4 py-3">比赛 ID & 模式</th>
                <th className="px-4 py-3">时长 & 时间</th>
                <th className="px-4 py-3 text-center">K / D / A</th>
                <th className="px-4 py-3 text-center">GPM / XPM</th>
                <th className="px-4 py-3 text-center">正反补</th>
                <th className="px-4 py-3 text-right">伤害 / 建筑 / 治疗</th>
                <th className="px-4 py-3 text-center">分段</th>
                <th className="px-5 py-3 text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginatedMatches.map((match) => {
                const isRadiant = match.player_slot < 128;
                const isWin = isRadiant ? match.radiant_win : !match.radiant_win;
                const kda = match.deaths > 0 
                  ? (((match.kills || 0) + (match.assists || 0)) / match.deaths).toFixed(1) 
                  : ((match.kills || 0) + (match.assists || 0)).toFixed(1);

                return (
                  <tr key={match.match_id} className="hover:bg-slate-50/80 transition-colors group">
                    {/* Outcome */}
                    <td className="px-5 py-3.5 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className={cn(
                          "w-2 h-2 rounded-full flex-shrink-0",
                          isWin ? "bg-emerald-500 shadow-sm shadow-emerald-500/50" : "bg-rose-500 shadow-sm shadow-rose-500/50"
                        )} />
                        <span className={cn(
                          "font-bold text-xs",
                          isWin ? "text-emerald-700" : "text-rose-700"
                        )}>
                          {isWin ? '胜利 (Win)' : '失败 (Loss)'}
                        </span>
                      </div>
                    </td>

                    {/* Match ID & Mode */}
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <div className="font-mono text-slate-800 font-semibold">{match.match_id}</div>
                      <div className="text-[10px] text-slate-400">
                        {match.lobby_type === 7 ? '天梯匹配' : match.lobby_type === 0 ? '普通匹配' : '全英雄选择'}
                      </div>
                    </td>

                    {/* Duration & Time */}
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <div className="text-slate-800 font-medium">{formatDuration(match.duration)}</div>
                      <div className="text-[10px] text-slate-400">{formatTimeAgo(match.start_time)}</div>
                    </td>

                    {/* KDA */}
                    <td className="px-4 py-3.5 text-center whitespace-nowrap">
                      <div className="font-mono font-bold text-slate-800">
                        <span className="text-emerald-600">{match.kills || 0}</span> / <span className="text-rose-600">{match.deaths || 0}</span> / <span className="text-slate-500">{match.assists || 0}</span>
                      </div>
                      <div className="text-[10px] text-slate-400 font-medium mt-0.5">KDA: {kda}</div>
                    </td>

                    {/* GPM / XPM */}
                    <td className="px-4 py-3.5 text-center whitespace-nowrap font-mono">
                      <div className="text-slate-800">
                        <span className="text-amber-600 font-semibold">{match.gold_per_min || '--'}</span>
                        <span className="text-slate-300 mx-1">/</span>
                        <span className="text-indigo-600 font-semibold">{match.xp_per_min || '--'}</span>
                      </div>
                      <div className="text-[9px] text-slate-400">GPM / XPM</div>
                    </td>

                    {/* CS (Last hits / Denies) */}
                    <td className="px-4 py-3.5 text-center whitespace-nowrap font-mono text-slate-700">
                      <div>{match.last_hits || 0} <span className="text-slate-400 font-normal">/ {match.denies || 0}</span></div>
                    </td>

                    {/* Damage stats */}
                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      <div className="text-rose-600 font-medium font-mono text-[11px]">
                        {match.hero_damage ? match.hero_damage.toLocaleString() : '--'}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono">
                        塔: {match.tower_damage ? match.tower_damage.toLocaleString() : '0'} | 疗: {match.hero_healing ? match.hero_healing.toLocaleString() : '0'}
                      </div>
                    </td>

                    {/* Average Rank */}
                    <td className="px-4 py-3.5 text-center whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-slate-50 border border-slate-200/80">
                        <DotaRankBadge 
                          rankTier={match.average_rank || match.skill} 
                          size="xs" 
                          showText={false}
                        />
                        <span className="text-[10px] font-medium text-slate-700 dark:text-slate-300">
                          {(() => {
                            const rank = getRankInfo(match.average_rank || match.skill);
                            return language === 'en' ? rank.enName : rank.shortName;
                          })()}
                        </span>
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          to={`/match/${match.match_id}`}
                          className="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-[11px] transition-colors"
                        >
                          比赛详情
                        </Link>
                        <Link
                          to={`/ward-analysis/${match.match_id}`}
                          className="p-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors"
                          title="眼位热力分析"
                        >
                          <Eye size={14} />
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {matches.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-6 py-12 text-center text-slate-400">
                    该玩家暂无使用该英雄的比赛记录
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        {totalPages > 1 && (
          <div className="p-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/50">
            <button
              onClick={() => setMatchPage(p => Math.max(0, p - 1))}
              disabled={matchPage === 0}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition-colors"
            >
              <ChevronLeft size={14} />
              上一页
            </button>

            <span className="text-xs text-slate-500">
              第 {matchPage + 1} / {totalPages} 页 (共 {matches.length} 场)
            </span>

            <button
              onClick={() => setMatchPage(p => Math.min(totalPages - 1, p + 1))}
              disabled={matchPage >= totalPages - 1}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition-colors"
            >
              下一页
              <ChevronRight size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
