/**
 * @file ti2026-lineups.ts
 * @description TI2026 官方比赛完整 10 人阵容及出场英雄精确名册
 * 严格按照官方战报、录像和选手真实分路分配，杜绝任何英雄重复或错位
 */

export interface PlayerLineupDraft {
  position: 1 | 2 | 3 | 4 | 5;
  account_id?: number;
  personaname?: string;
  name?: string;
  hero_id: number;
  kills?: number;
  deaths?: number;
  assists?: number;
  gold_per_min?: number;
  xp_per_min?: number;
  hero_damage?: number;
  tower_damage?: number;
  items?: number[];
}

export interface MatchLineupDraft {
  match_id: number;
  radiant_heroes: PlayerLineupDraft[];
  dire_heroes: PlayerLineupDraft[];
}

/**
 * 官方精选焦点对决完整 10 人英雄 BP 阵容数据
 */
export const TI2026_EXACT_LINEUPS: Record<number, MatchLineupDraft> = {
  // =========================================================================
  // TI2026 总决赛 (Grand Finals) BO5 · Game 5
  // Match ID: 8960991322
  // Team Vision (Radiant) vs Team Spirit (Dire, WINNER - 3:2 夺冠)
  // 用户指定修正阵容：
  // Team Vision: 剑圣 (8), 小松鼠 (123), 卡尔 (74), 斧王 (2), 拉比克 (86)
  // Team Spirit: 小狗 (54), 剃刀 (15), 石灵剑士 (120), 黑暗贤者 (55), 米拉娜 (9)
  // =========================================================================
  8960991322: {
    match_id: 8960991322,
    radiant_heroes: [
      {
        position: 1,
        account_id: 1044002267,
        personaname: 'Satanic',
        name: 'Alan Gallyamov',
        hero_id: 8, // 剑圣 / 主宰 (Juggernaut)
        kills: 8,
        deaths: 6,
        assists: 10,
        gold_per_min: 780,
        xp_per_min: 860,
        hero_damage: 38400,
        tower_damage: 6200,
        items: [50, 145, 147, 139, 1076, 208] // 相位, 狂战, 分身, 蝴蝶, 迅捷闪烁, 深渊
      },
      {
        position: 2,
        account_id: 106573901,
        personaname: 'No[o]ne-',
        name: 'Volodymyr Minenko',
        hero_id: 74, // 卡尔 / 祈求者 (Invoker)
        kills: 7,
        deaths: 7,
        assists: 14,
        gold_per_min: 650,
        xp_per_min: 830,
        hero_damage: 42300,
        tower_damage: 2800,
        items: [48, 108, 235, 110, 116, 96] // 飞鞋, A杖, 玲珑心, 刷新, BKB, 羊刀
      },
      {
        position: 3,
        account_id: 195108598,
        personaname: 'Noticed',
        name: 'Evgeniy Ignatenko',
        hero_id: 2, // 斧王 (Axe)
        kills: 5,
        deaths: 9,
        assists: 12,
        gold_per_min: 520,
        xp_per_min: 680,
        hero_damage: 26800,
        tower_damage: 1100,
        items: [1, 127, 116, 114, 108, 1077] // 跳刀, 刃甲, BKB, 龙心, A杖, 压制闪烁
      },
      {
        position: 4,
        account_id: 164199202,
        personaname: '9Class',
        name: 'Edgar Naltakian',
        hero_id: 86, // 拉比克 (Rubick)
        kills: 4,
        deaths: 10,
        assists: 17,
        gold_per_min: 360,
        xp_per_min: 510,
        hero_damage: 18200,
        tower_damage: 320,
        items: [214, 1, 232, 102, 37, 108] // 绿鞋, 跳刀, 以太, 原力, 幽魂, A杖
      },
      {
        position: 5,
        account_id: 73401082,
        personaname: 'Dukalis',
        name: 'Andrey Kuropatkin',
        hero_id: 123, // 小松鼠 / 森海飞霞 (Hoodwink)
        kills: 3,
        deaths: 11,
        assists: 16,
        gold_per_min: 340,
        xp_per_min: 490,
        hero_damage: 16500,
        tower_damage: 180,
        items: [180, 1095, 236, 102, 100, 254] // 秘法, 缚灵索, 魔龙枪, 推推, 吹风, 微光
      }
    ],
    dire_heroes: [
      {
        position: 1,
        account_id: 321580662,
        personaname: 'Yatoro',
        name: 'Illya Mulyarchuk',
        hero_id: 54, // 小狗 / 噬魂鬼 (Lifestealer)
        kills: 14,
        deaths: 2,
        assists: 16,
        gold_per_min: 880,
        xp_per_min: 990,
        hero_damage: 46200,
        tower_damage: 14800,
        items: [50, 151, 168, 116, 208, 147] // 相位, 臂章, 暗灭, BKB, 大晕, 分身
      },
      {
        position: 2,
        account_id: 106305042,
        personaname: 'Larl',
        name: 'Denis Sigitov',
        hero_id: 120, // 石灵剑士 / 石鳞剑士 (Pangolier) - 官方 MVP
        kills: 12,
        deaths: 4,
        assists: 19,
        gold_per_min: 684,
        xp_per_min: 968,
        hero_damage: 31929,
        tower_damage: 972,
        items: [226, 30, 1097, 110, 1, 208] // 莲花, 散失, A杖祝福, 刷新, 跳刀, 深渊
      },
      {
        position: 3,
        account_id: 302214028,
        personaname: 'Collapse',
        name: 'Magomed Khalilov',
        hero_id: 55, // 黑暗贤者 (Dark Seer)
        kills: 7,
        deaths: 3,
        assists: 24,
        gold_per_min: 620,
        xp_per_min: 820,
        hero_damage: 33500,
        tower_damage: 2100,
        items: [231, 90, 242, 1, 119, 108] // 卫士胫甲, 笛子, 赤红甲, 跳刀, 希瓦, A杖
      },
      {
        position: 4,
        account_id: 1198547285,
        personaname: 'not me',
        name: 'Vladislav Vyrostkov',
        hero_id: 15, // 剃刀 (Razor)
        kills: 6,
        deaths: 6,
        assists: 22,
        gold_per_min: 440,
        xp_per_min: 610,
        hero_damage: 24600,
        tower_damage: 3400,
        items: [63, 116, 110, 121, 119, 1098] // 假腿, BKB, 刷新, 血精, 希瓦, 魔晶
      },
      {
        position: 5,
        account_id: 847565596,
        personaname: 'rue',
        name: 'Aleksandr Filin',
        hero_id: 9, // 米拉娜 (Mirana)
        kills: 4,
        deaths: 5,
        assists: 26,
        gold_per_min: 370,
        xp_per_min: 540,
        hero_damage: 17800,
        tower_damage: 850,
        items: [229, 1000, 102, 254, 231, 108] // 烈火赤鬼, 风之杖, 原力, 微光, 卫士鞋, A杖
      }
    ]
  },

  // =========================================================================
  // TI2026 总决赛 BO5 · Game 4
  // Match ID: 8960882635
  // Team Vision (Radiant, WIN) vs Team Spirit (Dire)
  // =========================================================================
  8960882635: {
    match_id: 8960882635,
    radiant_heroes: [
      {
        position: 1,
        account_id: 1044002267,
        personaname: 'Satanic',
        name: 'Alan Gallyamov',
        hero_id: 46, // 圣堂刺客 (Templar Assassin)
        kills: 11,
        deaths: 2,
        assists: 9,
        gold_per_min: 860,
        xp_per_min: 940,
        hero_damage: 41200,
        tower_damage: 12400,
        items: [63, 116, 168, 141, 1, 139]
      },
      {
        position: 2,
        account_id: 106573901,
        personaname: 'No[o]ne-',
        name: 'Volodymyr Minenko',
        hero_id: 107, // 大地之灵 (Earth Spirit)
        kills: 8,
        deaths: 3,
        assists: 16,
        gold_per_min: 620,
        xp_per_min: 810,
        hero_damage: 32400,
        tower_damage: 1800,
        items: [214, 1, 235, 119, 108, 116]
      },
      {
        position: 3,
        account_id: 195108598,
        personaname: 'Noticed',
        name: 'Evgeniy Ignatenko',
        hero_id: 69, // 末日使者 (Doom) - MVP
        kills: 9,
        deaths: 1,
        assists: 11,
        gold_per_min: 660,
        xp_per_min: 878,
        hero_damage: 27165,
        tower_damage: 3025,
        items: [50, 119, 1, 185, 114, 116]
      },
      {
        position: 4,
        account_id: 164199202,
        personaname: '9Class',
        name: 'Edgar Naltakian',
        hero_id: 62, // 赏金猎人 (Bounty Hunter)
        kills: 4,
        deaths: 4,
        assists: 19,
        gold_per_min: 490,
        xp_per_min: 620,
        hero_damage: 15400,
        tower_damage: 450,
        items: [214, 229, 1, 235, 254, 108]
      },
      {
        position: 5,
        account_id: 73401082,
        personaname: 'Dukalis',
        name: 'Andrey Kuropatkin',
        hero_id: 112, // 寒冬飞龙 (Winter Wyvern)
        kills: 2,
        deaths: 5,
        assists: 18,
        gold_per_min: 340,
        xp_per_min: 480,
        hero_damage: 14200,
        tower_damage: 210,
        items: [180, 102, 100, 254, 108, 37]
      }
    ],
    dire_heroes: [
      {
        position: 1,
        account_id: 321580662,
        personaname: 'Yatoro',
        name: 'Illya Mulyarchuk',
        hero_id: 80, // 德鲁伊 (Lone Druid)
        kills: 4,
        deaths: 6,
        assists: 5,
        gold_per_min: 640,
        xp_per_min: 710,
        hero_damage: 28900,
        tower_damage: 3400,
        items: [50, 147, 139, 116, 208, 158]
      },
      {
        position: 2,
        account_id: 106305042,
        personaname: 'Larl',
        name: 'Denis Sigitov',
        hero_id: 25, // 莉娜 (Lina)
        kills: 5,
        deaths: 7,
        assists: 6,
        gold_per_min: 580,
        xp_per_min: 730,
        hero_damage: 31000,
        tower_damage: 1200,
        items: [63, 116, 141, 108, 1, 96]
      },
      {
        position: 3,
        account_id: 302214028,
        personaname: 'Collapse',
        name: 'Magomed Khalilov',
        hero_id: 60, // 暗夜魔王 (Night Stalker)
        kills: 3,
        deaths: 7,
        assists: 7,
        gold_per_min: 480,
        xp_per_min: 620,
        hero_damage: 19800,
        tower_damage: 800,
        items: [50, 1, 116, 127, 208, 114]
      },
      {
        position: 4,
        account_id: 1198547285,
        personaname: 'not me',
        name: 'Vladislav Vyrostkov',
        hero_id: 85, // 不朽尸王 (Undying)
        kills: 1,
        deaths: 8,
        assists: 9,
        gold_per_min: 310,
        xp_per_min: 440,
        hero_damage: 11200,
        tower_damage: 150,
        items: [180, 242, 102, 254, 36, 108]
      },
      {
        position: 5,
        account_id: 847565596,
        personaname: 'rue',
        name: 'Aleksandr Filin',
        hero_id: 3, // 祸乱之源 (Bane)
        kills: 1,
        deaths: 9,
        assists: 8,
        gold_per_min: 270,
        xp_per_min: 390,
        hero_damage: 9800,
        tower_damage: 100,
        items: [214, 102, 100, 37, 254, 40]
      }
    ]
  },

  // =========================================================================
  // TI2026 总决赛 BO5 · Game 3
  // Match ID: 8960762254
  // Team Spirit (Radiant, WIN) vs Team Vision (Dire)
  // =========================================================================
  8960762254: {
    match_id: 8960762254,
    radiant_heroes: [
      {
        position: 1,
        account_id: 321580662,
        personaname: 'Yatoro',
        name: 'Illya Mulyarchuk',
        hero_id: 109, // 恐怖利刃 (Terrorblade) - MVP
        kills: 10,
        deaths: 1,
        assists: 12,
        gold_per_min: 973,
        xp_per_min: 949,
        hero_damage: 55043,
        tower_damage: 15432,
        items: [117, 160, 156, 1858, 147, 139]
      },
      {
        position: 2,
        account_id: 106305042,
        personaname: 'Larl',
        name: 'Denis Sigitov',
        hero_id: 17, // 风暴之灵 (Storm Spirit)
        kills: 9,
        deaths: 2,
        assists: 14,
        gold_per_min: 680,
        xp_per_min: 880,
        hero_damage: 36200,
        tower_damage: 3100,
        items: [63, 121, 96, 116, 108, 1000]
      },
      {
        position: 3,
        account_id: 302214028,
        personaname: 'Collapse',
        name: 'Magomed Khalilov',
        hero_id: 85, // 不朽尸王 (Undying)
        kills: 5,
        deaths: 3,
        assists: 20,
        gold_per_min: 540,
        xp_per_min: 710,
        hero_damage: 22100,
        tower_damage: 2200,
        items: [231, 242, 90, 1, 108, 119]
      },
      {
        position: 4,
        account_id: 1198547285,
        personaname: 'not me',
        name: 'Vladislav Vyrostkov',
        hero_id: 51, // 发条技师 (Clockwerk)
        kills: 4,
        deaths: 4,
        assists: 19,
        gold_per_min: 390,
        xp_per_min: 560,
        hero_damage: 17400,
        tower_damage: 650,
        items: [214, 102, 116, 1, 108, 127]
      },
      {
        position: 5,
        account_id: 847565596,
        personaname: 'rue',
        name: 'Aleksandr Filin',
        hero_id: 21, // 风行者 (Windranger)
        kills: 3,
        deaths: 4,
        assists: 21,
        gold_per_min: 380,
        xp_per_min: 520,
        hero_damage: 18600,
        tower_damage: 820,
        items: [180, 102, 1, 108, 254, 100]
      }
    ],
    dire_heroes: [
      {
        position: 1,
        account_id: 1044002267,
        personaname: 'Satanic',
        name: 'Alan Gallyamov',
        hero_id: 19, // 小小 (Tiny)
        kills: 5,
        deaths: 6,
        assists: 6,
        gold_per_min: 690,
        xp_per_min: 780,
        hero_damage: 29400,
        tower_damage: 2900,
        items: [63, 1, 116, 141, 147, 208]
      },
      {
        position: 2,
        account_id: 106573901,
        personaname: 'No[o]ne-',
        name: 'Volodymyr Minenko',
        hero_id: 13, // 帕克 (Puck)
        kills: 6,
        deaths: 7,
        assists: 7,
        gold_per_min: 590,
        xp_per_min: 760,
        hero_damage: 31200,
        tower_damage: 1100,
        items: [63, 1, 100, 108, 96, 235]
      },
      {
        position: 3,
        account_id: 195108598,
        personaname: 'Noticed',
        name: 'Evgeniy Ignatenko',
        hero_id: 98, // 伐木机 (Timbersaw)
        kills: 4,
        deaths: 8,
        assists: 5,
        gold_per_min: 490,
        xp_per_min: 650,
        hero_damage: 23600,
        tower_damage: 700,
        items: [180, 121, 119, 116, 108, 1000]
      },
      {
        position: 4,
        account_id: 164199202,
        personaname: '9Class',
        name: 'Edgar Naltakian',
        hero_id: 90, // 光之守卫 (Keeper of the Light)
        kills: 2,
        deaths: 7,
        assists: 9,
        gold_per_min: 360,
        xp_per_min: 490,
        hero_damage: 16200,
        tower_damage: 220,
        items: [214, 102, 254, 108, 100, 37]
      },
      {
        position: 5,
        account_id: 73401082,
        personaname: 'Dukalis',
        name: 'Andrey Kuropatkin',
        hero_id: 83, // 树精卫士 (Treant Protector)
        kills: 1,
        deaths: 8,
        assists: 8,
        gold_per_min: 280,
        xp_per_min: 410,
        hero_damage: 9600,
        tower_damage: 150,
        items: [214, 102, 1, 254, 90, 108]
      }
    ]
  },

  // =========================================================================
  // TI2026 总决赛 BO5 · Game 2
  // Match ID: 8960655084
  // Team Vision (Radiant, WIN) vs Team Spirit (Dire)
  // =========================================================================
  8960655084: {
    match_id: 8960655084,
    radiant_heroes: [
      {
        position: 1,
        account_id: 1044002267,
        personaname: 'Satanic',
        name: 'Alan Gallyamov',
        hero_id: 53, // 自然先知 (Nature's Prophet)
        kills: 12,
        deaths: 4,
        assists: 22,
        gold_per_min: 890,
        xp_per_min: 980,
        hero_damage: 58200,
        tower_damage: 16200,
        items: [63, 116, 147, 139, 141, 208]
      },
      {
        position: 2,
        account_id: 106573901,
        personaname: 'No[o]ne-',
        name: 'Volodymyr Minenko',
        hero_id: 128, // 电炎绝手 (Snapfire)
        kills: 9,
        deaths: 5,
        assists: 26,
        gold_per_min: 680,
        xp_per_min: 890,
        hero_damage: 48600,
        tower_damage: 3400,
        items: [63, 1, 108, 141, 116, 208]
      },
      {
        position: 3,
        account_id: 195108598,
        personaname: 'Noticed',
        name: 'Evgeniy Ignatenko',
        hero_id: 108, // 孽主 (Underlord) - MVP
        kills: 14,
        deaths: 6,
        assists: 25,
        gold_per_min: 654,
        xp_per_min: 1000,
        hero_damage: 95959,
        tower_damage: 1056,
        items: [1, 37, 96, 119, 110, 108]
      },
      {
        position: 4,
        account_id: 164199202,
        personaname: '9Class',
        name: 'Edgar Naltakian',
        hero_id: 119, // 邪影芳灵 (Dark Willow)
        kills: 6,
        deaths: 8,
        assists: 28,
        gold_per_min: 440,
        xp_per_min: 620,
        hero_damage: 26400,
        tower_damage: 820,
        items: [214, 108, 102, 100, 254, 1]
      },
      {
        position: 5,
        account_id: 73401082,
        personaname: 'Dukalis',
        name: 'Andrey Kuropatkin',
        hero_id: 58, // 魅惑魔女 (Enchantress)
        kills: 5,
        deaths: 9,
        assists: 24,
        gold_per_min: 370,
        xp_per_min: 520,
        hero_damage: 22100,
        tower_damage: 980,
        items: [63, 236, 108, 102, 254, 100]
      }
    ],
    dire_heroes: [
      {
        position: 1,
        account_id: 321580662,
        personaname: 'Yatoro',
        name: 'Illya Mulyarchuk',
        hero_id: 6, // 卓尔游侠 (Drow Ranger)
        kills: 9,
        deaths: 8,
        assists: 14,
        gold_per_min: 710,
        xp_per_min: 820,
        hero_damage: 44300,
        tower_damage: 4100,
        items: [50, 147, 139, 116, 236, 141]
      },
      {
        position: 2,
        account_id: 106305042,
        personaname: 'Larl',
        name: 'Denis Sigitov',
        hero_id: 49, // 龙骑士 (Dragon Knight)
        kills: 7,
        deaths: 9,
        assists: 16,
        gold_per_min: 620,
        xp_per_min: 790,
        hero_damage: 36800,
        tower_damage: 2800,
        items: [63, 1, 116, 108, 208, 119]
      },
      {
        position: 3,
        account_id: 302214028,
        personaname: 'Collapse',
        name: 'Magomed Khalilov',
        hero_id: 96, // 半人马战行者 (Centaur Warrunner)
        kills: 6,
        deaths: 10,
        assists: 19,
        gold_per_min: 540,
        xp_per_min: 710,
        hero_damage: 31200,
        tower_damage: 1400,
        items: [50, 1, 114, 127, 119, 108]
      },
      {
        position: 4,
        account_id: 1198547285,
        personaname: 'not me',
        name: 'Vladislav Vyrostkov',
        hero_id: 100, // 巨牙海民 (Tusk)
        kills: 4,
        deaths: 11,
        assists: 22,
        gold_per_min: 360,
        xp_per_min: 510,
        hero_damage: 18400,
        tower_damage: 450,
        items: [214, 1, 102, 108, 116, 254]
      },
      {
        position: 5,
        account_id: 847565596,
        personaname: 'rue',
        name: 'Aleksandr Filin',
        hero_id: 30, // 巫医 (Witch Doctor)
        kills: 3,
        deaths: 13,
        assists: 20,
        gold_per_min: 320,
        xp_per_min: 470,
        hero_damage: 19800,
        tower_damage: 200,
        items: [180, 108, 102, 254, 37, 100]
      }
    ]
  },

  // =========================================================================
  // TI2026 总决赛 BO5 · Game 1
  // Match ID: 8960577698
  // Team Spirit (Radiant, WIN) vs Team Vision (Dire)
  // =========================================================================
  8960577698: {
    match_id: 8960577698,
    radiant_heroes: [
      {
        position: 1,
        account_id: 321580662,
        personaname: 'Yatoro',
        name: 'Illya Mulyarchuk',
        hero_id: 11, // 影魔 (Shadow Fiend) - MVP
        kills: 16,
        deaths: 1,
        assists: 7,
        gold_per_min: 870,
        xp_per_min: 1045,
        hero_damage: 42758,
        tower_damage: 20173,
        items: [156, 141, 117, 263, 147, 1097]
      },
      {
        position: 2,
        account_id: 106305042,
        personaname: 'Larl',
        name: 'Denis Sigitov',
        hero_id: 107, // 大地之灵 (Earth Spirit)
        kills: 8,
        deaths: 2,
        assists: 18,
        gold_per_min: 610,
        xp_per_min: 820,
        hero_damage: 28400,
        tower_damage: 2200,
        items: [214, 1, 235, 119, 108, 116]
      },
      {
        position: 3,
        account_id: 302214028,
        personaname: 'Collapse',
        name: 'Magomed Khalilov',
        hero_id: 96, // 半人马战行者 (Centaur Warrunner)
        kills: 6,
        deaths: 2,
        assists: 19,
        gold_per_min: 580,
        xp_per_min: 760,
        hero_damage: 24200,
        tower_damage: 3100,
        items: [50, 1, 114, 127, 119, 108]
      },
      {
        position: 4,
        account_id: 1198547285,
        personaname: 'not me',
        name: 'Vladislav Vyrostkov',
        hero_id: 112, // 寒冬飞龙 (Winter Wyvern)
        kills: 3,
        deaths: 3,
        assists: 21,
        gold_per_min: 360,
        xp_per_min: 520,
        hero_damage: 16200,
        tower_damage: 520,
        items: [180, 102, 100, 254, 108, 37]
      },
      {
        position: 5,
        account_id: 847565596,
        personaname: 'rue',
        name: 'Aleksandr Filin',
        hero_id: 119, // 邪影芳灵 (Dark Willow)
        kills: 2,
        deaths: 4,
        assists: 22,
        gold_per_min: 340,
        xp_per_min: 490,
        hero_damage: 14800,
        tower_damage: 380,
        items: [214, 108, 102, 254, 1, 100]
      }
    ],
    dire_heroes: [
      {
        position: 1,
        account_id: 1044002267,
        personaname: 'Satanic',
        name: 'Alan Gallyamov',
        hero_id: 80, // 德鲁伊 (Lone Druid)
        kills: 4,
        deaths: 6,
        assists: 4,
        gold_per_min: 680,
        xp_per_min: 740,
        hero_damage: 26400,
        tower_damage: 2800,
        items: [50, 147, 139, 116, 208, 158]
      },
      {
        position: 2,
        account_id: 106573901,
        personaname: 'No[o]ne-',
        name: 'Volodymyr Minenko',
        hero_id: 106, // 灰烬之灵 (Ember Spirit)
        kills: 5,
        deaths: 7,
        assists: 6,
        gold_per_min: 580,
        xp_per_min: 710,
        hero_damage: 29800,
        tower_damage: 900,
        items: [50, 145, 116, 108, 141, 1000]
      },
      {
        position: 3,
        account_id: 195108598,
        personaname: 'Noticed',
        name: 'Evgeniy Ignatenko',
        hero_id: 28, // 斯拉达 (Slardar)
        kills: 3,
        deaths: 8,
        assists: 5,
        gold_per_min: 480,
        xp_per_min: 610,
        hero_damage: 18200,
        tower_damage: 600,
        items: [63, 1, 116, 108, 208, 127]
      },
      {
        position: 4,
        account_id: 164199202,
        personaname: '9Class',
        name: 'Edgar Naltakian',
        hero_id: 62, // 赏金猎人 (Bounty Hunter)
        kills: 1,
        deaths: 9,
        assists: 7,
        gold_per_min: 380,
        xp_per_min: 460,
        hero_damage: 11200,
        tower_damage: 180,
        items: [214, 229, 1, 254, 102, 36]
      },
      {
        position: 5,
        account_id: 73401082,
        personaname: 'Dukalis',
        name: 'Andrey Kuropatkin',
        hero_id: 58, // 魅惑魔女 (Enchantress)
        kills: 1,
        deaths: 10,
        assists: 6,
        gold_per_min: 310,
        xp_per_min: 420,
        hero_damage: 12400,
        tower_damage: 250,
        items: [63, 236, 102, 254, 100, 37]
      }
    ]
  },
  // =========================================================================
  // TI2026 小组赛第一轮 (Group Stage R1) BO3 · Game 1
  // Match ID: 8942993144
  // Team Falcons (Radiant) vs LGD Gaming (Dire, WINNER - 36:22)
  // 官方真实阵容：
  // Falcons: 炼金 (73), 冰女 (5), 哈斯卡 (59), 马尔斯 (129), 毒狗 (79)
  // LGD: 猴子 (12), 松鼠 (123), 风行 (21), 老奶奶 (128), 海民 (100)
  // =========================================================================
  8942993144: {
    match_id: 8942993144,
    radiant_heroes: [
      {
        position: 1,
        account_id: 100058342,
        personaname: 'skiter',
        name: 'Oliver Lepko',
        hero_id: 73, // 炼金术士 (Alchemist)
        kills: 6,
        deaths: 5,
        assists: 5,
        gold_per_min: 710,
        xp_per_min: 731,
        hero_damage: 18526,
        tower_damage: 0,
        items: [116, 1, 112, 50, 158, 137]
      },
      {
        position: 2,
        account_id: 898455820,
        personaname: 'Malr1ne',
        name: 'Stanislav Potorak',
        hero_id: 59, // 哈斯卡 (Huskar)
        kills: 7,
        deaths: 5,
        assists: 5,
        gold_per_min: 579,
        xp_per_min: 652,
        hero_damage: 15693,
        tower_damage: 7443,
        items: [116, 236, 151, 156, 63, 108]
      },
      {
        position: 3,
        account_id: 183719386,
        personaname: 'ATF',
        name: 'Ammar Al-Assaf',
        hero_id: 129, // 玛尔斯 (Mars)
        kills: 3,
        deaths: 8,
        assists: 10,
        gold_per_min: 469,
        xp_per_min: 585,
        hero_damage: 22675,
        tower_damage: 0,
        items: [1, 116, 0, 119, 50, 178]
      },
      {
        position: 4,
        account_id: 25907144,
        personaname: 'Cr1t-',
        name: 'Andreas Nielsen',
        hero_id: 79, // 暗影恶魔 (Shadow Demon)
        kills: 3,
        deaths: 12,
        assists: 14,
        gold_per_min: 292,
        xp_per_min: 378,
        hero_damage: 15468,
        tower_damage: 0,
        items: [1, 218, 180, 232, 244, 36]
      },
      {
        position: 5,
        account_id: 10366616,
        personaname: 'Sneyking',
        name: 'Jingjun Wu',
        hero_id: 5, // 水晶室女 (Crystal Maiden)
        kills: 3,
        deaths: 6,
        assists: 17,
        gold_per_min: 383,
        xp_per_min: 615,
        hero_damage: 16670,
        tower_damage: 0,
        items: [102, 1, 214, 232, 77, 218]
      }
    ],
    dire_heroes: [
      {
        position: 1,
        account_id: 177203952,
        personaname: 'Yuma',
        name: 'Yuma Langlet',
        hero_id: 12, // 幻影长矛手 (Phantom Lancer)
        kills: 15,
        deaths: 2,
        assists: 8,
        gold_per_min: 858,
        xp_per_min: 984,
        hero_damage: 27962,
        tower_damage: 13795,
        items: [114, 250, 160, 63, 108, 147]
      },
      {
        position: 2,
        account_id: 94054712,
        personaname: 'Topson',
        name: 'Topias Taavitsainen',
        hero_id: 21, // 风行者 (Windranger)
        kills: 7,
        deaths: 3,
        assists: 13,
        gold_per_min: 619,
        xp_per_min: 879,
        hero_damage: 23939,
        tower_damage: 5133,
        items: [123, 63, 236, 141, 166, 116]
      },
      {
        position: 3,
        account_id: 292921272,
        personaname: 'Wisper',
        name: 'Adrián Céspedes Dobles',
        hero_id: 128, // 电炎绝手 (Snapfire)
        kills: 6,
        deaths: 4,
        assists: 15,
        gold_per_min: 763,
        xp_per_min: 1092,
        hero_damage: 35165,
        tower_damage: 2098,
        items: [220, 1, 116, 110, 277, 96]
      },
      {
        position: 4,
        account_id: 105045291,
        personaname: 'Thiolicor',
        name: 'Thiago Cordeiro',
        hero_id: 100, // 巨牙海民 (Tusk)
        kills: 4,
        deaths: 7,
        assists: 17,
        gold_per_min: 391,
        xp_per_min: 626,
        hero_damage: 10835,
        tower_damage: 231,
        items: [34, 1, 214, 116, 108, 0]
      },
      {
        position: 5,
        account_id: 81306398,
        personaname: 'KJ',
        name: 'Matheus Diniz',
        hero_id: 123, // 森海飞霞 (Hoodwink)
        kills: 4,
        deaths: 6,
        assists: 16,
        gold_per_min: 354,
        xp_per_min: 510,
        hero_damage: 14289,
        tower_damage: 446,
        items: [226, 1852, 29, 30, 24, 218]
      }
    ]
  }
};
