import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { RefreshCw, Database, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { cn } from '../lib/dota-utils';

export interface SyncStatus {
  lastSyncTime: number | null;
  lastSyncFormatted: string | null;
  isSyncing: boolean;
  syncProgress?: string;
  totalKeys: number;
  playersCount: number;
  autoSyncIntervalMinutes: number;
}

interface DataSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  status: SyncStatus | null;
  onSync: () => Promise<void>;
  isSyncing: boolean;
}

export function DataSyncModal({ isOpen, onClose, status, onSync, isSyncing }: DataSyncModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
              <Database size={18} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-800">数据持久化与实时同步</h3>
              <p className="text-[11px] text-slate-500">接口数据入库保障 · 节约 API 请求</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer text-xs"
          >
            ✕
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3.5 space-y-2 text-xs text-slate-600">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 flex items-center gap-1.5">
                <Clock size={13} className="text-slate-400" />
                上次入库更新时间：
              </span>
              <span className="font-semibold text-slate-800 font-mono">
                {status?.lastSyncFormatted || '尚未执行全量入库'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 flex items-center gap-1.5">
                <Database size={13} className="text-slate-400" />
                本地库已缓存记录：
              </span>
              <span className="font-semibold text-slate-800 font-mono">
                {status?.totalKeys || 0} 条键值
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-emerald-500" />
                后台定时自动更新：
              </span>
              <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                每 {status?.autoSyncIntervalMinutes || 30} 分钟自动同步
              </span>
            </div>
          </div>

          <div className="text-xs text-slate-500 leading-relaxed bg-blue-50/60 border border-blue-100/80 rounded-xl p-3">
            <div className="font-semibold text-blue-900 mb-1 flex items-center gap-1.5">
              <span>💡 数据库缓存机制说明：</span>
            </div>
            <ul className="list-disc list-inside space-y-1 text-blue-800/90 text-[11px]">
              <li>日常访问直接读取本地数据库，页面秒开且零消耗 API 请求数。</li>
              <li>后台服务每 30 分钟定时静默从官方接口更新最新对局与胜率。</li>
              <li>打完新比赛后，可随时点击下方按钮进行一键即时同步拉取。</li>
            </ul>
          </div>

          {isSyncing && status?.syncProgress && (
            <div className="bg-amber-50 border border-amber-200 text-amber-800 text-xs p-3 rounded-xl flex items-center gap-2">
              <RefreshCw size={14} className="animate-spin text-amber-600 shrink-0" />
              <span className="truncate">{status.syncProgress}</span>
            </div>
          )}

          <div className="flex items-center gap-2 pt-2">
            <button
              onClick={onClose}
              className="flex-1 py-2 px-3 text-xs font-semibold text-slate-600 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
            >
              关闭
            </button>
            <button
              onClick={onSync}
              disabled={isSyncing}
              className={cn(
                "flex-2 py-2 px-4 text-xs font-bold rounded-xl transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer text-white",
                isSyncing 
                  ? "bg-slate-400 cursor-not-allowed" 
                  : "bg-emerald-600 hover:bg-emerald-500 active:scale-98"
              )}
            >
              <RefreshCw size={13} className={cn(isSyncing && "animate-spin")} />
              <span>{isSyncing ? '正在拉取接口数据入库...' : '立即同步最新数据'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SyncDataButton({ className }: { className?: string }) {
  const [status, setStatus] = useState<SyncStatus | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isTriggering, setIsTriggering] = useState(false);

  const fetchStatus = async () => {
    try {
      const res = await axios.get<SyncStatus>('/api/database/status');
      setStatus(res.data);
    } catch (e) {
      // ignore
    }
  };

  useEffect(() => {
    fetchStatus();
    // 轮询同步状态（每 5 秒刷新一次）
    const timer = setInterval(fetchStatus, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleSync = async () => {
    setIsTriggering(true);
    try {
      await axios.post('/api/database/sync');
      fetchStatus();
    } catch (e) {
      console.error('Trigger sync error:', e);
    } finally {
      setIsTriggering(false);
    }
  };

  const isSyncing = Boolean(status?.isSyncing || isTriggering);

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        className={cn(
          "inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-2xs border shrink-0 cursor-pointer",
          isSyncing 
            ? "bg-amber-50 border-amber-300 text-amber-700 animate-pulse" 
            : "bg-emerald-50 hover:bg-emerald-100/80 border-emerald-200 text-emerald-800",
          className
        )}
        title={status?.lastSyncFormatted ? `上次同步：${status.lastSyncFormatted}` : '点击管理数据库同步'}
      >
        <RefreshCw size={13} className={cn("shrink-0", isSyncing ? "animate-spin text-amber-600" : "text-emerald-600")} />
        <span className="hidden sm:inline">
          {isSyncing ? '正在入库...' : '同步数据'}
        </span>
        <span className="sm:hidden inline">
          {isSyncing ? '同步中' : '同步'}
        </span>
      </button>

      <DataSyncModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        status={status}
        onSync={handleSync}
        isSyncing={isSyncing}
      />
    </>
  );
}
