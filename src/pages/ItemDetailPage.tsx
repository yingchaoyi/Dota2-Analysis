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
import { cn, getItemImageUrl } from '../lib/dota-utils';
import { useAppSettings } from '../context/AppSettingsContext';

type CatalogCategory = 'all' | 'upgrades' | 'basic' | 'neutral' | 'consumable' | 'secret_shop';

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
  const [selectedCategory, setSelectedCategory] = useState<CatalogCategory>('all');
  const [catalogExpanded, setCatalogExpanded] = useState<boolean>(!itemKey);
  const [dropdownOpen, setDropdownOpen] = useState(false);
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

  // Sync catalog open state if navigating to /items (no itemKey)
  useEffect(() => {
    if (!itemKey) {
      setCatalogExpanded(true);
    } else {
      setDropdownOpen(false);
    }
  }, [itemKey]);

  // Close search quick-jump dropdown on outside click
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

  // 3. Build clean catalog item list (excluding recipe_* scrolls & empty dummy entries)
  const catalogItems = useMemo(() => {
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

  // 4. Filter catalog items by searchQuery + selectedCategory
  const filteredCatalog = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return catalogItems.filter((item) => {
      // Category filter
      if (selectedCategory !== 'all') {
        const qual = String(item.qual || '').toLowerCase();
        const isNeutral = Boolean(item.tier && item.tier >= 1);
        const hasComps = Array.isArray(item.components) && item.components.length > 0;

        if (selectedCategory === 'neutral' && !isNeutral) return false;
        if (selectedCategory === 'consumable' && !qual.includes('consumable')) return false;
        if (selectedCategory === 'secret_shop' && qual !== 'secret_shop') return false;
        if (selectedCategory === 'upgrades' && (!hasComps && !item.created)) return false;
        if (selectedCategory === 'basic' && (hasComps || item.created || isNeutral || qual.includes('consumable'))) return false;
      }

      if (!q) return true;

      const zh = getLocalizedItemName(item, 'zh').toLowerCase();
      const en = getLocalizedItemName(item, 'en').toLowerCase();
      const code = String(item.key || item.name || '').toLowerCase();
      const idStr = String(item.id || '');
      return zh.includes(q) || en.includes(q) || code.includes(q) || idStr === q;
    });
  }, [catalogItems, searchQuery, selectedCategory]);

  // 5. Compute current item crafting tree & bilingual details
  const itemDetails = useMemo(() => {
    if (!currentItem) return null;

    const primaryName = getLocalizedItemName(currentItem, language);
    const subtitle = getItemSubtitle(currentItem, language);
    const qualityMeta = translateQuality(currentItem.qual, currentItem.tier, language);
    const behaviors = formatBehaviors(currentItem.behavior, language);
    const { primaryStats, mechanicParams } = formatItemAttributes(currentItem.attrib, language);

    const cdText = formatResourceValue(currentItem.cd);
    const mcText = formatResourceValue(currentItem.mc);
    const hcText = formatResourceValue(currentItem.hc);

    const cleanCompSlugs = getCleanComponents(currentItem.components);
    // Group identical components with count while preserving order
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

    const abilities = Array.isArray(currentItem.abilities) ? currentItem.abilities : [];
    const hints = Array.isArray(currentItem.hint)
      ? currentItem.hint.filter((h: any) => typeof h === 'string' && h.trim().length > 0)
      : [];
    const notesList =
      typeof currentItem.notes === 'string' && currentItem.notes.trim()
        ? currentItem.notes
            .split('\n')
            .map((s: string) => s.trim())
            .filter(Boolean)
        : [];
    const loreText = typeof currentItem.lore === 'string' ? currentItem.lore.trim() : '';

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
  }, [currentItem, bundle.items, language]);

  const handleSelectItem = (targetItem: any) => {
    const targetSlug = targetItem.key || targetItem.name || targetItem.id;
    if (!targetSlug) return;
    setDropdownOpen(false);
    navigate(`/item/${targetSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categories: Array<{ id: CatalogCategory; label: string }> = [
    { id: 'all', label: t('item.catAll', '全部') },
    { id: 'upgrades', label: t('item.catUpgrades', '合成装备') },
    { id: 'basic', label: t('item.catBasic', '基础配件') },
    { id: 'neutral', label: t('item.catNeutral', '中立物品') },
    { id: 'consumable', label: t('item.catConsumable', '消耗品') },
    { id: 'secret_shop', label: t('item.catSecret', '神秘商店') },
  ];

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-5 sm:py-8 space-y-6">
      {/* Top Utility Navigation & Search Bar */}
      <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/12 rounded-2xl p-3 sm:p-4 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Left: Back + Breadcrumb */}
          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-slate-800/70 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
            >
              <ArrowLeft size={14} />
              <span>{t('match.back', '返回上一页')}</span>
            </button>

            <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500 font-medium">
              <Link
                to="/items"
                onClick={() => setCatalogExpanded(true)}
                className="hover:text-slate-700 dark:hover:text-slate-200 transition-colors font-semibold text-slate-600 dark:text-slate-300"
              >
                {t('item.encyclopedia', '装备图鉴')}
              </Link>
              {currentItem && itemDetails && (
                <>
                  <ChevronRight size={13} />
                  <span className="text-slate-900 dark:text-white font-bold truncate max-w-[180px] sm:max-w-xs">
                    {itemDetails.primaryName}
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Right: Search Input + Catalog Toggle */}
          <div className="flex items-center gap-2 flex-1 md:max-w-xl justify-end" ref={searchContainerRef}>
            <div className="relative flex-1">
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

              {/* Quick-jump dropdown when searching in detail view while catalog grid is collapsed */}
              {dropdownOpen && !catalogExpanded && searchQuery.trim().length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-1.5 bg-white dark:bg-[#151e32] border border-slate-200 dark:border-white/15 rounded-xl shadow-xl z-40 max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-white/8">
                  {filteredCatalog.length > 0 ? (
                    filteredCatalog.slice(0, 14).map((item) => {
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
                  'inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition-colors shrink-0 cursor-pointer',
                  catalogExpanded
                    ? 'bg-slate-900 text-white border-slate-900 dark:bg-amber-500 dark:text-slate-950 dark:border-amber-500'
                    : 'bg-white dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-white/15 hover:bg-slate-50 dark:hover:bg-slate-800'
                )}
              >
                <LayoutGrid size={14} />
                <span className="hidden sm:inline">
                  {catalogExpanded ? t('item.hideCatalog', '收起装备目录') : t('item.browseAll', '浏览全部装备')}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Expandable / Full Catalog Browser */}
        {catalogExpanded && (
          <div className="pt-3 border-t border-slate-100 dark:border-white/10 space-y-3">
            {/* Category Underline Tabs + Count */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto pb-1">
                {categories.map((cat) => {
                  const active = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={cn(
                        'px-2.5 py-1.5 text-xs font-bold transition-colors border-b-2 whitespace-nowrap cursor-pointer',
                        active
                          ? 'border-amber-500 text-slate-900 dark:text-white'
                          : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                      )}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
              <span className="text-xs font-mono tabular-nums text-slate-400 dark:text-slate-400">
                {filteredCatalog.length} {t('item.resultsCount', '件装备')}
              </span>
            </div>

            {/* Catalog Grid */}
            {filteredCatalog.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 max-h-[420px] overflow-y-auto pr-1">
                {filteredCatalog.map((item) => {
                  const isActive = currentItem && (currentItem.key === item.key || currentItem.id === item.id);
                  const imgUrl = getItemImageUrl(item.img || item.key || item.id);
                  const name = getLocalizedItemName(item, language);
                  return (
                    <button
                      key={item.key || item.id}
                      type="button"
                      onClick={() => handleSelectItem(item)}
                      className={cn(
                        'flex items-center gap-2 p-2 rounded-xl border text-left transition-all cursor-pointer group',
                        isActive
                          ? 'bg-amber-50/70 dark:bg-amber-500/15 border-amber-400 dark:border-amber-400/60 shadow-2xs'
                          : 'bg-slate-50/70 dark:bg-[#151e32] border-slate-200/80 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/25 hover:bg-white dark:hover:bg-[#1a253c]'
                      )}
                    >
                      <ItemThumb
                        src={imgUrl}
                        alt={name}
                        className="w-9 h-6.5 rounded object-cover border border-slate-200 dark:border-white/15 shrink-0 group-hover:scale-105 transition-transform"
                        iconSize={14}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-bold text-slate-800 dark:text-slate-100 truncate leading-tight">
                          {name}
                        </p>
                        <p className="text-[10px] font-mono tabular-nums text-amber-600 dark:text-amber-400 mt-0.5">
                          {item.cost > 0 ? `${item.cost.toLocaleString()}g` : item.tier ? `T${item.tier}` : '-'}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="py-8 text-center space-y-2">
                <p className="text-xs text-slate-500 dark:text-slate-400">{t('item.noMatches', '未找到匹配的装备')}</p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline cursor-pointer"
                >
                  {t('item.resetFilters', '重置筛选')}
                </button>
              </div>
            )}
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

      {/* Not Found State (when itemKey provided but unknown) */}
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
        <div className="space-y-6">
          {/* 1. Identity Header Card */}
          <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/12 rounded-2xl p-5 sm:p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-20 h-14 sm:w-24 sm:h-[68px] rounded-xl overflow-hidden border border-slate-200 dark:border-white/15 bg-slate-100 dark:bg-slate-800 shrink-0 shadow-xs">
                  <ItemThumb
                    src={getItemImageUrl(currentItem.img || currentItem.key || currentItem.id)}
                    alt={itemDetails.primaryName}
                    className="w-full h-full object-cover"
                    iconSize={28}
                  />
                </div>

                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                      {itemDetails.primaryName}
                    </h1>
                    {itemDetails.subtitle && (
                      <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                        {itemDetails.subtitle}
                      </span>
                    )}
                  </div>

                  {/* Restrained typographic metadata row (zero pill spam) */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                    <span className={cn('font-bold', itemDetails.qualityMeta.colorClass)}>
                      {itemDetails.qualityMeta.label}
                    </span>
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
              <div className="sm:text-right border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100 dark:border-white/10 shrink-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {t('item.cost', '售价')}
                </p>
                {currentItem.cost > 0 ? (
                  <div className="flex items-center sm:justify-end gap-1.5 mt-0.5">
                    <Coins size={18} className="text-amber-500 shrink-0" />
                    <span className="text-2xl sm:text-3xl font-black font-mono tabular-nums text-amber-600 dark:text-amber-400">
                      {Number(currentItem.cost).toLocaleString()}
                    </span>
                  </div>
                ) : (
                  <p className="text-sm font-bold text-slate-600 dark:text-slate-300 mt-1">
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Primary Column */}
            <div className="lg:col-span-8 space-y-5">
              {/* Attributes Grid */}
              {itemDetails.primaryStats.length > 0 && (
                <section className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/12 rounded-2xl p-5 shadow-xs space-y-3">
                  <h2 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                    <Sparkles size={14} className="text-amber-500" />
                    <span>{t('item.attributes', '基础属性加成')}</span>
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {itemDetails.primaryStats.map((stat, idx) => (
                      <div
                        key={`${stat.key}-${idx}`}
                        className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#151e32] border border-slate-200/70 dark:border-white/8 text-sm font-bold text-slate-800 dark:text-slate-100 font-mono tabular-nums"
                      >
                        {stat.text}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Abilities & Cooldown / Mana Cost */}
              {(itemDetails.abilities.length > 0 || itemDetails.cdText || itemDetails.mcText || itemDetails.hcText) && (
                <section className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/12 rounded-2xl p-5 shadow-xs space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-white/10">
                    <h2 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                      <Shield size={14} className="text-sky-500" />
                      <span>{t('item.abilities', '技能与被动效果')}</span>
                    </h2>

                    {/* Cooldown, Mana Cost & Health Cost Numeric Bar */}
                    {(itemDetails.cdText || itemDetails.mcText || itemDetails.hcText) && (
                      <div className="flex flex-wrap items-center gap-4 text-xs font-mono tabular-nums">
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
                          className="p-4 rounded-xl bg-slate-50/80 dark:bg-[#151e32] border border-slate-200/80 dark:border-white/10 space-y-2"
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

                  {/* Mechanics Parameters (secondary non-display attrib keys) */}
                  {itemDetails.mechanicParams.length > 0 && (
                    <div className="pt-3 border-t border-slate-100 dark:border-white/10 space-y-2">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                        {t('item.mechanicsParams', '机制数值参数')}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs">
                        {itemDetails.mechanicParams.map((param, idx) => (
                          <div
                            key={`${param.key}-${idx}`}
                            className="flex items-center justify-between py-1 border-b border-slate-100 dark:border-white/6 last:border-b-0"
                          >
                            <span className="text-slate-500 dark:text-slate-400 font-medium">{param.label}</span>
                            <span className="font-mono tabular-nums font-bold text-slate-800 dark:text-slate-200">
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
                <section className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/12 rounded-2xl p-5 shadow-xs space-y-4">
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
                <section className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/12 rounded-2xl p-5 shadow-xs space-y-2">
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
              <section className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/12 rounded-2xl p-5 shadow-xs space-y-3">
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

                    {/* Auto-calculated Recipe Scroll when item.cost > sum(components) */}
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
              <section className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/12 rounded-2xl p-5 shadow-xs space-y-3">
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
              <section className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/12 rounded-2xl p-5 shadow-xs space-y-2.5">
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
                  <div className="py-1.5 flex items-center justify-between">
                    <span className="text-slate-500 dark:text-slate-400">{t('item.internalKey', '内部代号')}</span>
                    <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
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
