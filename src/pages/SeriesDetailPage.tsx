/**
 * @file SeriesDetailPage.tsx
 * @description TI2026 系列赛深度战报与局间切换页面
 * 包含系列赛总比分对决横幅、多局（BO3/BO5）无缝切换选择器、以及与仪表盘单场比赛一模一样的高精度 10 人深度复盘数据
 */

import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { 
  Trophy, 
  ArrowLeft, 
  Clock, 
  Shield, 
  CheckCircle2, 
  Calendar,
  Layers,
  ChevronRight
} from 'lucide-react';
import { TI2026_SERIES_DETAILS, TI2026SeriesDetail, getTI2026SeriesById } from '../data/ti2026-dataset';
import { EWC2026_SERIES_DETAILS, getEWC2026SeriesById } from '../data/ewc2026-dataset';
import { TI2026_MATCHES } from '../data/ti2026-matches';
import { EWC2026_MATCHES } from '../data/ewc2026-matches';
import { formatDuration } from '../lib/dota-utils';
import { cn } from '../lib/utils';
import MatchDetailView from '../components/MatchDetailView';
import Footer from '../components/Footer';
import { buildFullTI2026MatchDetail, isTI2026Match } from '../lib/ti2026-detail-builder';
import { buildFullEWC2026MatchDetail, isEWC2026Match } from '../lib/ewc2026-detail-builder';
import { getTeamLogoUrl, handleTeamLogoError, getTeamLogoBgClass } from '../lib/team-logos';
import { getDotaConstants, loadDotaConstants, DotaConstantsBundle } from '../lib/dota-constants-cache';

export const SeriesDetailPage: React.FC = () => {
  const { seriesId } = useParams<{ seriesId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  // 使用全局单例常量缓存（同步即刻可用，永不空值，杜绝首屏闪烁与图片重载）
  const [constants, setConstants] = useState<DotaConstantsBundle>(() => getDotaConstants());

  useEffect(() => {
    loadDotaConstants().then(bundle => {
      setConstants(bundle);
    });
  }, []);

  // 解析传入的 ID，可能是 series_id，也可能是单场 match_id
  const resolvedSeries = useMemo<TI2026SeriesDetail | null>(() => {
    if (!seriesId) return null;
    const numId = Number(seriesId);

    // 1. 直接是 series_id
    if (TI2026_SERIES_DETAILS[numId]) {
      return TI2026_SERIES_DETAILS[numId];
    }
    if ((EWC2026_SERIES_DETAILS as any)[numId]) {
      return (EWC2026_SERIES_DETAILS as any)[numId];
    }

    // 2. 是某个 match_id，反查它所属的 series_id
    const targetMatch = TI2026_MATCHES.find(m => m.match_id === numId);
    if (targetMatch && targetMatch.series_id && TI2026_SERIES_DETAILS[targetMatch.series_id]) {
      return TI2026_SERIES_DETAILS[targetMatch.series_id];
    }
    const targetEwcMatch = EWC2026_MATCHES.find(m => m.match_id === numId);
    if (targetEwcMatch && targetEwcMatch.series_id && (EWC2026_SERIES_DETAILS as any)[targetEwcMatch.series_id]) {
      return (EWC2026_SERIES_DETAILS as any)[targetEwcMatch.series_id];
    }

    // 3. 通过 helper 查找
    const found = getTI2026SeriesById(numId);
    if (found) return found;
    const foundEwc = getEWC2026SeriesById(numId);
    if (foundEwc) return foundEwc as any;

    // 4. 兜底返回总决赛 (Series #427702 / #1133004)
    return TI2026_SERIES_DETAILS[427702] || TI2026_SERIES_DETAILS[1133004] || Object.values(TI2026_SERIES_DETAILS)[0];
  }, [seriesId]);

  // 当前选中的局数索引 (0..4) 直接从 URL 状态计算，完全消除多重 setState 造成的布局二次抖动
  const activeGameIndex = useMemo(() => {
    const gameQuery = searchParams.get('game');
    if (gameQuery && resolvedSeries) {
      const gNum = parseInt(gameQuery, 10);
      if (!isNaN(gNum) && gNum >= 1 && gNum <= resolvedSeries.games.length) {
        return gNum - 1;
      }
    }
    // 如果是通过 matchId query 或 match_id 进来的，自动定位到该局
    const matchIdQuery = searchParams.get('matchId') || searchParams.get('match_id');
    const targetMatchId = matchIdQuery || seriesId;
    if (targetMatchId && resolvedSeries) {
      const idx = resolvedSeries.games.findIndex(g => String(g.match_id) === String(targetMatchId));
      if (idx !== -1) return idx;
    }
    return 0;
  }, [searchParams, seriesId, resolvedSeries]);

  if (!resolvedSeries) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center">
        <div className="bg-white rounded-2xl border border-slate-200 p-12 max-w-md mx-auto shadow-xs">
          <Shield className="mx-auto text-slate-300 mb-3" size={40} />
          <h3 className="text-base font-bold text-slate-700">未找到该系列赛战报数据</h3>
          <p className="text-xs text-slate-400 mt-1">请核对系列赛或比赛编号</p>
          <button
            onClick={() => navigate('/pro-players')}
            className="mt-4 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer"
          >
            返回比赛名册
          </button>
        </div>
      </div>
    );
  }

  const currentGame = resolvedSeries.games[activeGameIndex] || resolvedSeries.games[0];
  const totalGames = resolvedSeries.games.length;

  // 使用统一的构造器为选中的当局比赛生成 10 人完整战报
  const currentGameMatchDetail = useMemo(() => {
    if (isEWC2026Match(currentGame.match_id)) {
      return buildFullEWC2026MatchDetail(currentGame.match_id);
    }
    return buildFullTI2026MatchDetail(currentGame.match_id);
  }, [currentGame.match_id]);

  const isTeam1Winner = resolvedSeries.team1_score > resolvedSeries.team2_score;
  const isTeam2Winner = resolvedSeries.team2_score > resolvedSeries.team1_score;

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-4 sm:py-8 space-y-5 sm:space-y-6">
      {/* 顶部导航与返回 */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/pro-players')}
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 px-3.5 py-2 rounded-xl transition-all shadow-2xs hover:shadow-xs cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>返回比赛名册</span>
          </button>
          <span className="text-xs font-bold text-slate-400 font-mono">
            系列赛 #{resolvedSeries.series_id}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200">
            {resolvedSeries.stage}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-amber-300 text-xs font-mono font-bold">
            {resolvedSeries.format}
          </span>
        </div>
      </div>

      {/* 系列赛对决大比分横幅卡片 */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-7 shadow-sm">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
          {/* 战队 1 */}
          <div className="flex items-center gap-3 sm:gap-4 flex-1 justify-center md:justify-start">
            <img 
              src={getTeamLogoUrl(resolvedSeries.team1_tag || resolvedSeries.team1_name)} 
              alt={resolvedSeries.team1_name} 
              className={cn(
                "w-12 h-12 sm:w-14 sm:h-14 rounded-2xl p-1.5 border object-contain shadow-xs shrink-0",
                getTeamLogoBgClass(resolvedSeries.team1_tag || resolvedSeries.team1_name)
              )}
              referrerPolicy="no-referrer"
              onError={handleTeamLogoError}
            />
            <div className="text-center md:text-left">
              <h2 className={cn(
                "text-base sm:text-xl font-black",
                isTeam1Winner ? "text-slate-900" : "text-slate-600"
              )}>
                {resolvedSeries.team1_name}
              </h2>
              <p className="text-xs font-bold text-slate-400 mt-0.5">{resolvedSeries.team1_tag}</p>
            </div>
          </div>

          {/* 核心大比分 */}
          <div className="flex flex-col items-center justify-center shrink-0 px-4 sm:px-6 py-2 bg-slate-50/80 rounded-2xl border border-slate-100 min-w-[160px] sm:min-w-[200px]">
            <div className="flex items-center gap-3 sm:gap-4">
              <span className={cn(
                "text-3xl sm:text-5xl font-mono font-black",
                isTeam1Winner ? "text-emerald-600" : "text-slate-400"
              )}>
                {resolvedSeries.team1_score}
              </span>
              <span className="text-xl sm:text-2xl font-light text-slate-300">:</span>
              <span className={cn(
                "text-3xl sm:text-5xl font-mono font-black",
                isTeam2Winner ? "text-emerald-600" : "text-slate-400"
              )}>
                {resolvedSeries.team2_score}
              </span>
            </div>

            <div className="mt-1.5 sm:mt-2 text-center">
              <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-xs font-bold bg-emerald-100 text-emerald-800 shadow-2xs">
                <CheckCircle2 size={13} />
                <span>{resolvedSeries.winner_tag === resolvedSeries.team1_tag ? resolvedSeries.team1_name : resolvedSeries.team2_name} 获胜</span>
              </span>
            </div>
          </div>

          {/* 战队 2 */}
          <div className="flex items-center gap-3 sm:gap-4 flex-1 justify-center md:justify-end">
            <div className="text-center md:text-right">
              <h2 className={cn(
                "text-base sm:text-xl font-black",
                isTeam2Winner ? "text-slate-900" : "text-slate-600"
              )}>
                {resolvedSeries.team2_name}
              </h2>
              <p className="text-xs font-bold text-slate-400 mt-0.5">{resolvedSeries.team2_tag}</p>
            </div>
            <img 
              src={getTeamLogoUrl(resolvedSeries.team2_tag || resolvedSeries.team2_name)} 
              alt={resolvedSeries.team2_name} 
              className={cn(
                "w-12 h-12 sm:w-14 sm:h-14 rounded-2xl p-1.5 border object-contain shadow-xs shrink-0",
                getTeamLogoBgClass(resolvedSeries.team2_tag || resolvedSeries.team2_name)
              )}
              referrerPolicy="no-referrer"
              onError={handleTeamLogoError}
            />
          </div>
        </div>
      </div>

      {/* 任意局切换选择器 (Multi-Game Switcher Tabs) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-black text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
            <Layers size={14} className="text-slate-500" />
            <span>系列赛局次切换 · 共 {totalGames} 局精彩对决</span>
          </span>
          <span className="text-[11px] text-slate-400 font-medium hidden sm:inline">
            点击切换查看该局的完整 10 人深度复盘战报
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto pb-2 scrollbar-none touch-pan-x -mx-3 px-3 sm:mx-0 sm:px-0">
          {resolvedSeries.games.map((g, idx) => {
            const isActive = idx === activeGameIndex;
            const winnerTag = g.radiant_win ? g.radiant_team_tag : g.dire_team_tag;
            
            return (
              <button
                key={g.match_id}
                onClick={() => {
                  setSearchParams({ game: String(idx + 1) }, { replace: true });
                }}
                className={cn(
                  "px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl text-xs font-bold transition-all border flex items-center gap-2.5 sm:gap-3 shrink-0 cursor-pointer text-left shadow-2xs",
                  isActive
                    ? "bg-slate-900 text-white border-slate-900 shadow-sm ring-2 ring-slate-900/10"
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900 hover:border-slate-300"
                )}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono">第 {idx + 1} 局</span>
                    <span className={cn(
                      "px-1.5 py-0.5 rounded text-[10px] font-bold font-mono",
                      isActive ? "bg-white/20 text-white" : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    )}>
                      {winnerTag} 胜
                    </span>
                  </div>
                  <div className={cn(
                    "text-[10px] font-medium mt-0.5 flex items-center gap-1.5 sm:gap-2",
                    isActive ? "text-slate-300" : "text-slate-400"
                  )}>
                    <span>时长 {formatDuration(g.duration)}</span>
                    <span>·</span>
                    <span className="font-mono">{g.radiant_score}:{g.dire_score}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 当局比赛完整战报复盘视图 (带 key 保证切换时状态与虚拟 DOM 彻底纯净，杜绝重叠抖动) */}
      <MatchDetailView
        key={currentGame.match_id}
        match={currentGameMatchDetail}
        heroes={constants.heroes}
        itemsById={constants.itemsById}
        abilitiesById={constants.abilitiesById}
        gameTitle={`第 ${activeGameIndex + 1} 局 (Game ${activeGameIndex + 1}) · ${currentGame.radiant_win ? currentGame.radiant_team_tag : currentGame.dire_team_tag} 胜`}
      />

      <Footer />
    </div>
  );
};
