/**
 * @file Footer.tsx
 * @description 应用全局底部版权与合规信息组件
 */

import React from 'react';
import { useAppSettings } from '../context/AppSettingsContext';

/**
 * 全局底部页脚组件
 */
export default function Footer() {
  const { language } = useAppSettings();
  const isEn = language === 'en';

  return (
    <footer className="w-full max-w-full bg-slate-100/30 dark:bg-slate-950/60 py-8 px-4 border-t border-slate-200 dark:border-slate-800/80 mt-12 shrink-0 overflow-hidden box-border transition-colors">
      <div className="max-w-4xl mx-auto flex flex-col items-center justify-center gap-2.5 text-center">
        {/* Game Health Warning - 移动端自适应折行防溢出 */}
        {isEn ? (
          <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium tracking-normal leading-relaxed text-center max-w-xl mx-auto">
            Healthy Gaming Advisory: Reject piracy, protect privacy, game moderately, maintain life-work balance.
          </p>
        ) : (
          <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium tracking-normal leading-relaxed text-center max-w-xl mx-auto">
            <span className="inline-block whitespace-nowrap">抵制不良游戏 拒绝盗版游戏</span>
            <span className="hidden sm:inline"> </span>
            <span className="inline-block whitespace-nowrap">注意自我保护 谨防受骗上当</span>
            <span className="hidden sm:inline"> </span>
            <span className="inline-block whitespace-nowrap">适度游戏益脑 沉迷游戏伤身</span>
            <span className="hidden sm:inline"> </span>
            <span className="inline-block whitespace-nowrap">合理安排时间 享受健康生活</span>
          </p>
        )}
       
        {/* Corporate Info / ISBN */}
        <div className="flex flex-wrap justify-center items-center gap-x-2.5 sm:gap-x-3 gap-y-1 text-[10px] text-slate-400 dark:text-slate-500 max-w-xl">
          <span className="whitespace-nowrap">ISBN XXX-X-XXX-XXXXX-X</span>
          <span className="text-slate-300 dark:text-slate-700 hidden sm:inline">|</span>
          <span className="whitespace-nowrap">{isEn ? 'Copyright Holder: Chaoyi' : '著作权人：Chaoyi'}</span>
          <span className="text-slate-300 dark:text-slate-700 hidden sm:inline">|</span>
          <span className="whitespace-nowrap">{isEn ? 'Publisher: LadyBlunt Gaming' : '出版单位：LadyBlunt Gaming'}</span>
          <span className="text-slate-300 dark:text-slate-700 hidden sm:inline">|</span>
          <span className="whitespace-nowrap">{isEn ? 'Developer: Chaoyi' : '开发者：Chaoyi'}</span>
        </div>

        {/* Copyright */}
        <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold mt-1 uppercase tracking-[0.15em] text-center">
          Copyright © 2026 Chaoyi. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
