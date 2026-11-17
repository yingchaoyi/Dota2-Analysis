import fs from 'fs';
import path from 'path';

export interface SyncStatus {
  lastSyncTime: number | null;
  lastSyncFormatted: string | null;
  isSyncing: boolean;
  syncProgress?: string;
  totalKeys: number;
  playersCount: number;
  autoSyncIntervalMinutes: number;
}

interface CacheRecord {
  key: string;
  data: any;
  updatedAt: number;
  expiresAt: number;
}

class DatabaseManager {
  private dataDir: string;
  private dbFilePath: string;
  private cache: Map<string, CacheRecord>;
  private isSyncing: boolean = false;
  private syncProgress: string = '';
  private lastSyncTime: number | null = null;
  private autoSyncIntervalMinutes: number = 30; // 30 分钟定时自动同步
  private saveTimeout: NodeJS.Timeout | null = null;
  private autoSyncTimer: NodeJS.Timeout | null = null;

  constructor() {
    this.dataDir = path.join(process.cwd(), 'data');
    this.dbFilePath = path.join(this.dataDir, 'app_database.json');
    this.cache = new Map();
    this.init();
  }

  private init() {
    try {
      if (!fs.existsSync(this.dataDir)) {
        fs.mkdirSync(this.dataDir, { recursive: true });
      }

      if (fs.existsSync(this.dbFilePath)) {
        const raw = fs.readFileSync(this.dbFilePath, 'utf-8');
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          if (parsed.lastSyncTime) {
            this.lastSyncTime = parsed.lastSyncTime;
          }
          if (Array.isArray(parsed.records)) {
            for (const r of parsed.records) {
              if (r && r.key) {
                this.cache.set(r.key, r);
              }
            }
          }
        }
      }
    } catch (err) {
      console.warn('Failed to load local database, initializing fresh store:', err);
    }
  }

  private scheduleSave() {
    if (this.saveTimeout) {
      return;
    }
    this.saveTimeout = setTimeout(() => {
      this.saveTimeout = null;
      this.persistToDisk();
    }, 1500);
  }

  public persistToDisk() {
    try {
      const records: CacheRecord[] = Array.from(this.cache.values());
      const payload = {
        version: '1.0',
        lastSyncTime: this.lastSyncTime,
        recordsCount: records.length,
        updatedAt: Date.now(),
        records,
      };
      if (!fs.existsSync(this.dataDir)) {
        fs.mkdirSync(this.dataDir, { recursive: true });
      }
      const tmpFile = `${this.dbFilePath}.tmp`;
      fs.writeFileSync(tmpFile, JSON.stringify(payload), 'utf-8');
      fs.renameSync(tmpFile, this.dbFilePath);
    } catch (err) {
      console.error('Failed to persist database to disk:', err);
    }
  }

  public getAllRecords(): CacheRecord[] {
    return Array.from(this.cache.values());
  }

  public get<T>(key: string): T | null {
    const rec = this.cache.get(key);
    if (!rec) return null;
    return rec.data as T;
  }

  public has(key: string): boolean {
    return this.cache.has(key);
  }

  public set(key: string, data: any, ttlMs: number = 3600000) {
    const now = Date.now();
    this.cache.set(key, {
      key,
      data,
      updatedAt: now,
      expiresAt: now + ttlMs,
    });
    this.scheduleSave();
  }

  public delete(key: string) {
    this.cache.delete(key);
    this.scheduleSave();
  }

  public getSyncStatus(): SyncStatus {
    const records = Array.from(this.cache.keys());
    const playersKeys = records.filter(k => k.startsWith('player_info_') || k.startsWith('od_https://api.opendota.com/api/players/'));

    return {
      lastSyncTime: this.lastSyncTime,
      lastSyncFormatted: this.lastSyncTime
        ? new Date(this.lastSyncTime).toLocaleString('zh-CN', { hour12: false })
        : null,
      isSyncing: this.isSyncing,
      syncProgress: this.syncProgress,
      totalKeys: this.cache.size,
      playersCount: playersKeys.length,
      autoSyncIntervalMinutes: this.autoSyncIntervalMinutes,
    };
  }

  public setSyncState(isSyncing: boolean, progress: string = '') {
    this.isSyncing = isSyncing;
    this.syncProgress = progress;
    if (!isSyncing) {
      this.lastSyncTime = Date.now();
      this.persistToDisk();
    }
  }

  public getIsSyncing(): boolean {
    return this.isSyncing;
  }

  public startAutoSync(syncFn: () => Promise<void>) {
    if (this.autoSyncTimer) {
      clearInterval(this.autoSyncTimer);
    }

    // 默认每 30 分钟自动执行增量更新
    const intervalMs = this.autoSyncIntervalMinutes * 60 * 1000;
    this.autoSyncTimer = setInterval(async () => {
      if (!this.isSyncing) {
        console.log(`[Auto-Sync] Starting scheduled database update (${new Date().toISOString()})...`);
        try {
          await syncFn();
          console.log(`[Auto-Sync] Scheduled database update completed successfully.`);
        } catch (err) {
          console.error(`[Auto-Sync] Scheduled update failed:`, err);
        }
      }
    }, intervalMs);

    // 服务端启动 15 秒后，若数据库从未同步过，可执行一次静默后台初始同步
    setTimeout(async () => {
      if (!this.lastSyncTime && !this.isSyncing) {
        console.log('[Initial-Sync] Initializing local database cache for squad members...');
        try {
          await syncFn();
        } catch (err) {
          console.warn('[Initial-Sync] Initial sync notice:', err);
        }
      }
    }, 15000);
  }
}

export const dbManager = new DatabaseManager();
