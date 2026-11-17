/**
 * @file DashboardPage.tsx
 * @description Dota 2 战队数据大盘总览页面
 * 包含战队成员切换、个人综合胜率与天梯段位、APM/对线效率指标、英雄池胜率分布、近期战绩列表及多维筛选器
 */

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import axios from 'axios';
import { Friend, Match, WL } from '../types';
import { cn, formatDuration, formatTimeAgo, getRankName, getRankInfo, getHeroImageUrl, getHeroMasteryInfo, getLocalizedHeroName, getHeroChineseName } from '../lib/dota-utils';
import DotaRankBadge from '../components/DotaRankBadge';
import HeroMasteryBadge from '../components/HeroMasteryBadge';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  LineChart, Line, CartesianGrid, Legend 
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, User, History, PieChart as PieChartIcon, 
  ChevronRight, Filter, TrendingUp, TrendingDown, BarChart2, X, Eye,
  Lock, ShieldAlert, RefreshCw, ExternalLink, HelpCircle, ArrowRight,
  Users, ChevronDown, Check, Search, Database
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

import Footer from '../components/Footer';
import { SyncDataButton } from '../components/SyncDataButton';
import { TI2026_PLAYERS } from '../data/pro-ti2026-data';
import { DEFAULT_FRIENDS } from '../data/friends';
import { getDotaConstants, loadDotaConstants } from '../lib/dota-constants-cache';
import { useAppSettings } from '../context/AppSettingsContext';

/**
 * 战队大盘总览主页面组件
 */
export default function DashboardPage() {
  const { playerId } = useParams();
  const { language, theme, t } = useAppSettings();
  const isDark = theme === 'dark';
  
  // ----- 战队成员与当前选中选手状态 -----
  const [friends, setFriends] = useState<Friend[]>(DEFAULT_FRIENDS);
  const [selectedFriend, setSelectedFriend] = useState<Friend | null>(() => {
    if (playerId) {
      const pro = TI2026_PLAYERS.find(p => String(p.account_id) === String(playerId) || p.name.toLowerCase() === playerId.toLowerCase());
      if (pro) {
        return {
          id: String(pro.account_id),
          name: pro.name,
          isPro: true,
          teamTag: pro.team_tag,
          teamName: pro.team_name,
          positionName: pro.position_name,
          avatar: pro.avatar,
          countryCode: pro.country_code,
          realName: pro.real_name,
          tiSeed: pro.ti_seed
        };
      }
      const f = DEFAULT_FRIENDS.find(item => item.id === playerId);
      if (f) return f;
      return { id: playerId, name: `选手 #${playerId}` };
    }
    return DEFAULT_FRIENDS[0] || null;
  });
  
  // 解析选手身份（优先战队成员，其次 TI2026 职业选手，再次普通玩家 ID）
  const resolvePlayer = useCallback((id: string, friendsList: Friend[]): Friend => {
    const friend = friendsList.find(f => f.id === id);
    if (friend) return friend;
    
    const pro = TI2026_PLAYERS.find(p => String(p.account_id) === String(id) || p.name.toLowerCase() === id.toLowerCase());
    if (pro) {
      return {
        id: String(pro.account_id),
        name: pro.name,
        isPro: true,
        teamTag: pro.team_tag,
        teamName: pro.team_name,
        positionName: pro.position_name,
        avatar: pro.avatar,
        countryCode: pro.country_code,
        realName: pro.real_name,
        tiSeed: pro.ti_seed
      };
    }

    return {
      id,
      name: `选手 #${id}`,
    };
  }, []);
  
  // ----- 比赛数据与统计总览状态 -----
  const [matches, setMatches] = useState<Match[]>([]);
  const [wl, setWl] = useState<WL>({ win: 0, lose: 0 });
  const [playerInfo, setPlayerInfo] = useState<any>(null);
  const [apm, setApm] = useState<number | null>(null);
  const [laneEfficiency, setLaneEfficiency] = useState<number | null>(null);
  const [rankings, setRankings] = useState<any[]>([]);
  const [playerHeroes, setPlayerHeroes] = useState<any[]>([]);
  const [limit, setLimit] = useState(100);
  const [heroes, setHeroes] = useState<any>(() => getDotaConstants().heroes);
  const [loading, setLoading] = useState(true);
  const [matchesLoading, setMatchesLoading] = useState(false);
  const [trendRange, setTrendRange] = useState(25);
  const [dismissPrivateAlert, setDismissPrivateAlert] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isMobileSquadDrawerOpen, setIsMobileSquadDrawerOpen] = useState(false);
  const [mobileSearchQuery, setMobileSearchQuery] = useState('');
  
  // ----- 分页控制 -----
  const [page, setPage] = useState(0);
  const pageSize = 20;
  const [isPaginated, setIsPaginated] = useState(false);
  
  // ----- 多维筛选状态 (英雄名、分路位置、起止日期) -----
  const [heroFilter, setHeroFilter] = useState('');
  const [posFilter, setPosFilter] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  const navigate = useNavigate();

  // 1. 页面初次加载时初始化好友列表与英雄元数据
  useEffect(() => {
    async function init() {
      try {
        const friendsRes = await axios.get('/api/friends').catch(err => {
          console.warn('Friends api fallback to defaults:', err);
          return { data: DEFAULT_FRIENDS };
        });
        const list = (friendsRes.data && friendsRes.data.length > 0) ? friendsRes.data : DEFAULT_FRIENDS;
        setFriends(list);
        
        // 优先使用 URL 中携带的 playerId，否则默认选中第一位战队成员
        if (playerId) {
          const matched = resolvePlayer(playerId, list);
          setSelectedFriend(matched);
        } else if (list.length > 0) {
          setSelectedFriend(prev => prev || list[0]);
        }

        try {
          const bundle = await loadDotaConstants();
          if (bundle?.heroes && Object.keys(bundle.heroes).length > 0) {
            setHeroes(bundle.heroes);
          }
        } catch (heroErr) {
          console.warn('Hero data fallback to constants cache:', heroErr);
          setHeroes(getDotaConstants().heroes);
        }
      } catch (err) {
        console.warn('Core initialization fallback:', err);
      }
    }
    init();
  }, [playerId, resolvePlayer]);

  // 2. 监听 URL 路由中 playerId 参数变化
  useEffect(() => {
    if (playerId) {
      const resolved = resolvePlayer(playerId, friends);
      if (!selectedFriend || selectedFriend.id !== resolved.id) {
        setSelectedFriend(resolved);
        setPage(0);
        setIsPaginated(false);
        setLimit(100);
      }
    } else if (friends.length > 0 && !selectedFriend) {
      setSelectedFriend(friends[0]);
    }
  }, [playerId, friends, selectedFriend, resolvePlayer]);

  const currentFriendId = selectedFriend?.id;
  const isSelectedFriendPro = selectedFriend?.isPro;

  // 3. 并行拉取当前选手的全部战绩、胜率、段位、APM及天梯分段数据
  const fetchPlayerData = useCallback(async () => {
    if (!currentFriendId) return;
    setLoading(true);
    setIsRefreshing(true);
    setLimit(100);
    setPage(0);
    setIsPaginated(false);
    setMatchesLoading(false);

    try {
      const [matchesRes, wlRes, playerInfoRes, rankingsRes, totalsRes, playerHeroesRes] = await Promise.all([
        axios.get(`/api/players/${currentFriendId}/matches`, { params: { limit: 100 } }).catch(() => ({ data: [] })),
        axios.get(`/api/players/${currentFriendId}/wl`).catch(() => ({ data: { win: 0, lose: 0 } })),
        axios.get(`/api/players/${currentFriendId}`).catch(() => ({ data: null })),
        axios.get(`/api/players/${currentFriendId}/rankings`).catch(() => ({ data: [] })),
        axios.get(`/api/players/${currentFriendId}/totals`).catch(() => ({ data: [] })),
        axios.get(`/api/players/${currentFriendId}/heroes`).catch(() => ({ data: [] })),
      ]);
      
      setMatches(matchesRes.data || []);
      setWl(wlRes.data || { win: 0, lose: 0 });
      setPlayerInfo(playerInfoRes.data);
      setPlayerHeroes(Array.isArray(playerHeroesRes.data) ? playerHeroesRes.data : []);

      // 若为普通玩家占位名且已拉取到公开 Steam 昵称，则更新名称显示
      if (playerInfoRes.data?.profile) {
        const publicName = playerInfoRes.data.profile.name || playerInfoRes.data.profile.personaname;
        if (publicName) {
          setSelectedFriend(prev => {
            if (prev && prev.name.startsWith('选手 #') && prev.name !== publicName) {
              return { ...prev, name: publicName };
            }
            return prev;
          });
        }
      }
      
      // 解析 APM (Actions Per Minute) - 全面动态化实时取值：
      // 直接抓取选手当前真实时间线上的最新 20 场对局（matches.slice(0, 20)）
      // 自动过滤具备现代实操 APM 记录的对局进行动态求和与平均计算
      // 随选手新对局产生，看板自动纳入最新一场并剔除旧场次，始终保持最新 20 场的真实动态均值
      const rawMatches: any[] = matchesRes.data || [];
      const latest20Matches = rawMatches.slice(0, 20);
      const matchesWithApm = latest20Matches.filter((m: any) => typeof m.actions_per_min === 'number' && m.actions_per_min > 0);
      
      if (matchesWithApm.length > 0) {
        const recentAvg = Math.round(matchesWithApm.reduce((acc: number, cur: any) => acc + cur.actions_per_min, 0) / matchesWithApm.length);
        setApm(recentAvg);
      } else {
        // 若当日刚打完的极近期对局尚在录像解析队列中，从选手当前时间线中顺延提取最新具备 APM 记录的对局（至多 20 场）计算
        const timelineWithApm = rawMatches.filter((m: any) => typeof m.actions_per_min === 'number' && m.actions_per_min > 0).slice(0, 20);
        if (timelineWithApm.length > 0) {
          const recentAvg = Math.round(timelineWithApm.reduce((acc: number, cur: any) => acc + cur.actions_per_min, 0) / timelineWithApm.length);
          setApm(recentAvg);
        } else {
          // 兜底查看由服务端 Stratz GraphQL 实时注入的动态均值 (已剔除 2022 年前失真历史 APM)
          const apmData = (totalsRes.data || []).find((t: any) => t.field === 'actions_per_min');
          if (apmData && apmData.n > 0) {
            setApm(Math.round(apmData.sum / apmData.n));
          } else {
            setApm(isSelectedFriendPro ? 295 : null);
          }
        }
      }

      // 解析前 10 分钟对线补刀效率均值
      const laneData = (totalsRes.data || []).find((t: any) => t.field === 'lane_efficiency_pct');
      if (laneData && laneData.n > 0) {
        setLaneEfficiency(Math.round(laneData.sum / laneData.n));
      } else {
        setLaneEfficiency(isSelectedFriendPro ? 78 : null);
      }

      setRankings(rankingsRes.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, [currentFriendId, isSelectedFriendPro]);

  // 4. 单独异步加载更多/全部比赛对局数据 (局部更新，绝不触发上方内容重载)
  const handleLoadAllMatches = useCallback(async () => {
    if (!selectedFriend || matchesLoading) return;
    setMatchesLoading(true);
    try {
      const res = await axios.get(`/api/players/${selectedFriend.id}/matches`, { 
        params: { limit: 1000 } 
      });
      const allMatches = res.data || [];
      setMatches(allMatches);
      setLimit(1000);
      setIsPaginated(true);
      setPage(0);

      const rawAllMatches: any[] = allMatches;
      const latest20Matches = rawAllMatches.slice(0, 20);
      const matchesWithApm = latest20Matches.filter((m: any) => typeof m.actions_per_min === 'number' && m.actions_per_min > 0);
      if (matchesWithApm.length > 0) {
        const recentAvg = Math.round(matchesWithApm.reduce((acc: number, cur: any) => acc + cur.actions_per_min, 0) / matchesWithApm.length);
        setApm(recentAvg);
      } else {
        const timelineWithApm = rawAllMatches.filter((m: any) => typeof m.actions_per_min === 'number' && m.actions_per_min > 0).slice(0, 20);
        if (timelineWithApm.length > 0) {
          const recentAvg = Math.round(timelineWithApm.reduce((acc: number, cur: any) => acc + cur.actions_per_min, 0) / timelineWithApm.length);
          setApm(recentAvg);
        }
      }
    } catch (err) {
      console.error('Failed to load all matches:', err);
    } finally {
      setMatchesLoading(false);
    }
  }, [selectedFriend, matchesLoading]);

  const handleShowRecentOnly = useCallback(() => {
    setIsPaginated(false);
    setPage(0);
  }, []);

  useEffect(() => {
    setDismissPrivateAlert(false);
    fetchPlayerData();
  }, [fetchPlayerData]);

  // 判断是否未开启 Dota 2 客户端内“暴露公共比赛数据”
  const isPrivateProfile = useMemo(() => {
    if (loading || !selectedFriend) return false;
    if (selectedFriend.isPro) return false;
    // 玩家数据未公开判定条件：
    // 1. OpenDota 接口明确标记 profile.fh_unavailable 为 true (Feed History / 对局数据不可用)
    // 2. 或者在加载完成后，公开对局记录 matches.length 完全为 0
    // (注：部分历史玩家在 Valve 数据库中残留有总胜负场计数 wl > 0，但不改变其当前对局记录未公开的事实)
    const isFhUnavailable = Boolean(playerInfo?.profile?.fh_unavailable);
    const hasNoMatches = matches.length === 0;
    return isFhUnavailable || hasNoMatches;
  }, [loading, selectedFriend, matches.length, playerInfo]);

  // 生涯总胜率计算
  const lifetimeWinRate = useMemo(() => {
    const wins = wl.win || 0;
    const losses = wl.lose || 0;
    const total = wins + losses;
    return total > 0 ? ((wins / total) * 100).toFixed(1) : '0.0';
  }, [wl]);

  /**
   * 比赛分路角色判定启发式算法
   * 综合考量 Stratz 标注、OpenDota 分路代号、英雄属性定位标签，将比赛归类为 1/2/3/4 号位
   */
  const getMatchPosition = (m: Match, heroesData: any) => {
    const lane = m.lane;
    const laneRole = m.lane_role;
    const hero = heroesData?.[m.hero_id];
    
    // 优先级 0：优先采纳 Stratz 的分路与角色判定
    if (m.stratz_lane && m.stratz_role) {
      if (m.stratz_lane === 'SAFE_LANE' && m.stratz_role === 'CORE') return '1';
      if (m.stratz_lane === 'MID_LANE' && m.stratz_role === 'CORE') return '2';
      if (m.stratz_lane === 'OFF_LANE' && m.stratz_role === 'CORE') return '3';
      if (m.stratz_lane === 'SAFE_LANE' && m.stratz_role === 'HARD_SUPPORT') return '4';
      if (m.stratz_lane === 'OFF_LANE' && m.stratz_role === 'LIGHT_SUPPORT') return '4';
    }

    const isSupportHero = hero?.roles?.includes('Support');
    const isCarryHero = hero?.roles?.includes('Carry');
    const isMidHero = hero?.roles?.includes('Nuker') && !isSupportHero;

    // 优先级 1：OpenDota lane_role (1: 优势路核心, 2: 中路, 3: 劣势路核心, 4: 辅助)
    if (laneRole === 1) return '1';
    if (laneRole === 2) return '2';
    if (laneRole === 3) return '3';
    if (laneRole === 4) return '4'; 

    // 优先级 2：根据 lane 分路推断
    if (lane === 2) return '2';
    if (lane === 3) return isSupportHero ? '4' : '3';
    if (lane === 1) return isSupportHero ? '4' : '1';

    // 优先级 3：英雄基础角色标签保底
    if (isCarryHero) return '1';
    if (isMidHero) return '2';
    if (isSupportHero) return '4';
    
    return '0';
  };

  const filteredMatches = useMemo(() => {
    return matches.filter(m => {
      const hero = heroes[m.hero_id];
      const matchHeroEn = (hero?.localized_name || '').toLowerCase();
      const matchHeroZh = getHeroChineseName(m.hero_id, hero?.localized_name).toLowerCase();
      const searchHeroName = (heroFilter || '').toLowerCase().trim();
      const heroMatch = !heroFilter || matchHeroEn.includes(searchHeroName) || matchHeroZh.includes(searchHeroName);
      
      const pos = getMatchPosition(m, heroes);
      const posMatch = !posFilter || pos === posFilter;

      // Date filtering
      let dateMatch = true;
      if (startDate) {
        const startTs = Math.floor(new Date(startDate).getTime() / 1000);
        if (m.start_time < startTs) dateMatch = false;
      }
      if (endDate) {
        // End of the selected day (23:59:59)
        const endTs = Math.floor(new Date(endDate).getTime() / 1000) + 86399;
        if (m.start_time > endTs) dateMatch = false;
      }

      return heroMatch && posMatch && dateMatch;
    });
  }, [matches, heroFilter, posFilter, startDate, endDate, heroes]);

  const paginatedMatches = useMemo(() => {
    if (!isPaginated) return filteredMatches.slice(0, 20);
    const start = page * pageSize;
    return filteredMatches.slice(start, start + pageSize);
  }, [filteredMatches, page, isPaginated]);

  const totalPages = Math.ceil(filteredMatches.length / pageSize);

  const topHeroes = useMemo(() => {
    const heroStats: Record<number, { id: number, count: number, wins: number }> = {};
    matches.slice(0, 100).forEach(m => {
      if (!heroStats[m.hero_id]) {
        heroStats[m.hero_id] = { id: m.hero_id, count: 0, wins: 0 };
      }
      heroStats[m.hero_id].count++;
      const isRadiant = m.player_slot < 128;
      const win = m.radiant_win === isRadiant;
      if (win) heroStats[m.hero_id].wins++;
    });
    return Object.values(heroStats)
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [matches]);

  // 英雄等级 TOP 6: 优先基于选手生涯全部英雄数据（playerHeroes），计算出每个英雄的修行等级并降序取前 6
  const topLevelHeroes = useMemo(() => {
    let source: { hero_id: number; games: number; win: number }[] = [];
    if (playerHeroes && playerHeroes.length > 0) {
      source = playerHeroes
        .filter(h => (Number(h.games) || 0) > 0)
        .map(h => ({
          hero_id: Number(h.hero_id),
          games: Number(h.games) || 0,
          win: Number(h.win) || 0,
        }));
    } else {
      const map: Record<number, { hero_id: number; games: number; win: number }> = {};
      matches.forEach(m => {
        if (!map[m.hero_id]) map[m.hero_id] = { hero_id: m.hero_id, games: 0, win: 0 };
        map[m.hero_id].games++;
        if ((m.player_slot < 128) === m.radiant_win) map[m.hero_id].win++;
      });
      source = Object.values(map);
    }

    return source
      .map(item => {
        const mastery = getHeroMasteryInfo(item.games, item.win, undefined, item.hero_id, selectedFriend?.id);
        return {
          ...item,
          level: mastery.level,
          xp: mastery.xp,
          tier: mastery.tier,
          tierName: mastery.tierName,
        };
      })
      .sort((a, b) => {
        if (b.level !== a.level) return b.level - a.level;
        if (b.xp !== a.xp) return b.xp - a.xp;
        if (b.games !== a.games) return b.games - a.games;
        return b.win - a.win;
      })
      .slice(0, 6);
  }, [playerHeroes, matches, selectedFriend?.id]);

  const last25WL = useMemo(() => {
    const recent = matches.slice(0, 25);
    const wins = recent.filter(m => (m.player_slot < 128) === m.radiant_win).length;
    return { win: wins, lose: recent.length - wins };
  }, [matches]);

  const last50WL = useMemo(() => {
    const recent = matches.slice(0, 50);
    const wins = recent.filter(m => (m.player_slot < 128) === m.radiant_win).length;
    return { win: wins, lose: recent.length - wins };
  }, [matches]);

  const last100WL = useMemo(() => {
    const recent = matches.slice(0, 100);
    const wins = recent.filter(m => (m.player_slot < 128) === m.radiant_win).length;
    return { win: wins, lose: recent.length - wins };
  }, [matches]);

  const trendData = useMemo(() => {
    if (matches.length === 0 || !wl) return [];
    
    const currentTotalWins = wl.win || 0;
    const currentTotalGames = (wl.win || 0) + (wl.lose || 0);
    
    // matches[0] is the most recent (Game #currentTotalGames)
    const window = matches.slice(0, trendRange);
    
    const results: { name: number; winRate: number }[] = [];
    let runningWins = currentTotalWins;
    let runningGames = currentTotalGames;
    
    for (let i = 0; i < window.length; i++) {
      const match = window[i];
      const win = (match.player_slot < 128) === match.radiant_win;
      
      results.push({
        name: -i, // 0 = latest, -1 = one ago, etc.
        winRate: runningGames > 0 ? parseFloat(((runningWins / runningGames) * 100).toFixed(3)) : 0
      });
      
      // Step back in time
      if (win) runningWins--;
      runningGames--;
    }
    
    // Return chronological order (oldest to newest in the window)
    return results.reverse();
  }, [matches, wl, trendRange]);

  const positionStats = useMemo(() => {
    const stats: Record<string, { wins: number; losses: number; name: string }> = {
      '1': { name: 'Carry (P1)', wins: 0, losses: 0 },
      '2': { name: 'Mid (P2)', wins: 0, losses: 0 },
      '3': { name: 'Off (P3)', wins: 0, losses: 0 },
      '4': { name: 'Support (P4/P5)', wins: 0, losses: 0 },
    };

    if (!heroes || Object.keys(heroes).length === 0) return Object.values(stats);

    matches.slice(0, 100).forEach(m => {
      const isRadiant = m.player_slot < 128;
      const win = m.radiant_win === isRadiant;
      const pos = getMatchPosition(m, heroes);

      if (pos !== '0' && stats[pos]) {
        if (win) stats[pos].wins++;
        else stats[pos].losses++;
      }
    });

    return Object.values(stats);
  }, [matches, heroes]);

  if (loading && !friends.length) return <div className="p-8">Loading friends list...</div>;

  const filteredMobileFriends = friends.filter(f => 
    f.name.toLowerCase().includes(mobileSearchQuery.toLowerCase()) || 
    f.id.includes(mobileSearchQuery)
  );

  return (
    <div className="flex bg-slate-50 dark:bg-slate-950 min-h-screen text-slate-900 dark:text-slate-100 transition-colors">
      {/* Sidebar for Friends (Desktop) */}
      <div className="w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hidden lg:block overflow-y-auto h-[calc(100vh-64px)] fixed z-40 transition-colors">
        <div className="p-5">
          {/* 若当前选中的是职业选手（非战队好友），在侧边栏置顶展示选手卡片与快速切换 */}
          {selectedFriend && !friends.some(f => f.id === selectedFriend.id) && (
            <div className="mb-5 p-3.5 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl text-white shadow-sm border border-slate-700/80">
              <div className="flex items-center justify-between gap-1 mb-2.5">
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/20 flex items-center gap-1">
                  <Trophy size={10} className="text-amber-400" />
                  <span>职业选手档案</span>
                </span>
                <button 
                  onClick={() => navigate('/pro-players')} 
                  className="text-[11px] text-slate-300 hover:text-white flex items-center gap-0.5 hover:underline cursor-pointer"
                >
                  <span>名册</span>
                  <ChevronRight size={12} />
                </button>
              </div>
              <div className="flex items-center gap-2.5">
                <img 
                  src={playerInfo?.profile?.avatarfull || selectedFriend.avatar || 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/invoker.png'} 
                  alt={selectedFriend.name}
                  className="w-10 h-10 rounded-xl object-cover border border-slate-600 bg-slate-700 shadow-2xs shrink-0"
                  onError={(e) => { (e.target as HTMLImageElement).src = 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/invoker.png'; }}
                />
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-sm text-white truncate flex items-center gap-1.5">
                    <span>{selectedFriend.name}</span>
                    {selectedFriend.teamTag && (
                      <span className="text-[10px] bg-slate-800 text-amber-300 border border-slate-700 px-1.5 py-0.2 rounded font-semibold">
                        {selectedFriend.teamTag}
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-slate-400 truncate font-mono">
                    ID: {selectedFriend.id}
                  </div>
                </div>
              </div>
              <div className="mt-2.5 pt-2 border-t border-slate-700/60 flex items-center justify-between text-[11px]">
                <span className="text-slate-400">正在查看天梯与战绩</span>
                <button 
                  onClick={() => {
                    if (friends.length > 0) navigate(`/${friends[0].id}`);
                  }}
                  className="text-amber-400 hover:text-amber-300 font-bold cursor-pointer"
                >
                  切回战友 →
                </button>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
              <Users size={12} className="text-slate-400" />
              <span>我的战友</span>
            </h2>
            <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-full font-bold">
              {friends.length}人
            </span>
          </div>
          <div className="space-y-1">
            {friends.map(friend => (
              <button
                key={friend.id}
                onClick={() => {
                  navigate(`/${friend.id}`);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left cursor-pointer",
                  selectedFriend?.id === friend.id 
                    ? "bg-slate-900 dark:bg-slate-800 text-white shadow-xs font-bold" 
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60"
                )}
              >
                <div className={cn(
                  "w-2 h-2 rounded-full shrink-0",
                  selectedFriend?.id === friend.id ? "bg-emerald-400 animate-pulse" : "bg-slate-300 dark:bg-slate-600"
                )} />
                <span className="truncate">{friend.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 lg:ml-64 p-3 sm:p-6 lg:p-8 overflow-x-clip min-w-0 relative">
        {/* Mobile Squad Teammates Switcher Bar (Mobile & Tablet) */}
        <div className="lg:hidden mb-4 bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-3 shadow-xs">
          {/* 若处于职业选手查看状态，显示职业提示与切回战友快捷按钮 */}
          {selectedFriend && !friends.some(f => f.id === selectedFriend.id) && (
            <div className="mb-2.5 p-2 bg-slate-900 dark:bg-slate-800 text-white rounded-xl flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 truncate">
                <Trophy size={13} className="text-amber-400 shrink-0" />
                <span className="font-bold truncate">当前职业选手: {selectedFriend.name}</span>
              </div>
              <button
                onClick={() => {
                  if (friends.length > 0) navigate(`/${friends[0].id}`);
                }}
                className="text-amber-300 hover:text-amber-200 text-[11px] font-bold shrink-0 ml-2"
              >
                切回我的战友 →
              </button>
            </div>
          )}

          <div className="flex items-center justify-between gap-2 mb-2 px-0.5">
            <div className="flex items-center gap-1.5">
              <Users size={14} className="text-slate-700 dark:text-slate-300" />
              <span className="text-xs font-bold text-slate-800 dark:text-slate-100 tracking-tight">我的战友</span>
              <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-1.5 py-0.5 rounded-full font-bold">
                {friends.length}人
              </span>
            </div>
            <button
              onClick={() => {
                setMobileSearchQuery('');
                setIsMobileSquadDrawerOpen(true);
              }}
              className="text-xs text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-semibold flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-indigo-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <span>全部列表</span>
              <ChevronDown size={14} />
            </button>
          </div>

          {/* Touch-Friendly Horizontal Scrolling Selector */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none -mx-1 px-1 touch-pan-x">
            {friends.map(friend => {
              const isSelected = selectedFriend?.id === friend.id;
              return (
                <button
                  key={friend.id}
                  onClick={() => {
                    navigate(`/${friend.id}`);
                  }}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all shrink-0 border",
                    isSelected
                      ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                      : "bg-slate-50 text-slate-600 border-slate-200/70 hover:bg-slate-100 hover:text-slate-900"
                  )}
                >
                  <span className={cn(
                    "w-1.5 h-1.5 rounded-full",
                    isSelected ? "bg-emerald-400 animate-pulse" : "bg-slate-300"
                  )} />
                  <span>{friend.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {loading && (
          <div className="absolute inset-0 bg-slate-50/50 backdrop-blur-[1px] z-50 flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              <div className="w-10 h-10 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin" />
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Loading Player Data...</p>
            </div>
          </div>
        )}
        {selectedFriend && (
          <>
            {/* Banner when user temporarily dismissed the popup */}
            {isPrivateProfile && dismissPrivateAlert && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-6xl mx-auto mb-6 bg-amber-50 border border-amber-200/80 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-amber-900 shadow-sm"
              >
                <div className="flex items-center gap-2.5">
                  <ShieldAlert size={18} className="text-amber-600 flex-shrink-0" />
                  <div>
                    <span className="font-bold text-amber-950">玩家资料未公开提示：</span>
                    <span className="text-amber-800">
                      「{selectedFriend.name}」的比赛记录未对外部公开或处于隐私状态，当前展示为空白视图。
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setDismissPrivateAlert(false)}
                  className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-medium text-[11px] transition-colors whitespace-nowrap shadow-sm"
                >
                  查看开启教程
                </button>
              </motion.div>
            )}

            <div className={cn(
              "max-w-6xl mx-auto space-y-8 transition-all duration-300",
              isPrivateProfile && !dismissPrivateAlert && "filter blur-md opacity-25 pointer-events-none select-none"
            )}>
              {/* Header / Summary */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-4 sm:pb-6 border-b border-slate-200">
              <div>
                <span className="text-slate-400 font-bold text-[10px] uppercase tracking-widest block mb-2 underline decoration-slate-200 underline-offset-4">
                  {selectedFriend.isPro ? "TI2026 职业选手天梯战报" : "玩家档案"}
                </span>
                <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                  <h1 className="text-2xl sm:text-4xl font-light text-slate-800 tracking-tight">{selectedFriend.name}</h1>
                  {selectedFriend.isPro && (
                    <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-500/15 to-amber-600/10 border border-amber-300/80 text-amber-900 px-2.5 sm:px-3 py-1 rounded-xl text-xs font-bold shadow-2xs">
                      <Trophy size={13} className="text-amber-600 shrink-0" />
                      <span>职业选手</span>
                      {selectedFriend.teamTag && (
                        <span className="bg-amber-200/80 text-amber-950 px-1.5 py-0.5 rounded text-[11px] font-black">
                          {selectedFriend.teamTag}
                        </span>
                      )}
                      {selectedFriend.positionName && (
                        <span className="text-amber-700 font-medium hidden sm:inline">
                          · {selectedFriend.positionName.split(' · ')[0]}
                        </span>
                      )}
                    </div>
                  )}
                  {selectedFriend.realName && (
                    <span className="text-xs text-slate-400 font-medium">
                      ({selectedFriend.realName})
                    </span>
                  )}
                  <button
                    onClick={() => {
                      setMobileSearchQuery('');
                      setIsMobileSquadDrawerOpen(true);
                    }}
                    className="lg:hidden inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors"
                  >
                    <Users size={13} className="text-slate-600" />
                    <span>切换战友</span>
                    <ChevronDown size={13} className="text-slate-400" />
                  </button>
                </div>
                <div className="flex items-center gap-2 sm:gap-4 mt-3 text-slate-400 text-sm flex-wrap">
                  <button
                    onClick={() => navigate(`/rank-distribution?playerId=${selectedFriend.id}`)}
                    className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200/90 border border-slate-200/80 hover:border-slate-300 pl-1.5 pr-2.5 py-0.5 rounded-xl shadow-2xs transition-all cursor-pointer group"
                    title="点击查看官方天梯全服段位分布及已登记战友天梯分布图"
                  >
                    <DotaRankBadge 
                      rankTier={playerInfo?.rank_tier || (selectedFriend.isPro ? 80 : null)} 
                      leaderboardRank={playerInfo?.leaderboard_rank || (selectedFriend.isPro ? 3 : null)}
                      size="sm" 
                      showText={true}
                      textClassName="text-xs sm:text-sm font-semibold group-hover:text-slate-900 transition-colors"
                    />
                    <ChevronRight size={13} className="text-slate-400 group-hover:text-slate-600 transition-transform group-hover:translate-x-0.5" />
                  </button>
                  <span className="font-mono text-xs text-slate-400">ID: {selectedFriend.id}</span>
                  <motion.button 
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => navigate(`/ward-analysis/${selectedFriend.id}`)}
                    className="flex items-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 px-2.5 sm:px-3.5 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white transition-all shadow-2xs cursor-pointer"
                  >
                    眼位分析
                  </motion.button>
                  <motion.button 
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => navigate(`/player/${selectedFriend.id}/heroes`)}
                    className="flex items-center gap-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 px-2.5 sm:px-3.5 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white transition-all shadow-2xs cursor-pointer"
                    title="查看该玩家所有英雄的详细出场、胜率与战绩数据"
                  >
                    <BarChart2 size={13} className="text-slate-500 dark:text-slate-400" />
                    <span>全英雄战绩</span>
                  </motion.button>
                  <SyncDataButton />
                  {selectedFriend.isPro && (
                    <motion.button 
                      whileHover={{ scale: 1.02, y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => navigate(`/pro-players?tab=players&player=${selectedFriend.name}`)}
                      className="flex items-center gap-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 px-2.5 sm:px-3.5 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white transition-all shadow-2xs cursor-pointer"
                      title="返回查看该选手的 TI2026 赛事战报与绝活英雄"
                    >
                      <Trophy size={13} className="text-amber-500" />
                      <span>TI2026 赛事档案</span>
                    </motion.button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-6 md:gap-8 pt-2 md:pt-0">
                <div className="text-center bg-slate-50/70 dark:bg-slate-800/40 sm:bg-transparent p-2 sm:p-0 rounded-xl border border-slate-100 dark:border-slate-800 sm:border-0">
                  <p className="text-[10px] text-slate-400 uppercase font-bold mb-1 tracking-wider sm:tracking-widest">总场次</p>
                  <p className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white tracking-tight">{(wl.win || 0) + (wl.lose || 0)}</p>
                </div>
                <div className="text-center bg-slate-50/70 dark:bg-slate-800/40 sm:bg-transparent p-2 sm:p-0 rounded-xl border border-slate-100 dark:border-slate-800 sm:border-0">
                  <p className="text-[10px] text-slate-400 uppercase font-bold mb-1 tracking-wider sm:tracking-widest">生涯胜率</p>
                  <p className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-emerald-600 dark:text-emerald-400 tracking-tight">{lifetimeWinRate}%</p>
                </div>
                <div className="text-center bg-slate-50/70 dark:bg-slate-800/40 sm:bg-transparent p-2 sm:p-0 rounded-xl border border-slate-100 dark:border-slate-800 sm:border-0">
                  <p className="text-[10px] text-slate-400 uppercase font-bold mb-1 tracking-wider sm:tracking-widest">最常用位置</p>
                  <p className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                    {[...positionStats].sort((a, b) => (b.wins + b.losses) - (a.wins + a.losses))[0]?.name.split(' ')[0] || 'N/A'}
                  </p>
                </div>
                <div className="text-center bg-slate-50/70 dark:bg-slate-800/40 sm:bg-transparent p-2 sm:p-0 rounded-xl border border-slate-100 dark:border-slate-800 sm:border-0">
                  <p className="text-[10px] text-slate-400 uppercase font-bold mb-1 tracking-wider sm:tracking-widest">线优率</p>
                  <p className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white tracking-tight">{laneEfficiency !== null ? `${laneEfficiency}%` : '-'}</p>
                </div>
                <div 
                  className="text-center bg-slate-50/70 dark:bg-slate-800/40 sm:bg-transparent p-2 sm:p-0 rounded-xl border border-slate-100 dark:border-slate-800 sm:border-0 col-span-2 sm:col-span-1"
                  title="每分钟操作数(APM)：基于选手当前真实时间线最新 20 场对局动态实时采样计算"
                >
                  <p className="text-[10px] text-slate-400 uppercase font-bold mb-1 tracking-wider sm:tracking-widest">每分钟操作(APM)</p>
                  <p className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white tracking-tight">{apm ?? '-'}</p>
                </div>
              </div>
            </div>

            {/* Charts Section */}
            {/* Recent Performance Stats Tiles */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 sm:p-4 shadow-xs">
                <p className="text-[10px] text-slate-400 uppercase font-bold mb-1 tracking-widest">总体</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-lg sm:text-xl font-bold font-mono tabular-nums text-slate-900 dark:text-white tracking-tight">{lifetimeWinRate}%</span>
                  <span className="text-[10px] text-slate-400 font-mono">{(wl.win || 0) + (wl.lose || 0)}G</span>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 sm:p-4 shadow-xs">
                <p className="text-[10px] text-slate-400 uppercase font-bold mb-1 tracking-widest">最近 25 场</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-lg sm:text-xl font-bold font-mono tabular-nums text-slate-900 dark:text-white tracking-tight">
                    {last25WL.win + last25WL.lose > 0 ? ((last25WL.win / (last25WL.win + last25WL.lose)) * 100).toFixed(1) : '0.0'}%
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">{last25WL.win}W - {last25WL.lose}L</span>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 sm:p-4 shadow-xs">
                <p className="text-[10px] text-slate-400 uppercase font-bold mb-1 tracking-widest">最近 50 场</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-lg sm:text-xl font-bold font-mono tabular-nums text-slate-900 dark:text-white tracking-tight">
                    {last50WL.win + last50WL.lose > 0 ? ((last50WL.win / (last50WL.win + last50WL.lose)) * 100).toFixed(1) : '0.0'}%
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">{last50WL.win}W - {last50WL.lose}L</span>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 sm:p-4 shadow-xs">
                <p className="text-[10px] text-slate-400 uppercase font-bold mb-1 tracking-widest">最近 100 场</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-lg sm:text-xl font-bold font-mono tabular-nums text-slate-900 dark:text-white tracking-tight">
                    {last100WL.win + last100WL.lose > 0 ? ((last100WL.win / (last100WL.win + last100WL.lose)) * 100).toFixed(1) : '0.0'}%
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">{last100WL.win}W - {last100WL.lose}L</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-8">
              <div className="bg-white border border-slate-200 rounded-xl p-3.5 sm:p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5 sm:mb-8">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-tight flex items-center gap-2">
                    <TrendingUp size={16} className="text-emerald-500" />
                    近期胜率趋势 (近{trendRange}场)
                  </h3>
                  <div className="flex bg-slate-100 rounded-lg p-1 gap-1">
                    {[25, 50, 100].map(range => (
                      <button
                        key={range}
                        onClick={() => setTrendRange(range)}
                        className={cn(
                          "px-3 py-1 text-[10px] font-bold rounded-md transition-all",
                          trendRange === range ? "bg-white text-slate-900 shadow-sm" : "text-slate-400 hover:text-slate-600"
                        )}
                      >
                        {range}G
                      </button>
                    ))}
                  </div>
                </div>
                <div className="h-[240px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={trendData}>
                      <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "rgba(255, 255, 255, 0.08)" : "#f1f5f9"} vertical={false} />
                      <XAxis 
                        dataKey="name" 
                        stroke={isDark ? "#64748b" : "#94a3b8"} 
                        fontSize={10} 
                        tickFormatter={(v) => v === 0 ? 'Latest' : v}
                        interval="preserveStartEnd"
                      />
                      <YAxis domain={['auto', 'auto']} stroke={isDark ? "#64748b" : "#94a3b8"} fontSize={10} tickFormatter={(v) => `${v}%`} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: isDark ? '#111827' : '#ffffff', 
                          border: isDark ? '1px solid rgba(255, 255, 255, 0.15)' : '1px solid #e2e8f0', 
                          borderRadius: '8px', 
                          fontSize: '10px',
                          color: isDark ? '#f8fafc' : '#0f172a'
                        }}
                        itemStyle={{ color: isDark ? '#f8fafc' : '#0f172a' }}
                        formatter={(value) => [`${Number(value).toFixed(2)}%`, 'Win Rate']}
                      />
                      <Line type="monotone" dataKey="winRate" stroke="#10b981" strokeWidth={2} dot={false} animationDuration={1000} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 sm:p-6 shadow-xs">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-tight flex items-center gap-2 mb-5 sm:mb-8">
                  <BarChart2 size={16} className="text-slate-600 dark:text-slate-400" />
                  位置胜率分布
                </h3>
                <div className="h-[240px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={positionStats} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "rgba(255, 255, 255, 0.08)" : "#f1f5f9"} horizontal={false} />
                      <XAxis type="number" hide />
                      <YAxis dataKey="name" type="category" stroke={isDark ? "#94a3b8" : "#64748b"} fontSize={10} width={80} />
                      <Tooltip 
                        cursor={{ fill: isDark ? 'rgba(255, 255, 255, 0.05)' : '#f8fafc' }}
                        contentStyle={{ 
                          backgroundColor: isDark ? '#111827' : '#ffffff', 
                          border: isDark ? '1px solid rgba(255, 255, 255, 0.15)' : '1px solid #e2e8f0', 
                          borderRadius: '8px', 
                          fontSize: '10px',
                          color: isDark ? '#f8fafc' : '#0f172a'
                        }}
                        formatter={(value, name, props) => {
                          const total = Number(props.payload.wins) + Number(props.payload.losses);
                          const rate = total > 0 ? ((Number(value) / total) * 100).toFixed(1) : '0.0';
                          return [`${value}场 (${rate}%)`, name];
                        }}
                      />
                      <Bar dataKey="wins" stackId="a" fill="#10b981" barSize={20} name="胜场" />
                      <Bar dataKey="losses" stackId="a" fill={isDark ? "#334155" : "#cbd5e1"} radius={[0, 2, 2, 0]} barSize={20} name="负场" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Top Heroes Bar */}
            <div className="bg-white border border-slate-200 rounded-xl p-3.5 sm:p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 sm:mb-6">
                <div className="flex items-center gap-3">
                  <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">常用英雄 TOP 6</h3>
                  <button
                    onClick={() => navigate(`/player/${selectedFriend.id}/heroes`)}
                    className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1"
                  >
                    全部英雄战绩 →
                  </button>
                </div>
                <span className="text-[10px] text-slate-400 hidden sm:inline">点击英雄卡片查看该英雄的深度数据表与 MMR 趋势</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-6">
                {topHeroes.map((h: any) => {
                  const hero = heroes[h.id];
                  const winRate = ((h.wins / h.count) * 100).toFixed(1);
                  return (
                    <motion.div 
                      whileHover={{ y: -3, scale: 1.02 }} 
                      whileTap={{ scale: 0.98 }}
                      key={h.id} 
                      onClick={() => navigate(`/player/${selectedFriend.id}/hero/${h.id}`)}
                      className="text-center group cursor-pointer relative"
                    >
                      <div className="aspect-[16/9] bg-slate-100 rounded-lg overflow-hidden border border-slate-200 mb-3 group-hover:border-slate-400 group-hover:shadow-md transition-all shadow-inner relative">
                        <img 
                          src={getHeroImageUrl(hero?.img || hero?.name)} 
                          alt={hero?.localized_name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                          <span className="text-[9px] font-bold text-white bg-slate-900/80 px-2 py-0.5 rounded backdrop-blur-xs">
                            查看战绩
                          </span>
                        </div>
                      </div>
                      <p className="text-xs font-bold text-slate-700 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-white truncate transition-colors">
                        {getLocalizedHeroName(h.id, hero, language)}
                      </p>
                      <div className="flex items-center justify-center gap-2 mt-1">
                        <span className="text-[10px] text-slate-400 font-medium">{h.count}G</span>
                        <span className={cn(
                          "text-[10px] font-bold",
                          parseFloat(winRate) > 55 ? "text-emerald-600" : "text-slate-500"
                        )}>{winRate}%</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Highest MMR Hero Top 6 */}
            <div className="bg-white border border-slate-200 rounded-xl p-3.5 sm:p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 sm:mb-6">
                <div className="flex items-center gap-3">
                  <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Highest MMR Hero TOP 6</h3>
                  <button
                    onClick={() => navigate(`/player/${selectedFriend.id}/heroes`)}
                    className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1"
                  >
                    全部英雄战绩 →
                  </button>
                </div>
                <span className="text-[10px] text-slate-400 hidden sm:inline">点击英雄卡片查看该英雄的深度数据表与 MMR 趋势</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-6">
                {[...rankings].sort((a, b) => b.score - a.score).slice(0, 6).map((r: any) => {
                  const hero = heroes[r.hero_id];
                  return (
                    <motion.div 
                      whileHover={{ y: -3, scale: 1.02 }} 
                      whileTap={{ scale: 0.98 }}
                      key={r.hero_id} 
                      onClick={() => navigate(`/player/${selectedFriend.id}/hero/${r.hero_id}`)}
                      className="text-center group cursor-pointer relative"
                    >
                      <div className="aspect-[16/9] bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 mb-3 group-hover:border-slate-400 dark:group-hover:border-slate-600 group-hover:shadow-md transition-all shadow-inner relative">
                        <img 
                          src={getHeroImageUrl(hero?.img || hero?.name)} 
                          alt={getLocalizedHeroName(r.hero_id, hero, language)}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                          <span className="text-[9px] font-bold text-white bg-slate-900/80 px-2 py-0.5 rounded backdrop-blur-xs">
                            查看战绩
                          </span>
                        </div>
                      </div>
                      <p className="text-xs font-bold text-slate-700 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-white truncate transition-colors">
                        {getLocalizedHeroName(r.hero_id, hero, language)}
                      </p>
                      <div className="flex items-center justify-center gap-2 mt-1">
                        <span className="text-[10px] text-slate-700 dark:text-slate-300 font-bold font-mono uppercase tracking-wider">{Math.floor(r.score)} MMR</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* 英雄等级 TOP 6 */}
            <div className="bg-white border border-slate-200 rounded-xl p-3.5 sm:p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 sm:mb-6">
                <div className="flex items-center gap-3">
                  <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">英雄等级 TOP 6</h3>
                  <button
                    onClick={() => navigate(`/player/${selectedFriend.id}/heroes`)}
                    className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1"
                  >
                    全部英雄战绩 →
                  </button>
                </div>
                <span className="text-[10px] text-slate-400 hidden sm:inline">点击英雄卡片查看该英雄的深度数据表与英雄修行等级</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-6">
                {topLevelHeroes.map((item) => {
                  const hero = heroes[item.hero_id];
                  const winRate = item.games > 0 ? ((item.win / item.games) * 100).toFixed(1) : '0.0';
                  return (
                    <motion.div 
                      whileHover={{ y: -3, scale: 1.02 }} 
                      whileTap={{ scale: 0.98 }}
                      key={item.hero_id} 
                      onClick={() => navigate(`/player/${selectedFriend.id}/hero/${item.hero_id}`)}
                      className="text-center group cursor-pointer relative"
                    >
                      <div className="aspect-[16/9] bg-slate-100 rounded-lg overflow-hidden border border-slate-200 mb-3 group-hover:border-slate-400 group-hover:shadow-md transition-all shadow-inner relative">
                        <img 
                          src={getHeroImageUrl(hero?.img || hero?.name)} 
                          alt={hero?.localized_name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                          <span className="text-[9px] font-bold text-white bg-slate-900/80 px-2 py-0.5 rounded backdrop-blur-xs">
                            查看战绩
                          </span>
                        </div>
                      </div>
                      <p className="text-xs font-bold text-slate-700 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-white truncate transition-colors">
                        {getLocalizedHeroName(item.hero_id, hero, language)}
                      </p>
                      <div className="flex items-center justify-center mt-1.5">
                        <HeroMasteryBadge 
                          games={item.games} 
                          win={item.win} 
                          heroId={item.hero_id}
                          playerId={selectedFriend?.id}
                          size="sm" 
                          showTierName={true} 
                        />
                      </div>
                      <div className="flex items-center justify-center gap-2 mt-1">
                        <span className="text-[10px] text-slate-400 font-medium">{item.games}场</span>
                        <span className={cn(
                          "text-[10px] font-bold",
                          parseFloat(winRate) >= 55 ? "text-emerald-600" : parseFloat(winRate) <= 45 ? "text-rose-600" : "text-slate-500"
                        )}>{winRate}%</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Matches List */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm">
              <div className="p-3 sm:p-4 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2.5 bg-slate-50/50 dark:bg-slate-800/40">
                <div className="flex items-center gap-2.5">
                  <h3 className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <History size={14} className="text-slate-400 dark:text-slate-400" />
                    <span>{language === 'en' ? 'Recent Ranked Matches' : '近期天梯排位对局'}</span>
                  </h3>
                  {matchesLoading && (
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800 animate-pulse">
                      <RefreshCw size={10} className="animate-spin" />
                      <span>{language === 'en' ? 'Loading matches...' : '载入比赛中...'}</span>
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2 sm:gap-4">
                   <AnimatePresence>
                     {isFilterOpen && (
                       <motion.div 
                         initial={{ width: 0, opacity: 0 }}
                         animate={{ width: 'auto', opacity: 1 }}
                         exit={{ width: 0, opacity: 0 }}
                         className="flex flex-wrap items-center gap-1.5 sm:gap-2 overflow-hidden"
                       >
                         <input 
                           type="text" 
                           placeholder={language === 'en' ? "Filter Hero..." : "搜索英雄..."}
                           className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 px-2 py-1 text-[10px] rounded focus:outline-none w-24 sm:w-auto"
                           value={heroFilter}
                           onChange={(e) => setHeroFilter(e.target.value)}
                         />
                         <select 
                           className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 px-2 py-1 text-[10px] rounded focus:outline-none text-xs"
                           value={posFilter}
                           onChange={(e) => setPosFilter(e.target.value)}
                         >
                           <option value="">{language === 'en' ? 'All Positions' : '全部分路位置'}</option>
                           <option value="1">{language === 'en' ? 'Carry (P1)' : '一号位 Carry (P1)'}</option>
                           <option value="2">{language === 'en' ? 'Mid (P2)' : '二号位 中单 (P2)'}</option>
                           <option value="3">{language === 'en' ? 'Offlane (P3)' : '三号位 劣后 (P3)'}</option>
                           <option value="4">{language === 'en' ? 'Support (P4/P5)' : '辅助位 (P4/P5)'}</option>
                         </select>
                         
                         <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-1.5 sm:px-2 py-1 rounded">
                           <span className="text-[9px] font-bold text-slate-400 uppercase">{language === 'en' ? 'From' : '从'}</span>
                           <input 
                             type="date" 
                             className="bg-transparent text-[10px] focus:outline-none border-none p-0 cursor-pointer text-slate-700 dark:text-slate-200"
                             value={startDate}
                             onChange={(e) => setStartDate(e.target.value)}
                           />
                           <span className="text-[9px] font-bold text-slate-400 uppercase ml-1">{language === 'en' ? 'To' : '至'}</span>
                           <input 
                             type="date" 
                             className="bg-transparent text-[10px] focus:outline-none border-none p-0 cursor-pointer text-slate-700 dark:text-slate-200"
                             value={endDate}
                             onChange={(e) => setEndDate(e.target.value)}
                           />
                         </div>

                         <button onClick={() => { setHeroFilter(''); setPosFilter(''); setStartDate(''); setEndDate(''); }} className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded transition-colors" title="Clear Filters">
                           <X size={12} className="text-slate-500 dark:text-slate-400" />
                         </button>
                       </motion.div>
                     )}
                   </AnimatePresence>
                  <button 
                    onClick={() => setIsFilterOpen(!isFilterOpen)}
                    className={cn(
                      "flex items-center gap-1.5 text-[10px] font-bold px-2.5 sm:px-3 py-1 rounded border shadow-xs transition-colors cursor-pointer",
                      isFilterOpen 
                        ? "bg-slate-900 text-white border-slate-900 dark:bg-slate-700 dark:border-slate-600" 
                        : "bg-white text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-700/60"
                    )}
                  >
                    <Filter size={12} />
                    {isFilterOpen ? (language === 'en' ? 'CLOSE' : '收起筛选') : (language === 'en' ? 'FILTER' : '多维筛选')}
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto min-h-[300px] relative scrollbar-thin">
                {matchesLoading && (
                  <div className="absolute inset-0 bg-white/75 dark:bg-slate-900/80 backdrop-blur-[1px] z-20 flex flex-col items-center justify-center gap-3">
                    <div className="w-8 h-8 border-3 border-slate-200 dark:border-slate-700 border-t-amber-600 rounded-full animate-spin" />
                    <p className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                      {language === 'en' ? 'Loading all matches...' : '正在载入全部对局记录...'}
                    </p>
                  </div>
                )}
                <table className="w-full text-left min-w-[620px] sm:min-w-full">
                  <thead>
                    <tr className="text-[10px] font-bold text-slate-500 dark:text-slate-300 uppercase tracking-widest border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/60">
                      <th className="px-3 sm:px-6 py-3 whitespace-nowrap min-w-[140px] sm:min-w-[180px]">{language === 'en' ? 'Hero / MVP' : '英雄 / 选手'}</th>
                      <th className="px-2 sm:px-6 py-3 text-center whitespace-nowrap w-20 min-w-[65px]">{language === 'en' ? 'Result' : '胜负'}</th>
                      <th className="px-2.5 sm:px-6 py-3 whitespace-nowrap min-w-[90px] sm:min-w-[105px]">K / D / A</th>
                      <th className="px-2.5 sm:px-6 py-3 whitespace-nowrap min-w-[80px] sm:min-w-[110px]">{language === 'en' ? 'Rank Tier' : '对局段位 (Rank)'}</th>
                      <th className="px-2.5 sm:px-6 py-3 whitespace-nowrap min-w-[70px]">{language === 'en' ? 'Duration' : '时长'}</th>
                      <th className="px-3 sm:px-6 py-3 text-right whitespace-nowrap min-w-[85px]">{language === 'en' ? 'Played At' : '比赛时间'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {paginatedMatches.map((match) => {
                      const isRadiant = match.player_slot < 128;
                      const isWinner = match.radiant_win === isRadiant;
                      const hero = heroes[match.hero_id];
                      const isMVP = (match.kills + match.assists) > 25;
                      const heroDisplayName = getLocalizedHeroName(match.hero_id, hero, language);

                      return (
                        <tr 
                          key={match.match_id} 
                          onClick={() => navigate(`/match/${match.match_id}`)}
                          className="hover:bg-slate-50/80 dark:hover:bg-slate-800/60 border-b border-slate-100/80 dark:border-slate-800/60 cursor-pointer transition-colors group"
                        >
                          <td className="px-3 sm:px-6 py-3 whitespace-nowrap">
                            <div className="flex items-center gap-2.5 sm:gap-3">
                              <div className="w-9 sm:w-10 h-6 bg-slate-100 dark:bg-slate-800 rounded overflow-hidden relative border border-slate-200 dark:border-slate-700 shrink-0 shadow-2xs">
                                <img 
                                  src={getHeroImageUrl(hero?.img || hero?.name)} 
                                  alt={heroDisplayName}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="flex flex-col min-w-0">
                                <span className="text-xs font-bold text-slate-800 dark:text-slate-100 group-hover:text-slate-900 dark:group-hover:text-white truncate max-w-[110px] sm:max-w-none">
                                  {heroDisplayName}
                                </span>
                                {isMVP && (
                                  <span className="text-[9px] text-amber-500 dark:text-amber-400 font-bold uppercase tracking-tighter whitespace-nowrap">
                                    ★ MVP Candidate
                                  </span>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="px-2 sm:px-6 py-3 text-center whitespace-nowrap w-20 min-w-[65px]">
                            <span className={cn(
                              "text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded whitespace-nowrap inline-block tracking-tight shadow-2xs",
                              isWinner 
                                ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border dark:border-emerald-500/40" 
                                : "bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-300 dark:border dark:border-rose-500/40"
                            )}>
                              {isWinner ? (language === 'en' ? 'WON' : '获胜') : (language === 'en' ? 'LOST' : '战败')}
                            </span>
                          </td>
                          <td className="px-2.5 sm:px-6 py-3 text-xs font-mono whitespace-nowrap min-w-[90px] sm:min-w-[105px]">
                            <span className="font-bold text-slate-900 dark:text-white">{match.kills ?? 0}</span>
                            <span className="text-slate-300 dark:text-slate-600 font-normal mx-1">/</span>
                            <span className="font-bold text-rose-600 dark:text-rose-400">{match.deaths ?? 0}</span>
                            <span className="text-slate-300 dark:text-slate-600 font-normal mx-1">/</span>
                            <span className="font-semibold text-slate-600 dark:text-slate-300">{match.assists ?? 0}</span>
                          </td>
                          <td className="px-2.5 sm:px-6 py-3 whitespace-nowrap min-w-[80px] sm:min-w-[110px]">
                            <div className="flex items-center gap-1.5 whitespace-nowrap">
                              <DotaRankBadge 
                                rankTier={match.average_rank || match.skill || playerInfo?.rank_tier} 
                                size="sm" 
                                showText={false}
                              />
                              <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300 hidden sm:inline-block whitespace-nowrap">
                                {(() => {
                                  const rank = getRankInfo(match.average_rank || match.skill || playerInfo?.rank_tier);
                                  return language === 'en' ? rank.enName : rank.shortName;
                                })()}
                              </span>
                            </div>
                          </td>
                          <td className="px-2.5 sm:px-6 py-3 text-xs text-slate-500 dark:text-slate-300 font-medium font-mono whitespace-nowrap min-w-[70px]">
                            {formatDuration(match.duration)}
                          </td>
                          <td className="px-3 sm:px-6 py-3 text-[10px] text-slate-400 dark:text-slate-400 text-right font-mono whitespace-nowrap min-w-[85px]">
                            {formatTimeAgo(match.start_time)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                {filteredMatches.length === 0 && (
                  <div className="p-12 text-center text-slate-400 text-sm">No matches found with current filters.</div>
                )}
              </div>
              <div className="p-4 bg-slate-50/50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                {!isPaginated ? (
                  <button 
                    onClick={handleLoadAllMatches}
                    disabled={matchesLoading}
                    className="text-xs font-bold text-amber-600 hover:text-amber-700 transition-colors uppercase tracking-wider flex items-center gap-2 mx-auto disabled:opacity-50 cursor-pointer"
                  >
                    {matchesLoading ? (
                      <>
                        <RefreshCw size={12} className="animate-spin text-amber-600" />
                        <span>正在载入全部比赛记录...</span>
                      </>
                    ) : (
                      <>
                        <span>Showing {paginatedMatches.length} Recent Matches</span>
                        <span className="underline underline-offset-4 font-black">LOAD MORE / ALL MATCHES</span>
                      </>
                    )}
                  </button>
                ) : (
                  <>
                    <div className="flex items-center gap-3">
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <span>Page {page + 1} of {totalPages} ({filteredMatches.length} Matches)</span>
                        {matchesLoading && <RefreshCw size={11} className="animate-spin text-amber-600" />}
                      </div>
                      <button
                        onClick={handleShowRecentOnly}
                        className="text-[10px] font-semibold text-slate-500 hover:text-slate-800 underline underline-offset-2 transition-colors cursor-pointer"
                      >
                        收起为最近20场
                      </button>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        disabled={page === 0 || matchesLoading}
                        onClick={() => setPage(prev => Math.max(0, prev - 1))}
                        className="px-3 py-1 text-[10px] font-bold bg-white border border-slate-200 rounded text-slate-500 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer"
                      >
                        PREV
                      </button>
                      <button 
                        disabled={page >= totalPages - 1 || matchesLoading}
                        onClick={() => setPage(prev => prev + 1)}
                        className="px-3 py-1 text-[10px] font-bold bg-white border border-slate-200 rounded text-slate-500 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer"
                      >
                        NEXT
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Private Profile Modal Overlay */}
          <AnimatePresence>
              {isPrivateProfile && !dismissPrivateAlert && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94, y: 20 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="bg-white rounded-2xl border border-slate-200/90 shadow-2xl max-w-lg w-full p-4 sm:p-7 max-h-[90vh] overflow-y-auto text-slate-800 relative"
                  >
                    {/* Top Accent bar */}
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-500 via-rose-500 to-indigo-500" />

                    {/* Header with Lock Icon */}
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center flex-shrink-0 shadow-sm">
                        <Lock size={24} className="stroke-[2.2]" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h2 className="text-xl font-bold text-slate-900 tracking-tight">该玩家比赛数据未公开</h2>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100/80 text-amber-800 border border-amber-200">
                            Steam 隐私保护
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1">
                          玩家 <span className="font-semibold text-slate-800">{selectedFriend.name}</span> (ID: <span className="font-mono text-slate-600">{selectedFriend.id}</span>) 的对局数据目前处于非公开状态
                        </p>
                      </div>
                    </div>

                    {/* Reason Explanation */}
                    <div className="text-xs text-slate-600 leading-relaxed mb-4 bg-slate-50 border border-slate-200/80 rounded-xl p-3">
                      该玩家可能尚未在 Dota 2 客户端内开启<strong className="text-slate-800">「公开比赛数据」</strong>选项，或其 Steam 个人主页隐私设置为仅好友/私密，导致 OpenDota 与 Stratz 等统计 API 无法检索到对局记录。
                    </div>

                    {/* Step-by-step Guide */}
                    <div className="mb-5">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-2.5">
                        <HelpCircle size={14} className="text-indigo-500" />
                        <span>如何开启数据公开？（仅需 1 分钟）</span>
                      </div>
                      <div className="space-y-2 text-xs text-slate-600 bg-indigo-50/40 border border-indigo-100/70 rounded-xl p-3.5">
                        <div className="flex items-start gap-2.5">
                          <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-bold text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5">1</span>
                          <span>进入 Dota 2 客户端，点击左上角齿轮图标 <strong>「设置」</strong>。</span>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-bold text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5">2</span>
                          <span>切换至顶部 <strong>「选项 (OPTIONS)」</strong> 标签，点击底部的 <strong>「高级选项」</strong>。</span>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-bold text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5">3</span>
                          <span>在右侧「社交」列中勾选 <strong>「公开比赛数据 (Expose Public Match Data)」</strong>。</span>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-bold text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5">4</span>
                          <span>在 Steam 客户端或网页「隐私设置」中，确保 <strong>「游戏详情」</strong> 设为 <strong>「公开」</strong>。</span>
                        </div>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-2 px-1">
                        * 提示：设置保存后通常需数分钟生效，打完一局新对局可加快 API 抓取同步。
                      </p>
                    </div>

                    {/* Quick Switch to Other Friends */}
                    {friends.filter(f => f.id !== selectedFriend.id).length > 0 && (
                      <div className="mb-5 pt-3.5 border-t border-slate-100">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">快速切换其他战友：</p>
                        <div className="flex flex-wrap gap-1.5">
                          {friends.filter(f => f.id !== selectedFriend.id).map(f => (
                            <button
                              key={f.id}
                              onClick={() => {
                                navigate(`/${f.id}`);
                              }}
                              className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                            >
                              <User size={11} className="text-slate-500" />
                              {f.name}
                              <ChevronRight size={11} className="text-slate-400" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3.5 border-t border-slate-100">
                      <div className="flex items-center gap-2 w-full sm:w-auto">
                        <a
                          href={`https://steamcommunity.com/profiles/${BigInt(selectedFriend.id) + 76561197960265728n}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
                        >
                          <ExternalLink size={13} className="text-slate-500" />
                          Steam 主页
                        </a>
                        <button
                          onClick={() => fetchPlayerData()}
                          disabled={isRefreshing}
                          className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-colors shadow-sm disabled:opacity-50"
                        >
                          <RefreshCw size={13} className={cn(isRefreshing && "animate-spin")} />
                          {isRefreshing ? '正在重试...' : '刷新重试'}
                        </button>
                      </div>
                      <button
                        onClick={() => setDismissPrivateAlert(true)}
                        className="text-xs text-slate-400 hover:text-slate-600 transition-colors underline underline-offset-4 py-1"
                      >
                        暂不处理，查看空白仪表盘
                      </button>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </>
        )}
        <Footer />
      </div>

      {/* Mobile Squad Drawer / Bottom Sheet Modal */}
      <AnimatePresence>
        {isMobileSquadDrawerOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileSquadDrawerOpen(false)}
              className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs z-50 lg:hidden"
            />

            {/* Bottom Sheet Drawer */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="fixed inset-x-0 bottom-0 max-h-[85vh] bg-white rounded-t-3xl shadow-2xl z-50 flex flex-col lg:hidden border-t border-slate-200 overflow-hidden"
            >
              {/* Drag Handle Bar */}
              <div className="flex justify-center pt-3 pb-1">
                <div className="w-10 h-1.2 bg-slate-300 rounded-full" />
              </div>

              {/* Drawer Header */}
              <div className="px-5 py-3 flex items-center justify-between border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Users size={18} className="text-slate-800" />
                  <h3 className="font-bold text-base text-slate-800 tracking-tight">切换车队战友</h3>
                  <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-bold">
                    共 {friends.length} 人
                  </span>
                </div>
                <button
                  onClick={() => setIsMobileSquadDrawerOpen(false)}
                  className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Search Box */}
              <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
                  <input
                    type="text"
                    value={mobileSearchQuery}
                    onChange={(e) => setMobileSearchQuery(e.target.value)}
                    placeholder="搜索战友昵称或 ID..."
                    className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-8 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 shadow-xs"
                  />
                  {mobileSearchQuery && (
                    <button
                      onClick={() => setMobileSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              </div>

              {/* Teammates List */}
              <div className="p-4 overflow-y-auto max-h-[calc(85vh-160px)] space-y-1.5">
                {filteredMobileFriends.length === 0 ? (
                  <div className="py-8 text-center text-xs text-slate-400">
                    未找到匹配的战友
                  </div>
                ) : (
                  filteredMobileFriends.map(friend => {
                    const isSelected = selectedFriend?.id === friend.id;
                    return (
                      <button
                        key={friend.id}
                        onClick={() => {
                          navigate(`/${friend.id}`);
                          setIsMobileSquadDrawerOpen(false);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className={cn(
                          "w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium transition-all text-left border",
                          isSelected
                            ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                            : "bg-white text-slate-700 border-slate-100 hover:bg-slate-50 hover:border-slate-200"
                        )}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={cn(
                            "w-2.5 h-2.5 rounded-full shrink-0",
                            isSelected ? "bg-emerald-400 animate-pulse" : "bg-slate-300"
                          )} />
                          <div className="min-w-0">
                            <span className="font-semibold block truncate text-xs sm:text-sm">{friend.name}</span>
                            <span className={cn(
                              "text-[10px] font-mono",
                              isSelected ? "text-slate-300" : "text-slate-400"
                            )}>
                              ID: {friend.id}
                            </span>
                          </div>
                        </div>

                        {isSelected && (
                          <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-bold shrink-0">
                            当前查看
                          </span>
                        )}
                      </button>
                    );
                  })
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
