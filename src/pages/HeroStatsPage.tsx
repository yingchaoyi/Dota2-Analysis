import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { HeroStats } from '../types';
import { cn, getHeroImageUrl } from '../lib/dota-utils';
import { Search, Filter, TrendingUp, TrendingDown, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import Footer from '../components/Footer';

const RANK_TIERS = [
  { id: 'pro', name: 'Professional' },
  { id: 1, name: 'Herald' },
  { id: 2, name: 'Guardian' },
  { id: 3, name: 'Crusader' },
  { id: 4, name: 'Archon' },
  { id: 5, name: 'Legend' },
  { id: 6, name: 'Ancient' },
  { id: 7, name: 'Divine' },
  { id: 8, name: 'Immortal' },
];

export default function HeroStatsPage() {
  const [stats, setStats] = useState<HeroStats[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedRank, setSelectedRank] = useState<any>(8); 

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await axios.get('/api/heroStats'); // Use direct server route if possible
        setStats(res.data);
      } catch (err) {
        // Fallback to proStats endpoint if heroStats is empty or failing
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

  const filteredStats = stats
    .filter(hero => hero.localized_name.toLowerCase().includes(search.toLowerCase()))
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
      return { ...hero, picks, wins, winRate };
    })
    .sort((a, b) => b.winRate - a.winRate);

  if (loading) return <div className="flex items-center justify-center min-h-[50vh] text-slate-400">Loading hero analytics...</div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-light text-slate-800 flex items-center gap-3 tracking-tight">
            <TrendingUp className="text-emerald-500" />
            Meta Hero Trend
          </h1>
          <p className="text-slate-400 text-sm mt-1 uppercase tracking-widest font-bold">OpenDota Live Analytics • Based on Rank Tiers</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <select
            className="bg-white border border-slate-200 rounded-lg px-4 py-1.5 text-xs focus:outline-none focus:border-slate-400 transition-colors cursor-pointer shadow-sm font-bold text-slate-500 uppercase tracking-widest"
            value={selectedRank}
            onChange={(e) => {
              const val = e.target.value;
              setSelectedRank(val === 'pro' ? 'pro' : Number(val));
            }}
          >
            {RANK_TIERS.map(tier => (
              <option key={tier.id} value={tier.id}>{tier.name}</option>
            ))}
          </select>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              placeholder="Search Hero..."
              className="bg-white border border-slate-200 rounded-lg pl-9 pr-4 py-1.5 text-xs focus:outline-none focus:border-slate-400 transition-colors w-full sm:w-64 shadow-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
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
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent" />
              <div className="absolute bottom-2 left-3">
                <h3 className="font-bold text-slate-800 text-sm tracking-tight">{hero.localized_name}</h3>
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
