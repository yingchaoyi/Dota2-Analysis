/**
 * @file SynergyLeaderboardPage.tsx
 * @description 战队羁绊与黑红榜（双人开黑胜率天梯）分析页面
 * 包含队友同队胜率榜、对手相遇胜率分析、双人开黑英雄组合池与对线胜率矩阵
 */

import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { Friend, SquadPeer, DuoSynergyData, Hero } from '../types';
import { cn, formatDuration, formatTimeAgo, getHeroImageUrl, getHeroDisplayName, getRankName } from '../lib/dota-utils';
import { 
  Users, 
  Flame, 
  TrendingUp, 
  TrendingDown, 
  ArrowUpDown, 
  Swords, 
  ShieldCheck, 
  Skull, 
  Sparkles, 
  ExternalLink,
  ChevronRight,
  UserCheck,
  RefreshCw,
  Search,
  Grid,
  ListFilter,
  Layers,
  Award,
  HeartCrack,
  SmilePlus,
  ChevronDown,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DEFAULT_FRIENDS } from '../data/friends';
import { getDotaConstants } from '../lib/dota-constants-cache';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import Footer from '../components/Footer';

/**
 * 战队羁绊与黑红榜分析页面组件
 */
export default function SynergyLeaderboardPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  // 基础数据状态 (好友列表与英雄映射)
  const [friends, setFriends] = useState<Friend[]>([]);
  const [heroes, setHeroes] = useState<Record<number, Hero>>({});
  const [avatarMap, setAvatarMap] = useState<Record<string, string>>({});
  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>({});
  
  // 选中的主分析选手
  const [selectedPlayerId, setSelectedPlayerId] = useState<string>('');
  
  // 主分析选手的开黑队友与路人同场数据
  const [squadPeers, setSquadPeers] = useState<SquadPeer[]>([]);
  const [externalPeers, setExternalPeers] = useState<SquadPeer[]>([]);
  const [loadingPeers, setLoadingPeers] = useState<boolean>(true);
  
  // 视图筛选（全部/红榜大腿/黑榜卧底/矩阵）与排序
  const [viewFilter, setViewFilter] = useState<'all' | 'red' | 'black' | 'matrix'>('all');
  const [sortBy, setSortBy] = useState<'win_rate' | 'with_games' | 'with_win' | 'recent'>('win_rate');
  const [minGamesFilter, setMinGamesFilter] = useState<number>(0);

  // 双人开黑对决/同队自定义查询状态
  const [duoPlayer1, setDuoPlayer1] = useState<string>('');
  const [duoPlayer2, setDuoPlayer2] = useState<string>('');
  const [duoData, setDuoData] = useState<DuoSynergyData | null>(null);
  const [loadingDuo, setLoadingDuo] = useState<boolean>(false);
  const [loadingMoreDuo, setLoadingMoreDuo] = useState<boolean>(false);

  // 1. 初始化拉取好友列表和英雄元数据
  useEffect(() => {
    async function initData() {
      try {
        const [friendsRes, heroesRes] = await Promise.all([
          axios.get('/api/friends').catch(() => ({ data: DEFAULT_FRIENDS })),
          axios.get('/api/constants/heroes').catch(() => ({ data: getDotaConstants().heroes }))
        ]);
        
        const fList: Friend[] = (friendsRes.data && friendsRes.data.length > 0) ? friendsRes.data : DEFAULT_FRIENDS;
        setFriends(fList);

        const hMap: Record<number, Hero> = {};
        if (heroesRes.data && typeof heroesRes.data === 'object') {
          if (Array.isArray(heroesRes.data)) {
            heroesRes.data.forEach((h: Hero) => {
              if (h && h.id) hMap[h.id] = h;
            });
          } else {
            Object.values(heroesRes.data).forEach((h: any) => {
              if (h && h.id) {
                hMap[h.id] = h;
              }
            });
          }
        }
        setHeroes(hMap);

        // 检查 URL 中是否有预设查询的两位玩家 p1, p2
        const queryP1 = searchParams.get('p1');
        const queryP2 = searchParams.get('p2');
        
        const initialP1 = queryP1 && fList.some(f => f.id === queryP1) ? queryP1 : (fList[0]?.id || '172306454');
        const initialP2 = queryP2 && fList.some(f => f.id === queryP2 && f.id !== initialP1) 
          ? queryP2 
          : (fList.find(f => f.id !== initialP1)?.id || fList[1]?.id || '');

        setSelectedPlayerId(initialP1);
        setDuoPlayer1(initialP1);
        setDuoPlayer2(initialP2);

        // 异步拉取全车队 Steam 实时头像，确保主视角与榜单头像一致
        axios.get('/api/squad/ranks')
          .then((ranksRes) => {
            if (Array.isArray(ranksRes.data)) {
              const nextMap: Record<string, string> = {};
              ranksRes.data.forEach((member: any) => {
                if (member?.id && member?.avatar) {
                  nextMap[String(member.id)] = member.avatar;
                }
              });
              if (Object.keys(nextMap).length > 0) {
                setAvatarMap(prev => ({ ...prev, ...nextMap }));
              }
            }
          })
          .catch(() => {
            // Non-fatal: fallback to peer/profile avatar or initial letter
          });
      } catch (err) {
        console.error('Failed to initialize synergy data:', err);
      }
    }
    initData();
  }, []);

  // 2. 当选中的主选手变化时，拉取其 peers 开黑与对决战绩
  const fetchPeers = async (force: boolean = false) => {
    if (!selectedPlayerId) return;
    setLoadingPeers(true);
    try {
      const res = await axios.get(`/api/players/${selectedPlayerId}/peers${force ? '?force=true' : ''}`);
      if (res.data) {
        setSquadPeers(res.data.squadSynergy || []);
        setExternalPeers(res.data.externalPeers || []);
      }
    } catch (err) {
      console.error('Error fetching peers for player:', err);
    } finally {
      setLoadingPeers(false);
    }
  };

  useEffect(() => {
    fetchPeers(false);
  }, [selectedPlayerId]);

  // 当选中玩家暂未命中全队头像缓存时，兜底拉取个人资料头像
  useEffect(() => {
    if (!selectedPlayerId || avatarMap[selectedPlayerId]) return;
    let isMounted = true;
    axios.get(`/api/players/${selectedPlayerId}`)
      .then((res) => {
        const avatarUrl = res.data?.profile?.avatarfull || res.data?.profile?.avatarmedium || res.data?.profile?.avatar;
        if (isMounted && avatarUrl) {
          setAvatarMap(prev => (prev[selectedPlayerId] ? prev : { ...prev, [selectedPlayerId]: avatarUrl }));
        }
      })
      .catch(() => {
        // Ignore fallback failure
      });
    return () => { isMounted = false; };
  }, [selectedPlayerId, avatarMap]);

  // 3. 当 duoPlayer1 或 duoPlayer2 发生变化时，拉取双人开黑专属战报
  useEffect(() => {
    if (!duoPlayer1 || !duoPlayer2 || duoPlayer1 === duoPlayer2) {
      setDuoData(null);
      return;
    }

    let isMounted = true;
    async function fetchDuo() {
      setLoadingDuo(true);
      try {
        const res = await axios.get(`/api/synergy/duo?player1=${duoPlayer1}&player2=${duoPlayer2}`);
        if (isMounted) {
          setDuoData(res.data);
        }
      } catch (err) {
        console.error('Error fetching duo synergy:', err);
        if (isMounted) setDuoData(null);
      } finally {
        if (isMounted) setLoadingDuo(false);
      }
    }

    fetchDuo();
    return () => { isMounted = false; };
  }, [duoPlayer1, duoPlayer2]);

  // Update URL params when players are selected
  const handleSelectPlayer = (id: string) => {
    setSelectedPlayerId(id);
    setDuoPlayer1(id);
    // pick a sensible partner if same
    if (duoPlayer2 === id) {
      const alt = friends.find(f => f.id !== id)?.id || '';
      setDuoPlayer2(alt);
    }
  };

  const handleInspectDuo = (partnerId: string) => {
    setDuoPlayer1(selectedPlayerId);
    setDuoPlayer2(partnerId);
    const duoSection = document.getElementById('duo-explorer-section');
    if (duoSection) {
      duoSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSwapDuo = () => {
    const temp = duoPlayer1;
    setDuoPlayer1(duoPlayer2);
    setDuoPlayer2(temp);
  };

  const handleLoadMoreDuo = async () => {
    if (!duoData || loadingMoreDuo || !duoPlayer1 || !duoPlayer2) return;
    const currentCount = duoData.matches.length;
    setLoadingMoreDuo(true);
    try {
      const res = await axios.get(`/api/synergy/duo?player1=${duoPlayer1}&player2=${duoPlayer2}&offset=${currentCount}&limit=30`);
      if (res.data && Array.isArray(res.data.matches)) {
        setDuoData(prev => {
          if (!prev) return res.data;
          const existingIds = new Set(prev.matches.map(m => m.match_id));
          const newMatches = res.data.matches.filter((m: any) => !existingIds.has(m.match_id));
          return {
            ...prev,
            matches: [...prev.matches, ...newMatches],
            hasMore: res.data.hasMore !== undefined ? res.data.hasMore : ((currentCount + newMatches.length) < prev.games),
          };
        });
      }
    } catch (err) {
      console.error('Failed to load more duo matches:', err);
    } finally {
      setLoadingMoreDuo(false);
    }
  };

  // Filter and sort the squad peers
  const processedPeers = useMemo(() => {
    let list = [...squadPeers];

    // Filter by min games
    if (minGamesFilter > 0) {
      list = list.filter(p => p.with_games >= minGamesFilter);
    }

    // View category filter
    if (viewFilter === 'red') {
      list = list.filter(p => p.with_games > 0 && p.win_rate >= 50);
    } else if (viewFilter === 'black') {
      list = list.filter(p => p.with_games > 0 && p.win_rate < 50);
    }

    // Sorting
    list.sort((a, b) => {
      // Put players with 0 games at the bottom unless sorting by name
      if (a.with_games === 0 && b.with_games > 0) return 1;
      if (b.with_games === 0 && a.with_games > 0) return -1;

      if (sortBy === 'win_rate') {
        if (b.win_rate !== a.win_rate) return b.win_rate - a.win_rate;
        return b.with_games - a.with_games;
      }
      if (sortBy === 'with_games') {
        return b.with_games - a.with_games;
      }
      if (sortBy === 'with_win') {
        return b.with_win - a.with_win;
      }
      if (sortBy === 'recent') {
        return (b.last_played || 0) - (a.last_played || 0);
      }
      return 0;
    });

    return list;
  }, [squadPeers, viewFilter, sortBy, minGamesFilter]);

  // Overall Statistics for current player
  const playerSynergySummary = useMemo(() => {
    const playedPeers = squadPeers.filter(p => p.with_games > 0);
    const totalDuoGames = playedPeers.reduce((acc, cur) => acc + cur.with_games, 0);
    const totalDuoWins = playedPeers.reduce((acc, cur) => acc + cur.with_win, 0);
    const avgWinRate = totalDuoGames > 0 ? (totalDuoWins / totalDuoGames) * 100 : 0;
    
    const bestPartner = [...playedPeers].sort((a, b) => {
      if (b.with_games >= 5 && a.with_games >= 5) {
        return b.win_rate - a.win_rate;
      }
      return b.with_win - a.with_win;
    })[0];

    const hardestPartner = [...playedPeers]
      .filter(p => p.with_games >= 5)
      .sort((a, b) => a.win_rate - b.win_rate)[0];

    return {
      playedCount: playedPeers.length,
      totalDuoGames,
      totalDuoWins,
      avgWinRate: parseFloat(avgWinRate.toFixed(1)),
      bestPartner,
      hardestPartner
    };
  }, [squadPeers]);

  const currentPlayer = friends.find(f => f.id === selectedPlayerId);
  const currentPlayerAvatar = avatarMap[selectedPlayerId] || currentPlayer?.avatar || '';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      {/* Top Header Banner */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 bg-rose-50 text-rose-600 rounded-xl border border-rose-100 shadow-sm">
                  <Flame className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold tracking-tight text-slate-900">开黑红黑榜</h1>
                  <p className="text-xs text-slate-500 font-medium">战友组排胜率统计 · 最佳拍档与患难兄弟合体战力全景</p>
                </div>
              </div>
            </div>

            {/* Quick jump to Duo tool */}
            <div className="flex items-center gap-3">
              <a
                href="#duo-explorer-section"
                className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg shadow-sm transition-colors"
              >
                <Swords size={14} />
                自定义双人查询器
              </a>
            </div>
          </div>

          {/* Squad Member Selector Bar */}
          <div className="mt-6 pt-6 border-t border-slate-100">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">选择主视角战友</span>
              <span className="text-[11px] text-slate-400">已登记 {friends.length} 位车队玩家</span>
            </div>
            
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none touch-pan-x -mx-1 px-1">
              {friends.map((friend) => {
                const isSelected = friend.id === selectedPlayerId;
                return (
                  <button
                    key={friend.id}
                    onClick={() => handleSelectPlayer(friend.id)}
                    className={cn(
                      "flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all border shrink-0",
                      isSelected
                        ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                        : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                    )}
                  >
                    <span className={cn(
                      "w-2 h-2 rounded-full",
                      isSelected ? "bg-emerald-400 animate-pulse" : "bg-slate-300"
                    )} />
                    {friend.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-6 sm:space-y-8">
        {/* Player Squad Stats Hero Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Main Player Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">当前主视角</span>
              <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded font-mono border border-slate-200/60 dark:border-slate-700/60">ID: {selectedPlayerId}</span>
            </div>
            <div className="mt-3 flex items-center gap-3">
              {currentPlayerAvatar && !failedAvatars[selectedPlayerId] ? (
                <img
                  src={currentPlayerAvatar}
                  alt={currentPlayer?.name || '未知战友'}
                  referrerPolicy="no-referrer"
                  onError={() => setFailedAvatars(prev => ({ ...prev, [selectedPlayerId]: true }))}
                  className="w-11 h-11 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shadow-xs shrink-0"
                />
              ) : (
                <div className="w-11 h-11 rounded-xl bg-slate-900 dark:bg-slate-800 text-white flex items-center justify-center font-bold text-lg shadow-sm border border-slate-800 dark:border-slate-700 shrink-0">
                  {currentPlayer?.name?.slice(0, 1) || 'D'}
                </div>
              )}
              <div className="min-w-0">
                <p className="text-base font-bold text-slate-900 dark:text-white truncate">{currentPlayer?.name || '未知战友'}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">组排记录: 与 {playerSynergySummary.playedCount} 位战友合体</p>
              </div>
            </div>
          </div>

          {/* Card 2: Duo Total Stats */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">车队组排战绩</span>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="text-2xl font-black text-slate-900 dark:text-white font-mono">{playerSynergySummary.totalDuoGames} <span className="text-xs font-normal text-slate-400">场</span></span>
              <span className={cn(
                "text-xs font-bold px-2 py-0.5 rounded font-mono",
                playerSynergySummary.avgWinRate >= 50 
                  ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/40" 
                  : "bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-400 border border-rose-200/60 dark:border-rose-800/40"
              )}>
                {playerSynergySummary.avgWinRate}% 胜率
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-mono">
              累计胜场 {playerSynergySummary.totalDuoWins} / 负场 {playerSynergySummary.totalDuoGames - playerSynergySummary.totalDuoWins}
            </p>
          </div>

          {/* Card 3: Best Synergy Partner (Red Board MVP) */}
          <div className="bg-gradient-to-br from-emerald-50/70 to-white dark:from-emerald-950/20 dark:to-slate-900 border border-emerald-200/80 dark:border-emerald-800/40 rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-emerald-800 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                红榜 MVP · 默契拍档
              </span>
              {playerSynergySummary.bestPartner && (
                <span className="text-[10px] bg-emerald-100 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-transparent dark:border-emerald-700/50 font-bold px-1.5 py-0.5 rounded font-mono">
                  {playerSynergySummary.bestPartner.win_rate}% WR
                </span>
              )}
            </div>
            {playerSynergySummary.bestPartner ? (
              <div className="mt-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{playerSynergySummary.bestPartner.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                    {playerSynergySummary.bestPartner.with_win} 胜 {playerSynergySummary.bestPartner.with_loss} 负 (共 {playerSynergySummary.bestPartner.with_games} 场)
                  </p>
                </div>
                <button
                  onClick={() => handleInspectDuo(playerSynergySummary.bestPartner!.id)}
                  className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:text-emerald-800 dark:hover:text-emerald-200 bg-white dark:bg-slate-800 border border-emerald-200 dark:border-emerald-700/60 px-2.5 py-1 rounded-lg shadow-xs transition-colors cursor-pointer"
                >
                  查看
                </button>
              </div>
            ) : (
              <p className="text-xs text-slate-400 mt-3">暂无满足条件的开黑记录</p>
            )}
          </div>

          {/* Card 4: Most Challenging Synergy (Black Board) */}
          <div className="bg-gradient-to-br from-rose-50/70 to-white dark:from-rose-950/20 dark:to-slate-900 border border-rose-200/80 dark:border-rose-800/40 rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-rose-800 dark:text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                <HeartCrack className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                黑榜之王 · 患难与共
              </span>
              {playerSynergySummary.hardestPartner && (
                <span className="text-[10px] bg-rose-100 dark:bg-rose-950/50 text-rose-800 dark:text-rose-300 border border-transparent dark:border-rose-700/50 font-bold px-1.5 py-0.5 rounded font-mono">
                  {playerSynergySummary.hardestPartner.win_rate}% WR
                </span>
              )}
            </div>
            {playerSynergySummary.hardestPartner ? (
              <div className="mt-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{playerSynergySummary.hardestPartner.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                    {playerSynergySummary.hardestPartner.with_win} 胜 {playerSynergySummary.hardestPartner.with_loss} 负 (共 {playerSynergySummary.hardestPartner.with_games} 场)
                  </p>
                </div>
                <button
                  onClick={() => handleInspectDuo(playerSynergySummary.hardestPartner!.id)}
                  className="text-xs font-semibold text-rose-700 dark:text-rose-300 hover:text-rose-800 dark:hover:text-rose-200 bg-white dark:bg-slate-800 border border-rose-200 dark:border-rose-700/60 px-2.5 py-1 rounded-lg shadow-xs transition-colors cursor-pointer"
                >
                  查看
                </button>
              </div>
            ) : (
              <p className="text-xs text-slate-400 mt-3">暂无 ≥5 场的逆风搭档</p>
            )}
          </div>
        </div>

        {/* Section 1: Main Leaderboard Grid & Filters */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 sm:p-6 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 sm:pb-6 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex flex-wrap items-center gap-2">
                <span>{currentPlayer?.name} 的战友开黑红黑榜</span>
                <span className="text-xs font-normal text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full border border-slate-200/50 dark:border-slate-700/50">
                  共 {processedPeers.length} 条记录
                </span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                统计已登记战友的同队场次与胜率。胜率越高排名越靠前（红榜为神级拍档，黑榜为翻车患难兄弟）。
              </p>
            </div>

            {/* Filter Tabs & Sort Controls */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              {/* Category Filter Tabs */}
              <div className="flex flex-wrap sm:inline-flex w-full sm:w-auto p-1 bg-slate-100 dark:bg-slate-800/90 rounded-xl text-[11px] sm:text-xs font-medium border border-slate-200/60 dark:border-slate-700/60 gap-1 sm:gap-0">
                <button
                  onClick={() => setViewFilter('all')}
                  className={cn(
                    "flex-1 sm:flex-initial px-2.5 sm:px-3 py-1.5 rounded-lg transition-all whitespace-nowrap",
                    viewFilter === 'all' 
                      ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs font-bold" 
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                  )}
                >
                  全部榜单
                </button>
                <button
                  onClick={() => setViewFilter('red')}
                  className={cn(
                    "flex-1 sm:flex-initial px-2.5 sm:px-3 py-1.5 rounded-lg transition-all flex items-center justify-center gap-1 whitespace-nowrap",
                    viewFilter === 'red' 
                      ? "bg-emerald-600 dark:bg-emerald-500/25 text-white dark:text-emerald-300 dark:border dark:border-emerald-500/50 shadow-xs font-bold" 
                      : "text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300"
                  )}
                >
                  <TrendingUp size={13} />
                  红榜 (≥50%)
                </button>
                <button
                  onClick={() => setViewFilter('black')}
                  className={cn(
                    "flex-1 sm:flex-initial px-2.5 sm:px-3 py-1.5 rounded-lg transition-all flex items-center justify-center gap-1 whitespace-nowrap",
                    viewFilter === 'black' 
                      ? "bg-rose-600 dark:bg-rose-500/25 text-white dark:text-rose-300 dark:border dark:border-rose-500/50 shadow-xs font-bold" 
                      : "text-rose-700 dark:text-rose-400 hover:text-rose-800 dark:hover:text-rose-300"
                  )}
                >
                  <TrendingDown size={13} />
                  黑榜 (&lt;50%)
                </button>
              </div>

              {/* Sort Dropdown & Refresh Button */}
              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-400">排序:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-slate-900 dark:focus:ring-slate-500"
                >
                  <option value="win_rate">开黑胜率 (高到低)</option>
                  <option value="with_games">组排总场次 (多到少)</option>
                  <option value="with_win">总胜场数 (多到少)</option>
                  <option value="recent">最近开黑时间 (最新)</option>
                </select>

                <button
                  onClick={() => fetchPeers(true)}
                  disabled={loadingPeers}
                  title="强制向官方接口重新同步最新同队数据"
                  className={cn(
                    "flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all shadow-2xs cursor-pointer",
                    loadingPeers && "opacity-60 cursor-not-allowed"
                  )}
                >
                  <RefreshCw size={13} className={cn("text-slate-500 dark:text-slate-400", loadingPeers && "animate-spin text-amber-500")} />
                  <span className="hidden sm:inline">{loadingPeers ? '同步中' : '刷新数据'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Leaderboard Table / Cards */}
          {loadingPeers ? (
            <div className="py-20 text-center">
              <RefreshCw className="w-8 h-8 animate-spin text-slate-400 mx-auto mb-3" />
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">正在拉取战友开黑数据与全网对局记录...</p>
            </div>
          ) : processedPeers.length === 0 ? (
            <div className="py-16 text-center">
              <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mx-auto mb-3">
                <Users size={20} />
              </div>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">当前筛选条件下暂无开黑数据</p>
              <p className="text-xs text-slate-400 mt-1">可以尝试切换“全部榜单”或选择其他主视角战友</p>
            </div>
          ) : (
            <>
              {/* Mobile Card List (optimized for iPhone 15 Pro 393px) */}
              <div className="md:hidden mt-4 space-y-2.5">
                {processedPeers.map((peer, idx) => {
                  const hasPlayed = peer.with_games > 0;
                  const isRed = hasPlayed && peer.win_rate >= 50;
                  const isBlack = hasPlayed && peer.win_rate < 50;
                  const diff = peer.with_win - peer.with_loss;

                  return (
                    <div
                      key={peer.id}
                      className={cn(
                        "rounded-xl border p-3 transition-colors",
                        isRed
                          ? "bg-emerald-50/30 dark:bg-emerald-950/15 border-emerald-200/70 dark:border-emerald-800/40"
                          : isBlack
                            ? "bg-rose-50/30 dark:bg-rose-950/15 border-rose-200/70 dark:border-rose-800/40"
                            : "bg-slate-50/60 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700/70"
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className={cn(
                            "w-5 h-5 rounded-full font-black text-[11px] flex items-center justify-center shrink-0",
                            idx === 0 && isRed
                              ? "bg-amber-400 text-slate-900"
                              : idx === 1 && isRed
                                ? "bg-slate-300 text-slate-800"
                                : idx === 2 && isRed
                                  ? "bg-amber-700/80 text-white"
                                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                          )}>
                            {idx + 1}
                          </span>
                          {(() => {
                            const peerAvatar = avatarMap[peer.id] || peer.avatarfull || peer.avatar;
                            return peerAvatar && !failedAvatars[peer.id] ? (
                              <img
                                src={peerAvatar}
                                alt={peer.name}
                                referrerPolicy="no-referrer"
                                onError={() => setFailedAvatars(prev => ({ ...prev, [peer.id]: true }))}
                                className="w-8 h-8 rounded-lg object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                              />
                            ) : (
                              <div className="w-8 h-8 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center font-bold text-xs shrink-0">
                                {peer.name.slice(0, 1)}
                              </div>
                            );
                          })()}
                          <div className="min-w-0">
                            <p className="font-bold text-slate-900 dark:text-white text-xs truncate">{peer.name}</p>
                            <p className="text-[10px] text-slate-400 font-mono truncate">ID: {peer.id}</p>
                          </div>
                        </div>

                        <button
                          onClick={() => handleInspectDuo(peer.id)}
                          className="inline-flex items-center gap-0.5 px-2.5 py-1 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-[11px] font-bold rounded-lg border border-slate-200 dark:border-slate-700 shrink-0 cursor-pointer"
                        >
                          <span>双人对局</span>
                          <ChevronRight size={11} />
                        </button>
                      </div>

                      <div className="mt-2.5 pt-2 border-t border-slate-200/60 dark:border-slate-700/50 flex items-center justify-between gap-3 text-[11px] font-mono">
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-bold text-slate-700 dark:text-slate-200">
                            {hasPlayed ? `${peer.with_games}场` : '--'}
                          </span>
                          {hasPlayed && (
                            <span>
                              <strong className="text-emerald-600 dark:text-emerald-400">{peer.with_win}W</strong>
                              <span className="text-slate-300 mx-0.5">/</span>
                              <strong className="text-rose-600 dark:text-rose-400">{peer.with_loss}L</strong>
                            </span>
                          )}
                        </div>

                        {hasPlayed ? (
                          <div className="flex items-center gap-2 min-w-0 flex-1 max-w-[145px]">
                            <div className="h-1.5 flex-1 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                              <div
                                className={cn("h-full rounded-full", peer.win_rate >= 50 ? "bg-emerald-500" : "bg-rose-500")}
                                style={{ width: `${Math.min(100, Math.max(0, peer.win_rate))}%` }}
                              />
                            </div>
                            <span className={cn(
                              "font-bold shrink-0",
                              peer.win_rate >= 50 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"
                            )}>
                              {peer.win_rate}%
                            </span>
                            <span className="text-[10px] text-slate-400 shrink-0">
                              {diff > 0 ? `+${diff}` : diff}
                            </span>
                          </div>
                        ) : (
                          <span className="text-slate-400 text-[10px]">暂未同队</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Desktop Table */}
              <div className="hidden md:block mt-6 overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[680px]">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800 text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                      <th className="pb-3 pl-2">排名 / 战友</th>
                      <th className="pb-3 text-center">开黑总场次</th>
                      <th className="pb-3 text-center">胜负比 (W / L)</th>
                      <th className="pb-3 text-center min-w-[180px]">开黑胜率</th>
                      <th className="pb-3 text-center">默契评级</th>
                      <th className="pb-3 text-center">最近组排</th>
                      <th className="pb-3 text-right pr-2">操作</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-xs">
                    {processedPeers.map((peer, idx) => {
                      const hasPlayed = peer.with_games > 0;
                      const isRed = hasPlayed && peer.win_rate >= 50;
                      const isBlack = hasPlayed && peer.win_rate < 50;

                      // Rank badge color
                      let rankBadge = (
                        <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold text-xs flex items-center justify-center border border-slate-200/50 dark:border-slate-700/50">
                          {idx + 1}
                        </span>
                      );
                      if (idx === 0 && hasPlayed && peer.win_rate >= 50) {
                        rankBadge = (
                          <span className="w-6 h-6 rounded-full bg-amber-400 dark:bg-amber-500 text-slate-900 font-black text-xs flex items-center justify-center shadow-xs">
                            1
                          </span>
                        );
                      } else if (idx === 1 && hasPlayed && peer.win_rate >= 50) {
                        rankBadge = (
                          <span className="w-6 h-6 rounded-full bg-slate-300 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-black text-xs flex items-center justify-center">
                            2
                          </span>
                        );
                      } else if (idx === 2 && hasPlayed && peer.win_rate >= 50) {
                        rankBadge = (
                          <span className="w-6 h-6 rounded-full bg-amber-700/70 dark:bg-amber-800/60 text-white font-black text-xs flex items-center justify-center">
                            3
                          </span>
                        );
                      }

                      // Chemistry label
                      let synergyBadge = (
                        <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 rounded text-[11px] font-medium border border-slate-200/40 dark:border-slate-700/40">
                          暂未同队
                        </span>
                      );
                      if (hasPlayed) {
                        if (peer.win_rate >= 60 && peer.with_games >= 10) {
                          synergyBadge = (
                            <span className="px-2.5 py-0.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60 rounded font-bold text-[11px] flex items-center gap-1 mx-auto w-fit">
                              <Sparkles size={11} /> 绝世双雄
                            </span>
                          );
                        } else if (peer.win_rate >= 50) {
                          synergyBadge = (
                            <span className="px-2.5 py-0.5 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/40 rounded font-semibold text-[11px] flex items-center gap-1 mx-auto w-fit">
                              <TrendingUp size={11} /> 稳健上分
                            </span>
                          );
                        } else if (peer.win_rate >= 40) {
                          synergyBadge = (
                            <span className="px-2.5 py-0.5 bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 border border-amber-200/60 dark:border-amber-800/40 rounded font-medium text-[11px] flex items-center gap-1 mx-auto w-fit">
                              <Swords size={11} /> 均势博弈
                            </span>
                          );
                        } else {
                          synergyBadge = (
                            <span className="px-2.5 py-0.5 bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-400 border border-rose-200/60 dark:border-rose-800/40 rounded font-bold text-[11px] flex items-center gap-1 mx-auto w-fit">
                              <Skull size={11} /> 负重前行
                            </span>
                          );
                        }
                      }

                      return (
                        <tr 
                          key={peer.id}
                          className={cn(
                            "hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors group",
                            isRed && "hover:bg-emerald-50/30 dark:hover:bg-emerald-950/20",
                            isBlack && "hover:bg-rose-50/30 dark:hover:bg-rose-950/20"
                          )}
                        >
                          {/* Player / Rank Column */}
                          <td className="py-4 pl-2">
                            <div className="flex items-center gap-3">
                              {rankBadge}
                              <div className="relative">
                                {(() => {
                                  const peerAvatar = avatarMap[peer.id] || peer.avatarfull || peer.avatar;
                                  return peerAvatar && !failedAvatars[peer.id] ? (
                                    <img
                                      src={peerAvatar}
                                      alt={peer.name}
                                      referrerPolicy="no-referrer"
                                      onError={() => setFailedAvatars(prev => ({ ...prev, [peer.id]: true }))}
                                      className="w-9 h-9 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shadow-xs"
                                    />
                                  ) : (
                                    <div className="w-9 h-9 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center font-bold text-xs">
                                      {peer.name.slice(0, 1)}
                                    </div>
                                  );
                                })()}
                                {isRed && (
                                  <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white dark:border-slate-900" />
                                )}
                                {isBlack && (
                                  <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-rose-500 rounded-full border-2 border-white dark:border-slate-900" />
                                )}
                              </div>
                              <div>
                                <div className="flex items-center gap-1.5">
                                  <span className="font-bold text-slate-900 dark:text-white text-sm group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                    {peer.name}
                                  </span>
                                  {peer.personaname && peer.personaname !== peer.name && (
                                    <span className="text-[11px] text-slate-400 dark:text-slate-500 hidden sm:inline truncate max-w-[120px]">
                                      ({peer.personaname})
                                    </span>
                                  )}
                                </div>
                                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">ID: {peer.id}</span>
                              </div>
                            </div>
                          </td>

                          {/* Total Games */}
                          <td className="py-4 text-center font-mono font-bold text-slate-800 dark:text-slate-200">
                            {hasPlayed ? `${peer.with_games} 场` : '--'}
                          </td>

                          {/* W / L */}
                          <td className="py-4 text-center font-mono">
                            {hasPlayed ? (
                              <div className="flex items-center justify-center gap-1 text-xs">
                                <span className="font-bold text-emerald-600 dark:text-emerald-400">{peer.with_win}W</span>
                                <span className="text-slate-300 dark:text-slate-600">/</span>
                                <span className="font-bold text-rose-600 dark:text-rose-400">{peer.with_loss}L</span>
                              </div>
                            ) : (
                              <span className="text-slate-300 dark:text-slate-600">--</span>
                            )}
                          </td>

                          {/* Win Rate with dynamic Progress Bar */}
                          <td className="py-4 text-center">
                            {hasPlayed ? (
                              <div className="w-full max-w-[160px] mx-auto">
                                <div className="flex items-center justify-between text-xs font-bold mb-1 font-mono">
                                  <span className={cn(
                                    peer.win_rate >= 50 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"
                                  )}>
                                    {peer.win_rate}%
                                  </span>
                                  <span className="text-[10px] text-slate-400 font-normal">
                                    净胜 {peer.with_win - peer.with_loss > 0 ? `+${peer.with_win - peer.with_loss}` : peer.with_win - peer.with_loss}
                                  </span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                  <div
                                    className={cn(
                                      "h-full rounded-full transition-all",
                                      peer.win_rate >= 50 ? "bg-emerald-500 dark:bg-emerald-400" : "bg-rose-500 dark:bg-rose-400"
                                    )}
                                    style={{ width: `${Math.min(100, Math.max(0, peer.win_rate))}%` }}
                                  />
                                </div>
                              </div>
                            ) : (
                              <span className="text-slate-300 dark:text-slate-600 font-mono">0.0%</span>
                            )}
                          </td>

                          {/* Chemistry / Rating */}
                          <td className="py-4 text-center">
                            {synergyBadge}
                          </td>

                          {/* Last Played */}
                          <td className="py-4 text-center text-slate-500 dark:text-slate-400 text-xs font-mono">
                            {peer.last_played ? formatTimeAgo(peer.last_played) : '暂无'}
                          </td>

                          {/* Actions */}
                          <td className="py-4 text-right pr-2">
                            <button
                              onClick={() => handleInspectDuo(peer.id)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-900 dark:hover:bg-slate-700 hover:text-white dark:hover:text-white text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-lg border border-slate-200/60 dark:border-slate-700/60 transition-all shadow-2xs cursor-pointer"
                            >
                              <span>双人对局</span>
                              <ChevronRight size={12} />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>

        {/* Section 2: Custom Duo Explorer (The two dropdown selector tool) */}
        <div id="duo-explorer-section" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 sm:p-6 shadow-sm">
          <div className="pb-5 sm:pb-6 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-1.5 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 border border-indigo-200/60 dark:border-indigo-800/40 rounded-lg">
                  <Swords size={18} />
                </span>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">任意双人开黑深度查询器</h2>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                通过下方两个下拉选择框，任意指定两位战友，实时拉取并计算他们之间的合体胜率与历史同队战绩。
              </p>
            </div>

            {/* Quick Status Tag */}
            {duoData && (
              <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 px-3.5 py-1.5 rounded-xl">
                <span className="text-xs text-slate-400 font-medium">合体战绩:</span>
                <span className="text-xs font-bold text-slate-800 dark:text-white font-mono">{duoData.games} 场</span>
                <span className={cn(
                  "text-xs font-bold px-2 py-0.5 rounded font-mono",
                  duoData.winRate >= 50 
                    ? "bg-emerald-100 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/40" 
                    : "bg-rose-100 dark:bg-rose-950/50 text-rose-800 dark:text-rose-300 border border-rose-200/60 dark:border-rose-800/40"
                )}>
                  {duoData.winRate}% 胜率
                </span>
              </div>
            )}
          </div>

          {/* The Two Dropdown Selector Controls */}
          <div className="mt-4 sm:mt-6 p-3.5 sm:p-6 bg-slate-50/80 dark:bg-slate-800/50 rounded-xl border border-slate-200/80 dark:border-slate-700/60">
            <div className="grid grid-cols-1 md:grid-cols-5 items-center gap-4">
              {/* Dropdown 1: Player 1 */}
              <div className="md:col-span-2 space-y-1.5">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  第一位战友 (Player A)
                </label>
                <div className="relative">
                  <select
                    value={duoPlayer1}
                    onChange={(e) => setDuoPlayer1(e.target.value)}
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl px-4 py-3 text-sm font-bold shadow-xs focus:outline-none focus:ring-2 focus:ring-slate-900 dark:focus:ring-slate-500 transition-all appearance-none cursor-pointer"
                  >
                    {friends.map((f) => (
                      <option key={f.id} value={f.id} disabled={f.id === duoPlayer2}>
                        {f.name} (ID: {f.id})
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3.5 pointer-events-none text-slate-400">
                    <ChevronRight size={16} className="rotate-90" />
                  </div>
                </div>
              </div>

              {/* Swap Button in Middle */}
              <div className="flex items-center justify-center pt-3 md:pt-5">
                <button
                  onClick={handleSwapDuo}
                  title="互换双方位置"
                  className="p-3 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 active:scale-95 text-slate-600 dark:text-slate-300 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm transition-all cursor-pointer"
                >
                  <ArrowUpDown size={18} className="md:rotate-90" />
                </button>
              </div>

              {/* Dropdown 2: Player 2 */}
              <div className="md:col-span-2 space-y-1.5">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  第二位战友 (Player B)
                </label>
                <div className="relative">
                  <select
                    value={duoPlayer2}
                    onChange={(e) => setDuoPlayer2(e.target.value)}
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl px-4 py-3 text-sm font-bold shadow-xs focus:outline-none focus:ring-2 focus:ring-slate-900 dark:focus:ring-slate-500 transition-all appearance-none cursor-pointer"
                  >
                    {friends.map((f) => (
                      <option key={f.id} value={f.id} disabled={f.id === duoPlayer1}>
                        {f.name} (ID: {f.id})
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3.5 pointer-events-none text-slate-400">
                    <ChevronRight size={16} className="rotate-90" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Duo Analytics Result Section */}
          <div className="mt-8">
            {loadingDuo ? (
              <div className="py-16 text-center">
                <RefreshCw className="w-8 h-8 animate-spin text-slate-400 mx-auto mb-3" />
                <p className="text-xs text-slate-500 font-medium">正在检索两位战友共同出战的比赛记录...</p>
              </div>
            ) : !duoData ? (
              <div className="py-12 text-center text-slate-400 text-xs">
                请在上方的两个下拉框中选择两位不同的战友
              </div>
            ) : duoData.games === 0 ? (
              <div className="py-16 text-center bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
                <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                  <SmilePlus size={22} />
                </div>
                <h3 className="text-sm font-bold text-slate-700">
                  {duoData.player1.name} & {duoData.player2.name} 暂无组排记录
                </h3>
                <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                  数据库中未检测到这两位玩家在同一队伍中的比赛场次。快拉上战友开启第一把开黑吧！
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Duo Key Metrics Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-slate-900 text-white rounded-xl p-5 shadow-sm">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">合体胜率</span>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-3xl font-black text-white">{duoData.winRate}%</span>
                      <span className="text-xs text-slate-400">共 {duoData.games} 场</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-800 rounded-full mt-3 overflow-hidden">
                      <div
                        className={cn("h-full rounded-full", duoData.winRate >= 50 ? "bg-emerald-400" : "bg-rose-400")}
                        style={{ width: `${duoData.winRate}%` }}
                      />
                    </div>
                  </div>

                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">总胜负场</span>
                    <div className="mt-2 flex items-baseline gap-3">
                      <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 font-mono">{duoData.win} <span className="text-xs font-normal text-slate-400">胜</span></span>
                      <span className="text-2xl font-bold text-rose-600 dark:text-rose-400 font-mono">{duoData.lose} <span className="text-xs font-normal text-slate-400">负</span></span>
                    </div>
                    <p className="text-xs text-slate-400 mt-2 font-mono">
                      净胜场: <strong className={duoData.win - duoData.lose >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}>
                        {duoData.win - duoData.lose > 0 ? `+${duoData.win - duoData.lose}` : duoData.win - duoData.lose}
                      </strong>
                    </p>
                  </div>

                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">组合评价</span>
                    <div className="mt-2">
                      {duoData.winRate >= 60 ? (
                        <p className="text-base font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                          <Sparkles size={16} /> 顶级通天代车队
                        </p>
                      ) : duoData.winRate >= 50 ? (
                        <p className="text-base font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                          <TrendingUp size={16} /> 稳健上分黄金档
                        </p>
                      ) : duoData.winRate >= 40 ? (
                        <p className="text-base font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                          <Swords size={16} /> 势均力敌磨砺组
                        </p>
                      ) : (
                        <p className="text-base font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                          <HeartCrack size={16} /> 欢声笑语送分队
                        </p>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 mt-2">
                      {duoData.winRate >= 50 ? '两位战友合体胜率过半，默契十足！' : '相聚即是快乐，救赎之路仍在继续。'}
                    </p>
                  </div>

                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">最近同队比赛</span>
                    <div className="mt-2">
                      <p className="text-sm font-bold text-slate-800 dark:text-white font-mono">
                        {duoData.matches[0]?.start_time ? formatTimeAgo(duoData.matches[0].start_time) : '无记录'}
                      </p>
                    </div>
                    <p className="text-xs text-slate-400 mt-2">
                      共拉取最近 {duoData.matches.length} 场同队比赛
                    </p>
                  </div>
                </div>

                {/* Duo Shared Matches Table */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 sm:p-5 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      {duoData.player1.name} 与 {duoData.player2.name} 共同出战历史对局
                    </h3>
                    <span className="text-[11px] sm:text-xs text-slate-400">已展示 {duoData.matches.length} 场（共 {duoData.games} 场）</span>
                  </div>

                  {/* Mobile Duo Match Cards (< md) */}
                  <div className="md:hidden space-y-2.5">
                    {duoData.matches.map((m) => {
                      const p1Hero = heroes[m.p1_hero_id];
                      const p2Hero = m.p2_hero_id ? heroes[m.p2_hero_id] : null;
                      return (
                        <div
                          key={m.match_id}
                          className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 p-3 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 text-[11px]">
                              <span className={cn(
                                "px-2 py-0.5 rounded font-bold text-[10px]",
                                m.is_win
                                  ? "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300"
                                  : "bg-rose-100 dark:bg-rose-500/20 text-rose-800 dark:text-rose-300"
                              )}>
                                {m.is_win ? '胜利' : '失败'}
                              </span>
                              <span className="font-mono text-slate-500">{formatDuration(m.duration)}</span>
                              <span className="text-slate-400">{formatTimeAgo(m.start_time)}</span>
                            </div>
                            <Link
                              to={`/match/${m.match_id}`}
                              className="inline-flex items-center gap-1 px-2 py-1 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-[11px] font-semibold rounded-md border border-slate-200 dark:border-slate-700"
                            >
                              <span>战报</span>
                              <ExternalLink size={10} />
                            </Link>
                          </div>

                          <div className="grid grid-cols-2 gap-2 pt-1.5 border-t border-slate-200/70 dark:border-slate-700/60 text-xs">
                            <div className="flex items-center gap-2 min-w-0">
                              <img
                                src={getHeroImageUrl(p1Hero?.img || p1Hero?.name || m.p1_hero_id)}
                                alt={getHeroDisplayName(m.p1_hero_id, p1Hero)}
                                referrerPolicy="no-referrer"
                                className="w-7 h-4.5 rounded object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                              />
                              <div className="min-w-0">
                                <p className="text-[10px] text-slate-400 truncate">{duoData.player1.name}</p>
                                <p className="font-mono text-[11px] font-bold text-slate-800 dark:text-slate-100">
                                  {m.p1_kills}/{m.p1_deaths}/{m.p1_assists}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 min-w-0">
                              {m.p2_hero_id ? (
                                <img
                                  src={getHeroImageUrl(p2Hero?.img || p2Hero?.name || m.p2_hero_id)}
                                  alt={getHeroDisplayName(m.p2_hero_id, p2Hero)}
                                  referrerPolicy="no-referrer"
                                  className="w-7 h-4.5 rounded object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                                />
                              ) : null}
                              <div className="min-w-0">
                                <p className="text-[10px] text-slate-400 truncate">{duoData.player2.name}</p>
                                <p className="font-mono text-[11px] font-bold text-slate-800 dark:text-slate-100">
                                  {m.p2_kills !== null && m.p2_kills !== undefined ? `${m.p2_kills}/${m.p2_deaths}/${m.p2_assists}` : '--'}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Desktop Table */}
                  <div className="hidden md:block overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs min-w-[660px]">
                      <thead>
                        <tr className="border-b border-slate-100 dark:border-slate-800 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                          <th className="pb-3 pl-2">对局结果</th>
                          <th className="pb-3">{duoData.player1.name} 英雄</th>
                          <th className="pb-3 text-center">{duoData.player1.name} KDA</th>
                          <th className="pb-3">{duoData.player2.name} 英雄</th>
                          <th className="pb-3 text-center">{duoData.player2.name} KDA</th>
                          <th className="pb-3 text-center">时长</th>
                          <th className="pb-3 text-center">时间</th>
                          <th className="pb-3 text-right pr-2">详情</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                        {duoData.matches.map((m) => {
                          const p1Hero = heroes[m.p1_hero_id];
                          const p2Hero = m.p2_hero_id ? heroes[m.p2_hero_id] : null;

                          return (
                            <tr key={m.match_id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                              {/* Result */}
                              <td className="py-3 pl-2">
                                <span className={cn(
                                  "px-2 py-0.5 rounded font-bold text-[10px]",
                                  m.is_win 
                                    ? "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 dark:border dark:border-emerald-500/40" 
                                    : "bg-rose-100 dark:bg-rose-500/20 text-rose-800 dark:text-rose-300 dark:border dark:border-rose-500/40"
                                )}>
                                  {m.is_win ? '胜利 WIN' : '失败 LOSS'}
                                </span>
                              </td>

                              {/* Player 1 Hero */}
                              <td className="py-3">
                                <div className="flex items-center gap-2">
                                  <img
                                    src={getHeroImageUrl(p1Hero?.img || p1Hero?.name || m.p1_hero_id)}
                                    alt={getHeroDisplayName(m.p1_hero_id, p1Hero)}
                                    referrerPolicy="no-referrer"
                                    className="w-8 h-5 rounded object-cover border border-slate-200 dark:border-slate-700 shadow-xs flex-shrink-0"
                                    onError={(e) => {
                                      // Fallback on image load error
                                      (e.target as HTMLImageElement).src = 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/pudge.png';
                                    }}
                                  />
                                  <span className="font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[130px]" title={getHeroDisplayName(m.p1_hero_id, p1Hero)}>
                                    {getHeroDisplayName(m.p1_hero_id, p1Hero)}
                                  </span>
                                </div>
                              </td>

                              {/* P1 KDA */}
                              <td className="py-3 text-center font-mono">
                                <span className="text-slate-900 dark:text-slate-100 font-bold">{m.p1_kills}</span>
                                <span className="text-slate-300 dark:text-slate-600 mx-1">/</span>
                                <span className="text-rose-600 dark:text-rose-400 font-bold">{m.p1_deaths}</span>
                                <span className="text-slate-300 dark:text-slate-600 mx-1">/</span>
                                <span className="text-slate-600 dark:text-slate-400 font-bold">{m.p1_assists}</span>
                              </td>

                              {/* Player 2 Hero */}
                              <td className="py-3">
                                {m.p2_hero_id ? (
                                  <div className="flex items-center gap-2">
                                    <img
                                      src={getHeroImageUrl(p2Hero?.img || p2Hero?.name || m.p2_hero_id)}
                                      alt={getHeroDisplayName(m.p2_hero_id, p2Hero)}
                                      referrerPolicy="no-referrer"
                                      className="w-8 h-5 rounded object-cover border border-slate-200 dark:border-slate-700 shadow-xs flex-shrink-0"
                                      onError={(e) => {
                                        // Fallback on image load error
                                        (e.target as HTMLImageElement).src = 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/pudge.png';
                                      }}
                                    />
                                    <span className="font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[130px]" title={getHeroDisplayName(m.p2_hero_id, p2Hero)}>
                                      {getHeroDisplayName(m.p2_hero_id, p2Hero)}
                                    </span>
                                  </div>
                                ) : (
                                  <span className="text-slate-400 dark:text-slate-500 text-[11px] italic">数据同步中</span>
                                )}
                              </td>

                              {/* P2 KDA */}
                              <td className="py-3 text-center font-mono">
                                {m.p2_kills !== null && m.p2_kills !== undefined && m.p2_deaths !== null && m.p2_deaths !== undefined && m.p2_assists !== null && m.p2_assists !== undefined ? (
                                  <>
                                    <span className="text-slate-900 dark:text-slate-100 font-bold">{m.p2_kills}</span>
                                    <span className="text-slate-300 dark:text-slate-600 mx-1">/</span>
                                    <span className="text-rose-600 dark:text-rose-400 font-bold">{m.p2_deaths}</span>
                                    <span className="text-slate-300 dark:text-slate-600 mx-1">/</span>
                                    <span className="text-slate-600 dark:text-slate-400 font-bold">{m.p2_assists}</span>
                                  </>
                                ) : (
                                  <span className="text-slate-300 dark:text-slate-600">--</span>
                                )}
                              </td>

                              {/* Duration */}
                              <td className="py-3 text-center text-slate-500 dark:text-slate-400 font-mono">
                                {formatDuration(m.duration)}
                              </td>

                              {/* Time */}
                              <td className="py-3 text-center text-slate-400 dark:text-slate-500">
                                {formatTimeAgo(m.start_time)}
                              </td>

                              {/* Action */}
                              <td className="py-3 text-right pr-2">
                                <Link
                                  to={`/match/${m.match_id}`}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-900 dark:hover:bg-slate-700 hover:text-white dark:hover:text-white text-slate-700 dark:text-slate-200 text-xs font-medium rounded border border-slate-200/60 dark:border-slate-700/60 transition-colors shadow-2xs"
                                >
                                  <span>战报</span>
                                  <ExternalLink size={11} />
                                </Link>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Load More Matches Control */}
                  <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="text-xs text-slate-500">
                      已展示 <span className="font-bold text-slate-800">{duoData.matches.length}</span> / 共 <span className="font-bold text-slate-800">{duoData.games}</span> 场共同对局
                    </div>

                    {duoData.matches.length < duoData.games ? (
                      <button
                        id="load-more-duo-matches-btn"
                        onClick={handleLoadMoreDuo}
                        disabled={loadingMoreDuo}
                        className={cn(
                          "w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-all border shadow-xs cursor-pointer",
                          loadingMoreDuo
                            ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed"
                            : "bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 border-slate-200 hover:border-slate-300 hover:shadow-sm active:scale-[0.98]"
                        )}
                      >
                        {loadingMoreDuo ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-slate-500" />
                            <span>正在加载更多对局数据...</span>
                          </>
                        ) : (
                          <>
                            <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                            <span>查看更多历史对局 (+30 场)</span>
                          </>
                        )}
                      </button>
                    ) : (
                      <span className="text-xs text-slate-400 font-medium flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                        已加载全部 {duoData.games} 场共同对局
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
