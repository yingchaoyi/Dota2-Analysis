/**
 * @file dota-constants-cache.ts
 * @description Dota 2 全局常量单例缓存库
 * 杜绝页面每次挂载时重复向 /api/constants/* 发起 4 个网络请求，
 * 并提供同步初始值与单批次更新，彻底消除页面闪烁与图片重载抖动。
 */

import axios from 'axios';
import { DOTA_HEROES_DICT } from './dota-heroes-zh';
import { DOTA_ITEMS_MAP } from './dota-items';
import { ITEM_ZH_NAMES_BY_CODE, getCleanComponents } from './dota-items-i18n';
import { NEUTRAL_ITEM_TIER_BY_CODE, REMOVED_OR_LEGACY_ITEM_CODES } from './dota-shop-layout';

export interface DotaConstantsBundle {
  heroes: Record<string | number, any>;
  items: Record<string, any>;
  abilities: Record<string, any>;
  abilityIds: Record<string | number, string>;
  itemsById: Record<string | number, any>;
  abilitiesById: Record<string | number, any>;
}

// 模块级单例缓存
let cachedBundle: DotaConstantsBundle | null = null;
let fetchPromise: Promise<DotaConstantsBundle> | null = null;

function resolveZhName(code: string, metaZh?: string, metaEn?: string): string | undefined {
  if (code && ITEM_ZH_NAMES_BY_CODE[code]) {
    return ITEM_ZH_NAMES_BY_CODE[code];
  }
  if (metaZh && metaZh !== metaEn) {
    return metaZh;
  }
  return undefined;
}

// 从内置常量生成初始兜底字典 (零网络延迟，首帧立即可用)
function createInitialBundle(): DotaConstantsBundle {
  const initialItems: Record<string, any> = {};
  const initialItemsById: Record<string | number, any> = {};

  Object.entries(DOTA_ITEMS_MAP).forEach(([id, meta]) => {
    const numId = Number(id);
    if (!numId || numId <= 0 || meta.code === 'ability_base') return;
    const zhName = resolveZhName(meta.code, meta.zhName, meta.name);
    const entry = {
      id: numId,
      key: meta.code,
      name: meta.code,
      enName: meta.name,
      zhName: zhName || meta.name,
      dname: zhName || meta.name,
      img: meta.code,
    };
    initialItemsById[numId] = entry;
    if (meta.code && !initialItems[meta.code]) {
      initialItems[meta.code] = entry;
    }
  });

  return {
    heroes: DOTA_HEROES_DICT,
    items: initialItems,
    abilities: {},
    abilityIds: {},
    itemsById: initialItemsById,
    abilitiesById: {},
  };
}

/**
 * 同步获取当前已缓存的常量数据 (如果尚未拉取，返回完备的内置中文兜底，绝不为空)
 */
export function getDotaConstants(): DotaConstantsBundle {
  if (!cachedBundle) {
    cachedBundle = createInitialBundle();
  }
  return cachedBundle;
}

/**
 * 异步拉取官方常量字典并更新缓存 (单例 Promise，全应用共用，拉取成功后永不重复请求)
 */
export async function loadDotaConstants(): Promise<DotaConstantsBundle> {
  if (cachedBundle && cachedBundle.items && Object.values(cachedBundle.items).some((i: any) => i && i.cost !== undefined)) {
    return cachedBundle;
  }

  if (fetchPromise) {
    return fetchPromise;
  }

  fetchPromise = (async () => {
    try {
      const [heroesRes, itemsRes, abilitiesRes, abilityIdsRes] = await Promise.allSettled([
        axios.get('/api/constants/heroes'),
        axios.get('/api/constants/items'),
        axios.get('/api/constants/abilities'),
        axios.get('/api/constants/ability_ids'),
      ]);

      const heroes = heroesRes.status === 'fulfilled' && heroesRes.value.data ? heroesRes.value.data : (cachedBundle?.heroes || DOTA_HEROES_DICT);
      const rawItems = itemsRes.status === 'fulfilled' && itemsRes.value.data ? itemsRes.value.data : {};
      const abilities = abilitiesRes.status === 'fulfilled' && abilitiesRes.value.data ? abilitiesRes.value.data : {};
      const abilityIds = abilityIdsRes.status === 'fulfilled' && abilityIdsRes.value.data ? abilityIdsRes.value.data : {};

      // 1. 预计算反向“可合成装备 (buildsInto)”图谱 (仅包含 7.42 现役可合成装备，排除已移除旧装)
      const buildsIntoMap: Record<string, string[]> = {};
      if (rawItems && typeof rawItems === 'object') {
        Object.entries(rawItems).forEach(([slug, item]: [string, any]) => {
          if (
            !item ||
            slug.startsWith('recipe_') ||
            slug === 'ability_base' ||
            REMOVED_OR_LEGACY_ITEM_CODES.has(slug)
          ) {
            return;
          }
          const cleanComps = getCleanComponents(item.components);
          const uniqueComps = Array.from(new Set(cleanComps));
          uniqueComps.forEach((compSlug) => {
            if (!buildsIntoMap[compSlug]) {
              buildsIntoMap[compSlug] = [];
            }
            if (!buildsIntoMap[compSlug].includes(slug)) {
              buildsIntoMap[compSlug].push(slug);
            }
          });
        });
      }

      // 2. 构建规范化 items (slug 索引) 与 itemsById (数字 ID 索引)
      const items: Record<string, any> = { ...(cachedBundle?.items || {}) };
      const itemsById: Record<string | number, any> = { ...(cachedBundle?.itemsById || {}) };

      if (rawItems && typeof rawItems === 'object') {
        Object.entries(rawItems).forEach(([slug, item]: [string, any]) => {
          if (!item || slug === 'ability_base' || item.name === 'ability_base') return;
          const numId = Number(item?.id);
          const existingById = numId ? itemsById[numId] : undefined;
          const mapMeta = numId ? DOTA_ITEMS_MAP[numId] : undefined;
          const enName = item.dname || mapMeta?.name || existingById?.enName || slug.replace(/_/g, ' ');
          const zhName = resolveZhName(slug, item.valveZhName || mapMeta?.zhName, enName);
          const resolvedTier =
            typeof item.tier === 'number' && item.tier >= 1 && item.tier <= 4
              ? item.tier
              : NEUTRAL_ITEM_TIER_BY_CODE[slug] ?? undefined;

          const normalizedItem = {
            ...item,
            id: numId || item.id,
            key: slug,
            name: slug,
            enName,
            zhName: zhName || enName,
            dname: zhName || enName,
            tier: resolvedTier,
            img: item.img || existingById?.img || slug,
            components: getCleanComponents(item.components),
            buildsInto: buildsIntoMap[slug] || [],
          };

          items[slug] = normalizedItem;
          if (numId && numId > 0) {
            itemsById[numId] = normalizedItem;
          }
        });
      }
      delete itemsById[0];
      delete itemsById['0'];
      delete itemsById['ability_base'];
      delete items['ability_base'];

      // 构建 abilitiesById 映射
      const abilitiesById: Record<string | number, any> = {};
      if (abilityIds && abilities) {
        Object.entries(abilityIds).forEach(([skillId, name]) => {
          const abilityName = name as string;
          const abilityDetail = (abilities as any)[abilityName];
          const numId = Number(skillId);

          const isAttributeBonus =
            abilityName === 'special_bonus_attributes' ||
            abilityName === 'attribute_bonus' ||
            abilityName === 'invoker_attribute_bonus' ||
            numId === 730 ||
            numId === 5002 ||
            numId === 5690;

          const isTalent =
            !isAttributeBonus &&
            (abilityName.startsWith('special_bonus_') ||
              abilityName.startsWith('talent_') ||
              abilityName.includes('_talent_'));

          abilitiesById[skillId] = {
            id: numId,
            name: abilityName,
            dname: abilityDetail?.dname || (isAttributeBonus ? '+2 全属性 (属性点)' : abilityName.replace(/_/g, ' ')),
            img: abilityDetail?.img || `/apps/dota2/images/dota_react/abilities/${abilityName}.png`,
            isTalent,
            isAttributeBonus,
            behavior: abilityDetail?.behavior,
            desc: abilityDetail?.desc,
          };
        });
      }

      cachedBundle = {
        heroes,
        items,
        abilities,
        abilityIds,
        itemsById,
        abilitiesById,
      };

      return cachedBundle;
    } catch (e) {
      console.warn('加载 Dota 常量异常，使用内置中文常量兜底:', e);
      if (!cachedBundle) {
        cachedBundle = createInitialBundle();
      }
      return cachedBundle;
    } finally {
      fetchPromise = null;
    }
  })();

  return fetchPromise;
}

/**
 * 统一根据数字 ID 或英文 slug 查找装备详情
 */
export function resolveItemByKeyOrId(bundle: DotaConstantsBundle, keyOrId: string | number | undefined): any | null {
  if (!keyOrId && keyOrId !== 0) return null;
  const raw = String(keyOrId).trim();
  if (!raw || raw === '0' || raw === 'ability_base') return null;

  // 1. 直接匹配 slug
  if (bundle.items && bundle.items[raw]) {
    return bundle.items[raw];
  }

  // 2. 数字 ID 匹配
  const num = Number(raw);
  if (!isNaN(num) && num > 0 && bundle.itemsById && bundle.itemsById[num]) {
    const item = bundle.itemsById[num];
    if (item.key && bundle.items?.[item.key]) {
      return bundle.items[item.key];
    }
    return item;
  }

  // 3. 小写归一化匹配
  const lower = raw.toLowerCase();
  if (bundle.items && bundle.items[lower]) {
    return bundle.items[lower];
  }

  // 4. 从 DOTA_ITEMS_MAP 查找 code
  if (!isNaN(num) && num > 0 && DOTA_ITEMS_MAP[num]?.code) {
    const code = DOTA_ITEMS_MAP[num].code;
    if (bundle.items?.[code]) return bundle.items[code];
  }

  return null;
}

export interface ZhItemLocalization {
  id: number;
  name: string;
  name_loc: string;
  abilities: Array<{ type: string; title: string; description: string }>;
  hints: string[];
  notes: string[];
  lore: string;
  shard: string;
  scepter: string;
  specialValueLabels: Record<string, string>;
}

const zhItemCache = new Map<string, ZhItemLocalization | null>();
const zhItemPromiseCache = new Map<string, Promise<ZhItemLocalization | null>>();

export function getCachedItemZhLocalization(idOrSlug?: string | number): ZhItemLocalization | null | undefined {
  if (!idOrSlug && idOrSlug !== 0) return undefined;
  return zhItemCache.get(String(idOrSlug).trim().toLowerCase());
}

/**
 * 异步拉取单个物品的 Dota 2 官方简体中文技能/机制/背景详情 (内存 + SQLite 双重缓存)
 */
export async function loadItemZhLocalization(
  slugOrId: string | number,
  numericIdHint?: number
): Promise<ZhItemLocalization | null> {
  const key = String(slugOrId || '').trim().toLowerCase();
  if (!key) return null;

  if (zhItemCache.has(key)) {
    return zhItemCache.get(key) ?? null;
  }

  const hintKey = numericIdHint ? String(numericIdHint) : '';
  if (hintKey && zhItemCache.has(hintKey)) {
    return zhItemCache.get(hintKey) ?? null;
  }

  if (zhItemPromiseCache.has(key)) {
    return zhItemPromiseCache.get(key)!;
  }

  const reqPromise = (async () => {
    try {
      const target = encodeURIComponent(String(slugOrId));
      const query = numericIdHint && numericIdHint > 0 ? `?id=${numericIdHint}` : '';
      const res = await axios.get(`/api/constants/item_zh/${target}${query}`, { timeout: 6000 });
      const data: ZhItemLocalization | null = res.data || null;
      zhItemCache.set(key, data);
      if (hintKey) zhItemCache.set(hintKey, data);
      if (data?.id) zhItemCache.set(String(data.id), data);
      return data;
    } catch {
      zhItemCache.set(key, null);
      return null;
    } finally {
      zhItemPromiseCache.delete(key);
    }
  })();

  zhItemPromiseCache.set(key, reqPromise);
  return reqPromise;
}
