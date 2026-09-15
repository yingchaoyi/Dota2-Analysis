/**
 * @file pro-ti2026-data.ts
 * @description The International 2026 (TI2026) 参赛职业选手与官方比赛数据库
 * 严格收录 16 支顶尖参赛战队共 80 名职业选手，TI2026 总决赛巅峰决战：Team Vision 2:3 Team Spirit (系列赛 #1133004)。
 */

import { STierTournament, ProPlayer, ProMatch } from '../types';
import { EWC2026_TOURNAMENT } from './pro-ewc2026-data';
export { TI2026_SERIES } from './ti2026-series';
export { TI2026_MATCHES, TI2026_MATCHES as S_TIER_MATCHES } from './ti2026-matches';

export const S_TIER_TOURNAMENTS: STierTournament[] = [
  {
    id: 'ti2026',
    name: 'The International 2026 (TI2026)',
    short_name: 'TI 2026',
    tier: 'S-Tier',
    dates: '2026.08.13 - 2026.08.23',
    location: '中国 · 上海 东方体育中心',
    prize_pool: '$3,850,000',
    description: 'Valve 官方举办的全球最具声望 Dota 2 终极世界总决赛，于 2026 年 8 月 23 日在上海圆满落幕。总决赛巅峰决战：Team Vision 2:3 Team Spirit (系列赛 #1133004)。',
    color: '#e11d48',
    league_id: 19719,
  },
  EWC2026_TOURNAMENT
];

export const TI2026_PLAYERS: ProPlayer[] = [

  {
    "account_id": 331855530,
    "name": "Pure",
    "real_name": "Ivan Moskalenko",
    "team_id": 331865530,
    "team_name": "Iron Wing",
    "team_tag": "IW",
    "team_logo": "https://cdn.steamusercontent.com/ugc/16903873521422862552/02513782FE03E7A567B8B8955A0DEF415EF2B624/",
    "country_code": "ru",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/kez.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 东欧青年黑马",
    "total_games": 21,
    "wins": 11,
    "losses": 10,
    "win_rate": 52.4,
    "avg_kda": 4.2,
    "avg_kills": 8,
    "avg_deaths": 4.4,
    "avg_assists": 10.5,
    "avg_gpm": 735,
    "avg_xpm": 873,
    "signature_heroes": [
      {
        "hero_id": 145,
        "games": 6,
        "wins": 4,
        "win_rate": 66.7,
        "kda": 4.2
      },
      {
        "hero_id": 91,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 4
      },
      {
        "hero_id": 54,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 3.6
      },
      {
        "hero_id": 10,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 19
      },
      {
        "hero_id": 21,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 21
      },
      {
        "hero_id": 81,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 16
      },
      {
        "hero_id": 8,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.8
      },
      {
        "hero_id": 46,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2
      },
      {
        "hero_id": 69,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.7
      },
      {
        "hero_id": 73,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.8
      },
      {
        "hero_id": 80,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.7
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 21,
        "wins": 11,
        "losses": 10,
        "win_rate": 52.4,
        "avg_kda": 4.2,
        "avg_gpm": 735,
        "avg_xpm": 873
      }
    }
  },
  {
    "account_id": 93618577,
    "name": "bzm",
    "real_name": "Bozhidar Bogdanov",
    "team_id": 93628577,
    "team_name": "Iron Wing",
    "team_tag": "IW",
    "team_logo": "https://cdn.steamusercontent.com/ugc/16903873521422862552/02513782FE03E7A567B8B8955A0DEF415EF2B624/",
    "country_code": "bg",
    "position": 2,
    "position_name": "2号位 · 中单Solo",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/earth_spirit.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 东欧青年黑马",
    "total_games": 21,
    "wins": 11,
    "losses": 10,
    "win_rate": 52.4,
    "avg_kda": 4.9,
    "avg_kills": 6.7,
    "avg_deaths": 4,
    "avg_assists": 12.9,
    "avg_gpm": 654,
    "avg_xpm": 827,
    "signature_heroes": [
      {
        "hero_id": 107,
        "games": 5,
        "wins": 4,
        "win_rate": 80,
        "kda": 6.2
      },
      {
        "hero_id": 25,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 11
      },
      {
        "hero_id": 106,
        "games": 4,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.7
      },
      {
        "hero_id": 7,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 6.8
      },
      {
        "hero_id": 16,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 15
      },
      {
        "hero_id": 17,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 10
      },
      {
        "hero_id": 19,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 30
      },
      {
        "hero_id": 49,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.5
      },
      {
        "hero_id": 74,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 6
      },
      {
        "hero_id": 113,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.3
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 21,
        "wins": 11,
        "losses": 10,
        "win_rate": 52.4,
        "avg_kda": 4.9,
        "avg_gpm": 654,
        "avg_xpm": 827
      }
    }
  },
  {
    "account_id": 86698277,
    "name": "33",
    "real_name": "Neta Shapira",
    "team_id": 86708277,
    "team_name": "Iron Wing",
    "team_tag": "IW",
    "team_logo": "https://cdn.steamusercontent.com/ugc/16903873521422862552/02513782FE03E7A567B8B8955A0DEF415EF2B624/",
    "country_code": "il",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/centaur.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 东欧青年黑马",
    "total_games": 21,
    "wins": 11,
    "losses": 10,
    "win_rate": 52.4,
    "avg_kda": 4,
    "avg_kills": 5.4,
    "avg_deaths": 4.4,
    "avg_assists": 12.4,
    "avg_gpm": 629,
    "avg_xpm": 765,
    "signature_heroes": [
      {
        "hero_id": 55,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 2.7
      },
      {
        "hero_id": 96,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 3.4
      },
      {
        "hero_id": 69,
        "games": 4,
        "wins": 1,
        "win_rate": 25,
        "kda": 3.5
      },
      {
        "hero_id": 107,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 5.6
      },
      {
        "hero_id": 29,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3.7
      },
      {
        "hero_id": 36,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 3.7
      },
      {
        "hero_id": 77,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 13.7
      },
      {
        "hero_id": 155,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 16
      },
      {
        "hero_id": 60,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3
      },
      {
        "hero_id": 78,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.5
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 21,
        "wins": 11,
        "losses": 10,
        "win_rate": 52.4,
        "avg_kda": 4,
        "avg_gpm": 629,
        "avg_xpm": 765
      }
    }
  },
  {
    "account_id": 346412363,
    "name": "Ari",
    "real_name": "Matthew Walker",
    "team_id": 346422363,
    "team_name": "Iron Wing",
    "team_tag": "IW",
    "team_logo": "https://cdn.steamusercontent.com/ugc/16903873521422862552/02513782FE03E7A567B8B8955A0DEF415EF2B624/",
    "country_code": "gb",
    "position": 4,
    "position_name": "4号位 · 游走辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/lion.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 东欧青年黑马",
    "total_games": 21,
    "wins": 11,
    "losses": 10,
    "win_rate": 52.4,
    "avg_kda": 2.9,
    "avg_kills": 3.9,
    "avg_deaths": 6.1,
    "avg_assists": 13.7,
    "avg_gpm": 324,
    "avg_xpm": 512,
    "signature_heroes": [
      {
        "hero_id": 123,
        "games": 10,
        "wins": 4,
        "win_rate": 40,
        "kda": 3.5
      },
      {
        "hero_id": 26,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 5.6
      },
      {
        "hero_id": 119,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 1.9
      },
      {
        "hero_id": 90,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 8.3
      },
      {
        "hero_id": 27,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 1.3
      },
      {
        "hero_id": 62,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.4
      },
      {
        "hero_id": 100,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.2
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 21,
        "wins": 11,
        "losses": 10,
        "win_rate": 52.4,
        "avg_kda": 2.9,
        "avg_gpm": 324,
        "avg_xpm": 512
      }
    }
  },
  {
    "account_id": 136829091,
    "name": "Whitemon",
    "real_name": "Matthew Filemon",
    "team_id": 136839091,
    "team_name": "Iron Wing",
    "team_tag": "IW",
    "team_logo": "https://cdn.steamusercontent.com/ugc/16903873521422862552/02513782FE03E7A567B8B8955A0DEF415EF2B624/",
    "country_code": "id",
    "position": 5,
    "position_name": "5号位 · 辅助辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/bane.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 东欧青年黑马",
    "total_games": 21,
    "wins": 11,
    "losses": 10,
    "win_rate": 52.4,
    "avg_kda": 2.6,
    "avg_kills": 3.4,
    "avg_deaths": 7.2,
    "avg_assists": 15.5,
    "avg_gpm": 334,
    "avg_xpm": 461,
    "signature_heroes": [
      {
        "hero_id": 131,
        "games": 9,
        "wins": 5,
        "win_rate": 55.6,
        "kda": 3.3
      },
      {
        "hero_id": 85,
        "games": 5,
        "wins": 3,
        "win_rate": 60,
        "kda": 2.1
      },
      {
        "hero_id": 3,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 2.7
      },
      {
        "hero_id": 100,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.1
      },
      {
        "hero_id": 112,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 8
      },
      {
        "hero_id": 9,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.2
      },
      {
        "hero_id": 26,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 21,
        "wins": 11,
        "losses": 10,
        "win_rate": 52.4,
        "avg_kda": 2.6,
        "avg_gpm": 334,
        "avg_xpm": 461
      }
    }
  },
  {
    "account_id": 124801257,
    "name": "Nightfall",
    "real_name": "Egor Grigorenko",
    "team_id": 124811257,
    "team_name": "Aurora Gaming",
    "team_tag": "Aurora",
    "team_logo": "https://cdn.steamusercontent.com/ugc/13052583756685508/22B0338D7E09FB2F021E5DB5BBEFFD170D5E5E1A/",
    "country_code": "ru",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/tiny.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 东南亚顶尖霸主",
    "total_games": 14,
    "wins": 7,
    "losses": 7,
    "win_rate": 50,
    "avg_kda": 5.9,
    "avg_kills": 7.1,
    "avg_deaths": 3,
    "avg_assists": 10.6,
    "avg_gpm": 689,
    "avg_xpm": 781,
    "signature_heroes": [
      {
        "hero_id": 19,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 5.3
      },
      {
        "hero_id": 11,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 4.8
      },
      {
        "hero_id": 21,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3.5
      },
      {
        "hero_id": 12,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 10.5
      },
      {
        "hero_id": 54,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 14
      },
      {
        "hero_id": 67,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 26
      },
      {
        "hero_id": 18,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 5.3
      },
      {
        "hero_id": 80,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 9
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 14,
        "wins": 7,
        "losses": 7,
        "win_rate": 50,
        "avg_kda": 5.9,
        "avg_gpm": 689,
        "avg_xpm": 781
      }
    }
  },
  {
    "account_id": 301750126,
    "name": "Mikoto",
    "real_name": "Rafli Fathur",
    "team_id": 301760126,
    "team_name": "Aurora Gaming",
    "team_tag": "Aurora",
    "team_logo": "https://cdn.steamusercontent.com/ugc/13052583756685508/22B0338D7E09FB2F021E5DB5BBEFFD170D5E5E1A/",
    "country_code": "id",
    "position": 2,
    "position_name": "2号位 · 中单Solo",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/earth_spirit.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 东南亚顶尖霸主",
    "total_games": 14,
    "wins": 7,
    "losses": 7,
    "win_rate": 50,
    "avg_kda": 5.3,
    "avg_kills": 8,
    "avg_deaths": 3.9,
    "avg_assists": 12.3,
    "avg_gpm": 623,
    "avg_xpm": 786,
    "signature_heroes": [
      {
        "hero_id": 107,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 5.3
      },
      {
        "hero_id": 25,
        "games": 4,
        "wins": 1,
        "win_rate": 25,
        "kda": 3.2
      },
      {
        "hero_id": 106,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 5.3
      },
      {
        "hero_id": 74,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 8.3
      },
      {
        "hero_id": 126,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 24
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 14,
        "wins": 7,
        "losses": 7,
        "win_rate": 50,
        "avg_kda": 5.3,
        "avg_gpm": 623,
        "avg_xpm": 786
      }
    }
  },
  {
    "account_id": 126842529,
    "name": "Ws",
    "real_name": "Teng Tjin",
    "team_id": 126852529,
    "team_name": "Aurora Gaming",
    "team_tag": "Aurora",
    "team_logo": "https://cdn.steamusercontent.com/ugc/13052583756685508/22B0338D7E09FB2F021E5DB5BBEFFD170D5E5E1A/",
    "country_code": "my",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/necrolyte.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 东南亚顶尖霸主",
    "total_games": 14,
    "wins": 7,
    "losses": 7,
    "win_rate": 50,
    "avg_kda": 4.5,
    "avg_kills": 6.7,
    "avg_deaths": 4,
    "avg_assists": 11.4,
    "avg_gpm": 642,
    "avg_xpm": 763,
    "signature_heroes": [
      {
        "hero_id": 36,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 13.7
      },
      {
        "hero_id": 98,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 3.7
      },
      {
        "hero_id": 96,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 4
      },
      {
        "hero_id": 2,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.2
      },
      {
        "hero_id": 108,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.2
      },
      {
        "hero_id": 38,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 3.5
      },
      {
        "hero_id": 77,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 24
      },
      {
        "hero_id": 60,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 6
      },
      {
        "hero_id": 135,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.3
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 14,
        "wins": 7,
        "losses": 7,
        "win_rate": 50,
        "avg_kda": 4.5,
        "avg_gpm": 642,
        "avg_xpm": 763
      }
    }
  },
  {
    "account_id": 256156323,
    "name": "Mira",
    "real_name": "Myroslav Kolpakov",
    "team_id": 256166323,
    "team_name": "Aurora Gaming",
    "team_tag": "Aurora",
    "team_logo": "https://cdn.steamusercontent.com/ugc/13052583756685508/22B0338D7E09FB2F021E5DB5BBEFFD170D5E5E1A/",
    "country_code": "ua",
    "position": 4,
    "position_name": "4号位 · 游走辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/mirana.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 东南亚顶尖霸主",
    "total_games": 14,
    "wins": 7,
    "losses": 7,
    "win_rate": 50,
    "avg_kda": 3,
    "avg_kills": 4,
    "avg_deaths": 6.6,
    "avg_assists": 15.4,
    "avg_gpm": 334,
    "avg_xpm": 495,
    "signature_heroes": [
      {
        "hero_id": 9,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 4
      },
      {
        "hero_id": 123,
        "games": 4,
        "wins": 1,
        "win_rate": 25,
        "kda": 3.5
      },
      {
        "hero_id": 119,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2.2
      },
      {
        "hero_id": 90,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 5.3
      },
      {
        "hero_id": 100,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 2.1
      },
      {
        "hero_id": 26,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.6
      },
      {
        "hero_id": 79,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.7
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 14,
        "wins": 7,
        "losses": 7,
        "win_rate": 50,
        "avg_kda": 3,
        "avg_gpm": 334,
        "avg_xpm": 495
      }
    }
  },
  {
    "account_id": 320219866,
    "name": "kaori",
    "real_name": "Oleg Medvedok",
    "team_id": 320229866,
    "team_name": "Aurora Gaming",
    "team_tag": "Aurora",
    "team_logo": "https://cdn.steamusercontent.com/ugc/13052583756685508/22B0338D7E09FB2F021E5DB5BBEFFD170D5E5E1A/",
    "country_code": "ua",
    "position": 5,
    "position_name": "5号位 · 辅助辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/treant.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 东南亚顶尖霸主",
    "total_games": 14,
    "wins": 7,
    "losses": 7,
    "win_rate": 50,
    "avg_kda": 2.8,
    "avg_kills": 2.4,
    "avg_deaths": 6,
    "avg_assists": 14.2,
    "avg_gpm": 322,
    "avg_xpm": 471,
    "signature_heroes": [
      {
        "hero_id": 64,
        "games": 6,
        "wins": 3,
        "win_rate": 50,
        "kda": 3.6
      },
      {
        "hero_id": 112,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 2
      },
      {
        "hero_id": 83,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 11
      },
      {
        "hero_id": 86,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 9.5
      },
      {
        "hero_id": 3,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      },
      {
        "hero_id": 85,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.4
      },
      {
        "hero_id": 110,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.1
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 14,
        "wins": 7,
        "losses": 7,
        "win_rate": 50,
        "avg_kda": 2.8,
        "avg_gpm": 322,
        "avg_xpm": 471
      }
    }
  },
  {
    "account_id": 172099728,
    "name": "Kiritych~",
    "real_name": "Ilya Ulyashin",
    "team_id": 172109728,
    "team_name": "BoomBoys",
    "team_tag": "BoomBoys",
    "team_logo": "https://cdn.steamusercontent.com/ugc/9995426432403529725/51E13136D4CCC8C7D8062861541A1D13B8ED87E0/",
    "country_code": "ru",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/necrolyte.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 东欧积分榜第一",
    "total_games": 24,
    "wins": 12,
    "losses": 12,
    "win_rate": 50,
    "avg_kda": 4.5,
    "avg_kills": 6.5,
    "avg_deaths": 3.1,
    "avg_assists": 7.6,
    "avg_gpm": 755,
    "avg_xpm": 851,
    "signature_heroes": [
      {
        "hero_id": 145,
        "games": 5,
        "wins": 3,
        "win_rate": 60,
        "kda": 6.3
      },
      {
        "hero_id": 36,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 5.9
      },
      {
        "hero_id": 80,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 3.4
      },
      {
        "hero_id": 91,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 12
      },
      {
        "hero_id": 6,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3.1
      },
      {
        "hero_id": 19,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2.5
      },
      {
        "hero_id": 54,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2
      },
      {
        "hero_id": 46,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2
      },
      {
        "hero_id": 89,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 16
      },
      {
        "hero_id": 18,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3
      },
      {
        "hero_id": 21,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 24,
        "wins": 12,
        "losses": 12,
        "win_rate": 50,
        "avg_kda": 4.5,
        "avg_gpm": 755,
        "avg_xpm": 851
      }
    }
  },
  {
    "account_id": 480412663,
    "name": "gpk~",
    "real_name": "Danil Skutin",
    "team_id": 480422663,
    "team_name": "BoomBoys",
    "team_tag": "BoomBoys",
    "team_logo": "https://cdn.steamusercontent.com/ugc/9995426432403529725/51E13136D4CCC8C7D8062861541A1D13B8ED87E0/",
    "country_code": "ru",
    "position": 2,
    "position_name": "2号位 · 中单Solo",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/slark.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 东欧积分榜第一",
    "total_games": 24,
    "wins": 12,
    "losses": 12,
    "win_rate": 50,
    "avg_kda": 5.4,
    "avg_kills": 7.1,
    "avg_deaths": 2.9,
    "avg_assists": 8.6,
    "avg_gpm": 630,
    "avg_xpm": 814,
    "signature_heroes": [
      {
        "hero_id": 13,
        "games": 5,
        "wins": 2,
        "win_rate": 40,
        "kda": 2.6
      },
      {
        "hero_id": 25,
        "games": 5,
        "wins": 1,
        "win_rate": 20,
        "kda": 3.2
      },
      {
        "hero_id": 93,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 13.7
      },
      {
        "hero_id": 106,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 13.7
      },
      {
        "hero_id": 128,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 27.5
      },
      {
        "hero_id": 49,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 7
      },
      {
        "hero_id": 28,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.7
      },
      {
        "hero_id": 11,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 7
      },
      {
        "hero_id": 47,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 25
      },
      {
        "hero_id": 114,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.4
      },
      {
        "hero_id": 120,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 8.7
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 24,
        "wins": 12,
        "losses": 12,
        "win_rate": 50,
        "avg_kda": 5.4,
        "avg_gpm": 630,
        "avg_xpm": 814
      }
    }
  },
  {
    "account_id": 165564598,
    "name": "MieRo",
    "real_name": "Matvey Vasyunin",
    "team_id": 165574598,
    "team_name": "BoomBoys",
    "team_tag": "BoomBoys",
    "team_logo": "https://cdn.steamusercontent.com/ugc/9995426432403529725/51E13136D4CCC8C7D8062861541A1D13B8ED87E0/",
    "country_code": "ru",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/centaur.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 东欧积分榜第一",
    "total_games": 24,
    "wins": 12,
    "losses": 12,
    "win_rate": 50,
    "avg_kda": 3.7,
    "avg_kills": 4,
    "avg_deaths": 4,
    "avg_assists": 10.8,
    "avg_gpm": 563,
    "avg_xpm": 690,
    "signature_heroes": [
      {
        "hero_id": 96,
        "games": 5,
        "wins": 3,
        "win_rate": 60,
        "kda": 6
      },
      {
        "hero_id": 155,
        "games": 5,
        "wins": 3,
        "win_rate": 60,
        "kda": 4.5
      },
      {
        "hero_id": 108,
        "games": 4,
        "wins": 1,
        "win_rate": 25,
        "kda": 3.2
      },
      {
        "hero_id": 2,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 3.2
      },
      {
        "hero_id": 77,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 4.5
      },
      {
        "hero_id": 28,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 3.4
      },
      {
        "hero_id": 65,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 13.5
      },
      {
        "hero_id": 104,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 3
      },
      {
        "hero_id": 33,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.9
      },
      {
        "hero_id": 38,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.7
      },
      {
        "hero_id": 69,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.2
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 24,
        "wins": 12,
        "losses": 12,
        "win_rate": 50,
        "avg_kda": 3.7,
        "avg_gpm": 563,
        "avg_xpm": 690
      }
    }
  },
  {
    "account_id": 317880638,
    "name": "Save-",
    "real_name": "Vitalie Melnic",
    "team_id": 317890638,
    "team_name": "BoomBoys",
    "team_tag": "BoomBoys",
    "team_logo": "https://cdn.steamusercontent.com/ugc/9995426432403529725/51E13136D4CCC8C7D8062861541A1D13B8ED87E0/",
    "country_code": "md",
    "position": 4,
    "position_name": "4号位 · 游走辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/rubick.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 东欧积分榜第一",
    "total_games": 24,
    "wins": 12,
    "losses": 12,
    "win_rate": 50,
    "avg_kda": 3.2,
    "avg_kills": 2.7,
    "avg_deaths": 5,
    "avg_assists": 13.3,
    "avg_gpm": 339,
    "avg_xpm": 484,
    "signature_heroes": [
      {
        "hero_id": 90,
        "games": 6,
        "wins": 2,
        "win_rate": 33.3,
        "kda": 3.2
      },
      {
        "hero_id": 9,
        "games": 5,
        "wins": 3,
        "win_rate": 60,
        "kda": 3.1
      },
      {
        "hero_id": 86,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 5.3
      },
      {
        "hero_id": 119,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 4.3
      },
      {
        "hero_id": 123,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3.4
      },
      {
        "hero_id": 131,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2.4
      },
      {
        "hero_id": 21,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 3.8
      },
      {
        "hero_id": 27,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.5
      },
      {
        "hero_id": 79,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.8
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 24,
        "wins": 12,
        "losses": 12,
        "win_rate": 50,
        "avg_kda": 3.2,
        "avg_gpm": 339,
        "avg_xpm": 484
      }
    }
  },
  {
    "account_id": 196878136,
    "name": "Kataomi",
    "real_name": "Vladislav Semenov",
    "team_id": 196888136,
    "team_name": "BoomBoys",
    "team_tag": "BoomBoys",
    "team_logo": "https://cdn.steamusercontent.com/ugc/9995426432403529725/51E13136D4CCC8C7D8062861541A1D13B8ED87E0/",
    "country_code": "ru",
    "position": 5,
    "position_name": "5号位 · 辅助辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/bane.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 东欧积分榜第一",
    "total_games": 24,
    "wins": 12,
    "losses": 12,
    "win_rate": 50,
    "avg_kda": 2,
    "avg_kills": 1.8,
    "avg_deaths": 6.6,
    "avg_assists": 11.3,
    "avg_gpm": 298,
    "avg_xpm": 434,
    "signature_heroes": [
      {
        "hero_id": 85,
        "games": 7,
        "wins": 4,
        "win_rate": 57.1,
        "kda": 2.3
      },
      {
        "hero_id": 112,
        "games": 7,
        "wins": 4,
        "win_rate": 57.1,
        "kda": 2.8
      },
      {
        "hero_id": 3,
        "games": 5,
        "wins": 3,
        "win_rate": 60,
        "kda": 1.4
      },
      {
        "hero_id": 123,
        "games": 3,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.1
      },
      {
        "hero_id": 103,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 1.8
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 24,
        "wins": 12,
        "losses": 12,
        "win_rate": 50,
        "avg_kda": 2,
        "avg_gpm": 298,
        "avg_xpm": 434
      }
    }
  },
  {
    "account_id": 100058342,
    "name": "skiter",
    "real_name": "Oliver Lepko",
    "team_id": 100068342,
    "team_name": "Team Falcons",
    "team_tag": "Falcons",
    "team_logo": "https://cdn.steamusercontent.com/ugc/2314350571781870059/2B5C9FE9BA0A2DC303A13261444532AA08352843/",
    "country_code": "sk",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/clinkz.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 中东王者战队",
    "total_games": 23,
    "wins": 12,
    "losses": 11,
    "win_rate": 52.2,
    "avg_kda": 3.4,
    "avg_kills": 6.5,
    "avg_deaths": 4.3,
    "avg_assists": 8.3,
    "avg_gpm": 702,
    "avg_xpm": 841,
    "signature_heroes": [
      {
        "hero_id": 18,
        "games": 7,
        "wins": 4,
        "win_rate": 57.1,
        "kda": 3.6
      },
      {
        "hero_id": 56,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 6.6
      },
      {
        "hero_id": 73,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 3.1
      },
      {
        "hero_id": 19,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 3.2
      },
      {
        "hero_id": 54,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.8
      },
      {
        "hero_id": 11,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 18
      },
      {
        "hero_id": 109,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 3.7
      },
      {
        "hero_id": 21,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.4
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 23,
        "wins": 12,
        "losses": 11,
        "win_rate": 52.2,
        "avg_kda": 3.4,
        "avg_gpm": 702,
        "avg_xpm": 841
      }
    }
  },
  {
    "account_id": 898455820,
    "name": "Malr1ne",
    "real_name": "Stanislav Potorak",
    "team_id": 898465820,
    "team_name": "Team Falcons",
    "team_tag": "Falcons",
    "team_logo": "https://cdn.steamusercontent.com/ugc/2314350571781870059/2B5C9FE9BA0A2DC303A13261444532AA08352843/",
    "country_code": "ru",
    "position": 2,
    "position_name": "2号位 · 中单Solo",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/pangolier.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 中东王者战队",
    "total_games": 23,
    "wins": 12,
    "losses": 11,
    "win_rate": 52.2,
    "avg_kda": 4.4,
    "avg_kills": 8,
    "avg_deaths": 4,
    "avg_assists": 9.7,
    "avg_gpm": 650,
    "avg_xpm": 840,
    "signature_heroes": [
      {
        "hero_id": 25,
        "games": 5,
        "wins": 3,
        "win_rate": 60,
        "kda": 3.8
      },
      {
        "hero_id": 96,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 2.8
      },
      {
        "hero_id": 120,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 6.9
      },
      {
        "hero_id": 107,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 4
      },
      {
        "hero_id": 16,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 5.6
      },
      {
        "hero_id": 59,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2.9
      },
      {
        "hero_id": 128,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 10.4
      },
      {
        "hero_id": 7,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 32
      },
      {
        "hero_id": 15,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.6
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 23,
        "wins": 12,
        "losses": 11,
        "win_rate": 52.2,
        "avg_kda": 4.4,
        "avg_gpm": 650,
        "avg_xpm": 840
      }
    }
  },
  {
    "account_id": 183719386,
    "name": "ATF",
    "real_name": "Ammar Al-Assaf",
    "team_id": 183729386,
    "team_name": "Team Falcons",
    "team_tag": "Falcons",
    "team_logo": "https://cdn.steamusercontent.com/ugc/2314350571781870059/2B5C9FE9BA0A2DC303A13261444532AA08352843/",
    "country_code": "jo",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/pangolier.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 中东王者战队",
    "total_games": 23,
    "wins": 12,
    "losses": 11,
    "win_rate": 52.2,
    "avg_kda": 2.8,
    "avg_kills": 6.1,
    "avg_deaths": 5.4,
    "avg_assists": 9.2,
    "avg_gpm": 664,
    "avg_xpm": 877,
    "signature_heroes": [
      {
        "hero_id": 36,
        "games": 6,
        "wins": 3,
        "win_rate": 50,
        "kda": 2.2
      },
      {
        "hero_id": 120,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 6.1
      },
      {
        "hero_id": 69,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 5.2
      },
      {
        "hero_id": 96,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 2.1
      },
      {
        "hero_id": 15,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 4.1
      },
      {
        "hero_id": 98,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 1.8
      },
      {
        "hero_id": 129,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.6
      },
      {
        "hero_id": 59,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 4.3
      },
      {
        "hero_id": 28,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.1
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 23,
        "wins": 12,
        "losses": 11,
        "win_rate": 52.2,
        "avg_kda": 2.8,
        "avg_gpm": 664,
        "avg_xpm": 877
      }
    }
  },
  {
    "account_id": 25907144,
    "name": "Cr1t-",
    "real_name": "Andreas Nielsen",
    "team_id": 25917144,
    "team_name": "Team Falcons",
    "team_tag": "Falcons",
    "team_logo": "https://cdn.steamusercontent.com/ugc/2314350571781870059/2B5C9FE9BA0A2DC303A13261444532AA08352843/",
    "country_code": "dk",
    "position": 4,
    "position_name": "4号位 · 游走辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/lion.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 中东王者战队",
    "total_games": 23,
    "wins": 12,
    "losses": 11,
    "win_rate": 52.2,
    "avg_kda": 2.2,
    "avg_kills": 2.5,
    "avg_deaths": 7.2,
    "avg_assists": 13.7,
    "avg_gpm": 333,
    "avg_xpm": 507,
    "signature_heroes": [
      {
        "hero_id": 51,
        "games": 6,
        "wins": 4,
        "win_rate": 66.7,
        "kda": 3.2
      },
      {
        "hero_id": 79,
        "games": 5,
        "wins": 3,
        "win_rate": 60,
        "kda": 2.7
      },
      {
        "hero_id": 26,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 1.4
      },
      {
        "hero_id": 58,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 1.5
      },
      {
        "hero_id": 62,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 3.7
      },
      {
        "hero_id": 9,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.8
      },
      {
        "hero_id": 21,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.4
      },
      {
        "hero_id": 119,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      },
      {
        "hero_id": 123,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.7
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 23,
        "wins": 12,
        "losses": 11,
        "win_rate": 52.2,
        "avg_kda": 2.2,
        "avg_gpm": 333,
        "avg_xpm": 507
      }
    }
  },
  {
    "account_id": 10366616,
    "name": "Sneyking",
    "real_name": "Jingjun Wu",
    "team_id": 10376616,
    "team_name": "Team Falcons",
    "team_tag": "Falcons",
    "team_logo": "https://cdn.steamusercontent.com/ugc/2314350571781870059/2B5C9FE9BA0A2DC303A13261444532AA08352843/",
    "country_code": "us",
    "position": 5,
    "position_name": "5号位 · 辅助辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/mirana.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 中东王者战队",
    "total_games": 23,
    "wins": 12,
    "losses": 11,
    "win_rate": 52.2,
    "avg_kda": 2.3,
    "avg_kills": 2.7,
    "avg_deaths": 7.3,
    "avg_assists": 14.4,
    "avg_gpm": 396,
    "avg_xpm": 563,
    "signature_heroes": [
      {
        "hero_id": 9,
        "games": 5,
        "wins": 4,
        "win_rate": 80,
        "kda": 3.9
      },
      {
        "hero_id": 5,
        "games": 5,
        "wins": 2,
        "win_rate": 40,
        "kda": 3.3
      },
      {
        "hero_id": 85,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 1.6
      },
      {
        "hero_id": 58,
        "games": 4,
        "wins": 1,
        "win_rate": 25,
        "kda": 1.7
      },
      {
        "hero_id": 83,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2.8
      },
      {
        "hero_id": 110,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 3
      },
      {
        "hero_id": 3,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.4
      },
      {
        "hero_id": 64,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.5
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 23,
        "wins": 12,
        "losses": 11,
        "win_rate": 52.2,
        "avg_kda": 2.3,
        "avg_gpm": 396,
        "avg_xpm": 563
      }
    }
  },
  {
    "account_id": 206642367,
    "name": "Ghost",
    "real_name": "Daniel Chan",
    "team_id": 206652367,
    "team_name": "GamerLegion",
    "team_tag": "GL",
    "team_logo": "https://cdn.steamusercontent.com/ugc/13245379764580870318/1048428BEFAC87EC1C64E15706A4758A173B5BFB/",
    "country_code": "my",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/tiny.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 西欧赛区出线",
    "total_games": 14,
    "wins": 6,
    "losses": 8,
    "win_rate": 42.9,
    "avg_kda": 3.8,
    "avg_kills": 6.5,
    "avg_deaths": 3.9,
    "avg_assists": 8.3,
    "avg_gpm": 692,
    "avg_xpm": 846,
    "signature_heroes": [
      {
        "hero_id": 19,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 4.9
      },
      {
        "hero_id": 36,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 4
      },
      {
        "hero_id": 145,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3.5
      },
      {
        "hero_id": 6,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 4.2
      },
      {
        "hero_id": 11,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 20
      },
      {
        "hero_id": 25,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 13
      },
      {
        "hero_id": 12,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      },
      {
        "hero_id": 21,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.9
      },
      {
        "hero_id": 41,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.7
      },
      {
        "hero_id": 56,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.5
      },
      {
        "hero_id": 73,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.6
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 14,
        "wins": 6,
        "losses": 8,
        "win_rate": 42.9,
        "avg_kda": 3.8,
        "avg_gpm": 692,
        "avg_xpm": 846
      }
    }
  },
  {
    "account_id": 191362875,
    "name": "Speeed",
    "real_name": "Kamal Kumar",
    "team_id": 191372875,
    "team_name": "GamerLegion",
    "team_tag": "GL",
    "team_logo": "https://cdn.steamusercontent.com/ugc/13245379764580870318/1048428BEFAC87EC1C64E15706A4758A173B5BFB/",
    "country_code": "us",
    "position": 5,
    "position_name": "5号位 · 辅助辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/undying.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 西欧赛区出线",
    "total_games": 14,
    "wins": 6,
    "losses": 8,
    "win_rate": 42.9,
    "avg_kda": 3.3,
    "avg_kills": 3.8,
    "avg_deaths": 5.4,
    "avg_assists": 13.8,
    "avg_gpm": 344,
    "avg_xpm": 475,
    "signature_heroes": [
      {
        "hero_id": 9,
        "games": 7,
        "wins": 3,
        "win_rate": 42.9,
        "kda": 4.6
      },
      {
        "hero_id": 112,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 2.3
      },
      {
        "hero_id": 85,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 5
      },
      {
        "hero_id": 62,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.9
      },
      {
        "hero_id": 64,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 14,
        "wins": 6,
        "losses": 8,
        "win_rate": 42.9,
        "avg_kda": 3.3,
        "avg_gpm": 344,
        "avg_xpm": 475
      }
    }
  },
  {
    "account_id": 154974246,
    "name": "RCY",
    "real_name": "Danylo Pustovik",
    "team_id": 154984246,
    "team_name": "GamerLegion",
    "team_tag": "GL",
    "team_logo": "https://cdn.steamusercontent.com/ugc/13245379764580870318/1048428BEFAC87EC1C64E15706A4758A173B5BFB/",
    "country_code": "us",
    "position": 2,
    "position_name": "2号位 · 中单Solo",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/centaur.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 西欧赛区出线",
    "total_games": 14,
    "wins": 6,
    "losses": 8,
    "win_rate": 42.9,
    "avg_kda": 6.3,
    "avg_kills": 7.4,
    "avg_deaths": 3.1,
    "avg_assists": 11.9,
    "avg_gpm": 620,
    "avg_xpm": 768,
    "signature_heroes": [
      {
        "hero_id": 96,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 11.5
      },
      {
        "hero_id": 106,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 11.3
      },
      {
        "hero_id": 107,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 7.8
      },
      {
        "hero_id": 74,
        "games": 3,
        "wins": 0,
        "win_rate": 0,
        "kda": 4.4
      },
      {
        "hero_id": 126,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.4
      },
      {
        "hero_id": 145,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.5
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 14,
        "wins": 6,
        "losses": 8,
        "win_rate": 42.9,
        "avg_kda": 6.3,
        "avg_gpm": 620,
        "avg_xpm": 768
      }
    }
  },
  {
    "account_id": 160119017,
    "name": "Fayde",
    "real_name": "Kirill Shirokov",
    "team_id": 160129017,
    "team_name": "GamerLegion",
    "team_tag": "GL",
    "team_logo": "https://cdn.steamusercontent.com/ugc/13245379764580870318/1048428BEFAC87EC1C64E15706A4758A173B5BFB/",
    "country_code": "us",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/dawnbreaker.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 西欧赛区出线",
    "total_games": 14,
    "wins": 6,
    "losses": 8,
    "win_rate": 42.9,
    "avg_kda": 3.6,
    "avg_kills": 4.2,
    "avg_deaths": 4.2,
    "avg_assists": 10.9,
    "avg_gpm": 555,
    "avg_xpm": 703,
    "signature_heroes": [
      {
        "hero_id": 96,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 4
      },
      {
        "hero_id": 135,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 9.8
      },
      {
        "hero_id": 33,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3.3
      },
      {
        "hero_id": 38,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.7
      },
      {
        "hero_id": 28,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 12
      },
      {
        "hero_id": 2,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.1
      },
      {
        "hero_id": 108,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.3
      },
      {
        "hero_id": 155,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 4.4
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 14,
        "wins": 6,
        "losses": 8,
        "win_rate": 42.9,
        "avg_kda": 3.6,
        "avg_gpm": 555,
        "avg_xpm": 703
      }
    }
  },
  {
    "account_id": 90423751,
    "name": "Bignum",
    "real_name": "Danilo Shekhovtsov",
    "team_id": 90433751,
    "team_name": "GamerLegion",
    "team_tag": "GL",
    "team_logo": "https://cdn.steamusercontent.com/ugc/13245379764580870318/1048428BEFAC87EC1C64E15706A4758A173B5BFB/",
    "country_code": "ua",
    "position": 4,
    "position_name": "4号位 · 游走辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/shadow_demon.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 西欧赛区出线",
    "total_games": 14,
    "wins": 6,
    "losses": 8,
    "win_rate": 42.9,
    "avg_kda": 2.4,
    "avg_kills": 3.5,
    "avg_deaths": 6.8,
    "avg_assists": 12.7,
    "avg_gpm": 312,
    "avg_xpm": 425,
    "signature_heroes": [
      {
        "hero_id": 119,
        "games": 6,
        "wins": 4,
        "win_rate": 66.7,
        "kda": 2.8
      },
      {
        "hero_id": 123,
        "games": 4,
        "wins": 1,
        "win_rate": 25,
        "kda": 2.2
      },
      {
        "hero_id": 79,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 13
      },
      {
        "hero_id": 9,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.3
      },
      {
        "hero_id": 51,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      },
      {
        "hero_id": 100,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.1
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 14,
        "wins": 6,
        "losses": 8,
        "win_rate": 42.9,
        "avg_kda": 2.4,
        "avg_gpm": 312,
        "avg_xpm": 425
      }
    }
  },
  {
    "account_id": 320017600,
    "name": "ssnovv1",
    "real_name": "Stanislav Chernyak",
    "team_id": 320027600,
    "team_name": "HULIGANI",
    "team_tag": "HULIGANI",
    "team_logo": "https://cdn.steamusercontent.com/ugc/14844266645370842778/47230D9640A722EAF06548C2EEB813ED4296AE3F/",
    "country_code": "ru",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/drow_ranger.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 东欧突围黑马",
    "total_games": 10,
    "wins": 2,
    "losses": 8,
    "win_rate": 20,
    "avg_kda": 2.7,
    "avg_kills": 4.7,
    "avg_deaths": 3.5,
    "avg_assists": 4.9,
    "avg_gpm": 741,
    "avg_xpm": 803,
    "signature_heroes": [
      {
        "hero_id": 6,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 1.2
      },
      {
        "hero_id": 18,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.2
      },
      {
        "hero_id": 109,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 3
      },
      {
        "hero_id": 53,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 8
      },
      {
        "hero_id": 36,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.8
      },
      {
        "hero_id": 54,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 5
      },
      {
        "hero_id": 73,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.7
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 10,
        "wins": 2,
        "losses": 8,
        "win_rate": 20,
        "avg_kda": 2.7,
        "avg_gpm": 741,
        "avg_xpm": 803
      }
    }
  },
  {
    "account_id": 140251702,
    "name": "Mirage`",
    "real_name": "Danil Baturin",
    "team_id": 140261702,
    "team_name": "HULIGANI",
    "team_tag": "HULIGANI",
    "team_logo": "https://cdn.steamusercontent.com/ugc/14844266645370842778/47230D9640A722EAF06548C2EEB813ED4296AE3F/",
    "country_code": "kz",
    "position": 2,
    "position_name": "2号位 · 中单Solo",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/invoker.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 东欧突围黑马",
    "total_games": 10,
    "wins": 2,
    "losses": 8,
    "win_rate": 20,
    "avg_kda": 2.5,
    "avg_kills": 4.8,
    "avg_deaths": 4.5,
    "avg_assists": 6.4,
    "avg_gpm": 563,
    "avg_xpm": 680,
    "signature_heroes": [
      {
        "hero_id": 39,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3.9
      },
      {
        "hero_id": 74,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 5.1
      },
      {
        "hero_id": 7,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.5
      },
      {
        "hero_id": 11,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.7
      },
      {
        "hero_id": 25,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2
      },
      {
        "hero_id": 28,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.3
      },
      {
        "hero_id": 106,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.2
      },
      {
        "hero_id": 120,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.5
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 10,
        "wins": 2,
        "losses": 8,
        "win_rate": 20,
        "avg_kda": 2.5,
        "avg_gpm": 563,
        "avg_xpm": 680
      }
    }
  },
  {
    "account_id": 92487440,
    "name": "Corrupted",
    "real_name": "Rinat Kairbekov",
    "team_id": 92497440,
    "team_name": "HULIGANI",
    "team_tag": "HULIGANI",
    "team_logo": "https://cdn.steamusercontent.com/ugc/14844266645370842778/47230D9640A722EAF06548C2EEB813ED4296AE3F/",
    "country_code": "ru",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/centaur.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 东欧突围黑马",
    "total_games": 10,
    "wins": 2,
    "losses": 8,
    "win_rate": 20,
    "avg_kda": 1.9,
    "avg_kills": 1.9,
    "avg_deaths": 5.3,
    "avg_assists": 8.3,
    "avg_gpm": 548,
    "avg_xpm": 638,
    "signature_heroes": [
      {
        "hero_id": 96,
        "games": 5,
        "wins": 2,
        "win_rate": 40,
        "kda": 1.9
      },
      {
        "hero_id": 55,
        "games": 3,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.8
      },
      {
        "hero_id": 108,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.7
      },
      {
        "hero_id": 135,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 10,
        "wins": 2,
        "losses": 8,
        "win_rate": 20,
        "avg_kda": 1.9,
        "avg_gpm": 548,
        "avg_xpm": 638
      }
    }
  },
  {
    "account_id": 145065875,
    "name": "sayuw",
    "real_name": "Oleg Kalenbet",
    "team_id": 145075875,
    "team_name": "HULIGANI",
    "team_tag": "HULIGANI",
    "team_logo": "https://cdn.steamusercontent.com/ugc/14844266645370842778/47230D9640A722EAF06548C2EEB813ED4296AE3F/",
    "country_code": "ru",
    "position": 4,
    "position_name": "4号位 · 游走辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/dark_willow.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 东欧突围黑马",
    "total_games": 10,
    "wins": 2,
    "losses": 8,
    "win_rate": 20,
    "avg_kda": 1.3,
    "avg_kills": 1.3,
    "avg_deaths": 7.5,
    "avg_assists": 8.8,
    "avg_gpm": 278,
    "avg_xpm": 384,
    "signature_heroes": [
      {
        "hero_id": 100,
        "games": 4,
        "wins": 1,
        "win_rate": 25,
        "kda": 1.7
      },
      {
        "hero_id": 119,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 1.1
      },
      {
        "hero_id": 7,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.3
      },
      {
        "hero_id": 51,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      },
      {
        "hero_id": 90,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.8
      },
      {
        "hero_id": 123,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.5
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 10,
        "wins": 2,
        "losses": 8,
        "win_rate": 20,
        "avg_kda": 1.3,
        "avg_gpm": 278,
        "avg_xpm": 384
      }
    }
  },
  {
    "account_id": 123787715,
    "name": "RESPECT",
    "real_name": "Arslan Karabaev",
    "team_id": 123797715,
    "team_name": "HULIGANI",
    "team_tag": "HULIGANI",
    "team_logo": "https://cdn.steamusercontent.com/ugc/14844266645370842778/47230D9640A722EAF06548C2EEB813ED4296AE3F/",
    "country_code": "by",
    "position": 5,
    "position_name": "5号位 · 辅助辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/hoodwink.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 东欧突围黑马",
    "total_games": 10,
    "wins": 2,
    "losses": 8,
    "win_rate": 20,
    "avg_kda": 1.4,
    "avg_kills": 2.2,
    "avg_deaths": 7.6,
    "avg_assists": 8.7,
    "avg_gpm": 300,
    "avg_xpm": 402,
    "signature_heroes": [
      {
        "hero_id": 123,
        "games": 4,
        "wins": 1,
        "win_rate": 25,
        "kda": 2.3
      },
      {
        "hero_id": 85,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.6
      },
      {
        "hero_id": 112,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.6
      },
      {
        "hero_id": 103,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 2.3
      },
      {
        "hero_id": 131,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.8
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 10,
        "wins": 2,
        "losses": 8,
        "win_rate": 20,
        "avg_kda": 1.4,
        "avg_gpm": 300,
        "avg_xpm": 402
      }
    }
  },
  {
    "account_id": 177203952,
    "name": "Yuma",
    "real_name": "Yuma Langlet",
    "team_id": 177213952,
    "team_name": "LGD Gaming",
    "team_tag": "LGD",
    "team_logo": "https://cdn.steamusercontent.com/ugc/10055782735581672481/2B2BCEA9CC05286D7164E4548A2EB64CDBC77F31/",
    "country_code": "ni",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/sven.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 中国刀塔荣耀豪门",
    "total_games": 16,
    "wins": 8,
    "losses": 8,
    "win_rate": 50,
    "avg_kda": 4.7,
    "avg_kills": 9.6,
    "avg_deaths": 4.2,
    "avg_assists": 9.9,
    "avg_gpm": 746,
    "avg_xpm": 933,
    "signature_heroes": [
      {
        "hero_id": 36,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 4.8
      },
      {
        "hero_id": 18,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 11.5
      },
      {
        "hero_id": 20,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2.2
      },
      {
        "hero_id": 80,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 10.7
      },
      {
        "hero_id": 4,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 6.5
      },
      {
        "hero_id": 12,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 11.5
      },
      {
        "hero_id": 54,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 4.8
      },
      {
        "hero_id": 67,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 19
      },
      {
        "hero_id": 21,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.3
      },
      {
        "hero_id": 25,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.3
      },
      {
        "hero_id": 46,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.8
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 16,
        "wins": 8,
        "losses": 8,
        "win_rate": 50,
        "avg_kda": 4.7,
        "avg_gpm": 746,
        "avg_xpm": 933
      }
    }
  },
  {
    "account_id": 94054712,
    "name": "Topson",
    "real_name": "Topias Taavitsainen",
    "team_id": 94064712,
    "team_name": "LGD Gaming",
    "team_tag": "LGD",
    "team_logo": "https://cdn.steamusercontent.com/ugc/10055782735581672481/2B2BCEA9CC05286D7164E4548A2EB64CDBC77F31/",
    "country_code": "fi",
    "position": 2,
    "position_name": "2号位 · 中单Solo",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/windrunner.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 中国刀塔荣耀豪门",
    "total_games": 16,
    "wins": 8,
    "losses": 8,
    "win_rate": 50,
    "avg_kda": 4.6,
    "avg_kills": 7.3,
    "avg_deaths": 4.6,
    "avg_assists": 14.1,
    "avg_gpm": 653,
    "avg_xpm": 851,
    "signature_heroes": [
      {
        "hero_id": 49,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 5.3
      },
      {
        "hero_id": 25,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 4.8
      },
      {
        "hero_id": 21,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 6.7
      },
      {
        "hero_id": 22,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 11.3
      },
      {
        "hero_id": 74,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 5.6
      },
      {
        "hero_id": 95,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 21
      },
      {
        "hero_id": 120,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 8.2
      },
      {
        "hero_id": 32,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.9
      },
      {
        "hero_id": 47,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.3
      },
      {
        "hero_id": 72,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      },
      {
        "hero_id": 107,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.6
      },
      {
        "hero_id": 126,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.8
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 16,
        "wins": 8,
        "losses": 8,
        "win_rate": 50,
        "avg_kda": 4.6,
        "avg_gpm": 653,
        "avg_xpm": 851
      }
    }
  },
  {
    "account_id": 292921272,
    "name": "Wisper",
    "real_name": "Adrián Dobles",
    "team_id": 292931272,
    "team_name": "LGD Gaming",
    "team_tag": "LGD",
    "team_logo": "https://cdn.steamusercontent.com/ugc/10055782735581672481/2B2BCEA9CC05286D7164E4548A2EB64CDBC77F31/",
    "country_code": "bo",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/centaur.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 中国刀塔荣耀豪门",
    "total_games": 16,
    "wins": 8,
    "losses": 8,
    "win_rate": 50,
    "avg_kda": 4,
    "avg_kills": 7.1,
    "avg_deaths": 5,
    "avg_assists": 12.8,
    "avg_gpm": 706,
    "avg_xpm": 905,
    "signature_heroes": [
      {
        "hero_id": 33,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 3.7
      },
      {
        "hero_id": 96,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 13
      },
      {
        "hero_id": 38,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 5.4
      },
      {
        "hero_id": 97,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 7.4
      },
      {
        "hero_id": 98,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.7
      },
      {
        "hero_id": 128,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 5.3
      },
      {
        "hero_id": 135,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 7.3
      },
      {
        "hero_id": 2,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.6
      },
      {
        "hero_id": 21,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.9
      },
      {
        "hero_id": 55,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      },
      {
        "hero_id": 65,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.8
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 16,
        "wins": 8,
        "losses": 8,
        "win_rate": 50,
        "avg_kda": 4,
        "avg_gpm": 706,
        "avg_xpm": 905
      }
    }
  },
  {
    "account_id": 105045291,
    "name": "Thiolicor",
    "real_name": "Thiago Cordeiro",
    "team_id": 105055291,
    "team_name": "LGD Gaming",
    "team_tag": "LGD",
    "team_logo": "https://cdn.steamusercontent.com/ugc/10055782735581672481/2B2BCEA9CC05286D7164E4548A2EB64CDBC77F31/",
    "country_code": "br",
    "position": 4,
    "position_name": "4号位 · 游走辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/tusk.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 中国刀塔荣耀豪门",
    "total_games": 16,
    "wins": 8,
    "losses": 8,
    "win_rate": 50,
    "avg_kda": 2.2,
    "avg_kills": 2.4,
    "avg_deaths": 8.9,
    "avg_assists": 17.4,
    "avg_gpm": 343,
    "avg_xpm": 525,
    "signature_heroes": [
      {
        "hero_id": 119,
        "games": 5,
        "wins": 2,
        "win_rate": 40,
        "kda": 2.5
      },
      {
        "hero_id": 90,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 2.4
      },
      {
        "hero_id": 100,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 2.5
      },
      {
        "hero_id": 9,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3
      },
      {
        "hero_id": 21,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 19
      },
      {
        "hero_id": 71,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      },
      {
        "hero_id": 79,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      },
      {
        "hero_id": 121,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.4
      },
      {
        "hero_id": 123,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.7
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 16,
        "wins": 8,
        "losses": 8,
        "win_rate": 50,
        "avg_kda": 2.2,
        "avg_gpm": 343,
        "avg_xpm": 525
      }
    }
  },
  {
    "account_id": 81306398,
    "name": "KJ",
    "real_name": "Matheus Diniz",
    "team_id": 81316398,
    "team_name": "LGD Gaming",
    "team_tag": "LGD",
    "team_logo": "https://cdn.steamusercontent.com/ugc/10055782735581672481/2B2BCEA9CC05286D7164E4548A2EB64CDBC77F31/",
    "country_code": "br",
    "position": 5,
    "position_name": "5号位 · 辅助辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/hoodwink.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 中国刀塔荣耀豪门",
    "total_games": 16,
    "wins": 8,
    "losses": 8,
    "win_rate": 50,
    "avg_kda": 3,
    "avg_kills": 2.7,
    "avg_deaths": 6.3,
    "avg_assists": 16.3,
    "avg_gpm": 321,
    "avg_xpm": 508,
    "signature_heroes": [
      {
        "hero_id": 123,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 7.1
      },
      {
        "hero_id": 112,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 7.6
      },
      {
        "hero_id": 9,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 4
      },
      {
        "hero_id": 96,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2.5
      },
      {
        "hero_id": 51,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.6
      },
      {
        "hero_id": 85,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.8
      },
      {
        "hero_id": 111,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 3.2
      },
      {
        "hero_id": 3,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.1
      },
      {
        "hero_id": 110,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.3
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 16,
        "wins": 8,
        "losses": 8,
        "win_rate": 50,
        "avg_kda": 3,
        "avg_gpm": 321,
        "avg_xpm": 508
      }
    }
  },
  {
    "account_id": 152962063,
    "name": "m1CKe",
    "real_name": "Michael Vu",
    "team_id": 152972063,
    "team_name": "Team Liquid",
    "team_tag": "Liquid",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2163.png",
    "country_code": "se",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/windrunner.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 西欧老牌冠军霸主",
    "total_games": 21,
    "wins": 11,
    "losses": 10,
    "win_rate": 52.4,
    "avg_kda": 4.4,
    "avg_kills": 7,
    "avg_deaths": 3.9,
    "avg_assists": 10.3,
    "avg_gpm": 716,
    "avg_xpm": 872,
    "signature_heroes": [
      {
        "hero_id": 19,
        "games": 4,
        "wins": 1,
        "win_rate": 25,
        "kda": 4.7
      },
      {
        "hero_id": 11,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 5.1
      },
      {
        "hero_id": 21,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 7.8
      },
      {
        "hero_id": 145,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 5.4
      },
      {
        "hero_id": 48,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3.4
      },
      {
        "hero_id": 114,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 5.7
      },
      {
        "hero_id": 18,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 9
      },
      {
        "hero_id": 41,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 12.5
      },
      {
        "hero_id": 25,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.9
      },
      {
        "hero_id": 67,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2
      },
      {
        "hero_id": 106,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.9
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 21,
        "wins": 11,
        "losses": 10,
        "win_rate": 52.4,
        "avg_kda": 4.4,
        "avg_gpm": 716,
        "avg_xpm": 872
      }
    }
  },
  {
    "account_id": 201358612,
    "name": "Nisha",
    "real_name": "Michał Jankowski",
    "team_id": 201368612,
    "team_name": "Team Liquid",
    "team_tag": "Liquid",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2163.png",
    "country_code": "pl",
    "position": 2,
    "position_name": "2号位 · 中单Solo",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/lina.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 西欧老牌冠军霸主",
    "total_games": 21,
    "wins": 11,
    "losses": 10,
    "win_rate": 52.4,
    "avg_kda": 5,
    "avg_kills": 8.4,
    "avg_deaths": 4.3,
    "avg_assists": 13.1,
    "avg_gpm": 632,
    "avg_xpm": 806,
    "signature_heroes": [
      {
        "hero_id": 107,
        "games": 6,
        "wins": 4,
        "win_rate": 66.7,
        "kda": 5.9
      },
      {
        "hero_id": 25,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 5.5
      },
      {
        "hero_id": 74,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 3
      },
      {
        "hero_id": 106,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 41
      },
      {
        "hero_id": 120,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 11.5
      },
      {
        "hero_id": 13,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2
      },
      {
        "hero_id": 17,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 12
      },
      {
        "hero_id": 21,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.1
      },
      {
        "hero_id": 53,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 5.3
      },
      {
        "hero_id": 59,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.8
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 21,
        "wins": 11,
        "losses": 10,
        "win_rate": 52.4,
        "avg_kda": 5,
        "avg_gpm": 632,
        "avg_xpm": 806
      }
    }
  },
  {
    "account_id": 97590558,
    "name": "Ace",
    "real_name": "Marcus Hoelgaard",
    "team_id": 97600558,
    "team_name": "Team Liquid",
    "team_tag": "Liquid",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2163.png",
    "country_code": "dk",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/tidehunter.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 西欧老牌冠军霸主",
    "total_games": 21,
    "wins": 11,
    "losses": 10,
    "win_rate": 52.4,
    "avg_kda": 4.2,
    "avg_kills": 5.4,
    "avg_deaths": 4.3,
    "avg_assists": 12.5,
    "avg_gpm": 571,
    "avg_xpm": 779,
    "signature_heroes": [
      {
        "hero_id": 108,
        "games": 5,
        "wins": 2,
        "win_rate": 40,
        "kda": 2.8
      },
      {
        "hero_id": 29,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 6.6
      },
      {
        "hero_id": 135,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 6.2
      },
      {
        "hero_id": 96,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 2.6
      },
      {
        "hero_id": 55,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 5.4
      },
      {
        "hero_id": 77,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 14.3
      },
      {
        "hero_id": 28,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 7
      },
      {
        "hero_id": 47,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 4.8
      },
      {
        "hero_id": 98,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.3
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 21,
        "wins": 11,
        "losses": 10,
        "win_rate": 52.4,
        "avg_kda": 4.2,
        "avg_gpm": 571,
        "avg_xpm": 779
      }
    }
  },
  {
    "account_id": 77490514,
    "name": "Boxi",
    "real_name": "Samuel Svahn",
    "team_id": 77500514,
    "team_name": "Team Liquid",
    "team_tag": "Liquid",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2163.png",
    "country_code": "se",
    "position": 4,
    "position_name": "4号位 · 游走辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/hoodwink.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 西欧老牌冠军霸主",
    "total_games": 21,
    "wins": 11,
    "losses": 10,
    "win_rate": 52.4,
    "avg_kda": 3.1,
    "avg_kills": 3.1,
    "avg_deaths": 6.3,
    "avg_assists": 16.2,
    "avg_gpm": 330,
    "avg_xpm": 478,
    "signature_heroes": [
      {
        "hero_id": 21,
        "games": 5,
        "wins": 4,
        "win_rate": 80,
        "kda": 4.3
      },
      {
        "hero_id": 100,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 2.4
      },
      {
        "hero_id": 123,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 4.6
      },
      {
        "hero_id": 51,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 2.1
      },
      {
        "hero_id": 90,
        "games": 3,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.6
      },
      {
        "hero_id": 96,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 6
      },
      {
        "hero_id": 71,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.9
      },
      {
        "hero_id": 119,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 21,
        "wins": 11,
        "losses": 10,
        "win_rate": 52.4,
        "avg_kda": 3.1,
        "avg_gpm": 330,
        "avg_xpm": 478
      }
    }
  },
  {
    "account_id": 16497807,
    "name": "tOfu",
    "real_name": "Erik Engel",
    "team_id": 16507807,
    "team_name": "Team Liquid",
    "team_tag": "Liquid",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2163.png",
    "country_code": "de",
    "position": 5,
    "position_name": "5号位 · 辅助辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/shadow_demon.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 西欧老牌冠军霸主",
    "total_games": 21,
    "wins": 11,
    "losses": 10,
    "win_rate": 52.4,
    "avg_kda": 3.2,
    "avg_kills": 4.9,
    "avg_deaths": 6.2,
    "avg_assists": 15.2,
    "avg_gpm": 349,
    "avg_xpm": 503,
    "signature_heroes": [
      {
        "hero_id": 123,
        "games": 7,
        "wins": 4,
        "win_rate": 57.1,
        "kda": 3.6
      },
      {
        "hero_id": 9,
        "games": 4,
        "wins": 0,
        "win_rate": 0,
        "kda": 3
      },
      {
        "hero_id": 79,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 5.6
      },
      {
        "hero_id": 112,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 2.8
      },
      {
        "hero_id": 83,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 2.7
      },
      {
        "hero_id": 30,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.6
      },
      {
        "hero_id": 86,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.4
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 21,
        "wins": 11,
        "losses": 10,
        "win_rate": 52.4,
        "avg_kda": 3.2,
        "avg_gpm": 349,
        "avg_xpm": 503
      }
    }
  },
  {
    "account_id": 111620041,
    "name": "SumaiL",
    "real_name": "Syed Sumail Hassan",
    "team_id": 111630041,
    "team_name": "Nigma Galaxy",
    "team_tag": "Nigma",
    "team_logo": "https://cdn.steamusercontent.com/ugc/16959999218725724364/1D334B91A52606CA3E0027832D6F646E2A094391/",
    "country_code": "pk",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/windrunner.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 中东与西欧出线",
    "total_games": 19,
    "wins": 12,
    "losses": 7,
    "win_rate": 63.2,
    "avg_kda": 4.1,
    "avg_kills": 8.6,
    "avg_deaths": 4.6,
    "avg_assists": 10.1,
    "avg_gpm": 746,
    "avg_xpm": 861,
    "signature_heroes": [
      {
        "hero_id": 21,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 11.2
      },
      {
        "hero_id": 36,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 4.4
      },
      {
        "hero_id": 56,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 2.3
      },
      {
        "hero_id": 11,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 17
      },
      {
        "hero_id": 53,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 19
      },
      {
        "hero_id": 54,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.7
      },
      {
        "hero_id": 18,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 1.7
      },
      {
        "hero_id": 106,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 7
      },
      {
        "hero_id": 52,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      },
      {
        "hero_id": 73,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.3
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 19,
        "wins": 12,
        "losses": 7,
        "win_rate": 63.2,
        "avg_kda": 4.1,
        "avg_gpm": 746,
        "avg_xpm": 861
      }
    }
  },
  {
    "account_id": 210053851,
    "name": "lorenof",
    "real_name": "Artem Melnick",
    "team_id": 210063851,
    "team_name": "Nigma Galaxy",
    "team_tag": "Nigma",
    "team_logo": "https://cdn.steamusercontent.com/ugc/16959999218725724364/1D334B91A52606CA3E0027832D6F646E2A094391/",
    "country_code": "ua",
    "position": 2,
    "position_name": "2号位 · 中单Solo",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/ember_spirit.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 中东与西欧出线",
    "total_games": 19,
    "wins": 12,
    "losses": 7,
    "win_rate": 63.2,
    "avg_kda": 5.3,
    "avg_kills": 9.7,
    "avg_deaths": 3.9,
    "avg_assists": 11.1,
    "avg_gpm": 722,
    "avg_xpm": 892,
    "signature_heroes": [
      {
        "hero_id": 106,
        "games": 5,
        "wins": 4,
        "win_rate": 80,
        "kda": 5.8
      },
      {
        "hero_id": 53,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 10.3
      },
      {
        "hero_id": 17,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 4.3
      },
      {
        "hero_id": 126,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3.2
      },
      {
        "hero_id": 59,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.1
      },
      {
        "hero_id": 13,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 15
      },
      {
        "hero_id": 25,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 9
      },
      {
        "hero_id": 35,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 5.5
      },
      {
        "hero_id": 47,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 11
      },
      {
        "hero_id": 107,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.5
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 19,
        "wins": 12,
        "losses": 7,
        "win_rate": 63.2,
        "avg_kda": 5.3,
        "avg_gpm": 722,
        "avg_xpm": 892
      }
    }
  },
  {
    "account_id": 138880576,
    "name": "Davai",
    "real_name": "Cedric Deckmyn",
    "team_id": 138890576,
    "team_name": "Nigma Galaxy",
    "team_tag": "Nigma",
    "team_logo": "https://cdn.steamusercontent.com/ugc/16959999218725724364/1D334B91A52606CA3E0027832D6F646E2A094391/",
    "country_code": "be",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/centaur.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 中东与西欧出线",
    "total_games": 19,
    "wins": 12,
    "losses": 7,
    "win_rate": 63.2,
    "avg_kda": 3.3,
    "avg_kills": 5,
    "avg_deaths": 5.5,
    "avg_assists": 13.5,
    "avg_gpm": 608,
    "avg_xpm": 702,
    "signature_heroes": [
      {
        "hero_id": 155,
        "games": 5,
        "wins": 3,
        "win_rate": 60,
        "kda": 2.9
      },
      {
        "hero_id": 55,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 7.3
      },
      {
        "hero_id": 33,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 5
      },
      {
        "hero_id": 28,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 1.8
      },
      {
        "hero_id": 108,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2.3
      },
      {
        "hero_id": 2,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 4
      },
      {
        "hero_id": 36,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 4
      },
      {
        "hero_id": 98,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 4.4
      },
      {
        "hero_id": 77,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      },
      {
        "hero_id": 96,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.3
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 19,
        "wins": 12,
        "losses": 7,
        "win_rate": 63.2,
        "avg_kda": 3.3,
        "avg_gpm": 608,
        "avg_xpm": 702
      }
    }
  },
  {
    "account_id": 152168157,
    "name": "OmaR",
    "real_name": "Omar Moughrabi",
    "team_id": 152178157,
    "team_name": "Nigma Galaxy",
    "team_tag": "Nigma",
    "team_logo": "https://cdn.steamusercontent.com/ugc/16959999218725724364/1D334B91A52606CA3E0027832D6F646E2A094391/",
    "country_code": "lb",
    "position": 4,
    "position_name": "4号位 · 游走辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/shadow_shaman.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 中东与西欧出线",
    "total_games": 19,
    "wins": 12,
    "losses": 7,
    "win_rate": 63.2,
    "avg_kda": 2.1,
    "avg_kills": 1.9,
    "avg_deaths": 9.1,
    "avg_assists": 17.2,
    "avg_gpm": 335,
    "avg_xpm": 519,
    "signature_heroes": [
      {
        "hero_id": 51,
        "games": 8,
        "wins": 5,
        "win_rate": 62.5,
        "kda": 2.1
      },
      {
        "hero_id": 27,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 1.5
      },
      {
        "hero_id": 123,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 2.6
      },
      {
        "hero_id": 62,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 4.1
      },
      {
        "hero_id": 9,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.3
      },
      {
        "hero_id": 131,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 19,
        "wins": 12,
        "losses": 7,
        "win_rate": 63.2,
        "avg_kda": 2.1,
        "avg_gpm": 335,
        "avg_xpm": 519
      }
    }
  },
  {
    "account_id": 101356886,
    "name": "GH",
    "real_name": "Maroun Merhej",
    "team_id": 101366886,
    "team_name": "Nigma Galaxy",
    "team_tag": "Nigma",
    "team_logo": "https://cdn.steamusercontent.com/ugc/16959999218725724364/1D334B91A52606CA3E0027832D6F646E2A094391/",
    "country_code": "lb",
    "position": 5,
    "position_name": "5号位 · 辅助辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/winter_wyvern.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 中东与西欧出线",
    "total_games": 19,
    "wins": 12,
    "losses": 7,
    "win_rate": 63.2,
    "avg_kda": 3.1,
    "avg_kills": 1.6,
    "avg_deaths": 5.7,
    "avg_assists": 16.2,
    "avg_gpm": 365,
    "avg_xpm": 558,
    "signature_heroes": [
      {
        "hero_id": 9,
        "games": 8,
        "wins": 5,
        "win_rate": 62.5,
        "kda": 3.3
      },
      {
        "hero_id": 50,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 4
      },
      {
        "hero_id": 112,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 3.2
      },
      {
        "hero_id": 91,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3.5
      },
      {
        "hero_id": 3,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.5
      },
      {
        "hero_id": 103,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.2
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 19,
        "wins": 12,
        "losses": 7,
        "win_rate": 63.2,
        "avg_kda": 3.1,
        "avg_gpm": 365,
        "avg_xpm": 558
      }
    }
  },
  {
    "account_id": 355168766,
    "name": "Natsumi",
    "real_name": "Jinn Marrey Suec",
    "team_id": 355178766,
    "team_name": "OG",
    "team_tag": "OG",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2586976.png",
    "country_code": "ph",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/kez.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 双冠传奇豪门",
    "total_games": 11,
    "wins": 2,
    "losses": 9,
    "win_rate": 18.2,
    "avg_kda": 2.8,
    "avg_kills": 5.6,
    "avg_deaths": 4.3,
    "avg_assists": 6.5,
    "avg_gpm": 659,
    "avg_xpm": 769,
    "signature_heroes": [
      {
        "hero_id": 145,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 7.1
      },
      {
        "hero_id": 11,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 5
      },
      {
        "hero_id": 12,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.6
      },
      {
        "hero_id": 19,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      },
      {
        "hero_id": 21,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.8
      },
      {
        "hero_id": 46,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2
      },
      {
        "hero_id": 54,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2
      },
      {
        "hero_id": 72,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.6
      },
      {
        "hero_id": 138,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 4
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 11,
        "wins": 2,
        "losses": 9,
        "win_rate": 18.2,
        "avg_kda": 2.8,
        "avg_gpm": 659,
        "avg_xpm": 769
      }
    }
  },
  {
    "account_id": 324277900,
    "name": "Yopaj-",
    "real_name": "Cheng Kelly",
    "team_id": 324287900,
    "team_name": "OG",
    "team_tag": "OG",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2586976.png",
    "country_code": "ph",
    "position": 2,
    "position_name": "2号位 · 中单Solo",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/pangolier.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 双冠传奇豪门",
    "total_games": 11,
    "wins": 2,
    "losses": 9,
    "win_rate": 18.2,
    "avg_kda": 3.2,
    "avg_kills": 5.8,
    "avg_deaths": 4.3,
    "avg_assists": 7.8,
    "avg_gpm": 540,
    "avg_xpm": 677,
    "signature_heroes": [
      {
        "hero_id": 25,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 3
      },
      {
        "hero_id": 17,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 9
      },
      {
        "hero_id": 120,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 21
      },
      {
        "hero_id": 7,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.8
      },
      {
        "hero_id": 19,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.7
      },
      {
        "hero_id": 28,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.8
      },
      {
        "hero_id": 49,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.7
      },
      {
        "hero_id": 106,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 7
      },
      {
        "hero_id": 107,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.8
      },
      {
        "hero_id": 137,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.3
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 11,
        "wins": 2,
        "losses": 9,
        "win_rate": 18.2,
        "avg_kda": 3.2,
        "avg_gpm": 540,
        "avg_xpm": 677
      }
    }
  },
  {
    "account_id": 100594231,
    "name": "skem",
    "real_name": "Rolen Andrei Gabriel",
    "team_id": 100604231,
    "team_name": "OG",
    "team_tag": "OG",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2586976.png",
    "country_code": "ph",
    "position": 5,
    "position_name": "5号位 · 辅助/队长",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/witch_doctor.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 双冠传奇豪门",
    "total_games": 11,
    "wins": 2,
    "losses": 9,
    "win_rate": 18.2,
    "avg_kda": 2.1,
    "avg_kills": 3.3,
    "avg_deaths": 6.7,
    "avg_assists": 10.8,
    "avg_gpm": 335,
    "avg_xpm": 476,
    "signature_heroes": [
      {
        "hero_id": 9,
        "games": 3,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.7
      },
      {
        "hero_id": 30,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 17.3
      },
      {
        "hero_id": 21,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.2
      },
      {
        "hero_id": 85,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.5
      },
      {
        "hero_id": 5,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      },
      {
        "hero_id": 62,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.3
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 11,
        "wins": 2,
        "losses": 9,
        "win_rate": 18.2,
        "avg_kda": 2.1,
        "avg_gpm": 335,
        "avg_xpm": 476
      }
    }
  },
  {
    "account_id": 155494381,
    "name": "TIMS",
    "real_name": "Timothy Randrup",
    "team_id": 155504381,
    "team_name": "OG",
    "team_tag": "OG",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2586976.png",
    "country_code": "ph",
    "position": 4,
    "position_name": "4号位 · 游走辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/keeper_of_the_light.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 双冠传奇豪门",
    "total_games": 11,
    "wins": 2,
    "losses": 9,
    "win_rate": 18.2,
    "avg_kda": 2.6,
    "avg_kills": 2.6,
    "avg_deaths": 5.8,
    "avg_assists": 12.5,
    "avg_gpm": 331,
    "avg_xpm": 468,
    "signature_heroes": [
      {
        "hero_id": 123,
        "games": 5,
        "wins": 1,
        "win_rate": 20,
        "kda": 2.3
      },
      {
        "hero_id": 90,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 28
      },
      {
        "hero_id": 9,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.7
      },
      {
        "hero_id": 21,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.2
      },
      {
        "hero_id": 86,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 7
      },
      {
        "hero_id": 100,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      },
      {
        "hero_id": 119,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.3
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 11,
        "wins": 2,
        "losses": 9,
        "win_rate": 18.2,
        "avg_kda": 2.6,
        "avg_gpm": 331,
        "avg_xpm": 468
      }
    }
  },
  {
    "account_id": 132309493,
    "name": "Raven",
    "real_name": "Marc Polo Luis Fausto",
    "team_id": 132319493,
    "team_name": "OG",
    "team_tag": "OG",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2586976.png",
    "country_code": "ph",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/dark_seer.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 双冠传奇豪门",
    "total_games": 11,
    "wins": 2,
    "losses": 9,
    "win_rate": 18.2,
    "avg_kda": 2.5,
    "avg_kills": 3.8,
    "avg_deaths": 5.6,
    "avg_assists": 10.5,
    "avg_gpm": 501,
    "avg_xpm": 577,
    "signature_heroes": [
      {
        "hero_id": 33,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 6
      },
      {
        "hero_id": 85,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.6
      },
      {
        "hero_id": 55,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 5.4
      },
      {
        "hero_id": 2,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.6
      },
      {
        "hero_id": 38,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.3
      },
      {
        "hero_id": 47,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.2
      },
      {
        "hero_id": 60,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.5
      },
      {
        "hero_id": 96,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.8
      },
      {
        "hero_id": 155,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.8
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 11,
        "wins": 2,
        "losses": 9,
        "win_rate": 18.2,
        "avg_kda": 2.5,
        "avg_gpm": 501,
        "avg_xpm": 577
      }
    }
  },
  {
    "account_id": 170896543,
    "name": "YSR-04E",
    "real_name": "Xiong Jiagan",
    "team_id": 170906543,
    "team_name": "Team Resilience",
    "team_tag": "TR",
    "team_logo": "https://cdn.steamusercontent.com/ugc/14326265454983833183/734A1D8A0938380A48221CDAE1AACB0C5C0AB585/",
    "country_code": "cn",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/nevermore.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 东南亚出线",
    "total_games": 16,
    "wins": 8,
    "losses": 8,
    "win_rate": 50,
    "avg_kda": 3.5,
    "avg_kills": 9.3,
    "avg_deaths": 5.3,
    "avg_assists": 9.3,
    "avg_gpm": 721,
    "avg_xpm": 856,
    "signature_heroes": [
      {
        "hero_id": 11,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 4.6
      },
      {
        "hero_id": 6,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 2.1
      },
      {
        "hero_id": 19,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3.4
      },
      {
        "hero_id": 67,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 4.9
      },
      {
        "hero_id": 145,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3.1
      },
      {
        "hero_id": 36,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 22
      },
      {
        "hero_id": 138,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 12
      },
      {
        "hero_id": 20,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.9
      },
      {
        "hero_id": 25,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.6
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 16,
        "wins": 8,
        "losses": 8,
        "win_rate": 50,
        "avg_kda": 3.5,
        "avg_gpm": 721,
        "avg_xpm": 856
      }
    }
  },
  {
    "account_id": 315272623,
    "name": "Echozz",
    "real_name": "Guo Dong",
    "team_id": 315282623,
    "team_name": "Team Resilience",
    "team_tag": "TR",
    "team_logo": "https://cdn.steamusercontent.com/ugc/14326265454983833183/734A1D8A0938380A48221CDAE1AACB0C5C0AB585/",
    "country_code": "cn",
    "position": 2,
    "position_name": "2号位 · 中单Solo",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/earthshaker.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 东南亚出线",
    "total_games": 16,
    "wins": 8,
    "losses": 8,
    "win_rate": 50,
    "avg_kda": 5.1,
    "avg_kills": 7.3,
    "avg_deaths": 4.4,
    "avg_assists": 15,
    "avg_gpm": 581,
    "avg_xpm": 781,
    "signature_heroes": [
      {
        "hero_id": 74,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 7.6
      },
      {
        "hero_id": 107,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 4
      },
      {
        "hero_id": 7,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 10.7
      },
      {
        "hero_id": 106,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 12.1
      },
      {
        "hero_id": 13,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.1
      },
      {
        "hero_id": 16,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.4
      },
      {
        "hero_id": 120,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.3
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 16,
        "wins": 8,
        "losses": 8,
        "win_rate": 50,
        "avg_kda": 5.1,
        "avg_gpm": 581,
        "avg_xpm": 781
      }
    }
  },
  {
    "account_id": 145957968,
    "name": "niu",
    "real_name": "Li Kongbo",
    "team_id": 145967968,
    "team_name": "Team Resilience",
    "team_tag": "TR",
    "team_logo": "https://cdn.steamusercontent.com/ugc/14326265454983833183/734A1D8A0938380A48221CDAE1AACB0C5C0AB585/",
    "country_code": "cn",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/axe.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 东南亚出线",
    "total_games": 16,
    "wins": 8,
    "losses": 8,
    "win_rate": 50,
    "avg_kda": 3.5,
    "avg_kills": 6,
    "avg_deaths": 5.7,
    "avg_assists": 13.8,
    "avg_gpm": 543,
    "avg_xpm": 719,
    "signature_heroes": [
      {
        "hero_id": 96,
        "games": 4,
        "wins": 1,
        "win_rate": 25,
        "kda": 2.5
      },
      {
        "hero_id": 2,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 3.7
      },
      {
        "hero_id": 108,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3.1
      },
      {
        "hero_id": 120,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 4.1
      },
      {
        "hero_id": 98,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.5
      },
      {
        "hero_id": 69,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 27
      },
      {
        "hero_id": 128,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 6.5
      },
      {
        "hero_id": 155,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 7.4
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 16,
        "wins": 8,
        "losses": 8,
        "win_rate": 50,
        "avg_kda": 3.5,
        "avg_gpm": 543,
        "avg_xpm": 719
      }
    }
  },
  {
    "account_id": 150961567,
    "name": "planet",
    "real_name": "Lin Hao",
    "team_id": 150971567,
    "team_name": "Team Resilience",
    "team_tag": "TR",
    "team_logo": "https://cdn.steamusercontent.com/ugc/14326265454983833183/734A1D8A0938380A48221CDAE1AACB0C5C0AB585/",
    "country_code": "cn",
    "position": 4,
    "position_name": "4号位 · 游走辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/hoodwink.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 东南亚出线",
    "total_games": 16,
    "wins": 8,
    "losses": 8,
    "win_rate": 50,
    "avg_kda": 3.6,
    "avg_kills": 3.9,
    "avg_deaths": 6.1,
    "avg_assists": 18.1,
    "avg_gpm": 381,
    "avg_xpm": 569,
    "signature_heroes": [
      {
        "hero_id": 9,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 5.5
      },
      {
        "hero_id": 86,
        "games": 4,
        "wins": 1,
        "win_rate": 25,
        "kda": 2.3
      },
      {
        "hero_id": 123,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 9.6
      },
      {
        "hero_id": 90,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3.2
      },
      {
        "hero_id": 51,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 2.4
      },
      {
        "hero_id": 27,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.6
      },
      {
        "hero_id": 105,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.1
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 16,
        "wins": 8,
        "losses": 8,
        "win_rate": 50,
        "avg_kda": 3.6,
        "avg_gpm": 381,
        "avg_xpm": 569
      }
    }
  },
  {
    "account_id": 249835593,
    "name": "zzq",
    "real_name": "Zhang Ziqiang",
    "team_id": 249845593,
    "team_name": "Team Resilience",
    "team_tag": "TR",
    "team_logo": "https://cdn.steamusercontent.com/ugc/14326265454983833183/734A1D8A0938380A48221CDAE1AACB0C5C0AB585/",
    "country_code": "cn",
    "position": 5,
    "position_name": "5号位 · 辅助辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/mirana.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 东南亚出线",
    "total_games": 16,
    "wins": 8,
    "losses": 8,
    "win_rate": 50,
    "avg_kda": 2,
    "avg_kills": 3.3,
    "avg_deaths": 8.9,
    "avg_assists": 14.8,
    "avg_gpm": 335,
    "avg_xpm": 510,
    "signature_heroes": [
      {
        "hero_id": 112,
        "games": 6,
        "wins": 2,
        "win_rate": 33.3,
        "kda": 1.6
      },
      {
        "hero_id": 85,
        "games": 5,
        "wins": 3,
        "win_rate": 60,
        "kda": 2.1
      },
      {
        "hero_id": 9,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 5.7
      },
      {
        "hero_id": 110,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 1.5
      },
      {
        "hero_id": 58,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      },
      {
        "hero_id": 105,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.5
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 16,
        "wins": 8,
        "losses": 8,
        "win_rate": 50,
        "avg_kda": 2,
        "avg_gpm": 335,
        "avg_xpm": 510
      }
    }
  },
  {
    "account_id": 321580662,
    "name": "Yatoro",
    "real_name": "Illya Mulyarchuk",
    "team_id": 321590662,
    "team_name": "Team Spirit",
    "team_tag": "Spirit",
    "team_logo": "https://cdn.steamusercontent.com/ugc/1839179120711951766/CD7E0885CB527334205CC7885E9C101B7BC17702/",
    "country_code": "ua",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/terrorblade.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 双冠传奇卫冕战队",
    "total_games": 29,
    "wins": 19,
    "losses": 10,
    "win_rate": 65.5,
    "avg_kda": 6.6,
    "avg_kills": 10.4,
    "avg_deaths": 2.9,
    "avg_assists": 9.1,
    "avg_gpm": 859,
    "avg_xpm": 952,
    "signature_heroes": [
      {
        "hero_id": 109,
        "games": 5,
        "wins": 4,
        "win_rate": 80,
        "kda": 9.4
      },
      {
        "hero_id": 6,
        "games": 5,
        "wins": 2,
        "win_rate": 40,
        "kda": 3.1
      },
      {
        "hero_id": 11,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 12.1
      },
      {
        "hero_id": 53,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 5.7
      },
      {
        "hero_id": 80,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 20
      },
      {
        "hero_id": 54,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 8.8
      },
      {
        "hero_id": 12,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 7
      },
      {
        "hero_id": 19,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 17
      },
      {
        "hero_id": 145,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 40
      },
      {
        "hero_id": 18,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.4
      },
      {
        "hero_id": 46,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.3
      },
      {
        "hero_id": 48,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 29,
        "wins": 19,
        "losses": 10,
        "win_rate": 65.5,
        "avg_kda": 6.6,
        "avg_gpm": 859,
        "avg_xpm": 952
      }
    }
  },
  {
    "account_id": 106305042,
    "name": "Larl",
    "real_name": "Denis Sigitov",
    "team_id": 106315042,
    "team_name": "Team Spirit",
    "team_tag": "Spirit",
    "team_logo": "https://cdn.steamusercontent.com/ugc/1839179120711951766/CD7E0885CB527334205CC7885E9C101B7BC17702/",
    "country_code": "ru",
    "position": 2,
    "position_name": "2号位 · 中单Solo",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/pangolier.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 双冠传奇卫冕战队",
    "total_games": 29,
    "wins": 19,
    "losses": 10,
    "win_rate": 65.5,
    "avg_kda": 4.8,
    "avg_kills": 7.8,
    "avg_deaths": 4.4,
    "avg_assists": 13.3,
    "avg_gpm": 595,
    "avg_xpm": 798,
    "signature_heroes": [
      {
        "hero_id": 120,
        "games": 5,
        "wins": 5,
        "win_rate": 100,
        "kda": 7.9
      },
      {
        "hero_id": 106,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 3.9
      },
      {
        "hero_id": 107,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 8.8
      },
      {
        "hero_id": 25,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 8.3
      },
      {
        "hero_id": 28,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 3.6
      },
      {
        "hero_id": 17,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 12.5
      },
      {
        "hero_id": 49,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 1.8
      },
      {
        "hero_id": 74,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.7
      },
      {
        "hero_id": 53,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 3.6
      },
      {
        "hero_id": 60,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 19
      },
      {
        "hero_id": 91,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 4.3
      },
      {
        "hero_id": 93,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 6
      },
      {
        "hero_id": 13,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.5
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 29,
        "wins": 19,
        "losses": 10,
        "win_rate": 65.5,
        "avg_kda": 4.8,
        "avg_gpm": 595,
        "avg_xpm": 798
      }
    }
  },
  {
    "account_id": 302214028,
    "name": "Collapse",
    "real_name": "Magomed Khalilov",
    "team_id": 302224028,
    "team_name": "Team Spirit",
    "team_tag": "Spirit",
    "team_logo": "https://cdn.steamusercontent.com/ugc/1839179120711951766/CD7E0885CB527334205CC7885E9C101B7BC17702/",
    "country_code": "ru",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/abyssal_underlord.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 双冠传奇卫冕战队",
    "total_games": 29,
    "wins": 19,
    "losses": 10,
    "win_rate": 65.5,
    "avg_kda": 4.5,
    "avg_kills": 5.8,
    "avg_deaths": 4.2,
    "avg_assists": 12.9,
    "avg_gpm": 600,
    "avg_xpm": 807,
    "signature_heroes": [
      {
        "hero_id": 108,
        "games": 6,
        "wins": 5,
        "win_rate": 83.3,
        "kda": 6.5
      },
      {
        "hero_id": 96,
        "games": 5,
        "wins": 4,
        "win_rate": 80,
        "kda": 6.1
      },
      {
        "hero_id": 55,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 4.3
      },
      {
        "hero_id": 85,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 3.6
      },
      {
        "hero_id": 69,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 4.3
      },
      {
        "hero_id": 2,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3
      },
      {
        "hero_id": 60,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 4.5
      },
      {
        "hero_id": 28,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 13
      },
      {
        "hero_id": 43,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 8.3
      },
      {
        "hero_id": 129,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 5.7
      },
      {
        "hero_id": 29,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      },
      {
        "hero_id": 155,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.2
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 29,
        "wins": 19,
        "losses": 10,
        "win_rate": 65.5,
        "avg_kda": 4.5,
        "avg_gpm": 600,
        "avg_xpm": 807
      }
    }
  },
  {
    "account_id": 847565596,
    "name": "rue",
    "real_name": "Aleksandr Filin",
    "team_id": 847575596,
    "team_name": "Team Spirit",
    "team_tag": "Spirit",
    "team_logo": "https://cdn.steamusercontent.com/ugc/1839179120711951766/CD7E0885CB527334205CC7885E9C101B7BC17702/",
    "country_code": "ru",
    "position": 5,
    "position_name": "5号位 · 辅助辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/tusk.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 双冠传奇卫冕战队",
    "total_games": 29,
    "wins": 19,
    "losses": 10,
    "win_rate": 65.5,
    "avg_kda": 2.6,
    "avg_kills": 2.4,
    "avg_deaths": 7.4,
    "avg_assists": 16.6,
    "avg_gpm": 329,
    "avg_xpm": 498,
    "signature_heroes": [
      {
        "hero_id": 112,
        "games": 7,
        "wins": 4,
        "win_rate": 57.1,
        "kda": 2.2
      },
      {
        "hero_id": 51,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 1.9
      },
      {
        "hero_id": 100,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 2.3
      },
      {
        "hero_id": 85,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 2.7
      },
      {
        "hero_id": 123,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 3.8
      },
      {
        "hero_id": 3,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 3
      },
      {
        "hero_id": 64,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 3
      },
      {
        "hero_id": 131,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 4.4
      },
      {
        "hero_id": 87,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 7.5
      },
      {
        "hero_id": 2,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.4
      },
      {
        "hero_id": 30,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.2
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 29,
        "wins": 19,
        "losses": 10,
        "win_rate": 65.5,
        "avg_kda": 2.6,
        "avg_gpm": 329,
        "avg_xpm": 498
      }
    }
  },
  {
    "account_id": 1198547285,
    "name": "not me",
    "real_name": "Vladislav Vyrostkov",
    "team_id": 218241587,
    "team_name": "Team Spirit",
    "team_tag": "Spirit",
    "team_logo": "https://cdn.steamusercontent.com/ugc/1839179120711951766/CD7E0885CB527334205CC7885E9C101B7BC17702/",
    "country_code": "ru",
    "position": 4,
    "position_name": "4号位 · 游走辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/rubick.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 双冠传奇卫冕战队",
    "total_games": 29,
    "wins": 19,
    "losses": 10,
    "win_rate": 65.5,
    "avg_kda": 2.5,
    "avg_kills": 3.3,
    "avg_deaths": 7.8,
    "avg_assists": 15.8,
    "avg_gpm": 333,
    "avg_xpm": 489,
    "signature_heroes": [
      {
        "hero_id": 119,
        "games": 6,
        "wins": 5,
        "win_rate": 83.3,
        "kda": 2.8
      },
      {
        "hero_id": 21,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 4.9
      },
      {
        "hero_id": 51,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 2
      },
      {
        "hero_id": 86,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 2.6
      },
      {
        "hero_id": 9,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 2.3
      },
      {
        "hero_id": 123,
        "games": 3,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.2
      },
      {
        "hero_id": 131,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 1.3
      },
      {
        "hero_id": 3,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 1.7
      },
      {
        "hero_id": 79,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 2.3
      },
      {
        "hero_id": 26,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.3
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 29,
        "wins": 19,
        "losses": 10,
        "win_rate": 65.5,
        "avg_kda": 2.5,
        "avg_gpm": 333,
        "avg_xpm": 489
      }
    }
  },
  {
    "account_id": 320252024,
    "name": "shiro",
    "real_name": "Guo Xuanyuan",
    "team_id": 320262024,
    "team_name": "Vici Gaming",
    "team_tag": "VG",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/726228.png",
    "country_code": "cn",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/lina.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 中国区出线",
    "total_games": 14,
    "wins": 4,
    "losses": 10,
    "win_rate": 28.6,
    "avg_kda": 3.3,
    "avg_kills": 6.7,
    "avg_deaths": 4.1,
    "avg_assists": 6.6,
    "avg_gpm": 717,
    "avg_xpm": 803,
    "signature_heroes": [
      {
        "hero_id": 11,
        "games": 4,
        "wins": 1,
        "win_rate": 25,
        "kda": 5.3
      },
      {
        "hero_id": 25,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 4.8
      },
      {
        "hero_id": 19,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2.6
      },
      {
        "hero_id": 21,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.4
      },
      {
        "hero_id": 54,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 4.7
      },
      {
        "hero_id": 80,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.7
      },
      {
        "hero_id": 91,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2
      },
      {
        "hero_id": 114,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.3
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 14,
        "wins": 4,
        "losses": 10,
        "win_rate": 28.6,
        "avg_kda": 3.3,
        "avg_gpm": 717,
        "avg_xpm": 803
      }
    }
  },
  {
    "account_id": 137129583,
    "name": "Xm",
    "real_name": "Guo Hongcheng",
    "team_id": 137139583,
    "team_name": "Vici Gaming",
    "team_tag": "VG",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/726228.png",
    "country_code": "cn",
    "position": 2,
    "position_name": "2号位 · 中单Solo",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/pangolier.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 中国区出线",
    "total_games": 14,
    "wins": 4,
    "losses": 10,
    "win_rate": 28.6,
    "avg_kda": 2.9,
    "avg_kills": 4.4,
    "avg_deaths": 4.7,
    "avg_assists": 9.4,
    "avg_gpm": 595,
    "avg_xpm": 775,
    "signature_heroes": [
      {
        "hero_id": 120,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 6.6
      },
      {
        "hero_id": 13,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.1
      },
      {
        "hero_id": 17,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.1
      },
      {
        "hero_id": 114,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 4.5
      },
      {
        "hero_id": 11,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.1
      },
      {
        "hero_id": 16,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 7.7
      },
      {
        "hero_id": 25,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.3
      },
      {
        "hero_id": 106,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.7
      },
      {
        "hero_id": 107,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.5
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 14,
        "wins": 4,
        "losses": 10,
        "win_rate": 28.6,
        "avg_kda": 2.9,
        "avg_gpm": 595,
        "avg_xpm": 775
      }
    }
  },
  {
    "account_id": 118134220,
    "name": "Bach",
    "real_name": "Zhang Ruida",
    "team_id": 118144220,
    "team_name": "Vici Gaming",
    "team_tag": "VG",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/726228.png",
    "country_code": "cn",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/dark_seer.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 中国区出线",
    "total_games": 14,
    "wins": 4,
    "losses": 10,
    "win_rate": 28.6,
    "avg_kda": 2.4,
    "avg_kills": 2.8,
    "avg_deaths": 4.9,
    "avg_assists": 9.3,
    "avg_gpm": 542,
    "avg_xpm": 604,
    "signature_heroes": [
      {
        "hero_id": 38,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2.6
      },
      {
        "hero_id": 55,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 7.2
      },
      {
        "hero_id": 69,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 1.7
      },
      {
        "hero_id": 28,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.8
      },
      {
        "hero_id": 97,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 6.3
      },
      {
        "hero_id": 29,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.8
      },
      {
        "hero_id": 33,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.9
      },
      {
        "hero_id": 47,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.2
      },
      {
        "hero_id": 78,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      },
      {
        "hero_id": 120,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.5
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 14,
        "wins": 4,
        "losses": 10,
        "win_rate": 28.6,
        "avg_kda": 2.4,
        "avg_gpm": 542,
        "avg_xpm": 604
      }
    }
  },
  {
    "account_id": 157475523,
    "name": "XinQ",
    "real_name": "Zhao Zixing",
    "team_id": 157485523,
    "team_name": "Vici Gaming",
    "team_tag": "VG",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/726228.png",
    "country_code": "cn",
    "position": 4,
    "position_name": "4号位 · 游走辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/rubick.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 中国区出线",
    "total_games": 14,
    "wins": 4,
    "losses": 10,
    "win_rate": 28.6,
    "avg_kda": 2.1,
    "avg_kills": 2.4,
    "avg_deaths": 6.1,
    "avg_assists": 10.6,
    "avg_gpm": 327,
    "avg_xpm": 473,
    "signature_heroes": [
      {
        "hero_id": 119,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 1.6
      },
      {
        "hero_id": 86,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3.8
      },
      {
        "hero_id": 91,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.4
      },
      {
        "hero_id": 21,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 2.4
      },
      {
        "hero_id": 90,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 3.7
      },
      {
        "hero_id": 9,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 5
      },
      {
        "hero_id": 79,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.4
      },
      {
        "hero_id": 103,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.4
      },
      {
        "hero_id": 121,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      },
      {
        "hero_id": 123,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.8
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 14,
        "wins": 4,
        "losses": 10,
        "win_rate": 28.6,
        "avg_kda": 2.1,
        "avg_gpm": 327,
        "avg_xpm": 473
      }
    }
  },
  {
    "account_id": 111114687,
    "name": "y`",
    "real_name": "Zhang Yiping",
    "team_id": 111124687,
    "team_name": "Vici Gaming",
    "team_tag": "VG",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/726228.png",
    "country_code": "cn",
    "position": 5,
    "position_name": "5号位 · 辅助辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/tusk.png",
    "is_ti2026": true,
    "ti_seed": "预选赛 · 中国区出线",
    "total_games": 14,
    "wins": 4,
    "losses": 10,
    "win_rate": 28.6,
    "avg_kda": 1.6,
    "avg_kills": 2.3,
    "avg_deaths": 8.4,
    "avg_assists": 11.1,
    "avg_gpm": 316,
    "avg_xpm": 473,
    "signature_heroes": [
      {
        "hero_id": 100,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 2
      },
      {
        "hero_id": 9,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2.9
      },
      {
        "hero_id": 64,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2.4
      },
      {
        "hero_id": 3,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.7
      },
      {
        "hero_id": 85,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.9
      },
      {
        "hero_id": 103,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.5
      },
      {
        "hero_id": 155,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 14,
        "wins": 4,
        "losses": 10,
        "win_rate": 28.6,
        "avg_kda": 1.6,
        "avg_gpm": 316,
        "avg_xpm": 473
      }
    }
  },
  {
    "account_id": 1044002267,
    "name": "Satanic",
    "real_name": "Alan Gallyamov",
    "team_id": 1044012267,
    "team_name": "Team Vision",
    "team_tag": "Vision",
    "team_logo": "https://cdn.steamusercontent.com/ugc/10380389074903512947/5D074799695A862D17D4205285315FE20399B28D/",
    "country_code": "ru",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/lone_druid.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 东欧区预选赛冠军",
    "total_games": 24,
    "wins": 16,
    "losses": 8,
    "win_rate": 66.7,
    "avg_kda": 8.9,
    "avg_kills": 10.8,
    "avg_deaths": 2.3,
    "avg_assists": 10,
    "avg_gpm": 862,
    "avg_xpm": 942,
    "signature_heroes": [
      {
        "hero_id": 53,
        "games": 6,
        "wins": 4,
        "win_rate": 66.7,
        "kda": 9.6
      },
      {
        "hero_id": 80,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 22.3
      },
      {
        "hero_id": 11,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 6.2
      },
      {
        "hero_id": 54,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 9.5
      },
      {
        "hero_id": 19,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 24
      },
      {
        "hero_id": 8,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 4.8
      },
      {
        "hero_id": 46,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 19
      },
      {
        "hero_id": 6,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.5
      },
      {
        "hero_id": 106,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.6
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 24,
        "wins": 16,
        "losses": 8,
        "win_rate": 66.7,
        "avg_kda": 8.9,
        "avg_gpm": 862,
        "avg_xpm": 942
      }
    }
  },
  {
    "account_id": 106573901,
    "name": "No[o]ne-",
    "real_name": "Volodymyr Minenko",
    "team_id": 106583901,
    "team_name": "Team Vision",
    "team_tag": "Vision",
    "team_logo": "https://cdn.steamusercontent.com/ugc/10380389074903512947/5D074799695A862D17D4205285315FE20399B28D/",
    "country_code": "ua",
    "position": 2,
    "position_name": "2号位 · 中单Solo",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/earth_spirit.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 东欧区预选赛冠军",
    "total_games": 24,
    "wins": 16,
    "losses": 8,
    "win_rate": 66.7,
    "avg_kda": 5.6,
    "avg_kills": 7.4,
    "avg_deaths": 3.9,
    "avg_assists": 14.4,
    "avg_gpm": 626,
    "avg_xpm": 848,
    "signature_heroes": [
      {
        "hero_id": 107,
        "games": 6,
        "wins": 6,
        "win_rate": 100,
        "kda": 6.2
      },
      {
        "hero_id": 106,
        "games": 4,
        "wins": 4,
        "win_rate": 100,
        "kda": 9.1
      },
      {
        "hero_id": 13,
        "games": 3,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.3
      },
      {
        "hero_id": 128,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 5.1
      },
      {
        "hero_id": 120,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 7.2
      },
      {
        "hero_id": 16,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 6.7
      },
      {
        "hero_id": 25,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 5.8
      },
      {
        "hero_id": 93,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 6.7
      },
      {
        "hero_id": 28,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.7
      },
      {
        "hero_id": 47,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 4
      },
      {
        "hero_id": 74,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 4.6
      },
      {
        "hero_id": 91,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.8
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 24,
        "wins": 16,
        "losses": 8,
        "win_rate": 66.7,
        "avg_kda": 5.6,
        "avg_gpm": 626,
        "avg_xpm": 848
      }
    }
  },
  {
    "account_id": 195108598,
    "name": "Noticed",
    "real_name": "Evgeniy Ignatenko",
    "team_id": 195118598,
    "team_name": "Team Vision",
    "team_tag": "Vision",
    "team_logo": "https://cdn.steamusercontent.com/ugc/10380389074903512947/5D074799695A862D17D4205285315FE20399B28D/",
    "country_code": "ru",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/doom_bringer.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 东欧区预选赛冠军",
    "total_games": 24,
    "wins": 16,
    "losses": 8,
    "win_rate": 66.7,
    "avg_kda": 6.1,
    "avg_kills": 5.2,
    "avg_deaths": 3.5,
    "avg_assists": 16.3,
    "avg_gpm": 642,
    "avg_xpm": 823,
    "signature_heroes": [
      {
        "hero_id": 28,
        "games": 6,
        "wins": 3,
        "win_rate": 50,
        "kda": 5.9
      },
      {
        "hero_id": 69,
        "games": 5,
        "wins": 5,
        "win_rate": 100,
        "kda": 13.3
      },
      {
        "hero_id": 96,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 8.9
      },
      {
        "hero_id": 55,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 3.3
      },
      {
        "hero_id": 98,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 5.9
      },
      {
        "hero_id": 2,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.5
      },
      {
        "hero_id": 108,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 6.5
      },
      {
        "hero_id": 77,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 8.7
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 24,
        "wins": 16,
        "losses": 8,
        "win_rate": 66.7,
        "avg_kda": 6.1,
        "avg_gpm": 642,
        "avg_xpm": 823
      }
    }
  },
  {
    "account_id": 164199202,
    "name": "9Class",
    "real_name": "Edgar Naltakian",
    "team_id": 164209202,
    "team_name": "Team Vision",
    "team_tag": "Vision",
    "team_logo": "https://cdn.steamusercontent.com/ugc/10380389074903512947/5D074799695A862D17D4205285315FE20399B28D/",
    "country_code": "ru",
    "position": 4,
    "position_name": "4号位 · 游走辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/dark_willow.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 东欧区预选赛冠军",
    "total_games": 24,
    "wins": 16,
    "losses": 8,
    "win_rate": 66.7,
    "avg_kda": 2.7,
    "avg_kills": 4,
    "avg_deaths": 7.7,
    "avg_assists": 16.6,
    "avg_gpm": 354,
    "avg_xpm": 541,
    "signature_heroes": [
      {
        "hero_id": 119,
        "games": 9,
        "wins": 7,
        "win_rate": 77.8,
        "kda": 2.8
      },
      {
        "hero_id": 62,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 1.8
      },
      {
        "hero_id": 86,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 2.8
      },
      {
        "hero_id": 90,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 12.5
      },
      {
        "hero_id": 14,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3
      },
      {
        "hero_id": 21,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 3.8
      },
      {
        "hero_id": 123,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.9
      },
      {
        "hero_id": 136,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.6
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 24,
        "wins": 16,
        "losses": 8,
        "win_rate": 66.7,
        "avg_kda": 2.7,
        "avg_gpm": 354,
        "avg_xpm": 541
      }
    }
  },
  {
    "account_id": 73401082,
    "name": "Dukalis",
    "real_name": "Andrey Kuropatkin",
    "team_id": 73411082,
    "team_name": "Team Vision",
    "team_tag": "Vision",
    "team_logo": "https://cdn.steamusercontent.com/ugc/10380389074903512947/5D074799695A862D17D4205285315FE20399B28D/",
    "country_code": "ru",
    "position": 5,
    "position_name": "5号位 · 辅助辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/enchantress.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 东欧区预选赛冠军",
    "total_games": 24,
    "wins": 16,
    "losses": 8,
    "win_rate": 66.7,
    "avg_kda": 3,
    "avg_kills": 3.4,
    "avg_deaths": 6.5,
    "avg_assists": 15.8,
    "avg_gpm": 358,
    "avg_xpm": 538,
    "signature_heroes": [
      {
        "hero_id": 58,
        "games": 5,
        "wins": 4,
        "win_rate": 80,
        "kda": 2.4
      },
      {
        "hero_id": 9,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 3.6
      },
      {
        "hero_id": 105,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 2.3
      },
      {
        "hero_id": 112,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 5.6
      },
      {
        "hero_id": 85,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 2.4
      },
      {
        "hero_id": 84,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 1.5
      },
      {
        "hero_id": 123,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 4.6
      },
      {
        "hero_id": 83,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 3.4
      },
      {
        "hero_id": 103,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 3.6
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 24,
        "wins": 16,
        "losses": 8,
        "win_rate": 66.7,
        "avg_kda": 3,
        "avg_gpm": 358,
        "avg_xpm": 538
      }
    }
  },
  {
    "account_id": 898754153,
    "name": "Ame",
    "real_name": "Wang Chunyu",
    "team_id": 898764153,
    "team_name": "Xtreme Gaming",
    "team_tag": "XG",
    "team_logo": "https://cdn.steamusercontent.com/ugc/2402194226059610590/E3CF4B6C4B2CFB974A9B415141E4A37317AD4D80/",
    "country_code": "cn",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/tiny.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 中国赛区积分第一",
    "total_games": 11,
    "wins": 3,
    "losses": 8,
    "win_rate": 27.3,
    "avg_kda": 2.6,
    "avg_kills": 4.6,
    "avg_deaths": 4,
    "avg_assists": 5.6,
    "avg_gpm": 663,
    "avg_xpm": 789,
    "signature_heroes": [
      {
        "hero_id": 6,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2
      },
      {
        "hero_id": 19,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3.6
      },
      {
        "hero_id": 12,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.2
      },
      {
        "hero_id": 25,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 8.3
      },
      {
        "hero_id": 53,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.3
      },
      {
        "hero_id": 54,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3
      },
      {
        "hero_id": 67,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2
      },
      {
        "hero_id": 91,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.9
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 11,
        "wins": 3,
        "losses": 8,
        "win_rate": 27.3,
        "avg_kda": 2.6,
        "avg_gpm": 663,
        "avg_xpm": 789
      }
    }
  },
  {
    "account_id": 173978074,
    "name": "NothingToSay",
    "real_name": "Cheng Jin Xiang",
    "team_id": 173988074,
    "team_name": "Xtreme Gaming",
    "team_tag": "XG",
    "team_logo": "https://cdn.steamusercontent.com/ugc/2402194226059610590/E3CF4B6C4B2CFB974A9B415141E4A37317AD4D80/",
    "country_code": "my",
    "position": 2,
    "position_name": "2号位 · 中单Solo",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/ember_spirit.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 中国赛区积分第一",
    "total_games": 11,
    "wins": 3,
    "losses": 8,
    "win_rate": 27.3,
    "avg_kda": 3.2,
    "avg_kills": 5.5,
    "avg_deaths": 4.2,
    "avg_assists": 7.6,
    "avg_gpm": 536,
    "avg_xpm": 711,
    "signature_heroes": [
      {
        "hero_id": 13,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 2.7
      },
      {
        "hero_id": 106,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 9.2
      },
      {
        "hero_id": 120,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 5.2
      },
      {
        "hero_id": 25,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2
      },
      {
        "hero_id": 34,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.6
      },
      {
        "hero_id": 59,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.8
      },
      {
        "hero_id": 97,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.3
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 11,
        "wins": 3,
        "losses": 8,
        "win_rate": 27.3,
        "avg_kda": 3.2,
        "avg_gpm": 536,
        "avg_xpm": 711
      }
    }
  },
  {
    "account_id": 129958758,
    "name": "Xxs",
    "real_name": "Lin Jing",
    "team_id": 129968758,
    "team_name": "Xtreme Gaming",
    "team_tag": "XG",
    "team_logo": "https://cdn.steamusercontent.com/ugc/2402194226059610590/E3CF4B6C4B2CFB974A9B415141E4A37317AD4D80/",
    "country_code": "cn",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/abyssal_underlord.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 中国赛区积分第一",
    "total_games": 11,
    "wins": 3,
    "losses": 8,
    "win_rate": 27.3,
    "avg_kda": 3.1,
    "avg_kills": 4.5,
    "avg_deaths": 3.9,
    "avg_assists": 7.7,
    "avg_gpm": 586,
    "avg_xpm": 749,
    "signature_heroes": [
      {
        "hero_id": 98,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 3.1
      },
      {
        "hero_id": 108,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 10
      },
      {
        "hero_id": 135,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.3
      },
      {
        "hero_id": 28,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2
      },
      {
        "hero_id": 55,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.5
      },
      {
        "hero_id": 96,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.8
      },
      {
        "hero_id": 155,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.5
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 11,
        "wins": 3,
        "losses": 8,
        "win_rate": 27.3,
        "avg_kda": 3.1,
        "avg_gpm": 586,
        "avg_xpm": 749
      }
    }
  },
  {
    "account_id": 101695162,
    "name": "fy",
    "real_name": "Xu Linsen",
    "team_id": 101705162,
    "team_name": "Xtreme Gaming",
    "team_tag": "XG",
    "team_logo": "https://cdn.steamusercontent.com/ugc/2402194226059610590/E3CF4B6C4B2CFB974A9B415141E4A37317AD4D80/",
    "country_code": "cn",
    "position": 4,
    "position_name": "4号位 · 游走辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/mirana.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 中国赛区积分第一",
    "total_games": 11,
    "wins": 3,
    "losses": 8,
    "win_rate": 27.3,
    "avg_kda": 1.7,
    "avg_kills": 2,
    "avg_deaths": 7.8,
    "avg_assists": 11.5,
    "avg_gpm": 298,
    "avg_xpm": 410,
    "signature_heroes": [
      {
        "hero_id": 71,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 2.1
      },
      {
        "hero_id": 9,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2.9
      },
      {
        "hero_id": 86,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 1.6
      },
      {
        "hero_id": 119,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.3
      },
      {
        "hero_id": 7,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.3
      },
      {
        "hero_id": 100,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 11,
        "wins": 3,
        "losses": 8,
        "win_rate": 27.3,
        "avg_kda": 1.7,
        "avg_gpm": 298,
        "avg_xpm": 410
      }
    }
  },
  {
    "account_id": 94296097,
    "name": "xNova",
    "real_name": "Yap Jian Wei",
    "team_id": 94306097,
    "team_name": "Xtreme Gaming",
    "team_tag": "XG",
    "team_logo": "https://cdn.steamusercontent.com/ugc/2402194226059610590/E3CF4B6C4B2CFB974A9B415141E4A37317AD4D80/",
    "country_code": "my",
    "position": 5,
    "position_name": "5号位 · 辅助辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/elder_titan.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 中国赛区积分第一",
    "total_games": 11,
    "wins": 3,
    "losses": 8,
    "win_rate": 27.3,
    "avg_kda": 1.5,
    "avg_kills": 1.5,
    "avg_deaths": 6.7,
    "avg_assists": 8.8,
    "avg_gpm": 285,
    "avg_xpm": 371,
    "signature_heroes": [
      {
        "hero_id": 9,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 2.2
      },
      {
        "hero_id": 112,
        "games": 3,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      },
      {
        "hero_id": 103,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 1.5
      },
      {
        "hero_id": 83,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 2.9
      },
      {
        "hero_id": 123,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.7
      },
      {
        "hero_id": 131,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 11,
        "wins": 3,
        "losses": 8,
        "win_rate": 27.3,
        "avg_kda": 1.5,
        "avg_gpm": 285,
        "avg_xpm": 371
      }
    }
  },
  {
    "account_id": 171262902,
    "name": "watson",
    "real_name": "Alimzhan Islambekov",
    "team_id": 171272902,
    "team_name": "Team Yandex",
    "team_tag": "Yandex",
    "team_logo": "https://cdn.steamusercontent.com/ugc/12970505637628494427/B04C3358F4E815ADFC2F8B1B8BE3AB0CE75C8881/",
    "country_code": "kz",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/lina.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 独联体超级豪门",
    "total_games": 27,
    "wins": 14,
    "losses": 13,
    "win_rate": 51.9,
    "avg_kda": 5.6,
    "avg_kills": 8,
    "avg_deaths": 2.9,
    "avg_assists": 8.1,
    "avg_gpm": 776,
    "avg_xpm": 874,
    "signature_heroes": [
      {
        "hero_id": 145,
        "games": 5,
        "wins": 3,
        "win_rate": 60,
        "kda": 4.2
      },
      {
        "hero_id": 11,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 7.3
      },
      {
        "hero_id": 25,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 8
      },
      {
        "hero_id": 109,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 4
      },
      {
        "hero_id": 53,
        "games": 3,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.6
      },
      {
        "hero_id": 91,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 18.3
      },
      {
        "hero_id": 80,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 4
      },
      {
        "hero_id": 21,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 7
      },
      {
        "hero_id": 36,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 11.5
      },
      {
        "hero_id": 48,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 21
      },
      {
        "hero_id": 6,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 4.3
      },
      {
        "hero_id": 19,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 6.3
      },
      {
        "hero_id": 89,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.7
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 27,
        "wins": 14,
        "losses": 13,
        "win_rate": 51.9,
        "avg_kda": 5.6,
        "avg_gpm": 776,
        "avg_xpm": 874
      }
    }
  },
  {
    "account_id": 312436974,
    "name": "CHIRA_JUNIOR",
    "real_name": "Gleb Zinoviev",
    "team_id": 312446974,
    "team_name": "Team Yandex",
    "team_tag": "Yandex",
    "team_logo": "https://cdn.steamusercontent.com/ugc/12970505637628494427/B04C3358F4E815ADFC2F8B1B8BE3AB0CE75C8881/",
    "country_code": "ru",
    "position": 2,
    "position_name": "2号位 · 中单Solo",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/snapfire.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 独联体超级豪门",
    "total_games": 27,
    "wins": 14,
    "losses": 13,
    "win_rate": 51.9,
    "avg_kda": 3.8,
    "avg_kills": 7.1,
    "avg_deaths": 4.8,
    "avg_assists": 11,
    "avg_gpm": 576,
    "avg_xpm": 728,
    "signature_heroes": [
      {
        "hero_id": 74,
        "games": 5,
        "wins": 3,
        "win_rate": 60,
        "kda": 3.4
      },
      {
        "hero_id": 128,
        "games": 5,
        "wins": 3,
        "win_rate": 60,
        "kda": 4.6
      },
      {
        "hero_id": 107,
        "games": 5,
        "wins": 2,
        "win_rate": 40,
        "kda": 4.2
      },
      {
        "hero_id": 93,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 19.5
      },
      {
        "hero_id": 106,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.2
      },
      {
        "hero_id": 13,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 6
      },
      {
        "hero_id": 49,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 7
      },
      {
        "hero_id": 91,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 2.6
      },
      {
        "hero_id": 114,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 6.5
      },
      {
        "hero_id": 25,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.1
      },
      {
        "hero_id": 36,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      },
      {
        "hero_id": 96,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.2
      },
      {
        "hero_id": 137,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.3
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 27,
        "wins": 14,
        "losses": 13,
        "win_rate": 51.9,
        "avg_kda": 3.8,
        "avg_gpm": 576,
        "avg_xpm": 728
      }
    }
  },
  {
    "account_id": 56351509,
    "name": "DM",
    "real_name": "Dmitry Dorokhin",
    "team_id": 56361509,
    "team_name": "Team Yandex",
    "team_tag": "Yandex",
    "team_logo": "https://cdn.steamusercontent.com/ugc/12970505637628494427/B04C3358F4E815ADFC2F8B1B8BE3AB0CE75C8881/",
    "country_code": "ru",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/tidehunter.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 独联体超级豪门",
    "total_games": 27,
    "wins": 14,
    "losses": 13,
    "win_rate": 51.9,
    "avg_kda": 4.1,
    "avg_kills": 4.4,
    "avg_deaths": 4,
    "avg_assists": 11.9,
    "avg_gpm": 601,
    "avg_xpm": 724,
    "signature_heroes": [
      {
        "hero_id": 69,
        "games": 7,
        "wins": 4,
        "win_rate": 57.1,
        "kda": 3.6
      },
      {
        "hero_id": 96,
        "games": 4,
        "wins": 1,
        "win_rate": 25,
        "kda": 3
      },
      {
        "hero_id": 29,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 7.9
      },
      {
        "hero_id": 55,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 5.8
      },
      {
        "hero_id": 108,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 4.8
      },
      {
        "hero_id": 2,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 4.1
      },
      {
        "hero_id": 36,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3.5
      },
      {
        "hero_id": 98,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2.5
      },
      {
        "hero_id": 155,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 3
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 27,
        "wins": 14,
        "losses": 13,
        "win_rate": 51.9,
        "avg_kda": 4.1,
        "avg_gpm": 601,
        "avg_xpm": 724
      }
    }
  },
  {
    "account_id": 103735745,
    "name": "Saksa",
    "real_name": "Martin Sazdov",
    "team_id": 103745745,
    "team_name": "Team Yandex",
    "team_tag": "Yandex",
    "team_logo": "https://cdn.steamusercontent.com/ugc/12970505637628494427/B04C3358F4E815ADFC2F8B1B8BE3AB0CE75C8881/",
    "country_code": "mk",
    "position": 4,
    "position_name": "4号位 · 游走辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/bounty_hunter.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 独联体超级豪门",
    "total_games": 27,
    "wins": 14,
    "losses": 13,
    "win_rate": 51.9,
    "avg_kda": 2.7,
    "avg_kills": 3.4,
    "avg_deaths": 6.8,
    "avg_assists": 14.6,
    "avg_gpm": 360,
    "avg_xpm": 528,
    "signature_heroes": [
      {
        "hero_id": 62,
        "games": 5,
        "wins": 5,
        "win_rate": 100,
        "kda": 3.5
      },
      {
        "hero_id": 9,
        "games": 5,
        "wins": 2,
        "win_rate": 40,
        "kda": 2.8
      },
      {
        "hero_id": 123,
        "games": 5,
        "wins": 1,
        "win_rate": 20,
        "kda": 1.9
      },
      {
        "hero_id": 53,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 2.8
      },
      {
        "hero_id": 86,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 4.3
      },
      {
        "hero_id": 90,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2.7
      },
      {
        "hero_id": 79,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.9
      },
      {
        "hero_id": 58,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 2.3
      },
      {
        "hero_id": 26,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.5
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 27,
        "wins": 14,
        "losses": 13,
        "win_rate": 51.9,
        "avg_kda": 2.7,
        "avg_gpm": 360,
        "avg_xpm": 528
      }
    }
  },
  {
    "account_id": 93817671,
    "name": "Malady",
    "real_name": "Arman Orazbayev",
    "team_id": 93827671,
    "team_name": "Team Yandex",
    "team_tag": "Yandex",
    "team_logo": "https://cdn.steamusercontent.com/ugc/12970505637628494427/B04C3358F4E815ADFC2F8B1B8BE3AB0CE75C8881/",
    "country_code": "kz",
    "position": 5,
    "position_name": "5号位 · 辅助辅助",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/hoodwink.png",
    "is_ti2026": true,
    "ti_seed": "直邀 · 独联体超级豪门",
    "total_games": 27,
    "wins": 14,
    "losses": 13,
    "win_rate": 51.9,
    "avg_kda": 1.9,
    "avg_kills": 2.6,
    "avg_deaths": 8.4,
    "avg_assists": 13.2,
    "avg_gpm": 317,
    "avg_xpm": 512,
    "signature_heroes": [
      {
        "hero_id": 85,
        "games": 7,
        "wins": 3,
        "win_rate": 42.9,
        "kda": 1.3
      },
      {
        "hero_id": 112,
        "games": 6,
        "wins": 5,
        "win_rate": 83.3,
        "kda": 2.3
      },
      {
        "hero_id": 123,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 3.6
      },
      {
        "hero_id": 30,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2.6
      },
      {
        "hero_id": 51,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2.1
      },
      {
        "hero_id": 64,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 1.2
      },
      {
        "hero_id": 9,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 3
      },
      {
        "hero_id": 83,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 3.8
      },
      {
        "hero_id": 3,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.6
      },
      {
        "hero_id": 100,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.4
      },
      {
        "hero_id": 103,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.1
      }
    ],
    "tournament_stats": {
      "ti2026": {
        "tournament_id": "ti2026",
        "games": 27,
        "wins": 14,
        "losses": 13,
        "win_rate": 51.9,
        "avg_kda": 1.9,
        "avg_gpm": 317,
        "avg_xpm": 512
      }
    }
  }
];
