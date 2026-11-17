/**
 * @file PlayerAllHeroesPage.tsx
 * @description 玩家全英雄详细战绩一览页面
 * 聚合展示该玩家生涯所有英雄的出场场次、胜场负场、胜率走势、天梯战力评分 (MMR Score)、
 * 同阵营配合胜率与敌对对阵胜率，支持属性筛选、场次过滤、多维排序与单英雄战绩一键下钻
 */

import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, Search, Filter, Trophy, Swords, Shield, Zap, Sparkles, 
  TrendingUp, TrendingDown, Target, HeartHandshake,
  Activity, ExternalLink, Calendar, Clock,
  Eye, ChevronLeft, ChevronRight, BarChart2, Flame, Award, LayoutGrid, Table, ArrowUpDown, ChevronDown
} from 'lucide-react';
import { Friend, Hero, Match, WL } from '../types';
import { cn, formatDuration, formatTimeAgo, getRankName, getRankInfo, getHeroImageUrl, getLocalizedHeroName, getHeroChineseName } from '../lib/dota-utils';
import DotaRankBadge from '../components/DotaRankBadge';
import HeroMasteryBadge from '../components/HeroMasteryBadge';
import { useAppSettings } from '../context/AppSettingsContext';

/**
 * OpenDota /api/players/:id/heroes 原始数据结构
 */
interface PlayerHeroRecord {
  hero_id: number;
  last_played: number;
  games: number;
  win: number;
  with_games: number;
  with_win: number;
  against_games: number;
  against_win: number;
}

/**
 * OpenDota /api/players/:id/rankings 英雄天梯评分
 */
interface HeroRanking {
  hero_id: number;
  score: number;
  percent_rank: number;
}

/**
 * 英雄属性配置
 */
const ATTR_CONFIG: Record<string, { label: string; color: string; bg: string; border: string }> = {
  str: { label: '力量', color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-200' },
  agi: { label: '敏捷', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' },
  int: { label: '智力', color: 'text-sky-600', bg: 'bg-sky-50', border: 'border-sky-200' },
  all: { label: '全属性', color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' },
};

export default function PlayerAllHeroesPage() {
  const { playerId } = useParams<{ playerId: string }>();
  const navigate = useNavigate();
  const { language } = useAppSettings();

  const [friend, setFriend] = useState<Friend | null>(null);
  const [playerInfo, setPlayerInfo] = useState<any>(null);
  const [heroesDict, setHeroesDict] = useState<Record<string | number, Hero>>({});
  const [heroRecords, setHeroRecords] = useState<PlayerHeroRecord[]>([]);
  const [rankings, setRankings] = useState<HeroRanking[]>([]);
  const [recentMatches, setRecentMatches] = useState<Match[]>([]);
  const [wl, setWl] = useState<WL>({ win: 0, lose: 0 });
  const [loading, setLoading] = useState(true);

  // 筛选与排序状态
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAttr, setSelectedAttr] = useState<'all' | 'str' | 'agi' | 'int' | 'all_attr'>('all');
  const [minGamesFilter, setMinGamesFilter] = useState<number>(0);
  const [sortKey, setSortKey] = useState<'games' | 'winrate' | 'score' | 'last_played' | 'win'>('games');
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');

  // 分页状态 (针对表格)
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 20;

  useEffect(() => {
    async function loadData() {
      if (!playerId) return;
      setLoading(true);
      try {
        const [
          friendsRes,
          playerRes,
          heroesDictRes,
          playerHeroesRes,
          rankingsRes,
          matchesRes,
          wlRes
        ] = await Promise.all([
          axios.get('/api/friends').catch(() => ({ data: [] })),
          axios.get(`/api/players/${playerId}`).catch(() => ({ data: null })),
          axios.get('/api/constants/heroes').catch(() => ({ data: {} })),
          axios.get(`/api/players/${playerId}/heroes`).catch(() => ({ data: [] })),
          axios.get(`/api/players/${playerId}/rankings`).catch(() => ({ data: [] })),
          axios.get(`/api/players/${playerId}/matches?limit=100`).catch(() => ({ data: [] })),
          axios.get(`/api/players/${playerId}/wl`).catch(() => ({ data: { win: 0, lose: 0 } })),
        ]);

        if (Array.isArray(friendsRes.data)) {
          const matched = friendsRes.data.find((f: Friend) => f.id === playerId);
          if (matched) setFriend(matched);
        }
        setPlayerInfo(playerRes.data);
        setHeroesDict(heroesDictRes.data || {});
        setHeroRecords(Array.isArray(playerHeroesRes.data) ? playerHeroesRes.data : []);
        setRankings(Array.isArray(rankingsRes.data) ? rankingsRes.data : []);
        setRecentMatches(Array.isArray(matchesRes.data) ? matchesRes.data : []);
        if (wlRes.data) setWl(wlRes.data);
      } catch (err) {
        console.error('Failed to load player all heroes data', err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [playerId]);

  // 构建天梯评分映射表
  const rankingMap = useMemo(() => {
    const map = new Map<number, HeroRanking>();
    for (const r of rankings) {
      map.set(Number(r.hero_id), r);
    }
    return map;
  }, [rankings]);

  // 构建整合后的全英雄聚合列表
  const consolidatedHeroes = useMemo(() => {
    // 首先以 heroRecords 为基准
    const recordsMap = new Map<number, PlayerHeroRecord>();
    for (const r of heroRecords) {
      recordsMap.set(Number(r.hero_id), r);
    }

    // 同时补充字典中存在但未游玩过的英雄，保证 126+ 全英雄皆可检阅
    const allHeroIds = new Set<number>();
    for (const r of heroRecords) {
      allHeroIds.add(Number(r.hero_id));
    }
    for (const idStr of Object.keys(heroesDict)) {
      allHeroIds.add(Number(idStr));
    }

    const list = Array.from(allHeroIds).map(hid => {
      const record = recordsMap.get(hid);
      const hero = heroesDict[hid] || null;
      const rank = rankingMap.get(hid);

      const games = record?.games || 0;
      const win = record?.win || 0;
      const loss = Math.max(0, games - win);
      const winrate = games > 0 ? (win / games) * 100 : 0;

      const with_games = record?.with_games || 0;
      const with_win = record?.with_win || 0;
      const with_winrate = with_games > 0 ? (with_win / with_games) * 100 : 0;

      const against_games = record?.against_games || 0;
      const against_win = record?.against_win || 0;
      const against_winrate = against_games > 0 ? (against_win / against_games) * 100 : 0;

      return {
        hero_id: hid,
        hero,
        localized_name: getLocalizedHeroName(hid, hero, language),
        name: hero?.name || '',
        primary_attr: hero?.primary_attr || 'str',
        roles: hero?.roles || [],
        games,
        win,
        loss,
        winrate,
        with_games,
        with_win,
        with_winrate,
        against_games,
        against_win,
        against_winrate,
        last_played: record?.last_played || 0,
        score: rank?.score || 0,
        percent_rank: rank?.percent_rank || 0,
      };
    });

    return list;
  }, [heroRecords, heroesDict, rankingMap, language]);

  // 顶层汇总关键数据卡片
  const summaryMetrics = useMemo(() => {
    const playedList = consolidatedHeroes.filter(h => h.games > 0);
    const totalPlayed = playedList.length;
    const totalGames = playedList.reduce((acc, h) => acc + h.games, 0);

    // 最多场次
    const mostPlayed = [...playedList].sort((a, b) => b.games - a.games)[0] || null;

    // 最高胜率 (至少 10 场)
    const validWinrateList = playedList.filter(h => h.games >= 10);
    const highestWinrate = [...validWinrateList].sort((a, b) => b.winrate - a.winrate)[0] || 
      [...playedList].sort((a, b) => b.winrate - a.winrate)[0] || null;

    // 最高天梯战力
    const highestRanked = [...consolidatedHeroes].filter(h => h.score > 0).sort((a, b) => b.score - a.score)[0] || null;

    return {
      totalPlayed,
      totalHeroCount: Object.keys(heroesDict).length || 126,
      totalGames,
      mostPlayed,
      highestWinrate,
      highestRanked,
    };
  }, [consolidatedHeroes, heroesDict]);

  // 筛选与排序
  const filteredHeroes = useMemo(() => {
    return consolidatedHeroes.filter(h => {
      // 搜索过滤 (支持中文名、英文名、内部代号)
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchZh = getHeroChineseName(h.hero_id, h.localized_name).toLowerCase().includes(q);
        const matchEn = (h.hero?.localized_name || h.name || '').toLowerCase().includes(q);
        if (!matchZh && !matchEn) return false;
      }

      // 属性过滤
      if (selectedAttr === 'str' && h.primary_attr !== 'str') return false;
      if (selectedAttr === 'agi' && h.primary_attr !== 'agi') return false;
      if (selectedAttr === 'int' && h.primary_attr !== 'int') return false;
      if (selectedAttr === 'all_attr' && h.primary_attr !== 'all') return false;

      // 场次过滤
      if (minGamesFilter > 0 && h.games < minGamesFilter) return false;

      return true;
    }).sort((a, b) => {
      let diff = 0;
      if (sortKey === 'games') diff = a.games - b.games;
      else if (sortKey === 'winrate') diff = a.winrate - b.winrate;
      else if (sortKey === 'score') diff = a.score - b.score;
      else if (sortKey === 'last_played') diff = a.last_played - b.last_played;
      else if (sortKey === 'win') diff = a.win - b.win;

      return sortOrder === 'desc' ? -diff : diff;
    });
  }, [consolidatedHeroes, searchQuery, selectedAttr, minGamesFilter, sortKey, sortOrder]);

  // 分页数据
  const totalPages = Math.max(1, Math.ceil(filteredHeroes.length / pageSize));
  const paginatedHeroes = useMemo(() => {
    if (viewMode === 'grid') return filteredHeroes; // 网格模式直接全览
    const start = (currentPage - 1) * pageSize;
    return filteredHeroes.slice(start, start + pageSize);
  }, [filteredHeroes, currentPage, pageSize, viewMode]);

  const handleSort = (key: typeof sortKey) => {
    if (sortKey === key) {
      setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc');
    } else {
      setSortKey(key);
      setSortOrder('desc');
    }
    setCurrentPage(1);
  };

  const playerName = friend?.name || playerInfo?.profile?.personaname || `Player ${playerId}`;

  return (
    <div className="min-h-screen bg-slate-50 pb-24 text-slate-800">
      {/* 顶部选手背景横幅与导航 */}
      <div className="bg-white border-b border-slate-200 shadow-2xs relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-all flex items-center gap-1 text-xs font-semibold"
            >
              <ArrowLeft size={16} />
              <span className="hidden sm:inline">返回</span>
            </button>
            <div className="h-4 w-[1px] bg-slate-200" />
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400">仪表盘</span>
              <span className="text-xs text-slate-300">/</span>
              <span className="text-xs text-slate-600 font-medium">{playerName}</span>
              <span className="text-xs text-slate-300">/</span>
              <span className="text-xs font-bold text-slate-900 flex items-center gap-1">
                <Award size={13} className="text-indigo-600" />
                全英雄战绩详情
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to={`/ward-analysis/${playerId}`}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50 border border-indigo-100 hover:bg-indigo-100/70 px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5"
            >
              <Eye size={13} />
              <span>眼位分析</span>
            </Link>
            <Link
              to={`/?friendId=${playerId}`}
              className="text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 px-3 py-1.5 rounded-lg transition-all"
            >
              选手仪表盘
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 pt-4 sm:pt-6 space-y-5 sm:space-y-6">
        {/* 选手头部基本信息栏 */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-2xs relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-indigo-500/5 via-emerald-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 relative z-10">
            <div className="flex items-center gap-4">
              <div className="relative">
                <img
                  src={playerInfo?.profile?.avatarfull || 'https://avatars.steamstatic.com/fef49e7fa7e1997310d705b2a6158ff8dc1cdfeb_full.jpg'}
                  alt={playerName}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-slate-100 shadow-md"
                />
                <div className="absolute -bottom-1.5 -right-1.5 bg-slate-900 text-white p-1 rounded-full border-2 border-white shadow-xs">
                  <Award size={12} className="text-amber-400" />
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    {playerName}
                  </h1>
                  {friend?.name && playerInfo?.profile?.personaname && (
                    <span className="text-xs text-slate-400 font-normal">
                      ({playerInfo.profile.personaname})
                    </span>
                  )}
                  <button
                    onClick={() => navigate(`/rank-distribution?playerId=${playerId}`)}
                    className="inline-flex items-center gap-1 hover:opacity-85 transition-opacity cursor-pointer"
                    title="点击查看官方天梯全服段位分布及战友分布图"
                  >
                    <DotaRankBadge 
                      rankTier={playerInfo?.rank_tier} 
                      leaderboardRank={playerInfo?.leaderboard_rank}
                      size="sm" 
                      showText={true}
                    />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs text-slate-500 font-mono">
                  <span>Steam ID: {playerId}</span>
                  <span>•</span>
                  <span>生涯胜率: {wl.win + wl.lose > 0 ? ((wl.win / (wl.win + wl.lose)) * 100).toFixed(1) : 0}% ({wl.win}胜 / {wl.lose}负)</span>
                </div>
              </div>
            </div>

            {/* 顶栏快速指标 */}
            <div className="grid grid-cols-3 gap-2 sm:flex sm:items-center sm:gap-6 border-t md:border-t-0 md:border-l border-slate-100 pt-3 md:pt-0 md:pl-6 w-full md:w-auto text-center sm:text-left">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">已使用英雄</p>
                <p className="text-base sm:text-xl font-black text-slate-800 font-mono mt-0.5">
                  {summaryMetrics.totalPlayed} <span className="text-[11px] sm:text-xs text-slate-400 font-sans">/ {summaryMetrics.totalHeroCount}</span>
                </p>
              </div>
              <div className="hidden sm:block h-8 w-[1px] bg-slate-200/80" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">录入总局数</p>
                <p className="text-base sm:text-xl font-black text-slate-800 font-mono mt-0.5">
                  {summaryMetrics.totalGames} <span className="text-[11px] sm:text-xs text-slate-400 font-sans">场</span>
                </p>
              </div>
              <div className="hidden sm:block h-8 w-[1px] bg-slate-200/80" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">英雄覆盖率</p>
                <p className="text-base sm:text-xl font-black text-emerald-600 font-mono mt-0.5">
                  {((summaryMetrics.totalPlayed / Math.max(1, summaryMetrics.totalHeroCount)) * 100).toFixed(0)}%
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4 大核心绝活 Bento 卡片 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* 最多场次绝活 */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs hover:border-slate-300 transition-all">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Swords size={13} className="text-indigo-500" />
                生涯最多出场
              </span>
              <span className="text-[10px] font-mono font-bold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded">
                TOP 1
              </span>
            </div>
            {summaryMetrics.mostPlayed ? (
              <div 
                onClick={() => navigate(`/player/${playerId}/hero/${summaryMetrics.mostPlayed?.hero_id}`)}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <div className="w-14 h-10 rounded-lg overflow-hidden border border-slate-200 bg-slate-100 flex-shrink-0 group-hover:border-indigo-400 transition-all">
                  <img
                    src={getHeroImageUrl(summaryMetrics.mostPlayed.hero?.img || summaryMetrics.mostPlayed.hero?.name)}
                    alt={summaryMetrics.mostPlayed.localized_name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors truncate">
                    {summaryMetrics.mostPlayed.localized_name}
                  </h4>
                  <div className="flex items-center gap-2 text-xs font-mono mt-0.5">
                    <span className="font-bold text-slate-700">{summaryMetrics.mostPlayed.games}场</span>
                    <span className="text-emerald-600 font-bold">{summaryMetrics.mostPlayed.winrate.toFixed(1)}%</span>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-400">暂无数据</p>
            )}
          </div>

          {/* 最高胜率绝活 (>=10场) */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs hover:border-slate-300 transition-all">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Flame size={13} className="text-rose-500" />
                最高胜率绝活 (≥10场)
              </span>
              <span className="text-[10px] font-mono font-bold bg-rose-50 text-rose-700 px-2 py-0.5 rounded">
                高胜率
              </span>
            </div>
            {summaryMetrics.highestWinrate ? (
              <div 
                onClick={() => navigate(`/player/${playerId}/hero/${summaryMetrics.highestWinrate?.hero_id}`)}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <div className="w-14 h-10 rounded-lg overflow-hidden border border-slate-200 bg-slate-100 flex-shrink-0 group-hover:border-rose-400 transition-all">
                  <img
                    src={getHeroImageUrl(summaryMetrics.highestWinrate.hero?.img || summaryMetrics.highestWinrate.hero?.name)}
                    alt={summaryMetrics.highestWinrate.localized_name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-rose-600 transition-colors truncate">
                    {summaryMetrics.highestWinrate.localized_name}
                  </h4>
                  <div className="flex items-center gap-2 text-xs font-mono mt-0.5">
                    <span className="text-emerald-600 font-black">{summaryMetrics.highestWinrate.winrate.toFixed(1)}%</span>
                    <span className="text-slate-400">{summaryMetrics.highestWinrate.games}场</span>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-400">暂无数据</p>
            )}
          </div>

          {/* 最高天梯战力分 (OpenDota Hero MMR) */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs hover:border-slate-300 transition-all">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Trophy size={13} className="text-amber-500" />
                最高天梯战力分
              </span>
              <span className="text-[10px] font-mono font-bold bg-amber-50 text-amber-700 px-2 py-0.5 rounded">
                MMR
              </span>
            </div>
            {summaryMetrics.highestRanked ? (
              <div 
                onClick={() => navigate(`/player/${playerId}/hero/${summaryMetrics.highestRanked?.hero_id}`)}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <div className="w-14 h-10 rounded-lg overflow-hidden border border-slate-200 bg-slate-100 flex-shrink-0 group-hover:border-amber-400 transition-all">
                  <img
                    src={getHeroImageUrl(summaryMetrics.highestRanked.hero?.img || summaryMetrics.highestRanked.hero?.name)}
                    alt={summaryMetrics.highestRanked.localized_name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-amber-600 transition-colors truncate">
                    {summaryMetrics.highestRanked.localized_name}
                  </h4>
                  <div className="flex items-center gap-2 text-xs font-mono mt-0.5">
                    <span className="text-amber-700 font-black">{Math.round(summaryMetrics.highestRanked.score)} 分</span>
                    {summaryMetrics.highestRanked.percent_rank > 0 && (
                      <span className="text-[10px] text-slate-400">
                        Top {((1 - summaryMetrics.highestRanked.percent_rank) * 100).toFixed(1)}%
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-400">暂无数据</p>
            )}
          </div>

          {/* 常用英雄平均胜率 */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs hover:border-slate-300 transition-all">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Target size={13} className="text-teal-500" />
                常用池 (≥5场) 均胜率
              </span>
              <span className="text-[10px] font-mono font-bold bg-teal-50 text-teal-700 px-2 py-0.5 rounded">
                核心池
              </span>
            </div>
            {(() => {
              const corePool = consolidatedHeroes.filter(h => h.games >= 5);
              const coreGames = corePool.reduce((acc, h) => acc + h.games, 0);
              const coreWins = corePool.reduce((acc, h) => acc + h.win, 0);
              const coreWinrate = coreGames > 0 ? ((coreWins / coreGames) * 100).toFixed(1) : '0.0';

              return (
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black text-teal-700 font-mono">{coreWinrate}%</span>
                    <span className="text-xs text-slate-500 font-mono">({coreWins}W / {coreGames - coreWins}L)</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1 font-mono">
                    包含 {corePool.length} 位出场 ≥5 次的重点英雄
                  </p>
                </div>
              );
            })()}
          </div>
        </div>

        {/* 搜索、属性筛选、排序与展示视图切换工具栏 */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-3">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            {/* 搜索框 */}
            <div className="relative flex-1 max-w-md">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="搜索英雄中文名 / 英文代号..."
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
                >
                  清除
                </button>
              )}
            </div>

            {/* 场次门槛筛选 + 视图切换 */}
            <div className="flex flex-wrap items-center justify-between sm:justify-start gap-2 max-w-full">
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200/80 text-xs overflow-x-auto max-w-full scrollbar-none">
                <span className="text-[11px] font-bold text-slate-500 px-1.5 shrink-0">场次:</span>
                {[
                  { label: '全部', val: 0 },
                  { label: '已游玩', val: 1 },
                  { label: '≥5场', val: 5 },
                  { label: '≥10场', val: 10 },
                  { label: '≥20场', val: 20 },
                ].map(item => (
                  <button
                    key={item.val}
                    onClick={() => {
                      setMinGamesFilter(item.val);
                      setCurrentPage(1);
                    }}
                    className={cn(
                      "px-2 py-1 rounded-md text-[11px] font-bold transition-all whitespace-nowrap shrink-0",
                      minGamesFilter === item.val
                        ? "bg-white text-slate-900 shadow-2xs font-black"
                        : "text-slate-500 hover:text-slate-800"
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* 视图模式切换 */}
              <div className="flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200/80">
                <button
                  onClick={() => setViewMode('table')}
                  className={cn(
                    "p-1.5 rounded-md transition-all",
                    viewMode === 'table' ? "bg-white text-slate-900 shadow-2xs" : "text-slate-400 hover:text-slate-700"
                  )}
                  title="详细数据表格"
                >
                  <Table size={15} />
                </button>
                <button
                  onClick={() => setViewMode('grid')}
                  className={cn(
                    "p-1.5 rounded-md transition-all",
                    viewMode === 'grid' ? "bg-white text-slate-900 shadow-2xs" : "text-slate-400 hover:text-slate-700"
                  )}
                  title="战力卡片网格"
                >
                  <LayoutGrid size={15} />
                </button>
              </div>
            </div>
          </div>

          {/* 属性筛选 Tab */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
            <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
              <span className="text-[11px] font-bold text-slate-400 mr-1 flex items-center gap-1">
                <Filter size={12} />
                主属性:
              </span>
              {[
                { key: 'all', label: '全部属性' },
                { key: 'str', label: '力量 (STR)' },
                { key: 'agi', label: '敏捷 (AGI)' },
                { key: 'int', label: '智力 (INT)' },
                { key: 'all_attr', label: '全属性 (UNI)' },
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => {
                    setSelectedAttr(tab.key as any);
                    setCurrentPage(1);
                  }}
                  className={cn(
                    "px-2.5 py-1 rounded-lg text-xs font-bold transition-all border whitespace-nowrap",
                    selectedAttr === tab.key
                      ? "bg-slate-900 text-white border-slate-900 shadow-2xs"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:border-slate-300"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <span className="text-xs text-slate-400 font-mono">
              匹配到 <strong className="text-slate-700 font-bold">{filteredHeroes.length}</strong> 位英雄
            </span>
          </div>
        </div>

        {/* 主数据呈现区域 */}
        {loading ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center shadow-2xs">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-slate-200 border-t-indigo-600 mb-3" />
            <p className="text-xs font-bold text-slate-500">正在汇编全英雄深度生涯战报与天梯评分...</p>
          </div>
        ) : filteredHeroes.length === 0 ? (
          <div className="bg-white rounded-xl border border-dashed border-slate-300 p-12 text-center">
            <Award size={32} className="mx-auto text-slate-300 mb-2" />
            <p className="text-sm font-bold text-slate-700">未找到符合筛选条件的英雄</p>
            <p className="text-xs text-slate-400 mt-1">请尝试修改搜索词或放宽场次门槛限制</p>
          </div>
        ) : viewMode === 'table' ? (
          /* ========================================================= */
          /* 表格视图 (Table View)                                     */
          /* ========================================================= */
          <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    <th className="py-3 px-4">英雄</th>
                    <th 
                      onClick={() => handleSort('games')}
                      className="py-3 px-4 cursor-pointer hover:text-slate-700 select-none text-right"
                    >
                      <div className="flex items-center justify-end gap-1">
                        <span>总场次</span>
                        <ArrowUpDown size={12} className={sortKey === 'games' ? "text-indigo-600" : "text-slate-300"} />
                      </div>
                    </th>
                    <th 
                      onClick={() => handleSort('win')}
                      className="py-3 px-4 cursor-pointer hover:text-slate-700 select-none text-right"
                    >
                      <div className="flex items-center justify-end gap-1">
                        <span>胜 / 负</span>
                        <ArrowUpDown size={12} className={sortKey === 'win' ? "text-indigo-600" : "text-slate-300"} />
                      </div>
                    </th>
                    <th 
                      onClick={() => handleSort('winrate')}
                      className="py-3 px-4 cursor-pointer hover:text-slate-700 select-none"
                    >
                      <div className="flex items-center gap-1">
                        <span>生涯胜率</span>
                        <ArrowUpDown size={12} className={sortKey === 'winrate' ? "text-indigo-600" : "text-slate-300"} />
                      </div>
                    </th>
                    <th 
                      onClick={() => handleSort('score')}
                      className="py-3 px-4 cursor-pointer hover:text-slate-700 select-none text-right"
                    >
                      <div className="flex items-center justify-end gap-1">
                        <span>天梯战力分 (MMR)</span>
                        <ArrowUpDown size={12} className={sortKey === 'score' ? "text-indigo-600" : "text-slate-300"} />
                      </div>
                    </th>
                    <th className="py-3 px-4 text-center hidden md:table-cell">同队配合胜率</th>
                    <th className="py-3 px-4 text-center hidden lg:table-cell">对敌胜率</th>
                    <th 
                      onClick={() => handleSort('last_played')}
                      className="py-3 px-4 cursor-pointer hover:text-slate-700 select-none text-right hidden sm:table-cell"
                    >
                      <div className="flex items-center justify-end gap-1">
                        <span>最近使用</span>
                        <ArrowUpDown size={12} className={sortKey === 'last_played' ? "text-indigo-600" : "text-slate-300"} />
                      </div>
                    </th>
                    <th className="py-3 px-4 text-right">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {paginatedHeroes.map((item, idx) => {
                    const attrInfo = ATTR_CONFIG[item.primary_attr] || ATTR_CONFIG.str;
                    const isHighWinrate = item.winrate >= 55 && item.games >= 5;
                    const isLowWinrate = item.winrate < 45 && item.games >= 5;

                    return (
                      <tr 
                        key={item.hero_id}
                        className="hover:bg-slate-50/80 transition-colors group"
                      >
                        {/* 英雄基本信息 */}
                        <td className="py-3 px-4">
                          <div 
                            onClick={() => navigate(`/player/${playerId}/hero/${item.hero_id}`)}
                            className="flex items-center gap-3 cursor-pointer"
                          >
                            <div className="w-12 h-8 rounded-md overflow-hidden bg-slate-100 border border-slate-200 flex-shrink-0 relative group-hover:border-indigo-400 group-hover:shadow-xs transition-all">
                              <img
                                src={getHeroImageUrl(item.hero?.img || item.hero?.name)}
                                alt={item.localized_name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                                  {item.localized_name}
                                </span>
                                <HeroMasteryBadge 
                                  games={item.games} 
                                  win={item.win} 
                                  heroId={item.hero_id}
                                  playerId={playerId}
                                  size="xs" 
                                  showTierName={false} 
                                />
                                <span className={cn(
                                  "text-[9px] font-bold px-1.5 py-0.2 rounded border font-mono",
                                  attrInfo.bg, attrInfo.color, attrInfo.border
                                )}>
                                  {attrInfo.label}
                                </span>
                              </div>
                              <p className="text-[10px] text-slate-400 font-mono truncate max-w-[130px]">
                                {item.name.replace('npc_dota_hero_', '')}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* 总场次 */}
                        <td className="py-3 px-4 text-right font-mono">
                          <span className={cn(
                            "font-bold",
                            item.games > 0 ? "text-slate-800" : "text-slate-400 font-normal"
                          )}>
                            {item.games}
                          </span>
                          <span className="text-[10px] text-slate-400 ml-1">场</span>
                        </td>

                        {/* 胜 / 负 */}
                        <td className="py-3 px-4 text-right font-mono text-xs">
                          {item.games > 0 ? (
                            <div className="flex items-center justify-end gap-1.5">
                              <span className="text-emerald-700 font-semibold">{item.win}W</span>
                              <span className="text-slate-300">/</span>
                              <span className="text-rose-600 font-semibold">{item.loss}L</span>
                            </div>
                          ) : (
                            <span className="text-slate-300 font-mono">-</span>
                          )}
                        </td>

                        {/* 胜率 */}
                        <td className="py-3 px-4">
                          {item.games > 0 ? (
                            <div className="w-32">
                              <div className="flex items-center justify-between text-xs font-mono mb-1">
                                <span className={cn(
                                  "font-black text-xs",
                                  isHighWinrate ? "text-emerald-600" : isLowWinrate ? "text-rose-600" : "text-slate-700"
                                )}>
                                  {item.winrate.toFixed(1)}%
                                </span>
                              </div>
                              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                  className={cn(
                                    "h-full rounded-full transition-all",
                                    isHighWinrate ? "bg-emerald-500" : isLowWinrate ? "bg-rose-500" : "bg-slate-400"
                                  )}
                                  style={{ width: `${Math.min(100, item.winrate)}%` }}
                                />
                              </div>
                            </div>
                          ) : (
                            <span className="text-slate-300 text-xs font-mono">未出场</span>
                          )}
                        </td>

                        {/* 天梯战力分 (OpenDota Hero MMR) */}
                        <td className="py-3 px-4 text-right font-mono">
                          {item.score > 0 ? (
                            <div>
                              <span className="font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200/60">
                                {Math.round(item.score).toLocaleString()}
                              </span>
                              {item.percent_rank > 0 && (
                                <p className="text-[9px] text-slate-400 mt-0.5">
                                  Top {((1 - item.percent_rank) * 100).toFixed(1)}%
                                </p>
                              )}
                            </div>
                          ) : (
                            <span className="text-slate-300 text-[10px]">未评级</span>
                          )}
                        </td>

                        {/* 同队胜率 */}
                        <td className="py-3 px-4 text-center hidden md:table-cell font-mono text-[11px]">
                          {item.with_games > 0 ? (
                            <div>
                              <span className={cn(
                                "font-bold",
                                item.with_winrate >= 50 ? "text-slate-700" : "text-slate-400"
                              )}>
                                {item.with_winrate.toFixed(1)}%
                              </span>
                              <p className="text-[9px] text-slate-400">
                                {item.with_win}/{item.with_games} 局
                              </p>
                            </div>
                          ) : (
                            <span className="text-slate-300">-</span>
                          )}
                        </td>

                        {/* 敌对胜率 */}
                        <td className="py-3 px-4 text-center hidden lg:table-cell font-mono text-[11px]">
                          {item.against_games > 0 ? (
                            <div>
                              <span className={cn(
                                "font-bold",
                                item.against_winrate >= 50 ? "text-slate-700" : "text-slate-400"
                              )}>
                                {item.against_winrate.toFixed(1)}%
                              </span>
                              <p className="text-[9px] text-slate-400">
                                {item.against_win}/{item.against_games} 局
                              </p>
                            </div>
                          ) : (
                            <span className="text-slate-300">-</span>
                          )}
                        </td>

                        {/* 最近使用 */}
                        <td className="py-3 px-4 text-right text-slate-400 text-[11px] font-mono hidden sm:table-cell">
                          {item.last_played > 0 ? formatTimeAgo(item.last_played) : '从未使用'}
                        </td>

                        {/* 操作链接 */}
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => navigate(`/player/${playerId}/hero/${item.hero_id}`)}
                            className="text-xs font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50/50 hover:bg-indigo-100/70 border border-indigo-100 px-2.5 py-1 rounded-lg transition-all"
                          >
                            战绩详情 →
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* 分页控制栏 */}
            {totalPages > 1 && (
              <div className="p-4 border-t border-slate-200 bg-slate-50/60 flex items-center justify-between">
                <span className="text-xs text-slate-500 font-mono">
                  第 {currentPage} / {totalPages} 页 (共 {filteredHeroes.length} 位英雄)
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 transition-all"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum = i + 1;
                    if (totalPages > 5 && currentPage > 3) {
                      pageNum = currentPage - 3 + i;
                      if (pageNum > totalPages) pageNum = totalPages - 4 + i;
                    }
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={cn(
                          "w-8 h-8 rounded-lg text-xs font-bold font-mono transition-all",
                          currentPage === pageNum
                            ? "bg-slate-900 text-white shadow-2xs"
                            : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                        )}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                  <button
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 transition-all"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* ========================================================= */
          /* 网格卡片视图 (Card Grid View)                             */
          /* ========================================================= */
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {paginatedHeroes.map(item => {
              const attrInfo = ATTR_CONFIG[item.primary_attr] || ATTR_CONFIG.str;
              const isHighWinrate = item.winrate >= 55 && item.games >= 5;

              return (
                <motion.div
                  key={item.hero_id}
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate(`/player/${playerId}/hero/${item.hero_id}`)}
                  className="bg-white rounded-xl border border-slate-200 p-3 shadow-2xs hover:border-indigo-300 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <div className="aspect-[16/9] rounded-lg overflow-hidden bg-slate-100 border border-slate-200 mb-2 relative shadow-inner">
                      <img
                        src={getHeroImageUrl(item.hero?.img || item.hero?.name)}
                        alt={item.localized_name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        referrerPolicy="no-referrer"
                      />
                      <span className={cn(
                        "absolute top-1.5 left-1.5 text-[8px] font-bold px-1 py-0.2 rounded border font-mono backdrop-blur-xs",
                        attrInfo.bg, attrInfo.color, attrInfo.border
                      )}>
                        {attrInfo.label}
                      </span>
                      {item.score > 0 && (
                        <span className="absolute bottom-1.5 right-1.5 text-[8px] font-bold bg-amber-900/80 text-amber-200 px-1.5 py-0.2 rounded backdrop-blur-xs font-mono">
                          {Math.round(item.score)}分
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-1">
                      <h4 className="text-xs font-bold text-slate-800 group-hover:text-indigo-600 transition-colors truncate">
                        {item.localized_name}
                      </h4>
                      <HeroMasteryBadge 
                        games={item.games} 
                        win={item.win} 
                        heroId={item.hero_id}
                        playerId={playerId}
                        size="xs" 
                        showTierName={false} 
                      />
                    </div>
                  </div>

                  <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-500 font-medium">{item.games} 场</span>
                    <span className={cn(
                      "font-black",
                      isHighWinrate ? "text-emerald-600" : item.games > 0 ? "text-slate-700" : "text-slate-400 font-normal"
                    )}>
                      {item.games > 0 ? `${item.winrate.toFixed(1)}%` : '未出场'}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
