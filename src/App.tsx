/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { LayoutDashboard, Users, BarChart2, Search, Flame, Trophy, Swords, ShoppingBag } from 'lucide-react';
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
    { name: t('nav.dashboard', '仪表盘'), shortName: t('nav.dashboard', '仪表盘'), path: '/', icon: LayoutDashboard },
    { name: t('nav.rankDistribution', '全服段位分布'), shortName: t('nav.rankDistributionShort', '段位'), path: '/rank-distribution', icon: Trophy },
    { name: t('nav.heroes', '英雄数据'), shortName: t('nav.heroesShort', '英雄'), path: '/heroes', icon: BarChart2 },
    { name: t('nav.synergy', '开黑红黑榜'), shortName: t('nav.synergyShort', '红黑榜'), path: '/synergy', icon: Flame },
    { name: t('nav.proPlayers', '职业选手比赛'), shortName: t('nav.proPlayersShort', '职业赛'), path: '/pro-players', icon: Swords },
    { name: t('nav.items', '装备商店'), shortName: t('nav.itemsShort', '装备'), path: '/items', icon: ShoppingBag },
  ];

  const isNavItemActive = (path: string) => {
    if (path === '/') {
      return (
        location.pathname === '/' ||
        (!location.pathname.startsWith('/heroes') &&
          !location.pathname.startsWith('/synergy') &&
          !location.pathname.startsWith('/pro-players') &&
          !location.pathname.startsWith('/series') &&
          !location.pathname.startsWith('/match') &&
          !location.pathname.startsWith('/ward-analysis') &&
          !location.pathname.startsWith('/rank-distribution') &&
          !location.pathname.startsWith('/ranks') &&
          !location.pathname.startsWith('/player/') &&
          !location.pathname.startsWith('/item') &&
          !location.pathname.startsWith('/items'))
      );
    }
    if (path === '/items') {
      return location.pathname.startsWith('/items') || location.pathname.startsWith('/item/');
    }
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 z-50 shadow-xs transition-colors">
      {/* Row 1: Brand + Desktop Center Nav + Utility Controls */}
      <div className="h-12 sm:h-16 flex items-center justify-between px-3 sm:px-6 gap-2">
        <Link to="/" className="flex items-center gap-2 shrink-0 group">
          <div className="w-8 h-8 bg-slate-900 dark:bg-slate-800 border border-transparent dark:border-slate-700 group-hover:bg-slate-800 rounded-lg flex items-center justify-center font-bold text-white italic text-sm shadow-xs transition-colors">
            D2
          </div>
          <span className="inline-block sm:hidden md:inline-block font-bold text-sm sm:text-base tracking-tight text-slate-800 dark:text-slate-100">
            SQUAD<span className="text-slate-400 dark:text-slate-500 font-light underline decoration-slate-200 dark:decoration-slate-700 underline-offset-4 ml-1 uppercase text-[10px] sm:text-xs">Analytics</span>
          </span>
        </Link>

        {/* Desktop Nav Links (hidden on < sm) */}
        <div className="hidden sm:flex items-center gap-1.5 md:gap-3 lg:gap-4 overflow-x-auto scrollbar-none py-1 min-w-0 justify-center px-1">
          {navItems.map((item) => {
            const isActive = isNavItemActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-1.5 text-xs md:text-sm font-semibold transition-all px-2.5 md:px-3 py-1.5 rounded-lg shrink-0",
                  isActive 
                    ? "text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 shadow-2xs font-bold" 
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                )}
              >
                <item.icon size={16} className={cn("shrink-0", isActive ? "text-slate-900 dark:text-indigo-400" : "text-slate-400 dark:text-slate-500")} />
                <span className="whitespace-nowrap hidden lg:inline">{item.name}</span>
                <span className="whitespace-nowrap lg:hidden inline">{item.shortName || item.name}</span>
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <SyncDataButton />
          <ThemeLanguageControls />
        </div>
      </div>

      {/* Row 2: Mobile Compact 6-Tab Bar (< sm, tailored for iPhone 15 Pro 393px) */}
      <div className="sm:hidden grid grid-cols-6 gap-0.5 px-1.5 py-1 border-t border-slate-100 dark:border-slate-800/90 bg-slate-50/70 dark:bg-slate-950/60">
        {navItems.map((item) => {
          const isActive = isNavItemActive(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex flex-col items-center justify-center gap-0.5 py-1 px-0.5 rounded-lg transition-all min-w-0",
                isActive
                  ? "text-slate-900 dark:text-white bg-white dark:bg-slate-800 shadow-2xs font-bold"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              )}
            >
              <item.icon
                size={14}
                className={cn(
                  "shrink-0",
                  isActive ? "text-slate-900 dark:text-indigo-400" : "text-slate-400 dark:text-slate-500"
                )}
              />
              <span className="text-[10px] leading-tight truncate max-w-full">
                {item.shortName || item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <AppSettingsProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-slate-900/10 dark:selection:bg-slate-100/10 w-full max-w-full overflow-x-clip transition-colors">
          <Navbar />
          <main className="pt-[94px] sm:pt-16 flex-grow w-full max-w-full overflow-x-clip">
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
