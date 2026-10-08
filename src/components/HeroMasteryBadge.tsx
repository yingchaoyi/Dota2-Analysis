import React, { useId } from 'react';
import { getHeroMasteryInfo, HeroMasteryTier } from '../lib/dota-utils';

export interface HeroMasteryBadgeProps {
  /** 该玩家此英雄的总出场次数 */
  games?: number;
  /** 该玩家此英雄的总获胜场次 */
  win?: number;
  /** 直接指定等级 (1-30)，缺省时根据 games、win 以及额外经验动态计算 */
  level?: number;
  /** 额外获取的经验值 (任务/圣物) 覆盖 */
  bonusXp?: number;
  /** 英雄 ID，用于关联玩家实测额外任务/圣物经验 */
  heroId?: number | string;
  /** 玩家 ID，用于关联玩家实测额外任务/圣物经验 */
  playerId?: number | string;
  /** 尺寸分级: xs (紧凑列表), sm (中小型), md (官方标准比例), lg (高亮大号), xl (巨幅徽章), 2xl (特大号展示) */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  /** 是否在勋章旁展示阶位中文名（如 "银牌"、"宗师"） */
  showTierName?: boolean;
  /** 是否显示前缀 "Lv."，默认 false（官方图标如用户图 2 仅显示数字） */
  showPrefix?: boolean;
  /** 可选：玩家使用该英雄的场均终局等级（如 24.5） */
  avgEndGameLevel?: number | string | null;
  /** 附加 class 类名 */
  className?: string;
}

/**
 * 1. 青铜阶位 (Bronze, Lv 1-5) 官方倒三角青铜盾徽
 */
function BronzeBadgeIcon({ id, className }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 40 44" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`br-top-${id}`} x1="6" y1="7" x2="34" y2="13" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9a3412" />
          <stop offset="25%" stopColor="#ea580c" />
          <stop offset="50%" stopColor="#fed7aa" />
          <stop offset="75%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#7c2d12" />
        </linearGradient>
        <linearGradient id={`br-left-${id}`} x1="7" y1="13" x2="20" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ea580c" />
          <stop offset="40%" stopColor="#c2410c" />
          <stop offset="100%" stopColor="#7c2d12" />
        </linearGradient>
        <linearGradient id={`br-right-${id}`} x1="33" y1="13" x2="20" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#c2410c" />
          <stop offset="50%" stopColor="#9a3412" />
          <stop offset="100%" stopColor="#431407" />
        </linearGradient>
        <linearGradient id={`br-inner-l-${id}`} x1="12" y1="14" x2="20" y2="35" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#9a3412" />
        </linearGradient>
        <linearGradient id={`br-inner-r-${id}`} x1="28" y1="14" x2="20" y2="35" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9a3412" />
          <stop offset="100%" stopColor="#431407" />
        </linearGradient>
      </defs>
      {/* 顶部横梁底座与边角 */}
      <polygon points="6,7 34,7 32,13 8,13" fill={`url(#br-top-${id})`} />
      {/* 顶部横梁高光线 */}
      <line x1="7.5" y1="8" x2="32.5" y2="8" stroke="#ffedd5" strokeWidth="0.9" opacity="0.9" />
      <line x1="8" y1="12" x2="32" y2="12" stroke="#431407" strokeWidth="0.8" opacity="0.7" />

      {/* 倒三角主体外围斜面 */}
      <polygon points="8,13 20,13 20,39 7,15" fill={`url(#br-left-${id})`} />
      <polygon points="20,13 32,13 33,15 20,39" fill={`url(#br-right-${id})`} />

      {/* 内部主刻面（呈现铜盾向内凹陷的立体质感） */}
      <polygon points="10,14 20,17 20,36 10,17" fill={`url(#br-inner-l-${id})`} />
      <polygon points="20,17 30,14 30,17 20,36" fill={`url(#br-inner-r-${id})`} />

      {/* 中央垂直棱角阴影分界线 */}
      <line x1="20" y1="13" x2="20" y2="39" stroke="#431407" strokeWidth="1.2" strokeLinecap="round" />
      {/* 内部倒V高光饰线 */}
      <line x1="10" y1="14" x2="20" y2="17" stroke="#fdba74" strokeWidth="0.9" opacity="0.85" />
      <line x1="20" y1="17" x2="30" y2="14" stroke="#c2410c" strokeWidth="0.9" opacity="0.85" />
    </svg>
  );
}

/**
 * 2. 白银阶位 (Silver, Lv 6-11) 官方冰晶三棱翼角徽（与用户图2及PDF完全一致）
 */
function SilverBadgeIcon({ id, className }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 40 44" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`sl-spire-l-${id}`} x1="20" y1="2" x2="14" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#d8effd" />
          <stop offset="100%" stopColor="#99cae5" />
        </linearGradient>
        <linearGradient id={`sl-spire-r-${id}`} x1="20" y1="2" x2="26" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#cbe7f8" />
          <stop offset="45%" stopColor="#82bad9" />
          <stop offset="100%" stopColor="#4e88a8" />
        </linearGradient>
        <linearGradient id={`sl-w-lu-${id}`} x1="6" y1="18" x2="16" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e8f6fd" />
          <stop offset="100%" stopColor="#9ecde5" />
        </linearGradient>
        <linearGradient id={`sl-w-ll-${id}`} x1="4" y1="22" x2="12" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6196b1" />
          <stop offset="100%" stopColor="#3b667d" />
        </linearGradient>
        <linearGradient id={`sl-w-ru-${id}`} x1="34" y1="18" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#cae7f8" />
          <stop offset="100%" stopColor="#7eb6d4" />
        </linearGradient>
        <linearGradient id={`sl-w-rl-${id}`} x1="36" y1="22" x2="28" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#50819c" />
          <stop offset="100%" stopColor="#2f5266" />
        </linearGradient>
        <linearGradient id={`sl-b-m-${id}`} x1="20" y1="32" x2="20" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5b8fa9" />
          <stop offset="100%" stopColor="#33586d" />
        </linearGradient>
        <linearGradient id={`sl-b-l-${id}`} x1="12" y1="27" x2="16" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5e90aa" />
          <stop offset="100%" stopColor="#396177" />
        </linearGradient>
        <linearGradient id={`sl-b-r-${id}`} x1="28" y1="27" x2="24" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4a7993" />
          <stop offset="100%" stopColor="#2a485a" />
        </linearGradient>
      </defs>
      {/* 底座尖晶刃 */}
      <polygon points="12,27 15,38 19,34 16,27" fill={`url(#sl-b-l-${id})`} />
      <polygon points="28,27 25,38 21,34 24,27" fill={`url(#sl-b-r-${id})`} />
      <polygon points="17,33 20,43 23,33 20,31" fill={`url(#sl-b-m-${id})`} />

      {/* 左翼面 */}
      <polygon points="4,22 10,27 15,26 12,20" fill={`url(#sl-w-ll-${id})`} />
      <polygon points="12,13 6,18 4,22 13,22 15,16" fill={`url(#sl-w-lu-${id})`} />

      {/* 右翼面 */}
      <polygon points="36,22 30,27 25,26 28,20" fill={`url(#sl-w-rl-${id})`} />
      <polygon points="28,13 34,18 36,22 27,22 25,16" fill={`url(#sl-w-ru-${id})`} />

      {/* 中央主晶柱 */}
      <polygon points="20,2 12,13 15,28 20,35" fill={`url(#sl-spire-l-${id})`} />
      <polygon points="20,2 28,13 25,28 20,35" fill={`url(#sl-spire-r-${id})`} />

      {/* 中线高光棱角线 */}
      <line x1="20" y1="2" x2="20" y2="35" stroke="rgba(255, 255, 255, 0.9)" strokeWidth="0.9" strokeLinecap="round" />
      <circle cx="20" cy="3" r="1.2" fill="#ffffff" />
    </svg>
  );
}

/**
 * 3. 黄金阶位 (Gold, Lv 12-17) 官方三峰甲壳金冠徽
 */
function GoldBadgeIcon({ id, className }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 40 44" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`gd-top-mid-${id}`} x1="20" y1="5" x2="20" y2="15" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#eab308" />
          <stop offset="100%" stopColor="#a16207" />
        </linearGradient>
        <linearGradient id={`gd-top-l-${id}`} x1="9" y1="7" x2="16" y2="16" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="60%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#a16207" />
        </linearGradient>
        <linearGradient id={`gd-top-r-${id}`} x1="31" y1="7" x2="24" y2="16" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#facc15" />
          <stop offset="60%" stopColor="#ca8a04" />
          <stop offset="100%" stopColor="#713f12" />
        </linearGradient>
        <linearGradient id={`gd-body-l-${id}`} x1="12" y1="14" x2="20" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="50%" stopColor="#eab308" />
          <stop offset="100%" stopColor="#854d0e" />
        </linearGradient>
        <linearGradient id={`gd-body-r-${id}`} x1="28" y1="14" x2="20" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#eab308" />
          <stop offset="50%" stopColor="#ca8a04" />
          <stop offset="100%" stopColor="#542805" />
        </linearGradient>
        <linearGradient id={`gd-wing-l-${id}`} x1="4" y1="18" x2="14" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#a16207" />
        </linearGradient>
        <linearGradient id={`gd-wing-r-${id}`} x1="36" y1="18" x2="26" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ca8a04" />
          <stop offset="100%" stopColor="#542805" />
        </linearGradient>
      </defs>
      {/* 顶部中央圆峰 */}
      <polygon points="15,11 20,5 25,11 20,14" fill={`url(#gd-top-mid-${id})`} />
      {/* 顶部左侧拱峰 */}
      <polygon points="7,14 11,8 16,11 14,16" fill={`url(#gd-top-l-${id})`} />
      {/* 顶部右侧拱峰 */}
      <polygon points="33,14 29,8 24,11 26,16" fill={`url(#gd-top-r-${id})`} />

      {/* 两侧下延侧翼切面 */}
      <polygon points="4,18 10,16 13,26 6,28" fill={`url(#gd-wing-l-${id})`} />
      <polygon points="6,28 13,26 15,35 9,35" fill={`url(#gd-wing-l-${id})`} />
      <polygon points="36,18 30,16 27,26 34,28" fill={`url(#gd-wing-r-${id})`} />
      <polygon points="34,28 27,26 25,35 31,35" fill={`url(#gd-wing-r-${id})`} />

      {/* 主躯干左正面金板 */}
      <polygon points="14,14 20,11 20,38 13,32 10,21" fill={`url(#gd-body-l-${id})`} />
      {/* 主躯干右正面金板 */}
      <polygon points="26,14 20,11 20,38 27,32 30,21" fill={`url(#gd-body-r-${id})`} />

      {/* 底部收口尖角 */}
      <polygon points="16,36 20,41 24,36 20,34" fill="#854d0e" />

      {/* 中轴分界线与高光 */}
      <line x1="20" y1="11" x2="20" y2="38" stroke="#422006" strokeWidth="1.1" strokeLinecap="round" />
      <line x1="14" y1="14" x2="20" y2="11" stroke="#fef9c3" strokeWidth="0.8" opacity="0.9" />
    </svg>
  );
}

/**
 * 4. 白金阶位 (Platinum, Lv 18-24) 官方八角晶芒蓝钻星徽
 */
function PlatinumBadgeIcon({ id, className }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 40 44" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`pt-core-v-${id}`} x1="20" y1="3" x2="20" y2="41" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="25%" stopColor="#38bdf8" />
          <stop offset="50%" stopColor="#0284c7" />
          <stop offset="75%" stopColor="#0369a1" />
          <stop offset="100%" stopColor="#082f49" />
        </linearGradient>
        <linearGradient id={`pt-core-h-${id}`} x1="3" y1="22" x2="37" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="50%" stopColor="#f0f9ff" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
        <linearGradient id={`pt-petal-tl-${id}`} x1="6" y1="8" x2="20" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
        <linearGradient id={`pt-petal-br-${id}`} x1="34" y1="36" x2="20" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#082f49" />
        </linearGradient>
      </defs>
      {/* 4条对角外延尖晶花瓣 */}
      <polygon points="7,9 15,14 13,19 8,16" fill={`url(#pt-petal-tl-${id})`} />
      <polygon points="33,9 25,14 27,19 32,16" fill={`url(#pt-petal-tl-${id})`} />
      <polygon points="7,35 15,30 13,25 8,28" fill={`url(#pt-petal-br-${id})`} />
      <polygon points="33,35 25,30 27,25 32,28" fill={`url(#pt-petal-br-${id})`} />

      {/* 4方向十字大晶芒 */}
      {/* 顶部主尖 */}
      <polygon points="20,3 15,14 20,17 25,14" fill={`url(#pt-core-v-${id})`} />
      {/* 底部主尖 */}
      <polygon points="20,41 15,30 20,27 25,30" fill={`url(#pt-core-v-${id})`} />
      {/* 左侧主尖 */}
      <polygon points="3,22 14,17 17,22 14,27" fill={`url(#pt-core-h-${id})`} />
      {/* 右侧主尖 */}
      <polygon points="37,22 26,17 23,22 26,27" fill={`url(#pt-core-h-${id})`} />

      {/* 中心镶嵌的八角多切面璀璨星石 */}
      <polygon points="20,11 23,17 29,15 25,20 31,22 25,24 29,29 23,27 20,33 17,27 11,29 15,24 9,22 15,20 11,15 17,17" fill="#0284c7" stroke="#38bdf8" strokeWidth="0.8" />
      
      {/* 核心菱形晶钻与光芒反射 */}
      <polygon points="20,15 25,22 20,29 15,22" fill="#e0f2fe" />
      <polygon points="20,17 23,22 20,27 17,22" fill="#ffffff" />
      <circle cx="20" cy="22" r="1.5" fill="#ffffff" />
    </svg>
  );
}

/**
 * 5. 宗师阶位 (Master, Lv 25-29) 官方紫金轮花八角炎星徽
 */
function MasterBadgeIcon({ id, className }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 40 44" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`ms-outer-${id}`} x1="7" y1="9" x2="33" y2="35" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#c084fc" />
          <stop offset="30%" stopColor="#9333ea" />
          <stop offset="70%" stopColor="#6b21a8" />
          <stop offset="100%" stopColor="#3b0764" />
        </linearGradient>
        <radialGradient id={`ms-star-${id}`} cx="20" cy="22" r="9" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="25%" stopColor="#fef08a" />
          <stop offset="60%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#dc2626" />
        </radialGradient>
      </defs>
      {/* 外部8瓣紫玉轮花花瓣边缘 */}
      {/* 上下左右4瓣 */}
      <path d="M14,8 Q20,4 26,8 L24,14 L16,14 Z" fill={`url(#ms-outer-${id})`} />
      <path d="M14,36 Q20,40 26,36 L24,30 L16,30 Z" fill={`url(#ms-outer-${id})`} />
      <path d="M6,16 Q2,22 6,28 L12,26 L12,18 Z" fill={`url(#ms-outer-${id})`} />
      <path d="M34,16 Q38,22 34,28 L28,26 L28,18 Z" fill={`url(#ms-outer-${id})`} />

      {/* 4角斜向花瓣 */}
      <path d="M7,11 Q11,7 16,10 L15,16 L10,15 Z" fill={`url(#ms-outer-${id})`} />
      <path d="M33,11 Q29,7 24,10 L25,16 L30,15 Z" fill={`url(#ms-outer-${id})`} />
      <path d="M7,33 Q11,37 16,34 L15,28 L10,29 Z" fill={`url(#ms-outer-${id})`} />
      <path d="M33,33 Q29,37 24,34 L25,28 L30,29 Z" fill={`url(#ms-outer-${id})`} />

      {/* 内部圆形深紫底座与金圈轮廓 */}
      <circle cx="20" cy="22" r="12.5" fill="#3b0764" stroke="#eab308" strokeWidth="1.4" />
      <circle cx="20" cy="22" r="10.5" fill="#20053b" />

      {/* 核心8角烈焰金钻星 */}
      <polygon
        points="20,13 22,19 28,17 24,22 28,27 22,25 20,31 18,25 12,27 16,22 12,17 18,19"
        fill={`url(#ms-star-${id})`}
      />
      {/* 中心白热火核亮点 */}
      <circle cx="20" cy="22" r="2.2" fill="#ffffff" />
    </svg>
  );
}

/**
 * 6. 泰斗阶位 (Grandmaster, Lv 30) 官方神圣金翼赤炎眼徽
 */
function GrandmasterBadgeIcon({ id, className }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 40 44" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`gm-wing-l-${id}`} x1="4" y1="6" x2="18" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="35%" stopColor="#facc15" />
          <stop offset="70%" stopColor="#eab308" />
          <stop offset="100%" stopColor="#854d0e" />
        </linearGradient>
        <linearGradient id={`gm-wing-r-${id}`} x1="36" y1="6" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="35%" stopColor="#facc15" />
          <stop offset="70%" stopColor="#ca8a04" />
          <stop offset="100%" stopColor="#713f12" />
        </linearGradient>
        <radialGradient id={`gm-orb-${id}`} cx="18" cy="18" r="7" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="25%" stopColor="#fda4af" />
          <stop offset="55%" stopColor="#f43f5e" />
          <stop offset="80%" stopColor="#be123c" />
          <stop offset="100%" stopColor="#4c0519" />
        </radialGradient>
        <linearGradient id={`gm-cradle-${id}`} x1="20" y1="26" x2="20" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="60%" stopColor="#ca8a04" />
          <stop offset="100%" stopColor="#713f12" />
        </linearGradient>
      </defs>

      {/* 顶部中央金冠尖 */}
      <polygon points="20,4 18,10 22,10" fill="#fef08a" />

      {/* 左侧展开金羽飞翼 */}
      <path d="M18,10 L8,5 L4,11 L11,16 L8,21 L16,19 Z" fill={`url(#gm-wing-l-${id})`} />
      {/* 右侧展开金羽飞翼 */}
      <path d="M22,10 L32,5 L36,11 L29,16 L32,21 L24,19 Z" fill={`url(#gm-wing-r-${id})`} />

      {/* 下方金雕托架与矛首坠角 */}
      <path d="M12,24 Q11,32 16,36 L20,42 L24,36 Q29,32 28,24 Q24,28 20,29 Q16,28 12,24 Z" fill={`url(#gm-cradle-${id})`} />

      {/* 托架下缘装饰宝石 */}
      <circle cx="20" cy="36" r="1.5" fill="#f43f5e" />

      {/* 中央神圣赤红烈焰眼珠/红宝石宝球 */}
      {/* 黄金边框基座环 */}
      <circle cx="20" cy="20" r="8" fill="#713f12" stroke="#facc15" strokeWidth="1.6" />
      {/* 赤红球体 */}
      <circle cx="20" cy="20" r="7" fill={`url(#gm-orb-${id})`} />

      {/* 瞳孔中心环与高光反光 */}
      <circle cx="20" cy="20" r="3.2" fill="#881337" opacity="0.6" />
      <circle cx="18" cy="18" r="1.8" fill="#ffffff" opacity="0.9" />
    </svg>
  );
}

/**
 * 官方阶位对应独立 SVG 调度器
 */
function OfficialDotaPlusBadgeIcon({ tier, className = 'w-4 h-4' }: { tier: HeroMasteryTier; className?: string }) {
  const uniqueId = useId().replace(/:/g, '');

  switch (tier) {
    case 'bronze':
      return <BronzeBadgeIcon id={uniqueId} className={className} />;
    case 'silver':
      return <SilverBadgeIcon id={uniqueId} className={className} />;
    case 'gold':
      return <GoldBadgeIcon id={uniqueId} className={className} />;
    case 'platinum':
      return <PlatinumBadgeIcon id={uniqueId} className={className} />;
    case 'master':
      return <MasterBadgeIcon id={uniqueId} className={className} />;
    case 'grandmaster':
      return <GrandmasterBadgeIcon id={uniqueId} className={className} />;
    default:
      return <SilverBadgeIcon id={uniqueId} className={className} />;
  }
}

/**
 * 官方 Dotawiki 图片源地址 (包含 6 阶徽章)
 */
export const DOTA_WIKI_BADGE_URLS: Record<HeroMasteryTier, string> = {
  bronze: 'https://static.wikia.nocookie.net/dota2_gamepedia/images/f/f3/Plus_Hero_Badge_1.png/revision/latest?cb=20180313043045',
  silver: 'https://static.wikia.nocookie.net/dota2_gamepedia/images/8/88/Plus_Hero_Badge_2.png/revision/latest?cb=20180313043047',
  gold: 'https://static.wikia.nocookie.net/dota2_gamepedia/images/b/b1/Plus_Hero_Badge_3.png/revision/latest?cb=20180313043050',
  platinum: 'https://static.wikia.nocookie.net/dota2_gamepedia/images/d/d4/Plus_Hero_Badge_4.png/revision/latest?cb=20180313043053',
  master: 'https://static.wikia.nocookie.net/dota2_gamepedia/images/5/59/Plus_Hero_Badge_5.png/revision/latest?cb=20180313043056',
  grandmaster: 'https://static.wikia.nocookie.net/dota2_gamepedia/images/5/5b/Plus_Hero_Badge_6.png/revision/latest?cb=20201202044016',
};

/**
 * 本地静态高保真镜像（解决第三方防盗链与 CORS 403 问题，极速 0 延迟加载）
 */
export const LOCAL_BADGE_URLS: Record<HeroMasteryTier, string> = {
  bronze: '/images/hero_badges/bronze.png',
  silver: '/images/hero_badges/silver.png',
  gold: '/images/hero_badges/gold.png',
  platinum: '/images/hero_badges/platinum.png',
  master: '/images/hero_badges/master.png',
  grandmaster: '/images/hero_badges/grandmaster.png',
};

/**
 * 白底风格勋章配色方案（白底背景 + 阶位细致边框与清晰高对比度文本）
 */
const TIER_WHITE_STYLES: Record<HeroMasteryTier, { bg: string; border: string; text: string; labelText: string; ring: string }> = {
  bronze: {
    bg: 'bg-white',
    border: 'border-amber-300/80 hover:border-amber-400',
    text: 'text-amber-900',
    labelText: 'text-amber-700',
    ring: 'hover:ring-1 hover:ring-amber-200/60',
  },
  silver: {
    bg: 'bg-white',
    border: 'border-slate-200 hover:border-slate-300',
    text: 'text-slate-800',
    labelText: 'text-slate-500',
    ring: 'hover:ring-1 hover:ring-slate-200',
  },
  gold: {
    bg: 'bg-white',
    border: 'border-amber-300 hover:border-amber-400',
    text: 'text-amber-700',
    labelText: 'text-amber-600',
    ring: 'hover:ring-1 hover:ring-amber-200/60',
  },
  platinum: {
    bg: 'bg-white',
    border: 'border-sky-300/80 hover:border-sky-400',
    text: 'text-sky-800',
    labelText: 'text-sky-600',
    ring: 'hover:ring-1 hover:ring-sky-200/60',
  },
  master: {
    bg: 'bg-white',
    border: 'border-purple-300/80 hover:border-purple-400',
    text: 'text-purple-900',
    labelText: 'text-purple-600',
    ring: 'hover:ring-1 hover:ring-purple-200/60',
  },
  grandmaster: {
    bg: 'bg-white',
    border: 'border-rose-300/80 hover:border-rose-400',
    text: 'text-rose-800',
    labelText: 'text-rose-600',
    ring: 'hover:ring-1 hover:ring-rose-200/60',
  },
};

export default function HeroMasteryBadge({
  games = 0,
  win = 0,
  level: explicitLevel,
  bonusXp,
  heroId,
  playerId,
  size = 'md',
  showTierName = false,
  showPrefix = false,
  avgEndGameLevel,
  className = '',
}: HeroMasteryBadgeProps) {
  const info = getHeroMasteryInfo(games, win, bonusXp, heroId, playerId, explicitLevel);
  const pillStyle = TIER_WHITE_STYLES[info.tier] || TIER_WHITE_STYLES.silver;
  const [imgError, setImgError] = React.useState(false);

  const winRate = games > 0 ? ((win / games) * 100).toFixed(1) : '0.0';

  const xpProgressDesc = info.level >= 30
    ? `满级泰斗 (总经验 ${info.xp.toLocaleString()} XP)`
    : `本级经验 +${info.currentLevelXp.toLocaleString()} / ${info.levelXpNeeded.toLocaleString()} XP (总经验 ${info.xp.toLocaleString()} XP, 距下一级还需 ${(info.levelXpNeeded - info.currentLevelXp).toLocaleString()} XP)`;

  const tooltip = `刀塔 Plus 英雄修行：Lv.${info.level} (${info.tierName}) · ${xpProgressDesc} · 战绩：${win}胜 / ${games}场 (胜率 ${winRate}%)${
    avgEndGameLevel ? ` · 场均终局等级：Lv.${avgEndGameLevel}` : ''
  }`;

  // 严格按官方英雄牌子尺寸与排版比例（白底精致圆角胶囊）
  const sizeStyles = {
    xs: {
      container: 'h-[20px] px-1.5 py-0.5 rounded-[5px] gap-1',
      iconClass: 'w-[14px] h-[15px]',
      textClass: 'text-[11px]',
      tierTextClass: 'text-[9px]',
    },
    sm: {
      container: 'h-[23px] px-2 py-0.5 rounded-[6px] gap-1.5',
      iconClass: 'w-[16px] h-[17px]',
      textClass: 'text-xs',
      tierTextClass: 'text-[10px]',
    },
    md: {
      container: 'h-[26px] px-2.5 py-0.5 rounded-[6px] gap-1.5',
      iconClass: 'w-[18px] h-[20px]',
      textClass: 'text-[13px]',
      tierTextClass: 'text-[10px]',
    },
    lg: {
      container: 'h-[32px] px-3 py-1 rounded-[7px] gap-2',
      iconClass: 'w-[22px] h-[24px]',
      textClass: 'text-sm font-bold',
      tierTextClass: 'text-xs',
    },
    xl: {
      container: 'h-[44px] px-3.5 py-1 rounded-[10px] gap-2.5 shadow-xs border-2',
      iconClass: 'w-[30px] h-[32px]',
      textClass: 'text-lg font-black',
      tierTextClass: 'text-xs font-bold',
    },
    '2xl': {
      container: 'h-[52px] px-4 py-1.5 rounded-xl gap-3 shadow-sm border-2',
      iconClass: 'w-[36px] h-[38px]',
      textClass: 'text-2xl font-black',
      tierTextClass: 'text-sm font-bold',
    },
  }[size];

  // 优先加载本地镜像（源于 dotawiki），如果失败自动退回到官方精准 SVG
  const primarySrc = LOCAL_BADGE_URLS[info.tier];

  return (
    <span
      title={tooltip}
      className={`inline-flex items-center select-none border shadow-xs transition-all hover:scale-105 shrink-0 ${pillStyle.bg} ${pillStyle.border} ${pillStyle.ring} ${sizeStyles.container} ${className}`}
    >
      {!imgError ? (
        <img
          src={primarySrc}
          alt={info.tierName}
          className={`${sizeStyles.iconClass} object-contain shrink-0 drop-shadow-xs`}
          referrerPolicy="no-referrer"
          loading="lazy"
          draggable={false}
          onError={() => setImgError(true)}
        />
      ) : (
        <OfficialDotaPlusBadgeIcon tier={info.tier} className={sizeStyles.iconClass} />
      )}
      <span className={`font-bold font-sans tracking-tight leading-none ${pillStyle.text} ${sizeStyles.textClass}`}>
        {showPrefix ? `Lv.${info.level}` : info.level}
      </span>
      {showTierName && (
        <span className={`font-semibold pl-0.5 ${pillStyle.labelText} ${sizeStyles.tierTextClass}`}>
          {info.tierName}
        </span>
      )}
    </span>
  );
}
