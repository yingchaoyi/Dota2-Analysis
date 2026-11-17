/**
 * @file ProPlayersPage.tsx
 * @description TI2026 职业选手殿堂与 S-Tier 顶级赛事数据中心
 * 严格收录获得 The International 2026 (TI2026) 参赛资格的全球顶尖职业选手，
 * 并支持按与 TI2026 同级别的 S-Tier 赛事无缝切换、多维筛选与逐场比赛复盘。
 */

import React, { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { 
  Trophy, 
  Search, 
  Filter, 
  ChevronRight, 
  ExternalLink, 
  Shield, 
  Sword, 
  Zap, 
  Calendar, 
  MapPin, 
  DollarSign, 
  Layers, 
  User, 
  X, 
  ArrowUpDown,
  Sparkles,
  Flame,
  Award,
  Swords,
  ChevronDown,
  ChevronUp,
  GitBranch,
  ListTree,
  CheckCircle2,
  Clock,
  LayoutDashboard
} from 'lucide-react';
import { STierTournament, ProPlayer, ProMatch, TI2026Series } from '../types';
import { S_TIER_TOURNAMENTS, TI2026_SERIES } from '../data/pro-ti2026-data';
import { TI2026_PLAYERS_SYNCED, TI2026_MATCHES, TI2026_SERIES_DETAILS, TI2026_HERO_STATS, TI2026HeroStat } from '../data/ti2026-dataset';
import { EWC2026_TOURNAMENT } from '../data/pro-ewc2026-data';
import { EWC2026_PLAYERS_SYNCED, EWC2026_MATCHES, EWC2026_SERIES, EWC2026_SERIES_DETAILS, EWC2026_HERO_STATS } from '../data/ewc2026-dataset';
import { getTeamLogoUrl, handleTeamLogoError, getTeamLogoBgClass } from '../lib/team-logos';
import { getHeroImageUrl, getHeroChineseName, getItemImageUrl, getItemName, formatDuration, cn } from '../lib/dota-utils';
import Footer from '../components/Footer';

/**
 * 场上位置定义与中文说明
 */
const POSITIONS = [
  { id: 'all', label: '全部位置', short: '全部' },
  { id: '1', label: '1号位 · 核心Carry', short: '1号位', color: 'text-amber-600 bg-amber-50 border-amber-200' },
  { id: '2', label: '2号位 · 中单Mid', short: '2号位', color: 'text-blue-600 bg-blue-50 border-blue-200' },
  { id: '3', label: '3号位 · 劣单Offlane', short: '3号位', color: 'text-rose-600 bg-rose-50 border-rose-200' },
  { id: '4', label: '4号位 · 游走Support', short: '4号位', color: 'text-purple-600 bg-purple-50 border-purple-200' },
  { id: '5', label: '5号位 · 辅核Hard Support', short: '5号位', color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
];

/**
 * 排序维度
 */
type SortOption = 'win_rate' | 'avg_kda' | 'avg_kills' | 'avg_gpm' | 'total_games';

// 辅助获取国旗 Emoji
const getCountryFlagEmoji = (code: string) => {
  if (!code || code.length !== 2) return '🌐';
  const codePoints = code
    .toUpperCase()
    .split('')
    .map(c => 127397 + c.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
};

export default function ProPlayersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  // 状态定义：支持 TI2026 与 Esports World Cup 2026 (EWC 2026) 赛事隔离切换
  const [tournaments] = useState<STierTournament[]>(S_TIER_TOURNAMENTS);
  
  const initialTournamentId = useMemo(() => {
    const tParam = searchParams.get('tournament');
    if (tParam === 'ewc2026') return 'ewc2026';
    return 'ti2026';
  }, [searchParams]);

  const [selectedTournamentId, setSelectedTournamentId] = useState<string>(initialTournamentId);
  const isEWC = selectedTournamentId === 'ewc2026';

  const [selectedPosition, setSelectedPosition] = useState<string>('all');
  const [selectedTeam, setSelectedTeam] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('win_rate');

  // 根据 URL query 同步 tab
  const initialTab = useMemo(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam === 'all-matches' || tabParam === 'matches') return 'matches';
    if (tabParam === 'players') return 'players';
    if (tabParam === 'heroes' || tabParam === 'hero-stats') return 'heroes';
    return 'series';
  }, [searchParams]);

  const [activeTab, setActiveTab] = useState<'series' | 'players' | 'matches' | 'heroes'>(initialTab);
  const [seriesStageFilter, setSeriesStageFilter] = useState<string>('all');
  const [seriesRoundFilter, setSeriesRoundFilter] = useState<string>('all');

  // 当前选中的 S-Tier 赛事详情与严格隔离的数据集
  const currentTournament = useMemo(() => {
    return tournaments.find(t => t.id === selectedTournamentId) || tournaments[0];
  }, [tournaments, selectedTournamentId]);

  const currentSeriesList = useMemo(() => {
    return isEWC ? EWC2026_SERIES : TI2026_SERIES;
  }, [isEWC]);

  const currentPlayersList = useMemo(() => {
    return isEWC ? EWC2026_PLAYERS_SYNCED : TI2026_PLAYERS_SYNCED;
  }, [isEWC]);

  const currentMatchesList = useMemo(() => {
    return isEWC ? EWC2026_MATCHES : TI2026_MATCHES;
  }, [isEWC]);

  const currentHeroStats = useMemo(() => {
    return isEWC ? EWC2026_HERO_STATS : TI2026_HERO_STATS;
  }, [isEWC]);

  // 英雄数据视图专属状态 (出场次数 + 胜率 + 展开比赛场次)
  const [selectedHeroAttr, setSelectedHeroAttr] = useState<string>('all');
  const [minHeroPicksFilter, setMinHeroPicksFilter] = useState<number>(0);
  const [heroSortBy, setHeroSortBy] = useState<'picks' | 'win_rate' | 'wins' | 'avg_kda' | 'bans'>('picks');
  const [heroSortOrder, setHeroSortOrder] = useState<'desc' | 'asc'>('desc');
  const [expandedHeroIds, setExpandedHeroIds] = useState<Set<number>>(new Set([11]));

  const toggleExpandHero = (heroId: number) => {
    setExpandedHeroIds(prev => {
      const next = new Set(prev);
      if (next.has(heroId)) {
        next.delete(heroId);
      } else {
        next.add(heroId);
      }
      return next;
    });
  };

  const expandAllHeroes = () => {
    setExpandedHeroIds(new Set(currentHeroStats.map(h => h.hero_id)));
  };

  const collapseAllHeroes = () => {
    setExpandedHeroIds(new Set());
  };

  // 当前选中的选手（用于展开弹窗/抽屉详情）
  const [selectedPlayer, setSelectedPlayer] = useState<ProPlayer | null>(null);

  // 获取当前赛事参赛战队去重列表
  const teamList = useMemo(() => {
    const teams = new Map<string, { tag: string; name: string; logo: string }>();
    currentPlayersList.forEach(p => {
      if (!teams.has(p.team_tag)) {
        teams.set(p.team_tag, { tag: p.team_tag, name: p.team_name, logo: p.team_logo });
      }
    });
    return Array.from(teams.values());
  }, [currentPlayersList]);

  // 战队 Logo 查找辅助函数
  const getTeamLogo = (tag: string) => {
    return getTeamLogoUrl(tag);
  };

  // 当前赛事全部系列赛对阵过滤
  const filteredSeries = useMemo(() => {
    return currentSeriesList.filter(s => {
      // 阶段过滤
      if (seriesStageFilter !== 'all' && s.stage_type !== seriesStageFilter) {
        return false;
      }
      // 轮次过滤
      if (seriesRoundFilter !== 'all') {
        if (isEWC) {
          if (seriesRoundFilter === 'Round 1' && !s.round_label.includes('Round 1') && s.date !== '2026-07-07') return false;
          if (seriesRoundFilter === 'Round 2' && !s.round_label.includes('Round 2') && s.date !== '2026-07-08') return false;
          if (seriesRoundFilter === 'Round 3' && !s.round_label.includes('Round 3') && s.date !== '2026-07-09') return false;
          if (seriesRoundFilter === 'Round 4' && !s.round_label.includes('Round 4') && s.date !== '2026-07-10') return false;
          if (seriesRoundFilter === 'Round 5' && !s.round_label.includes('Round 5') && s.date !== '2026-07-11') return false;
          if (seriesRoundFilter === 'Round 6' && !s.round_label.includes('Round 6') && s.date !== '2026-07-12') return false;
          if (seriesRoundFilter === '突围赛' && !s.round_label.includes('突围') && s.stage_type !== 'elimination') return false;
          if (seriesRoundFilter === '淘汰赛首轮' && !s.round_label.includes('首轮') && !s.round_label.includes('R1') && !s.round_label.includes('1/8')) return false;
          if (seriesRoundFilter === '1/4决赛' && !s.round_label.includes('1/4') && !s.round_label.includes('四分之一') && !s.stage_name.includes('四分之一')) return false;
          if (seriesRoundFilter === '半决赛' && !s.round_label.includes('半决赛')) return false;
          if (seriesRoundFilter === '季军' && !s.round_label.includes('季军')) return false;
          if (seriesRoundFilter === '总决赛' && !s.round_label.includes('总决赛') && s.series_id !== 1122069 && s.series_id !== 10076) return false;
        } else {
          if (seriesRoundFilter === 'R1' && !s.round_label.includes('R1')) return false;
          if (seriesRoundFilter === 'R2' && !s.round_label.includes('R2')) return false;
          if (seriesRoundFilter === 'R3' && !s.round_label.includes('R3')) return false;
          if (seriesRoundFilter === 'R4' && !s.round_label.includes('R4')) return false;
          if (seriesRoundFilter === 'R5' && !s.round_label.includes('R5')) return false;
          if (seriesRoundFilter === '突围淘汰赛' && !s.round_label.includes('突围')) return false;
          if (seriesRoundFilter === '胜者组' && !s.round_label.includes('胜者组')) return false;
          if (seriesRoundFilter === '败者组' && !s.round_label.includes('败者组')) return false;
          if (seriesRoundFilter === '总决赛' && !s.round_label.includes('总决赛')) return false;
        }
      }
      // 战队过滤
      if (selectedTeam !== 'all') {
        const teamTag = selectedTeam.toLowerCase();
        const matchT1 = s.team1_tag.toLowerCase() === teamTag;
        const matchT2 = s.team2_tag.toLowerCase() === teamTag;
        if (!matchT1 && !matchT2) return false;
      }
      // 搜索关键词 (系列赛编号、战队名、阶段名)
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchId = String(s.series_id).includes(q);
        const matchT1 = s.team1_name.toLowerCase().includes(q) || s.team1_tag.toLowerCase().includes(q);
        const matchT2 = s.team2_name.toLowerCase().includes(q) || s.team2_tag.toLowerCase().includes(q);
        const matchRound = s.stage_name.toLowerCase().includes(q) || s.round_label.toLowerCase().includes(q);
        if (!matchId && !matchT1 && !matchT2 && !matchRound) return false;
      }
      return true;
    });
  }, [currentSeriesList, isEWC, seriesStageFilter, seriesRoundFilter, selectedTeam, searchQuery]);

  // 选手数据：使用当前赛事隔离名册
  const playersData = useMemo(() => {
    return currentPlayersList;
  }, [currentPlayersList]);

  // 综合多维过滤与排序后的选手列表
  const filteredPlayers = useMemo(() => {
    return playersData
      .filter(p => {
        // 排除教练角色
        if (p.is_coach || p.position === 0) {
          return false;
        }
        // 筛选位置
        if (selectedPosition !== 'all' && p.position !== Number(selectedPosition)) {
          return false;
        }
        // 筛选战队
        if (selectedTeam !== 'all' && p.team_tag.toLowerCase() !== selectedTeam.toLowerCase()) {
          return false;
        }
        // 关键词搜索
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchName = p.name.toLowerCase().includes(q);
          const matchReal = p.real_name.toLowerCase().includes(q);
          const matchTeam = p.team_name.toLowerCase().includes(q) || p.team_tag.toLowerCase().includes(q);
          if (!matchName && !matchReal && !matchTeam) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'win_rate') return b.win_rate - a.win_rate;
        if (sortBy === 'avg_kda') return b.avg_kda - a.avg_kda;
        if (sortBy === 'avg_kills') return b.avg_kills - a.avg_kills;
        if (sortBy === 'avg_gpm') return b.avg_gpm - a.avg_gpm;
        if (sortBy === 'total_games') return b.total_games - a.total_games;
        return 0;
      });
  }, [playersData, selectedPosition, selectedTeam, searchQuery, sortBy]);

  // 识别当前搜索或过滤所指向的目标战队 (用于第一视角展示胜败)
  const searchedTargetTeamTag = useMemo(() => {
    if (selectedTeam !== 'all') return selectedTeam.toLowerCase();
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matched = teamList.find(t => 
        t.tag.toLowerCase() === q ||
        t.name.toLowerCase().includes(q) ||
        q.includes(t.tag.toLowerCase()) ||
        q.includes(t.name.toLowerCase())
      );
      if (matched) return matched.tag.toLowerCase();
    }
    return null;
  }, [selectedTeam, searchQuery, teamList]);

  // 匹配当前赛事全部比赛记录 (TI2026: 147 局, EWC2026: 157 局)
  const filteredMatches = useMemo(() => {
    return currentMatchesList.filter(m => {
      // 战队下拉过滤
      if (selectedTeam !== 'all') {
        const isTeamMatch = m.radiant_team_tag.toLowerCase() === selectedTeam.toLowerCase() ||
                            m.dire_team_tag.toLowerCase() === selectedTeam.toLowerCase() ||
                            (m.player_team_tag && m.player_team_tag.toLowerCase() === selectedTeam.toLowerCase());
        if (!isTeamMatch) return false;
      }

      // 关键词搜索（支持战队名、选手官方ID、比赛ID、系列赛ID、阶段名）
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchId = String(m.match_id).includes(q);
        const matchSeries = m.series_id ? String(m.series_id).includes(q) : false;
        const matchPlayer = m.player_name ? m.player_name.toLowerCase().includes(q) : false;
        const matchTeams = m.radiant_team_name.toLowerCase().includes(q) || 
                           m.dire_team_name.toLowerCase().includes(q) ||
                           m.radiant_team_tag.toLowerCase().includes(q) ||
                           m.dire_team_tag.toLowerCase().includes(q);
        const matchStage = m.stage.toLowerCase().includes(q);
        if (!matchId && !matchSeries && !matchPlayer && !matchTeams && !matchStage) return false;
      }
      return true;
    });
  }, [currentMatchesList, selectedTeam, searchQuery]);

  // 选定选手在当前赛事中的实战比赛对局
  const selectedPlayerMatches = useMemo(() => {
    if (!selectedPlayer) return [];
    return currentMatchesList.filter(m => 
      m.player_account_id === selectedPlayer.account_id ||
      (m.player_name && m.player_name.toLowerCase() === selectedPlayer.name.toLowerCase())
    );
  }, [currentMatchesList, selectedPlayer]);

  // 当前赛事登场英雄出场与胜率多维过滤及排序
  const filteredTI2026Heroes = useMemo(() => {
    return currentHeroStats.filter(hero => {
      // 搜索匹配 (支持中文名、英文名、内部短名、英雄 ID)
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchZh = hero.chinese_name.toLowerCase().includes(q);
        const matchEn = hero.localized_name.toLowerCase().includes(q);
        const matchShort = hero.short_name ? hero.short_name.toLowerCase().includes(q) : false;
        const matchId = String(hero.hero_id) === q;
        if (!matchZh && !matchEn && !matchShort && !matchId) return false;
      }

      // 主属性筛选
      if (selectedHeroAttr !== 'all' && hero.primary_attr !== selectedHeroAttr) {
        return false;
      }

      // 最小出场场次门槛
      if (minHeroPicksFilter > 0 && hero.picks < minHeroPicksFilter) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      let diff = 0;
      if (heroSortBy === 'picks') diff = a.picks - b.picks;
      else if (heroSortBy === 'win_rate') diff = a.win_rate - b.win_rate;
      else if (heroSortBy === 'wins') diff = a.wins - b.wins;
      else if (heroSortBy === 'avg_kda') diff = a.avg_kda - b.avg_kda;
      else if (heroSortBy === 'bans') diff = a.bans - b.bans;

      return heroSortOrder === 'desc' ? -diff : diff;
    });
  }, [currentHeroStats, searchQuery, selectedHeroAttr, minHeroPicksFilter, heroSortBy, heroSortOrder]);

  // 英雄数据视图全局概览指标
  const heroOverviewStats = useMemo(() => {
    const totalHeroesCount = currentHeroStats.length;
    const topPickHero = currentHeroStats[0];
    const highWinHero = [...currentHeroStats]
      .filter(h => h.picks >= 5)
      .sort((a, b) => b.win_rate - a.win_rate)[0] || currentHeroStats[0];
    return {
      totalHeroesCount,
      topPickHero,
      highWinHero
    };
  }, [currentHeroStats]);

  return (
    <div className="min-h-screen bg-slate-50/80 text-slate-800 pb-16">
      {/* 顶部主视觉 Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2.5 mb-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-xs font-bold bg-amber-500/10 text-amber-700 border border-amber-200/60 shadow-2xs">
                  <Award size={13} className="text-amber-600 sm:w-[14px] sm:h-[14px]" />
                  {isEWC ? 'EWC 2026 官方正赛认证' : 'TI2026 官方正赛认证'}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-xs font-bold bg-rose-500/10 text-rose-700 border border-rose-200/60 shadow-2xs">
                  <Trophy size={13} className="text-rose-600 sm:w-[14px] sm:h-[14px]" />
                  {isEWC ? 'S-Tier 沙特利雅得' : 'S-Tier 终极殿堂'}
                </span>
                <span className={cn(
                  "inline-flex items-center gap-1 px-2.5 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-xs font-bold border",
                  isEWC
                    ? "bg-amber-50 text-amber-800 border-amber-300"
                    : "bg-purple-50 text-purple-700 border-purple-200"
                )}>
                  <Swords size={12} className={cn("sm:w-[13px] sm:h-[13px]", isEWC ? "text-amber-600" : "text-purple-600")} />
                  {isEWC ? '终极总决赛: PVISION 3:1 BoomBoys (#10076)' : '终极总决赛: Team Vision vs Team Spirit (#427702)'}
                </span>
              </div>
              <h1 className="text-xl sm:text-3xl font-black tracking-tight text-slate-900 flex items-center gap-2.5 sm:gap-3">
                {isEWC ? '职业选手殿堂 · EWC 2026 电竞世界杯' : '职业选手殿堂 · TI2026 全球总决赛'}
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-slate-500 max-w-3xl leading-relaxed">
                {isEWC ? (
                  <>
                    Esports World Cup 2026（EWC 2026）于 <span className="font-semibold text-slate-800">2026 年 7 月 7 日至 7 月 20 日在沙特阿拉伯 · 利雅得</span>隆重举办。总奖金高达 $5,000,000，完整收录全球 24 支顶级战队共 120 名正赛选手名册，以及全部 76 组系列赛共 157 场比赛实况。PVISION 最终在终极总决赛 3:1 战胜 BoomBoys 捧起冠军奖杯！
                  </>
                ) : (
                  <>
                    2026 年 DOTA2 国际邀请赛（TI2026）已于 <span className="font-semibold text-slate-800">8 月 23 日在中国 · 上海</span>东方体育中心圆满落幕。完整收录全球 16 支顶尖战队共 80 名选手名册，以及瑞士轮小组赛 (R1~R5)、突围淘汰赛、正赛双败淘汰赛至 427702 终极总决赛全部系列赛对阵。
                  </>
                )}
              </p>
            </div>

            {/* 统计指标卡片 */}
            <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-1 sm:pb-0 w-full md:w-auto shrink-0 scrollbar-none">
              <div className="bg-slate-50 border border-slate-200/80 rounded-xl px-3 sm:px-4 py-2 sm:py-3 text-center min-w-[85px] sm:min-w-[100px] flex-1 sm:flex-initial">
                <div className="text-[10px] sm:text-xs font-medium text-slate-500">
                  {isEWC ? '参赛战队/选手' : 'TI2026 选手'}
                </div>
                <div className="text-lg sm:text-xl font-black text-slate-900 mt-0.5">
                  {isEWC ? '24队 · 120人' : `${currentPlayersList.length} 人`}
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200/80 rounded-xl px-3 sm:px-4 py-2 sm:py-3 text-center min-w-[85px] sm:min-w-[100px] flex-1 sm:flex-initial">
                <div className="text-[10px] sm:text-xs font-medium text-slate-500">系列赛 / 比赛</div>
                <div className="text-lg sm:text-xl font-black text-rose-600 mt-0.5">
                  {currentSeriesList.length} <span className="text-xs font-normal text-slate-400">场 / {currentMatchesList.length}局</span>
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200/80 rounded-xl px-3 sm:px-4 py-2 sm:py-3 text-center min-w-[85px] sm:min-w-[100px] flex-1 sm:flex-initial">
                <div className="text-[10px] sm:text-xs font-medium text-slate-500">举办地 & 奖金</div>
                <div className="text-xs sm:text-sm font-black text-slate-900 mt-1">
                  {isEWC ? '沙特 · 利雅得 · $5M' : '中国 · 上海 · $3.85M'}
                </div>
              </div>
            </div>
          </div>

          {/* 官方赛事专属导航与快速切换按钮 */}
          <div className="mt-5 sm:mt-8 pt-4 sm:pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs font-bold text-slate-700">
              <div className="flex items-center gap-1.5 text-slate-500 font-bold uppercase tracking-wider">
                <Trophy size={14} className="text-amber-500 shrink-0" />
                <span>官方赛事切换：</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {tournaments.map(t => {
                  const isActive = selectedTournamentId === t.id;
                  const isEwcBtn = t.id === 'ewc2026';
                  return (
                    <button
                      key={t.id}
                      onClick={() => {
                        setSelectedTournamentId(t.id);
                        setSelectedTeam('all');
                        setSelectedPosition('all');
                        setSeriesStageFilter('all');
                        setSeriesRoundFilter('all');
                        setSearchQuery('');
                        setSearchParams(prev => {
                          const next = new URLSearchParams(prev);
                          next.set('tournament', t.id);
                          return next;
                        });
                      }}
                      className={cn(
                        "inline-flex flex-wrap sm:flex-nowrap items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs max-w-full",
                        isActive
                          ? "bg-slate-900 text-white ring-2 ring-slate-900/20 shadow-sm"
                          : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:border-slate-300"
                      )}
                    >
                      <span
                        className={cn(
                          "w-2 h-2 rounded-full shrink-0",
                          isActive
                            ? (isEwcBtn ? "bg-amber-400 animate-pulse" : "bg-rose-500 animate-pulse")
                            : "bg-slate-300"
                        )}
                      />
                      <span className="truncate">{t.name}</span>
                      <span className={cn(
                        "px-1.5 py-0.5 rounded text-[10px] font-mono shrink-0 whitespace-nowrap",
                        isActive ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-slate-500"
                      )}>
                        {isEwcBtn ? '24支队 · 76组对决' : '16支队 · 59场对决'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 text-xs flex-wrap">
              <span className="text-slate-400 shrink-0">
                {isEWC ? '终极总决赛 (#10076)：' : '终极冠军战 (#427702)：'}
              </span>
              <div className="inline-flex items-center gap-1.5 shrink-0 flex-nowrap">
                {isEWC ? (
                  <>
                    <span className="font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-300 flex items-center gap-1 whitespace-nowrap">
                      <span>PVISION 3</span>
                      <span className="text-[10px]">👑</span>
                    </span>
                    <span className="font-black text-slate-400 text-[10px]">:</span>
                    <span className="font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded border border-slate-200 whitespace-nowrap">1 BoomBoys</span>
                  </>
                ) : (
                  <>
                    <span className="font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded border border-slate-200 whitespace-nowrap">Team Vision 2</span>
                    <span className="font-black text-slate-400 text-[10px]">:</span>
                    <span className="font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-300 flex items-center gap-1 whitespace-nowrap">
                      <span>3 Team Spirit</span>
                      <span className="text-[10px]">👑</span>
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 主体内容区 */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-4 sm:mt-6">
        {/* 筛选控制器与视图切换 Tab */}
        <div className="bg-white rounded-2xl border border-slate-200 p-3 sm:p-5 shadow-xs mb-4 sm:mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 pb-3 sm:pb-4 border-b border-slate-100">
            {/* 搜索框 */}
            <div className="relative flex-grow max-w-full md:max-w-md">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder={
                  activeTab === 'series'
                    ? "搜索系列赛编号 如 427635、战队名、赛段..."
                    : activeTab === 'players'
                    ? "搜索 TI2026 选手昵称 / 真实姓名 / 战队..."
                    : activeTab === 'matches'
                    ? "搜索比赛编号、战队、选手或阶段..."
                    : "搜索 TI2026 英雄中文名 / 英文名 / 内部ID..."
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-8 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-800 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* 视图 Tab 切换: 系列赛对阵树 vs 选手名册 vs 逐场比赛 vs 英雄出场与胜率 */}
            <div className="flex items-center gap-2 shrink-0 w-full md:w-auto overflow-x-auto scrollbar-none pb-0.5 -mx-1 px-1">
              <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200/80 overflow-x-auto w-max sm:w-auto shrink-0">
                <button
                  onClick={() => {
                    setActiveTab('series');
                    setSearchParams({ tab: 'series' });
                  }}
                  className={cn(
                    "flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0",
                    activeTab === 'series'
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  )}
                >
                  <ListTree size={14} className={activeTab === 'series' ? "text-rose-600" : ""} />
                  <span className="hidden sm:inline">系列赛对阵树 ({filteredSeries.length})</span>
                  <span className="sm:hidden inline">系列赛 ({filteredSeries.length})</span>
                </button>
                <button
                  onClick={() => {
                    setActiveTab('players');
                    setSearchParams({ tab: 'players' });
                  }}
                  className={cn(
                    "flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0",
                    activeTab === 'players'
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  )}
                >
                  <User size={14} className={activeTab === 'players' ? "text-indigo-600" : ""} />
                  <span className="hidden sm:inline">选手名册 ({filteredPlayers.length})</span>
                  <span className="sm:hidden inline">名册 ({filteredPlayers.length})</span>
                </button>
                <button
                  onClick={() => {
                    setActiveTab('matches');
                    setSearchParams({ tab: 'all-matches' });
                  }}
                  className={cn(
                    "flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0",
                    activeTab === 'matches'
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  )}
                >
                  <Swords size={14} className={activeTab === 'matches' ? "text-indigo-600" : ""} />
                  <span className="hidden sm:inline">全部比赛 ({filteredMatches.length})</span>
                  <span className="sm:hidden inline">比赛 ({filteredMatches.length})</span>
                </button>
                <button
                  onClick={() => {
                    setActiveTab('heroes');
                    setSearchParams({ tab: 'heroes' });
                  }}
                  className={cn(
                    "flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0",
                    activeTab === 'heroes'
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  )}
                >
                  <Flame size={14} className={activeTab === 'heroes' ? "text-amber-500" : ""} />
                  <span className="hidden sm:inline">英雄出场及胜率 ({filteredTI2026Heroes.length})</span>
                  <span className="sm:hidden inline">英雄榜 ({filteredTI2026Heroes.length})</span>
                </button>
              </div>
            </div>
          </div>

          {/* 第二行：依据当前视图提供精准筛选控制器 */}
          {activeTab === 'series' ? (
            <div className="flex flex-col gap-3 pt-4 text-xs">
              {/* 赛段大分类筛选 - 移动端全宽横向平滑滚动，胶囊不挤压不换行 */}
              <div className="w-full min-w-0">
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 scrollbar-none max-w-full">
                  {(isEWC
                    ? [
                        { id: 'all', label: `全部阶段 (${EWC2026_SERIES.length})` },
                        { id: 'group', label: '小组赛阶段 (61)' },
                        { id: 'elimination', label: '突围晋级赛 (3)' },
                        { id: 'playoff', label: '正赛淘汰赛 (12)' },
                      ]
                    : [
                        { id: 'all', label: `全部阶段 (${TI2026_SERIES.length})` },
                        { id: 'group', label: '瑞士轮小组赛 R1~R5 (40)' },
                        { id: 'elimination', label: '突围淘汰赛 (5)' },
                        { id: 'playoff', label: '双败正赛与总决赛 (14)' },
                      ]
                  ).map(st => {
                    const isSelected = seriesStageFilter === st.id;
                    return (
                      <button
                        key={st.id}
                        onClick={() => {
                          setSeriesStageFilter(st.id);
                          setSeriesRoundFilter('all');
                        }}
                        className={cn(
                          "px-2.5 py-1 rounded-lg font-semibold transition-all border cursor-pointer shrink-0 whitespace-nowrap",
                          isSelected
                            ? "bg-slate-900 text-white border-slate-900 font-bold shadow-xs"
                            : "bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-100"
                        )}
                      >
                        {st.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 轮次细分筛选与战队/场数计数 - 移动端整齐排布，杜绝字竖排变形与溢出边框 */}
              <div className="w-full min-w-0 flex flex-col md:flex-row md:items-center justify-between gap-2.5 pt-2 border-t border-slate-100">
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 md:pb-0 scrollbar-none max-w-full min-w-0 flex-1">
                  <span className="text-slate-400 font-medium ml-1 shrink-0 whitespace-nowrap">轮次:</span>
                  {(isEWC
                    ? [
                        { id: 'all', label: '全轮次' },
                        ...(seriesStageFilter === 'all' || seriesStageFilter === 'group'
                          ? [
                              { id: 'Round 1', label: 'Round 1 (12组)' },
                              { id: 'Round 2', label: 'Round 2 (12组)' },
                              { id: 'Round 3', label: 'Round 3 (12组)' },
                              { id: 'Round 4', label: 'Round 4 (12组)' },
                              { id: 'Round 5', label: 'Round 5 (7组)' },
                              { id: 'Round 6', label: 'Round 6 (6组)' },
                            ]
                          : []),
                        ...(seriesStageFilter === 'all' || seriesStageFilter === 'elimination'
                          ? [
                              { id: '突围赛', label: '突围晋级赛 (3组)' },
                            ]
                          : []),
                        ...(seriesStageFilter === 'all' || seriesStageFilter === 'playoff'
                          ? [
                              { id: '淘汰赛首轮', label: '淘汰赛首轮 (4组)' },
                              { id: '1/4决赛', label: '1/4决赛 (4组)' },
                              { id: '半决赛', label: '半决赛 (2组)' },
                              { id: '季军', label: '季军赛 (1组)' },
                              { id: '总决赛', label: '终极总决赛 (#1122069)' },
                            ]
                          : []),
                      ]
                    : [
                        { id: 'all', label: '全轮次' },
                        ...(seriesStageFilter === 'all' || seriesStageFilter === 'group'
                          ? [
                              { id: 'R1', label: 'R1 (9场)' },
                              { id: 'R2', label: 'R2 (8场)' },
                              { id: 'R3', label: 'R3 (8场)' },
                              { id: 'R4', label: 'R4 (8场)' },
                              { id: 'R5', label: 'R5 (7场)' },
                            ]
                          : []),
                        ...(seriesStageFilter === 'all' || seriesStageFilter === 'elimination'
                          ? [{ id: '突围淘汰赛', label: '突围淘汰赛 (5场)' }]
                          : []),
                        ...(seriesStageFilter === 'all' || seriesStageFilter === 'playoff'
                          ? [
                              { id: '胜者组', label: '胜者组 (7场)' },
                              { id: '败者组', label: '败者组 (6场)' },
                              { id: '总决赛', label: '终极总决赛 (#427702)' },
                            ]
                          : []),
                      ]
                  ).map(rd => {
                    const isSelected = seriesRoundFilter === rd.id;
                    return (
                      <button
                        key={rd.id}
                        onClick={() => setSeriesRoundFilter(rd.id)}
                        className={cn(
                          "px-2.5 py-1 rounded-md text-[11px] font-medium transition-all border cursor-pointer shrink-0 whitespace-nowrap",
                          isSelected
                            ? "bg-rose-600 text-white border-rose-600 font-bold shadow-xs"
                            : "bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200"
                        )}
                      >
                        {rd.label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between md:justify-end gap-3 shrink-0 pt-1 md:pt-0">
                  {/* 战队筛选下拉 */}
                  <div className="relative inline-block shrink-0">
                    <select
                      value={selectedTeam}
                      onChange={(e) => setSelectedTeam(e.target.value)}
                      className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-slate-300 focus:outline-none focus:ring-1 focus:ring-slate-800 cursor-pointer max-w-[170px] sm:max-w-none truncate"
                    >
                      <option value="all">全部参赛战队 ({teamList.length})</option>
                      {teamList.map(team => (
                        <option key={team.tag} value={team.tag}>{team.name} ({team.tag})</option>
                      ))}
                    </select>
                  </div>

                  <div className="text-xs text-slate-500 font-medium shrink-0 whitespace-nowrap">
                    显示 <strong className="text-slate-900">{filteredSeries.length}</strong> / {currentSeriesList.length} 组官方系列赛
                  </div>
                </div>
              </div>
            </div>
          ) : activeTab === 'heroes' ? (
            /* 英雄出场与胜率多维过滤栏 */
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 text-xs">
              <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-1 sm:pb-0 scrollbar-none">
                {/* 属性过滤 */}
                <div className="flex items-center bg-slate-100 p-1 rounded-lg text-xs font-semibold text-slate-600 shrink-0">
                  <span className="text-slate-400 font-medium px-1.5 shrink-0 whitespace-nowrap">主属性:</span>
                  {[
                    { id: 'all', label: '全部' },
                    { id: 'str', label: '力量' },
                    { id: 'agi', label: '敏捷' },
                    { id: 'int', label: '智力' },
                  ].map(item => (
                    <button
                      key={item.id}
                      onClick={() => setSelectedHeroAttr(item.id)}
                      className={cn(
                        "px-2.5 py-1 rounded-md transition-colors cursor-pointer shrink-0 whitespace-nowrap",
                        selectedHeroAttr === item.id 
                          ? "bg-white text-slate-900 shadow-2xs font-bold" 
                          : "hover:text-slate-900"
                      )}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                {/* 场次门槛筛选 */}
                <div className="flex items-center bg-slate-100 p-1 rounded-lg text-xs font-semibold text-slate-600 shrink-0">
                  <span className="text-slate-400 font-medium px-1.5 shrink-0 whitespace-nowrap">出场门槛:</span>
                  {[
                    { val: 0, label: '全部' },
                    { val: 3, label: '≥3场' },
                    { val: 5, label: '≥5场' },
                    { val: 10, label: '≥10场' },
                  ].map(item => (
                    <button
                      key={item.val}
                      onClick={() => setMinHeroPicksFilter(item.val)}
                      className={cn(
                        "px-2 py-1 rounded-md transition-colors cursor-pointer shrink-0 whitespace-nowrap",
                        minHeroPicksFilter === item.val
                          ? "bg-white text-slate-900 shadow-2xs font-bold"
                          : "hover:text-slate-900"
                      )}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* 排序方式选择 */}
                <div className="flex items-center gap-1.5 text-xs text-slate-600">
                  <span className="text-slate-400 font-medium flex items-center gap-1">
                    <ArrowUpDown size={12} />
                    排序:
                  </span>
                  <select
                    value={heroSortBy}
                    onChange={(e) => setHeroSortBy(e.target.value as any)}
                    className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-xs font-bold text-slate-800 focus:outline-hidden cursor-pointer"
                  >
                    <option value="picks">出场次数最多</option>
                    <option value="win_rate">比赛胜率最高</option>
                    <option value="wins">获胜场次最多</option>
                    <option value="avg_kda">场均 KDA 最高</option>
                    <option value="bans">被禁用次数最多</option>
                  </select>
                  <button
                    onClick={() => setHeroSortOrder(prev => prev === 'desc' ? 'asc' : 'desc')}
                    className="p-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-700 transition-colors cursor-pointer"
                    title={heroSortOrder === 'desc' ? '降序' : '升序'}
                  >
                    <ArrowUpDown size={13} />
                  </button>
                </div>

                {/* 批量展开 / 折叠 */}
                <div className="flex items-center gap-1">
                  <button
                    onClick={expandAllHeroes}
                    className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                  >
                    全部展开
                  </button>
                  <button
                    onClick={collapseAllHeroes}
                    className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                  >
                    全部折叠
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* 选手/比赛过滤栏 */
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 text-xs">
              <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-1 sm:pb-0 scrollbar-none">
                {/* 位置筛选 */}
                {activeTab === 'players' && (
                  <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 scrollbar-none shrink-0">
                    {POSITIONS.map(pos => {
                      const isSelected = selectedPosition === pos.id;
                      return (
                        <button
                          key={pos.id}
                          onClick={() => setSelectedPosition(pos.id)}
                          className={cn(
                            "px-2.5 py-1 rounded-lg font-semibold transition-all border cursor-pointer shrink-0 whitespace-nowrap",
                            isSelected
                              ? "bg-slate-900 text-white border-slate-900 font-bold"
                              : "bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-100"
                          )}
                        >
                          {pos.short}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* 战队筛选下拉 */}
                <div className="relative inline-block shrink-0">
                  <select
                    value={selectedTeam}
                    onChange={(e) => setSelectedTeam(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-slate-300 focus:outline-none focus:ring-1 focus:ring-slate-800 cursor-pointer"
                  >
                    <option value="all">全部战队 ({teamList.length})</option>
                    {teamList.map(team => (
                      <option key={team.tag} value={team.tag}>{team.name} ({team.tag})</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 排序方式选择 */}
              {activeTab === 'players' && (
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-slate-400 flex items-center gap-1 font-medium whitespace-nowrap">
                    <ArrowUpDown size={13} />
                    排序：
                  </span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-xs font-bold text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-800 cursor-pointer"
                  >
                    <option value="win_rate">胜率从高到低</option>
                    <option value="avg_kda">KDA 最高</option>
                    <option value="avg_kills">场均击杀最高</option>
                    <option value="avg_gpm">打钱效率 (GPM)</option>
                    <option value="total_games">出场局数最多</option>
                  </select>
                </div>
              )}
            </div>
          )}
        </div>

        {/* TI2026 全部系列赛对阵树视图 */}
        {activeTab === 'series' && (
          <div className="space-y-6">
            {/* 系列赛卡片网格 */}
            {filteredSeries.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400 mb-3">
                  <ListTree size={24} />
                </div>
                <h3 className="text-base font-bold text-slate-800">未找到匹配的 {isEWC ? 'EWC 2026' : 'TI2026'} 系列赛</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                  可尝试调整阶段筛选、轮次或战队搜索条件。{isEWC ? 'EWC 2026 共收录 76 组官方系列赛 (系列赛编号 10001–10076)。' : 'TI2026 共收录 59 场官方系列赛对决 (系列赛编号 1130024–1133004)。'}
                </p>
                <button
                  onClick={() => {
                    setSeriesStageFilter('all');
                    setSeriesRoundFilter('all');
                    setSelectedTeam('all');
                    setSearchQuery('');
                  }}
                  className="mt-4 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  重置筛选条件
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredSeries.map(s => {
                  const isGrandFinal = isEWC ? (s.series_id === 1122069 || s.series_id === 10076 || s.round_label === '总决赛') : s.series_id === 427702;
                  const isTeam1Winner = s.team1_score > s.team2_score;
                  const isTeam2Winner = s.team2_score > s.team1_score;

                  return (
                    <div
                      key={s.series_id}
                      className={cn(
                        "rounded-2xl p-4 sm:p-5 transition-all border shadow-xs flex flex-col justify-between",
                        isGrandFinal
                          ? "bg-gradient-to-b from-amber-500/10 via-white to-amber-500/5 border-amber-300 ring-2 ring-amber-400/40 shadow-md"
                          : "bg-white border-slate-200 hover:border-slate-300 hover:shadow-sm"
                      )}
                    >
                      {/* 卡片头部：编号、阶段、赛制与时间 */}
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <div className="flex items-center gap-2">
                            <span className={cn(
                              "px-2.5 py-1 rounded-lg font-mono font-black text-xs tracking-wide",
                              isGrandFinal
                                ? "bg-amber-600 text-white shadow-xs"
                                : "bg-slate-900 text-amber-300"
                            )}>
                              #{s.series_id}
                            </span>
                            <span className={cn(
                              "px-2.5 py-1 rounded-lg text-xs font-bold",
                              isGrandFinal
                                ? "bg-amber-100 text-amber-900 border border-amber-300"
                                : s.stage_type === 'playoff'
                                ? "bg-rose-50 text-rose-700 border border-rose-200"
                                : s.stage_type === 'elimination'
                                ? "bg-purple-50 text-purple-700 border border-purple-200"
                                : "bg-slate-100 text-slate-700 border border-slate-200"
                            )}>
                              {s.round_label}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 text-xs">
                            <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[11px] font-black border border-slate-200">
                              {s.format}
                            </span>
                            <span className="text-slate-400 text-[11px] font-medium hidden sm:inline">
                              {s.date}
                            </span>
                          </div>
                        </div>

                        {/* 对阵双方与比分 */}
                        <div className="bg-slate-50/80 rounded-xl p-3 border border-slate-100 mb-3">
                          {/* 战队 1 */}
                          <div className="flex items-center justify-between py-1.5">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <img
                                src={getTeamLogo(s.team1_tag || s.team1_name)}
                                alt={s.team1_name}
                                className={cn(
                                  "w-7 h-7 rounded-lg p-0.5 border object-contain shrink-0 shadow-2xs",
                                  getTeamLogoBgClass(s.team1_tag || s.team1_name)
                                )}
                                referrerPolicy="no-referrer"
                                onError={handleTeamLogoError}
                              />
                              <div className="truncate">
                                <div className={cn(
                                  "text-xs sm:text-sm font-bold truncate",
                                  isTeam1Winner ? "text-slate-900 font-black" : "text-slate-500"
                                )}>
                                  {s.team1_name}
                                </div>
                                <div className="text-[10px] text-slate-400 font-semibold">{s.team1_tag}</div>
                              </div>
                            </div>
                            <span className={cn(
                              "text-base sm:text-lg font-black font-mono ml-3 px-2 py-0.5 rounded-lg shrink-0",
                              isTeam1Winner
                                ? "bg-emerald-100 text-emerald-800"
                                : "text-slate-400"
                            )}>
                              {s.team1_score}
                            </span>
                          </div>

                          <div className="border-t border-slate-200/60 my-1" />

                          {/* 战队 2 */}
                          <div className="flex items-center justify-between py-1.5">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <img
                                src={getTeamLogo(s.team2_tag || s.team2_name)}
                                alt={s.team2_name}
                                className={cn(
                                  "w-7 h-7 rounded-lg p-0.5 border object-contain shrink-0 shadow-2xs",
                                  getTeamLogoBgClass(s.team2_tag || s.team2_name)
                                )}
                                referrerPolicy="no-referrer"
                                onError={handleTeamLogoError}
                              />
                              <div className="truncate">
                                <div className={cn(
                                  "text-xs sm:text-sm font-bold truncate",
                                  isTeam2Winner ? "text-slate-900 font-black" : "text-slate-500"
                                )}>
                                  {s.team2_name}
                                </div>
                                <div className="text-[10px] text-slate-400 font-semibold">{s.team2_tag}</div>
                              </div>
                            </div>
                            <span className={cn(
                              "text-base sm:text-lg font-black font-mono ml-3 px-2 py-0.5 rounded-lg shrink-0",
                              isTeam2Winner
                                ? "bg-emerald-100 text-emerald-800"
                                : "text-slate-400"
                            )}>
                              {s.team2_score}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* 底部结果状态与操作 */}
                      <div>
                        {isGrandFinal ? (
                          <div className="pt-2 border-t border-amber-200/80 flex flex-wrap items-center justify-between gap-2 text-xs">
                            <div className="flex items-center gap-1.5 font-black text-amber-900 min-w-0">
                              <Trophy size={14} className="text-amber-600 shrink-0" />
                              <span className="truncate">终极冠军: {s.winner_name} ({isEWC ? '3-1 问鼎电竞世界杯' : '3-2 举起不朽神盾'})</span>
                            </div>
                            <button
                              onClick={() => {
                                navigate(`/series/${s.series_id}`);
                              }}
                              className="text-amber-800 hover:text-amber-950 font-bold flex items-center gap-0.5 text-xs cursor-pointer shrink-0 whitespace-nowrap ml-auto sm:ml-0"
                            >
                              <span>查看战报</span>
                              <ChevronRight size={13} />
                            </button>
                          </div>
                        ) : (
                          <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="text-slate-500 font-medium flex items-center gap-1 min-w-0">
                              <CheckCircle2 size={13} className="text-emerald-600 shrink-0" />
                              <span className="truncate">胜者: <strong className="text-slate-900">{s.winner_name}</strong></span>
                            </span>
                            <button
                              onClick={() => {
                                navigate(`/series/${s.series_id}`);
                              }}
                              className="text-slate-600 hover:text-slate-900 font-bold flex items-center gap-0.5 text-xs cursor-pointer shrink-0 whitespace-nowrap ml-auto sm:ml-0"
                            >
                              <span>查看战报</span>
                              <ChevronRight size={13} />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* 选手名册视图 */}
        {activeTab === 'players' && (
          <div>
            {filteredPlayers.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400 mb-3">
                  <User size={24} />
                </div>
                <h3 className="text-base font-bold text-slate-800">未找到匹配的 {isEWC ? 'EWC 2026' : 'TI2026'} 职业选手</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                  可尝试调整搜索关键词、清空位置或战队过滤条件，仅参加 {isEWC ? 'EWC 2026' : 'TI2026'} 的正赛选手在此名册中展示。
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedPosition('all');
                    setSelectedTeam('all');
                  }}
                  className="mt-4 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  重置全部过滤条件
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredPlayers.map((player) => {
                  const posMeta = POSITIONS.find(p => p.id === String(player.position)) || POSITIONS[1];
                  const isHighWinRate = player.win_rate >= 68;

                  // 代表英雄头像：选取胜率最高的英雄，胜率相同按出场最多
                  const topSig = (player.signature_heroes || []).slice(0, Math.min(3, player.signature_heroes?.length || 0));
                  const repHero = [...topSig].sort((a, b) => {
                    if (b.win_rate !== a.win_rate) return b.win_rate - a.win_rate;
                    if (b.games !== a.games) return b.games - a.games;
                    return b.kda - a.kda;
                  })[0];
                  const avatarSrc = repHero ? getHeroImageUrl(repHero.hero_id) : player.avatar;

                  return (
                    <div
                      key={player.account_id}
                      onClick={() => setSelectedPlayer(player)}
                      className="group bg-white rounded-2xl border border-slate-200/90 hover:border-slate-400 hover:shadow-md transition-all duration-200 p-3.5 sm:p-5 flex flex-col justify-between cursor-pointer relative overflow-hidden"
                    >
                      {/* 顶部选手基础与战队信息 */}
                      <div>
                        <div className="flex items-start justify-between gap-2.5 sm:gap-3 mb-3">
                          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                            <div className="relative shrink-0">
                              <img
                                src={avatarSrc}
                                alt={player.name}
                                className="w-12 h-12 sm:w-13 sm:h-13 rounded-xl object-cover border border-slate-200 bg-slate-100 shadow-2xs group-hover:scale-105 transition-transform"
                                onError={(e) => {
                                  // 兜底头像
                                  (e.target as HTMLImageElement).src = 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/invoker.png';
                                }}
                              />
                              <span className="absolute -bottom-1 -right-1 px-1 sm:px-1.5 py-0.2 rounded bg-slate-900 text-white text-[9px] sm:text-[10px] font-black uppercase tracking-wider border border-white flex items-center gap-0.5 shadow-2xs">
                                <span>{getCountryFlagEmoji(player.country_code)}</span>
                                <span>{player.country_code}</span>
                              </span>
                            </div>

                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="text-sm select-none">{getCountryFlagEmoji(player.country_code)}</span>
                                <h3 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    navigate(`/${player.account_id}`);
                                  }}
                                  className="text-base font-black text-slate-900 hover:text-indigo-600 transition-colors cursor-pointer truncate"
                                  title="点击进入该选手生涯天梯与全部比赛数据（仪表盘）"
                                >
                                  {player.name}
                                </h3>
                              </div>
                              <div className="text-xs text-slate-400 font-medium truncate max-w-[130px] sm:max-w-[170px]">
                                {player.real_name}
                              </div>
                              <div className="mt-1 flex items-center gap-1.5 flex-wrap">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    navigate(`/${player.account_id}`);
                                  }}
                                  className="inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded-md text-[10px] sm:text-[11px] font-mono font-bold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 hover:text-indigo-900 border border-indigo-200/80 transition-colors cursor-pointer"
                                  title="点击查看该选手生涯天梯、胜率及比赛数据（同仪表盘）"
                                >
                                  <LayoutDashboard size={11} className="text-indigo-600 shrink-0" />
                                  <span>ID: {player.account_id}</span>
                                  <span className="font-sans text-[9px] sm:text-[10px] text-indigo-500 font-semibold ml-0.5">天梯 →</span>
                                </button>
                              </div>
                              <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                                <img
                                  src={getTeamLogo(player.team_tag)}
                                  alt={player.team_tag}
                                  className={cn(
                                    "w-4 h-4 rounded p-0.5 border object-contain shrink-0",
                                    getTeamLogoBgClass(player.team_tag)
                                  )}
                                  onError={handleTeamLogoError}
                                />
                                <span className="text-xs font-bold text-slate-700 truncate max-w-[120px] sm:max-w-none">{player.team_name}</span>
                                {repHero && (
                                  <span className="text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-1 rounded font-medium truncate max-w-[140px] sm:max-w-none">
                                    代表: {getHeroChineseName(repHero.hero_id)} {repHero.win_rate}%
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* 场上位置徽章 */}
                          <span className={cn(
                            "px-2 py-0.5 rounded-md text-[11px] font-bold border shrink-0",
                            posMeta.color
                          )}>
                            {posMeta.short}
                          </span>
                        </div>

                        {/* 赛事入选资格认证 */}
                        <div className="mb-3 sm:mb-4 bg-slate-50 border border-slate-200/60 rounded-lg px-2.5 py-1.5 flex items-center justify-between text-xs">
                          <span className="text-slate-500 font-medium flex items-center gap-1 shrink-0">
                            <Shield size={12} className="text-amber-500 shrink-0" />
                            {isEWC ? 'EWC 席位：' : 'TI2026 席位：'}
                          </span>
                          <span className="font-bold text-slate-800 text-[11px] truncate max-w-[130px] sm:max-w-[170px] text-right">
                            {player.ti_seed}
                          </span>
                        </div>

                        {/* 胜率大盘与出场 */}
                        <div className="mb-3 sm:mb-4 bg-slate-50/70 rounded-xl p-2.5 sm:p-3 border border-slate-100">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-xs text-slate-500 font-semibold">
                              {selectedTournamentId === 'all' ? 'S-Tier 综合胜率' : `${currentTournament.short_name} 胜率`}
                            </span>
                            <span className={cn(
                              "text-sm font-black",
                              isHighWinRate ? "text-emerald-600" : "text-slate-900"
                            )}>
                              {player.win_rate.toFixed(1)}%
                            </span>
                          </div>
                          {/* 胜率柱状槽 */}
                          <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                            <div
                              className={cn(
                                "h-full rounded-full transition-all duration-500",
                                isHighWinRate ? "bg-emerald-500" : "bg-blue-600"
                              )}
                              style={{ width: `${Math.min(100, Math.max(0, player.win_rate))}%` }}
                            />
                          </div>
                          <div className="flex items-center justify-between text-[11px] text-slate-400 mt-1.5">
                            <span>总出场 {player.total_games} 局</span>
                            <span>{player.wins} 胜 · {player.losses} 负</span>
                          </div>
                        </div>

                        {/* 核心三维战力指标 */}
                        <div className="grid grid-cols-3 gap-1.5 sm:gap-2 text-center mb-3 sm:mb-4">
                          <div className="bg-slate-50 rounded-lg p-1.5 sm:p-2 border border-slate-100">
                            <div className="text-[10px] text-slate-400 font-semibold">场均 KDA</div>
                            <div className="text-xs sm:text-sm font-black text-slate-800 mt-0.5">
                              {player.avg_kda.toFixed(1)}
                            </div>
                            <div className="text-[9px] sm:text-[10px] text-slate-400 truncate">
                              {player.avg_kills}/{player.avg_deaths}/{player.avg_assists}
                            </div>
                          </div>
                          <div className="bg-slate-50 rounded-lg p-1.5 sm:p-2 border border-slate-100">
                            <div className="text-[10px] text-slate-400 font-semibold">打钱 GPM</div>
                            <div className="text-xs sm:text-sm font-black text-amber-600 mt-0.5">
                              {player.avg_gpm}
                            </div>
                            <div className="text-[9px] sm:text-[10px] text-slate-400">金币/分</div>
                          </div>
                          <div className="bg-slate-50 rounded-lg p-1.5 sm:p-2 border border-slate-100">
                            <div className="text-[10px] text-slate-400 font-semibold">经验 XPM</div>
                            <div className="text-xs sm:text-sm font-black text-sky-600 mt-0.5">
                              {player.avg_xpm}
                            </div>
                            <div className="text-[9px] sm:text-[10px] text-slate-400">经验/分</div>
                          </div>
                        </div>

                        {/* 招牌绝活英雄 */}
                        <div>
                          <div className="text-[11px] font-bold text-slate-500 mb-2 flex items-center gap-1">
                            <Flame size={12} className="text-rose-500 shrink-0" />
                            S-Tier 招牌绝活英雄：
                          </div>
                          <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                            {player.signature_heroes.slice(0, 3).map(hero => (
                              <div
                                key={hero.hero_id}
                                className="flex items-center gap-1 sm:gap-1.5 bg-slate-50 border border-slate-200/80 rounded-lg p-1 pr-1.5 sm:pr-2 text-xs min-w-0"
                              >
                                <img
                                  src={getHeroImageUrl(hero.hero_id)}
                                  alt=""
                                  className="w-5 h-5 sm:w-6 sm:h-6 rounded object-cover border border-slate-200 shrink-0"
                                />
                                <div className="leading-tight min-w-0">
                                  <div className="text-[9px] sm:text-[10px] font-bold text-slate-800 truncate">
                                    {getHeroChineseName(hero.hero_id)}
                                  </div>
                                  <div className="text-[8px] sm:text-[9px] text-emerald-600 font-semibold truncate">
                                    {hero.win_rate}% ({hero.games}场)
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* 卡片底部操作按钮 */}
                      <div className="mt-4 sm:mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/${player.account_id}`);
                          }}
                          className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl font-bold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 hover:text-indigo-900 border border-indigo-200/70 transition-all cursor-pointer shadow-2xs"
                          title="点击查看该选手的生涯天梯、胜率及比赛数据（同仪表盘）"
                        >
                          <LayoutDashboard size={13} className="text-indigo-600 shrink-0" />
                          <span>生涯天梯</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setSelectedPlayer(player)}
                          className="flex items-center gap-0.5 sm:gap-1 px-2 sm:px-2.5 py-1.5 rounded-xl font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                        >
                          <span>{isEWC ? 'EWC 战报' : 'TI2026战报'}</span>
                          <ChevronRight size={14} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* 逐场比赛实况战报视图 (Match Feed) */}
        {activeTab === 'matches' && (
          <div className="space-y-4">
            {filteredMatches.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400 mb-3">
                  <Swords size={24} />
                </div>
                <h3 className="text-base font-bold text-slate-800">当前筛选下暂无 {isEWC ? 'EWC 2026' : 'TI2026'} 比赛</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                  请切换官方赛事或重置战队条件以查看高光比赛战报。
                </p>
              </div>
            ) : (
              filteredMatches.map(match => {
                // 第一视角胜负判断：
                // 如果当前搜索或筛选了特定战队，以该战队为第一视角展示获胜还是战败！
                let perspectiveIsWin: boolean | null = null;
                let perspectiveTeamLabel: string = '';

                if (searchedTargetTeamTag) {
                  const isRadSearched = match.radiant_team_tag.toLowerCase() === searchedTargetTeamTag;
                  const isDireSearched = match.dire_team_tag.toLowerCase() === searchedTargetTeamTag;
                  
                  if (isRadSearched) {
                    perspectiveIsWin = match.radiant_win;
                    perspectiveTeamLabel = match.radiant_team_tag;
                  } else if (isDireSearched) {
                    perspectiveIsWin = !match.radiant_win;
                    perspectiveTeamLabel = match.dire_team_tag;
                  } else if (match.player_team_tag && match.player_team_tag.toLowerCase() === searchedTargetTeamTag) {
                    const isPlayerRad = match.player_team_tag.toLowerCase() === match.radiant_team_tag.toLowerCase();
                    perspectiveIsWin = isPlayerRad ? match.radiant_win : !match.radiant_win;
                    perspectiveTeamLabel = match.player_team_tag;
                  }
                }

                const isBadgeWin = perspectiveIsWin !== null ? perspectiveIsWin : match.radiant_win;
                const badgeText = perspectiveIsWin !== null
                  ? (perspectiveIsWin ? `${perspectiveTeamLabel} 获胜 (WIN)` : `${perspectiveTeamLabel} 战败 (LOSS)`)
                  : (match.radiant_win ? `天辉 [${match.radiant_team_tag}] 胜` : `夜魇 [${match.dire_team_tag}] 胜`);

                return (
                  <div
                    key={match.match_id}
                    id={`match-card-${match.match_id}`}
                    className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-2xs hover:shadow-xs hover:border-slate-300 transition-all overflow-hidden w-full"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 w-full min-w-0">
                      {/* 列 1: 胜负第一视角标签与比赛 ID */}
                      <div className="shrink-0 flex lg:flex-col items-center lg:items-start justify-between lg:justify-center gap-1.5 min-w-[120px]">
                        <span className={cn(
                          "px-2.5 py-1 rounded-md text-xs font-black uppercase tracking-wide border shadow-2xs text-center",
                          isBadgeWin
                            ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                            : "bg-rose-50 text-rose-800 border-rose-300"
                        )}>
                          {badgeText}
                        </span>
                        <span className="text-[11px] font-mono font-bold text-slate-500">
                          #{match.match_id}
                        </span>
                      </div>

                      {/* 列 2: 赛事阶段与对阵简述（整合天辉 vs 夜魇与时长，去除重复冗余框） */}
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-black text-slate-900 truncate">
                          {match.stage}
                        </div>
                        <div className="text-[11px] text-slate-500 font-medium mt-1 flex flex-wrap items-center gap-1.5">
                          <span className="font-bold text-slate-700 inline-flex items-center gap-1">
                            <img
                              src={getTeamLogo(match.radiant_team_tag)}
                              alt={match.radiant_team_tag}
                              className={cn(
                                "w-3.5 h-3.5 rounded p-0.5 border object-contain shrink-0",
                                getTeamLogoBgClass(match.radiant_team_tag)
                              )}
                              onError={handleTeamLogoError}
                            />
                            <span>{match.radiant_team_tag}</span>
                            <span className="text-slate-400 font-normal">vs</span>
                            <img
                              src={getTeamLogo(match.dire_team_tag)}
                              alt={match.dire_team_tag}
                              className={cn(
                                "w-3.5 h-3.5 rounded p-0.5 border object-contain shrink-0",
                                getTeamLogoBgClass(match.dire_team_tag)
                              )}
                              onError={handleTeamLogoError}
                            />
                            <span>{match.dire_team_tag}</span>
                          </span>
                          <span>·</span>
                          <span>时长: {formatDuration(match.duration)}</span>
                          <span>·</span>
                          <span>{new Date(match.start_time * 1000).toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' })}</span>
                        </div>
                      </div>

                      {/* 列 3: 焦点 MVP / 出战选手与英雄 */}
                      <div className="shrink-0 flex items-center gap-2.5 min-w-[140px] max-w-[200px]">
                        <img
                          src={getHeroImageUrl(match.hero_id)}
                          alt=""
                          className="w-10 h-10 rounded-xl object-cover border border-slate-200 shadow-2xs shrink-0"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/invoker.png';
                          }}
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-black text-slate-900 flex items-center gap-1 truncate">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                if (match.player_account_id) {
                                  navigate(`/${match.player_account_id}`);
                                }
                              }}
                              className="truncate hover:text-indigo-600 hover:underline cursor-pointer text-left font-black"
                              title="点击查看该选手生涯天梯与比赛数据"
                            >
                              {match.player_name}
                            </button>
                            <span className="text-[10px] text-slate-400 font-medium shrink-0 inline-flex items-center gap-1">
                              <img
                                src={getTeamLogo(match.player_team_tag)}
                                alt={match.player_team_tag}
                                className={cn(
                                  "w-3 h-3 rounded-xs p-0.2 border object-contain shrink-0",
                                  getTeamLogoBgClass(match.player_team_tag)
                                )}
                                onError={handleTeamLogoError}
                              />
                              <span>({match.player_team_tag})</span>
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-500 font-medium truncate">
                            {getHeroChineseName(match.hero_id)}
                          </div>
                        </div>
                      </div>

                      {/* 列 4: KDA 与经济数据 */}
                      <div className="shrink-0 text-left lg:text-center text-xs min-w-[95px] whitespace-nowrap">
                        <div className="font-black text-slate-900 font-mono whitespace-nowrap">
                          {match.kills} / <span className="text-rose-600">{match.deaths}</span> / {match.assists}
                        </div>
                        <div className="text-[10px] text-slate-500 mt-0.5">
                          <span className="font-bold text-amber-600">{match.gold_per_min}</span> GPM / <span className="text-sky-600 font-bold">{match.xp_per_min}</span> XPM
                        </div>
                      </div>

                      {/* 列 5: 终局核心神装 (6格道具) */}
                      <div className="shrink-0 flex items-center gap-1 overflow-x-auto py-0.5">
                        {match.items && match.items.length > 0 ? (
                          match.items.slice(0, 6).map((itemId, iIdx) => (
                            <div
                              key={iIdx}
                              title={getItemName(itemId)}
                              className="w-7 h-7 rounded bg-slate-900 border border-slate-700/80 overflow-hidden shrink-0 shadow-2xs"
                            >
                              {itemId > 0 ? (
                                <img
                                  src={getItemImageUrl(itemId)}
                                  alt={getItemName(itemId)}
                                  className="w-full h-full object-cover"
                                  onError={(e) => {
                                    (e.target as HTMLImageElement).style.display = 'none';
                                  }}
                                />
                              ) : null}
                            </div>
                          ))
                        ) : (
                          <span className="text-xs text-slate-400">无出装</span>
                        )}
                      </div>

                      {/* 列 6: 查看战报按钮 */}
                      <div className="shrink-0 text-right">
                        <Link
                          to={`/match/${match.match_id}`}
                          className="inline-flex items-center justify-center gap-1.5 w-full lg:w-auto px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-xs font-bold transition-all shadow-2xs cursor-pointer"
                        >
                          <span>查看战报</span>
                          <ExternalLink size={12} />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* TI2026 英雄出场次数与胜率 + 点击卡片展开查看该英雄所有出场比赛 */}
        {activeTab === 'heroes' && (
          <div className="space-y-6">
            {/* 英雄统计全局指标看板 */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-2xs">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <Shield size={14} className="text-indigo-600" />
                  登场英雄数
                </div>
                <div className="text-2xl sm:text-3xl font-black text-slate-900">
                  {heroOverviewStats.totalHeroesCount}
                  <span className="text-xs font-bold text-slate-400 ml-1">/ 124</span>
                </div>
                <div className="text-[11px] text-slate-500 mt-1 font-medium">
                  TI2026 正赛阶段英雄出场率达 87.1%
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-2xs">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <Swords size={14} className="text-rose-600" />
                  总比赛场次
                </div>
                <div className="text-2xl sm:text-3xl font-black text-slate-900">
                  {currentMatchesList.length}
                  <span className="text-xs font-bold text-slate-400 ml-1">局</span>
                </div>
                <div className="text-[11px] text-slate-500 mt-1 font-medium">
                  {currentSeriesList.length} 场对决 · {isEWC ? '24' : '16'} 支全球顶尖战队
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-2xs">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <Flame size={14} className="text-amber-500" />
                  出场王 (Picks 榜首)
                </div>
                <div className="text-lg sm:text-xl font-black text-slate-900 truncate">
                  {heroOverviewStats.topPickHero ? heroOverviewStats.topPickHero.chinese_name : '影魔'}
                </div>
                <div className="text-[11px] text-slate-500 mt-1 font-medium">
                  {heroOverviewStats.topPickHero?.picks} 次出场 · 胜率 {heroOverviewStats.topPickHero?.win_rate.toFixed(1)}%
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-2xs">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <Trophy size={14} className="text-emerald-600" />
                  高胜率霸主 (≥5场)
                </div>
                <div className="text-lg sm:text-xl font-black text-emerald-700 truncate">
                  {heroOverviewStats.highWinHero ? heroOverviewStats.highWinHero.chinese_name : '撼地者'}
                </div>
                <div className="text-[11px] text-slate-500 mt-1 font-medium">
                  胜率 {heroOverviewStats.highWinHero?.win_rate.toFixed(1)}% · {heroOverviewStats.highWinHero?.wins}胜{heroOverviewStats.highWinHero?.losses}负
                </div>
              </div>
            </div>

            {/* 英雄列表说明提示 */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  TI2026 登场英雄列表 ({filteredTI2026Heroes.length} 位)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  点击任意英雄卡片，即可展开查看该英雄在 TI2026 全部出场的比赛战报详情、操刀选手及终局出装
                </p>
              </div>
              <div className="text-xs font-semibold text-slate-500 shrink-0">
                已展开 <span className="font-bold text-slate-900">{expandedHeroIds.size}</span> 位英雄的比赛明细
              </div>
            </div>

            {/* 英雄卡片列表 */}
            {filteredTI2026Heroes.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
                <Shield size={36} className="mx-auto text-slate-300 mb-3" />
                <h3 className="text-sm font-bold text-slate-700 mb-1">未找到匹配的 TI2026 登场英雄</h3>
                <p className="text-xs text-slate-500 mb-4">请尝试调整搜索词或清空属性与场次门槛筛选</p>
                <button
                  onClick={() => {
                    setSelectedHeroAttr('all');
                    setMinHeroPicksFilter(0);
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  重置筛选条件
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredTI2026Heroes.map((hero) => {
                  const isExpanded = expandedHeroIds.has(hero.hero_id);
                  const attrColor = 
                    hero.primary_attr === 'str' ? 'bg-rose-50 text-rose-700 border-rose-200' :
                    hero.primary_attr === 'agi' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                    hero.primary_attr === 'int' ? 'bg-sky-50 text-sky-700 border-sky-200' :
                    'bg-purple-50 text-purple-700 border-purple-200';
                  const attrLabel =
                    hero.primary_attr === 'str' ? '力量' :
                    hero.primary_attr === 'agi' ? '敏捷' :
                    hero.primary_attr === 'int' ? '智力' : '全属性';

                  return (
                    <div
                      key={hero.hero_id}
                      id={`hero-card-${hero.hero_id}`}
                      className={cn(
                        "bg-white rounded-2xl border transition-all duration-200 overflow-hidden shadow-2xs",
                        isExpanded
                          ? "border-slate-400 ring-1 ring-slate-400/30"
                          : "border-slate-200/90 hover:border-slate-300 hover:shadow-xs"
                      )}
                    >
                      {/* 可点击的主卡片 Header */}
                      <div
                        onClick={() => toggleExpandHero(hero.hero_id)}
                        className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer select-none bg-white hover:bg-slate-50/70 transition-colors"
                      >
                        {/* 左侧：英雄头像与基本信息 */}
                        <div className="flex items-center gap-3.5 min-w-0 md:min-w-[240px]">
                          <div className="relative shrink-0">
                            <img
                              src={getHeroImageUrl(hero.hero_id)}
                              alt={hero.chinese_name}
                              className="w-14 h-14 rounded-xl object-cover border border-slate-200 shadow-2xs"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/pudge.png';
                              }}
                            />
                            <span className={cn(
                              "absolute -bottom-1 -right-1 px-1.5 py-0.2 rounded text-[10px] font-bold border shadow-2xs",
                              attrColor
                            )}>
                              {attrLabel}
                            </span>
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-black text-slate-900 text-base">
                                {hero.chinese_name}
                              </span>
                              <span className="text-[11px] text-slate-400 font-medium">
                                #{hero.hero_id}
                              </span>
                            </div>
                            <div className="text-xs text-slate-500 font-medium mt-0.5">
                              {hero.localized_name}
                            </div>
                            <div className="mt-1 flex items-center gap-1.5">
                              <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                                <span>TI2026 出场</span>
                                <span className="font-extrabold text-slate-900">{hero.picks}</span>
                                <span>局</span>
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* 中间：胜率与战绩指标 */}
                        <div className="flex-1 max-w-xs">
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="text-slate-500 font-medium">
                              胜负: <strong className="text-slate-800">{hero.wins}胜 · {hero.losses}负</strong>
                            </span>
                            <span className={cn(
                              "font-black text-sm",
                              hero.win_rate >= 60 ? "text-emerald-600" :
                              hero.win_rate >= 45 ? "text-indigo-600" : "text-rose-600"
                            )}>
                              {hero.win_rate.toFixed(1)}% 胜率
                            </span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                            <div
                              className={cn(
                                "h-full rounded-full transition-all duration-500",
                                hero.win_rate >= 60 ? "bg-emerald-500" :
                                hero.win_rate >= 45 ? "bg-indigo-500" : "bg-rose-500"
                              )}
                              style={{ width: `${Math.min(Math.max(hero.win_rate, 5), 100)}%` }}
                            />
                          </div>
                        </div>

                        {/* 中右：场均数据小指标 */}
                        <div className="flex items-center gap-4 sm:gap-6 text-xs shrink-0">
                          <div className="text-center">
                            <div className="text-[11px] text-slate-400 font-medium">场均 KDA</div>
                            <div className="font-bold text-slate-800 text-sm mt-0.5">
                              {hero.avg_kda.toFixed(2)}
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-[11px] text-slate-400 font-medium">场均 GPM</div>
                            <div className="font-bold text-amber-600 text-sm mt-0.5">
                              {hero.avg_gpm}
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-[11px] text-slate-400 font-medium">被禁用 (Bans)</div>
                            <div className="font-bold text-slate-700 text-sm mt-0.5">
                              {hero.bans} 次
                            </div>
                          </div>
                        </div>

                        {/* 右侧：展开/折叠指示器 */}
                        <div className="flex items-center justify-end shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                          <div className={cn(
                            "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer",
                            isExpanded
                              ? "bg-slate-900 text-white"
                              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                          )}>
                            <span>{isExpanded ? "收起比赛" : `展开全部 ${hero.matches.length} 场比赛`}</span>
                            {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                          </div>
                        </div>
                      </div>

                      {/* 展开后的比赛对局明细列表 */}
                      {isExpanded && (
                        <div className="border-t border-slate-200 bg-slate-50/80 p-3.5 sm:p-5 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs pb-2 border-b border-slate-200/80">
                            <div className="font-bold text-slate-800 flex items-center gap-2 min-w-0">
                              <Swords size={14} className="text-rose-600 shrink-0" />
                              <span className="truncate">【{hero.chinese_name}】在 {isEWC ? 'EWC 2026' : 'TI2026'} 全部出场的比赛 ({hero.matches.length} 局)</span>
                            </div>
                            <span className="text-slate-500 font-medium text-[11px] sm:text-xs">
                              点击任意战报可跳转进入比赛完整分析详情
                            </span>
                          </div>

                          <div className="space-y-2.5">
                            {hero.matches.map((m, mIdx) => {
                              const won = m.is_win;
                              return (
                                <div
                                  key={`${m.match_id}-${m.player_account_id}-${mIdx}`}
                                  className="bg-white rounded-xl border border-slate-200/80 p-3.5 sm:p-4 hover:border-slate-300 hover:shadow-2xs transition-all"
                                >
                                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
                                    {/* 比赛结果与标识 */}
                                    <div className="flex items-center gap-3 shrink-0">
                                      <div className={cn(
                                        "w-11 h-11 rounded-xl flex flex-col items-center justify-center font-black text-xs shrink-0 border",
                                        won
                                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                          : "bg-rose-50 text-rose-700 border-rose-200"
                                      )}>
                                        <span>{won ? "WIN" : "LOSS"}</span>
                                        <span className="text-[10px] font-medium opacity-80">{won ? "获胜" : "战败"}</span>
                                      </div>
                                      <div>
                                        <div className="flex items-center gap-2">
                                          <span className="font-black text-slate-900 text-sm">
                                            #{m.match_id}
                                          </span>
                                          <span className="text-[11px] px-2 py-0.5 rounded-full font-bold bg-slate-100 text-slate-700 border border-slate-200">
                                            {m.stage}
                                          </span>
                                        </div>
                                        <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-2 font-medium">
                                          <Clock size={12} className="text-slate-400" />
                                          <span>{formatDuration(m.duration)}</span>
                                          <span>·</span>
                                          <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                                            <img
                                              src={getTeamLogo(m.radiant_team_tag)}
                                              alt={m.radiant_team_tag}
                                              className={cn(
                                                "w-3.5 h-3.5 rounded p-0.5 border object-contain shrink-0",
                                                getTeamLogoBgClass(m.radiant_team_tag)
                                              )}
                                              onError={handleTeamLogoError}
                                            />
                                            <span>{m.radiant_team_tag}</span>
                                            <span className="text-slate-400 font-normal">vs</span>
                                            <img
                                              src={getTeamLogo(m.dire_team_tag)}
                                              alt={m.dire_team_tag}
                                              className={cn(
                                                "w-3.5 h-3.5 rounded p-0.5 border object-contain shrink-0",
                                                getTeamLogoBgClass(m.dire_team_tag)
                                              )}
                                              onError={handleTeamLogoError}
                                            />
                                            <span>{m.dire_team_tag}</span>
                                          </span>
                                        </div>
                                      </div>
                                    </div>

                                    {/* 操刀选手与战队 */}
                                    <div className="flex items-center gap-2.5">
                                      <img
                                        src={getTeamLogo(m.player_team_tag)}
                                        alt={m.player_team_tag}
                                        className={cn(
                                          "w-8 h-8 rounded-lg p-0.5 border object-contain shrink-0 shadow-2xs",
                                          getTeamLogoBgClass(m.player_team_tag)
                                        )}
                                        referrerPolicy="no-referrer"
                                        onError={handleTeamLogoError}
                                        title={`战队: ${m.player_team_tag}`}
                                      />
                                      <div>
                                        <div className="text-xs font-bold text-slate-900 flex items-center gap-1">
                                          <span>选手:</span>
                                          <button
                                            type="button"
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              if (m.player_account_id) {
                                                navigate(`/${m.player_account_id}`);
                                              }
                                            }}
                                            className="text-indigo-600 hover:text-indigo-800 hover:underline font-black cursor-pointer"
                                            title="点击查看该选手生涯天梯与全部比赛数据"
                                          >
                                            {m.player_name || "选手"}
                                          </button>
                                          {m.player_account_id && (
                                            <button
                                              type="button"
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                navigate(`/${m.player_account_id}`);
                                              }}
                                              className="text-[10px] font-mono text-slate-400 hover:text-indigo-600 cursor-pointer"
                                              title="点击查看选手仪表盘"
                                            >
                                              (ID: {m.player_account_id})
                                            </button>
                                          )}
                                        </div>
                                        <div className="text-[11px] text-slate-500 font-medium">
                                          所属战队: {m.player_team_tag}
                                        </div>
                                      </div>
                                    </div>

                                    {/* KDA 与效率 */}
                                    <div className="flex items-center gap-4 text-xs shrink-0">
                                      <div>
                                        <div className="text-[10px] text-slate-400 font-medium">K / D / A</div>
                                        <div className="font-black text-slate-900 text-xs sm:text-sm">
                                          <span className="text-emerald-600">{m.kills}</span>
                                          <span className="text-slate-300 mx-0.5">/</span>
                                          <span className="text-rose-600">{m.deaths}</span>
                                          <span className="text-slate-300 mx-0.5">/</span>
                                          <span className="text-indigo-600">{m.assists}</span>
                                        </div>
                                      </div>
                                      <div>
                                        <div className="text-[10px] text-slate-400 font-medium">经济 / 经验</div>
                                        <div className="font-bold text-slate-800 text-xs">
                                          <span className="text-amber-600">{m.gold_per_min}</span> GPM / <span className="text-sky-600">{m.xp_per_min}</span> XPM
                                        </div>
                                      </div>
                                    </div>

                                    {/* 终局核心神装 (6格) */}
                                    <div className="flex items-center gap-1 overflow-x-auto py-0.5 shrink-0">
                                      {m.items && m.items.length > 0 ? (
                                        m.items.slice(0, 6).map((itemId, itemIdx) => (
                                          <div
                                            key={itemIdx}
                                            title={getItemName(itemId)}
                                            className="w-7 h-7 rounded bg-slate-900 border border-slate-700/80 overflow-hidden shrink-0 shadow-2xs"
                                          >
                                            {itemId > 0 ? (
                                              <img
                                                src={getItemImageUrl(itemId)}
                                                alt={getItemName(itemId)}
                                                className="w-full h-full object-cover"
                                                onError={(e) => {
                                                  (e.target as HTMLImageElement).style.display = 'none';
                                                }}
                                              />
                                            ) : null}
                                          </div>
                                        ))
                                      ) : (
                                        <span className="text-xs text-slate-400">无装备记录</span>
                                      )}
                                    </div>

                                    {/* 查看战报 */}
                                    <div className="shrink-0 text-right">
                                      <Link
                                        to={`/match/${m.match_id}`}
                                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-xs font-bold transition-all shadow-2xs cursor-pointer"
                                      >
                                        <span>查看战报</span>
                                        <ExternalLink size={12} />
                                      </Link>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 选手个人深度档案与 S-Tier 实战记录弹窗 (Modal) */}
      {selectedPlayer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div 
            className="bg-white rounded-2xl sm:rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-4 sm:p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 关闭按钮 */}
            <button
              onClick={() => setSelectedPlayer(null)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>

            {/* 选手大卡片顶部 */}
            {(() => {
              const modalTopSig = (selectedPlayer.signature_heroes || []).slice(0, Math.min(3, selectedPlayer.signature_heroes?.length || 0));
              const modalRepHero = [...modalTopSig].sort((a, b) => {
                if (b.win_rate !== a.win_rate) return b.win_rate - a.win_rate;
                if (b.games !== a.games) return b.games - a.games;
                return b.kda - a.kda;
              })[0];
              const modalAvatarSrc = modalRepHero ? getHeroImageUrl(modalRepHero.hero_id) : selectedPlayer.avatar;

              return (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                  <div className="flex items-center gap-4">
                    <img
                      src={modalAvatarSrc}
                      alt={selectedPlayer.name}
                      className="w-16 h-16 rounded-2xl object-cover border-2 border-slate-200 shadow-sm"
                    />
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-2xl select-none">{getCountryFlagEmoji(selectedPlayer.country_code)}</span>
                        <h2 className="text-2xl font-black text-slate-900">{selectedPlayer.name}</h2>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-black uppercase bg-slate-900 text-white flex items-center gap-1">
                          <span>{getCountryFlagEmoji(selectedPlayer.country_code)}</span>
                          <span>{selectedPlayer.country_code}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedPlayer(null);
                            navigate(`/${selectedPlayer.account_id}`);
                          }}
                          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100 hover:text-indigo-900 transition-colors cursor-pointer"
                          title="点击前往仪表盘查看生涯天梯数据"
                        >
                          <LayoutDashboard size={12} className="text-indigo-600" />
                          <span>ID: {selectedPlayer.account_id}</span>
                          <span className="font-sans font-semibold text-[10px] text-indigo-500">查看天梯 →</span>
                        </button>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/10 text-amber-700 border border-amber-200">
                          {isEWC ? 'EWC 2026 参赛选手' : 'TI2026 参赛选手'}
                        </span>
                        {modalRepHero && (
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1">
                            <span>代表英雄 · {getHeroChineseName(modalRepHero.hero_id)}</span>
                            <span className="text-[11px] font-normal text-emerald-700">({modalRepHero.win_rate}% 胜率 · {modalRepHero.games}场)</span>
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 mt-1">
                        真实姓名: <span className="font-semibold text-slate-600">{selectedPlayer.real_name}</span> · 
                        所属战队: <span className="font-semibold text-slate-800">{selectedPlayer.team_name}</span> ({selectedPlayer.team_tag})
                      </p>
                      <p className="text-xs font-semibold text-blue-600 mt-0.5">
                        场上定位: {selectedPlayer.position_name}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPlayer(null);
                        navigate(`/${selectedPlayer.account_id}`);
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
                    >
                      <LayoutDashboard size={14} className="text-amber-400" />
                      <span>查看生涯天梯与战绩 (仪表盘)</span>
                      <ChevronRight size={14} />
                    </button>

                    <div className="text-left sm:text-right bg-slate-50 p-2.5 px-3.5 rounded-xl border border-slate-100">
                      <div className="text-xs text-slate-400 font-medium">{isEWC ? 'EWC 2026 资格与席位' : 'TI2026 入选资格'}</div>
                      <div className="text-xs sm:text-sm font-black text-slate-800 mt-0.5">{selectedPlayer.ti_seed}</div>
                      <div className="text-[11px] text-emerald-600 font-bold mt-0.5">
                        {isEWC ? 'EWC' : 'TI2026'} 胜率: {selectedPlayer.win_rate}%
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* 官方正赛核心战绩指标 */}
            <div className="mt-6">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Trophy size={14} className="text-amber-500" />
                {isEWC ? 'EWC 2026' : 'TI2026'} 正赛核心战绩指标
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80">
                  <div className="text-xs font-bold text-slate-500">正赛胜率</div>
                  <div className="text-xl font-black text-emerald-600 mt-1">{selectedPlayer.win_rate}%</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{selectedPlayer.wins}胜 / {selectedPlayer.losses}负 · 共 {selectedPlayer.total_games}场</div>
                </div>
                <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80">
                  <div className="text-xs font-bold text-slate-500">场均 KDA</div>
                  <div className="text-xl font-black text-indigo-600 mt-1">{selectedPlayer.avg_kda}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{selectedPlayer.avg_kills} / {selectedPlayer.avg_deaths} / {selectedPlayer.avg_assists}</div>
                </div>
                <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80">
                  <div className="text-xs font-bold text-slate-500">场均 GPM / XPM</div>
                  <div className="text-xl font-black text-amber-600 mt-1">{selectedPlayer.avg_gpm} <span className="text-xs font-normal text-slate-400">/</span> {selectedPlayer.avg_xpm}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">每分钟金钱与经验</div>
                </div>
                <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80">
                  <div className="text-xs font-bold text-slate-500">所属战队</div>
                  <div className="text-sm font-black text-slate-900 mt-1 truncate">{selectedPlayer.team_name}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{selectedPlayer.team_tag} · {selectedPlayer.ti_seed}</div>
                </div>
              </div>
            </div>

            {/* 绝活英雄深度展示 */}
            <div className="mt-6">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Flame size={14} className="text-rose-500" />
                {isEWC ? 'EWC 2026' : 'TI2026'} 赛场绝活英雄池
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {selectedPlayer.signature_heroes.map(hero => (
                  <div
                    key={hero.hero_id}
                    className="flex items-center gap-3 bg-slate-50 rounded-xl p-3 border border-slate-200/80"
                  >
                    <img
                      src={getHeroImageUrl(hero.hero_id)}
                      alt=""
                      className="w-12 h-12 rounded-lg object-cover border border-slate-200 shrink-0"
                    />
                    <div>
                      <div className="text-sm font-bold text-slate-900">
                        {getHeroChineseName(hero.hero_id)}
                      </div>
                      <div className="text-xs font-black text-emerald-600">
                        胜率 {hero.win_rate}% ({hero.wins}胜 {hero.games - hero.wins}负)
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        场均 KDA {hero.kda.toFixed(1)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 该选手在官方赛事中的实战比赛列表 */}
            <div className="mt-8">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <Swords size={14} className="text-blue-500" />
                  {isEWC ? 'EWC 2026' : 'TI2026'} 官方实战比赛记录
                </h4>
                <span className="text-xs text-slate-400">
                  共 {selectedPlayerMatches.length} 场精彩记录
                </span>
              </div>

              {selectedPlayerMatches.length === 0 ? (
                <div className="text-center py-8 bg-slate-50 rounded-2xl border border-slate-100 text-xs text-slate-400">
                  该选手在 {isEWC ? 'EWC 2026' : 'TI2026'} 正赛中暂无单独记录。
                </div>
              ) : (
                <div className="space-y-2.5">
                  {selectedPlayerMatches.map(m => (
                    <div
                      key={m.match_id}
                      className="bg-slate-50 rounded-xl p-3 sm:p-4 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-2 h-10 rounded-full shrink-0",
                          m.is_win ? "bg-emerald-500" : "bg-rose-500"
                        )} />
                        <img
                          src={getHeroImageUrl(m.hero_id)}
                          alt=""
                          className="w-10 h-10 rounded-lg object-cover border border-slate-200 shrink-0"
                        />
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className={cn(
                              "text-xs font-black px-1.5 py-0.2 rounded",
                              m.is_win ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"
                            )}>
                              {m.is_win ? '胜利' : '失利'}
                            </span>
                            <span className="text-xs font-bold text-slate-800 flex items-center gap-1">
                              <span>VS</span>
                              <img
                                src={getTeamLogo(m.opponent_team_tag)}
                                alt={m.opponent_team_tag}
                                className={cn(
                                  "w-4 h-4 rounded p-0.5 border object-contain shrink-0 inline-block",
                                  getTeamLogoBgClass(m.opponent_team_tag)
                                )}
                                onError={handleTeamLogoError}
                              />
                              <span>{m.opponent_team_tag}</span>
                            </span>
                            <span className="text-[11px] text-slate-400">
                              ({m.stage})
                            </span>
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            英雄: {getHeroChineseName(m.hero_id)} · KDA: <span className="font-bold text-slate-800">{m.kills}/{m.deaths}/{m.assists}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 self-end sm:self-center">
                        <div className="text-right text-xs">
                          <div className="font-bold text-amber-600">GPM {m.gold_per_min}</div>
                          <div className="text-[11px] text-slate-400">{formatDuration(m.duration)}</div>
                        </div>

                        <Link
                          to={`/series/${m.series_id || m.match_id}`}
                          className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold flex items-center gap-1 transition-colors"
                        >
                          <span>战报</span>
                          <ExternalLink size={12} />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 底部版权与说明 */}
      <Footer />
    </div>
  );
}
