/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { LayoutDashboard, Users, BarChart2, Search, Flame, Trophy, Swords } from 'lucide-react';
import { cn } from './lib/dota-utils';
import { motion, AnimatePresence } from 'motion/react';
import HeroStatsPage from './pages/HeroStatsPage';
import DashboardPage from './pages/DashboardPage';
import MatchDetailPage from './pages/MatchDetailPage';
import WardAnalysisPage from './pages/WardAnalysisPage';
import PlayerHeroDetailPage from './pages/PlayerHeroDetailPage';
import PlayerAllHeroesPage from './pages/PlayerAllHeroesPage';
import SynergyLeaderboardPage from './pages/SynergyLeaderboardPage';
import ProPlayersPage from './pages/ProPlayersPage';
import { TI2026HeroStatsPage } from './pages/TI2026HeroStatsPage';
import { SeriesDetailPage } from './pages/SeriesDetailPage';
import RankDistributionPage from './pages/RankDistributionPage';
import ItemDetailPage from './pages/ItemDetailPage';
import { SyncDataButton } from './components/SyncDataButton';
import { ThemeLanguageControls } from './components/ThemeLanguageControls';
import { AppSettingsProvider, useAppSettings } from './context/AppSettingsContext';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Navbar() {
  const location = useLocation();
  const { t } = useAppSettings();
  
  const navItems = [
    { name: t('nav.dashboard', '仪表盘'), path: '/', icon: LayoutDashboard },
    { name: t('nav.rankDistribution', '全服段位分布'), shortName: t('nav.rankDistributionShort', '段位'), path: '/rank-distribution', icon: Trophy },
    { name: t('nav.heroes', '英雄数据'), shortName: t('nav.heroesShort', '英雄'), path: '/heroes', icon: BarChart2 },
    { name: t('nav.synergy', '开黑红黑榜'), shortName: t('nav.synergyShort', '红黑榜'), path: '/synergy', icon: Flame },
    { name: t('nav.proPlayers', '职业选手比赛'), shortName: t('nav.proPlayersShort', '职业赛'), path: '/pro-players', icon: Swords },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-2 sm:px-6 z-50 shadow-xs transition-colors">
      <Link to="/" className="flex items-center gap-2 shrink-0 group">
        <div className="w-8 h-8 bg-slate-900 dark:bg-slate-800 border border-transparent dark:border-slate-700 group-hover:bg-slate-800 rounded-lg flex items-center justify-center font-bold text-white italic text-sm shadow-xs transition-colors">
          D2
        </div>
        <span className="hidden md:inline-block font-bold text-base tracking-tight text-slate-800 dark:text-slate-100">
          SQUAD<span className="text-slate-400 dark:text-slate-500 font-light underline decoration-slate-200 dark:decoration-slate-700 underline-offset-4 ml-1 uppercase text-xs">Analytics</span>
        </span>
      </Link>
      <div className="flex items-center gap-1 sm:gap-3 md:gap-5 overflow-x-auto scrollbar-none py-1 min-w-0 flex-1 sm:flex-initial justify-start sm:justify-center px-1">
        {navItems.map((item) => {
          const isActive = item.path === '/' 
            ? location.pathname === '/' || (!location.pathname.startsWith('/heroes') && !location.pathname.startsWith('/synergy') && !location.pathname.startsWith('/pro-players') && !location.pathname.startsWith('/series') && !location.pathname.startsWith('/match') && !location.pathname.startsWith('/ward-analysis') && !location.pathname.startsWith('/rank-distribution') && !location.pathname.startsWith('/ranks') && !location.pathname.startsWith('/player/') && !location.pathname.startsWith('/item'))
            : location.pathname.startsWith(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-1 sm:gap-2 text-xs sm:text-sm font-semibold transition-all px-2 sm:px-3 py-1.5 rounded-lg shrink-0",
                isActive 
                  ? "text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 shadow-2xs font-bold" 
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60"
              )}
            >
              <item.icon size={15} className={cn("sm:w-[17px] sm:h-[17px] shrink-0", isActive ? "text-slate-900 dark:text-indigo-400" : "text-slate-400 dark:text-slate-500")} />
              {/* 手机端采用紧凑精简文案防溢出，桌面端(sm及以上)完整展示原有名称 */}
              <span className="whitespace-nowrap hidden sm:inline">{item.name}</span>
              <span className="whitespace-nowrap sm:hidden inline">
                {item.shortName || item.name}
              </span>
            </Link>
          );
        })}
      </div>
      <div className="flex items-center gap-1 sm:gap-2 shrink-0 ml-1 sm:ml-2">
        <SyncDataButton />
        {/* 在同步数据右边放置中英文切换与深色模式切换 */}
        <ThemeLanguageControls />
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <AppSettingsProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-slate-900/10 dark:selection:bg-slate-100/10 w-full max-w-full overflow-x-hidden transition-colors">
          <Navbar />
          <main className="pt-16 flex-grow w-full max-w-full overflow-x-hidden">
            <Routes>
              <Route path="/rank-distribution/:playerId?" element={<RankDistributionPage />} />
              <Route path="/ranks/:playerId?" element={<RankDistributionPage />} />
              <Route path="/pro-players" element={<ProPlayersPage />} />
              <Route path="/ti2026-heroes" element={<TI2026HeroStatsPage />} />
              <Route path="/series/:seriesId" element={<SeriesDetailPage />} />
              <Route path="/player/:playerId/heroes" element={<PlayerAllHeroesPage />} />
              <Route path="/player/:playerId/hero/:heroId" element={<PlayerHeroDetailPage />} />
              <Route path="/synergy" element={<SynergyLeaderboardPage />} />
              <Route path="/heroes" element={<HeroStatsPage />} />
              <Route path="/match/:id" element={<MatchDetailPage />} />
              <Route path="/ward-analysis/:id" element={<WardAnalysisPage />} />
              <Route path="/items" element={<ItemDetailPage />} />
              <Route path="/item/:itemKey" element={<ItemDetailPage />} />
              <Route path="/:playerId?" element={<DashboardPage />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AppSettingsProvider>
  );
}
