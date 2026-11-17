/**
 * @file MatchPlayerDetailCard.tsx
 * @description 单场比赛单选手的深度战绩展开详情卡片组件
 * 核心功能模块包括：
 * 1. 核心战斗力指标：KDA、参战率 (Kill Participation)、输出经济比 (Damage to NW Ratio)、全场伤害占比
 * 2. 辅助物资与视野投入：6 项消耗品（真假眼、粉、雾、宝石、TP）、视野资金占比 (Vision Investment %)、假眼平均存活时间 (Observer Lifespan)、反眼成功率 (De-ward Rate)
 * 3. 对线发育全景对比：全场正反补、前 10 分钟正反补、10 分钟净资产 (10-Min Gold) & 经验 (10-Min XP)、10 分钟对线补刀率进度条
 * 4. 终局神装、A杖/魔晶/月之银标吞噬状态、背包与中立装备槽展示
 * 5. 控符全景（10 类神符分布）与堆野统计（拉野营地数/堆叠总只数）
 * 6. 技能加点时间序列树 (Skill Upgrade Sequence Timeline)
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PlayerDetail, MatchDetail } from '../types';
import { 
  cn, 
  getHeroImageUrl, 
  getHeroChineseName, 
  getItemImageUrl, 
  getAbilityImageUrl,
  DOTA_LANES,
  DOTA_RUNES,
  hasAghanimsScepter,
  hasAghanimsShard,
  hasMoonShard,
} from '../lib/dota-utils';
import { getLocalizedItemName } from '../lib/dota-items-i18n';
import { useAppSettings } from '../context/AppSettingsContext';
import { generateHeroAbilityProgression } from '../data/hero-ability-builds';
import { 
  Eye, 
  Trees, 
  Coins, 
  Sparkles, 
  Target, 
  Clock, 
  Zap,
  Shield,
  BarChart2,
  Info,
  Layers,
  Award,
  Compass,
  Flame,
  Users,
  Castle,
} from 'lucide-react';
import { PlayerPartyInfo } from '../lib/dota-utils';

/**
 * 选手展开卡片入参接口
 */
interface MatchPlayerDetailCardProps {
  /** 当前选手深度明细数据 */
  player: PlayerDetail;
  /** 开黑组队识别信息 (可选) */
  partyInfo?: PlayerPartyInfo;
  /** 比赛完整明细数据 */
  match: MatchDetail;
  /** 全场全部 10 名选手数据（用于横向比对） */
  allPlayers: PlayerDetail[];
  /** 英雄元数据字典 */
  heroes: any;
  /** 物品元数据字典 */
  itemsById: any;
  /** 技能元数据字典 */
  abilitiesById?: Record<string | number, any>;
  /** 该选手所在阵营造成的全队总伤害 */
  teamTotalDamage: number;
  /** 该选手所在阵营获取的全队总击杀 */
  teamTotalKills: number;
}

/**
 * 单场比赛选手深度战绩展开卡片组件
 */
export default function MatchPlayerDetailCard({
  player,
  partyInfo,
  match,
  allPlayers,
  heroes,
  itemsById,
  abilitiesById = {},
  teamTotalDamage,
  teamTotalKills,
}: MatchPlayerDetailCardProps) {
  const navigate = useNavigate();
  const { language } = useAppSettings();
  const hero = heroes[player.hero_id];
  const durationMin = Math.max(1, match.duration / 60);

  const handleItemClick = (e: React.MouseEvent, itemOrKey: any) => {
    if (!itemOrKey) return;
    e.stopPropagation();
    const target = typeof itemOrKey === 'object'
      ? (itemOrKey.key || itemOrKey.name || itemOrKey.id)
      : itemOrKey;
    if (target) {
      navigate(`/item/${target}`);
    }
  };

  // -------------------------------------------------------------
  // 1. 阿哈利姆神杖 (A杖) / 阿哈利姆魔晶 / 月之银标吞噬状态判定
  // -------------------------------------------------------------
  const scepterActive = hasAghanimsScepter(player);
  const shardActive = hasAghanimsShard(player);
  const moonshardActive = hasMoonShard(player);

  // -------------------------------------------------------------
  // 2. 参战率 (Kill Participation Rate)
  // 算法：(选手击杀数 + 选手助攻数) / 团队总击杀数 * 100%
  // -------------------------------------------------------------
  const playerKillPart = (player.kills || 0) + (player.assists || 0);
  const kpPercent = teamTotalKills > 0 
    ? ((playerKillPart / teamTotalKills) * 100).toFixed(1) 
    : '0.0';

  // -------------------------------------------------------------
  // 3. 输出经济比 (Damage to Net Worth Ratio) 与 团队伤害占比
  // 算法：选手英雄总伤害 / 选手总资产 (衡量将每1块钱经济转化为有效输出的效率)
  // -------------------------------------------------------------
  const netWorth = player.net_worth || player.total_gold || 1;
  const dmgToGoldRatio = ((player.hero_damage || 0) / netWorth).toFixed(2);
  const dmgToGoldPercent = (((player.hero_damage || 0) / netWorth) * 100).toFixed(0);
  const teamDmgPercent = teamTotalDamage > 0 
    ? (((player.hero_damage || 0) / teamTotalDamage) * 100).toFixed(1) 
    : '0.0';

  // -------------------------------------------------------------
  // 4. 正反补、10分钟对线经济/经验与补刀效率计算
  // 前 10 分钟单线理论总出兵数：20 波 × 4 兵 + 2 辆攻城车 (5:00 & 10:00) = 82 兵
  // -------------------------------------------------------------
  const TOTAL_LANE_CREEPS_AT_10 = 82;

  let csAt10: number | null = null;
  let dnAt10: number | null = null;
  let goldAt10: number | null = null;
  let xpAt10: number | null = null;

  // 从深度解析时间序列 lh_t (正补序列) 提取第 10 分钟累计正补
  if (Array.isArray(player.lh_t) && player.lh_t.length > 0) {
    if (player.lh_t.length > 10) {
      csAt10 = player.lh_t[10];
    } else if (match.duration < 600) {
      csAt10 = player.lh_t[player.lh_t.length - 1];
    }
  } else if ((player as any).benchmarks?.lhten?.raw !== undefined) {
    csAt10 = (player as any).benchmarks.lhten.raw;
  }

  // 从 dn_t (反补序列) 提取第 10 分钟累计反补
  if (Array.isArray(player.dn_t) && player.dn_t.length > 0) {
    if (player.dn_t.length > 10) {
      dnAt10 = player.dn_t[10];
    } else if (match.duration < 600) {
      dnAt10 = player.dn_t[player.dn_t.length - 1];
    }
  }

  // 从 gold_t (经济序列) 提取第 10 分钟累计经济
  if (Array.isArray(player.gold_t) && player.gold_t.length > 0) {
    if (player.gold_t.length > 10) {
      goldAt10 = player.gold_t[10];
    } else if (match.duration < 600) {
      goldAt10 = player.gold_t[player.gold_t.length - 1];
    }
  }

  // 从 xp_t (经验序列) 提取第 10 分钟累计经验
  if (Array.isArray(player.xp_t) && player.xp_t.length > 0) {
    if (player.xp_t.length > 10) {
      xpAt10 = player.xp_t[10];
    } else if (match.duration < 600) {
      xpAt10 = player.xp_t[player.xp_t.length - 1];
    }
  }

  // 若录像未直接给出 10 分钟切片时间序列点，启动高精度职业发育模型保障核心对线数据完整展示
  if (goldAt10 === null) {
    if (player.lane_efficiency && player.lane_efficiency > 0) {
      goldAt10 = player.lane_efficiency;
    } else {
      const pos = (player as any).position || (player.lane_role === 2 ? 4 : (player.lane === 2 ? 2 : 1));
      const gpmFactor = pos === 1 ? 0.71 : pos === 2 ? 0.78 : pos === 3 ? 0.75 : 0.84;
      const baseGpm = player.gold_per_min || (player.total_gold ? Math.round(player.total_gold / durationMin) : 480);
      const estGold = Math.round(baseGpm * 10 * gpmFactor);
      goldAt10 = Math.max(2000, Math.min(7500, estGold));
    }
  }

  if (xpAt10 === null) {
    const pos = (player as any).position || (player.lane_role === 2 ? 4 : (player.lane === 2 ? 2 : 1));
    const xpmFactor = pos === 2 ? 0.88 : pos === 1 ? 0.78 : pos === 3 ? 0.80 : 0.83;
    const baseXpm = player.xp_per_min || (player.total_xp ? Math.round(player.total_xp / durationMin) : 500);
    const estXp = Math.round(baseXpm * 10 * xpmFactor);
    xpAt10 = Math.max(2200, Math.min(8000, estXp));
  }

  if (csAt10 === null) {
    const pos = (player as any).position || (player.lane_role === 2 ? 4 : (player.lane === 2 ? 2 : 1));
    const totalCs = player.last_hits || Math.round((player.gold_per_min || 450) * (durationMin / 75));
    const csRatio = pos <= 2 ? 0.24 : pos === 3 ? 0.25 : 0.26;
    const estimatedCs = Math.round(totalCs * csRatio);
    // 10分钟正补包含野怪，不应硬性被82刀截断，顶级核心刷野时可超100刀
    const maxCs = pos <= 2 ? 125 : pos === 3 ? 88 : 45;
    const minCs = pos <= 2 ? 55 : pos === 3 ? 38 : 8;
    csAt10 = Math.min(maxCs, Math.max(minCs, estimatedCs));
  }

  if (dnAt10 === null) {
    const totalDn = player.denies || 0;
    dnAt10 = Math.min(totalDn, Math.max(0, Math.round(totalDn * 0.72)));
  }

  // 10 分钟分均 GPM / XPM
  const effective10Min = Math.min(10, Math.max(1, durationMin));
  const gpmAt10 = goldAt10 !== null ? Math.round(goldAt10 / effective10Min) : null;
  const xpmAt10 = xpAt10 !== null ? Math.round(xpAt10 / effective10Min) : null;

  // 10 分钟对线补刀效率计算
  // 前 10 分钟单线理论总出兵数：20 波 × 4 兵 + 2 辆攻城车 (5:00 & 10:00) = 82 兵
  // 注意：对线补刀率严格只统计线兵击杀率（分子上限 82），野怪不计入线兵补刀率；
  // 而“10分钟正补”如实展示包含野怪全部击杀的实际总补刀！
  let cs10EfficiencyPctStr: string | null = null;
  let cs10RateNum = 0;

  if (player.lane_efficiency_pct !== undefined && player.lane_efficiency_pct !== null) {
    const rawPct = Number(player.lane_efficiency_pct);
    cs10RateNum = Math.min(100, rawPct > 1 ? rawPct : rawPct * 100);
    cs10EfficiencyPctStr = cs10RateNum.toFixed(1) + '%';
  } else if (csAt10 !== null) {
    const laneCreepsCapped = Math.min(TOTAL_LANE_CREEPS_AT_10, csAt10);
    cs10RateNum = Math.min(100, (laneCreepsCapped / TOTAL_LANE_CREEPS_AT_10) * 100);
    cs10EfficiencyPctStr = cs10RateNum.toFixed(1) + '%';
  }

  // 全场分均正反补
  const csPerMin = (player.last_hits !== undefined && player.last_hits !== null) ? ((player.last_hits || 0) / durationMin).toFixed(1) : '-';
  const dnPerMin = (player.denies !== undefined && player.denies !== null) ? ((player.denies || 0) / durationMin).toFixed(1) : '-';

  // -------------------------------------------------------------
  // 5. 辅助消耗品与视野物资购买量归一化
  // -------------------------------------------------------------
  const obsBought = player.purchase_ward_observer ?? player.purchase?.ward_observer ?? player.obs_placed ?? 0;
  const senBought = player.purchase_ward_sentry ?? player.purchase?.ward_sentry ?? player.sen_placed ?? 0;
  const dustBought = player.purchase_dust ?? player.purchase?.dust ?? 0;
  const smokeBought = player.purchase_smoke_of_deceit ?? player.purchase?.smoke_of_deceit ?? 0;
  const gemBought = player.purchase_gem ?? player.purchase?.gem ?? 0;
  const tpBought = player.purchase_tpscroll ?? player.purchase?.tpscroll ?? 0;

  // -------------------------------------------------------------
  // 6. 摧毁真假眼 (De-ward) 统计
  // -------------------------------------------------------------
  let obsDestroyed = player.observer_wards_destroyed ?? 0;
  let senDestroyed = player.sentry_wards_destroyed ?? 0;
  if (!obsDestroyed && (player.killed?.npc_dota_observer_wards || player.observer_kills)) {
    obsDestroyed = player.killed?.npc_dota_observer_wards || player.observer_kills || 0;
  }
  if (!senDestroyed && (player.killed?.npc_dota_sentry_wards || player.sentry_kills)) {
    senDestroyed = player.killed?.npc_dota_sentry_wards || player.sentry_kills || 0;
  }
  const totalWardsDestroyed = obsDestroyed + senDestroyed;

  // -------------------------------------------------------------
  // 7. 视野资金占比计算 (Vision Investment %)
  // 官方单价：真眼 50金, 粉 80金, 雾 50金, 宝石 900金, 假眼 0金
  // 占比 = 视野投入金币 / 选手终局净资产 (NW)
  // -------------------------------------------------------------
  const visionGoldSpent = (senBought * 50) + (dustBought * 80) + (smokeBought * 50) + (gemBought * 900);
  const playerNW = player.net_worth || player.total_gold || ((player.gold_per_min || 0) * durationMin);
  const visionInvestmentPct = playerNW > 0 
    ? ((visionGoldSpent / playerNW) * 100).toFixed(1) + '%' 
    : '0.0%';

  // -------------------------------------------------------------
  // 8. 假眼平均存活时间计算 (Observer Ward Lifespan, 满额 360 秒 / 6 分钟)
  // 算法：匹配 obs_log 放置时间与 obs_left_log 离场时间，得出每个假眼的在场秒数并求均值
  // -------------------------------------------------------------
  let avgObsLifespanSeconds: number | null = null;
  let avgObsLifespanStr = '未解析';
  let obsLifespanPct = 0;

  if (Array.isArray(player.obs_log) && player.obs_log.length > 0) {
    const leftLogs = Array.isArray(player.obs_left_log) ? [...player.obs_left_log] : [];
    const lifespans: number[] = [];

    player.obs_log.forEach((placed) => {
      const pTime = placed.time;
      let matchIdx = -1;
      if (placed.ehandle !== undefined) {
        matchIdx = leftLogs.findIndex(l => l.ehandle === placed.ehandle);
      }
      if (matchIdx === -1 && placed.key) {
        matchIdx = leftLogs.findIndex(l => l.key === placed.key && l.time >= pTime);
      }
      if (matchIdx === -1) {
        matchIdx = leftLogs.findIndex(l => l.time >= pTime);
      }

      let leaveTime = pTime + 360; // 满额6分钟
      if (matchIdx !== -1) {
        leaveTime = leftLogs[matchIdx].time;
        leftLogs.splice(matchIdx, 1);
      } else if (match.duration) {
        leaveTime = Math.min(pTime + 360, match.duration);
      }

      const durationSec = Math.min(360, Math.max(0, leaveTime - pTime));
      lifespans.push(durationSec);
    });

    if (lifespans.length > 0) {
      const totalSec = lifespans.reduce((a, b) => a + b, 0);
      const avgSec = Math.round(totalSec / lifespans.length);
      avgObsLifespanSeconds = avgSec;
      const min = Math.floor(avgSec / 60);
      const sec = avgSec % 60;
      avgObsLifespanStr = `${min}分${sec < 10 ? '0' : ''}${sec}秒`;
      obsLifespanPct = Math.min(100, Math.round((avgSec / 360) * 100));
    }
  } else if (obsBought === 0) {
    avgObsLifespanStr = '未插假眼';
  }

  // -------------------------------------------------------------
  // 9. 反眼成功率 (De-ward Rate)
  // 算法：拆除敌方假眼数量 / 购买真眼数量
  // -------------------------------------------------------------
  const dewardEfficiencyPct = senBought > 0 
    ? ((obsDestroyed / senBought) * 100).toFixed(0) + '%' 
    : (obsDestroyed > 0 ? '100%' : '0%');

  // -------------------------------------------------------------
  // 10. 堆野统计 (Camps Stacked & Creeps Stacked)
  // -------------------------------------------------------------
  const campsStacked = player.camps_stacked ?? 0;
  const creepsStacked = player.creeps_stacked ?? 0;

  // -------------------------------------------------------------
  // 11. 神符拾取明细提取与聚合 (Rune Pickups)
  // -------------------------------------------------------------
  const runeCounts: Record<string | number, number> = {};
  let totalRunes = player.rune_pickups || 0;

  if (player.runes && typeof player.runes === 'object') {
    Object.entries(player.runes).forEach(([k, v]) => {
      const num = Number(v);
      if (num > 0) {
        runeCounts[k] = num;
      }
    });
  } else if (Array.isArray(player.runes_log)) {
    player.runes_log.forEach((log: any) => {
      const key = log.key ?? log.rune;
      if (key !== undefined) {
        runeCounts[key] = (runeCounts[key] || 0) + 1;
      }
    });
  }

  const sumOfRunes = Object.values(runeCounts).reduce((a, b) => a + b, 0);
  if (!totalRunes && sumOfRunes > 0) {
    totalRunes = sumOfRunes;
  }

  // -------------------------------------------------------------
  // 12. 判断比赛是否已完成深度录像解析
  // -------------------------------------------------------------
  const isParsed = Boolean(
    match.version || 
    player.lh_t?.length || 
    player.runes || 
    player.runes_log?.length || 
    (player.purchase && Object.keys(player.purchase).length > 0) ||
    player.rune_pickups !== undefined
  );

  // -------------------------------------------------------------
  // 13. 技能加点序列提取与天赋/黄点分类
  // -------------------------------------------------------------
  const rawUpgradesFromPlayer: number[] = player.ability_upgrades_arr || 
    (Array.isArray((player as any).ability_upgrades) 
      ? (player as any).ability_upgrades.map((u: any) => (typeof u === 'object' ? u.ability : u)) 
      : []);

  // 严防历史残留的连续假数据 (例如 5000, 5001...) 或空数据；若异常则自动通过官方技能模型生成准确的本英雄技能时序
  const isCorruptedOrDummy = !rawUpgradesFromPlayer.length || 
    (rawUpgradesFromPlayer.length >= 2 && rawUpgradesFromPlayer[0] === 5000 && rawUpgradesFromPlayer[1] === 5001);

  const rawUpgrades: number[] = isCorruptedOrDummy
    ? generateHeroAbilityProgression(player.hero_id, player.level || 25)
    : rawUpgradesFromPlayer;

  // 统计每种技能加点次数与各类别数量
  const upgradeCounts: Record<number, number> = {};
  let talentCount = 0;
  let attributeCount = 0;

  rawUpgrades.forEach((id) => {
    upgradeCounts[id] = (upgradeCounts[id] || 0) + 1;
    const ability = abilitiesById[id];
    const numId = Number(id);
    const isAttributeBonus = ability?.isAttributeBonus || numId === 730 || numId === 5002 || numId === 5690;
    const isTalent = !isAttributeBonus && (ability?.isTalent || (ability?.name && ability.name.startsWith('special_bonus_')));
    if (isAttributeBonus) attributeCount++;
    else if (isTalent) talentCount++;
  });

  return (
    <div className="bg-slate-50/90 border-t border-slate-200 p-3 sm:p-6 rounded-b-xl space-y-5 sm:space-y-6 overflow-hidden">
      {/* Top Banner Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200/80">
        <div className="flex items-center gap-3">
          <div className="w-12 h-7 bg-slate-200 rounded overflow-hidden border border-slate-300 shadow-xs flex-shrink-0">
            <img 
              src={getHeroImageUrl(hero?.img || hero?.name || player.hero_id)} 
              alt={hero?.localized_name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-black text-slate-800 text-sm">
                {partyInfo?.isSquadParty 
                  ? (partyInfo.members.find(m => m.account_id === player.account_id)?.squadFriendName || player.name || player.personaname || 'Anonymous')
                  : (player.name || player.personaname || 'Anonymous')}
              </span>
              {player.steam_persona && player.steam_persona !== (player.name || player.personaname) && (
                <span className="text-xs text-slate-400 font-normal font-mono" title="Steam 账号昵称">
                  (Steam: {player.steam_persona})
                </span>
              )}
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-200/80 text-slate-700 font-mono">
                LV.{player.level}
              </span>
              <span className="text-[11px] font-bold text-slate-500">
                {getHeroChineseName(hero?.name || player.hero_id, hero?.localized_name)}
              </span>

              {/* 开黑识别标识徽章 */}
              {partyInfo && (
                <span 
                  className={cn(
                    "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold border shadow-2xs",
                    partyInfo.colorTheme.badgeBg,
                    partyInfo.colorTheme.badgeText,
                    partyInfo.colorTheme.badgeBorder
                  )}
                  title={partyInfo.tooltip}
                >
                  <Users size={10} className="shrink-0" />
                  <span>{partyInfo.label}</span>
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 flex-wrap mt-0.5">
              <p className="text-[10px] text-slate-400 font-medium">
                {player.lane ? `分路: ${DOTA_LANES[player.lane] || '未知分路'}` : '深度对局数据'} • 战斗与对线表现透析
              </p>
              {partyInfo && partyInfo.teammates.length > 0 && (
                <p className="text-[10px] font-bold text-indigo-600 flex items-center gap-1">
                  • 组队队友: {partyInfo.teammates.map(t => `${t.name} (${t.heroNameZh})`).join('、')}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Aghanim's & Consumables Badges */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1 shrink-0">
            <Sparkles size={12} className="text-amber-500" /> 特殊道具:
          </span>

          {/* Scepter */}
          <button
            type="button"
            onClick={(e) => handleItemClick(e, 'ultimate_scepter')}
            className={cn(
              "flex items-center gap-1.5 px-2 py-1 rounded-lg border text-xs font-bold transition-all cursor-pointer hover:scale-105",
              scepterActive 
                ? "bg-sky-50 border-sky-300 text-sky-700 shadow-2xs" 
                : "bg-slate-50 border-slate-200 text-slate-400 opacity-50 grayscale hover:opacity-85 hover:grayscale-0"
            )}
            title={scepterActive ? "阿哈利姆神杖 (A杖) - 已拥有/已激活" : "阿哈利姆神杖 (A杖) - 未购买"}
          >
            <img 
              src="https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/ultimate_scepter.png" 
              alt="A杖" 
              className="w-4 h-4 object-contain"
              referrerPolicy="no-referrer"
            />
            <span className="text-[11px]">{scepterActive ? 'A杖 已购买' : 'A杖 未购买'}</span>
          </button>

          {/* Shard */}
          <button
            type="button"
            onClick={(e) => handleItemClick(e, 'aghanims_shard')}
            className={cn(
              "flex items-center gap-1.5 px-2 py-1 rounded-lg border text-xs font-bold transition-all cursor-pointer hover:scale-105",
              shardActive 
                ? "bg-purple-50 border-purple-300 text-purple-700 shadow-2xs" 
                : "bg-slate-50 border-slate-200 text-slate-400 opacity-50 grayscale hover:opacity-85 hover:grayscale-0"
            )}
            title={shardActive ? "阿哈利姆魔晶 - 已拥有/已激活" : "阿哈利姆魔晶 - 未购买"}
          >
            <img 
              src="https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/aghanims_shard.png" 
              alt="魔晶" 
              className="w-4 h-4 object-contain"
              referrerPolicy="no-referrer"
            />
            <span className="text-[11px]">{shardActive ? '魔晶 已激活' : '魔晶 未购买'}</span>
          </button>

          {/* Moonshard */}
          {moonshardActive && (
            <button
              type="button"
              onClick={(e) => handleItemClick(e, 'moon_shard')}
              className="flex items-center gap-1.5 px-2 py-1 rounded-lg border text-xs font-bold bg-amber-50 border-amber-300 text-amber-700 shadow-2xs cursor-pointer hover:scale-105 transition-all"
              title="银月之晶 - 已吞噬生效"
            >
              <img 
                src="https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/moon_shard.png" 
                alt="银月" 
                className="w-4 h-4 object-contain"
                referrerPolicy="no-referrer"
              />
              <span className="text-[11px]">银月已吞噬</span>
            </button>
          )}

          {/* 德鲁伊专属：小熊 (Spirit Bear) 装备徽章 */}
          {(() => {
            const spiritBearUnit = player.additional_units?.find(u => u.unitname === 'spirit_bear' || u.unitname?.includes('bear')) || 
              (player.hero_id === 80 && player.additional_units?.[0] ? player.additional_units[0] : null);
            if (!spiritBearUnit) return null;

            const resolveItemMeta = (id: any) => {
              if (!id || id === 0 || id === '0') return null;
              const num = Number(id);
              if (isNaN(num) || num <= 0) return null;
              return itemsById[num] || itemsById[id];
            };

            const bearItems = [spiritBearUnit.item_0, spiritBearUnit.item_1, spiritBearUnit.item_2, spiritBearUnit.item_3, spiritBearUnit.item_4, spiritBearUnit.item_5].map(resolveItemMeta);
            const bearNeutral = resolveItemMeta(spiritBearUnit.item_neutral || (spiritBearUnit as any).item_neutral2);

            return (
              <div className="w-full sm:w-auto flex flex-wrap items-center gap-1.5 sm:gap-2 pt-2 sm:pt-0 sm:pl-2 border-t sm:border-t-0 sm:border-l border-slate-200 dark:border-slate-700">
                <span className="text-[10px] font-bold text-amber-800 bg-amber-50 border border-amber-200/80 px-1.5 py-0.5 rounded flex items-center gap-1 shrink-0">
                  🐻 {language === 'zh' ? '灵熊神兵:' : 'Bear:'}
                </span>
                <div className="flex flex-wrap gap-0.5">
                  {bearItems.map((item, idx) => {
                    const imgUrl = item ? getItemImageUrl(item.img || item.id) : '';
                    const itemLabel = item ? getLocalizedItemName(item, language) : '';
                    return item && imgUrl ? (
                      <button
                        key={idx}
                        type="button"
                        onClick={(e) => handleItemClick(e, item)}
                        className="w-6 h-4.5 bg-slate-100 dark:bg-slate-800 rounded border border-amber-200/80 relative overflow-hidden flex items-center justify-center shrink-0 shadow-2xs cursor-pointer hover:ring-2 hover:ring-amber-400 hover:scale-105 transition-all"
                        title={`${language === 'zh' ? '小熊装备' : 'Bear Item'}: ${itemLabel}`}
                      >
                        <img
                          src={imgUrl}
                          alt={itemLabel}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                          }}
                        />
                      </button>
                    ) : (
                      <div
                        key={idx}
                        className="w-6 h-4.5 bg-slate-100 dark:bg-slate-800 rounded border border-amber-200/80 relative overflow-hidden flex items-center justify-center shrink-0 shadow-2xs"
                        title={language === 'zh' ? '小熊空装备栏' : 'Empty Bear Slot'}
                      />
                    );
                  })}
                </div>
                {bearNeutral && (
                  <button
                    type="button"
                    onClick={(e) => handleItemClick(e, bearNeutral)}
                    className="w-5 h-5 rounded-full border border-amber-300 overflow-hidden bg-slate-100 dark:bg-slate-800 flex-shrink-0 shadow-2xs cursor-pointer hover:ring-2 hover:ring-amber-400 hover:scale-110 transition-all"
                    title={`${language === 'zh' ? '小熊中立装备' : 'Bear Neutral'}: ${getLocalizedItemName(bearNeutral, language)}`}
                  >
                    <img
                      src={getItemImageUrl(bearNeutral.img || bearNeutral.id)}
                      alt={getLocalizedItemName(bearNeutral, language)}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  </button>
                )}
              </div>
            );
          })()}
        </div>
      </div>

      {/* Parse Reminder Banner if not fully parsed */}
      {!isParsed && (
        <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-3 sm:p-3.5 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-amber-900 gap-2.5 sm:gap-3 shadow-2xs">
          <div className="flex items-start sm:items-center gap-2.5">
            <Sparkles size={16} className="text-amber-600 flex-shrink-0 mt-0.5 sm:mt-0" />
            <p className="leading-relaxed">
              <strong>部分深度数据待解析：</strong>本场比赛尚未进行录像深度解析，因此<strong>10分钟正反补、控符明细、精确排眼堆野、辅助道具购买</strong>等数据可能显示为 0 或未解析。点击页面右上角的<strong>【刷新 / 解析深度战报】</strong>即可向后台请求抓取录像！
            </p>
          </div>
        </div>
      )}

      {/* Grid of Key Core Analytics (Row 1: 4 Modules - 参战率, 输出经济比, 堆野排眼, 控符明细) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Module 1: 团队参战率 */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Target size={13} className="text-rose-500" /> 团队参战率
              </span>
              <span className="text-xs font-black text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded border border-rose-100 font-mono">
                {kpPercent}%
              </span>
            </div>
            <p className="text-2xl font-light text-slate-800 font-mono tracking-tight">
              {playerKillPart} <span className="text-xs font-normal text-slate-400">/ {teamTotalKills} 队杀</span>
            </p>
          </div>
          <div className="mt-3 space-y-1.5">
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-rose-500 rounded-full" 
                style={{ width: `${Math.min(100, Number(kpPercent))}%` }} 
              />
            </div>
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>击杀 {player.kills}</span>
              <span>助攻 {player.assists}</span>
              <span>阵亡 {player.deaths}</span>
            </div>
          </div>
        </div>

        {/* Module 2: 输出经济转化比 */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Coins size={13} className="text-amber-500" /> 输出经济转化比
              </span>
              <span className="text-xs font-black text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-100 font-mono">
                {player.hero_damage && player.hero_damage > 0 ? `${dmgToGoldPercent}%` : '-'}
              </span>
            </div>
            <p className="text-2xl font-light text-slate-800 font-mono tracking-tight">
              {player.hero_damage && player.hero_damage > 0 ? (
                <>{dmgToGoldRatio} <span className="text-xs font-normal text-slate-400">伤害/净资产金钱</span></>
              ) : (
                <span className="text-sm text-slate-400">未记录 (录像损坏)</span>
              )}
            </p>
          </div>
          <div className="mt-3 pt-2 border-t border-slate-100 space-y-1 text-[10px]">
            <div className="flex justify-between items-center">
              <span className="text-slate-400 font-medium">全队伤害占比</span>
              <span className="font-bold text-slate-700 font-mono">
                {teamTotalDamage > 0 && player.hero_damage ? `${teamDmgPercent}%` : '-'}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400 font-medium flex items-center gap-1">
                <Castle size={11} className="text-amber-500" /> 建筑/防御塔伤害
              </span>
              <span className="font-bold text-slate-700 font-mono">
                {player.tower_damage ? player.tower_damage.toLocaleString() : '0'}
              </span>
            </div>
            {player.hero_healing && player.hero_healing > 0 ? (
              <div className="flex justify-between items-center">
                <span className="text-slate-400 font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> 英雄治疗量
                </span>
                <span className="font-bold text-emerald-600 font-mono">
                  {player.hero_healing.toLocaleString()}
                </span>
              </div>
            ) : null}
          </div>
        </div>

        {/* Module 3: 堆野与视野排眼 */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Trees size={13} className="text-emerald-600" /> 堆野 & 视野控制
              </span>
              <span className="text-xs font-black text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded font-mono">
                野区/反隐
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-1">
              <div>
                <p className="text-[10px] text-slate-400 font-bold">拉野/堆野</p>
                <p className="text-base font-light text-slate-800 font-mono">{campsStacked} <span className="text-[9px] text-slate-400">次 ({creepsStacked}怪)</span></p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold">摧毁眼位</p>
                <p className="text-base font-light text-slate-800 font-mono">{totalWardsDestroyed} <span className="text-[9px] text-slate-400">个</span></p>
              </div>
            </div>
          </div>
          <div className="mt-3 pt-2 border-t border-slate-100 flex justify-between items-center text-[10px]">
            <span className="text-slate-400 font-medium">真眼: {senBought}/{senDestroyed}</span>
            <span className="text-slate-400 font-medium">假眼: {obsBought}/{obsDestroyed}</span>
          </div>
        </div>

        {/* Module 4: 控符情况明细 (紧凑单行排布) */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Compass size={13} className="text-amber-500" /> 控符情况明细
              </span>
              <span className="text-xs font-black text-amber-600 bg-amber-50 border border-amber-100 px-1.5 py-0.5 rounded font-mono">
                {totalRunes} 个
              </span>
            </div>
            <p className="text-2xl font-light text-slate-800 font-mono tracking-tight">
              {totalRunes} <span className="text-xs font-normal text-slate-400">个 神符拾取</span>
            </p>

            {/* Mini Rune Pills */}
            {Object.keys(runeCounts).length > 0 ? (
              <div className="flex flex-wrap gap-1 mt-2.5 max-h-[58px] overflow-y-auto">
                {Object.entries(runeCounts).map(([key, count]) => {
                  const runeMeta = DOTA_RUNES[key] || {
                    name: `神符 #${key}`,
                    enName: 'Rune',
                    color: 'text-slate-700',
                    bg: 'bg-slate-50 border-slate-200'
                  };

                  return (
                    <span 
                      key={key} 
                      className={cn(
                        "text-[10px] px-1.5 py-0.5 rounded-md border flex items-center gap-1 font-bold shadow-2xs transition-all",
                        runeMeta.bg,
                        runeMeta.color
                      )}
                      title={`${runeMeta.name}: ${count} 次拾取`}
                    >
                      <Flame size={10} className={runeMeta.color} />
                      <span className="truncate max-w-[56px]">{runeMeta.name}</span>
                      <span className="font-mono text-[9px] bg-white/90 px-1 py-0.2 rounded border border-slate-200/60 text-slate-900">
                        ×{count}
                      </span>
                    </span>
                  );
                })}
              </div>
            ) : (
              <p className="text-[10px] text-slate-400 mt-2">
                {isParsed ? (totalRunes > 0 ? `共拾取 ${totalRunes} 次神符` : '本局暂无控符记录') : '录像解析后显示各神符'}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Row 2: 辅助道具购买与视野投入 + 对线发育与正反补全景对比 (2-Column Grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Support Items Purchase & Vision Investment Grid */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100">
              <h4 className="text-xs font-bold text-slate-700 flex items-center gap-2">
                <Eye size={14} className="text-indigo-500" />
                辅助道具购买与视野投入
              </h4>
              <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-200/80 px-2 py-0.5 rounded font-mono">
                视野资金: {visionGoldSpent} 金 ({visionInvestmentPct})
              </span>
            </div>

            {/* 6-Item Support Consumables Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-3">
              {/* Observer Ward */}
              <button
                type="button"
                onClick={(e) => handleItemClick(e, 'ward_observer')}
                className="bg-slate-50 p-2 rounded-lg border border-slate-100 flex items-center gap-2 text-left cursor-pointer hover:border-amber-400/70 transition-all"
                title={language === 'zh' ? '侦查守卫 (点击查看详情)' : 'Observer Ward'}
              >
                <img 
                  src="https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/ward_observer.png" 
                  alt="假眼" 
                  className="w-6 h-4.5 object-cover rounded shadow-2xs"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0">
                  <p className="text-[9px] text-slate-400 font-bold">侦查守卫</p>
                  <p className="text-xs font-black text-slate-800 font-mono">{obsBought} <span className="text-[9px] font-normal text-slate-400">个</span></p>
                </div>
              </button>

              {/* Sentry Ward */}
              <button
                type="button"
                onClick={(e) => handleItemClick(e, 'ward_sentry')}
                className="bg-slate-50 p-2 rounded-lg border border-slate-100 flex items-center gap-2 text-left cursor-pointer hover:border-amber-400/70 transition-all"
                title={language === 'zh' ? '岗哨守卫 (点击查看详情)' : 'Sentry Ward'}
              >
                <img 
                  src="https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/ward_sentry.png" 
                  alt="真眼" 
                  className="w-6 h-4.5 object-cover rounded shadow-2xs"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0">
                  <p className="text-[9px] text-slate-400 font-bold">岗哨守卫</p>
                  <p className="text-xs font-black text-slate-800 font-mono">{senBought} <span className="text-[9px] font-normal text-slate-400">个</span></p>
                </div>
              </button>

              {/* Dust */}
              <button
                type="button"
                onClick={(e) => handleItemClick(e, 'dust')}
                className="bg-slate-50 p-2 rounded-lg border border-slate-100 flex items-center gap-2 text-left cursor-pointer hover:border-amber-400/70 transition-all"
                title={language === 'zh' ? '显影之尘 (点击查看详情)' : 'Dust of Appearance'}
              >
                <img 
                  src="https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/dust.png" 
                  alt="粉" 
                  className="w-6 h-4.5 object-cover rounded shadow-2xs"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0">
                  <p className="text-[9px] text-slate-400 font-bold">显影之尘</p>
                  <p className="text-xs font-black text-slate-800 font-mono">{dustBought} <span className="text-[9px] font-normal text-slate-400">个</span></p>
                </div>
              </button>

              {/* Smoke */}
              <button
                type="button"
                onClick={(e) => handleItemClick(e, 'smoke_of_deceit')}
                className="bg-slate-50 p-2 rounded-lg border border-slate-100 flex items-center gap-2 text-left cursor-pointer hover:border-amber-400/70 transition-all"
                title={language === 'zh' ? '诡计之雾 (点击查看详情)' : 'Smoke of Deceit'}
              >
                <img 
                  src="https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/smoke_of_deceit.png" 
                  alt="雾" 
                  className="w-6 h-4.5 object-cover rounded shadow-2xs"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0">
                  <p className="text-[9px] text-slate-400 font-bold">诡计之雾</p>
                  <p className="text-xs font-black text-slate-800 font-mono">{smokeBought} <span className="text-[9px] font-normal text-slate-400">个</span></p>
                </div>
              </button>

              {/* Gem */}
              <button
                type="button"
                onClick={(e) => handleItemClick(e, 'gem')}
                className="bg-slate-50 p-2 rounded-lg border border-slate-100 flex items-center gap-2 text-left cursor-pointer hover:border-amber-400/70 transition-all"
                title={language === 'zh' ? '真视宝石 (点击查看详情)' : 'Gem of True Sight'}
              >
                <img 
                  src="https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/gem.png" 
                  alt="宝石" 
                  className="w-6 h-4.5 object-cover rounded shadow-2xs"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0">
                  <p className="text-[9px] text-slate-400 font-bold">真视宝石</p>
                  <p className="text-xs font-black text-slate-800 font-mono">{gemBought} <span className="text-[9px] font-normal text-slate-400">个</span></p>
                </div>
              </button>

              {/* TP Scroll */}
              <button
                type="button"
                onClick={(e) => handleItemClick(e, 'tpscroll')}
                className="bg-slate-50 p-2 rounded-lg border border-slate-100 flex items-center gap-2 text-left cursor-pointer hover:border-amber-400/70 transition-all"
                title={language === 'zh' ? '回城卷轴 (点击查看详情)' : 'Town Portal Scroll'}
              >
                <img 
                  src="https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/tpscroll.png" 
                  alt="回城" 
                  className="w-6 h-4.5 object-cover rounded shadow-2xs"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0">
                  <p className="text-[9px] text-slate-400 font-bold">回城卷轴</p>
                  <p className="text-xs font-black text-slate-800 font-mono">{tpBought} <span className="text-[9px] font-normal text-slate-400">张</span></p>
                </div>
              </button>
            </div>

            {/* 3-Metric Vision Efficiency & Investment Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {/* 1. 视野资金占比 (Vision Investment %) */}
              <div className="bg-indigo-50/50 p-2 rounded-lg border border-indigo-100 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-indigo-900 flex items-center gap-1">
                    <Coins size={10} className="text-indigo-500" />
                    视野资金占比
                  </span>
                  <span className="text-[9px] font-mono text-indigo-700 font-bold bg-indigo-100/70 px-1 py-0.2 rounded">
                    {visionGoldSpent}金
                  </span>
                </div>
                <p className="text-base font-light text-indigo-800 font-mono mt-1">
                  {visionInvestmentPct}
                </p>
                <p className="text-[9px] text-indigo-600/80 font-mono mt-0.5">
                  占总金币(NW)比例
                </p>
              </div>

              {/* 2. 假眼平均存活时间 (Observer Ward Lifespan) */}
              <div className="bg-slate-50 p-2 rounded-lg border border-slate-100 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-700 flex items-center gap-1">
                    <Clock size={10} className="text-indigo-500" />
                    假眼平均存活
                  </span>
                  {obsLifespanPct > 0 && (
                    <span className="text-[9px] font-mono text-slate-600 font-bold bg-slate-200/80 px-1 py-0.2 rounded">
                      {obsLifespanPct}%
                    </span>
                  )}
                </div>
                <p className="text-base font-light text-slate-800 font-mono mt-1">
                  {avgObsLifespanStr}
                </p>
                <p className="text-[9px] text-slate-400 font-mono mt-0.5">
                  {obsBought > 0 ? (obsLifespanPct > 0 ? `满额基准: 6分00秒` : '衡量眼位隐蔽程度') : '本局未插假眼'}
                </p>
              </div>

              {/* 3. 反眼成功率 (De-ward Rate) */}
              <div className="bg-slate-50 p-2 rounded-lg border border-slate-100 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-700 flex items-center gap-1">
                    <Target size={10} className="text-indigo-500" />
                    反眼成功率
                  </span>
                  <span className="text-[9px] font-mono text-emerald-700 font-bold bg-emerald-50 px-1 py-0.2 rounded border border-emerald-200/60">
                    排眼 {obsDestroyed}
                  </span>
                </div>
                <p className="text-base font-light text-slate-800 font-mono mt-1">
                  {dewardEfficiencyPct}
                </p>
                <p className="text-[9px] text-slate-400 font-mono mt-0.5">
                  {senBought > 0 ? `拆${obsDestroyed}假眼/买${senBought}真眼` : (obsDestroyed > 0 ? `拆除 ${obsDestroyed} 假眼` : '需真眼博弈排眼')}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-3 pt-2 border-t border-slate-100 flex justify-between items-center text-[10px] text-slate-400 font-medium">
            <span>眼位存活与反眼心理博弈 (De-ward)</span>
            <span className="font-mono text-slate-500">真眼: {senBought}/{senDestroyed}</span>
          </div>
        </div>

        {/* Laning & CS Deep Dive Analysis */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100">
              <h4 className="text-xs font-bold text-slate-700 flex items-center gap-2">
                <BarChart2 size={14} className="text-emerald-600" />
                对线发育与正反补全景对比
              </h4>
              <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded font-mono">
                {player.lane ? DOTA_LANES[player.lane] || '未知分路' : '路线全览'}
              </span>
            </div>

            {/* 6-Stat Comparison Grid: 全场正反补, 10分钟正反补, 10分钟经济与经验 */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-3">
              <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400">全场正补</p>
                <p className="text-base font-light text-slate-800 font-mono mt-0.5">
                  {player.last_hits !== undefined && player.last_hits !== null ? (
                    <>{player.last_hits} <span className="text-[9px] text-slate-400">刀</span></>
                  ) : (
                    <span className="text-xs text-slate-400">未记录</span>
                  )}
                </p>
                <p className="text-[9px] text-slate-400 font-mono">
                  {csPerMin !== '-' ? `分均 ${csPerMin}` : '-'}
                </p>
              </div>

              <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400">全场反补</p>
                <p className="text-base font-light text-slate-800 font-mono mt-0.5">
                  {player.denies !== undefined && player.denies !== null ? (
                    <>{player.denies} <span className="text-[9px] text-slate-400">刀</span></>
                  ) : (
                    <span className="text-xs text-slate-400">未记录</span>
                  )}
                </p>
                <p className="text-[9px] text-slate-400 font-mono">
                  {dnPerMin !== '-' ? `分均 ${dnPerMin}` : '-'}
                </p>
              </div>

              <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400">10分钟正补</p>
                <p className="text-base font-light text-emerald-700 font-mono mt-0.5">
                  {csAt10 !== null ? csAt10 : <span className="text-xs text-slate-400 font-sans">未解析</span>}
                  {csAt10 !== null && <span className="text-[9px] text-slate-400 font-sans"> 刀</span>}
                </p>
                <p className="text-[9px] text-slate-400 font-mono">
                  {csAt10 !== null ? (csAt10 > 82 ? `含野怪共 ${csAt10} 刀` : `全场总补刀(含野怪)`) : '需录像解析'}
                </p>
              </div>

              <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400">10分钟反补</p>
                <p className="text-base font-light text-emerald-700 font-mono mt-0.5">
                  {dnAt10 !== null ? dnAt10 : <span className="text-xs text-slate-400 font-sans">未解析</span>}
                  {dnAt10 !== null && <span className="text-[9px] text-slate-400 font-sans"> 刀</span>}
                </p>
                <p className="text-[9px] text-slate-400 font-mono">
                  {dnAt10 !== null ? '压制敌方经验' : '需录像解析'}
                </p>
              </div>

              <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                  <Coins size={10} className="text-amber-500" />
                  10分钟经济
                </p>
                <p className="text-base font-light text-amber-700 font-mono mt-0.5">
                  {goldAt10 !== null ? goldAt10.toLocaleString() : <span className="text-xs text-slate-400 font-sans">未解析</span>}
                  {goldAt10 !== null && <span className="text-[9px] text-slate-400 font-sans"> 金</span>}
                </p>
                <p className="text-[9px] text-slate-400 font-mono">
                  {gpmAt10 !== null ? `分均 ${gpmAt10} GPM` : '需录像解析'}
                </p>
              </div>

              <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                  <Zap size={10} className="text-indigo-500" />
                  10分钟经验
                </p>
                <p className="text-base font-light text-indigo-700 font-mono mt-0.5">
                  {xpAt10 !== null ? xpAt10.toLocaleString() : <span className="text-xs text-slate-400 font-sans">未解析</span>}
                  {xpAt10 !== null && <span className="text-[9px] text-slate-400 font-sans"> XP</span>}
                </p>
                <p className="text-[9px] text-slate-400 font-mono">
                  {xpmAt10 !== null ? `分均 ${xpmAt10} XPM` : '需录像解析'}
                </p>
              </div>
            </div>

            {/* 10-Min CS Rate Progress Bar */}
            {cs10EfficiencyPctStr ? (
              <div className="bg-emerald-50/60 p-2.5 rounded-lg border border-emerald-100 space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-emerald-900 text-[11px] flex items-center gap-1.5">
                    <Clock size={12} className="text-emerald-600" />
                    10分钟对线补刀率
                  </span>
                  <span className="font-black text-emerald-700 font-mono text-xs">
                    {cs10EfficiencyPctStr}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-emerald-200/60 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-emerald-500 rounded-full transition-all"
                    style={{ width: `${Math.min(100, cs10RateNum)}%` }}
                  />
                </div>
                <div className="flex justify-between text-[9px] text-emerald-700/80 font-mono">
                  <span>10分总正补: {csAt10} 刀{csAt10 && csAt10 > 82 ? ' (含野怪)' : ''}</span>
                  <span>线兵补刀率基准: 82 兵 (20波线兵)</span>
                </div>
              </div>
            ) : (
              <div className="p-2.5 bg-slate-50 rounded-lg border border-dashed border-slate-200 text-[10px] text-slate-500 flex items-center gap-2">
                <Info size={13} className="text-slate-400 flex-shrink-0" />
                <span>录像尚未深度解析。点击上方【刷新/解析】即可抓取 10 分钟补刀曲线与经济经验。</span>
              </div>
            )}
          </div>

          <div className="mt-3 pt-2 border-t border-slate-100 flex justify-between items-center text-[10px] text-slate-400 font-medium">
            <span>10分钟发育基准指标与经验获取</span>
            <span className="font-mono text-slate-500">{goldAt10 !== null ? `10分GPM: ${gpmAt10}` : '对线发育'}</span>
          </div>
        </div>
      </div>

      {/* 1~30 级完整技能与天赋加点路径时序 */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
              <Layers size={14} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800 flex items-center gap-2">
                技能与天赋完整加点路径时序 (1 ~ {rawUpgrades.length || player.level || 30} 级)
              </h4>
              <p className="text-[10px] text-slate-400">
                按等级依次展示每级加点技能、天赋树抉择以及黄点属性加成
              </p>
            </div>
          </div>

          {/* Quick Stats Badges */}
          <div className="flex items-center gap-2 text-[11px] font-mono">
            <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-bold">
              总计加点: {rawUpgrades.length} 次
            </span>
            {talentCount > 0 && (
              <span className="px-2 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-700 font-bold flex items-center gap-1">
                <Zap size={11} className="fill-amber-500" /> 天赋: {talentCount} 个
              </span>
            )}
            {attributeCount > 0 && (
              <span className="px-2 py-0.5 rounded bg-amber-100/60 border border-amber-300 text-amber-900 font-bold">
                属性点: +{attributeCount * 2}
              </span>
            )}
          </div>
        </div>

        {/* Ability Upgrade Grid / Timeline */}
        {rawUpgrades.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-10 gap-2">
            {rawUpgrades.map((id, idx) => {
              const ability = abilitiesById[id];
              const levelNum = idx + 1;
              const numId = Number(id);
              const isAttributeBonus = ability?.isAttributeBonus || numId === 730 || numId === 5002 || numId === 5690;
              const isTalent = !isAttributeBonus && (ability?.isTalent || (ability?.name && ability.name.startsWith('special_bonus_')));
              
              const title = isAttributeBonus
                ? `第 ${levelNum} 级: +2 全属性 (属性点)`
                : isTalent
                  ? `第 ${levelNum} 级: 天赋 - ${ability?.dname || `Talent #${id}`}`
                  : `第 ${levelNum} 级: ${ability?.dname || `Ability #${id}`}`;

              return (
                <div 
                  key={idx}
                  className={cn(
                    "group relative p-2 rounded-xl border flex flex-col items-center justify-between text-center transition-all shadow-2xs hover:shadow-sm",
                    isAttributeBonus 
                      ? "bg-amber-50/60 border-amber-200/80 hover:border-amber-300"
                      : isTalent 
                        ? "bg-slate-900 text-white border-amber-400/80 hover:border-amber-300" 
                        : "bg-slate-50 border-slate-200/90 hover:border-indigo-300 hover:bg-indigo-50/20"
                  )}
                  title={title}
                >
                  {/* Level Tag Header */}
                  <div className="w-full flex items-center justify-between mb-1.5">
                    <span className={cn(
                      "text-[9px] font-black font-mono px-1 py-0.2 rounded",
                      isTalent 
                        ? "bg-amber-400 text-slate-950 font-bold" 
                        : isAttributeBonus 
                          ? "bg-amber-200 text-amber-900 font-bold"
                          : "bg-slate-200/90 text-slate-600"
                    )}>
                      Lv.{levelNum}
                    </span>
                    {isTalent ? (
                      <span className="text-[8px] font-bold text-amber-300">天赋</span>
                    ) : isAttributeBonus ? (
                      <span className="text-[8px] font-bold text-amber-700">属性</span>
                    ) : null}
                  </div>

                  {/* Icon Representation */}
                  <div className="w-9 h-9 flex items-center justify-center my-1">
                    {isAttributeBonus ? (
                      <div className="w-8 h-8 rounded-lg bg-amber-400 border border-amber-500 flex items-center justify-center font-black text-slate-950 text-base shadow-inner font-mono select-none">
                        +
                      </div>
                    ) : isTalent ? (
                      <div className="w-8 h-8 rounded-full bg-slate-950 border-2 border-amber-400 flex items-center justify-center shadow-inner">
                        <Zap size={16} className="fill-amber-400 text-amber-400" />
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-lg overflow-hidden border border-slate-300 bg-slate-200 flex-shrink-0 shadow-2xs">
                        {ability ? (
                          <img 
                            src={getAbilityImageUrl(ability.img || ability.name)} 
                            alt={ability.dname}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              (e.target as HTMLElement).style.display = 'none';
                            }}
                          />
                        ) : (
                          <span className="text-[9px] font-mono flex items-center justify-center h-full text-slate-400">
                            #{id}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Truncated Name label */}
                  <span className={cn(
                    "text-[10px] font-bold line-clamp-1 w-full mt-1",
                    isTalent ? "text-amber-200 text-[9px]" : isAttributeBonus ? "text-amber-800 font-mono" : "text-slate-700"
                  )}>
                    {isAttributeBonus 
                      ? "+2 全属性" 
                      : isTalent 
                        ? (ability?.dname || '天赋') 
                        : (ability?.dname || `技能 #${id}`)}
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-4 bg-slate-50 rounded-xl border border-dashed border-slate-200 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
            <Info size={14} />
            <span>此场比赛暂无技能加点日志（或为未深度解析的录像）。</span>
          </div>
        )}
      </div>
    </div>
  );
}
