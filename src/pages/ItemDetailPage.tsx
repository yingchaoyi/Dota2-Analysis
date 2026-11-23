import React, { useEffect, useMemo, useState, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Coins,
  Clock,
  Droplets,
  Heart,
  Search,
  X,
  Hammer,
  GitBranch,
  BookOpen,
  FileText,
  Sparkles,
  Shield,
  Package,
  LayoutGrid,
  ChevronRight,
  ScrollText,
  Lightbulb,
} from 'lucide-react';
import {
  getDotaConstants,
  loadDotaConstants,
  resolveItemByKeyOrId,
  DotaConstantsBundle,
  loadItemZhLocalization,
  getCachedItemZhLocalization,
  ZhItemLocalization,
} from '../lib/dota-constants-cache';
import {
  getLocalizedItemName,
  getItemSubtitle,
  translateQuality,
  translateAbilityType,
  formatBehaviors,
  formatItemAttributes,
  formatResourceValue,
  getCleanComponents,
  computeRecipeCost,
} from '../lib/dota-items-i18n';
import {
  CURRENT_DOTA_PATCH,
  SHOP_BASICS_SECTIONS,
  SHOP_UPGRADES_SECTIONS,
  NEUTRAL_TIER_META,
  SHOP_SPECIAL_DROPS_SECTION,
  SECRET_SHOP_CODES,
  REMOVED_OR_LEGACY_ITEM_CODES,
  ShopSubSection,
} from '../lib/dota-shop-layout';
import { cn, getItemImageUrl } from '../lib/dota-utils';
import { useAppSettings } from '../context/AppSettingsContext';

type MobileShopTab = 'basics' | 'upgrades' | 'neutral';

function ItemThumb({
  src,
  alt,
  className,
  iconSize = 20,
}: {
  src: string;
  alt: string;
  className?: string;
  iconSize?: number;
}) {
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setErrored(false);
  }, [src]);

  if (!src || errored) {
    return (
      <div
        className={cn(
          'flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500',
          className
        )}
      >
        <Package size={iconSize} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setErrored(true)}
    />
  );
}

export default function ItemDetailPage() {
  const { itemKey } = useParams<{ itemKey?: string }>();
  const navigate = useNavigate();
  const { language, t } = useAppSettings();

  const [bundle, setBundle] = useState<DotaConstantsBundle>(() => getDotaConstants());
  const [loading, setLoading] = useState<boolean>(() => {
    const cur = getDotaConstants();
    return !Object.values(cur.items || {}).some((i: any) => i && i.cost !== undefined);
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [catalogExpanded, setCatalogExpanded] = useState<boolean>(!itemKey);
  const [mobileShopTab, setMobileShopTab] = useState<MobileShopTab>('basics');
  const [hoveredShopItem, setHoveredShopItem] = useState<any | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [zhLocState, setZhLocState] = useState<{ itemKey: string; data: ZhItemLocalization | null } | null>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // 1. Hydrate Dota Constants on mount
  useEffect(() => {
    let active = true;
    loadDotaConstants().then((loaded) => {
      if (active) {
        setBundle(loaded);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  // Sync catalog open state when switching between /items and /item/:itemKey
  useEffect(() => {
    if (!itemKey) {
      setCatalogExpanded(true);
    } else {
      setDropdownOpen(false);
    }
  }, [itemKey]);

  // Close search dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // 2. Resolve current selected item
  const currentItem = useMemo(() => {
    if (!itemKey) return null;
    return resolveItemByKeyOrId(bundle, itemKey);
  }, [bundle, itemKey]);

  // 2b. Fetch official Dota 2 Simplified Chinese item localization when needed
  useEffect(() => {
    if (!currentItem || language !== 'zh') return;
    const targetKey = String(currentItem.key || currentItem.name || currentItem.id || '');
    if (!targetKey) return;

    const cached =
      getCachedItemZhLocalization(currentItem.id) ??
      getCachedItemZhLocalization(targetKey);
    if (cached !== undefined) {
      setZhLocState({ itemKey: targetKey, data: cached });
      return;
    }

    let active = true;
    loadItemZhLocalization(targetKey, Number(currentItem.id) || undefined).then((data) => {
      if (active) {
        setZhLocState({ itemKey: targetKey, data });
      }
    });
    return () => {
      active = false;
    };
  }, [currentItem, language]);

  // 3. Build deduplicated flat list for instant search dropdown
  const allCatalogItems = useMemo(() => {
    const allEntries = Object.values(bundle.items || {});
    const deduped = new Map<string, any>();

    allEntries.forEach((item: any) => {
      if (!item) return;
      const key = String(item.key || item.name || '').trim();
      if (!key || key === 'ability_base' || key.startsWith('recipe_')) return;
      if (!deduped.has(key)) {
        deduped.set(key, item);
      }
    });

    return Array.from(deduped.values()).sort((a, b) => {
      const costDiff = (Number(b.cost) || 0) - (Number(a.cost) || 0);
      if (costDiff !== 0) return costDiff;
      return String(a.enName || a.dname || '').localeCompare(String(b.enName || b.dname || ''));
    });
  }, [bundle]);

  const itemMatchesQuery = (item: any, qLower: string): boolean => {
    if (!qLower) return true;
    const zh = getLocalizedItemName(item, 'zh').toLowerCase();
    const en = getLocalizedItemName(item, 'en').toLowerCase();
    const code = String(item.key || item.name || '').toLowerCase();
    const idStr = String(item.id || '');
    return zh.includes(qLower) || en.includes(qLower) || code.includes(qLower) || idStr === qLower;
  };

  const quickSearchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return allCatalogItems.filter((item) => itemMatchesQuery(item, q)).slice(0, 14);
  }, [allCatalogItems, searchQuery]);

  // Helper to resolve shop sections to actual items
  const resolveSectionItems = (slugs: string[]) => {
    return slugs
      .map((slug) => bundle.items?.[slug] || resolveItemByKeyOrId(bundle, slug))
      .filter((item) => Boolean(item && (item.key || item.name || item.id)));
  };

  // 4. Build 7.42 Neutral Items grouped by Tier 1-4 directly from official 7.42 pool order
  const neutralTierSections = useMemo(() => {
    return NEUTRAL_TIER_META.map((meta) => ({
      ...meta,
      items: resolveSectionItems(meta.items),
    }));
  }, [bundle]);

  const specialDropItems = useMemo(() => {
    return resolveSectionItems(SHOP_SPECIAL_DROPS_SECTION.items);
  }, [bundle]);

  // Search match counts per mobile shop tab
  const searchCountsByTab = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { basics: 0, upgrades: 0, neutral: 0 };

    const countInSections = (sections: ShopSubSection[]) =>
      sections.reduce(
        (acc, sec) => acc + resolveSectionItems(sec.items).filter((i) => itemMatchesQuery(i, q)).length,
        0
      );

    const neutralCount =
      neutralTierSections.reduce(
        (acc, tierSec) => acc + tierSec.items.filter((i) => itemMatchesQuery(i, q)).length,
        0
      ) + specialDropItems.filter((i) => itemMatchesQuery(i, q)).length;

    return {
      basics: countInSections(SHOP_BASICS_SECTIONS),
      upgrades: countInSections(SHOP_UPGRADES_SECTIONS),
      neutral: neutralCount,
    };
  }, [searchQuery, bundle, neutralTierSections, specialDropItems]);

  // 5. Compute current item crafting tree & bilingual details
  const itemDetails = useMemo(() => {
    if (!currentItem) return null;

    const currentLookupKey = String(currentItem.key || currentItem.name || currentItem.id || '');
    const activeZh =
      language === 'zh'
        ? (zhLocState && zhLocState.itemKey === currentLookupKey
            ? zhLocState.data
            : (getCachedItemZhLocalization(currentItem.id) ?? getCachedItemZhLocalization(currentLookupKey) ?? null))
        : null;

    const primaryName = getLocalizedItemName(currentItem, language);
    const subtitle = getItemSubtitle(currentItem, language);
    const qualityMeta = translateQuality(currentItem.qual, currentItem.tier, language);
    const behaviors = formatBehaviors(currentItem.behavior, language);
    const { primaryStats, mechanicParams } = formatItemAttributes(
      currentItem.attrib,
      language,
      activeZh?.specialValueLabels
    );

    const cdText = formatResourceValue(currentItem.cd);
    const mcText = formatResourceValue(currentItem.mc);
    const hcText = formatResourceValue(currentItem.hc);

    const cleanCompSlugs = getCleanComponents(currentItem.components);
    const compGroups: Array<{ slug: string; count: number; item: any }> = [];
    cleanCompSlugs.forEach((slug) => {
      const existing = compGroups.find((g) => g.slug === slug);
      if (existing) {
        existing.count += 1;
      } else {
        compGroups.push({
          slug,
          count: 1,
          item: bundle.items?.[slug] || { key: slug, name: slug, dname: slug.replace(/_/g, ' ') },
        });
      }
    });

    const recipeCost = computeRecipeCost(currentItem, bundle.items || {});
    const buildsIntoItems = Array.isArray(currentItem.buildsInto)
      ? currentItem.buildsInto
          .map((slug: string) => bundle.items?.[slug])
          .filter(Boolean)
          .sort((a: any, b: any) => (Number(a.cost) || 0) - (Number(b.cost) || 0))
      : [];

    const fallbackAbilities = Array.isArray(currentItem.abilities) ? currentItem.abilities : [];
    const fallbackHints = Array.isArray(currentItem.hint)
      ? currentItem.hint.filter((h: any) => typeof h === 'string' && h.trim().length > 0)
      : [];
    const fallbackNotes =
      typeof currentItem.notes === 'string' && currentItem.notes.trim()
        ? currentItem.notes
            .split('\n')
            .map((s: string) => s.trim())
            .filter(Boolean)
        : [];
    const fallbackLore = typeof currentItem.lore === 'string' ? currentItem.lore.trim() : '';

    const abilities =
      activeZh && activeZh.abilities.length > 0 ? activeZh.abilities : fallbackAbilities;
    const hints =
      activeZh
        ? activeZh.hints.length > 0
          ? activeZh.hints
          : activeZh.abilities.length > 0
            ? []
            : fallbackHints
        : fallbackHints;
    const notesList =
      activeZh && activeZh.notes.length > 0 ? activeZh.notes : fallbackNotes;
    const loreText =
      activeZh && activeZh.lore ? activeZh.lore : fallbackLore;

    return {
      primaryName,
      subtitle,
      qualityMeta,
      behaviors,
      primaryStats,
      mechanicParams,
      cdText,
      mcText,
      hcText,
      compGroups,
      recipeCost,
      buildsIntoItems,
      abilities,
      hints,
      notesList,
      loreText,
    };
  }, [currentItem, bundle.items, language, zhLocState]);

  const handleSelectItem = (targetItem: any) => {
    const targetSlug = targetItem.key || targetItem.name || targetItem.id;
    if (!targetSlug) return;
    setDropdownOpen(false);
    navigate(`/item/${targetSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const renderShopTile = (item: any, isSecretSection = false) => {
    const slug = String(item.key || item.name || item.id);
    const imgUrl = getItemImageUrl(item.img || slug);
    const name = getLocalizedItemName(item, language);
    const enName = getLocalizedItemName(item, 'en');
    const isActive = currentItem && (currentItem.key === item.key || currentItem.id === item.id);
    const isMatched = itemMatchesQuery(item, normalizedQuery);
    const isSecret = isSecretSection || SECRET_SHOP_CODES.has(slug) || item.qual === 'secret_shop';
    const costLabel = item.cost > 0 ? `${item.cost.toLocaleString()}g` : '';

    return (
      <button
        key={slug}
        type="button"
        onClick={() => handleSelectItem(item)}
        onMouseEnter={() => setHoveredShopItem(item)}
        onMouseLeave={() => setHoveredShopItem((prev: any) => (prev?.key === item.key ? null : prev))}
        title={`${name}${language === 'zh' && enName !== name ? ` (${enName})` : ''}${costLabel ? ` · ${costLabel}` : ''}`}
        className={cn(
          'relative aspect-[88/64] w-full rounded-[4px] overflow-hidden border transition-all cursor-pointer group bg-slate-900/5 dark:bg-slate-900/90',
          isActive
            ? 'border-amber-400 ring-2 ring-amber-400 z-10 scale-[1.04]'
            : normalizedQuery && isMatched
              ? 'border-amber-400 ring-2 ring-amber-400/90 z-10 shadow-sm'
              : normalizedQuery && !isMatched
                ? 'opacity-20 grayscale border-slate-200/50 dark:border-white/5'
                : 'border-slate-300/80 dark:border-white/15 hover:border-amber-400 dark:hover:border-amber-400 hover:scale-[1.06] hover:z-10 hover:shadow-md'
        )}
      >
        <ItemThumb
          src={imgUrl}
          alt={name}
          className="w-full h-full object-cover"
          iconSize={16}
        />
        {/* Secret Shop Corner Indicator matching in-game UI */}
        {isSecret && (
          <span
            className="absolute bottom-0.5 right-0.5 w-2.5 h-2.5 flex items-center justify-center bg-slate-950/80 rounded-[2px] border border-amber-400/70 pointer-events-none"
            aria-hidden="true"
          >
            <span className="w-0 h-0 border-l-[3px] border-l-transparent border-r-[3px] border-r-transparent border-b-[5px] border-b-rose-400" />
          </span>
        )}
      </button>
    );
  };

  const renderShopSubSection = (section: ShopSubSection) => {
    const sectionItems = resolveSectionItems(section.items);
    if (sectionItems.length === 0) return null;

    return (
      <div key={section.id} className="space-y-1.5">
        <div className="flex items-center justify-between gap-1 border-b border-slate-200/80 dark:border-white/10 pb-1">
          <h4 className="text-[11px] font-black tracking-wider uppercase text-slate-600 dark:text-slate-300 truncate">
            {language === 'zh' ? `${section.zhTitle} · ${section.enTitle}` : section.enTitle}
          </h4>
        </div>
        <div className="grid grid-cols-4 gap-1 sm:gap-1.5">
          {sectionItems.map((item) => renderShopTile(item, section.isSecretShop))}
        </div>
      </div>
    );
  };

  const renderNeutralColumn = () => (
    <div className="space-y-3.5">
      {neutralTierSections.map((tierSec) => {
        if (tierSec.items.length === 0) return null;
        return (
          <div key={tierSec.tier} className="space-y-1.5">
            <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 dark:border-white/10 pb-1">
              <h4 className="text-[11px] font-black tracking-wider uppercase text-slate-600 dark:text-slate-300">
                {language === 'zh' ? `${tierSec.zhTitle} · ${tierSec.enTitle}` : tierSec.enTitle}
              </h4>
              <span className="text-[10px] font-mono tabular-nums text-slate-400 dark:text-slate-400 flex items-center gap-1 shrink-0">
                <Clock size={10} />
                {tierSec.timeHint}
              </span>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-1 sm:gap-1.5">
              {tierSec.items.map((item) => renderShopTile(item, false))}
            </div>
          </div>
        );
      })}

      {/* Roshan, Tormentor (7.42 Greater Horn of Battle) & Lotus Pool Drops */}
      {specialDropItems.length > 0 && (
        <div className="space-y-1.5 pt-1">
          <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 dark:border-white/10 pb-1">
            <h4 className="text-[11px] font-black tracking-wider uppercase text-slate-600 dark:text-slate-300 truncate">
              {language === 'zh'
                ? `${SHOP_SPECIAL_DROPS_SECTION.zhTitle} · ${SHOP_SPECIAL_DROPS_SECTION.enTitle}`
                : SHOP_SPECIAL_DROPS_SECTION.enTitle}
            </h4>
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-1 sm:gap-1.5">
            {specialDropItems.map((item) => renderShopTile(item, false))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-4 sm:py-7 space-y-5">
      {/* Top Utility Navigation & Search Bar */}
      <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/12 rounded-2xl p-3 sm:p-4 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Left: Back + Breadcrumb */}
          <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap min-w-0">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-slate-800/70 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft size={14} />
              <span>{t('match.back', '返回上一页')}</span>
            </button>

            <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500 font-medium min-w-0">
              <Link
                to="/items"
                onClick={() => setCatalogExpanded(true)}
                className="hover:text-slate-700 dark:hover:text-slate-200 transition-colors font-semibold text-slate-600 dark:text-slate-300 shrink-0"
              >
                {t('item.encyclopedia', '装备图鉴')}
              </Link>
              {currentItem && itemDetails && (
                <>
                  <ChevronRight size={13} className="shrink-0" />
                  <span className="text-slate-900 dark:text-white font-bold truncate max-w-[140px] sm:max-w-xs">
                    {itemDetails.primaryName}
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Right: Search Input + Shop Layout Toggle */}
          <div className="flex items-center gap-2 flex-1 md:max-w-xl justify-end" ref={searchContainerRef}>
            <div className="relative flex-1 min-w-0">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => {
                  if (itemKey && !catalogExpanded) setDropdownOpen(true);
                }}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (itemKey && !catalogExpanded) {
                    setDropdownOpen(true);
                  }
                }}
                placeholder={t('item.searchPlaceholder', '搜索装备中文名、英文名或代号...')}
                className="w-full pl-9 pr-8 py-2 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#162035] text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}

              {/* Quick-jump dropdown when searching while Shop grid is collapsed */}
              {dropdownOpen && !catalogExpanded && normalizedQuery.length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-1.5 bg-white dark:bg-[#151e32] border border-slate-200 dark:border-white/15 rounded-xl shadow-xl z-40 max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-white/8">
                  {quickSearchResults.length > 0 ? (
                    quickSearchResults.map((item) => {
                      const imgUrl = getItemImageUrl(item.img || item.key || item.id);
                      const zh = getLocalizedItemName(item, language);
                      const sub = getItemSubtitle(item, language);
                      return (
                        <button
                          key={item.key || item.id}
                          type="button"
                          onClick={() => handleSelectItem(item)}
                          className="w-full flex items-center justify-between gap-3 px-3 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <ItemThumb
                              src={imgUrl}
                              alt={zh}
                              className="w-9 h-6.5 rounded object-cover border border-slate-200 dark:border-white/15 shrink-0"
                              iconSize={14}
                            />
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{zh}</p>
                              {sub && (
                                <p className="text-[11px] text-slate-400 dark:text-slate-400 truncate">{sub}</p>
                              )}
                            </div>
                          </div>
                          <span className="font-mono tabular-nums text-xs font-bold text-amber-600 dark:text-amber-400 shrink-0">
                            {item.cost > 0 ? `${item.cost.toLocaleString()}g` : '-'}
                          </span>
                        </button>
                      );
                    })
                  ) : (
                    <div className="px-4 py-4 text-center text-xs text-slate-400">
                      {t('item.noMatches', '未找到匹配的装备')}
                    </div>
                  )}
                </div>
              )}
            </div>

            {itemKey && (
              <button
                type="button"
                onClick={() => setCatalogExpanded((prev) => !prev)}
                className={cn(
                  'inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl border text-xs font-bold transition-colors shrink-0 cursor-pointer',
                  catalogExpanded
                    ? 'bg-slate-900 text-white border-slate-900 dark:bg-amber-500 dark:text-slate-950 dark:border-amber-500'
                    : 'bg-white dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-white/15 hover:bg-slate-50 dark:hover:bg-slate-800'
                )}
              >
                <LayoutGrid size={14} />
                <span className="hidden sm:inline">
                  {catalogExpanded ? t('item.hideCatalog', '收起商店图鉴') : t('item.browseAll', '展开商店图鉴')}
                </span>
                <span className="sm:hidden">
                  {catalogExpanded ? (language === 'zh' ? '收起' : 'Hide') : (language === 'zh' ? '图鉴' : 'Shop')}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* In-Game 3-Column Shop Layout (Desktop: 3 Columns; iPhone 15 Pro / Mobile: Tabbed Column Switcher) */}
        {catalogExpanded && (
          <div className="pt-3 border-t border-slate-200/80 dark:border-white/10 space-y-3">
            {/* Hover / Preview Banner Bar (Desktop) & Secret Shop Legend */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs bg-slate-50 dark:bg-[#0d1320] px-3 py-2 rounded-xl border border-slate-200/80 dark:border-white/10">
              <div className="flex items-center gap-2 min-w-0">
                {hoveredShopItem ? (
                  <>
                    <ItemThumb
                      src={getItemImageUrl(hoveredShopItem.img || hoveredShopItem.key || hoveredShopItem.id)}
                      alt={getLocalizedItemName(hoveredShopItem, language)}
                      className="w-7 h-5 rounded object-cover border border-slate-300 dark:border-white/20 shrink-0"
                      iconSize={12}
                    />
                    <span className="font-bold text-slate-900 dark:text-white truncate">
                      {getLocalizedItemName(hoveredShopItem, language)}
                    </span>
                    {getItemSubtitle(hoveredShopItem, language) && (
                      <span className="text-slate-400 dark:text-slate-400 hidden sm:inline truncate">
                        ({getItemSubtitle(hoveredShopItem, language)})
                      </span>
                    )}
                    {hoveredShopItem.cost > 0 && (
                      <span className="font-mono tabular-nums font-bold text-amber-600 dark:text-amber-400 shrink-0">
                        {Number(hoveredShopItem.cost).toLocaleString()}g
                      </span>
                    )}
                  </>
                ) : (
                  <span className="text-slate-500 dark:text-slate-400 text-[11px] sm:text-xs">
                    {language === 'zh'
                      ? '按游戏内商店布局展示全部装备 · 点击任意图标查看详细属性与合成路线'
                      : 'In-game shop layout · Click any item icon to inspect stats and recipes'}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
                <span className="font-mono tabular-nums font-bold text-slate-700 dark:text-amber-400">
                  {language === 'zh' ? `版本 ${CURRENT_DOTA_PATCH}` : `Patch ${CURRENT_DOTA_PATCH}`}
                </span>
                <span className="text-slate-300 dark:text-white/15">·</span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 inline-flex items-center justify-center bg-slate-900/90 rounded-[2px] border border-amber-400/70">
                    <span className="w-0 h-0 border-l-[3px] border-l-transparent border-r-[3px] border-r-transparent border-b-[4px] border-b-rose-400" />
                  </span>
                  <span>{language === 'zh' ? '神秘商店' : 'Secret Shop'}</span>
                </span>
              </div>
            </div>

            {/* Mobile / Tablet 3-Column Switcher (< lg) so iPhone 15 Pro has spacious tap targets */}
            <div className="grid grid-cols-3 gap-1.5 lg:hidden bg-slate-100 dark:bg-slate-800/90 p-1 rounded-xl border border-slate-200/80 dark:border-white/10">
              {(
                [
                  { id: 'basics', zh: '基础物品', en: 'Basics', count: searchCountsByTab.basics },
                  { id: 'upgrades', zh: '升级物品', en: 'Upgrades', count: searchCountsByTab.upgrades },
                  { id: 'neutral', zh: '中立物品', en: 'Neutral', count: searchCountsByTab.neutral },
                ] as const
              ).map((tab) => {
                const active = mobileShopTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMobileShopTab(tab.id)}
                    className={cn(
                      'py-2 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1',
                      active
                        ? 'bg-white dark:bg-[#111827] text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                    )}
                  >
                    <span className="truncate">{language === 'zh' ? tab.zh : tab.en}</span>
                    {normalizedQuery && tab.count > 0 && (
                      <span className="font-mono tabular-nums text-[10px] text-amber-600 dark:text-amber-400">
                        ({tab.count})
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* 3-Column Shop Matrix (all 3 visible side-by-side on lg+; selected tab visible on mobile) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 xl:gap-5 items-start">
              {/* COLUMN 1: BASICS (消耗品 / 属性 / 军备 / 奥术 / 神秘商店) */}
              <div
                className={cn(
                  'lg:col-span-4 bg-slate-50/70 dark:bg-[#0d1320]/90 border border-slate-200/90 dark:border-white/10 rounded-xl p-3 sm:p-3.5 space-y-3',
                  mobileShopTab !== 'basics' && 'hidden lg:block'
                )}
              >
                <div className="text-center pb-1.5 border-b border-slate-200 dark:border-white/10">
                  <h3 className="text-xs font-black tracking-[0.2em] uppercase text-slate-700 dark:text-slate-200">
                    {language === 'zh' ? '基础物品 · BASICS' : 'BASICS'}
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3.5 gap-y-4">
                  {SHOP_BASICS_SECTIONS.map((sec) => renderShopSubSection(sec))}
                </div>
              </div>

              {/* COLUMN 2: UPGRADES (配件 / 辅助 / 法术 / 防具 / 武器 / 圣物) */}
              <div
                className={cn(
                  'lg:col-span-4 bg-slate-50/70 dark:bg-[#0d1320]/90 border border-slate-200/90 dark:border-white/10 rounded-xl p-3 sm:p-3.5 space-y-3',
                  mobileShopTab !== 'upgrades' && 'hidden lg:block'
                )}
              >
                <div className="text-center pb-1.5 border-b border-slate-200 dark:border-white/10">
                  <h3 className="text-xs font-black tracking-[0.2em] uppercase text-slate-700 dark:text-slate-200">
                    {language === 'zh' ? '升级物品 · UPGRADES' : 'UPGRADES'}
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3.5 gap-y-4">
                  {SHOP_UPGRADES_SECTIONS.map((sec) => renderShopSubSection(sec))}
                </div>
              </div>

              {/* COLUMN 3: NEUTRAL ITEMS (TIER 1 - TIER 5) */}
              <div
                className={cn(
                  'lg:col-span-4 bg-slate-50/70 dark:bg-[#0d1320]/90 border border-slate-200/90 dark:border-white/10 rounded-xl p-3 sm:p-3.5 space-y-3',
                  mobileShopTab !== 'neutral' && 'hidden lg:block'
                )}
              >
                <div className="text-center pb-1.5 border-b border-slate-200 dark:border-white/10">
                  <h3 className="text-xs font-black tracking-[0.2em] uppercase text-slate-700 dark:text-slate-200">
                    {language === 'zh' ? '中立物品 · NEUTRAL ITEMS' : 'NEUTRAL ITEMS'}
                  </h3>
                </div>
                {renderNeutralColumn()}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Loading Skeleton */}
      {loading && itemKey && (
        <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/12 rounded-2xl p-6 animate-pulse space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-20 h-15 rounded-xl bg-slate-200 dark:bg-slate-800" />
            <div className="space-y-2 flex-1">
              <div className="h-6 w-48 bg-slate-200 dark:bg-slate-800 rounded" />
              <div className="h-4 w-32 bg-slate-200 dark:bg-slate-800 rounded" />
            </div>
          </div>
          <div className="h-32 bg-slate-100 dark:bg-slate-800/60 rounded-xl" />
        </div>
      )}

      {/* Not Found State */}
      {!loading && itemKey && !currentItem && (
        <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/12 rounded-2xl p-8 text-center space-y-3 shadow-xs">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto text-slate-400">
            <Package size={24} />
          </div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            {t('item.notFound', '未找到该装备信息')}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            {t('item.notFoundDesc', '请检查装备编号或名称，或从上方目录重新搜索。')} ({itemKey})
          </p>
          <button
            type="button"
            onClick={() => setCatalogExpanded(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 text-xs font-bold cursor-pointer"
          >
            <LayoutGrid size={14} />
            <span>{t('item.browseAll', '浏览全部装备')}</span>
          </button>
        </div>
      )}

      {/* Main Item Detail Specification View */}
      {currentItem && itemDetails && (
        <div className="space-y-5 sm:space-y-6">
          {/* 1. Identity Header Card */}
          <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/12 rounded-2xl p-4 sm:p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-5">
              <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 min-w-0">
                <div className="w-18 h-13 sm:w-24 sm:h-[68px] rounded-xl overflow-hidden border border-slate-200 dark:border-white/15 bg-slate-100 dark:bg-slate-800 shrink-0 shadow-xs">
                  <ItemThumb
                    src={getItemImageUrl(currentItem.img || currentItem.key || currentItem.id)}
                    alt={itemDetails.primaryName}
                    className="w-full h-full object-cover"
                    iconSize={26}
                  />
                </div>

                <div className="min-w-0 space-y-1 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <h1 className="text-lg sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight break-words">
                      {itemDetails.primaryName}
                    </h1>
                    {itemDetails.subtitle && (
                      <span className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
                        {itemDetails.subtitle}
                      </span>
                    )}
                  </div>

                  {/* Restrained typographic metadata row */}
                  <div className="flex flex-wrap items-center gap-x-2.5 sm:gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                    <span className={cn('font-bold', itemDetails.qualityMeta.colorClass)}>
                      {itemDetails.qualityMeta.label}
                    </span>
                    {REMOVED_OR_LEGACY_ITEM_CODES.has(String(currentItem.key || currentItem.name || '')) && (
                      <>
                        <span className="text-slate-300 dark:text-slate-600">·</span>
                        <span className="font-semibold text-rose-600 dark:text-rose-400">
                          {language === 'zh' ? `已于 ${CURRENT_DOTA_PATCH} 移除` : `Removed in ${CURRENT_DOTA_PATCH}`}
                        </span>
                      </>
                    )}
                    {currentItem.id && (
                      <>
                        <span className="text-slate-300 dark:text-slate-700">·</span>
                        <span className="font-mono tabular-nums">ID #{currentItem.id}</span>
                      </>
                    )}
                    {currentItem.charges && Number(currentItem.charges) > 0 && (
                      <>
                        <span className="text-slate-300 dark:text-slate-700">·</span>
                        <span className="font-mono tabular-nums">
                          {t('item.charges', '初始充能')}: {currentItem.charges}
                        </span>
                      </>
                    )}
                    {itemDetails.behaviors.length > 0 && (
                      <>
                        <span className="text-slate-300 dark:text-slate-700">·</span>
                        <span className="font-medium text-slate-600 dark:text-slate-300">
                          {itemDetails.behaviors.join(' / ')}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Gold Price Readout */}
              <div className="sm:text-right border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100 dark:border-white/10 shrink-0 flex sm:block items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {t('item.cost', '售价')}
                </p>
                {currentItem.cost > 0 ? (
                  <div className="flex items-center sm:justify-end gap-1.5 sm:mt-0.5">
                    <Coins size={17} className="text-amber-500 shrink-0" />
                    <span className="text-2xl sm:text-3xl font-black font-mono tabular-nums text-amber-600 dark:text-amber-400">
                      {Number(currentItem.cost).toLocaleString()}
                    </span>
                  </div>
                ) : (
                  <p className="text-sm font-bold text-slate-600 dark:text-slate-300 sm:mt-1">
                    {currentItem.tier
                      ? t('item.freeNeutral', '中立掉落 (无售价)')
                      : language === 'zh'
                        ? '免费 / 非商店购买'
                        : 'Free / Not Sold'}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* 2. Two-Column Body: Specs & Abilities (Left ~65%) + Crafting Lineage (Right ~35%) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
            {/* Left Primary Column */}
            <div className="lg:col-span-8 space-y-5">
              {/* Attributes Grid */}
              {itemDetails.primaryStats.length > 0 && (
                <section className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/12 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3">
                  <h2 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                    <Sparkles size={14} className="text-amber-500" />
                    <span>{t('item.attributes', '基础属性加成')}</span>
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {itemDetails.primaryStats.map((stat, idx) => (
                      <div
                        key={`${stat.key}-${idx}`}
                        className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#151e32] border border-slate-200/70 dark:border-white/8 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 font-mono tabular-nums"
                      >
                        {stat.text}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Abilities & Cooldown / Mana Cost */}
              {(itemDetails.abilities.length > 0 || itemDetails.cdText || itemDetails.mcText || itemDetails.hcText) && (
                <section className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/12 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-white/10">
                    <h2 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                      <Shield size={14} className="text-sky-500" />
                      <span>{t('item.abilities', '技能与被动效果')}</span>
                    </h2>

                    {(itemDetails.cdText || itemDetails.mcText || itemDetails.hcText) && (
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono tabular-nums">
                        {itemDetails.cdText && (
                          <div
                            className="flex items-center gap-1.5 text-slate-700 dark:text-slate-200 font-bold"
                            title={t('item.cooldown', '冷却时间')}
                          >
                            <Clock size={14} className="text-emerald-500 dark:text-emerald-400" />
                            <span>
                              {t('item.cooldown', '冷却时间')}: {itemDetails.cdText}s
                            </span>
                          </div>
                        )}
                        {itemDetails.mcText && (
                          <div
                            className="flex items-center gap-1.5 text-sky-700 dark:text-sky-400 font-bold"
                            title={t('item.manaCost', '魔法消耗')}
                          >
                            <Droplets size={14} className="text-sky-500 dark:text-sky-400" />
                            <span>
                              {t('item.manaCost', '魔法消耗')}: {itemDetails.mcText}
                            </span>
                          </div>
                        )}
                        {itemDetails.hcText && (
                          <div
                            className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-bold"
                            title={t('item.healthCost', '生命消耗')}
                          >
                            <Heart size={14} className="text-rose-500 dark:text-rose-400" />
                            <span>
                              {t('item.healthCost', '生命消耗')}: {itemDetails.hcText}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {itemDetails.abilities.length > 0 ? (
                    <div className="space-y-3.5">
                      {itemDetails.abilities.map((ab: any, idx: number) => (
                        <div
                          key={`${ab.title}-${idx}`}
                          className="p-3.5 sm:p-4 rounded-xl bg-slate-50/80 dark:bg-[#151e32] border border-slate-200/80 dark:border-white/10 space-y-2"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                              {ab.title || translateAbilityType(ab.type, language)}
                            </h3>
                            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                              {translateAbilityType(ab.type, language)}
                            </span>
                          </div>
                          {ab.description && (
                            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                              {ab.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {language === 'zh' ? '该装备具备冷却或消耗机制。' : 'This item carries resource cost or cooldown parameters.'}
                    </p>
                  )}

                  {/* Mechanics Parameters */}
                  {itemDetails.mechanicParams.length > 0 && (
                    <div className="pt-3 border-t border-slate-100 dark:border-white/10 space-y-2">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                        {t('item.mechanicsParams', '机制数值参数')}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs">
                        {itemDetails.mechanicParams.map((param, idx) => (
                          <div
                            key={`${param.key}-${idx}`}
                            className="flex items-center justify-between gap-2 py-1 border-b border-slate-100 dark:border-white/6 last:border-b-0"
                          >
                            <span className="text-slate-500 dark:text-slate-400 font-medium truncate">{param.label}</span>
                            <span className="font-mono tabular-nums font-bold text-slate-800 dark:text-slate-200 shrink-0">
                              {param.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </section>
              )}

              {/* Hints & Official Mechanics Notes */}
              {(itemDetails.hints.length > 0 || itemDetails.notesList.length > 0) && (
                <section className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/12 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4">
                  {itemDetails.hints.length > 0 && (
                    <div className="space-y-2">
                      <h2 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                        <Lightbulb size={14} className="text-amber-500" />
                        <span>{t('item.hints', '使用提示')}</span>
                      </h2>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed list-disc pl-5">
                        {itemDetails.hints.map((hint: string, idx: number) => (
                          <li key={idx}>{hint}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {itemDetails.notesList.length > 0 && (
                    <div
                      className={cn(
                        'space-y-2',
                        itemDetails.hints.length > 0 && 'pt-3 border-t border-slate-100 dark:border-white/10'
                      )}
                    >
                      <h2 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                        <FileText size={14} className="text-indigo-500 dark:text-indigo-400" />
                        <span>{t('item.notes', '官方机制注解')}</span>
                      </h2>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed list-disc pl-5">
                        {itemDetails.notesList.map((note: string, idx: number) => (
                          <li key={idx}>{note}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </section>
              )}

              {/* Lore */}
              {itemDetails.loreText && (
                <section className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/12 rounded-2xl p-4 sm:p-5 shadow-xs space-y-2">
                  <h2 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                    <BookOpen size={14} className="text-slate-400" />
                    <span>{t('item.lore', '背景故事')}</span>
                  </h2>
                  <p className="text-xs sm:text-sm italic text-slate-600 dark:text-slate-300 leading-relaxed">
                    “{itemDetails.loreText}”
                  </p>
                </section>
              )}
            </div>

            {/* Right Secondary Column: Crafting Lineage & Metadata */}
            <div className="lg:col-span-4 space-y-5">
              {/* Recipe Components */}
              <section className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/12 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3">
                <h2 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                  <Hammer size={14} className="text-amber-500" />
                  <span>{t('item.recipe', '合成配方')}</span>
                </h2>

                {itemDetails.compGroups.length > 0 ? (
                  <div className="space-y-2">
                    {itemDetails.compGroups.map(({ slug, count, item: compItem }) => {
                      const compName = getLocalizedItemName(compItem, language);
                      const compSub = getItemSubtitle(compItem, language);
                      const compImg = getItemImageUrl(compItem.img || slug);
                      const unitCost = Number(compItem.cost) || 0;

                      return (
                        <button
                          key={slug}
                          type="button"
                          onClick={() => handleSelectItem(compItem)}
                          className="w-full flex items-center justify-between gap-3 p-2.5 rounded-xl bg-slate-50 dark:bg-[#151e32] border border-slate-200/80 dark:border-white/10 hover:border-amber-400 dark:hover:border-amber-400/60 hover:bg-white dark:hover:bg-[#1a253c] transition-all text-left cursor-pointer group"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <ItemThumb
                              src={compImg}
                              alt={compName}
                              className="w-10 h-7 rounded object-cover border border-slate-200 dark:border-white/15 shrink-0 group-hover:scale-105 transition-transform"
                              iconSize={15}
                            />
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                                {compName}
                                {count > 1 && (
                                  <span className="ml-1.5 font-mono text-amber-600 dark:text-amber-400">
                                    ×{count}
                                  </span>
                                )}
                              </p>
                              {compSub && (
                                <p className="text-[11px] text-slate-400 dark:text-slate-400 truncate">
                                  {compSub}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="font-mono tabular-nums text-xs font-bold text-amber-600 dark:text-amber-400">
                              {unitCost > 0 ? `${(unitCost * count).toLocaleString()}g` : '-'}
                            </span>
                            <ChevronRight
                              size={14}
                              className="text-slate-300 dark:text-slate-600 group-hover:text-amber-500 transition-colors"
                            />
                          </div>
                        </button>
                      );
                    })}

                    {/* Auto-calculated Recipe Scroll */}
                    {itemDetails.recipeCost > 0 && (
                      <div className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-slate-50/70 dark:bg-[#151e32]/70 border border-dashed border-slate-300 dark:border-white/15">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-10 h-7 rounded border border-amber-200 dark:border-amber-500/30 bg-amber-50/80 dark:bg-amber-500/10 flex items-center justify-center shrink-0 overflow-hidden">
                            <img
                              src="https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/recipe.png"
                              alt={t('item.recipeScroll', '制作卷轴')}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                (e.target as HTMLImageElement).style.display = 'none';
                              }}
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-700 dark:text-slate-200 truncate">
                              {t('item.recipeScroll', '制作卷轴')}
                            </p>
                            <p className="text-[11px] text-slate-400 dark:text-slate-500 truncate">Recipe</p>
                          </div>
                        </div>
                        <span className="font-mono tabular-nums text-xs font-bold text-amber-600 dark:text-amber-400 shrink-0">
                          {itemDetails.recipeCost.toLocaleString()}g
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 dark:text-slate-400 py-2">
                    {t('item.noComponents', '基础道具，无需合成配件')}
                  </p>
                )}
              </section>

              {/* Builds Into (Upgrades) */}
              <section className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/12 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3">
                <h2 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                  <GitBranch size={14} className="text-emerald-500 dark:text-emerald-400" />
                  <span>{t('item.buildsInto', '可合成装备')}</span>
                </h2>

                {itemDetails.buildsIntoItems.length > 0 ? (
                  <div className="space-y-2">
                    {itemDetails.buildsIntoItems.map((targetItem: any) => {
                      const targetName = getLocalizedItemName(targetItem, language);
                      const targetSub = getItemSubtitle(targetItem, language);
                      const targetImg = getItemImageUrl(targetItem.img || targetItem.key || targetItem.id);
                      return (
                        <button
                          key={targetItem.key || targetItem.id}
                          type="button"
                          onClick={() => handleSelectItem(targetItem)}
                          className="w-full flex items-center justify-between gap-3 p-2.5 rounded-xl bg-slate-50 dark:bg-[#151e32] border border-slate-200/80 dark:border-white/10 hover:border-emerald-400 dark:hover:border-emerald-400/60 hover:bg-white dark:hover:bg-[#1a253c] transition-all text-left cursor-pointer group"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <ItemThumb
                              src={targetImg}
                              alt={targetName}
                              className="w-10 h-7 rounded object-cover border border-slate-200 dark:border-white/15 shrink-0 group-hover:scale-105 transition-transform"
                              iconSize={15}
                            />
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                                {targetName}
                              </p>
                              {targetSub && (
                                <p className="text-[11px] text-slate-400 dark:text-slate-400 truncate">
                                  {targetSub}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="font-mono tabular-nums text-xs font-bold text-amber-600 dark:text-amber-400">
                              {targetItem.cost > 0 ? `${Number(targetItem.cost).toLocaleString()}g` : '-'}
                            </span>
                            <ChevronRight
                              size={14}
                              className="text-slate-300 dark:text-slate-600 group-hover:text-emerald-500 transition-colors"
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 dark:text-slate-400 py-2">
                    {t('item.noUpgrades', '终极成装，暂无更高阶合成路径')}
                  </p>
                )}
              </section>

              {/* Technical Reference Card */}
              <section className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/12 rounded-2xl p-4 sm:p-5 shadow-xs space-y-2.5">
                <h2 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                  <ScrollText size={14} className="text-slate-400" />
                  <span>{language === 'zh' ? '条目索引' : 'Reference'}</span>
                </h2>
                <div className="divide-y divide-slate-100 dark:divide-white/8 text-xs">
                  {currentItem.id && (
                    <div className="py-1.5 flex items-center justify-between">
                      <span className="text-slate-500 dark:text-slate-400">{t('item.itemId', '物品 ID')}</span>
                      <span className="font-mono tabular-nums font-bold text-slate-800 dark:text-slate-200">
                        {currentItem.id}
                      </span>
                    </div>
                  )}
                  <div className="py-1.5 flex items-center justify-between gap-3">
                    <span className="text-slate-500 dark:text-slate-400 shrink-0">{t('item.internalKey', '内部代号')}</span>
                    <span className="font-mono font-bold text-slate-800 dark:text-slate-200 break-all text-right">
                      {currentItem.key || currentItem.name}
                    </span>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
