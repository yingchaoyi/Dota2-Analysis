/**
 * @file MatchDetailPage.tsx
 * @description 单场比赛深度复盘详情页面
 * 包含天辉/夜魇全场总览、10 名选手全景战绩表、伤害条、装备/A杖/魔晶、录像解析触发器 (Request Parse)、以及每位选手的战术明细卡片
 */

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { MatchDetail } from '../types';
import { ArrowLeft, Trophy, Shield, ChevronRight } from 'lucide-react';
import Footer from '../components/Footer';
import MatchDetailView from '../components/MatchDetailView';
import { isTI2026Match, buildFullTI2026MatchDetail, getTI2026Match } from '../lib/ti2026-detail-builder';
import { isEWC2026Match, buildFullEWC2026MatchDetail, getEWC2026Match } from '../lib/ewc2026-detail-builder';
import { getDotaConstants, loadDotaConstants, DotaConstantsBundle } from '../lib/dota-constants-cache';
import { DEFAULT_FRIENDS } from '../data/friends';

export default function MatchDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const isTI = id ? isTI2026Match(id) : false;
  const isEWC = id ? isEWC2026Match(id) : false;
  const isProS = isTI || isEWC;
  const proMatchMeta = isTI ? getTI2026Match(id!) : (isEWC ? getEWC2026Match(id!) : undefined);

  const [friends, setFriends] = useState<any[]>(DEFAULT_FRIENDS);

  // 1. 如果是 S-Tier 职业比赛，直接同步就绪，杜绝全屏 Loading 旋转动画导致的整个页面突兀闪烁
  const [match, setMatch] = useState<MatchDetail | null>(() => {
    if (id) {
      if (isTI2026Match(id)) return buildFullTI2026MatchDetail(id);
      if (isEWC2026Match(id)) return buildFullEWC2026MatchDetail(id);
    }
    return null;
  });

  const [constants, setConstants] = useState<DotaConstantsBundle>(() => getDotaConstants());
  const [loading, setLoading] = useState<boolean>(() => !id || (!isProS && !match));

  // 录像深度解析状态 (针对 OpenDota 玩家比赛)
  const [isParsing, setIsParsing] = useState(false);
  const [parseStatus, setParseStatus] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      if (!id) return;

      // 如果是 TI2026 / EWC2026 比赛，数据在本地瞬间构造完成，无需任何等待
      if (isTI2026Match(id)) {
        const detail = buildFullTI2026MatchDetail(id);
        setMatch(detail);
        setLoading(false);
        loadDotaConstants().then(bundle => setConstants(bundle));
        return;
      }

      if (isEWC2026Match(id)) {
        const detail = buildFullEWC2026MatchDetail(id);
        setMatch(detail);
        setLoading(false);
        loadDotaConstants().then(bundle => setConstants(bundle));
        return;
      }

      setLoading(true);
      try {
        const [bundle, matchRes, friendsRes] = await Promise.all([
          loadDotaConstants(),
          axios.get(`/api/matches/${id}`),
          axios.get('/api/friends').catch(() => ({ data: DEFAULT_FRIENDS }))
        ]);
        setConstants(bundle);
        if (friendsRes.data && friendsRes.data.length > 0) {
          setFriends(friendsRes.data);
        }
        if (matchRes.data && matchRes.data.match_id) {
          setMatch(matchRes.data);
        }
      } catch (err) {
        console.error('加载比赛详情异常:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [id]);

  // 发起录像深度解析请求
  const handleRequestParse = async () => {
    if (!id || isParsing) return;
    setIsParsing(true);
    setParseStatus('正在向 OpenDota 请求录像深度解析...');

    try {
      const res = await axios.post(`/api/matches/${id}/request_parse`);
      if (res.data) {
        setParseStatus('请求已提交，正在等待解析队列处理（通常需 10-30 秒）...');
        setTimeout(async () => {
          try {
            const refreshed = await axios.get(`/api/matches/${id}`);
            if (refreshed.data && refreshed.data.players && refreshed.data.players.some((p: any) => p.gold_reasons)) {
              setMatch(refreshed.data);
              setParseStatus('解析数据已成功同步并更新！');
            }
          } catch (e) {}
          setIsParsing(false);
        }, 3500);
      } else {
        setParseStatus('已向解析队列发送请求');
        setIsParsing(false);
      }
    } catch (e) {
      setParseStatus('请求失败，稍后请重试');
      setIsParsing(false);
    }
  };

  if (loading && !match) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-slate-900 border-t-transparent mb-3" />
        <p className="text-sm font-bold text-slate-500">正在加载单场比赛深度战报...</p>
      </div>
    );
  }

  if (!match) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center">
        <div className="bg-white rounded-2xl border border-slate-200 p-10 max-w-md mx-auto shadow-xs">
          <Shield className="mx-auto text-slate-300 mb-3" size={40} />
          <h3 className="text-base font-bold text-slate-800">未找到比赛信息</h3>
          <p className="text-xs text-slate-400 mt-1">比赛编号 #{id} 可能尚未入库或解析中</p>
          <button
            onClick={() => navigate(-1)}
            className="mt-4 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer"
          >
            返回上一页
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-4 sm:py-8 space-y-5 sm:space-y-6">
      {/* 顶部导航与返回 */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 px-3.5 py-2 rounded-xl transition-all shadow-2xs hover:shadow-xs cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>返回上一页</span>
          </button>

          {isTI && (
            <span className="text-xs font-bold text-slate-500 hidden sm:inline">
              TI2026 官方正赛单场战报
            </span>
          )}
          {isEWC && (
            <span className="text-xs font-bold text-amber-600 hidden sm:inline">
              EWC 2026 电竞世界杯单场战报
            </span>
          )}
        </div>

        {/* 若属于 S-Tier 系列赛，提供跳转到所属系列赛对阵的入口 */}
        {proMatchMeta?.series_id && (
          <Link
            to={`/series/${proMatchMeta.series_id}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold transition-all shadow-2xs"
          >
            <Trophy size={13} className="text-amber-600" />
            <span>查看所属系列赛完整对决 (#{proMatchMeta.series_id})</span>
            <ChevronRight size={13} />
          </Link>
        )}
      </div>

      {/* 单场完整战报结构：包含大横幅、全员表格、伤害条、装备、魔晶、展开卡片 */}
      <MatchDetailView
        match={match}
        heroes={constants.heroes}
        itemsById={constants.itemsById}
        abilitiesById={constants.abilitiesById}
        friends={friends}
        showParseAction={!isProS}
        onParseRequest={handleRequestParse}
        isParsing={isParsing}
        parseStatus={parseStatus}
        gameTitle={proMatchMeta ? proMatchMeta.stage : undefined}
      />

      <Footer />
    </div>
  );
}
