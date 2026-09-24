/**
 * @file dota-constants-cache.ts
 * @description Dota 2 全局常量单例缓存库
 * 杜绝页面每次挂载时重复向 /api/constants/* 发起 4 个网络请求，
 * 并提供同步初始值与单批次更新，彻底消除页面闪烁与图片重载抖动。
 */

import axios from 'axios';
import { DOTA_HEROES_DICT } from './dota-heroes-zh';
import { DOTA_ITEMS_MAP } from './dota-items';

export interface DotaConstantsBundle {
  heroes: Record<string | number, any>;
  items: Record<string | number, any>;
  abilities: Record<string, any>;
  abilityIds: Record<string | number, string>;
  itemsById: Record<string | number, any>;
  abilitiesById: Record<string | number, any>;
}

// 模块级单例缓存
let cachedBundle: DotaConstantsBundle | null = null;
let fetchPromise: Promise<DotaConstantsBundle> | null = null;

// 从内置常量生成初始兜底字典 (零网络延迟，首帧立即可用)
function createInitialBundle(): DotaConstantsBundle {
  const initialItemsById: Record<string | number, any> = {};
  Object.entries(DOTA_ITEMS_MAP).forEach(([id, meta]) => {
    const numId = Number(id);
    if (!numId || numId <= 0 || meta.code === 'ability_base') return;
    initialItemsById[numId] = {
      id: numId,
      name: meta.code,
      dname: meta.zhName || meta.name,
      img: meta.code,
    };
  });

  return {
    heroes: DOTA_HEROES_DICT,
    items: {},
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
  if (cachedBundle && Object.keys(cachedBundle.items).length > 0) {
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
      const items = itemsRes.status === 'fulfilled' && itemsRes.value.data ? itemsRes.value.data : {};
      const abilities = abilitiesRes.status === 'fulfilled' && abilitiesRes.value.data ? abilitiesRes.value.data : {};
      const abilityIds = abilityIdsRes.status === 'fulfilled' && abilityIdsRes.value.data ? abilityIdsRes.value.data : {};

      // 构建 itemsById 映射 (优先保留内置规范名称，兼容 API)
      const itemsById: Record<string | number, any> = { ...(cachedBundle?.itemsById || {}) };
      if (items && typeof items === 'object') {
        Object.values(items).forEach((item: any) => {
          const numId = Number(item?.id);
          if (item && numId && numId > 0 && item.name !== 'ability_base') {
            const existing = itemsById[numId];
            itemsById[numId] = {
              ...item,
              id: numId,
              dname: existing?.dname || item.dname || item.name,
              img: existing?.img || item.img,
            };
          }
        });
      }
      delete itemsById[0];
      delete itemsById['0'];
      delete itemsById['ability_base'];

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
