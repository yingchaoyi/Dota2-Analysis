import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Trophy, Shield, Swords, Search, ChevronDown, ChevronUp, 
  ExternalLink, ArrowUpDown, Filter, Sparkles, Flame, Clock, 
  Eye, Zap, Award
} from 'lucide-react';
import { TI2026_HERO_STATS, TI2026HeroStat, TI2026HeroMatchAppearance } from '../data/ti2026-dataset';
import { getHeroImageUrl, getItemImageUrl, getItemName, formatDuration } from '../lib/dota-utils';
import { cn } from '../lib/utils';

export const TI2026HeroStatsPage: React.FC = () => {
  const navigate = useNavigate();

  // 状态：搜索与筛选
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAttr, setSelectedAttr] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'picks' | 'win_rate' | 'wins' | 'avg_kda' | 'bans'>('picks');
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');

  // 展开英雄状态：记录当前展开查看比赛场次的 hero_id
  const [expandedHeroIds, setExpandedHeroIds] = useState<Set<number>>(new Set([TI2026_HERO_STATS[0]?.hero_id || 11]));

  const toggleExpand = (heroId: number) => {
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

  const expandAll = () => {
    setExpandedHeroIds(new Set(TI2026_HERO_STATS.map(h => h.hero_id)));
  };

  const collapseAll = () => {
    setExpandedHeroIds(new Set());
  };

  // 筛选与排序
  const filteredHeroes = useMemo(() => {
    return TI2026_HERO_STATS.filter(hero => {
      // 搜索匹配
      const q = searchQuery.toLowerCase().trim();
      const matchSearch = !q || 
        hero.chinese_name.toLowerCase().includes(q) ||
        hero.localized_name.toLowerCase().includes(q) ||
        String(hero.hero_id) === q;

      // 属性匹配
      const matchAttr = selectedAttr === 'all' || hero.primary_attr === selectedAttr;

      return matchSearch && matchAttr;
    }).sort((a, b) => {
      let diff = 0;
      if (sortBy === 'picks') diff = a.picks - b.picks;
      else if (sortBy === 'win_rate') diff = a.win_rate - b.win_rate;
      else if (sortBy === 'wins') diff = a.wins - b.wins;
      else if (sortBy === 'avg_kda') diff = a.avg_kda - b.avg_kda;
      else if (sortBy === 'bans') diff = a.bans - b.bans;

      return sortOrder === 'desc' ? -diff : diff;
    });
  }, [searchQuery, selectedAttr, sortBy, sortOrder]);

  // 全局概览数据
  const totalMatchesCount = 147;
  const totalHeroesCount = TI2026_HERO_STATS.length;
  const topPickHero = TI2026_HERO_STATS[0];
  const highWinHero = useMemo(() => {
    return [...TI2026_HERO_STATS]
      .filter(h => h.picks >= 5)
      .sort((a, b) => b.win_rate - a.win_rate)[0] || TI2026_HERO_STATS[0];
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-5 sm:space-y-6 pb-12">
      {/* 顶部标题与快速统计栏 */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 rounded-2xl p-4 sm:p-6 text-white border border-slate-700/60 shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="px-2.5 py-0.5 rounded-md bg-rose-600/90 text-white text-xs font-black tracking-wide uppercase shadow-sm">
                TI2026 官方正赛英雄总榜
              </span>
              <span className="text-xs text-slate-300 font-medium">
                The International 2026 · 147 局全部登场英雄
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center gap-3">
              <Swords className="text-amber-400" size={30} />
              TI2026 全部出场英雄与胜率榜
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1.5 max-w-2xl">
              收录在 TI2026 世界总决赛登场的全部英雄数据，点击任意英雄即可展开查看该英雄在 TI2026 内的所有对局详情、出装道具与对战双方。
            </p>
          </div>

          {/* 4 项核心数据指标 */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/10 text-center">
              <div className="text-[11px] text-slate-300 font-medium">登场英雄数</div>
              <div className="text-xl font-black text-amber-400 mt-0.5">{totalHeroesCount}</div>
              <div className="text-[10px] text-slate-400">总共 124 英雄</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/10 text-center">
              <div className="text-[11px] text-slate-300 font-medium">总正赛场次</div>
              <div className="text-xl font-black text-emerald-400 mt-0.5">{totalMatchesCount}</div>
              <div className="text-[10px] text-slate-400">58 场系列赛</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/10 text-center">
              <div className="text-[11px] text-slate-300 font-medium">出场王 (Picks)</div>
              <div className="text-sm font-black text-sky-400 mt-0.5 truncate">{topPickHero?.chinese_name}</div>
              <div className="text-[10px] text-slate-400">{topPickHero?.picks} 次 · {topPickHero?.win_rate}% 胜率</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/10 text-center">
              <div className="text-[11px] text-slate-300 font-medium">高胜率霸主</div>
              <div className="text-sm font-black text-rose-400 mt-0.5 truncate">{highWinHero?.chinese_name}</div>
              <div className="text-[10px] text-slate-400">{highWinHero?.win_rate}% ({highWinHero?.picks}战)</div>
            </div>
          </div>
        </div>
      </div>

      {/* 搜索与多维筛选工具条 */}
      <div className="bg-white rounded-xl border border-slate-200/90 p-3 sm:p-4 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full md:w-auto">
          {/* 英雄名称搜索 */}
          <div className="relative flex-1 min-w-0 w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索英雄中文名 / 英文名..."
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
            />
          </div>

          {/* 属性过滤 */}
          <div className="flex items-center bg-slate-100 p-1 rounded-lg text-xs font-semibold text-slate-600 overflow-x-auto max-w-full">
            {[
              { id: 'all', label: '全部属性' },
              { id: 'str', label: '力量' },
              { id: 'agi', label: '敏捷' },
              { id: 'int', label: '智力' },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setSelectedAttr(item.id)}
                className={cn(
                  "px-2 sm:px-2.5 py-1 rounded-md transition-colors cursor-pointer shrink-0 text-[11px] sm:text-xs",
                  selectedAttr === item.id 
                    ? "bg-white text-slate-900 shadow-2xs font-bold" 
                    : "hover:text-slate-900"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full md:w-auto justify-between md:justify-end">
          {/* 排序方式选择 */}
          <div className="flex items-center gap-1.5 text-xs text-slate-600">
            <span className="font-semibold text-slate-500 shrink-0">排序:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-2 sm:px-2.5 py-1.5 text-xs font-bold text-slate-800 focus:outline-hidden cursor-pointer"
            >
              <option value="picks">出场次数 (Picks)</option>
              <option value="win_rate">比赛胜率 (Win Rate)</option>
              <option value="wins">获胜场次 (Wins)</option>
              <option value="avg_kda">场均 KDA</option>
              <option value="bans">被禁用次数 (Bans)</option>
            </select>
            <button
              onClick={() => setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc')}
              className="p-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-700 transition-colors cursor-pointer shrink-0"
              title={sortOrder === 'desc' ? '降序' : '升序'}
            >
              <ArrowUpDown size={14} />
            </button>
          </div>

          {/* 批量展开 / 折叠 */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={expandAll}
              className="px-2 sm:px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
            >
              全部展开
            </button>
            <button
              onClick={collapseAll}
              className="px-2 sm:px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
            >
              全部折叠
            </button>
          </div>
        </div>
      </div>

      {/* 英雄卡片列表 */}
      <div className="space-y-4">
        {filteredHeroes.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <Shield className="mx-auto text-slate-300 mb-3" size={40} />
            <h3 className="text-base font-bold text-slate-700">未找到匹配的 TI2026 登场英雄</h3>
            <p className="text-xs text-slate-400 mt-1">请尝试调整搜索词或清空属性过滤条件</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedAttr('all'); }}
              className="mt-4 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer"
            >
              重置条件
            </button>
          </div>
        ) : (
          filteredHeroes.map(hero => {
            const isExpanded = expandedHeroIds.has(hero.hero_id);
            const isHighWin = hero.win_rate >= 60;
            const isLowWin = hero.win_rate < 40;

            return (
              <div
                key={hero.hero_id}
                id={`hero-card-${hero.hero_id}`}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs hover:border-slate-300 transition-all overflow-hidden"
              >
                {/* 英雄概览行 (点击整行可展开/折叠比赛场次) */}
                <div
                  onClick={() => toggleExpand(hero.hero_id)}
                  className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/70 transition-colors select-none"
                >
                  {/* 左侧：英雄头像与名称 */}
                  <div className="flex items-center gap-3.5 min-w-0 lg:min-w-[240px]">
                    <div className="relative shrink-0">
                      <img
                        src={getHeroImageUrl(hero.hero_id)}
                        alt={hero.chinese_name}
                        className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl object-cover border border-slate-200 shadow-2xs bg-slate-100"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/invoker.png';
                        }}
                      />
                      <span className={cn(
                        "absolute -bottom-1 -right-1 px-1.5 py-0.2 rounded text-[10px] font-black uppercase tracking-wider text-white border border-white shadow-2xs",
                        hero.primary_attr === 'str' ? "bg-red-600" :
                        hero.primary_attr === 'agi' ? "bg-emerald-600" :
                        hero.primary_attr === 'int' ? "bg-sky-600" : "bg-purple-600"
                      )}>
                        {hero.primary_attr.toUpperCase()}
                      </span>
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base sm:text-lg font-black text-slate-900">
                          {hero.chinese_name}
                        </h3>
                        <span className="text-xs font-semibold text-slate-400">
                          {hero.localized_name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-slate-500 font-medium">
                          ID: #{hero.hero_id}
                        </span>
                        <span className="inline-block w-1 h-1 rounded-full bg-slate-300" />
                        <span className="text-xs font-bold text-indigo-600">
                          TI2026 共出场 {hero.picks} 局
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 中间：胜率进度条与战绩数据 */}
                  <div className="flex-1 max-w-md w-full">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-slate-500 font-semibold flex items-center gap-1.5">
                        <Trophy size={13} className={isHighWin ? "text-amber-500" : "text-slate-400"} />
                        TI2026 胜率
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-slate-500 font-medium">
                          {hero.wins} 胜 · {hero.losses} 负
                        </span>
                        <span className={cn(
                          "text-base font-black",
                          isHighWin ? "text-emerald-600" :
                          isLowWin ? "text-rose-600" : "text-blue-600"
                        )}>
                          {hero.win_rate.toFixed(1)}%
                        </span>
                      </div>
                    </div>

                    {/* 胜率进度槽 */}
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200/60">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all duration-500",
                          isHighWin ? "bg-emerald-500" :
                          isLowWin ? "bg-rose-500" : "bg-blue-600"
                        )}
                        style={{ width: `${Math.min(100, Math.max(0, hero.win_rate))}%` }}
                      />
                    </div>
                  </div>

                  {/* 右侧：三维战力与展开按钮 */}
                  <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 sm:gap-5">
                    <div className="grid grid-cols-3 gap-1.5 sm:gap-2 text-center">
                      <div className="bg-slate-50 rounded-lg px-2 sm:px-2.5 py-1.5 border border-slate-100 min-w-[56px] sm:min-w-[65px]">
                        <div className="text-[10px] text-slate-400 font-medium">场均 KDA</div>
                        <div className="text-xs font-black text-slate-800 mt-0.5">{hero.avg_kda}</div>
                      </div>
                      <div className="bg-slate-50 rounded-lg px-2 sm:px-2.5 py-1.5 border border-slate-100 min-w-[56px] sm:min-w-[65px]">
                        <div className="text-[10px] text-slate-400 font-medium">场均 GPM</div>
                        <div className="text-xs font-black text-amber-600 mt-0.5">{hero.avg_gpm}</div>
                      </div>
                      <div className="bg-slate-50 rounded-lg px-2 sm:px-2.5 py-1.5 border border-slate-100 min-w-[56px] sm:min-w-[65px]">
                        <div className="text-[10px] text-slate-400 font-medium">被禁(Bans)</div>
                        <div className="text-xs font-black text-slate-600 mt-0.5">{hero.bans} 次</div>
                      </div>
                    </div>

                    {/* 展开/折叠指示按钮 */}
                    <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] sm:text-xs font-bold transition-colors shrink-0">
                      <span>{isExpanded ? '收起比赛' : `展开 ${hero.matches.length} 场`}</span>
                      {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                    </div>
                  </div>
                </div>

                {/* 展开内容：查看该英雄在 TI2026 所有出现的比赛场次 */}
                {isExpanded && (
                  <div className="border-t border-slate-200/90 bg-slate-50/60 p-3 sm:p-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-3">
                      <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5 truncate">
                        <Flame size={14} className="text-rose-500 shrink-0" />
                        <span className="truncate">【{hero.chinese_name}】在 TI2026 出现的全部 {hero.matches.length} 局比赛记录</span>
                      </h4>
                      <span className="text-[10px] sm:text-[11px] text-slate-400 font-medium">
                        按赛程倒序排列 · 可进入复盘
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {hero.matches.map((m, mIdx) => {
                        const isWin = m.is_win;

                        return (
                          <div
                            key={`${m.match_id}-${mIdx}`}
                            className="bg-white rounded-xl border border-slate-200 p-3 sm:p-3.5 hover:border-slate-300 hover:shadow-2xs transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                          >
                            {/* 比赛编号、胜负、赛事阶段 */}
                            <div className="flex items-center gap-3 min-w-0 sm:min-w-[280px]">
                              <span className={cn(
                                "px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md text-[11px] sm:text-xs font-black shrink-0",
                                isWin 
                                  ? "bg-emerald-100 text-emerald-800 border border-emerald-300" 
                                  : "bg-rose-100 text-rose-800 border border-rose-300"
                              )}>
                                {isWin ? '获胜' : '战败'}
                              </span>

                              <div className="min-w-0">
                                <div className="text-xs font-bold text-slate-900 flex items-center gap-2 truncate">
                                  <span className="truncate">{m.stage}</span>
                                  <span className="text-slate-400 font-normal shrink-0">#{m.match_id}</span>
                                </div>
                                <div className="text-[11px] text-slate-500 font-medium flex items-center gap-1.5 sm:gap-2 mt-0.5 truncate">
                                  <span className="flex items-center gap-1 shrink-0">
                                    <Clock size={11} className="text-slate-400" />
                                    {formatDuration(m.duration)}
                                  </span>
                                  <span>·</span>
                                  <span className="truncate">对阵: {m.radiant_team_tag} vs {m.dire_team_tag}</span>
                                </div>
                              </div>
                            </div>

                            {/* 使用该英雄的选手与团队 */}
                            <div className="flex items-center gap-3 min-w-0 sm:min-w-[180px]">
                              <div>
                                <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                                  <Award size={12} className="text-amber-500 shrink-0" />
                                  <span>选手:</span>
                                  <span className="text-blue-600 font-black">{m.player_name}</span>
                                </div>
                                <div className="text-[11px] text-slate-500 mt-0.5">
                                  所属战队: <span className="font-semibold text-slate-700">{m.player_team_tag}</span>
                                </div>
                              </div>
                            </div>

                            {/* KDA 与经济 */}
                            <div className="flex items-center gap-4 text-xs font-medium text-slate-600">
                              <div>
                                <span className="text-slate-400 text-[10px] block">K / D / A</span>
                                <span className="font-black text-slate-900 font-mono">
                                  {m.kills} / {m.deaths} / {m.assists}
                                </span>
                              </div>
                              <div>
                                <span className="text-slate-400 text-[10px] block">GPM / XPM</span>
                                <span className="font-bold text-amber-600 font-mono">
                                  {m.gold_per_min} / {m.xp_per_min}
                                </span>
                              </div>
                            </div>

                            {/* 出装道具与战报按钮 */}
                            <div className="flex items-center justify-between sm:justify-start gap-3">
                              <div className="flex items-center gap-1 overflow-x-auto max-w-full pb-0.5 scrollbar-none">
                                {m.items && m.items.length > 0 ? (
                                  m.items.slice(0, 6).map((itemId, iIdx) => (
                                    <div
                                      key={iIdx}
                                      title={getItemName(itemId)}
                                      className="w-7 h-7 rounded bg-slate-900 border border-slate-700/80 overflow-hidden shrink-0"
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
                                  <span className="text-xs text-slate-400">无出装数据</span>
                                )}
                              </div>

                              {/* 查看战报操作 */}
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  navigate(`/series/${m.series_id || m.match_id}?matchId=${m.match_id}`);
                                }}
                                className="px-3 py-1.5 bg-slate-900 hover:bg-blue-600 text-white rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer shadow-2xs"
                              >
                                <span>查看战报</span>
                                <ExternalLink size={12} />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
