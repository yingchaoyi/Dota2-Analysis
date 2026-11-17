import React from 'react';
import { Sun, Moon, Languages } from 'lucide-react';
import { useAppSettings } from '../context/AppSettingsContext';
import { cn } from '../lib/dota-utils';

interface SwitcherProps {
  className?: string;
}

export function ThemeLanguageControls({ className }: SwitcherProps) {
  const { language, toggleLanguage, theme, toggleTheme, t } = useAppSettings();

  return (
    <div className={cn("flex items-center gap-1 sm:gap-1.5", className)}>
      {/* Language Switcher */}
      <button
        onClick={toggleLanguage}
        title={language === 'zh' ? '切换为英文 (Switch to English)' : '切换为中文 (Switch to Chinese)'}
        className={cn(
          "inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg text-xs font-bold transition-all border cursor-pointer shadow-2xs select-none shrink-0",
          "bg-white hover:bg-slate-50 text-slate-700 border-slate-200",
          "dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 dark:border-slate-700"
        )}
      >
        <Languages size={13} className="text-indigo-500 shrink-0" />
        <span className="font-mono uppercase text-[11px] tracking-tight">
          {language === 'zh' ? 'EN' : '中'}
        </span>
      </button>

      {/* Dark / Light Theme Switcher */}
      <button
        onClick={toggleTheme}
        title={theme === 'dark' ? t('theme.toLight') : t('theme.toDark')}
        className={cn(
          "inline-flex items-center justify-center p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg text-xs font-bold transition-all border cursor-pointer shadow-2xs select-none shrink-0",
          "bg-white hover:bg-slate-50 text-slate-700 border-slate-200",
          "dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-amber-400 dark:border-slate-700"
        )}
      >
        {theme === 'dark' ? (
          <>
            <Sun size={14} className="text-amber-400 shrink-0" />
            <span className="hidden md:inline ml-1 text-[11px] font-sans text-slate-200">
              {language === 'en' ? 'Light' : '浅色'}
            </span>
          </>
        ) : (
          <>
            <Moon size={14} className="text-slate-600 dark:text-slate-400 shrink-0" />
            <span className="hidden md:inline ml-1 text-[11px] font-sans text-slate-700">
              {language === 'en' ? 'Dark' : '深色'}
            </span>
          </>
        )}
      </button>
    </div>
  );
}
