import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { Friend, Match, WL } from '../types';
import { cn, formatDuration, formatTimeAgo, getRankName, getHeroImageUrl } from '../lib/dota-utils';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  LineChart, Line, CartesianGrid, Legend 
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, User, History, PieChart as PieChartIcon, 
  ChevronRight, Filter, TrendingUp, TrendingDown, BarChart2, X, Eye
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

import Footer from '../components/Footer';

export default function DashboardPage() {
  const { playerId } = useParams();
  const [friends, setFriends] = useState<Friend[]>([]);
  const [selectedFriend, setSelectedFriend] = useState<Friend | null>(null);
  const [matches, setMatches] = useState<Match[]>([]);
  const [wl, setWl] = useState<WL>({ win: 0, lose: 0 });
  const [playerInfo, setPlayerInfo] = useState<any>(null);
  const [apm, setApm] = useState<number | null>(null);
  const [laneEfficiency, setLaneEfficiency] = useState<number | null>(null);
  const [rankings, setRankings] = useState<any[]>([]);
  const [limit, setLimit] = useState(100);
  const [heroes, setHeroes] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [trendRange, setTrendRange] = useState(25);
  
  // Pagination
  const [page, setPage] = useState(0);
  const pageSize = 20;
  const [isPaginated, setIsPaginated] = useState(false);
  
  // Filters
  const [heroFilter, setHeroFilter] = useState('');
  const [posFilter, setPosFilter] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    async function init() {
      try {
        // Fetch friends first as it's critical and local
        const friendsRes = await axios.get('/api/friends');
        setFriends(friendsRes.data);
        
        // Use playerId from URL if present, otherwise default to first friend
        if (friendsRes.data.length > 0) {
          const initialFriend = playerId 
            ? (friendsRes.data.find((f: Friend) => f.id === playerId) || friendsRes.data[0])
            : friendsRes.data[0];
          setSelectedFriend(initialFriend);
        }

        // Fetch heroes separately so failure doesn't block friends
        try {
          const heroesRes = await axios.get('/api/constants/heroes');
          setHeroes(heroesRes.data);
        } catch (heroErr) {
          console.error('Failed to load hero data:', heroErr);
          // App can survive with empty heroes object
        }
      } catch (err) {
        console.error('Core initialization failed:', err);
      }
    }
    init();
  }, []);

  // Handle playerId change from URL
  useEffect(() => {
    if (playerId && friends.length > 0) {
      const friend = friends.find(f => f.id === playerId);
      if (friend && (!selectedFriend || selectedFriend.id !== friend.id)) {
        setSelectedFriend(friend);
        // Reset pagination when switching friends via URL
        setPage(0);
        setIsPaginated(false);
      }
    }
  }, [playerId, friends, selectedFriend]);

  useEffect(() => {
    if (!selectedFriend) return;
    let isMounted = true;

    async function fetchPlayerData() {
      setLoading(true);
      // Clear previous player's data immediately to avoid showing stale info
      setMatches([]);
      setWl({ win: 0, lose: 0 });
      setPlayerInfo(null);
      setApm(null);
      setLaneEfficiency(null);
      setRankings([]);
      setLimit(100);

      try {
        const [matchesRes, wlRes, playerInfoRes, rankingsRes, totalsRes] = await Promise.all([
          axios.get(`/api/players/${selectedFriend?.id}/matches`, { params: { limit } }),
          axios.get(`/api/players/${selectedFriend?.id}/wl`),
          axios.get(`/api/players/${selectedFriend?.id}`),
          axios.get(`/api/players/${selectedFriend?.id}/rankings`),
          axios.get(`/api/players/${selectedFriend?.id}/totals`),
        ]);
        
        if (isMounted) {
          setMatches(matchesRes.data);
          setWl(wlRes.data);
          setPlayerInfo(playerInfoRes.data);
          
          const apmData = (totalsRes.data || []).find((t: any) => t.field === 'actions_per_min');
          if (apmData && apmData.n > 0) {
            setApm(Math.round(apmData.sum / apmData.n));
          } else {
            setApm(null);
          }

          const laneData = (totalsRes.data || []).find((t: any) => t.field === 'lane_efficiency_pct');
          if (laneData && laneData.n > 0) {
            setLaneEfficiency(Math.round(laneData.sum / laneData.n));
          } else {
            setLaneEfficiency(null);
          }

          setRankings(rankingsRes.data || []);
        }
      } catch (err) {
        if (isMounted) {
          console.error(err);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }
    fetchPlayerData();

    return () => {
      isMounted = false;
    };
  }, [selectedFriend, limit]);

  const lifetimeWinRate = useMemo(() => {
    const wins = wl.win || 0;
    const losses = wl.lose || 0;
    const total = wins + losses;
    return total > 0 ? ((wins / total) * 100).toFixed(1) : '0.0';
  }, [wl]);

  // Helper to classify roles based on Match data and Hero roles
  const getMatchPosition = (m: Match, heroesData: any) => {
    const lane = m.lane;
    const laneRole = m.lane_role;
    const hero = heroesData?.[m.hero_id];
    
    // Priority 0: Use Stratz data if available
    if (m.stratz_lane && m.stratz_role) {
      if (m.stratz_lane === 'SAFE_LANE' && m.stratz_role === 'CORE') return '1';
      if (m.stratz_lane === 'MID_LANE' && m.stratz_role === 'CORE') return '2';
      if (m.stratz_lane === 'OFF_LANE' && m.stratz_role === 'CORE') return '3';
      if (m.stratz_lane === 'SAFE_LANE' && m.stratz_role === 'HARD_SUPPORT') return '4';
      if (m.stratz_lane === 'OFF_LANE' && m.stratz_role === 'LIGHT_SUPPORT') return '4';
    }

    // Check if hero info is available for better classification
    const isSupportHero = hero?.roles?.includes('Support');
    const isCarryHero = hero?.roles?.includes('Carry');
    const isMidHero = hero?.roles?.includes('Nuker') && !isSupportHero;

    // Priority 1: Use OpenDota's lane_role directly
    // 1: Safe Lane (P1), 2: Mid Lane (P2), 3: Offlane (P3), 4: Support (P4/P5)
    if (laneRole === 1) return '1';
    if (laneRole === 2) return '2';
    if (laneRole === 3) return '3';
    if (laneRole === 4) return '4'; 

    // Priority 2: Use lane heuristic if lane_role is missing
    if (lane === 2) return '2';
    if (lane === 3) return isSupportHero ? '4' : '3';
    if (lane === 1) return isSupportHero ? '4' : '1';

    // Priority 3: Extreme fallback based only on hero roles
    if (isCarryHero) return '1';
    if (isMidHero) return '2';
    if (isSupportHero) return '4';
    
    return '0';
  };

  const filteredMatches = useMemo(() => {
    return matches.filter(m => {
      const hero = heroes[m.hero_id];
      const matchHeroName = (hero?.localized_name || '').toLowerCase();
      const searchHeroName = (heroFilter || '').toLowerCase();
      const heroMatch = !heroFilter || matchHeroName.includes(searchHeroName);
      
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
    matches.forEach(m => {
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

    matches.forEach(m => {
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

  return (
    <div className="flex bg-slate-50 min-h-screen">
      {/* Sidebar for Friends */}
      <div className="w-64 border-r border-slate-200 bg-white hidden lg:block overflow-y-auto h-[calc(100vh-64px)] fixed z-40">
        <div className="p-6">
          <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">我的战友</h2>
          <div className="space-y-1">
            {friends.map(friend => (
              <button
                key={friend.id}
                onClick={() => {
                  navigate(`/${friend.id}`);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-left",
                  selectedFriend?.id === friend.id 
                    ? "bg-slate-100 text-slate-900 shadow-sm" 
                    : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"
                )}
              >
                <div className={cn(
                  "w-2 h-2 rounded-full",
                  selectedFriend?.id === friend.id ? "bg-slate-900" : "bg-slate-200"
                )} />
                {friend.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 lg:ml-64 p-4 lg:p-8 overflow-x-hidden relative">
        {loading && (
          <div className="absolute inset-0 bg-slate-50/50 backdrop-blur-[1px] z-50 flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              <div className="w-10 h-10 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin" />
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Loading Player Data...</p>
            </div>
          </div>
        )}
        {selectedFriend && (
          <div className="max-w-6xl mx-auto space-y-8">
            {/* Header / Summary */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200">
              <div>
                <span className="text-slate-400 font-bold text-[10px] uppercase tracking-widest block mb-2 underline decoration-slate-200 underline-offset-4">玩家档案</span>
                <h1 className="text-4xl font-light text-slate-800 tracking-tight">{selectedFriend.name}</h1>
                <div className="flex items-center gap-4 mt-3 text-slate-400 text-sm">
                  <span className="flex items-center gap-1.5 bg-slate-100 px-2 py-0.5 rounded text-slate-600 font-medium">
                    <Trophy size={14} className="text-amber-500" />
                    {getRankName(playerInfo?.rank_tier)}
                  </span>
                  <span className="font-mono text-xs text-slate-400">ID: {selectedFriend.id}</span>
                  <motion.button 
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => navigate(`/ward-analysis/${selectedFriend.id}`)}
                    className="flex items-center bg-white border border-indigo-100 text-indigo-600 px-4 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-widest hover:border-indigo-200 hover:bg-indigo-50/50 hover:text-indigo-700 transition-all shadow-sm ml-2"
                  >
                    眼位分析
                  </motion.button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-8">
                <div className="text-center">
                  <p className="text-[10px] text-slate-400 uppercase font-bold mb-1 tracking-widest">总场次</p>
                  <p className="text-2xl font-light text-slate-800 tracking-tighter">{(wl.win || 0) + (wl.lose || 0)}</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-slate-400 uppercase font-bold mb-1 tracking-widest">生涯胜率</p>
                  <p className="text-2xl font-semibold text-emerald-600 tracking-tighter">{lifetimeWinRate}%</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-slate-400 uppercase font-bold mb-1 tracking-widest">最常用位置</p>
                  <p className="text-2xl font-semibold text-amber-500 tracking-tighter">
                    {[...positionStats].sort((a, b) => (b.wins + b.losses) - (a.wins + a.losses))[0]?.name.split(' ')[0] || 'N/A'}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-slate-400 uppercase font-bold mb-1 tracking-widest whitespace-nowrap">线优率</p>
                  <p className="text-2xl font-semibold text-blue-500 tracking-tighter">{laneEfficiency !== null ? `${laneEfficiency}%` : '-'}</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-slate-400 uppercase font-bold mb-1 tracking-widest whitespace-nowrap">每分钟操作(APM)</p>
                  <p className="text-2xl font-semibold text-indigo-500 tracking-tighter">{apm ?? '-'}</p>
                </div>
              </div>
            </div>

            {/* Charts Section */}
            {/* Recent Performance Stats Tiles */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                <p className="text-[10px] text-slate-400 uppercase font-bold mb-1 tracking-widest">总体</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-bold text-slate-800 tracking-tighter">{lifetimeWinRate}%</span>
                  <span className="text-[10px] text-slate-400">{(wl.win || 0) + (wl.lose || 0)}G</span>
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm border-l-4 border-l-emerald-500">
                <p className="text-[10px] text-slate-400 uppercase font-bold mb-1 tracking-widest">最近 25 场</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-bold text-slate-800 tracking-tighter">
                    {last25WL.win + last25WL.lose > 0 ? ((last25WL.win / (last25WL.win + last25WL.lose)) * 100).toFixed(1) : '0.0'}%
                  </span>
                  <span className="text-[10px] text-slate-400">{last25WL.win}W - {last25WL.lose}L</span>
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm border-l-4 border-l-blue-500">
                <p className="text-[10px] text-slate-400 uppercase font-bold mb-1 tracking-widest">最近 50 场</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-bold text-slate-800 tracking-tighter">
                    {last50WL.win + last50WL.lose > 0 ? ((last50WL.win / (last50WL.win + last50WL.lose)) * 100).toFixed(1) : '0.0'}%
                  </span>
                  <span className="text-[10px] text-slate-400">{last50WL.win}W - {last50WL.lose}L</span>
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm border-l-4 border-l-indigo-500">
                <p className="text-[10px] text-slate-400 uppercase font-bold mb-1 tracking-widest">最近 100 场</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-bold text-slate-800 tracking-tighter">
                    {last100WL.win + last100WL.lose > 0 ? ((last100WL.win / (last100WL.win + last100WL.lose)) * 100).toFixed(1) : '0.0'}%
                  </span>
                  <span className="text-[10px] text-slate-400">{last100WL.win}W - {last100WL.lose}L</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-8">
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
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                      <XAxis 
                        dataKey="name" 
                        stroke="#94a3b8" 
                        fontSize={10} 
                        tickFormatter={(v) => v === 0 ? 'Latest' : v}
                        interval="preserveStartEnd"
                      />
                      <YAxis domain={['auto', 'auto']} stroke="#94a3b8" fontSize={10} tickFormatter={(v) => `${v}%`} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '10px' }}
                        itemStyle={{ color: '#0f172a' }}
                        formatter={(value) => [`${Number(value).toFixed(3)}%`, 'Win Rate']}
                      />
                      <Line type="monotone" dataKey="winRate" stroke="#10b981" strokeWidth={2} dot={false} animationDuration={1000} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-tight flex items-center gap-2 mb-8">
                  <BarChart2 size={16} className="text-slate-600" />
                  位置胜率分布
                </h3>
                <div className="h-[240px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={positionStats} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                      <XAxis type="number" hide />
                      <YAxis dataKey="name" type="category" stroke="#64748b" fontSize={10} width={80} />
                      <Tooltip 
                        cursor={{ fill: '#f8fafc' }}
                        contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '10px' }}
                        formatter={(value, name, props) => {
                          const total = Number(props.payload.wins) + Number(props.payload.losses);
                          const rate = total > 0 ? ((Number(value) / total) * 100).toFixed(1) : '0.0';
                          return [`${value}场 (${rate}%)`, name];
                        }}
                      />
                      <Bar dataKey="wins" stackId="a" fill="#10b981" barSize={20} name="胜场" />
                      <Bar dataKey="losses" stackId="a" fill="#f43f5e" radius={[0, 2, 2, 0]} barSize={20} name="负场" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Top Heroes Bar */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">常用英雄 TOP 6</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {topHeroes.map((h: any) => {
                  const hero = heroes[h.id];
                  const winRate = ((h.wins / h.count) * 100).toFixed(1);
                  return (
                    <motion.div whileHover={{ y: -2 }} key={h.id} className="text-center group cursor-pointer">
                      <div className="aspect-[16/9] bg-slate-100 rounded-lg overflow-hidden border border-slate-100 mb-3 group-hover:border-slate-300 transition-colors shadow-inner">
                        <img 
                          src={getHeroImageUrl(hero?.name)} 
                          alt={hero?.localized_name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-all"
                        />
                      </div>
                      <p className="text-xs font-bold text-slate-700 truncate">{hero?.localized_name}</p>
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
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">Highest MMR Hero TOP 6</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {[...rankings].sort((a, b) => b.score - a.score).slice(0, 6).map((r: any) => {
                  const hero = heroes[r.hero_id];
                  return (
                    <motion.div whileHover={{ y: -2 }} key={r.hero_id} className="text-center group cursor-pointer">
                      <div className="aspect-[16/9] bg-slate-100 rounded-lg overflow-hidden border border-slate-100 mb-3 group-hover:border-slate-300 transition-colors shadow-inner">
                        <img 
                          src={getHeroImageUrl(hero?.name)} 
                          alt={hero?.localized_name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-all"
                        />
                      </div>
                      <p className="text-xs font-bold text-slate-700 truncate">{hero?.localized_name}</p>
                      <div className="flex items-center justify-center gap-2 mt-1">
                        <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest">{Math.floor(r.score)} MMR</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Matches List */}
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <History size={14} className="text-slate-400" />
                  Recent Ranked Matches
                </h3>
                <div className="flex items-center gap-4">
                   <AnimatePresence>
                     {isFilterOpen && (
                       <motion.div 
                         initial={{ width: 0, opacity: 0 }}
                         animate={{ width: 'auto', opacity: 1 }}
                         exit={{ width: 0, opacity: 0 }}
                         className="flex items-center gap-2 overflow-hidden whitespace-nowrap"
                       >
                         <input 
                           type="text" 
                           placeholder="Filter Hero..."
                           className="bg-white border border-slate-200 px-2 py-1 text-[10px] rounded focus:outline-none"
                           value={heroFilter}
                           onChange={(e) => setHeroFilter(e.target.value)}
                         />
                         <select 
                           className="bg-white border border-slate-200 px-2 py-1 text-[10px] rounded focus:outline-none"
                           value={posFilter}
                           onChange={(e) => setPosFilter(e.target.value)}
                         >
                           <option value="">All Positions</option>
                           <option value="1">Carry (P1)</option>
                           <option value="2">Mid (P2)</option>
                           <option value="3">Offlane (P3)</option>
                           <option value="4">Support (P4/P5)</option>
                         </select>
                         
                         <div className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded">
                           <span className="text-[9px] font-bold text-slate-400 uppercase">From</span>
                           <input 
                             type="date" 
                             className="bg-transparent text-[10px] focus:outline-none border-none p-0 cursor-pointer"
                             value={startDate}
                             onChange={(e) => setStartDate(e.target.value)}
                           />
                           <span className="text-[9px] font-bold text-slate-400 uppercase ml-1">To</span>
                           <input 
                             type="date" 
                             className="bg-transparent text-[10px] focus:outline-none border-none p-0 cursor-pointer"
                             value={endDate}
                             onChange={(e) => setEndDate(e.target.value)}
                           />
                         </div>

                         <button onClick={() => { setHeroFilter(''); setPosFilter(''); setStartDate(''); setEndDate(''); }} className="p-1 hover:bg-slate-200 rounded transition-colors" title="Clear Filters">
                           <X size={12} className="text-slate-500" />
                         </button>
                       </motion.div>
                     )}
                   </AnimatePresence>
                  <button 
                    onClick={() => setIsFilterOpen(!isFilterOpen)}
                    className={cn(
                      "flex items-center gap-2 text-[10px] font-bold px-3 py-1 rounded border shadow-sm transition-colors",
                      isFilterOpen ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-500 border-slate-200 hover:text-slate-700"
                    )}
                  >
                    <Filter size={12} />
                    {isFilterOpen ? 'CLOSE' : 'FILTER'}
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto min-h-[300px]">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">
                      <th className="px-6 py-3">Hero / MVP</th>
                      <th className="px-6 py-3 text-center">Result</th>
                      <th className="px-6 py-3">K / D / A</th>
                      <th className="px-6 py-3">Rank</th>
                      <th className="px-6 py-3">Duration</th>
                      <th className="px-6 py-3 text-right">Played At</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {paginatedMatches.map((match) => {
                      const isRadiant = match.player_slot < 128;
                      const isWinner = match.radiant_win === isRadiant;
                      const hero = heroes[match.hero_id];
                      const isMVP = (match.kills + match.assists) > 25;

                      return (
                        <tr 
                          key={match.match_id} 
                          onClick={() => navigate(`/match/${match.match_id}`)}
                          className="hover:bg-slate-50 cursor-pointer transition-colors group"
                        >
                          <td className="px-6 py-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-6 bg-slate-100 rounded overflow-hidden relative border border-slate-200">
                                <img 
                                  src={getHeroImageUrl(hero?.name)} 
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="flex flex-col">
                                <span className="text-xs font-bold text-slate-700">{hero?.localized_name}</span>
                                {isMVP && (
                                  <span className="text-[9px] text-amber-500 font-bold uppercase tracking-tighter">★ MVP Candidate</span>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-3 text-center">
                            <span className={cn(
                              "text-[10px] font-bold uppercase px-2 py-0.5 rounded",
                              isWinner ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"
                            )}>
                              {isWinner ? 'Won' : 'Lost'}
                            </span>
                          </td>
                      <td className="px-6 py-3 text-xs font-mono text-slate-500 tracking-tighter">
                            {match.kills || 0} / <span className="text-rose-500">{match.deaths || 0}</span> / {match.assists || 0}
                          </td>
                          <td className="px-6 py-3">
                            <div className="w-8 h-8 rounded-full bg-slate-800 border-2 border-slate-200 flex items-center justify-center text-[9px] text-white font-bold" title={getRankName(match.average_rank || match.skill || playerInfo?.rank_tier)}>
                              {getRankName(match.average_rank || match.skill || playerInfo?.rank_tier).substring(0, 3).toUpperCase()}
                            </div>
                          </td>
                          <td className="px-6 py-3 text-xs text-slate-500 font-medium whitespace-nowrap">
                            {formatDuration(match.duration)}
                          </td>
                          <td className="px-6 py-3 text-[10px] text-slate-400 text-right whitespace-nowrap">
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
              <div className="p-4 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
                {!isPaginated ? (
                  <button 
                    onClick={() => {
                      setIsPaginated(true);
                      setLimit(1000); // Fetch more to demonstrate "all" matches
                    }}
                    className="text-[10px] font-bold text-amber-600 hover:text-amber-700 transition-colors uppercase tracking-widest flex items-center gap-2 mx-auto"
                  >
                    Showing {paginatedMatches.length} Recent Matches <span className="underlineDecoration">LOAD MORE / ALL MATCHES</span>
                  </button>
                ) : (
                  <>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      Page {page + 1} of {totalPages} ({filteredMatches.length} Matches)
                    </div>
                    <div className="flex gap-2">
                      <button 
                        disabled={page === 0}
                        onClick={() => setPage(prev => Math.max(0, prev - 1))}
                        className="px-3 py-1 text-[10px] font-bold bg-white border border-slate-200 rounded text-slate-500 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                      >
                        PREV
                      </button>
                      <button 
                        disabled={page >= totalPages - 1}
                        onClick={() => setPage(prev => prev + 1)}
                        className="px-3 py-1 text-[10px] font-bold bg-white border border-slate-200 rounded text-slate-500 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                      >
                        NEXT
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
        <Footer />
      </div>
    </div>
  );
}
