/**
 * @file WardAnalysisPage.tsx
 * @description 选手全天梯/历史真假眼眼位偏好热力图分布分析页面
 * 包含 OpenDota [64, 192] 坐标系归一化映射算法、真眼/假眼图层切换、点位热度尺寸动态缩放
 */

import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'motion/react';
import { ChevronLeft, Eye, EyeOff, Info } from 'lucide-react';
import { cn } from '../lib/dota-utils';
import Footer from '../components/Footer';

/**
 * OpenDota 眼位热力数据接口
 * 格式形如：{ obs: { [x]: { [y]: count } }, sen: { [x]: { [y]: count } } }
 */
interface WardData {
  /** 假眼 (侦查守卫) 坐标与放置频次字典 */
  obs: Record<string, Record<string, number>>;
  /** 真眼 (岗哨守卫) 坐标与放置频次字典 */
  sen: Record<string, Record<string, number>>;
}

/**
 * 眼位热力图分析页面组件
 */
export default function WardAnalysisPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<WardData | null>(null);
  const [playerInfo, setPlayerInfo] = useState<any>(null);
  const [showObs, setShowObs] = useState(true);
  const [showSen, setShowSen] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);
        
        if (!id) {
          setError('未提供玩家 ID');
          setLoading(false);
          return;
        }

        // 并行拉取眼位分布和玩家资料
        const [wardRes, playerRes] = await Promise.all([
          axios.get(`/api/players/${id}/wardmap`).then(res => res.data).catch(err => {
            console.error('Wardmap API Error:', err);
            return { error: '无法获取眼位数据' };
          }),
          axios.get(`/api/players/${id}`).then(res => res.data).catch(err => {
            console.error('Player API Error:', err);
            return null;
          })
        ]);

        if (wardRes?.error) {
          setError(wardRes.error);
          setLoading(false);
          return;
        }

        // OpenDota 返回格式: { obs: { [x]: { [y]: count } }, sen: { ... } }
        if (wardRes) {
          setData(wardRes);
        }

        if (playerRes) {
          setPlayerInfo(playerRes);
        }
      } catch (error: any) {
        console.error('Failed to fetch ward data:', error);
        setError('加载点位数据时发生错误，请稍后重试');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [id]);

  /**
   * 渲染眼位热力光晕圆点
   * 坐标算法：
   * OpenDota 的 Dota2 地图坐标通常处于 [64, 192] 区间：
   * 64 代表地图左下角 (西南方向)，192 代表地图右上角 (东北方向)。
   * 1. normalizedX = (x - 64) / (192 - 64)
   * 2. normalizedY = (y - 64) / (192 - 64)
   * 3. CSS 绝对定位：left = normalizedX * 100%, top = (1 - normalizedY) * 100%
   */
  const renderWards = (wards: Record<string, Record<string, number>> | undefined, color: string, label: string) => {
    if (!wards) return null;
    const elements: React.ReactNode[] = [];
    
    const minCoord = 64;
    const maxCoord = 192;
    const range = maxCoord - minCoord; // 128

    Object.entries(wards).forEach(([xStr, yMap]) => {
      const x = parseInt(xStr, 10);
      Object.entries(yMap).forEach(([yStr, count]) => {
        const y = parseInt(yStr, 10);
        
        // 归一化为 0-1 比例
        const normalizedX = (x - minCoord) / range;
        const normalizedY = (y - minCoord) / range;

        // 转化为 CSS 容器定位百分比 (Y轴翻转)
        const left = normalizedX * 100;
        const top = (1 - normalizedY) * 100;

        elements.push(
          <motion.div
            key={`${label}-${x}-${y}`}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: 1 
            }}
            transition={{
              scale: { repeat: Infinity, duration: 2, ease: "easeInOut" }
            }}
            className={cn(
              "absolute rounded-full transform -translate-x-1/2 -translate-y-1/2 cursor-help z-20 transition-all hover:scale-125 border-2 border-white shadow-[0_0_8px_rgba(0,0,0,0.5)]",
              color.includes('yellow') ? "bg-yellow-400" : "bg-indigo-600"
            )}
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: `${Math.max(16, Math.min(30, count * 6))}px`,
              height: `${Math.max(16, Math.min(30, count * 6))}px`,
              boxShadow: `0 0 12px 2px ${color.includes('yellow') ? 'rgba(250, 204, 21, 0.6)' : 'rgba(79, 70, 229, 0.6)'}`
            }}
            title={`${label}: ${count} 次点位`}
          />
        );
      });
    });
    return elements;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-slate-900"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Info className="text-red-600" size={32} />
          </div>
          <h2 className="text-xl font-bold text-red-900 mb-2">获取数据失败</h2>
          <p className="text-red-600 mb-6 max-w-md mx-auto">
            {error}
          </p>
          <button 
            onClick={() => navigate(id ? `/${id}` : '/')}
            className="px-6 py-2 bg-slate-900 text-white rounded-lg font-bold hover:bg-slate-800 transition-colors"
          >
            返回首页
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-4 py-4 sm:py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-5 sm:mb-8">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button 
            onClick={() => navigate(id ? `/${id}` : '/')}
            className="p-1.5 sm:p-2 hover:bg-slate-100 rounded-full transition-colors shrink-0 cursor-pointer"
          >
            <ChevronLeft size={22} />
          </button>
          <div>
            <h1 className="text-lg sm:text-2xl font-bold text-slate-900">眼位高热点位图</h1>
            <p className="text-slate-500 font-medium text-xs sm:text-sm">
              <span className="text-slate-900 font-semibold">{playerInfo?.profile?.personaname || '未知玩家'}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <button
            onClick={() => setShowObs(!showObs)}
            className={cn(
              "flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-xl border transition-all text-xs sm:text-sm font-bold shrink-0 cursor-pointer",
              showObs 
                ? "bg-amber-50 border-amber-200 text-amber-900 shadow-xs" 
                : "bg-slate-50 border-slate-200 text-slate-400"
            )}
          >
            {showObs ? <Eye size={15} className="text-amber-700 shrink-0" /> : <EyeOff size={15} className="text-slate-400 shrink-0" />}
            <span>监察守卫 (黄眼)</span>
          </button>
          <button
            onClick={() => setShowSen(!showSen)}
            className={cn(
              "flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-xl border transition-all text-xs sm:text-sm font-bold shrink-0 cursor-pointer",
              showSen 
                ? "bg-blue-50 border-blue-200 text-blue-900 shadow-xs" 
                : "bg-slate-50 border-slate-200 text-slate-400"
            )}
          >
            {showSen ? <Eye size={15} className="text-blue-700 shrink-0" /> : <EyeOff size={15} className="text-slate-400 shrink-0" />}
            <span>岗哨守卫 (蓝眼)</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        <div className="lg:col-span-2">
          <div className="relative aspect-square bg-slate-100 rounded-2xl overflow-hidden border-2 sm:border-4 border-white shadow-md sm:shadow-xl group">
             {/* Map Background */}
             <img 
               src="https://honyar.oss-cn-hangzhou.aliyuncs.com/hyaj/2026/04/7937c3cfd3214db5b80dadf56c694293.png" 
               alt="Dota 2 Map"
               className="w-full h-full object-cover scale-[1.18] opacity-100 select-none pointer-events-none brightness-[0.95]"
               referrerPolicy="no-referrer"
             />
             
             {/* Wards Layer */}
             <div className="absolute inset-0">
               {showObs && renderWards(data?.obs, "bg-yellow-400", "监察守卫")}
               {showSen && renderWards(data?.sen, "bg-purple-500", "岗哨守卫")}
               {Object.keys(data?.obs || {}).length === 0 && Object.keys(data?.sen || {}).length === 0 && (
                 <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center text-white">
                   <EyeOff size={36} className="text-amber-400 mb-2 opacity-80" />
                   <p className="font-bold text-sm">暂无公开眼位数据</p>
                   <p className="text-xs text-white/70 mt-1 max-w-xs">该玩家尚未公开比赛数据或近期无解析对局的插眼记录</p>
                 </div>
               )}
             </div>
          </div>
        </div>

        <div className="space-y-4 sm:space-y-6">
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-100 shadow-sm">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Info size={16} />
              分析说明
            </h3>
            <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
              <p>
                热力图展示了玩家在最近比赛中放置眼位的分布情况。圆圈的大小和透明度代表了该位置插眼的频率。
              </p>
              <div className="pt-2">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <span className="font-medium text-slate-800">监察守卫 (Observer)</span>
                </div>
                <p className="text-xs text-slate-400 ml-6">提供大范围视野，关键的高地和野区点位通常分布较密。</p>
              </div>
              <div className="pt-2">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-3 h-3 rounded-full bg-purple-500" />
                  <span className="font-medium text-slate-800">岗哨守卫 (Sentry)</span>
                </div>
                <p className="text-xs text-slate-400 ml-6">用于反眼和侦测隐身单位，常出现在黄眼易发生冲突的区域。</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl text-white shadow-xl">
             <h4 className="text-xs font-bold text-white/50 uppercase tracking-widest mb-3">战术贴士</h4>
             <p className="text-xs text-white/80 leading-relaxed italic">
                "优秀的眼位不仅能提供视野，还能诱导敌方的反眼心理。尝试在非传统点位插眼，往往能获得意想不到的战略优势。"
             </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
