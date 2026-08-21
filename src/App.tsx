/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, BarChart2, Search, Flame } from 'lucide-react';
import { cn } from './lib/dota-utils';
import { motion, AnimatePresence } from 'motion/react';
import HeroStatsPage from './pages/HeroStatsPage';
import DashboardPage from './pages/DashboardPage';
import MatchDetailPage from './pages/MatchDetailPage';
import WardAnalysisPage from './pages/WardAnalysisPage';
import PlayerHeroDetailPage from './pages/PlayerHeroDetailPage';
import SynergyLeaderboardPage from './pages/SynergyLeaderboardPage';

function Navbar() {
  const location = useLocation();
  
  const navItems = [
    { name: '仪表盘', path: '/', icon: LayoutDashboard },
    { name: '英雄数据', path: '/heroes', icon: BarChart2 },
    { name: '开黑红黑榜', path: '/synergy', icon: Flame },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-slate-200 flex items-center justify-between px-3 sm:px-6 z-50 shadow-xs">
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center font-bold text-white italic text-sm shadow-xs">D2</div>
        <span className="font-bold text-base sm:text-lg tracking-tight text-slate-800">
          SQUAD<span className="text-slate-400 font-light underline decoration-slate-200 underline-offset-4 ml-1 uppercase text-xs sm:text-sm">Analytics</span>
        </span>
      </div>
      <div className="flex items-center gap-3 sm:gap-6 md:gap-8 overflow-x-auto scrollbar-none py-1">
        {navItems.map((item) => {
          const isActive = item.path === '/' 
            ? location.pathname === '/' || (!location.pathname.startsWith('/heroes') && !location.pathname.startsWith('/synergy') && !location.pathname.startsWith('/match') && !location.pathname.startsWith('/ward-analysis'))
            : location.pathname.startsWith(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap px-1.5 py-1 rounded-md",
                isActive 
                  ? "text-slate-950 font-bold bg-slate-100/80 sm:bg-transparent" 
                  : "text-slate-500 hover:text-slate-800"
              )}
            >
              <item.icon size={16} className={cn("sm:w-[18px] sm:h-[18px]", isActive ? "text-slate-900" : "text-slate-400")} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-slate-900/10">
        <Navbar />
        <main className="pt-16 flex-grow">
          <Routes>
            <Route path="/player/:playerId/hero/:heroId" element={<PlayerHeroDetailPage />} />
            <Route path="/synergy" element={<SynergyLeaderboardPage />} />
            <Route path="/heroes" element={<HeroStatsPage />} />
            <Route path="/match/:id" element={<MatchDetailPage />} />
            <Route path="/ward-analysis/:id" element={<WardAnalysisPage />} />
            <Route path="/:playerId?" element={<DashboardPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
