/**
 * @file dota-items.ts
 * @description Dota 2 物品装备 ID 与元数据字典 (包含官方代号、英文名称与中文译名)
 */

export interface DotaItemMeta {
  code: string;
  name: string;
  zhName?: string;
}

export const DOTA_ITEMS_MAP: Record<number, DotaItemMeta> = {
  "1": {
    "code": "blink",
    "name": "Blink Dagger",
    "zhName": "闪烁匕首 (跳刀)"
  },
  "2": {
    "code": "blades_of_attack",
    "name": "Blades of Attack",
    "zhName": "Blades of Attack"
  },
  "3": {
    "code": "broadsword",
    "name": "Broadsword",
    "zhName": "Broadsword"
  },
  "4": {
    "code": "chainmail",
    "name": "Chainmail",
    "zhName": "Chainmail"
  },
  "5": {
    "code": "claymore",
    "name": "Claymore",
    "zhName": "Claymore"
  },
  "6": {
    "code": "helm_of_iron_will",
    "name": "Helm of Iron Will",
    "zhName": "Helm of Iron Will"
  },
  "7": {
    "code": "javelin",
    "name": "Javelin",
    "zhName": "Javelin"
  },
  "8": {
    "code": "mithril_hammer",
    "name": "Mithril Hammer",
    "zhName": "Mithril Hammer"
  },
  "9": {
    "code": "platemail",
    "name": "Platemail",
    "zhName": "Platemail"
  },
  "10": {
    "code": "quarterstaff",
    "name": "Quarterstaff",
    "zhName": "Quarterstaff"
  },
  "11": {
    "code": "quelling_blade",
    "name": "Quelling Blade",
    "zhName": "压制之刃 (补刀斧)"
  },
  "12": {
    "code": "ring_of_protection",
    "name": "Ring of Protection",
    "zhName": "Ring of Protection"
  },
  "13": {
    "code": "gauntlets",
    "name": "Gauntlets of Strength",
    "zhName": "Gauntlets of Strength"
  },
  "14": {
    "code": "slippers",
    "name": "Slippers of Agility",
    "zhName": "Slippers of Agility"
  },
  "15": {
    "code": "mantle",
    "name": "Mantle of Intelligence",
    "zhName": "Mantle of Intelligence"
  },
  "16": {
    "code": "branches",
    "name": "Iron Branch",
    "zhName": "Iron Branch"
  },
  "17": {
    "code": "belt_of_strength",
    "name": "Belt of Strength",
    "zhName": "Belt of Strength"
  },
  "18": {
    "code": "boots_of_elves",
    "name": "Band of Elvenskin",
    "zhName": "Band of Elvenskin"
  },
  "19": {
    "code": "robe",
    "name": "Robe of the Magi",
    "zhName": "Robe of the Magi"
  },
  "20": {
    "code": "circlet",
    "name": "Circlet",
    "zhName": "Circlet"
  },
  "21": {
    "code": "ogre_axe",
    "name": "Ogre Axe",
    "zhName": "Ogre Axe"
  },
  "22": {
    "code": "blade_of_alacrity",
    "name": "Blade of Alacrity",
    "zhName": "Blade of Alacrity"
  },
  "23": {
    "code": "staff_of_wizardry",
    "name": "Staff of Wizardry",
    "zhName": "Staff of Wizardry"
  },
  "24": {
    "code": "ultimate_orb",
    "name": "Ultimate Orb",
    "zhName": "Ultimate Orb"
  },
  "25": {
    "code": "gloves",
    "name": "Gloves of Haste",
    "zhName": "Gloves of Haste"
  },
  "26": {
    "code": "lifesteal",
    "name": "Morbid Mask",
    "zhName": "Morbid Mask"
  },
  "27": {
    "code": "ring_of_regen",
    "name": "Ring of Regen",
    "zhName": "Ring of Regen"
  },
  "28": {
    "code": "sobi_mask",
    "name": "Sage's Mask",
    "zhName": "Sage's Mask"
  },
  "29": {
    "code": "boots",
    "name": "Boots of Speed",
    "zhName": "Boots of Speed"
  },
  "30": {
    "code": "gem",
    "name": "Gem of True Sight",
    "zhName": "真视宝石"
  },
  "31": {
    "code": "cloak",
    "name": "Cloak",
    "zhName": "Cloak"
  },
  "32": {
    "code": "talisman_of_evasion",
    "name": "Talisman of Evasion",
    "zhName": "Talisman of Evasion"
  },
  "33": {
    "code": "cheese",
    "name": "Cheese",
    "zhName": "Cheese"
  },
  "34": {
    "code": "magic_stick",
    "name": "Magic Stick",
    "zhName": "魔棒"
  },
  "35": {
    "code": "recipe_magic_wand",
    "name": "Magic Wand Recipe",
    "zhName": "Magic Wand Recipe"
  },
  "36": {
    "code": "magic_wand",
    "name": "Magic Wand",
    "zhName": "魔杖"
  },
  "37": {
    "code": "ghost",
    "name": "Ghost Scepter",
    "zhName": "幽魂权杖 (绿杖)"
  },
  "38": {
    "code": "clarity",
    "name": "Clarity",
    "zhName": "Clarity"
  },
  "39": {
    "code": "flask",
    "name": "Healing Salve",
    "zhName": "Healing Salve"
  },
  "40": {
    "code": "dust",
    "name": "Dust of Appearance",
    "zhName": "显影之尘"
  },
  "41": {
    "code": "bottle",
    "name": "Bottle",
    "zhName": "魔瓶"
  },
  "42": {
    "code": "ward_observer",
    "name": "Observer Ward",
    "zhName": "侦查守卫 (假眼)"
  },
  "43": {
    "code": "ward_sentry",
    "name": "Sentry Ward",
    "zhName": "岗哨守卫 (真眼)"
  },
  "44": {
    "code": "tango",
    "name": "Tango",
    "zhName": "Tango"
  },
  "45": {
    "code": "courier",
    "name": "Animal Courier",
    "zhName": "Animal Courier"
  },
  "46": {
    "code": "tpscroll",
    "name": "Town Portal Scroll",
    "zhName": "回城卷轴 (TP)"
  },
  "47": {
    "code": "recipe_travel_boots",
    "name": "Boots of Travel Recipe",
    "zhName": "Boots of Travel Recipe"
  },
  "48": {
    "code": "travel_boots",
    "name": "Boots of Travel",
    "zhName": "远行鞋 (飞鞋)"
  },
  "49": {
    "code": "recipe_phase_boots",
    "name": "recipe_phase_boots",
    "zhName": "recipe_phase_boots"
  },
  "50": {
    "code": "phase_boots",
    "name": "Phase Boots",
    "zhName": "相位鞋"
  },
  "51": {
    "code": "demon_edge",
    "name": "Demon Edge",
    "zhName": "Demon Edge"
  },
  "52": {
    "code": "eagle",
    "name": "Eaglesong",
    "zhName": "Eaglesong"
  },
  "53": {
    "code": "reaver",
    "name": "Reaver",
    "zhName": "Reaver"
  },
  "54": {
    "code": "relic",
    "name": "Sacred Relic",
    "zhName": "Sacred Relic"
  },
  "55": {
    "code": "hyperstone",
    "name": "Hyperstone",
    "zhName": "Hyperstone"
  },
  "56": {
    "code": "ring_of_health",
    "name": "Ring of Health",
    "zhName": "Ring of Health"
  },
  "57": {
    "code": "void_stone",
    "name": "Void Stone",
    "zhName": "Void Stone"
  },
  "58": {
    "code": "mystic_staff",
    "name": "Mystic Staff",
    "zhName": "Mystic Staff"
  },
  "59": {
    "code": "energy_booster",
    "name": "Energy Booster",
    "zhName": "Energy Booster"
  },
  "60": {
    "code": "point_booster",
    "name": "Point Booster",
    "zhName": "Point Booster"
  },
  "61": {
    "code": "vitality_booster",
    "name": "Vitality Booster",
    "zhName": "Vitality Booster"
  },
  "62": {
    "code": "recipe_power_treads",
    "name": "recipe_power_treads",
    "zhName": "recipe_power_treads"
  },
  "63": {
    "code": "power_treads",
    "name": "Power Treads",
    "zhName": "动力鞋 (假腿)"
  },
  "64": {
    "code": "recipe_hand_of_midas",
    "name": "Hand of Midas Recipe",
    "zhName": "Hand of Midas Recipe"
  },
  "65": {
    "code": "hand_of_midas",
    "name": "Hand of Midas",
    "zhName": "迈达斯之手 (点金手)"
  },
  "66": {
    "code": "recipe_oblivion_staff",
    "name": "recipe_oblivion_staff",
    "zhName": "recipe_oblivion_staff"
  },
  "67": {
    "code": "oblivion_staff",
    "name": "Oblivion Staff",
    "zhName": "Oblivion Staff"
  },
  "68": {
    "code": "recipe_pers",
    "name": "recipe_pers",
    "zhName": "recipe_pers"
  },
  "69": {
    "code": "pers",
    "name": "Perseverance",
    "zhName": "Perseverance"
  },
  "70": {
    "code": "recipe_poor_mans_shield",
    "name": "recipe_poor_mans_shield",
    "zhName": "recipe_poor_mans_shield"
  },
  "71": {
    "code": "poor_mans_shield",
    "name": "Poor Man's Shield",
    "zhName": "Poor Man's Shield"
  },
  "72": {
    "code": "recipe_bracer",
    "name": "Bracer Recipe",
    "zhName": "Bracer Recipe"
  },
  "73": {
    "code": "bracer",
    "name": "Bracer",
    "zhName": "护腕"
  },
  "74": {
    "code": "recipe_wraith_band",
    "name": "Wraith Band Recipe",
    "zhName": "Wraith Band Recipe"
  },
  "75": {
    "code": "wraith_band",
    "name": "Wraith Band",
    "zhName": "幽灵系带"
  },
  "76": {
    "code": "recipe_null_talisman",
    "name": "Null Talisman Recipe",
    "zhName": "Null Talisman Recipe"
  },
  "77": {
    "code": "null_talisman",
    "name": "Null Talisman",
    "zhName": "空灵挂件"
  },
  "78": {
    "code": "recipe_mekansm",
    "name": "Mekansm Recipe",
    "zhName": "Mekansm Recipe"
  },
  "79": {
    "code": "mekansm",
    "name": "Mekansm",
    "zhName": "梅肯斯姆"
  },
  "80": {
    "code": "recipe_vladmir",
    "name": "recipe_vladmir",
    "zhName": "recipe_vladmir"
  },
  "81": {
    "code": "vladmir",
    "name": "Vladmir's Offering",
    "zhName": "弗拉迪米尔的祭品 (祭品)"
  },
  "85": {
    "code": "recipe_buckler",
    "name": "Buckler Recipe",
    "zhName": "Buckler Recipe"
  },
  "86": {
    "code": "buckler",
    "name": "Buckler",
    "zhName": "Buckler"
  },
  "87": {
    "code": "recipe_ring_of_basilius",
    "name": "Ring of Basilius Recipe",
    "zhName": "Ring of Basilius Recipe"
  },
  "88": {
    "code": "ring_of_basilius",
    "name": "Ring of Basilius",
    "zhName": "Ring of Basilius"
  },
  "89": {
    "code": "recipe_pipe",
    "name": "Pipe of Insight Recipe",
    "zhName": "Pipe of Insight Recipe"
  },
  "90": {
    "code": "pipe",
    "name": "Pipe of Insight",
    "zhName": "洞察烟斗"
  },
  "91": {
    "code": "recipe_urn_of_shadows",
    "name": "Urn of Shadows Recipe",
    "zhName": "Urn of Shadows Recipe"
  },
  "92": {
    "code": "urn_of_shadows",
    "name": "Urn of Shadows",
    "zhName": "影之灵龛 (骨灰)"
  },
  "93": {
    "code": "recipe_headdress",
    "name": "Headdress Recipe",
    "zhName": "Headdress Recipe"
  },
  "94": {
    "code": "headdress",
    "name": "Headdress",
    "zhName": "Headdress"
  },
  "95": {
    "code": "recipe_sheepstick",
    "name": "Scythe of Vyse Recipe",
    "zhName": "Scythe of Vyse Recipe"
  },
  "96": {
    "code": "sheepstick",
    "name": "Scythe of Vyse",
    "zhName": "邪恶镰刀 (羊刀)"
  },
  "97": {
    "code": "recipe_orchid",
    "name": "Orchid Malevolence Recipe",
    "zhName": "Orchid Malevolence Recipe"
  },
  "98": {
    "code": "orchid",
    "name": "Orchid Malevolence",
    "zhName": "紫苑"
  },
  "99": {
    "code": "recipe_cyclone",
    "name": "Eul's Scepter Recipe",
    "zhName": "Eul's Scepter Recipe"
  },
  "100": {
    "code": "cyclone",
    "name": "Eul's Scepter of Divinity",
    "zhName": "尤尔的神圣法杖 (风杖)"
  },
  "101": {
    "code": "recipe_force_staff",
    "name": "Force Staff Recipe",
    "zhName": "Force Staff Recipe"
  },
  "102": {
    "code": "force_staff",
    "name": "Force Staff",
    "zhName": "原力法杖 (推推棒)"
  },
  "103": {
    "code": "recipe_dagon",
    "name": "Dagon Recipe",
    "zhName": "Dagon Recipe"
  },
  "104": {
    "code": "dagon",
    "name": "Dagon",
    "zhName": "达贡之神力 (红杖)"
  },
  "105": {
    "code": "recipe_necronomicon",
    "name": "Necronomicon Recipe",
    "zhName": "Necronomicon Recipe"
  },
  "106": {
    "code": "necronomicon",
    "name": "Necronomicon",
    "zhName": "Necronomicon"
  },
  "107": {
    "code": "recipe_ultimate_scepter",
    "name": "recipe_ultimate_scepter",
    "zhName": "recipe_ultimate_scepter"
  },
  "108": {
    "code": "ultimate_scepter",
    "name": "Aghanim's Scepter",
    "zhName": "阿哈利姆神杖 (A杖)"
  },
  "109": {
    "code": "recipe_refresher",
    "name": "Refresher Orb Recipe",
    "zhName": "Refresher Orb Recipe"
  },
  "110": {
    "code": "refresher",
    "name": "Refresher Orb",
    "zhName": "刷新球"
  },
  "111": {
    "code": "recipe_assault",
    "name": "Assault Cuirass Recipe",
    "zhName": "Assault Cuirass Recipe"
  },
  "112": {
    "code": "assault",
    "name": "Assault Cuirass",
    "zhName": "强袭胸甲"
  },
  "113": {
    "code": "recipe_heart",
    "name": "Heart of Tarrasque Recipe",
    "zhName": "Heart of Tarrasque Recipe"
  },
  "114": {
    "code": "heart",
    "name": "Heart of Tarrasque",
    "zhName": "恐鳌之心 (龙心)"
  },
  "115": {
    "code": "recipe_black_king_bar",
    "name": "Black King Bar Recipe",
    "zhName": "Black King Bar Recipe"
  },
  "116": {
    "code": "black_king_bar",
    "name": "Black King Bar",
    "zhName": "黑皇杖 (BKB)"
  },
  "117": {
    "code": "aegis",
    "name": "Aegis of the Immortal",
    "zhName": "Aegis of the Immortal"
  },
  "118": {
    "code": "recipe_shivas_guard",
    "name": "Shiva's Guard Recipe",
    "zhName": "Shiva's Guard Recipe"
  },
  "119": {
    "code": "shivas_guard",
    "name": "Shiva's Guard",
    "zhName": "希瓦的守护 (冰甲)"
  },
  "120": {
    "code": "recipe_bloodstone",
    "name": "recipe_bloodstone",
    "zhName": "recipe_bloodstone"
  },
  "121": {
    "code": "bloodstone",
    "name": "Bloodstone",
    "zhName": "血精石"
  },
  "122": {
    "code": "recipe_sphere",
    "name": "Linken's Sphere Recipe",
    "zhName": "Linken's Sphere Recipe"
  },
  "123": {
    "code": "sphere",
    "name": "Linken's Sphere",
    "zhName": "Linken's Sphere"
  },
  "124": {
    "code": "recipe_vanguard",
    "name": "recipe_vanguard",
    "zhName": "recipe_vanguard"
  },
  "125": {
    "code": "vanguard",
    "name": "Vanguard",
    "zhName": "先锋盾"
  },
  "126": {
    "code": "recipe_blade_mail",
    "name": "Blade Mail Recipe",
    "zhName": "Blade Mail Recipe"
  },
  "127": {
    "code": "blade_mail",
    "name": "Blade Mail",
    "zhName": "刃甲"
  },
  "128": {
    "code": "recipe_soul_booster",
    "name": "recipe_soul_booster",
    "zhName": "recipe_soul_booster"
  },
  "129": {
    "code": "soul_booster",
    "name": "Soul Booster",
    "zhName": "Soul Booster"
  },
  "130": {
    "code": "recipe_hood_of_defiance",
    "name": "recipe_hood_of_defiance",
    "zhName": "recipe_hood_of_defiance"
  },
  "131": {
    "code": "hood_of_defiance",
    "name": "Hood of Defiance",
    "zhName": "挑战头巾"
  },
  "132": {
    "code": "recipe_rapier",
    "name": "recipe_rapier",
    "zhName": "recipe_rapier"
  },
  "133": {
    "code": "rapier",
    "name": "Divine Rapier",
    "zhName": "圣剑"
  },
  "134": {
    "code": "recipe_monkey_king_bar",
    "name": "Monkey King Bar Recipe",
    "zhName": "Monkey King Bar Recipe"
  },
  "135": {
    "code": "monkey_king_bar",
    "name": "Monkey King Bar",
    "zhName": "金箍棒 (MKB)"
  },
  "136": {
    "code": "recipe_radiance",
    "name": "recipe_radiance",
    "zhName": "recipe_radiance"
  },
  "137": {
    "code": "radiance",
    "name": "Radiance",
    "zhName": "辉耀"
  },
  "138": {
    "code": "recipe_butterfly",
    "name": "recipe_butterfly",
    "zhName": "recipe_butterfly"
  },
  "139": {
    "code": "butterfly",
    "name": "Butterfly",
    "zhName": "蝴蝶"
  },
  "140": {
    "code": "recipe_greater_crit",
    "name": "Daedalus Recipe",
    "zhName": "Daedalus Recipe"
  },
  "141": {
    "code": "greater_crit",
    "name": "Daedalus",
    "zhName": "代达罗斯之殇 (大炮)"
  },
  "142": {
    "code": "recipe_basher",
    "name": "Skull Basher Recipe",
    "zhName": "Skull Basher Recipe"
  },
  "143": {
    "code": "basher",
    "name": "Skull Basher",
    "zhName": "碎颅锤 (晕锤)"
  },
  "144": {
    "code": "recipe_bfury",
    "name": "Battle Fury Recipe",
    "zhName": "Battle Fury Recipe"
  },
  "145": {
    "code": "bfury",
    "name": "Battle Fury",
    "zhName": "狂战斧"
  },
  "146": {
    "code": "recipe_manta",
    "name": "Manta Style Recipe",
    "zhName": "Manta Style Recipe"
  },
  "147": {
    "code": "manta",
    "name": "Manta Style",
    "zhName": "幻影斧 (分身斧)"
  },
  "148": {
    "code": "recipe_lesser_crit",
    "name": "Crystalys Recipe",
    "zhName": "Crystalys Recipe"
  },
  "149": {
    "code": "lesser_crit",
    "name": "Crystalys",
    "zhName": "水晶剑"
  },
  "150": {
    "code": "recipe_armlet",
    "name": "Armlet of Mordiggian Recipe",
    "zhName": "Armlet of Mordiggian Recipe"
  },
  "151": {
    "code": "armlet",
    "name": "Armlet of Mordiggian",
    "zhName": "莫尔迪基安的臂章 (臂章)"
  },
  "152": {
    "code": "invis_sword",
    "name": "Shadow Blade",
    "zhName": "影刃 (隐刀)"
  },
  "153": {
    "code": "recipe_sange_and_yasha",
    "name": "recipe_sange_and_yasha",
    "zhName": "recipe_sange_and_yasha"
  },
  "154": {
    "code": "sange_and_yasha",
    "name": "Sange and Yasha",
    "zhName": "散夜对剑 (双剑)"
  },
  "155": {
    "code": "recipe_satanic",
    "name": "recipe_satanic",
    "zhName": "recipe_satanic"
  },
  "156": {
    "code": "satanic",
    "name": "Satanic",
    "zhName": "撒旦之邪力"
  },
  "157": {
    "code": "recipe_mjollnir",
    "name": "Mjollnir Recipe",
    "zhName": "Mjollnir Recipe"
  },
  "158": {
    "code": "mjollnir",
    "name": "Mjollnir",
    "zhName": "雷神之锤 (大雷锤)"
  },
  "159": {
    "code": "recipe_skadi",
    "name": "recipe_skadi",
    "zhName": "recipe_skadi"
  },
  "160": {
    "code": "skadi",
    "name": "Eye of Skadi",
    "zhName": "斯嘉蒂之眼 (冰眼)"
  },
  "161": {
    "code": "recipe_sange",
    "name": "Sange Recipe",
    "zhName": "Sange Recipe"
  },
  "162": {
    "code": "sange",
    "name": "Sange",
    "zhName": "散华"
  },
  "163": {
    "code": "recipe_helm_of_the_dominator",
    "name": "Helm of the Dominator Recipe",
    "zhName": "Helm of the Dominator Recipe"
  },
  "164": {
    "code": "helm_of_the_dominator",
    "name": "Helm of the Dominator",
    "zhName": "支配死灵 (支配)"
  },
  "165": {
    "code": "recipe_maelstrom",
    "name": "recipe_maelstrom",
    "zhName": "recipe_maelstrom"
  },
  "166": {
    "code": "maelstrom",
    "name": "Maelstrom",
    "zhName": "漩涡 (电锤)"
  },
  "167": {
    "code": "recipe_desolator",
    "name": "recipe_desolator",
    "zhName": "recipe_desolator"
  },
  "168": {
    "code": "desolator",
    "name": "Desolator",
    "zhName": "暗灭"
  },
  "169": {
    "code": "recipe_yasha",
    "name": "Yasha Recipe",
    "zhName": "Yasha Recipe"
  },
  "170": {
    "code": "yasha",
    "name": "Yasha",
    "zhName": "夜叉"
  },
  "171": {
    "code": "recipe_mask_of_madness",
    "name": "recipe_mask_of_madness",
    "zhName": "recipe_mask_of_madness"
  },
  "172": {
    "code": "mask_of_madness",
    "name": "Mask of Madness",
    "zhName": "疯狂面具 (疯脸)"
  },
  "173": {
    "code": "recipe_diffusal_blade",
    "name": "Diffusal Blade Recipe",
    "zhName": "Diffusal Blade Recipe"
  },
  "174": {
    "code": "diffusal_blade",
    "name": "Diffusal Blade",
    "zhName": "净魂之刃 (散失)"
  },
  "175": {
    "code": "recipe_ethereal_blade",
    "name": "Ethereal Blade Recipe",
    "zhName": "Ethereal Blade Recipe"
  },
  "176": {
    "code": "ethereal_blade",
    "name": "Ethereal Blade",
    "zhName": "虚灵之刃 (虚灵刀)"
  },
  "177": {
    "code": "recipe_soul_ring",
    "name": "Soul Ring Recipe",
    "zhName": "Soul Ring Recipe"
  },
  "178": {
    "code": "soul_ring",
    "name": "Soul Ring",
    "zhName": "灵魂之戒 (魂戒)"
  },
  "179": {
    "code": "recipe_arcane_boots",
    "name": "Arcane Boots Recipe",
    "zhName": "Arcane Boots Recipe"
  },
  "180": {
    "code": "arcane_boots",
    "name": "Arcane Boots",
    "zhName": "秘法鞋"
  },
  "181": {
    "code": "orb_of_venom",
    "name": "Orb of Venom",
    "zhName": "Orb of Venom"
  },
  "182": {
    "code": "stout_shield",
    "name": "Stout Shield",
    "zhName": "Stout Shield"
  },
  "183": {
    "code": "recipe_invis_sword",
    "name": "recipe_invis_sword",
    "zhName": "recipe_invis_sword"
  },
  "184": {
    "code": "recipe_ancient_janggo",
    "name": "Drum of Endurance Recipe",
    "zhName": "Drum of Endurance Recipe"
  },
  "185": {
    "code": "ancient_janggo",
    "name": "Drum of Endurance",
    "zhName": "Drum of Endurance"
  },
  "186": {
    "code": "recipe_medallion_of_courage",
    "name": "recipe_medallion_of_courage",
    "zhName": "recipe_medallion_of_courage"
  },
  "187": {
    "code": "medallion_of_courage",
    "name": "Medallion of Courage",
    "zhName": "勇气勋章"
  },
  "188": {
    "code": "smoke_of_deceit",
    "name": "Smoke of Deceit",
    "zhName": "诡计之雾"
  },
  "189": {
    "code": "recipe_veil_of_discord",
    "name": "Veil of Discord Recipe",
    "zhName": "Veil of Discord Recipe"
  },
  "190": {
    "code": "veil_of_discord",
    "name": "Veil of Discord",
    "zhName": "Veil of Discord"
  },
  "191": {
    "code": "recipe_necronomicon_2",
    "name": "recipe_necronomicon_2",
    "zhName": "recipe_necronomicon_2"
  },
  "192": {
    "code": "recipe_necronomicon_3",
    "name": "recipe_necronomicon_3",
    "zhName": "recipe_necronomicon_3"
  },
  "193": {
    "code": "necronomicon_2",
    "name": "Necronomicon",
    "zhName": "Necronomicon"
  },
  "194": {
    "code": "necronomicon_3",
    "name": "Necronomicon",
    "zhName": "Necronomicon"
  },
  "196": {
    "code": "diffusal_blade_2",
    "name": "Diffusal Blade",
    "zhName": "Diffusal Blade"
  },
  "197": {
    "code": "recipe_dagon_2",
    "name": "recipe_dagon_2",
    "zhName": "recipe_dagon_2"
  },
  "198": {
    "code": "recipe_dagon_3",
    "name": "recipe_dagon_3",
    "zhName": "recipe_dagon_3"
  },
  "199": {
    "code": "recipe_dagon_4",
    "name": "recipe_dagon_4",
    "zhName": "recipe_dagon_4"
  },
  "200": {
    "code": "recipe_dagon_5",
    "name": "recipe_dagon_5",
    "zhName": "recipe_dagon_5"
  },
  "201": {
    "code": "dagon_2",
    "name": "Dagon",
    "zhName": "Dagon"
  },
  "202": {
    "code": "dagon_3",
    "name": "Dagon",
    "zhName": "Dagon"
  },
  "203": {
    "code": "dagon_4",
    "name": "Dagon",
    "zhName": "Dagon"
  },
  "204": {
    "code": "dagon_5",
    "name": "Dagon",
    "zhName": "达贡之神力 5级"
  },
  "205": {
    "code": "recipe_rod_of_atos",
    "name": "Rod of Atos Recipe",
    "zhName": "Rod of Atos Recipe"
  },
  "206": {
    "code": "rod_of_atos",
    "name": "Rod of Atos",
    "zhName": "阿托斯之棍"
  },
  "207": {
    "code": "recipe_abyssal_blade",
    "name": "Abyssal Blade Recipe",
    "zhName": "Abyssal Blade Recipe"
  },
  "208": {
    "code": "abyssal_blade",
    "name": "Abyssal Blade",
    "zhName": "深渊之刃 (大晕锤)"
  },
  "209": {
    "code": "recipe_heavens_halberd",
    "name": "Heaven's Halberd Recipe",
    "zhName": "Heaven's Halberd Recipe"
  },
  "210": {
    "code": "heavens_halberd",
    "name": "Heaven's Halberd",
    "zhName": "天堂之戟"
  },
  "211": {
    "code": "recipe_ring_of_aquila",
    "name": "recipe_ring_of_aquila",
    "zhName": "recipe_ring_of_aquila"
  },
  "212": {
    "code": "ring_of_aquila",
    "name": "Ring of Aquila",
    "zhName": "Ring of Aquila"
  },
  "213": {
    "code": "recipe_tranquil_boots",
    "name": "recipe_tranquil_boots",
    "zhName": "recipe_tranquil_boots"
  },
  "214": {
    "code": "tranquil_boots",
    "name": "Tranquil Boots",
    "zhName": "静谧之鞋 (绿鞋)"
  },
  "215": {
    "code": "shadow_amulet",
    "name": "Shadow Amulet",
    "zhName": "Shadow Amulet"
  },
  "216": {
    "code": "enchanted_mango",
    "name": "Enchanted Mango",
    "zhName": "Enchanted Mango"
  },
  "217": {
    "code": "recipe_ward_dispenser",
    "name": "recipe_ward_dispenser",
    "zhName": "recipe_ward_dispenser"
  },
  "218": {
    "code": "ward_dispenser",
    "name": "Observer and Sentry Wards",
    "zhName": "守卫组合 (真假眼)"
  },
  "219": {
    "code": "recipe_travel_boots_2",
    "name": "recipe_travel_boots_2",
    "zhName": "recipe_travel_boots_2"
  },
  "220": {
    "code": "travel_boots_2",
    "name": "Boots of Travel 2",
    "zhName": "远行鞋 2级"
  },
  "221": {
    "code": "recipe_lotus_orb",
    "name": "Lotus Orb Recipe",
    "zhName": "Lotus Orb Recipe"
  },
  "222": {
    "code": "recipe_meteor_hammer",
    "name": "Meteor Hammer Recipe",
    "zhName": "Meteor Hammer Recipe"
  },
  "223": {
    "code": "meteor_hammer",
    "name": "Meteor Hammer",
    "zhName": "陨星锤"
  },
  "224": {
    "code": "recipe_nullifier",
    "name": "recipe_nullifier",
    "zhName": "recipe_nullifier"
  },
  "225": {
    "code": "nullifier",
    "name": "Nullifier",
    "zhName": "否决挂件 (否决)"
  },
  "226": {
    "code": "lotus_orb",
    "name": "Lotus Orb",
    "zhName": "莲花宝珠"
  },
  "227": {
    "code": "recipe_solar_crest",
    "name": "Solar Crest Recipe",
    "zhName": "Solar Crest Recipe"
  },
  "228": {
    "code": "recipe_octarine_core",
    "name": "Octarine Core Recipe",
    "zhName": "Octarine Core Recipe"
  },
  "229": {
    "code": "solar_crest",
    "name": "Solar Crest",
    "zhName": "烈日纹章 (大勋章)"
  },
  "230": {
    "code": "recipe_guardian_greaves",
    "name": "Guardian Greaves Recipe",
    "zhName": "Guardian Greaves Recipe"
  },
  "231": {
    "code": "guardian_greaves",
    "name": "Guardian Greaves",
    "zhName": "卫士胫甲 (大鞋)"
  },
  "232": {
    "code": "aether_lens",
    "name": "Aether Lens",
    "zhName": "Aether Lens"
  },
  "233": {
    "code": "recipe_aether_lens",
    "name": "Aether Lens Recipe",
    "zhName": "Aether Lens Recipe"
  },
  "234": {
    "code": "recipe_dragon_lance",
    "name": "Dragon Lance Recipe",
    "zhName": "Dragon Lance Recipe"
  },
  "235": {
    "code": "octarine_core",
    "name": "Octarine Core",
    "zhName": "玲珑心"
  },
  "236": {
    "code": "dragon_lance",
    "name": "Dragon Lance",
    "zhName": "魔龙枪"
  },
  "237": {
    "code": "faerie_fire",
    "name": "Faerie Fire",
    "zhName": "Faerie Fire"
  },
  "238": {
    "code": "recipe_iron_talon",
    "name": "Iron Talon Recipe",
    "zhName": "Iron Talon Recipe"
  },
  "239": {
    "code": "iron_talon",
    "name": "Iron Talon",
    "zhName": "Iron Talon"
  },
  "240": {
    "code": "blight_stone",
    "name": "Orb of Blight",
    "zhName": "Orb of Blight"
  },
  "241": {
    "code": "tango_single",
    "name": "Tango (Shared)",
    "zhName": "Tango (Shared)"
  },
  "242": {
    "code": "crimson_guard",
    "name": "Crimson Guard",
    "zhName": "赤红甲"
  },
  "243": {
    "code": "recipe_crimson_guard",
    "name": "Crimson Guard Recipe",
    "zhName": "Crimson Guard Recipe"
  },
  "244": {
    "code": "wind_lace",
    "name": "Wind Lace",
    "zhName": "Wind Lace"
  },
  "245": {
    "code": "recipe_bloodthorn",
    "name": "Bloodthorn Recipe",
    "zhName": "Bloodthorn Recipe"
  },
  "246": {
    "code": "recipe_moon_shard",
    "name": "recipe_moon_shard",
    "zhName": "recipe_moon_shard"
  },
  "247": {
    "code": "moon_shard",
    "name": "Moon Shard",
    "zhName": "银月之晶"
  },
  "248": {
    "code": "recipe_silver_edge",
    "name": "Silver Edge Recipe",
    "zhName": "Silver Edge Recipe"
  },
  "249": {
    "code": "silver_edge",
    "name": "Silver Edge",
    "zhName": "白银之锋 (大隐刀)"
  },
  "250": {
    "code": "bloodthorn",
    "name": "Bloodthorn",
    "zhName": "血棘"
  },
  "251": {
    "code": "recipe_echo_sabre",
    "name": "recipe_echo_sabre",
    "zhName": "recipe_echo_sabre"
  },
  "252": {
    "code": "echo_sabre",
    "name": "Echo Sabre",
    "zhName": "回音战刃 (连击刀)"
  },
  "253": {
    "code": "recipe_glimmer_cape",
    "name": "Glimmer Cape Recipe",
    "zhName": "Glimmer Cape Recipe"
  },
  "254": {
    "code": "glimmer_cape",
    "name": "Glimmer Cape",
    "zhName": "微光披风"
  },
  "255": {
    "code": "recipe_aeon_disk",
    "name": "Aeon Disk Recipe",
    "zhName": "Aeon Disk Recipe"
  },
  "256": {
    "code": "aeon_disk",
    "name": "Aeon Disk",
    "zhName": "永恒之盘 (盘子)"
  },
  "257": {
    "code": "tome_of_knowledge",
    "name": "Tome of Knowledge",
    "zhName": "Tome of Knowledge"
  },
  "258": {
    "code": "recipe_kaya",
    "name": "Kaya Recipe",
    "zhName": "Kaya Recipe"
  },
  "259": {
    "code": "kaya",
    "name": "Kaya",
    "zhName": "慧光"
  },
  "260": {
    "code": "refresher_shard",
    "name": "Refresher Shard",
    "zhName": "Refresher Shard"
  },
  "261": {
    "code": "crown",
    "name": "Crown",
    "zhName": "Crown"
  },
  "262": {
    "code": "recipe_hurricane_pike",
    "name": "Hurricane Pike Recipe",
    "zhName": "Hurricane Pike Recipe"
  },
  "263": {
    "code": "hurricane_pike",
    "name": "Hurricane Pike",
    "zhName": "飓风长戟 (大推推)"
  },
  "265": {
    "code": "infused_raindrop",
    "name": "Infused Raindrops",
    "zhName": "Infused Raindrops"
  },
  "266": {
    "code": "recipe_spirit_vessel",
    "name": "Spirit Vessel Recipe",
    "zhName": "Spirit Vessel Recipe"
  },
  "267": {
    "code": "spirit_vessel",
    "name": "Spirit Vessel",
    "zhName": "魂之灵瓮 (大骨灰)"
  },
  "268": {
    "code": "recipe_holy_locket",
    "name": "Holy Locket Recipe",
    "zhName": "Holy Locket Recipe"
  },
  "269": {
    "code": "holy_locket",
    "name": "Holy Locket",
    "zhName": "神圣锁子甲"
  },
  "270": {
    "code": "recipe_ultimate_scepter_2",
    "name": "Aghanim's Blessing Recipe",
    "zhName": "Aghanim's Blessing Recipe"
  },
  "271": {
    "code": "ultimate_scepter_2",
    "name": "Aghanim's Blessing",
    "zhName": "Aghanim's Blessing"
  },
  "272": {
    "code": "recipe_kaya_and_sange",
    "name": "recipe_kaya_and_sange",
    "zhName": "recipe_kaya_and_sange"
  },
  "273": {
    "code": "kaya_and_sange",
    "name": "Kaya and Sange",
    "zhName": "慧光和散华 (法抗双刀)"
  },
  "274": {
    "code": "recipe_yasha_and_kaya",
    "name": "recipe_yasha_and_kaya",
    "zhName": "recipe_yasha_and_kaya"
  },
  "275": {
    "code": "recipe_trident",
    "name": "Trident Recipe",
    "zhName": "Trident Recipe"
  },
  "276": {
    "code": "combo_breaker",
    "name": "combo_breaker",
    "zhName": "combo_breaker"
  },
  "277": {
    "code": "yasha_and_kaya",
    "name": "Yasha and Kaya",
    "zhName": "夜叉和慧光 (双刀)"
  },
  "279": {
    "code": "ring_of_tarrasque",
    "name": "Ring of Tarrasque",
    "zhName": "Ring of Tarrasque"
  },
  "286": {
    "code": "flying_courier",
    "name": "Flying Courier",
    "zhName": "Flying Courier"
  },
  "287": {
    "code": "keen_optic",
    "name": "Keen Optic",
    "zhName": "Keen Optic"
  },
  "288": {
    "code": "grove_bow",
    "name": "Grove Bow",
    "zhName": "Grove Bow"
  },
  "289": {
    "code": "quickening_charm",
    "name": "Quickening Charm",
    "zhName": "Quickening Charm"
  },
  "290": {
    "code": "philosophers_stone",
    "name": "Philosopher's Stone",
    "zhName": "Philosopher's Stone"
  },
  "291": {
    "code": "force_boots",
    "name": "Force Boots",
    "zhName": "Force Boots"
  },
  "292": {
    "code": "desolator_2",
    "name": "Stygian Desolator",
    "zhName": "Stygian Desolator"
  },
  "293": {
    "code": "phoenix_ash",
    "name": "Phoenix Ash",
    "zhName": "Phoenix Ash"
  },
  "294": {
    "code": "seer_stone",
    "name": "Seer Stone",
    "zhName": "Seer Stone"
  },
  "295": {
    "code": "greater_mango",
    "name": "greater_mango",
    "zhName": "greater_mango"
  },
  "297": {
    "code": "vampire_fangs",
    "name": "Vampire Fangs",
    "zhName": "Vampire Fangs"
  },
  "298": {
    "code": "craggy_coat",
    "name": "Craggy Coat",
    "zhName": "Craggy Coat"
  },
  "299": {
    "code": "greater_faerie_fire",
    "name": "Greater Faerie Fire",
    "zhName": "Greater Faerie Fire"
  },
  "300": {
    "code": "timeless_relic",
    "name": "Timeless Relic",
    "zhName": "Timeless Relic"
  },
  "301": {
    "code": "mirror_shield",
    "name": "Mirror Shield",
    "zhName": "Mirror Shield"
  },
  "302": {
    "code": "elixer",
    "name": "Elixir",
    "zhName": "Elixir"
  },
  "303": {
    "code": "recipe_ironwood_tree",
    "name": "recipe_ironwood_tree",
    "zhName": "recipe_ironwood_tree"
  },
  "304": {
    "code": "ironwood_tree",
    "name": "Ironwood Tree",
    "zhName": "Ironwood Tree"
  },
  "305": {
    "code": "royal_jelly",
    "name": "Royal Jelly",
    "zhName": "Royal Jelly"
  },
  "306": {
    "code": "pupils_gift",
    "name": "Pupil's Gift",
    "zhName": "Pupil's Gift"
  },
  "307": {
    "code": "tome_of_aghanim",
    "name": "Tome of Aghanim",
    "zhName": "Tome of Aghanim"
  },
  "308": {
    "code": "repair_kit",
    "name": "Repair Kit",
    "zhName": "Repair Kit"
  },
  "309": {
    "code": "mind_breaker",
    "name": "Mind Breaker",
    "zhName": "Mind Breaker"
  },
  "310": {
    "code": "third_eye",
    "name": "Third Eye",
    "zhName": "Third Eye"
  },
  "311": {
    "code": "spell_prism",
    "name": "Spell Prism",
    "zhName": "Spell Prism"
  },
  "312": {
    "code": "horizon",
    "name": "horizon",
    "zhName": "horizon"
  },
  "313": {
    "code": "fusion_rune",
    "name": "Fusion Rune",
    "zhName": "Fusion Rune"
  },
  "317": {
    "code": "recipe_fallen_sky",
    "name": "recipe_fallen_sky",
    "zhName": "recipe_fallen_sky"
  },
  "325": {
    "code": "princes_knife",
    "name": "Prince's Knife",
    "zhName": "Prince's Knife"
  },
  "326": {
    "code": "spider_legs",
    "name": "Spider Legs",
    "zhName": "Spider Legs"
  },
  "327": {
    "code": "helm_of_the_undying",
    "name": "Helm of the Undying",
    "zhName": "Helm of the Undying"
  },
  "328": {
    "code": "mango_tree",
    "name": "Mango Tree",
    "zhName": "Mango Tree"
  },
  "330": {
    "code": "witless_shako",
    "name": "Witless Shako",
    "zhName": "Witless Shako"
  },
  "331": {
    "code": "vambrace",
    "name": "Vambrace",
    "zhName": "Vambrace"
  },
  "334": {
    "code": "imp_claw",
    "name": "Imp Claw",
    "zhName": "Imp Claw"
  },
  "335": {
    "code": "flicker",
    "name": "Flicker",
    "zhName": "Flicker"
  },
  "336": {
    "code": "spy_gadget",
    "name": "Telescope",
    "zhName": "Telescope"
  },
  "349": {
    "code": "arcane_ring",
    "name": "Arcane Ring",
    "zhName": "Arcane Ring"
  },
  "354": {
    "code": "ocean_heart",
    "name": "Ocean Heart",
    "zhName": "Ocean Heart"
  },
  "355": {
    "code": "broom_handle",
    "name": "Broom Handle",
    "zhName": "Broom Handle"
  },
  "356": {
    "code": "trusty_shovel",
    "name": "Trusty Shovel",
    "zhName": "Trusty Shovel"
  },
  "357": {
    "code": "nether_shawl",
    "name": "Nether Shawl",
    "zhName": "Nether Shawl"
  },
  "358": {
    "code": "dragon_scale",
    "name": "Dragon Scale",
    "zhName": "Dragon Scale"
  },
  "359": {
    "code": "essence_ring",
    "name": "Essence Ring",
    "zhName": "Essence Ring"
  },
  "360": {
    "code": "clumsy_net",
    "name": "Clumsy Net",
    "zhName": "Clumsy Net"
  },
  "361": {
    "code": "enchanted_quiver",
    "name": "Enchanted Quiver",
    "zhName": "Enchanted Quiver"
  },
  "362": {
    "code": "ninja_gear",
    "name": "Ninja Gear",
    "zhName": "Ninja Gear"
  },
  "363": {
    "code": "illusionsts_cape",
    "name": "Illusionist's Cape",
    "zhName": "Illusionist's Cape"
  },
  "364": {
    "code": "havoc_hammer",
    "name": "Havoc Hammer",
    "zhName": "Havoc Hammer"
  },
  "365": {
    "code": "panic_button",
    "name": "Magic Lamp",
    "zhName": "Magic Lamp"
  },
  "366": {
    "code": "apex",
    "name": "Apex",
    "zhName": "Apex"
  },
  "367": {
    "code": "ballista",
    "name": "Ballista",
    "zhName": "Ballista"
  },
  "368": {
    "code": "woodland_striders",
    "name": "Woodland Striders",
    "zhName": "Woodland Striders"
  },
  "369": {
    "code": "trident",
    "name": "Trident",
    "zhName": "Trident"
  },
  "370": {
    "code": "demonicon",
    "name": "Book of the Dead",
    "zhName": "Book of the Dead"
  },
  "371": {
    "code": "fallen_sky",
    "name": "Fallen Sky",
    "zhName": "Fallen Sky"
  },
  "372": {
    "code": "pirate_hat",
    "name": "Pirate Hat",
    "zhName": "Pirate Hat"
  },
  "373": {
    "code": "dimensional_doorway",
    "name": "dimensional_doorway",
    "zhName": "dimensional_doorway"
  },
  "374": {
    "code": "ex_machina",
    "name": "Ex Machina",
    "zhName": "Ex Machina"
  },
  "375": {
    "code": "faded_broach",
    "name": "Faded Broach",
    "zhName": "Faded Broach"
  },
  "376": {
    "code": "paladin_sword",
    "name": "Paladin Sword",
    "zhName": "Paladin Sword"
  },
  "377": {
    "code": "minotaur_horn",
    "name": "Minotaur Horn",
    "zhName": "Minotaur Horn"
  },
  "378": {
    "code": "orb_of_destruction",
    "name": "Orb of Destruction",
    "zhName": "Orb of Destruction"
  },
  "379": {
    "code": "the_leveller",
    "name": "The Leveller",
    "zhName": "The Leveller"
  },
  "381": {
    "code": "titan_sliver",
    "name": "Titan Sliver",
    "zhName": "Titan Sliver"
  },
  "473": {
    "code": "voodoo_mask",
    "name": "Voodoo Mask",
    "zhName": "Voodoo Mask"
  },
  "485": {
    "code": "blitz_knuckles",
    "name": "Blitz Knuckles",
    "zhName": "Blitz Knuckles"
  },
  "533": {
    "code": "recipe_witch_blade",
    "name": "Witch Blade Recipe",
    "zhName": "Witch Blade Recipe"
  },
  "534": {
    "code": "witch_blade",
    "name": "Witch Blade",
    "zhName": "Witch Blade"
  },
  "565": {
    "code": "chipped_vest",
    "name": "Chipped Vest",
    "zhName": "Chipped Vest"
  },
  "566": {
    "code": "wizard_glass",
    "name": "wizard_glass",
    "zhName": "wizard_glass"
  },
  "569": {
    "code": "orb_of_corrosion",
    "name": "Orb of Corrosion",
    "zhName": "腐蚀之球"
  },
  "570": {
    "code": "gloves_of_travel",
    "name": "gloves_of_travel",
    "zhName": "gloves_of_travel"
  },
  "571": {
    "code": "trickster_cloak",
    "name": "Trickster Cloak",
    "zhName": "Trickster Cloak"
  },
  "573": {
    "code": "elven_tunic",
    "name": "Elven Tunic",
    "zhName": "Elven Tunic"
  },
  "574": {
    "code": "cloak_of_flames",
    "name": "Cloak of Flames",
    "zhName": "Cloak of Flames"
  },
  "575": {
    "code": "venom_gland",
    "name": "venom_gland",
    "zhName": "venom_gland"
  },
  "576": {
    "code": "gladiator_helm",
    "name": "gladiator_helm",
    "zhName": "gladiator_helm"
  },
  "577": {
    "code": "possessed_mask",
    "name": "Possessed Mask",
    "zhName": "Possessed Mask"
  },
  "578": {
    "code": "ancient_perseverance",
    "name": "ancient_perseverance",
    "zhName": "ancient_perseverance"
  },
  "582": {
    "code": "oakheart",
    "name": "oakheart",
    "zhName": "oakheart"
  },
  "585": {
    "code": "stormcrafter",
    "name": "Stormcrafter",
    "zhName": "Stormcrafter"
  },
  "588": {
    "code": "overflowing_elixir",
    "name": "overflowing_elixir",
    "zhName": "overflowing_elixir"
  },
  "589": {
    "code": "mysterious_hat",
    "name": "Fairy's Trinket",
    "zhName": "Fairy's Trinket"
  },
  "593": {
    "code": "fluffy_hat",
    "name": "Fluffy Hat",
    "zhName": "Fluffy Hat"
  },
  "596": {
    "code": "falcon_blade",
    "name": "Falcon Blade",
    "zhName": "猎鹰之刃"
  },
  "597": {
    "code": "recipe_mage_slayer",
    "name": "recipe_mage_slayer",
    "zhName": "recipe_mage_slayer"
  },
  "598": {
    "code": "mage_slayer",
    "name": "Mage Slayer",
    "zhName": "法师克星"
  },
  "599": {
    "code": "recipe_falcon_blade",
    "name": "Falcon Blade Recipe",
    "zhName": "Falcon Blade Recipe"
  },
  "600": {
    "code": "overwhelming_blink",
    "name": "Overwhelming Blink",
    "zhName": "强袭闪烁 (大跳刀)"
  },
  "603": {
    "code": "swift_blink",
    "name": "Swift Blink",
    "zhName": "迅捷闪烁 (敏捷跳刀)"
  },
  "604": {
    "code": "arcane_blink",
    "name": "Arcane Blink",
    "zhName": "秘法闪烁 (智力跳刀)"
  },
  "606": {
    "code": "recipe_arcane_blink",
    "name": "Arcane Blink Recipe",
    "zhName": "Arcane Blink Recipe"
  },
  "607": {
    "code": "recipe_swift_blink",
    "name": "Swift Blink Recipe",
    "zhName": "Swift Blink Recipe"
  },
  "608": {
    "code": "recipe_overwhelming_blink",
    "name": "Overwhelming Blink Recipe",
    "zhName": "Overwhelming Blink Recipe"
  },
  "609": {
    "code": "aghanims_shard",
    "name": "Aghanim's Shard",
    "zhName": "阿哈利姆魔晶"
  },
  "610": {
    "code": "wind_waker",
    "name": "Wind Waker",
    "zhName": "风之杖 (大风杖)"
  },
  "612": {
    "code": "recipe_wind_waker",
    "name": "Wind Waker Recipe",
    "zhName": "Wind Waker Recipe"
  },
  "633": {
    "code": "recipe_helm_of_the_overlord",
    "name": "Helm of the Overlord Recipe",
    "zhName": "Helm of the Overlord Recipe"
  },
  "635": {
    "code": "helm_of_the_overlord",
    "name": "Helm of the Overlord",
    "zhName": "终极支配 (大支配)"
  },
  "637": {
    "code": "star_mace",
    "name": "star_mace",
    "zhName": "star_mace"
  },
  "638": {
    "code": "penta_edged_sword",
    "name": "Penta-Edged Sword",
    "zhName": "Penta-Edged Sword"
  },
  "640": {
    "code": "recipe_orb_of_corrosion",
    "name": "recipe_orb_of_corrosion",
    "zhName": "recipe_orb_of_corrosion"
  },
  "653": {
    "code": "recipe_grandmasters_glaive",
    "name": "recipe_grandmasters_glaive",
    "zhName": "recipe_grandmasters_glaive"
  },
  "655": {
    "code": "grandmasters_glaive",
    "name": "grandmasters_glaive",
    "zhName": "grandmasters_glaive"
  },
  "674": {
    "code": "warhammer",
    "name": "warhammer",
    "zhName": "warhammer"
  },
  "675": {
    "code": "psychic_headband",
    "name": "Psychic Headband",
    "zhName": "Psychic Headband"
  },
  "676": {
    "code": "ceremonial_robe",
    "name": "Ceremonial Robe",
    "zhName": "Ceremonial Robe"
  },
  "677": {
    "code": "book_of_shadows",
    "name": "Book of Shadows",
    "zhName": "Book of Shadows"
  },
  "678": {
    "code": "giants_ring",
    "name": "Giant's Ring",
    "zhName": "Giant's Ring"
  },
  "679": {
    "code": "vengeances_shadow",
    "name": "vengeances_shadow",
    "zhName": "vengeances_shadow"
  },
  "680": {
    "code": "bullwhip",
    "name": "Bullwhip",
    "zhName": "Bullwhip"
  },
  "686": {
    "code": "quicksilver_amulet",
    "name": "Quicksilver Amulet",
    "zhName": "Quicksilver Amulet"
  },
  "691": {
    "code": "recipe_eternal_shroud",
    "name": "Eternal Shroud Recipe",
    "zhName": "Eternal Shroud Recipe"
  },
  "692": {
    "code": "eternal_shroud",
    "name": "Eternal Shroud",
    "zhName": "永恒法衣"
  },
  "725": {
    "code": "aghanims_shard_roshan",
    "name": "Aghanim's Shard - Consumable",
    "zhName": "Aghanim's Shard - Consumable"
  },
  "727": {
    "code": "ultimate_scepter_roshan",
    "name": "Aghanim's Blessing - Roshan",
    "zhName": "Aghanim's Blessing - Roshan"
  },
  "731": {
    "code": "satchel",
    "name": "satchel",
    "zhName": "satchel"
  },
  "824": {
    "code": "assassins_dagger",
    "name": "assassins_dagger",
    "zhName": "assassins_dagger"
  },
  "825": {
    "code": "ascetic_cap",
    "name": "Ascetic's Cap",
    "zhName": "Ascetic's Cap"
  },
  "826": {
    "code": "sample_picker",
    "name": "sample_picker",
    "zhName": "sample_picker"
  },
  "827": {
    "code": "icarus_wings",
    "name": "icarus_wings",
    "zhName": "icarus_wings"
  },
  "828": {
    "code": "misericorde",
    "name": "Brigand's Blade",
    "zhName": "Brigand's Blade"
  },
  "829": {
    "code": "force_field",
    "name": "Arcanist's Armor",
    "zhName": "Arcanist's Armor"
  },
  "834": {
    "code": "black_powder_bag",
    "name": "Blast Rig",
    "zhName": "Blast Rig"
  },
  "835": {
    "code": "paintball",
    "name": "Fae Grenade",
    "zhName": "Fae Grenade"
  },
  "836": {
    "code": "light_robes",
    "name": "light_robes",
    "zhName": "light_robes"
  },
  "837": {
    "code": "heavy_blade",
    "name": "Witchbane",
    "zhName": "Witchbane"
  },
  "838": {
    "code": "unstable_wand",
    "name": "Pig Pole",
    "zhName": "Pig Pole"
  },
  "839": {
    "code": "fortitude_ring",
    "name": "fortitude_ring",
    "zhName": "fortitude_ring"
  },
  "840": {
    "code": "pogo_stick",
    "name": "Tumbler's Toy",
    "zhName": "Tumbler's Toy"
  },
  "849": {
    "code": "mechanical_arm",
    "name": "mechanical_arm",
    "zhName": "mechanical_arm"
  },
  "907": {
    "code": "recipe_wraith_pact",
    "name": "recipe_wraith_pact",
    "zhName": "recipe_wraith_pact"
  },
  "908": {
    "code": "wraith_pact",
    "name": "Wraith Pact",
    "zhName": "Wraith Pact"
  },
  "910": {
    "code": "recipe_revenants_brooch",
    "name": "Revenant's Brooch Recipe",
    "zhName": "Revenant's Brooch Recipe"
  },
  "911": {
    "code": "revenants_brooch",
    "name": "Revenant's Brooch",
    "zhName": "亡灵胸针"
  },
  "930": {
    "code": "recipe_boots_of_bearing",
    "name": "recipe_boots_of_bearing",
    "zhName": "recipe_boots_of_bearing"
  },
  "931": {
    "code": "boots_of_bearing",
    "name": "Boots of Bearing",
    "zhName": "宽容之靴"
  },
  "938": {
    "code": "slime_vial",
    "name": "slime_vial",
    "zhName": "slime_vial"
  },
  "939": {
    "code": "harpoon",
    "name": "Harpoon",
    "zhName": "鱼叉"
  },
  "940": {
    "code": "wand_of_the_brine",
    "name": "wand_of_the_brine",
    "zhName": "wand_of_the_brine"
  },
  "945": {
    "code": "seeds_of_serenity",
    "name": "Seeds of Serenity",
    "zhName": "Seeds of Serenity"
  },
  "946": {
    "code": "lance_of_pursuit",
    "name": "Lance of Pursuit",
    "zhName": "Lance of Pursuit"
  },
  "947": {
    "code": "occult_bracelet",
    "name": "Occult Bracelet",
    "zhName": "Occult Bracelet"
  },
  "948": {
    "code": "tome_of_omniscience",
    "name": "tome_of_omniscience",
    "zhName": "tome_of_omniscience"
  },
  "949": {
    "code": "ogre_seal_totem",
    "name": "Ogre Seal Totem",
    "zhName": "Ogre Seal Totem"
  },
  "950": {
    "code": "defiant_shell",
    "name": "Defiant Shell",
    "zhName": "Defiant Shell"
  },
  "968": {
    "code": "arcane_scout",
    "name": "arcane_scout",
    "zhName": "arcane_scout"
  },
  "969": {
    "code": "barricade",
    "name": "barricade",
    "zhName": "barricade"
  },
  "990": {
    "code": "eye_of_the_vizier",
    "name": "Eye of the Vizier",
    "zhName": "Eye of the Vizier"
  },
  "998": {
    "code": "manacles_of_power",
    "name": "manacles_of_power",
    "zhName": "manacles_of_power"
  },
  "1000": {
    "code": "bottomless_chalice",
    "name": "bottomless_chalice",
    "zhName": "bottomless_chalice"
  },
  "1017": {
    "code": "wand_of_sanctitude",
    "name": "wand_of_sanctitude",
    "zhName": "wand_of_sanctitude"
  },
  "1021": {
    "code": "river_painter",
    "name": "River Vial: Chrome",
    "zhName": "River Vial: Chrome"
  },
  "1022": {
    "code": "river_painter2",
    "name": "River Vial: Dry",
    "zhName": "River Vial: Dry"
  },
  "1023": {
    "code": "river_painter3",
    "name": "River Vial: Slime",
    "zhName": "River Vial: Slime"
  },
  "1024": {
    "code": "river_painter4",
    "name": "River Vial: Oil",
    "zhName": "River Vial: Oil"
  },
  "1025": {
    "code": "river_painter5",
    "name": "River Vial: Electrified",
    "zhName": "River Vial: Electrified"
  },
  "1026": {
    "code": "river_painter6",
    "name": "River Vial: Potion",
    "zhName": "River Vial: Potion"
  },
  "1027": {
    "code": "river_painter7",
    "name": "River Vial: Blood",
    "zhName": "River Vial: Blood"
  },
  "1028": {
    "code": "mutation_tombstone",
    "name": "Tombstone",
    "zhName": "Tombstone"
  },
  "1029": {
    "code": "super_blink",
    "name": "super_blink",
    "zhName": "super_blink"
  },
  "1030": {
    "code": "pocket_tower",
    "name": "Pocket Tower",
    "zhName": "Pocket Tower"
  },
  "1032": {
    "code": "pocket_roshan",
    "name": "Pocket Roshan",
    "zhName": "Pocket Roshan"
  },
  "1076": {
    "code": "specialists_array",
    "name": "Specialist's Array",
    "zhName": "Specialist's Array"
  },
  "1077": {
    "code": "dagger_of_ristul",
    "name": "Dagger of Ristul",
    "zhName": "Dagger of Ristul"
  },
  "1090": {
    "code": "muertas_gun",
    "name": "Mercy & Grace",
    "zhName": "Mercy & Grace"
  },
  "1091": {
    "code": "samurai_tabi",
    "name": "samurai_tabi",
    "zhName": "samurai_tabi"
  },
  "1092": {
    "code": "recipe_hermes_sandals",
    "name": "recipe_hermes_sandals",
    "zhName": "recipe_hermes_sandals"
  },
  "1093": {
    "code": "hermes_sandals",
    "name": "hermes_sandals",
    "zhName": "hermes_sandals"
  },
  "1094": {
    "code": "recipe_lunar_crest",
    "name": "recipe_lunar_crest",
    "zhName": "recipe_lunar_crest"
  },
  "1095": {
    "code": "lunar_crest",
    "name": "lunar_crest",
    "zhName": "lunar_crest"
  },
  "1096": {
    "code": "recipe_disperser",
    "name": "Disperser Recipe",
    "zhName": "Disperser Recipe"
  },
  "1097": {
    "code": "disperser",
    "name": "Disperser",
    "zhName": "驱散之刃"
  },
  "1098": {
    "code": "recipe_samurai_tabi",
    "name": "recipe_samurai_tabi",
    "zhName": "recipe_samurai_tabi"
  },
  "1099": {
    "code": "recipe_witches_switch",
    "name": "recipe_witches_switch",
    "zhName": "recipe_witches_switch"
  },
  "1100": {
    "code": "witches_switch",
    "name": "witches_switch",
    "zhName": "witches_switch"
  },
  "1101": {
    "code": "recipe_harpoon",
    "name": "Harpoon Recipe",
    "zhName": "Harpoon Recipe"
  },
  "1106": {
    "code": "recipe_phylactery",
    "name": "Phylactery Recipe",
    "zhName": "Phylactery Recipe"
  },
  "1107": {
    "code": "phylactery",
    "name": "Phylactery",
    "zhName": "命石法器"
  },
  "1122": {
    "code": "diadem",
    "name": "Diadem",
    "zhName": "Diadem"
  },
  "1123": {
    "code": "blood_grenade",
    "name": "Blood Grenade",
    "zhName": "Blood Grenade"
  },
  "1124": {
    "code": "spark_of_courage",
    "name": "Spark of Courage",
    "zhName": "Spark of Courage"
  },
  "1125": {
    "code": "cornucopia",
    "name": "Cornucopia",
    "zhName": "Cornucopia"
  },
  "1127": {
    "code": "recipe_pavise",
    "name": "Pavise Recipe",
    "zhName": "Pavise Recipe"
  },
  "1128": {
    "code": "pavise",
    "name": "Pavise",
    "zhName": "Pavise"
  },
  "1154": {
    "code": "royale_with_cheese",
    "name": "Block of Cheese",
    "zhName": "Block of Cheese"
  },
  "1156": {
    "code": "ancient_guardian",
    "name": "Ancient Guardian",
    "zhName": "Ancient Guardian"
  },
  "1157": {
    "code": "safety_bubble",
    "name": "Safety Bubble",
    "zhName": "Safety Bubble"
  },
  "1158": {
    "code": "whisper_of_the_dread",
    "name": "Whisper of the Dread",
    "zhName": "Whisper of the Dread"
  },
  "1159": {
    "code": "nemesis_curse",
    "name": "Nemesis Curse",
    "zhName": "Nemesis Curse"
  },
  "1160": {
    "code": "avianas_feather",
    "name": "Aviana's Feather",
    "zhName": "Aviana's Feather"
  },
  "1161": {
    "code": "unwavering_condition",
    "name": "Unwavering Condition",
    "zhName": "Unwavering Condition"
  },
  "1162": {
    "code": "halo",
    "name": "halo",
    "zhName": "halo"
  },
  "1163": {
    "code": "recipe_aetherial_halo",
    "name": "recipe_aetherial_halo",
    "zhName": "recipe_aetherial_halo"
  },
  "1164": {
    "code": "aetherial_halo",
    "name": "aetherial_halo",
    "zhName": "aetherial_halo"
  },
  "1167": {
    "code": "light_collector",
    "name": "Light Collector",
    "zhName": "Light Collector"
  },
  "1168": {
    "code": "rattlecage",
    "name": "Rattlecage",
    "zhName": "Rattlecage"
  },
  "1440": {
    "code": "black_grimoire",
    "name": "Black Grimoire\\n(Warlock)",
    "zhName": "Black Grimoire\\n(Warlock)"
  },
  "1441": {
    "code": "grisgris",
    "name": "Gris-Gris",
    "zhName": "Gris-Gris"
  },
  "1466": {
    "code": "gungir",
    "name": "Gleipnir",
    "zhName": "Gleipnir"
  },
  "1487": {
    "code": "claddish_spyglass",
    "name": "claddish_spyglass",
    "zhName": "claddish_spyglass"
  },
  "1565": {
    "code": "recipe_gungir",
    "name": "Gleipnir Recipe",
    "zhName": "Gleipnir Recipe"
  },
  "1575": {
    "code": "orb_of_frost",
    "name": "Orb of Frost",
    "zhName": "Orb of Frost"
  },
  "1576": {
    "code": "enhancement_vast",
    "name": "Vast",
    "zhName": "Vast"
  },
  "1577": {
    "code": "enhancement_quickened",
    "name": "Quickened",
    "zhName": "Quickened"
  },
  "1578": {
    "code": "cursed_circlet",
    "name": "cursed_circlet",
    "zhName": "cursed_circlet"
  },
  "1579": {
    "code": "ogre_heart",
    "name": "ogre_heart",
    "zhName": "ogre_heart"
  },
  "1580": {
    "code": "neutral_tabi",
    "name": "neutral_tabi",
    "zhName": "neutral_tabi"
  },
  "1581": {
    "code": "enhancement_audacious",
    "name": "Audacious",
    "zhName": "Audacious"
  },
  "1582": {
    "code": "hellbear_totem",
    "name": "hellbear_totem",
    "zhName": "hellbear_totem"
  },
  "1583": {
    "code": "enhancement_mystical",
    "name": "Mystical",
    "zhName": "Mystical"
  },
  "1584": {
    "code": "enhancement_alert",
    "name": "Alert",
    "zhName": "Alert"
  },
  "1585": {
    "code": "enhancement_brawny",
    "name": "Brawny",
    "zhName": "Brawny"
  },
  "1586": {
    "code": "enhancement_tough",
    "name": "Tough",
    "zhName": "Tough"
  },
  "1587": {
    "code": "enhancement_feverish",
    "name": "Feverish",
    "zhName": "Feverish"
  },
  "1588": {
    "code": "enhancement_fleetfooted",
    "name": "Fleetfooted",
    "zhName": "Fleetfooted"
  },
  "1589": {
    "code": "enhancement_crude",
    "name": "Crude",
    "zhName": "Crude"
  },
  "1590": {
    "code": "enhancement_boundless",
    "name": "Boundless",
    "zhName": "Boundless"
  },
  "1591": {
    "code": "enhancement_wise",
    "name": "Wise",
    "zhName": "Wise"
  },
  "1592": {
    "code": "enhancement_timeless",
    "name": "Timeless",
    "zhName": "Timeless"
  },
  "1593": {
    "code": "enhancement_greedy",
    "name": "Greedy",
    "zhName": "Greedy"
  },
  "1594": {
    "code": "enhancement_vampiric",
    "name": "Vampiric",
    "zhName": "Vampiric"
  },
  "1595": {
    "code": "enhancement_keen_eyed",
    "name": "Keen-eyed",
    "zhName": "Keen-eyed"
  },
  "1596": {
    "code": "enhancement_evolved",
    "name": "Evolved",
    "zhName": "Evolved"
  },
  "1597": {
    "code": "enhancement_titanic",
    "name": "Titanic",
    "zhName": "Titanic"
  },
  "1598": {
    "code": "unrelenting_eye",
    "name": "Unrelenting Eye",
    "zhName": "Unrelenting Eye"
  },
  "1599": {
    "code": "mana_draught",
    "name": "Mana Draught",
    "zhName": "Mana Draught"
  },
  "1600": {
    "code": "rippers_lash",
    "name": "Ripper's Lash",
    "zhName": "Ripper's Lash"
  },
  "1601": {
    "code": "crippling_crossbow",
    "name": "Crippling Crossbow",
    "zhName": "Crippling Crossbow"
  },
  "1602": {
    "code": "gale_guard",
    "name": "Gale Guard",
    "zhName": "Gale Guard"
  },
  "1603": {
    "code": "gunpowder_gauntlets",
    "name": "Gunpowder Gauntlet",
    "zhName": "Gunpowder Gauntlet"
  },
  "1604": {
    "code": "searing_signet",
    "name": "Searing Signet",
    "zhName": "Searing Signet"
  },
  "1605": {
    "code": "serrated_shiv",
    "name": "Serrated Shiv",
    "zhName": "Serrated Shiv"
  },
  "1606": {
    "code": "polliwog_charm",
    "name": "Pollywog Charm",
    "zhName": "Pollywog Charm"
  },
  "1607": {
    "code": "magnifying_monocle",
    "name": "Magnifying Monocle",
    "zhName": "Magnifying Monocle"
  },
  "1608": {
    "code": "pyrrhic_cloak",
    "name": "Pyrrhic Cloak",
    "zhName": "Pyrrhic Cloak"
  },
  "1609": {
    "code": "madstone_bundle",
    "name": "Madstone Bundle",
    "zhName": "Madstone Bundle"
  },
  "1610": {
    "code": "miniboss_minion_summoner",
    "name": "miniboss_minion_summoner",
    "zhName": "miniboss_minion_summoner"
  },
  "1636": {
    "code": "crystal_raindrop",
    "name": "crystal_raindrop",
    "zhName": "crystal_raindrop"
  },
  "1637": {
    "code": "kobold_cup",
    "name": "Kobold Cup",
    "zhName": "Kobold Cup"
  },
  "1638": {
    "code": "dormant_curio",
    "name": "Dormant Curio",
    "zhName": "Dormant Curio"
  },
  "1639": {
    "code": "sisters_shroud",
    "name": "Sister's Shroud",
    "zhName": "Sister's Shroud"
  },
  "1640": {
    "code": "jidi_pollen_bag",
    "name": "Jidi Pollen Bag",
    "zhName": "Jidi Pollen Bag"
  },
  "1641": {
    "code": "outworld_staff",
    "name": "Outworld Staff",
    "zhName": "Outworld Staff"
  },
  "1642": {
    "code": "dezun_bloodrite",
    "name": "Dezun Bloodrite",
    "zhName": "Dezun Bloodrite"
  },
  "1643": {
    "code": "giant_maul",
    "name": "Giant's Maul",
    "zhName": "Giant's Maul"
  },
  "1644": {
    "code": "divine_regalia",
    "name": "Divine Regalia",
    "zhName": "Divine Regalia"
  },
  "1645": {
    "code": "divine_regalia_broken",
    "name": "Disgraced Regalia",
    "zhName": "Disgraced Regalia"
  },
  "1646": {
    "code": "circlet_of_the_flayed_twins",
    "name": "circlet_of_the_flayed_twins",
    "zhName": "circlet_of_the_flayed_twins"
  },
  "1647": {
    "code": "enhancement_fierce",
    "name": "Fierce",
    "zhName": "Fierce"
  },
  "1648": {
    "code": "enhancement_dominant",
    "name": "Dominant",
    "zhName": "Dominant"
  },
  "1649": {
    "code": "enhancement_restorative",
    "name": "Restorative",
    "zhName": "Restorative"
  },
  "1650": {
    "code": "enhancement_thick",
    "name": "Thick",
    "zhName": "Thick"
  },
  "1651": {
    "code": "enhancement_curious",
    "name": "Unleashed",
    "zhName": "Unleashed"
  },
  "1652": {
    "code": "furion_gold_bag",
    "name": "Bag of Gold",
    "zhName": "Bag of Gold"
  },
  "1715": {
    "code": "recipe_specialists_array",
    "name": "recipe_specialists_array",
    "zhName": "recipe_specialists_array"
  },
  "1716": {
    "code": "weighted_dice",
    "name": "Weighted Dice",
    "zhName": "Weighted Dice"
  },
  "1717": {
    "code": "ash_legion_shield",
    "name": "Ash Legion Shield",
    "zhName": "Ash Legion Shield"
  },
  "1718": {
    "code": "riftshadow_prism",
    "name": "Riftshadow Prism",
    "zhName": "Riftshadow Prism"
  },
  "1719": {
    "code": "metamorphic_mandible",
    "name": "Metamorphic Mandible",
    "zhName": "Metamorphic Mandible"
  },
  "1720": {
    "code": "idol_of_screeauk",
    "name": "Idol of Scree'auk",
    "zhName": "Idol of Scree'auk"
  },
  "1721": {
    "code": "flayers_bota",
    "name": "Flayer's Bota",
    "zhName": "Flayer's Bota"
  },
  "1800": {
    "code": "recipe_caster_rapier",
    "name": "recipe_caster_rapier",
    "zhName": "recipe_caster_rapier"
  },
  "1801": {
    "code": "caster_rapier",
    "name": "caster_rapier",
    "zhName": "caster_rapier"
  },
  "1802": {
    "code": "tiara_of_selemene",
    "name": "Tiara of Selemene",
    "zhName": "Tiara of Selemene"
  },
  "1803": {
    "code": "doubloon",
    "name": "Doubloon",
    "zhName": "Doubloon"
  },
  "1804": {
    "code": "roshans_banner",
    "name": "Roshan's Banner",
    "zhName": "Roshan's Banner"
  },
  "1805": {
    "code": "recipe_devastator",
    "name": "Parasma Recipe",
    "zhName": "Parasma Recipe"
  },
  "1806": {
    "code": "devastator",
    "name": "Parasma",
    "zhName": "Parasma"
  },
  "1807": {
    "code": "recipe_angels_demise",
    "name": "recipe_angels_demise",
    "zhName": "recipe_angels_demise"
  },
  "1808": {
    "code": "angels_demise",
    "name": "Khanda",
    "zhName": "Khanda"
  },
  "1847": {
    "code": "splintmail",
    "name": "Splintmail",
    "zhName": "Splintmail"
  },
  "1848": {
    "code": "shawl",
    "name": "Shawl",
    "zhName": "Shawl"
  },
  "1849": {
    "code": "wizard_hat",
    "name": "Wizard Hat",
    "zhName": "Wizard Hat"
  },
  "1850": {
    "code": "eldwurms_edda",
    "name": "Eldwurm's Edda",
    "zhName": "Eldwurm's Edda"
  },
  "1851": {
    "code": "recipe_essence_distiller",
    "name": "Essence Distiller Recipe",
    "zhName": "Essence Distiller Recipe"
  },
  "1852": {
    "code": "essence_distiller",
    "name": "Essence Distiller",
    "zhName": "Essence Distiller"
  },
  "1853": {
    "code": "recipe_consecrated_wraps",
    "name": "Consecrated Wraps Recipe",
    "zhName": "Consecrated Wraps Recipe"
  },
  "1854": {
    "code": "consecrated_wraps",
    "name": "Consecrated Wraps",
    "zhName": "Consecrated Wraps"
  },
  "1855": {
    "code": "recipe_crellas_crozier",
    "name": "Crella's Crozier Recipe",
    "zhName": "Crella's Crozier Recipe"
  },
  "1856": {
    "code": "crellas_crozier",
    "name": "Crella's Crozier",
    "zhName": "Crella's Crozier"
  },
  "1857": {
    "code": "recipe_hydras_breath",
    "name": "recipe_hydras_breath",
    "zhName": "recipe_hydras_breath"
  },
  "1858": {
    "code": "hydras_breath",
    "name": "Hydra's Breath",
    "zhName": "Hydra's Breath"
  },
  "1859": {
    "code": "spellslinger",
    "name": "Spellslinger",
    "zhName": "Spellslinger"
  },
  "1860": {
    "code": "prophets_pendulum",
    "name": "Prophet's Pendulum",
    "zhName": "Prophet's Pendulum"
  },
  "1861": {
    "code": "stonefeather_satchel",
    "name": "Stonefeather Satchel",
    "zhName": "Stonefeather Satchel"
  },
  "1862": {
    "code": "enchanters_bauble",
    "name": "Enchanter's Bauble",
    "zhName": "Enchanter's Bauble"
  },
  "1863": {
    "code": "harmonizer",
    "name": "Harmonizer",
    "zhName": "Harmonizer"
  },
  "1864": {
    "code": "conjurers_catalyst",
    "name": "Conjurer's Catalyst",
    "zhName": "Conjurer's Catalyst"
  },
  "1865": {
    "code": "enhancement_vital",
    "name": "Vital",
    "zhName": "Vital"
  },
  "1866": {
    "code": "enhancement_hulking",
    "name": "Hulking",
    "zhName": "Hulking"
  },
  "1867": {
    "code": "enhancement_manic",
    "name": "Manic",
    "zhName": "Manic"
  },
  "1868": {
    "code": "foragers_kit",
    "name": "Forager's Kit",
    "zhName": "Forager's Kit"
  },
  "1869": {
    "code": "foragers_health",
    "name": "Vital Toadstool",
    "zhName": "Vital Toadstool"
  },
  "1870": {
    "code": "foragers_stats",
    "name": "Ironwood Nut",
    "zhName": "Ironwood Nut"
  },
  "1871": {
    "code": "foragers_mana",
    "name": "Tomo'kan Ringcap",
    "zhName": "Tomo'kan Ringcap"
  },
  "1872": {
    "code": "chasm_stone",
    "name": "Chasm Stone",
    "zhName": "Chasm Stone"
  },
  "1873": {
    "code": "partisans_brand",
    "name": "Partisan's Brand",
    "zhName": "Partisan's Brand"
  },
  "1874": {
    "code": "enhancement_nimble",
    "name": "Nimble",
    "zhName": "Nimble"
  },
  "1875": {
    "code": "tidehunter_fish",
    "name": "Leviathan's Fish",
    "zhName": "Leviathan's Fish"
  },
  "1880": {
    "code": "red_ledger",
    "name": "Red Ledger",
    "zhName": "悬红"
  },
  "1882": {
    "code": "vile_phial",
    "name": "Vile Phial",
    "zhName": "邪恶药瓶"
  },
  "1911": {
    "code": "helm_of_the_hivemind",
    "name": "Helm of the Hivemind",
    "zhName": "虫巢思维头盔"
  },
  "1916": {
    "code": "brick",
    "name": "Brick",
    "zhName": "板砖"
  },
  "1917": {
    "code": "balmhook",
    "name": "Balmhook",
    "zhName": "镇痛之钩"
  },
  "1942": {
    "code": "bloodslinger",
    "name": "Bloodslinger",
    "zhName": "血腥投带"
  },
  "1944": {
    "code": "ristuls_devotion",
    "name": "Ristul's Devotion",
    "zhName": "瑞斯图尔的奉献"
  },
  "1946": {
    "code": "starforge",
    "name": "Starforge",
    "zhName": "锻星炉"
  },
  "1948": {
    "code": "skypiercer",
    "name": "Skypiercer",
    "zhName": "破天之矛"
  },
  "1951": {
    "code": "horn_of_battle_greater",
    "name": "Greater Horn of Battle",
    "zhName": "大战斗号角"
  },
  "1953": {
    "code": "berserkers_sabatons",
    "name": "Sabatons of Mordiggian",
    "zhName": "莫尔迪基安的护足"
  },
  "1955": {
    "code": "caduceus",
    "name": "Caduceus",
    "zhName": "双蛇杖"
  },
  "2091": {
    "code": "tier1_token",
    "name": "Tier 1 Token",
    "zhName": "Tier 1 Token"
  },
  "2092": {
    "code": "tier2_token",
    "name": "Tier 2 Token",
    "zhName": "Tier 2 Token"
  },
  "2093": {
    "code": "tier3_token",
    "name": "Tier 3 Token",
    "zhName": "Tier 3 Token"
  },
  "2094": {
    "code": "tier4_token",
    "name": "Tier 4 Token",
    "zhName": "Tier 4 Token"
  },
  "2095": {
    "code": "tier5_token",
    "name": "Tier 5 Token",
    "zhName": "Tier 5 Token"
  },
  "2096": {
    "code": "vindicators_axe",
    "name": "Vindicator's Axe",
    "zhName": "Vindicator's Axe"
  },
  "2097": {
    "code": "duelist_gloves",
    "name": "Duelist Gloves",
    "zhName": "Duelist Gloves"
  },
  "2098": {
    "code": "horizons_equilibrium",
    "name": "horizons_equilibrium",
    "zhName": "horizons_equilibrium"
  },
  "2099": {
    "code": "blighted_spirit",
    "name": "blighted_spirit",
    "zhName": "blighted_spirit"
  },
  "2190": {
    "code": "dandelion_amulet",
    "name": "Dandelion Amulet",
    "zhName": "Dandelion Amulet"
  },
  "2191": {
    "code": "turtle_shell",
    "name": "turtle_shell",
    "zhName": "turtle_shell"
  },
  "2192": {
    "code": "martyrs_plate",
    "name": "Martyr's Plate",
    "zhName": "Martyr's Plate"
  },
  "2193": {
    "code": "gossamer_cape",
    "name": "Gossamer Cape",
    "zhName": "Gossamer Cape"
  },
  "4204": {
    "code": "famango",
    "name": "Healing Lotus",
    "zhName": "Healing Lotus"
  },
  "4205": {
    "code": "great_famango",
    "name": "Great Healing Lotus",
    "zhName": "Great Healing Lotus"
  },
  "4206": {
    "code": "greater_famango",
    "name": "Greater Healing Lotus",
    "zhName": "Greater Healing Lotus"
  },
  "4207": {
    "code": "recipe_great_famango",
    "name": "recipe_great_famango",
    "zhName": "recipe_great_famango"
  },
  "4208": {
    "code": "recipe_greater_famango",
    "name": "recipe_greater_famango",
    "zhName": "recipe_greater_famango"
  },
  "4300": {
    "code": "ofrenda",
    "name": "Beloved Memory",
    "zhName": "Beloved Memory"
  },
  "4301": {
    "code": "ofrenda_shovel",
    "name": "Scrying Shovel",
    "zhName": "Scrying Shovel"
  },
  "4302": {
    "code": "ofrenda_pledge",
    "name": "Forebearer's Fortune",
    "zhName": "Forebearer's Fortune"
  }
};

export function getItemMeta(itemIdOrCode: number | string | undefined | null): DotaItemMeta | null {
  if (!itemIdOrCode || itemIdOrCode === 0 || itemIdOrCode === '0' || itemIdOrCode === 'ability_base') return null;
  const num = Number(itemIdOrCode);
  if (!isNaN(num) && num > 0 && DOTA_ITEMS_MAP[num]) {
    return DOTA_ITEMS_MAP[num];
  }
  const str = String(itemIdOrCode).toLowerCase().trim();
  if (!str || str === '0' || str === 'ability_base' || str === 'empty' || str === 'null' || str === 'undefined') {
    return null;
  }
  for (const item of Object.values(DOTA_ITEMS_MAP)) {
    if (item.code.toLowerCase() === str) {
      return item;
    }
  }
  return null;
}
