import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { MatchDetail, PlayerDetail } from '../types';
import { cn, formatDuration, formatTimeAgo, getHeroImageUrl, getItemImageUrl, getAbilityImageUrl } from '../lib/dota-utils';
import { motion } from 'motion/react';
import { ArrowLeft, Swords, Shield, Coins, TrendingUp, Zap, History } from 'lucide-react';
import Footer from '../components/Footer';

export default function MatchDetailPage() {
  const { id } = useParams();
  const [match, setMatch] = useState<MatchDetail | null>(null);
  const [heroes, setHeroes] = useState<any>({});
  const [items, setItems] = useState<any>({});
  const [abilities, setAbilities] = useState<any>({});
  const [abilityIds, setAbilityIds] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const itemsById = useMemo(() => {
    const map: any = {};
    Object.values(items).forEach((item: any) => {
      map[item.id] = item;
    });
    return map;
  }, [items]);

  const abilitiesById = useMemo(() => {
    const map: Record<string | number, any> = {};
    if (!abilityIds || !abilities) return map;

    Object.entries(abilityIds).forEach(([id, name]) => {
      const abilityName = name as string;
      const abilityDetail = abilities[abilityName];
      const numId = Number(id);
      
      const isAttributeBonus = 
        abilityName === 'special_bonus_attributes' || 
        abilityName === 'attribute_bonus' || 
        abilityName === 'invoker_attribute_bonus' ||
        numId === 730 || 
        numId === 5002 || 
        numId === 5690;

      const isTalent = !isAttributeBonus && (
        abilityName.startsWith('special_bonus_') || 
        abilityName.startsWith('talent_') ||
        abilityName.includes('_talent_')
      );
      
      map[id] = {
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
    return map;
  }, [abilityIds, abilities]);

  const { radiantPlayers, direPlayers } = useMemo(() => {
    if (!match) return { radiantPlayers: [], direPlayers: [] };
    return {
      radiantPlayers: match.players.filter(p => p.isRadiant),
      direPlayers: match.players.filter(p => !p.isRadiant)
    };
  }, [match]);

  const radiantTotalDamage = useMemo(() => radiantPlayers.reduce((sum, p) => sum + (p.hero_damage || 0), 0), [radiantPlayers]);
  const direTotalDamage = useMemo(() => direPlayers.reduce((sum, p) => sum + (p.hero_damage || 0), 0), [direPlayers]);

  useEffect(() => {
    async function fetchData() {
      try {
        const [matchRes, heroesRes, itemsRes, abilitiesRes, abilityIdsRes] = await Promise.all([
          axios.get(`/api/matches/${id}`),
          axios.get('/api/constants/heroes'),
          axios.get('/api/constants/items'),
          axios.get('/api/constants/abilities'),
          axios.get('/api/constants/ability_ids'),
        ]);
        setMatch(matchRes.data);
        setHeroes(heroesRes.data);
        setItems(itemsRes.data);
        setAbilities(abilitiesRes.data);
        setAbilityIds(abilityIdsRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [id]);

  if (loading) return <div className="p-8 text-center">正在加载比赛详情...</div>;
  if (!match) return <div className="p-8 text-center text-red-500">未找到比赛信息</div>;

  const PlayerRow = ({ player }: { player: PlayerDetail, key?: any }) => {
    const hero = heroes[player.hero_id];
    const playerItems = [player.item_0, player.item_1, player.item_2, player.item_3, player.item_4, player.item_5].map(id => itemsById[id]);
    const backpackItems = [player.backpack_0, player.backpack_1, player.backpack_2].map(id => itemsById[id]);
    const neutralItem = itemsById[player.item_neutral];

    const teamTotalDamage = player.isRadiant ? radiantTotalDamage : direTotalDamage;
    const damagePercent = teamTotalDamage > 0 ? ((player.hero_damage || 0) / teamTotalDamage * 100).toFixed(1) : '0.0';
    
    return (
      <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
        <td className="px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-6 bg-slate-100 rounded overflow-hidden border border-slate-200 flex-shrink-0 shadow-inner">
               <img 
                  src={getHeroImageUrl(hero?.img || hero?.name)} 
                  alt={hero?.localized_name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
            </div>
            <div className="min-w-0">
              <p className="font-bold text-slate-800 text-xs truncate">{player.personaname || 'Anonymous'}</p>
              <p className="text-[9px] text-slate-400 font-bold uppercase">{hero?.localized_name}</p>
            </div>
          </div>
        </td>
        <td className="px-4 py-3 text-center">
          <p className="text-[10px] font-bold text-slate-500 bg-slate-100 px-1.5 rounded inline-block">LV {player.level}</p>
        </td>
        <td className="px-4 py-3 text-xs font-mono tracking-tighter text-slate-600 whitespace-nowrap">
          {player.kills} / <span className="text-rose-500">{player.deaths}</span> / {player.assists}
        </td>
        <td className="px-4 py-3">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-1.5 min-w-[60px]">
                <Swords size={12} className="text-rose-400" />
                <span className="text-xs font-mono font-bold text-slate-700">{(player.hero_damage || 0).toLocaleString()}</span>
              </div>
              <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-1 rounded">{damagePercent}%</span>
            </div>
            <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${damagePercent}%` }}
                className="h-full bg-rose-400"
              />
            </div>
            {player.hero_healing > 0 && (
              <div className="flex items-center gap-1.5 mt-0.5">
                <Shield size={12} className="text-emerald-400" />
                <span className="text-[10px] font-mono text-slate-500">{(player.hero_healing || 0).toLocaleString()}</span>
              </div>
            )}
          </div>
        </td>
        <td className="px-4 py-3">
          <div className="flex items-center gap-4 text-[10px] font-mono text-slate-400">
             <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-amber-400 rounded-full" />
                {player.gold_per_min}
             </div>
             <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-blue-400 rounded-full" />
                {player.xp_per_min}
             </div>
          </div>
        </td>
        <td className="px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex flex-col gap-1">
              <div className="flex gap-0.5">
                {playerItems.map((item, idx) => (
                  <div key={idx} className="w-8 h-5 bg-slate-50 rounded border border-slate-200 relative group/item overflow-hidden" title={item?.dname}>
                    {item && (
                      <img 
                        src={getItemImageUrl(item.img)} 
                        alt={item.dname}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    )}
                  </div>
                ))}
              </div>
              <div className="flex gap-0.5 opacity-60">
                {backpackItems.map((item, idx) => (
                  <div key={idx} className="w-6 h-4 bg-slate-50 rounded border border-slate-200 relative group/item overflow-hidden" title={item?.dname}>
                    {item && (
                      <img 
                        src={getItemImageUrl(item.img)} 
                        alt={item.dname}
                        className="w-full h-full object-cover grayscale"
                        referrerPolicy="no-referrer"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
            {neutralItem ? (
              <div className="w-6 h-6 rounded-full border border-slate-200 overflow-hidden bg-slate-50 flex-shrink-0" title={neutralItem.dname}>
                <img 
                  src={getItemImageUrl(neutralItem.img)} 
                  alt={neutralItem.dname}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            ) : (
              <div className="w-6 h-6 rounded-full border border-slate-200 border-dashed bg-slate-50 flex-shrink-0" />
            )}
          </div>
        </td>
        <td className="px-4 py-3">
          {(() => {
            const upgrades: number[] = player.ability_upgrades_arr || 
              (Array.isArray((player as any).ability_upgrades) 
                ? (player as any).ability_upgrades.map((u: any) => (typeof u === 'object' ? u.ability : u)) 
                : []);

            if (!upgrades || upgrades.length === 0) {
              return <span className="text-[10px] text-slate-300 italic">No skill log</span>;
            }

            return (
              <div className="flex gap-1 flex-wrap min-w-[200px] max-w-[280px]">
                {upgrades.map((id, idx) => {
                  const ability = abilitiesById[id];
                  const levelNum = idx + 1;
                  const numId = Number(id);
                  const isAttributeBonus = ability?.isAttributeBonus || numId === 730 || numId === 5002 || numId === 5690;
                  const isTalent = !isAttributeBonus && (ability?.isTalent || (ability?.name && ability.name.startsWith('special_bonus_')));
                  const title = isAttributeBonus
                    ? `Lv ${levelNum}: +2 全属性 (属性黄点)`
                    : isTalent
                      ? `Lv ${levelNum}: 天赋 - ${ability?.dname || `Talent #${id}`}`
                      : `Lv ${levelNum}: ${ability?.dname || `Ability #${id}`}`;

                  if (isAttributeBonus) {
                    return (
                      <div 
                        key={idx} 
                        className="w-5 h-5 bg-amber-400 text-slate-950 font-black text-xs rounded border border-amber-500 flex items-center justify-center flex-shrink-0 shadow-sm cursor-help hover:scale-110 transition-transform select-none font-mono leading-none" 
                        title={title}
                      >
                        +
                      </div>
                    );
                  }

                  if (isTalent) {
                    return (
                      <div 
                        key={idx} 
                        className="w-5 h-5 bg-slate-900 text-amber-400 rounded-full border border-amber-400/90 flex items-center justify-center flex-shrink-0 shadow-sm cursor-help hover:scale-110 transition-transform" 
                        title={title}
                      >
                        <Zap size={11} className="fill-amber-400 text-amber-400" />
                      </div>
                    );
                  }

                  return (
                    <div 
                      key={idx} 
                      className="w-5 h-5 bg-slate-100 rounded border border-slate-200 flex-shrink-0 overflow-hidden relative shadow-inner cursor-help hover:scale-110 hover:border-slate-400 transition-all" 
                      title={title}
                    >
                      {ability ? (
                        <img 
                          src={getAbilityImageUrl(ability.img || ability.name)} 
                          alt={ability.dname}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            // Fallback if image fails to load
                            (e.target as HTMLElement).style.display = 'none';
                          }}
                        />
                      ) : (
                        <span className="text-[8px] font-mono flex items-center justify-center h-full text-slate-400">{levelNum}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })()}
        </td>
      </tr>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-colors mb-8 group text-xs font-bold uppercase tracking-widest"
      >
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        Back to Dashboard
      </button>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm mb-8">
        <div className="bg-slate-50 p-8 border-b border-slate-100">
           <div className="flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="text-center md:text-left">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Match ID: {match.match_id}</span>
                <div className="flex items-center gap-6">
                   <div className="text-center">
                      <p className={cn("text-5xl font-light tracking-tighter", match.radiant_win ? "text-emerald-500" : "text-slate-300")}>
                        {match.players.filter(p => p.isRadiant).reduce((acc, p) => acc + (p.kills || 0), 0)}
                      </p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">Radiant</p>
                   </div>
                   <div className="text-2xl font-light text-slate-200 underline decoration-slate-100 underline-offset-8">VS</div>
                   <div className="text-center">
                      <p className={cn("text-5xl font-light tracking-tighter", !match.radiant_win ? "text-rose-500" : "text-slate-300")}>
                        {match.players.filter(p => !p.isRadiant).reduce((acc, p) => acc + (p.kills || 0), 0)}
                      </p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">Dire</p>
                   </div>
                </div>
              </div>

              <div className="flex flex-col items-center md:items-end gap-2 text-right">
                 <div className={cn(
                    "text-2xl font-black uppercase tracking-tighter px-6 py-2 rounded-xl border-b-2",
                    match.radiant_win ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-rose-50 text-rose-600 border-rose-100"
                 )}>
                    {match.radiant_win ? 'Radiant Won' : 'Dire Won'}
                 </div>
                 <div className="flex gap-4 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                    <span className="flex items-center gap-1.5"><History size={12} /> {formatDuration(match.duration)}</span>
                    <span className="flex items-center gap-1.5"><TrendingUp size={12} /> Patch {match.patch}</span>
                 </div>
              </div>
           </div>
        </div>

        <div className="p-6 md:p-8 space-y-12">
          {/* Radiant Team */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                Team Radiant
                {match.radiant_win && <Shield size={14} className="text-amber-400" />}
              </h3>
              <div className="flex-1 h-px bg-slate-100" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
                    <th className="px-4 py-3">Hero / Player</th>
                    <th className="px-4 py-3 text-center">Lvl</th>
                    <th className="px-4 py-3">K / D / A</th>
                    <th className="px-4 py-3">Damage / Healing</th>
                    <th className="px-4 py-3">Economy</th>
                    <th className="px-4 py-3">Items</th>
                    <th className="px-4 py-3">Abilities</th>
                  </tr>
                </thead>
                <tbody>
                   {radiantPlayers.map(p => <PlayerRow key={p.account_id || p.hero_id} player={p} />)}
                </tbody>
              </table>
            </div>
          </div>

          {/* Dire Team */}
          <div>
             <div className="flex items-center gap-3 mb-6">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                Team Dire
                {!match.radiant_win && <Shield size={14} className="text-amber-400" />}
              </h3>
              <div className="flex-1 h-px bg-slate-100" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
                    <th className="px-4 py-3">Hero / Player</th>
                    <th className="px-4 py-3 text-center">Lvl</th>
                    <th className="px-4 py-3">K / D / A</th>
                    <th className="px-4 py-3">Damage / Healing</th>
                    <th className="px-4 py-3">Economy</th>
                    <th className="px-4 py-3">Items</th>
                    <th className="px-4 py-3">Abilities</th>
                  </tr>
                </thead>
                <tbody>
                  {direPlayers.map(p => <PlayerRow key={p.account_id || p.hero_id} player={p} />)}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
