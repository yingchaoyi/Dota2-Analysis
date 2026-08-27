/**
 * @file Footer.tsx
 * @description 应用全局底部版权与合规信息组件
 */

import React from 'react';

/**
 * 全局底部页脚组件
 */
export default function Footer() {
  return (
    <footer className="w-full bg-slate-100/30 py-8 px-4 border-t border-slate-200 mt-12 shrink-0">
      <div className="flex flex-col items-center justify-center gap-2 text-center">
        {/* Game Health Warning */}
        <p className="text-[10px] text-slate-400 font-medium tracking-tight whitespace-nowrap overflow-hidden">
          抵制不良游戏 拒绝盗版游戏 注意自我保护 谨防受骗上当 适度游戏益脑 沉迷游戏伤身 合理安排时间 享受健康生活
        </p>
       
        {/* ICP and Security Filings */
        /* <div className="flex flex-wrap justify-center items-center gap-x-2 sm:gap-x-4 gap-y-1.5 text-[10px] text-slate-400 leading-relaxed">
          <span className="whitespace-nowrap">粤ICP备18069368号</span>
          <span className="text-slate-300 hidden sm:inline">|</span>
          <span className="whitespace-nowrap">粤B2-20190166</span>
          <span className="text-slate-300 hidden sm:inline">|</span>
          <span className="whitespace-nowrap">国新出审 〔2023〕 1802号</span>
          <span className="text-slate-300 hidden sm:inline">|</span>
          <div className="flex items-center gap-1 whitespace-nowrap">
            <img 
              src="https://img.alicdn.com/tfs/TB1..T_p79WBuNjSspeXXazEXXa-225-225.png" 
              alt="" 
              className="w-3.5 h-3.5 opacity-40 grayscale"
            />
            <span>粤公网安备 44010602012438号</span>
          </div>
        </div>
        */}
        {/* Corporate Info / ISBN */}
        <div className="flex flex-wrap justify-center items-center gap-x-3 text-[10px] text-slate-400">
          <span>ISBN XXX-X-XXX-XXXXX-X</span>
          <span className="text-slate-300 hidden sm:inline">|</span>
          <span>著作权人：Chaoyi</span>
          <span className="text-slate-300 hidden sm:inline">|</span>
          <span>出版单位：LadyBlunt Gaming</span>
          <span className="text-slate-300 hidden sm:inline">|</span>
          <span>开发者：Chaoyi</span>
        </div>

        {/* Copyright */}
        <p className="text-[10px] text-slate-500 font-bold mt-2 uppercase tracking-[0.2em]">
          Copyright © 2026 Chaoyi. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
