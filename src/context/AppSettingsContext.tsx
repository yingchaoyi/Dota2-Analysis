import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'zh' | 'en';
export type Theme = 'light' | 'dark';

interface AppSettingsContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  t: (key: string, defaultText?: string) => string;
}

const DICTIONARY: Record<string, Record<Language, string>> = {
  // Navigation
  'nav.dashboard': { zh: '仪表盘', en: 'Dashboard' },
  'nav.rankDistribution': { zh: '全服段位分布', en: 'Rank Distribution' },
  'nav.rankDistributionShort': { zh: '段位', en: 'Ranks' },
  'nav.heroes': { zh: '英雄数据', en: 'Heroes' },
  'nav.heroesShort': { zh: '英雄', en: 'Heroes' },
  'nav.synergy': { zh: '开黑红黑榜', en: 'Synergy' },
  'nav.synergyShort': { zh: '红黑榜', en: 'Synergy' },
  'nav.proPlayers': { zh: '职业选手比赛', en: 'Pro Matches' },
  'nav.proPlayersShort': { zh: '职业赛', en: 'Pros' },

  // Sync Button
  'sync.title': { zh: '同步数据', en: 'Sync Data' },
  'sync.shortTitle': { zh: '同步', en: 'Sync' },
  'sync.syncing': { zh: '正在入库...', en: 'Syncing...' },
  'sync.syncingShort': { zh: '同步中', en: 'Syncing' },

  // Theme & Language
  'theme.toDark': { zh: '切换到深色模式', en: 'Switch to Dark Mode' },
  'theme.toLight': { zh: '切换到浅色模式', en: 'Switch to Light Mode' },
  'lang.switch': { zh: '中 / EN', en: 'EN / 中' },
  'lang.current': { zh: '中文', en: 'English' },

  // Match / Hero common
  'match.details': { zh: '比赛详情', en: 'Match Details' },
  'match.radiant': { zh: '天辉', en: 'Radiant' },
  'match.dire': { zh: '夜魇', en: 'Dire' },
  'match.victory': { zh: '获胜', en: 'Victory' },
  'match.duration': { zh: '比赛时长', en: 'Duration' },
  'match.kills': { zh: '击杀', en: 'Kills' },
  'match.deaths': { zh: '阵亡', en: 'Deaths' },
  'match.assists': { zh: '助攻', en: 'Assists' },
  'match.damage': { zh: '伤害', en: 'Damage' },
  'match.towerDamage': { zh: '塔伤', en: 'Tower Dmg' },
  'match.healing': { zh: '治疗', en: 'Healing' },
  'match.items': { zh: '装备', en: 'Items' },
  'match.spiritBear': { zh: '小熊', en: 'Bear' },
  'match.back': { zh: '返回上一页', en: 'Go Back' },
  'match.overview': { zh: '单场比赛深度复盘', en: 'Match Deep Review' },

  // Leaderboard
  'synergy.leaderboard': { zh: '战友开黑红黑榜', en: 'Teammate Synergy Leaderboard' },
  'synergy.all': { zh: '全部榜单', en: 'All' },
  'synergy.red': { zh: '红榜 (≥50%)', en: 'Top Duo (≥50%)' },
  'synergy.black': { zh: '黑榜 (<50%)', en: 'Rough Duo (<50%)' },
  'synergy.refresh': { zh: '刷新数据', en: 'Refresh Data' },
  'synergy.refreshing': { zh: '同步中', en: 'Refreshing' },
  'synergy.sort': { zh: '排序:', en: 'Sort:' },
  'synergy.winRate': { zh: '开黑胜率 (高到低)', en: 'Win Rate (High to Low)' },
  'synergy.totalGames': { zh: '组排总场次 (多到少)', en: 'Total Matches (High to Low)' },
  'synergy.totalWins': { zh: '总胜场数 (多到少)', en: 'Total Wins (High to Low)' },
  'synergy.recent': { zh: '最近开黑时间 (最新)', en: 'Recent Match (Newest)' },
  'synergy.gamesUnit': { zh: '场', en: 'matches' },
  'synergy.duoSearch': { zh: '任意双人开黑深度查询器', en: 'Duo Synergy Explorer' },

  // Footer
  'footer.warning': { zh: '抵制不良游戏 拒绝盗版游戏 注意自我保护 谨防受骗上当 适度游戏益脑 沉迷游戏伤身 合理安排时间 享受健康生活', en: 'Healthy Gaming Advisory: Reject piracy, protect privacy, game moderately, maintain life-work balance.' },
};

const AppSettingsContext = createContext<AppSettingsContextType>({
  language: 'zh',
  setLanguage: () => {},
  toggleLanguage: () => {},
  theme: 'light',
  setTheme: () => {},
  toggleTheme: () => {},
  t: (k: string, d?: string) => d || k,
});

export function AppSettingsProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('dota_app_lang');
    return (saved === 'en' || saved === 'zh') ? saved : 'zh';
  });

  const [theme, setThemeState] = useState<Theme>(() => {
    const saved = localStorage.getItem('dota_app_theme');
    if (saved === 'dark' || saved === 'light') return saved;
    // Check system preference
    if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('dota_app_lang', lang);
  };

  const toggleLanguage = () => {
    setLanguage(language === 'zh' ? 'en' : 'zh');
  };

  const setTheme = (t: Theme) => {
    setThemeState(t);
    localStorage.setItem('dota_app_theme', t);
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  // Sync dark class on documentElement and body
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      root.classList.remove('dark');
      document.body.classList.remove('dark');
    }
  }, [theme]);

  // Translate helper
  const t = (key: string, defaultText?: string): string => {
    const item = DICTIONARY[key];
    if (item && item[language]) {
      return item[language];
    }
    return defaultText || key;
  };

  return (
    <AppSettingsContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        theme,
        setTheme,
        toggleTheme,
        t,
      }}
    >
      {children}
    </AppSettingsContext.Provider>
  );
}

export function useAppSettings() {
  return useContext(AppSettingsContext);
}
