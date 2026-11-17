/**
 * @file HeroStatsPage.tsx
 * @description Dota 2 全英雄大数据与各天梯分段（先锋至冠绝一世及职业比赛）胜率/选取率天梯榜
 */

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { HeroStats } from '../types';
import { cn, getHeroImageUrl, DOTA_RANK_TIERS, getLocalizedHeroName, getHeroChineseName } from '../lib/dota-utils';
import DotaRankBadge from '../components/DotaRankBadge';
import { Search, Filter, TrendingUp, TrendingDown, Layers, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import Footer from '../components/Footer';
import { useAppSettings } from '../context/AppSettingsContext';

/**
 * 可供筛选的天梯段位阶梯配置
 */
const RANK_TIERS = [
  { id: 'pro', name: '职业比赛', enName: 'Pro Matches', isPro: true },
  { id: 8, name: '冠绝一世', enName: 'Immortal', tier: 8 },
  { id: 7, name: '超凡入圣', enName: 'Divine', tier: 7 },
  { id: 6, name: '万古流芳', enName: 'Ancient', tier: 6 },
  { id: 5, name: '传奇', enName: 'Legend', tier: 5 },
  { id: 4, name: '统帅', enName: 'Archon', tier: 4 },
  { id: 3, name: '中军', enName: 'Crusader', tier: 3 },
  { id: 2, name: '卫士', enName: 'Guardian', tier: 2 },
  { id: 1, name: '先锋', enName: 'Herald', tier: 1 },
];

/**
 * 全英雄段位胜率榜页面组件
 */
export default function HeroStatsPage() {
  const { language } = useAppSettings();
  const [stats, setStats] = useState<HeroStats[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedRank, setSelectedRank] = useState<any>(8); 

  // 1. 初始化拉取 OpenDota 全局英雄分段统计数据
  useEffect(() => {
    async function fetchData() {
      try {
        const res = await axios.get('/api/heroStats');
        setStats(res.data);
      } catch (err) {
        try {
           const res2 = await axios.get('/api/heroes/stats');
           setStats(res2.data);
        } catch (e) {
           console.error(e);
        }
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  /**
   * 根据选中的天梯段位（如冠绝 8 / 职业 pro）和搜索词，动态聚合该英雄在该分段的出场与胜率
   */
  const filteredStats = stats
    .filter(hero => {
      const q = search.toLowerCase().trim();
      if (!q) return true;
      const matchEn = (hero.localized_name || '').toLowerCase().includes(q);
      const matchZh = getHeroChineseName(hero.id, hero.localized_name).toLowerCase().includes(q);
      return matchEn || matchZh;
    })
    .map(hero => {
      let picks = 0;
      let wins = 0;
      
      if (selectedRank === 'pro') {
        picks = (hero as any).pro_pick || 0;
        wins = (hero as any).pro_win || 0;
      } else {
        picks = (hero as any)[`${selectedRank}_pick`] || 0;
        wins = (hero as any)[`${selectedRank}_win`] || 0;
      }
      
      // Fallback for cases where rank data might be sparse
      if (picks === 0 && selectedRank === 8) {
        picks = (hero as any).pro_pick || 0;
        wins = (hero as any).pro_win || 0;
      }

      const winRate = picks > 0 ? (wins / picks) * 100 : 0;
      return {
        ...hero,
        picks,
        wins,
        winRate,
        localized_name: getLocalizedHeroName(hero.id, hero, language),
      };
    })
    .sort((a, b) => b.winRate - a.winRate);

  if (loading) return <div className="flex items-center justify-center min-h-[50vh] text-slate-400">Loading hero analytics...</div>;

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-5 sm:py-8">
      <div className="flex flex-col gap-5 sm:gap-6 mb-6 sm:mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-light text-slate-800 flex items-center gap-2.5 sm:gap-3 tracking-tight">
              <TrendingUp className="text-emerald-500 shrink-0" />
              <span>全英雄大数据与段位梯队</span>
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm mt-1 uppercase tracking-wider sm:tracking-widest font-bold">OpenDota Live Analytics • 根据段位筛选天梯热门与胜率英雄</p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              placeholder="搜索英雄 (支持中文/英文)..."
              className="bg-white border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-slate-400 transition-colors w-full shadow-2xs"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Visual Rank Tier Selector */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex-shrink-0 mr-1 flex items-center gap-1">
            <Filter size={12} /> 段位选择:
          </span>
          {RANK_TIERS.map((tier) => {
            const isSelected = selectedRank === tier.id;
            return (
              <button
                key={tier.id}
                onClick={() => setSelectedRank(tier.id)}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex-shrink-0 border",
                  isSelected 
                    ? "bg-slate-900 text-white border-slate-900 shadow-xs" 
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:border-slate-300 shadow-2xs"
                )}
              >
                {tier.isPro ? (
                  <Trophy size={15} className={isSelected ? "text-amber-400" : "text-amber-500"} />
                ) : (
                  <DotaRankBadge 
                    rankTier={tier.tier} 
                    size="xs" 
                    showText={false}
                  />
                )}
                <span>{language === 'en' ? tier.enName : tier.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {filteredStats.map((hero, idx) => (
          <motion.div
            key={hero.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.01 }}
            className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-slate-300 transition-all group shadow-sm flex flex-col"
          >
            <div className="h-20 bg-slate-100 relative">
              <img 
                src={getHeroImageUrl(hero.img || hero.name)} 
                alt={hero.localized_name} 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-opacity"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#111827] via-white/20 dark:via-[#111827]/30 to-transparent" />
              <div className="absolute bottom-2 left-3">
                <h3 className="font-bold text-slate-800 dark:text-white text-sm tracking-tight">{hero.localized_name}</h3>
              </div>
            </div>
            <div className="p-4 flex items-center justify-between mt-auto">
              <div>
                <p className="text-[9px] text-slate-400 uppercase font-black tracking-widest">Win Rate</p>
                <div className="flex items-center gap-1.5 ">
                  <span className={cn(
                    "text-sm font-black",
                    hero.winRate > 52 ? "text-emerald-500" : hero.winRate < 48 ? "text-rose-500" : "text-slate-700"
                  )}>
                    {hero.winRate.toFixed(1)}%
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[9px] text-slate-400 uppercase font-black tracking-widest">Picks</p>
                <p className="text-sm font-bold text-slate-700">{hero.picks.toLocaleString()}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      <Footer />
    </div>
  );
}
