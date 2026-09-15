/**
 * @file pro-ewc2026-data.ts
 * @description Esports World Cup 2026 (EWC 2026) 职业选手名册与 24 支参赛战队
 */

import { STierTournament, ProPlayer } from '../types';
export { EWC2026_SERIES } from './ewc2026-series';
export { EWC2026_MATCHES } from './ewc2026-matches';

export const EWC2026_TOURNAMENT: STierTournament = {
  id: 'ewc2026',
  name: 'Esports World Cup 2026 (EWC 2026)',
  short_name: 'EWC 2026',
  tier: 'S-Tier',
  dates: '07 Jul 2026 — 20 Jul 2026',
  location: '沙特阿拉伯 · 利雅得 (Riyadh)',
  prize_pool: '$5,000,000',
  description: 'Esports World Cup 2026 (电竞世界杯 / 利雅得大师赛)，于 2026 年 7 月 7 日至 7 月 20 日在沙特利雅得举办。汇聚全球 24 支顶级职业战队与 120 名正选职业选手，历经 76 组系列赛共 157 局激战，PVISION 最终在总决赛 3:1 击败 BoomBoys 勇夺世界冠军！',
  color: '#f59e0b',
  league_id: 19785,
};

export const EWC2026_PLAYERS: ProPlayer[] = [
  {
    "account_id": 96183976,
    "name": "Naive-",
    "real_name": "Айбек Токаев",
    "team_id": 55,
    "team_name": "_PowerRangers",
    "team_tag": "PR",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/55.png",
    "country_code": "kz",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/tiny.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 1,
    "losses": 9,
    "win_rate": 10,
    "avg_kda": 2,
    "avg_kills": 6.7,
    "avg_deaths": 5.4,
    "avg_assists": 4.1,
    "avg_gpm": 608,
    "avg_xpm": 708,
    "signature_heroes": [
      {
        "hero_id": 19,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.8
      },
      {
        "hero_id": 6,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.1
      },
      {
        "hero_id": 11,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 5.3
      },
      {
        "hero_id": 17,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 5.5
      },
      {
        "hero_id": 21,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.9
      }
    ]
  },
  {
    "account_id": 294135421,
    "name": "Nicky`Cool",
    "real_name": "Nikita Ostakhov",
    "team_id": 55,
    "team_name": "_PowerRangers",
    "team_tag": "PR",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/55.png",
    "country_code": "kz",
    "position": 2,
    "position_name": "2号位 · 中单Mid",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/puck.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 1,
    "losses": 9,
    "win_rate": 10,
    "avg_kda": 2.6,
    "avg_kills": 5.4,
    "avg_deaths": 5.6,
    "avg_assists": 9.3,
    "avg_gpm": 604,
    "avg_xpm": 753,
    "signature_heroes": [
      {
        "hero_id": 13,
        "games": 3,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.2
      },
      {
        "hero_id": 98,
        "games": 3,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.3
      },
      {
        "hero_id": 22,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 21
      },
      {
        "hero_id": 47,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.8
      },
      {
        "hero_id": 90,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 6
      }
    ]
  },
  {
    "account_id": 363739653,
    "name": "alberkaaa",
    "real_name": "Albert Chernoivanov",
    "team_id": 55,
    "team_name": "_PowerRangers",
    "team_tag": "PR",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/55.png",
    "country_code": "ru",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/centaur.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 1,
    "losses": 9,
    "win_rate": 10,
    "avg_kda": 2.2,
    "avg_kills": 4.6,
    "avg_deaths": 6.9,
    "avg_assists": 10.8,
    "avg_gpm": 518,
    "avg_xpm": 597,
    "signature_heroes": [
      {
        "hero_id": 96,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2
      },
      {
        "hero_id": 107,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.5
      },
      {
        "hero_id": 2,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.8
      },
      {
        "hero_id": 38,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 4.5
      },
      {
        "hero_id": 55,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 4.3
      }
    ]
  },
  {
    "account_id": 295697470,
    "name": "Immersion",
    "real_name": "Александр Хмелевской",
    "team_id": 55,
    "team_name": "_PowerRangers",
    "team_tag": "PR",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/55.png",
    "country_code": "ru",
    "position": 4,
    "position_name": "4号位 · 游走Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/windrunner.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 1,
    "losses": 9,
    "win_rate": 10,
    "avg_kda": 1.6,
    "avg_kills": 2.9,
    "avg_deaths": 9.9,
    "avg_assists": 13.4,
    "avg_gpm": 312,
    "avg_xpm": 422,
    "signature_heroes": [
      {
        "hero_id": 21,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2
      },
      {
        "hero_id": 51,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.4
      },
      {
        "hero_id": 79,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3
      },
      {
        "hero_id": 91,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2
      },
      {
        "hero_id": 107,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 3.7
      }
    ]
  },
  {
    "account_id": 185059559,
    "name": "Hduo",
    "real_name": "Ilya Deriglazov",
    "team_id": 55,
    "team_name": "_PowerRangers",
    "team_tag": "PR",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/55.png",
    "country_code": "ru",
    "position": 5,
    "position_name": "5号位 · 辅核Hard Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/disruptor.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 1,
    "losses": 9,
    "win_rate": 10,
    "avg_kda": 1.4,
    "avg_kills": 2.1,
    "avg_deaths": 10.4,
    "avg_assists": 12.8,
    "avg_gpm": 283,
    "avg_xpm": 395,
    "signature_heroes": [
      {
        "hero_id": 87,
        "games": 5,
        "wins": 1,
        "win_rate": 20,
        "kda": 2
      },
      {
        "hero_id": 3,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      },
      {
        "hero_id": 51,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.2
      },
      {
        "hero_id": 85,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      },
      {
        "hero_id": 112,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.3
      }
    ]
  },
  {
    "account_id": 152962063,
    "name": "miCKe",
    "real_name": "Michael Vu",
    "team_id": 2163,
    "team_name": "Team Liquid",
    "team_tag": "Liquid",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2163.png",
    "country_code": "se",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/nevermore.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 16,
    "wins": 9,
    "losses": 7,
    "win_rate": 56.3,
    "avg_kda": 3.8,
    "avg_kills": 6.7,
    "avg_deaths": 4.1,
    "avg_assists": 8.8,
    "avg_gpm": 704,
    "avg_xpm": 846,
    "signature_heroes": [
      {
        "hero_id": 11,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 8
      },
      {
        "hero_id": 67,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 5.5
      },
      {
        "hero_id": 6,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.9
      },
      {
        "hero_id": 19,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 4.6
      },
      {
        "hero_id": 73,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3.3
      }
    ]
  },
  {
    "account_id": 201358612,
    "name": "Nisha",
    "real_name": "Michal Jankowski",
    "team_id": 2163,
    "team_name": "Team Liquid",
    "team_tag": "Liquid",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2163.png",
    "country_code": "pl",
    "position": 2,
    "position_name": "2号位 · 中单Mid",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/ember_spirit.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 16,
    "wins": 9,
    "losses": 7,
    "win_rate": 56.3,
    "avg_kda": 5,
    "avg_kills": 7.9,
    "avg_deaths": 3.9,
    "avg_assists": 12,
    "avg_gpm": 628,
    "avg_xpm": 795,
    "signature_heroes": [
      {
        "hero_id": 106,
        "games": 6,
        "wins": 4,
        "win_rate": 66.7,
        "kda": 5.8
      },
      {
        "hero_id": 74,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 4.2
      },
      {
        "hero_id": 13,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.5
      },
      {
        "hero_id": 107,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 6.8
      },
      {
        "hero_id": 17,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.3
      }
    ]
  },
  {
    "account_id": 97590558,
    "name": "Ace",
    "real_name": "Marcus Folke Hoelgaard Christensen",
    "team_id": 2163,
    "team_name": "Team Liquid",
    "team_tag": "Liquid",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2163.png",
    "country_code": "dk",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/axe.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 16,
    "wins": 9,
    "losses": 7,
    "win_rate": 56.3,
    "avg_kda": 3.5,
    "avg_kills": 5.2,
    "avg_deaths": 4.9,
    "avg_assists": 11.8,
    "avg_gpm": 557,
    "avg_xpm": 717,
    "signature_heroes": [
      {
        "hero_id": 2,
        "games": 5,
        "wins": 2,
        "win_rate": 40,
        "kda": 2.2
      },
      {
        "hero_id": 38,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2.1
      },
      {
        "hero_id": 55,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 4.2
      },
      {
        "hero_id": 96,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 4.9
      },
      {
        "hero_id": 33,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 7.3
      }
    ]
  },
  {
    "account_id": 16497807,
    "name": "tOfu",
    "real_name": "Erik Engel",
    "team_id": 2163,
    "team_name": "Team Liquid",
    "team_tag": "Liquid",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2163.png",
    "country_code": "de",
    "position": 4,
    "position_name": "4号位 · 游走Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/witch_doctor.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 16,
    "wins": 9,
    "losses": 7,
    "win_rate": 56.3,
    "avg_kda": 2.7,
    "avg_kills": 3.5,
    "avg_deaths": 6.9,
    "avg_assists": 14.9,
    "avg_gpm": 338,
    "avg_xpm": 467,
    "signature_heroes": [
      {
        "hero_id": 30,
        "games": 6,
        "wins": 3,
        "win_rate": 50,
        "kda": 2
      },
      {
        "hero_id": 9,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 4.5
      },
      {
        "hero_id": 51,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.6
      },
      {
        "hero_id": 57,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.6
      },
      {
        "hero_id": 85,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 5.8
      }
    ]
  },
  {
    "account_id": 77490514,
    "name": "Boxi",
    "real_name": "Samuel Svahn",
    "team_id": 2163,
    "team_name": "Team Liquid",
    "team_tag": "Liquid",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2163.png",
    "country_code": "se",
    "position": 5,
    "position_name": "5号位 · 辅核Hard Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/earth_spirit.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 16,
    "wins": 9,
    "losses": 7,
    "win_rate": 56.3,
    "avg_kda": 2.8,
    "avg_kills": 3.1,
    "avg_deaths": 6.4,
    "avg_assists": 15,
    "avg_gpm": 329,
    "avg_xpm": 480,
    "signature_heroes": [
      {
        "hero_id": 107,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 4.1
      },
      {
        "hero_id": 51,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 2.6
      },
      {
        "hero_id": 123,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 2.8
      },
      {
        "hero_id": 21,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.3
      },
      {
        "hero_id": 119,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 6.9
      }
    ]
  },
  {
    "account_id": 320252024,
    "name": "Shiro",
    "real_name": "郭宣昂",
    "team_id": 726228,
    "team_name": "Vici Gaming",
    "team_tag": "VG",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/726228.png",
    "country_code": "cn",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/nevermore.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 19,
    "wins": 10,
    "losses": 9,
    "win_rate": 52.6,
    "avg_kda": 3.6,
    "avg_kills": 6.7,
    "avg_deaths": 3.9,
    "avg_assists": 7.5,
    "avg_gpm": 687,
    "avg_xpm": 805,
    "signature_heroes": [
      {
        "hero_id": 11,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 4.4
      },
      {
        "hero_id": 19,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 2.5
      },
      {
        "hero_id": 56,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3
      },
      {
        "hero_id": 80,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 1.7
      },
      {
        "hero_id": 109,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.8
      }
    ]
  },
  {
    "account_id": 137129583,
    "name": "Xm",
    "real_name": "郭鸿铖",
    "team_id": 726228,
    "team_name": "Vici Gaming",
    "team_tag": "VG",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/726228.png",
    "country_code": "cn",
    "position": 2,
    "position_name": "2号位 · 中单Mid",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/storm_spirit.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 19,
    "wins": 10,
    "losses": 9,
    "win_rate": 52.6,
    "avg_kda": 3.6,
    "avg_kills": 8,
    "avg_deaths": 4.9,
    "avg_assists": 9.4,
    "avg_gpm": 607,
    "avg_xpm": 812,
    "signature_heroes": [
      {
        "hero_id": 17,
        "games": 5,
        "wins": 2,
        "win_rate": 40,
        "kda": 3.3
      },
      {
        "hero_id": 25,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 8
      },
      {
        "hero_id": 107,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 3.5
      },
      {
        "hero_id": 7,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 12
      },
      {
        "hero_id": 13,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.6
      }
    ]
  },
  {
    "account_id": 118134220,
    "name": "Faith_bian",
    "real_name": "张睿达",
    "team_id": 726228,
    "team_name": "Vici Gaming",
    "team_tag": "VG",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/726228.png",
    "country_code": "cn",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/antimage.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 19,
    "wins": 10,
    "losses": 9,
    "win_rate": 52.6,
    "avg_kda": 3.3,
    "avg_kills": 3.1,
    "avg_deaths": 4.7,
    "avg_assists": 12.4,
    "avg_gpm": 564,
    "avg_xpm": 731,
    "signature_heroes": [
      {
        "hero_id": 155,
        "games": 5,
        "wins": 3,
        "win_rate": 60,
        "kda": 3.2
      },
      {
        "hero_id": 38,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 5.1
      },
      {
        "hero_id": 55,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3.6
      },
      {
        "hero_id": 69,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2.1
      },
      {
        "hero_id": 96,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.2
      }
    ]
  },
  {
    "account_id": 157475523,
    "name": "XinQ",
    "real_name": "赵子星",
    "team_id": 726228,
    "team_name": "Vici Gaming",
    "team_tag": "VG",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/726228.png",
    "country_code": "cn",
    "position": 4,
    "position_name": "4号位 · 游走Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/rattletrap.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 19,
    "wins": 10,
    "losses": 9,
    "win_rate": 52.6,
    "avg_kda": 2.9,
    "avg_kills": 3.3,
    "avg_deaths": 5.8,
    "avg_assists": 13.9,
    "avg_gpm": 372,
    "avg_xpm": 524,
    "signature_heroes": [
      {
        "hero_id": 51,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 2
      },
      {
        "hero_id": 90,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 4.5
      },
      {
        "hero_id": 9,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 7.5
      },
      {
        "hero_id": 21,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.2
      },
      {
        "hero_id": 22,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 7.9
      }
    ]
  },
  {
    "account_id": 111114687,
    "name": "y`",
    "real_name": "张懿萍",
    "team_id": 726228,
    "team_name": "Vici Gaming",
    "team_tag": "VG",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/726228.png",
    "country_code": "cn",
    "position": 5,
    "position_name": "5号位 · 辅核Hard Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/bane.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 19,
    "wins": 10,
    "losses": 9,
    "win_rate": 52.6,
    "avg_kda": 1.9,
    "avg_kills": 2.3,
    "avg_deaths": 8.3,
    "avg_assists": 13.6,
    "avg_gpm": 291,
    "avg_xpm": 420,
    "signature_heroes": [
      {
        "hero_id": 3,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 2.3
      },
      {
        "hero_id": 123,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 2.2
      },
      {
        "hero_id": 9,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2
      },
      {
        "hero_id": 83,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2.2
      },
      {
        "hero_id": 85,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 1.5
      }
    ]
  },
  {
    "account_id": 355168766,
    "name": "Natsumi-",
    "real_name": "John Anthony Vargas",
    "team_id": 2586976,
    "team_name": "OG",
    "team_tag": "OG",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2586976.png",
    "country_code": "ph",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/drow_ranger.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 4,
    "losses": 6,
    "win_rate": 40,
    "avg_kda": 3.4,
    "avg_kills": 6,
    "avg_deaths": 3.8,
    "avg_assists": 6.8,
    "avg_gpm": 722,
    "avg_xpm": 763,
    "signature_heroes": [
      {
        "hero_id": 6,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 8.2
      },
      {
        "hero_id": 36,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 5.5
      },
      {
        "hero_id": 109,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 5.5
      },
      {
        "hero_id": 11,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.8
      },
      {
        "hero_id": 19,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.1
      }
    ]
  },
  {
    "account_id": 324277900,
    "name": "Yopaj",
    "real_name": "Erin Jasper Ferrer",
    "team_id": 2586976,
    "team_name": "OG",
    "team_tag": "OG",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2586976.png",
    "country_code": "ph",
    "position": 2,
    "position_name": "2号位 · 中单Mid",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/earth_spirit.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 4,
    "losses": 6,
    "win_rate": 40,
    "avg_kda": 4.8,
    "avg_kills": 6.3,
    "avg_deaths": 3.3,
    "avg_assists": 9.7,
    "avg_gpm": 560,
    "avg_xpm": 730,
    "signature_heroes": [
      {
        "hero_id": 107,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 5
      },
      {
        "hero_id": 13,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3.4
      },
      {
        "hero_id": 17,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 8.7
      },
      {
        "hero_id": 22,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2
      },
      {
        "hero_id": 35,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.3
      }
    ]
  },
  {
    "account_id": 132309493,
    "name": "Raven",
    "real_name": "Marc Polo Luis Fausto",
    "team_id": 2586976,
    "team_name": "OG",
    "team_tag": "OG",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2586976.png",
    "country_code": "ph",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/beastmaster.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 4,
    "losses": 6,
    "win_rate": 40,
    "avg_kda": 4.2,
    "avg_kills": 3.5,
    "avg_deaths": 3.6,
    "avg_assists": 11.7,
    "avg_gpm": 539,
    "avg_xpm": 620,
    "signature_heroes": [
      {
        "hero_id": 38,
        "games": 3,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.2
      },
      {
        "hero_id": 69,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 7
      },
      {
        "hero_id": 47,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.8
      },
      {
        "hero_id": 55,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 26
      },
      {
        "hero_id": 85,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.9
      }
    ]
  },
  {
    "account_id": 100594231,
    "name": "skem",
    "real_name": "Rolen Andrei Gabriel Ong",
    "team_id": 2586976,
    "team_name": "OG",
    "team_tag": "OG",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2586976.png",
    "country_code": "ph",
    "position": 4,
    "position_name": "4号位 · 游走Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/mirana.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 4,
    "losses": 6,
    "win_rate": 40,
    "avg_kda": 2.7,
    "avg_kills": 2.5,
    "avg_deaths": 5.5,
    "avg_assists": 12.4,
    "avg_gpm": 348,
    "avg_xpm": 497,
    "signature_heroes": [
      {
        "hero_id": 9,
        "games": 4,
        "wins": 1,
        "win_rate": 25,
        "kda": 2.2
      },
      {
        "hero_id": 57,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.9
      },
      {
        "hero_id": 90,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 4.6
      },
      {
        "hero_id": 3,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 4.5
      },
      {
        "hero_id": 66,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.1
      }
    ]
  },
  {
    "account_id": 155494381,
    "name": "Tims",
    "real_name": "Timothy John Randrup",
    "team_id": 2586976,
    "team_name": "OG",
    "team_tag": "OG",
    "team_logo": "https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2586976.png",
    "country_code": "ph",
    "position": 5,
    "position_name": "5号位 · 辅核Hard Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/rattletrap.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 4,
    "losses": 6,
    "win_rate": 40,
    "avg_kda": 2.3,
    "avg_kills": 2.3,
    "avg_deaths": 6.7,
    "avg_assists": 12.9,
    "avg_gpm": 319,
    "avg_xpm": 464,
    "signature_heroes": [
      {
        "hero_id": 51,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 2.8
      },
      {
        "hero_id": 119,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3
      },
      {
        "hero_id": 19,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.5
      },
      {
        "hero_id": 71,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.8
      },
      {
        "hero_id": 86,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 10
      }
    ]
  },
  {
    "account_id": 321580662,
    "name": "Yatoro",
    "real_name": "Illya Mulyarchuk",
    "team_id": 7119388,
    "team_name": "Team Spirit",
    "team_tag": "Spirit",
    "team_logo": "https://cdn.steamusercontent.com/ugc/1839179120711951766/CD7E0885CB527334205CC7885E9C101B7BC17702/",
    "country_code": "ua",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/morphling.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 15,
    "wins": 10,
    "losses": 5,
    "win_rate": 66.7,
    "avg_kda": 5.8,
    "avg_kills": 9.7,
    "avg_deaths": 3.4,
    "avg_assists": 9.9,
    "avg_gpm": 782,
    "avg_xpm": 887,
    "signature_heroes": [
      {
        "hero_id": 10,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 7.2
      },
      {
        "hero_id": 145,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 7.5
      },
      {
        "hero_id": 6,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 15
      },
      {
        "hero_id": 11,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 5
      },
      {
        "hero_id": 19,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 31
      }
    ]
  },
  {
    "account_id": 106305042,
    "name": "Larl",
    "real_name": "Denis Sigitov",
    "team_id": 7119388,
    "team_name": "Team Spirit",
    "team_tag": "Spirit",
    "team_logo": "https://cdn.steamusercontent.com/ugc/1839179120711951766/CD7E0885CB527334205CC7885E9C101B7BC17702/",
    "country_code": "ru",
    "position": 2,
    "position_name": "2号位 · 中单Mid",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/puck.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 15,
    "wins": 10,
    "losses": 5,
    "win_rate": 66.7,
    "avg_kda": 6.3,
    "avg_kills": 10.7,
    "avg_deaths": 4.2,
    "avg_assists": 15.6,
    "avg_gpm": 647,
    "avg_xpm": 892,
    "signature_heroes": [
      {
        "hero_id": 13,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 4.9
      },
      {
        "hero_id": 107,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 14.6
      },
      {
        "hero_id": 25,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 8.1
      },
      {
        "hero_id": 74,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 6.4
      },
      {
        "hero_id": 128,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 7.2
      }
    ]
  },
  {
    "account_id": 302214028,
    "name": "Collapse",
    "real_name": "Magomed Khalilov",
    "team_id": 7119388,
    "team_name": "Team Spirit",
    "team_tag": "Spirit",
    "team_logo": "https://cdn.steamusercontent.com/ugc/1839179120711951766/CD7E0885CB527334205CC7885E9C101B7BC17702/",
    "country_code": "ru",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/axe.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 15,
    "wins": 10,
    "losses": 5,
    "win_rate": 66.7,
    "avg_kda": 4.2,
    "avg_kills": 6.9,
    "avg_deaths": 5.5,
    "avg_assists": 16.1,
    "avg_gpm": 602,
    "avg_xpm": 789,
    "signature_heroes": [
      {
        "hero_id": 2,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 3.1
      },
      {
        "hero_id": 29,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 3.7
      },
      {
        "hero_id": 69,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 3.8
      },
      {
        "hero_id": 96,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 4.9
      },
      {
        "hero_id": 120,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 4
      }
    ]
  },
  {
    "account_id": 218231587,
    "name": "not me",
    "real_name": "Alexey",
    "team_id": 7119388,
    "team_name": "Team Spirit",
    "team_tag": "Spirit",
    "team_logo": "https://cdn.steamusercontent.com/ugc/1839179120711951766/CD7E0885CB527334205CC7885E9C101B7BC17702/",
    "country_code": "ru",
    "position": 4,
    "position_name": "4号位 · 游走Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/rubick.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 15,
    "wins": 10,
    "losses": 5,
    "win_rate": 66.7,
    "avg_kda": 2.9,
    "avg_kills": 4.7,
    "avg_deaths": 7.8,
    "avg_assists": 18.3,
    "avg_gpm": 372,
    "avg_xpm": 556,
    "signature_heroes": [
      {
        "hero_id": 86,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 2.7
      },
      {
        "hero_id": 123,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 3.2
      },
      {
        "hero_id": 119,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 3.7
      },
      {
        "hero_id": 131,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 4.3
      },
      {
        "hero_id": 105,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      }
    ]
  },
  {
    "account_id": 847565596,
    "name": "rue",
    "real_name": "Aleksandr Filin",
    "team_id": 7119388,
    "team_name": "Team Spirit",
    "team_tag": "Spirit",
    "team_logo": "https://cdn.steamusercontent.com/ugc/1839179120711951766/CD7E0885CB527334205CC7885E9C101B7BC17702/",
    "country_code": "ru",
    "position": 5,
    "position_name": "5号位 · 辅核Hard Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/rattletrap.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 15,
    "wins": 10,
    "losses": 5,
    "win_rate": 66.7,
    "avg_kda": 3.2,
    "avg_kills": 2.9,
    "avg_deaths": 7.1,
    "avg_assists": 19.9,
    "avg_gpm": 342,
    "avg_xpm": 543,
    "signature_heroes": [
      {
        "hero_id": 51,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 4
      },
      {
        "hero_id": 3,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 3.5
      },
      {
        "hero_id": 31,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 2.9
      },
      {
        "hero_id": 30,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3
      },
      {
        "hero_id": 58,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.4
      }
    ]
  },
  {
    "account_id": 172099728,
    "name": "Kiritych~",
    "real_name": "Ilya Ulyanov",
    "team_id": 8255888,
    "team_name": "BoomBoys",
    "team_tag": "BB",
    "team_logo": "https://cdn.steamusercontent.com/ugc/9995426432403529725/51E13136D4CCC8C7D8062861541A1D13B8ED87E0/",
    "country_code": "ru",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/kez.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 20,
    "wins": 15,
    "losses": 5,
    "win_rate": 75,
    "avg_kda": 6.5,
    "avg_kills": 7.8,
    "avg_deaths": 2.5,
    "avg_assists": 8.8,
    "avg_gpm": 744,
    "avg_xpm": 838,
    "signature_heroes": [
      {
        "hero_id": 145,
        "games": 6,
        "wins": 4,
        "win_rate": 66.7,
        "kda": 6.3
      },
      {
        "hero_id": 6,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 5.3
      },
      {
        "hero_id": 21,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 8
      },
      {
        "hero_id": 56,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 3.7
      },
      {
        "hero_id": 4,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 16
      }
    ]
  },
  {
    "account_id": 480412663,
    "name": "gpk",
    "real_name": "Данил Скутин",
    "team_id": 8255888,
    "team_name": "BoomBoys",
    "team_tag": "BB",
    "team_logo": "https://cdn.steamusercontent.com/ugc/9995426432403529725/51E13136D4CCC8C7D8062861541A1D13B8ED87E0/",
    "country_code": "ru",
    "position": 2,
    "position_name": "2号位 · 中单Mid",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/earth_spirit.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 20,
    "wins": 15,
    "losses": 5,
    "win_rate": 75,
    "avg_kda": 5.4,
    "avg_kills": 8.1,
    "avg_deaths": 3.5,
    "avg_assists": 10.7,
    "avg_gpm": 620,
    "avg_xpm": 788,
    "signature_heroes": [
      {
        "hero_id": 107,
        "games": 6,
        "wins": 3,
        "win_rate": 50,
        "kda": 3.8
      },
      {
        "hero_id": 28,
        "games": 5,
        "wins": 5,
        "win_rate": 100,
        "kda": 7
      },
      {
        "hero_id": 25,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 10.8
      },
      {
        "hero_id": 74,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 4.5
      },
      {
        "hero_id": 106,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 5.7
      }
    ]
  },
  {
    "account_id": 165564598,
    "name": "MieRo`",
    "real_name": "Matvey Vasyunin ",
    "team_id": 8255888,
    "team_name": "BoomBoys",
    "team_tag": "BB",
    "team_logo": "https://cdn.steamusercontent.com/ugc/9995426432403529725/51E13136D4CCC8C7D8062861541A1D13B8ED87E0/",
    "country_code": "ru",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/antimage.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 20,
    "wins": 15,
    "losses": 5,
    "win_rate": 75,
    "avg_kda": 6.4,
    "avg_kills": 5.6,
    "avg_deaths": 2.8,
    "avg_assists": 12.1,
    "avg_gpm": 613,
    "avg_xpm": 742,
    "signature_heroes": [
      {
        "hero_id": 155,
        "games": 5,
        "wins": 3,
        "win_rate": 60,
        "kda": 7.2
      },
      {
        "hero_id": 38,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 3.9
      },
      {
        "hero_id": 96,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 4.7
      },
      {
        "hero_id": 2,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 9
      },
      {
        "hero_id": 98,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 10
      }
    ]
  },
  {
    "account_id": 317880638,
    "name": "Save-",
    "real_name": "Виталий Мельник",
    "team_id": 8255888,
    "team_name": "BoomBoys",
    "team_tag": "BB",
    "team_logo": "https://cdn.steamusercontent.com/ugc/9995426432403529725/51E13136D4CCC8C7D8062861541A1D13B8ED87E0/",
    "country_code": "md",
    "position": 4,
    "position_name": "4号位 · 游走Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/keeper_of_the_light.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 20,
    "wins": 15,
    "losses": 5,
    "win_rate": 75,
    "avg_kda": 4.6,
    "avg_kills": 3.9,
    "avg_deaths": 4.3,
    "avg_assists": 15.9,
    "avg_gpm": 369,
    "avg_xpm": 509,
    "signature_heroes": [
      {
        "hero_id": 90,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 4.3
      },
      {
        "hero_id": 9,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 34
      },
      {
        "hero_id": 27,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 8.5
      },
      {
        "hero_id": 131,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 4.9
      },
      {
        "hero_id": 123,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 11.3
      }
    ]
  },
  {
    "account_id": 196878136,
    "name": "Kataomi`",
    "real_name": "Vladislav Semenov",
    "team_id": 8255888,
    "team_name": "BoomBoys",
    "team_tag": "BB",
    "team_logo": "https://cdn.steamusercontent.com/ugc/9995426432403529725/51E13136D4CCC8C7D8062861541A1D13B8ED87E0/",
    "country_code": "ru",
    "position": 5,
    "position_name": "5号位 · 辅核Hard Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/bane.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 20,
    "wins": 15,
    "losses": 5,
    "win_rate": 75,
    "avg_kda": 2.5,
    "avg_kills": 1.8,
    "avg_deaths": 6.3,
    "avg_assists": 14.2,
    "avg_gpm": 318,
    "avg_xpm": 451,
    "signature_heroes": [
      {
        "hero_id": 3,
        "games": 6,
        "wins": 5,
        "win_rate": 83.3,
        "kda": 3.1
      },
      {
        "hero_id": 85,
        "games": 5,
        "wins": 5,
        "win_rate": 100,
        "kda": 4.5
      },
      {
        "hero_id": 112,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 1.9
      },
      {
        "hero_id": 83,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 3.4
      },
      {
        "hero_id": 87,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 1.4
      }
    ]
  },
  {
    "account_id": 898754153,
    "name": "Ame",
    "real_name": "王淳煜",
    "team_id": 8261500,
    "team_name": "Xtreme Gaming",
    "team_tag": "XG",
    "team_logo": "https://cdn.steamusercontent.com/ugc/2402194226059610590/E3CF4B6C4B2CFB974A9B415141E4A37317AD4D80/",
    "country_code": "cn",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/terrorblade.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 13,
    "wins": 5,
    "losses": 8,
    "win_rate": 38.5,
    "avg_kda": 2.9,
    "avg_kills": 6.3,
    "avg_deaths": 4.6,
    "avg_assists": 7.2,
    "avg_gpm": 740,
    "avg_xpm": 761,
    "signature_heroes": [
      {
        "hero_id": 109,
        "games": 3,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      },
      {
        "hero_id": 56,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 4.4
      },
      {
        "hero_id": 80,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 6.4
      },
      {
        "hero_id": 6,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.7
      },
      {
        "hero_id": 10,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.7
      }
    ]
  },
  {
    "account_id": 173978074,
    "name": "NothingToSay",
    "real_name": "陈进祥",
    "team_id": 8261500,
    "team_name": "Xtreme Gaming",
    "team_tag": "XG",
    "team_logo": "https://cdn.steamusercontent.com/ugc/2402194226059610590/E3CF4B6C4B2CFB974A9B415141E4A37317AD4D80/",
    "country_code": "my",
    "position": 2,
    "position_name": "2号位 · 中单Mid",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/earthshaker.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 13,
    "wins": 5,
    "losses": 8,
    "win_rate": 38.5,
    "avg_kda": 4.2,
    "avg_kills": 8.5,
    "avg_deaths": 4.6,
    "avg_assists": 10.9,
    "avg_gpm": 615,
    "avg_xpm": 806,
    "signature_heroes": [
      {
        "hero_id": 7,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 6.4
      },
      {
        "hero_id": 13,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.8
      },
      {
        "hero_id": 16,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 6.1
      },
      {
        "hero_id": 128,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.8
      },
      {
        "hero_id": 17,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.7
      }
    ]
  },
  {
    "account_id": 129958758,
    "name": "Xxs",
    "real_name": "林靖",
    "team_id": 8261500,
    "team_name": "Xtreme Gaming",
    "team_tag": "XG",
    "team_logo": "https://cdn.steamusercontent.com/ugc/2402194226059610590/E3CF4B6C4B2CFB974A9B415141E4A37317AD4D80/",
    "country_code": "cn",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/centaur.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 13,
    "wins": 5,
    "losses": 8,
    "win_rate": 38.5,
    "avg_kda": 3.9,
    "avg_kills": 4.8,
    "avg_deaths": 4.2,
    "avg_assists": 11.8,
    "avg_gpm": 571,
    "avg_xpm": 754,
    "signature_heroes": [
      {
        "hero_id": 96,
        "games": 5,
        "wins": 1,
        "win_rate": 20,
        "kda": 2.8
      },
      {
        "hero_id": 128,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 5.5
      },
      {
        "hero_id": 55,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 8
      },
      {
        "hero_id": 2,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.5
      },
      {
        "hero_id": 69,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.5
      }
    ]
  },
  {
    "account_id": 101695162,
    "name": "fy",
    "real_name": "徐林森",
    "team_id": 8261500,
    "team_name": "Xtreme Gaming",
    "team_tag": "XG",
    "team_logo": "https://cdn.steamusercontent.com/ugc/2402194226059610590/E3CF4B6C4B2CFB974A9B415141E4A37317AD4D80/",
    "country_code": "cn",
    "position": 4,
    "position_name": "4号位 · 游走Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/hoodwink.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 13,
    "wins": 5,
    "losses": 8,
    "win_rate": 38.5,
    "avg_kda": 2.2,
    "avg_kills": 2.8,
    "avg_deaths": 8.4,
    "avg_assists": 15.3,
    "avg_gpm": 346,
    "avg_xpm": 499,
    "signature_heroes": [
      {
        "hero_id": 123,
        "games": 5,
        "wins": 2,
        "win_rate": 40,
        "kda": 2.1
      },
      {
        "hero_id": 86,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 2
      },
      {
        "hero_id": 9,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.4
      },
      {
        "hero_id": 51,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.5
      },
      {
        "hero_id": 71,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 3.7
      }
    ]
  },
  {
    "account_id": 94296097,
    "name": "xNova",
    "real_name": "叶建暐",
    "team_id": 8261500,
    "team_name": "Xtreme Gaming",
    "team_tag": "XG",
    "team_logo": "https://cdn.steamusercontent.com/ugc/2402194226059610590/E3CF4B6C4B2CFB974A9B415141E4A37317AD4D80/",
    "country_code": "my",
    "position": 5,
    "position_name": "5号位 · 辅核Hard Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/bane.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 13,
    "wins": 5,
    "losses": 8,
    "win_rate": 38.5,
    "avg_kda": 2.1,
    "avg_kills": 1.8,
    "avg_deaths": 7.6,
    "avg_assists": 14.4,
    "avg_gpm": 309,
    "avg_xpm": 446,
    "signature_heroes": [
      {
        "hero_id": 3,
        "games": 4,
        "wins": 1,
        "win_rate": 25,
        "kda": 1.8
      },
      {
        "hero_id": 31,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 2.6
      },
      {
        "hero_id": 9,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.2
      },
      {
        "hero_id": 110,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.1
      },
      {
        "hero_id": 112,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 4
      }
    ]
  },
  {
    "account_id": 183719386,
    "name": "ATF",
    "real_name": "Ammar Al-assaf",
    "team_id": 9247354,
    "team_name": "Team Falcons",
    "team_tag": "FLCN",
    "team_logo": "https://cdn.steamusercontent.com/ugc/2314350571781870059/2B5C9FE9BA0A2DC303A13261444532AA08352843/",
    "country_code": "jo",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/necrolyte.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 12,
    "wins": 9,
    "losses": 3,
    "win_rate": 75,
    "avg_kda": 4.2,
    "avg_kills": 9,
    "avg_deaths": 4.8,
    "avg_assists": 10.9,
    "avg_gpm": 700,
    "avg_xpm": 915,
    "signature_heroes": [
      {
        "hero_id": 36,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 4.3
      },
      {
        "hero_id": 98,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 4
      },
      {
        "hero_id": 2,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 8.3
      },
      {
        "hero_id": 135,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2.8
      },
      {
        "hero_id": 21,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3
      }
    ]
  },
  {
    "account_id": 100058342,
    "name": "skiter",
    "real_name": "Oliver Lepko",
    "team_id": 9247354,
    "team_name": "Team Falcons",
    "team_tag": "FLCN",
    "team_logo": "https://cdn.steamusercontent.com/ugc/2314350571781870059/2B5C9FE9BA0A2DC303A13261444532AA08352843/",
    "country_code": "sk",
    "position": 2,
    "position_name": "2号位 · 中单Mid",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/windrunner.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 12,
    "wins": 9,
    "losses": 3,
    "win_rate": 75,
    "avg_kda": 6.4,
    "avg_kills": 7.2,
    "avg_deaths": 2.8,
    "avg_assists": 10.3,
    "avg_gpm": 670,
    "avg_xpm": 800,
    "signature_heroes": [
      {
        "hero_id": 21,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 10.3
      },
      {
        "hero_id": 11,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 6.1
      },
      {
        "hero_id": 19,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 6.4
      },
      {
        "hero_id": 56,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 5.8
      },
      {
        "hero_id": 63,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.5
      }
    ]
  },
  {
    "account_id": 898455820,
    "name": "Malr1ne",
    "real_name": "Станислав Поторак",
    "team_id": 9247354,
    "team_name": "Team Falcons",
    "team_tag": "FLCN",
    "team_logo": "https://cdn.steamusercontent.com/ugc/2314350571781870059/2B5C9FE9BA0A2DC303A13261444532AA08352843/",
    "country_code": "ru",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/ember_spirit.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 12,
    "wins": 9,
    "losses": 3,
    "win_rate": 75,
    "avg_kda": 6.7,
    "avg_kills": 10.2,
    "avg_deaths": 3.6,
    "avg_assists": 13.8,
    "avg_gpm": 653,
    "avg_xpm": 851,
    "signature_heroes": [
      {
        "hero_id": 106,
        "games": 5,
        "wins": 3,
        "win_rate": 60,
        "kda": 5.8
      },
      {
        "hero_id": 107,
        "games": 4,
        "wins": 4,
        "win_rate": 100,
        "kda": 6.9
      },
      {
        "hero_id": 128,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 7.6
      }
    ]
  },
  {
    "account_id": 10366616,
    "name": "Sneyking",
    "real_name": "吳靜君",
    "team_id": 9247354,
    "team_name": "Team Falcons",
    "team_tag": "FLCN",
    "team_logo": "https://cdn.steamusercontent.com/ugc/2314350571781870059/2B5C9FE9BA0A2DC303A13261444532AA08352843/",
    "country_code": "us",
    "position": 4,
    "position_name": "4号位 · 游走Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/undying.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 12,
    "wins": 9,
    "losses": 3,
    "win_rate": 75,
    "avg_kda": 3.5,
    "avg_kills": 2.9,
    "avg_deaths": 5.8,
    "avg_assists": 17.6,
    "avg_gpm": 358,
    "avg_xpm": 546,
    "signature_heroes": [
      {
        "hero_id": 85,
        "games": 4,
        "wins": 4,
        "win_rate": 100,
        "kda": 5
      },
      {
        "hero_id": 131,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 2.3
      },
      {
        "hero_id": 83,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 5.3
      },
      {
        "hero_id": 58,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 7.5
      },
      {
        "hero_id": 112,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.4
      }
    ]
  },
  {
    "account_id": 25907144,
    "name": "Cr1t-",
    "real_name": "Andreas Franck Nielsen",
    "team_id": 9247354,
    "team_name": "Team Falcons",
    "team_tag": "FLCN",
    "team_logo": "https://cdn.steamusercontent.com/ugc/2314350571781870059/2B5C9FE9BA0A2DC303A13261444532AA08352843/",
    "country_code": "dk",
    "position": 5,
    "position_name": "5号位 · 辅核Hard Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/rattletrap.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 12,
    "wins": 9,
    "losses": 3,
    "win_rate": 75,
    "avg_kda": 3.2,
    "avg_kills": 2.3,
    "avg_deaths": 5.8,
    "avg_assists": 16.4,
    "avg_gpm": 348,
    "avg_xpm": 507,
    "signature_heroes": [
      {
        "hero_id": 51,
        "games": 9,
        "wins": 6,
        "win_rate": 66.7,
        "kda": 2.9
      },
      {
        "hero_id": 58,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 17.5
      },
      {
        "hero_id": 131,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 2.4
      }
    ]
  },
  {
    "account_id": 1092267175,
    "name": "WoE ",
    "real_name": "Nikolay Ruban",
    "team_id": 9256405,
    "team_name": "Level UP esports",
    "team_tag": "LevelUP",
    "team_logo": "https://cdn.steamusercontent.com/ugc/11124972020884745329/AB3238A17EE9950F7532A26B1EAAFCF2086FB37A/",
    "country_code": "ru",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/drow_ranger.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 2,
    "losses": 8,
    "win_rate": 20,
    "avg_kda": 2.1,
    "avg_kills": 3.5,
    "avg_deaths": 4.5,
    "avg_assists": 5.9,
    "avg_gpm": 624,
    "avg_xpm": 689,
    "signature_heroes": [
      {
        "hero_id": 6,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2
      },
      {
        "hero_id": 11,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 9
      },
      {
        "hero_id": 19,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.3
      },
      {
        "hero_id": 21,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.8
      },
      {
        "hero_id": 56,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      }
    ]
  },
  {
    "account_id": 196482746,
    "name": "Ainkrad",
    "real_name": "Aleksey Diveevskiy",
    "team_id": 9256405,
    "team_name": "Level UP esports",
    "team_tag": "LevelUP",
    "team_logo": "https://cdn.steamusercontent.com/ugc/11124972020884745329/AB3238A17EE9950F7532A26B1EAAFCF2086FB37A/",
    "country_code": "by",
    "position": 2,
    "position_name": "2号位 · 中单Mid",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/ember_spirit.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 2,
    "losses": 8,
    "win_rate": 20,
    "avg_kda": 2.1,
    "avg_kills": 5,
    "avg_deaths": 5.6,
    "avg_assists": 6.5,
    "avg_gpm": 506,
    "avg_xpm": 611,
    "signature_heroes": [
      {
        "hero_id": 106,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 7.8
      },
      {
        "hero_id": 120,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.9
      },
      {
        "hero_id": 126,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3.9
      },
      {
        "hero_id": 43,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      },
      {
        "hero_id": 52,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.4
      }
    ]
  },
  {
    "account_id": 93526520,
    "name": "bb3px",
    "real_name": "Nikolay Evdokimychev",
    "team_id": 9256405,
    "team_name": "Level UP esports",
    "team_tag": "LevelUP",
    "team_logo": "https://cdn.steamusercontent.com/ugc/11124972020884745329/AB3238A17EE9950F7532A26B1EAAFCF2086FB37A/",
    "country_code": "ru",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/dark_seer.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 2,
    "losses": 8,
    "win_rate": 20,
    "avg_kda": 1.6,
    "avg_kills": 2.5,
    "avg_deaths": 5.4,
    "avg_assists": 6.3,
    "avg_gpm": 502,
    "avg_xpm": 531,
    "signature_heroes": [
      {
        "hero_id": 55,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.8
      },
      {
        "hero_id": 96,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.7
      },
      {
        "hero_id": 2,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 4.6
      },
      {
        "hero_id": 14,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.8
      },
      {
        "hero_id": 38,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 2.3
      }
    ]
  },
  {
    "account_id": 340421206,
    "name": "Мечта.",
    "real_name": "Мечта.",
    "team_id": 9256405,
    "team_name": "Level UP esports",
    "team_tag": "LevelUP",
    "team_logo": "https://cdn.steamusercontent.com/ugc/11124972020884745329/AB3238A17EE9950F7532A26B1EAAFCF2086FB37A/",
    "country_code": "ru",
    "position": 4,
    "position_name": "4号位 · 游走Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/techies.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 2,
    "losses": 8,
    "win_rate": 20,
    "avg_kda": 1.3,
    "avg_kills": 1.9,
    "avg_deaths": 9.1,
    "avg_assists": 9.7,
    "avg_gpm": 287,
    "avg_xpm": 362,
    "signature_heroes": [
      {
        "hero_id": 105,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 2.8
      },
      {
        "hero_id": 3,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.8
      },
      {
        "hero_id": 85,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.9
      },
      {
        "hero_id": 30,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.2
      },
      {
        "hero_id": 37,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.7
      }
    ]
  },
  {
    "account_id": 206097366,
    "name": "queezy小个子",
    "real_name": "Aleksandr Lipin",
    "team_id": 9256405,
    "team_name": "Level UP esports",
    "team_tag": "LevelUP",
    "team_logo": "https://cdn.steamusercontent.com/ugc/11124972020884745329/AB3238A17EE9950F7532A26B1EAAFCF2086FB37A/",
    "country_code": "ru",
    "position": 5,
    "position_name": "5号位 · 辅核Hard Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/hoodwink.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 2,
    "losses": 8,
    "win_rate": 20,
    "avg_kda": 2,
    "avg_kills": 3.2,
    "avg_deaths": 5.2,
    "avg_assists": 7,
    "avg_gpm": 274,
    "avg_xpm": 384,
    "signature_heroes": [
      {
        "hero_id": 123,
        "games": 5,
        "wins": 1,
        "win_rate": 20,
        "kda": 2.5
      },
      {
        "hero_id": 119,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3.4
      },
      {
        "hero_id": 21,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.6
      },
      {
        "hero_id": 26,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.3
      },
      {
        "hero_id": 128,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.3
      }
    ]
  },
  {
    "account_id": 127617979,
    "name": "Crystallis",
    "real_name": "Remco Arets",
    "team_id": 9338413,
    "team_name": "MOUZ",
    "team_tag": "MOUZ",
    "team_logo": "https://cdn.steamusercontent.com/ugc/14936784213521439739/3EA33A8516BDE538B7963F044CD1B7AB4B0BB60D/",
    "country_code": "nl",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/monkey_king.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 12,
    "wins": 4,
    "losses": 8,
    "win_rate": 33.3,
    "avg_kda": 4,
    "avg_kills": 10.7,
    "avg_deaths": 5.5,
    "avg_assists": 11.6,
    "avg_gpm": 693,
    "avg_xpm": 832,
    "signature_heroes": [
      {
        "hero_id": 114,
        "games": 4,
        "wins": 1,
        "win_rate": 25,
        "kda": 4.8
      },
      {
        "hero_id": 15,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 6.8
      },
      {
        "hero_id": 4,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.3
      },
      {
        "hero_id": 12,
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
        "kda": 1
      }
    ]
  },
  {
    "account_id": 116585378,
    "name": "MidOne",
    "real_name": "叶乃政",
    "team_id": 9338413,
    "team_name": "MOUZ",
    "team_tag": "MOUZ",
    "team_logo": "https://cdn.steamusercontent.com/ugc/14936784213521439739/3EA33A8516BDE538B7963F044CD1B7AB4B0BB60D/",
    "country_code": "my",
    "position": 2,
    "position_name": "2号位 · 中单Mid",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/puck.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 12,
    "wins": 4,
    "losses": 8,
    "win_rate": 33.3,
    "avg_kda": 5.1,
    "avg_kills": 10.5,
    "avg_deaths": 4.7,
    "avg_assists": 13.3,
    "avg_gpm": 666,
    "avg_xpm": 846,
    "signature_heroes": [
      {
        "hero_id": 13,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 7.9
      },
      {
        "hero_id": 74,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 6.1
      },
      {
        "hero_id": 17,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 10.7
      },
      {
        "hero_id": 35,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.1
      },
      {
        "hero_id": 90,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 7.3
      }
    ]
  },
  {
    "account_id": 190826739,
    "name": "BOOM",
    "real_name": "Miroslav Bičan",
    "team_id": 9338413,
    "team_name": "MOUZ",
    "team_tag": "MOUZ",
    "team_logo": "https://cdn.steamusercontent.com/ugc/14936784213521439739/3EA33A8516BDE538B7963F044CD1B7AB4B0BB60D/",
    "country_code": "cz",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/batrider.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 12,
    "wins": 4,
    "losses": 8,
    "win_rate": 33.3,
    "avg_kda": 4.5,
    "avg_kills": 6,
    "avg_deaths": 5.4,
    "avg_assists": 18.3,
    "avg_gpm": 586,
    "avg_xpm": 726,
    "signature_heroes": [
      {
        "hero_id": 65,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 3.7
      },
      {
        "hero_id": 55,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 4.6
      },
      {
        "hero_id": 29,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 8.1
      },
      {
        "hero_id": 47,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 6
      },
      {
        "hero_id": 96,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 4.8
      }
    ]
  },
  {
    "account_id": 108958769,
    "name": "pantomem",
    "real_name": "Balaganin Nikita",
    "team_id": 9338413,
    "team_name": "MOUZ",
    "team_tag": "MOUZ",
    "team_logo": "https://cdn.steamusercontent.com/ugc/14936784213521439739/3EA33A8516BDE538B7963F044CD1B7AB4B0BB60D/",
    "country_code": "by",
    "position": 4,
    "position_name": "4号位 · 游走Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/bane.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 12,
    "wins": 4,
    "losses": 8,
    "win_rate": 33.3,
    "avg_kda": 2.5,
    "avg_kills": 2.9,
    "avg_deaths": 8.3,
    "avg_assists": 18,
    "avg_gpm": 341,
    "avg_xpm": 469,
    "signature_heroes": [
      {
        "hero_id": 3,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 2.7
      },
      {
        "hero_id": 123,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 5.1
      },
      {
        "hero_id": 131,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.8
      },
      {
        "hero_id": 58,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.7
      },
      {
        "hero_id": 64,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.8
      }
    ]
  },
  {
    "account_id": 9403474,
    "name": "yamich",
    "real_name": "Даниял Лазебный",
    "team_id": 9338413,
    "team_name": "MOUZ",
    "team_tag": "MOUZ",
    "team_logo": "https://cdn.steamusercontent.com/ugc/14936784213521439739/3EA33A8516BDE538B7963F044CD1B7AB4B0BB60D/",
    "country_code": "ru",
    "position": 5,
    "position_name": "5号位 · 辅核Hard Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/rattletrap.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 12,
    "wins": 4,
    "losses": 8,
    "win_rate": 33.3,
    "avg_kda": 2.7,
    "avg_kills": 2.3,
    "avg_deaths": 8.4,
    "avg_assists": 20.3,
    "avg_gpm": 320,
    "avg_xpm": 506,
    "signature_heroes": [
      {
        "hero_id": 51,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 3.2
      },
      {
        "hero_id": 100,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 2.9
      },
      {
        "hero_id": 14,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.3
      },
      {
        "hero_id": 121,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3
      },
      {
        "hero_id": 83,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.7
      }
    ]
  },
  {
    "account_id": 124801257,
    "name": "Nightfall",
    "real_name": "Егор Григоренко",
    "team_id": 9467224,
    "team_name": "Aurora Gaming",
    "team_tag": "Aurora",
    "team_logo": "https://cdn.steamusercontent.com/ugc/13052583756685508/22B0338D7E09FB2F021E5DB5BBEFFD170D5E5E1A/",
    "country_code": "ru",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/nevermore.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 12,
    "wins": 8,
    "losses": 4,
    "win_rate": 66.7,
    "avg_kda": 6.1,
    "avg_kills": 7.2,
    "avg_deaths": 2.7,
    "avg_assists": 9,
    "avg_gpm": 746,
    "avg_xpm": 808,
    "signature_heroes": [
      {
        "hero_id": 11,
        "games": 5,
        "wins": 4,
        "win_rate": 80,
        "kda": 8.2
      },
      {
        "hero_id": 21,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 3.4
      },
      {
        "hero_id": 12,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 16
      },
      {
        "hero_id": 67,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 20
      },
      {
        "hero_id": 73,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 6
      }
    ]
  },
  {
    "account_id": 301750126,
    "name": "Mikoto",
    "real_name": "Rafli Fathur Rahman",
    "team_id": 9467224,
    "team_name": "Aurora Gaming",
    "team_tag": "Aurora",
    "team_logo": "https://cdn.steamusercontent.com/ugc/13052583756685508/22B0338D7E09FB2F021E5DB5BBEFFD170D5E5E1A/",
    "country_code": "id",
    "position": 2,
    "position_name": "2号位 · 中单Mid",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/ember_spirit.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 12,
    "wins": 8,
    "losses": 4,
    "win_rate": 66.7,
    "avg_kda": 6.8,
    "avg_kills": 8.7,
    "avg_deaths": 2.7,
    "avg_assists": 9.3,
    "avg_gpm": 664,
    "avg_xpm": 849,
    "signature_heroes": [
      {
        "hero_id": 106,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 6.5
      },
      {
        "hero_id": 25,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 9.3
      },
      {
        "hero_id": 74,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 11.8
      },
      {
        "hero_id": 114,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 9.5
      },
      {
        "hero_id": 13,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.3
      }
    ]
  },
  {
    "account_id": 126842529,
    "name": "Ws`",
    "real_name": "Chung Wei Shen",
    "team_id": 9467224,
    "team_name": "Aurora Gaming",
    "team_tag": "Aurora",
    "team_logo": "https://cdn.steamusercontent.com/ugc/13052583756685508/22B0338D7E09FB2F021E5DB5BBEFFD170D5E5E1A/",
    "country_code": "my",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/undying.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 12,
    "wins": 8,
    "losses": 4,
    "win_rate": 66.7,
    "avg_kda": 5.6,
    "avg_kills": 6.4,
    "avg_deaths": 3.7,
    "avg_assists": 14.3,
    "avg_gpm": 607,
    "avg_xpm": 748,
    "signature_heroes": [
      {
        "hero_id": 85,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 6.2
      },
      {
        "hero_id": 155,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 9.4
      },
      {
        "hero_id": 96,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 4.4
      },
      {
        "hero_id": 2,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.2
      },
      {
        "hero_id": 38,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 25
      }
    ]
  },
  {
    "account_id": 320219866,
    "name": "kaori",
    "real_name": "Oleh Medvedok",
    "team_id": 9467224,
    "team_name": "Aurora Gaming",
    "team_tag": "Aurora",
    "team_logo": "https://cdn.steamusercontent.com/ugc/13052583756685508/22B0338D7E09FB2F021E5DB5BBEFFD170D5E5E1A/",
    "country_code": "ua",
    "position": 4,
    "position_name": "4号位 · 游走Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/jakiro.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 12,
    "wins": 8,
    "losses": 4,
    "win_rate": 66.7,
    "avg_kda": 2.6,
    "avg_kills": 2.5,
    "avg_deaths": 7.1,
    "avg_assists": 16,
    "avg_gpm": 345,
    "avg_xpm": 476,
    "signature_heroes": [
      {
        "hero_id": 64,
        "games": 5,
        "wins": 3,
        "win_rate": 60,
        "kda": 2.2
      },
      {
        "hero_id": 110,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 1.9
      },
      {
        "hero_id": 112,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 4.5
      },
      {
        "hero_id": 37,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 2.4
      },
      {
        "hero_id": 83,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 5.3
      }
    ]
  },
  {
    "account_id": 256156323,
    "name": "Mira",
    "real_name": "Miroslaw",
    "team_id": 9467224,
    "team_name": "Aurora Gaming",
    "team_tag": "Aurora",
    "team_logo": "https://cdn.steamusercontent.com/ugc/13052583756685508/22B0338D7E09FB2F021E5DB5BBEFFD170D5E5E1A/",
    "country_code": "ua",
    "position": 5,
    "position_name": "5号位 · 辅核Hard Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/lion.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 12,
    "wins": 8,
    "losses": 4,
    "win_rate": 66.7,
    "avg_kda": 2.2,
    "avg_kills": 3.1,
    "avg_deaths": 7.8,
    "avg_assists": 14,
    "avg_gpm": 340,
    "avg_xpm": 467,
    "signature_heroes": [
      {
        "hero_id": 26,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 2.8
      },
      {
        "hero_id": 123,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 2
      },
      {
        "hero_id": 86,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 1.8
      },
      {
        "hero_id": 119,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 1.7
      },
      {
        "hero_id": 3,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.9
      }
    ]
  },
  {
    "account_id": 968545762,
    "name": ".",
    "real_name": ".",
    "team_id": 9691969,
    "team_name": "Team Nemesis",
    "team_tag": "NMSS",
    "team_logo": "https://cdn.steamusercontent.com/ugc/16578975333650734744/040492179D9E0E83DA0559848D88CFC17A1EFCAC/",
    "country_code": "pe",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/tiny.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 1,
    "losses": 9,
    "win_rate": 10,
    "avg_kda": 2.3,
    "avg_kills": 5.5,
    "avg_deaths": 6.1,
    "avg_assists": 8.5,
    "avg_gpm": 603,
    "avg_xpm": 647,
    "signature_heroes": [
      {
        "hero_id": 19,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 1.9
      },
      {
        "hero_id": 21,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 3
      },
      {
        "hero_id": 38,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.8
      },
      {
        "hero_id": 56,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.9
      },
      {
        "hero_id": 61,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.8
      }
    ]
  },
  {
    "account_id": 131303632,
    "name": "4naloG",
    "real_name": "João Gabriel Giannini dos Santos",
    "team_id": 9691969,
    "team_name": "Team Nemesis",
    "team_tag": "NMSS",
    "team_logo": "https://cdn.steamusercontent.com/ugc/16578975333650734744/040492179D9E0E83DA0559848D88CFC17A1EFCAC/",
    "country_code": "br",
    "position": 2,
    "position_name": "2号位 · 中单Mid",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/puck.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 1,
    "losses": 9,
    "win_rate": 10,
    "avg_kda": 3.1,
    "avg_kills": 6,
    "avg_deaths": 5.3,
    "avg_assists": 10.4,
    "avg_gpm": 540,
    "avg_xpm": 644,
    "signature_heroes": [
      {
        "hero_id": 13,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.1
      },
      {
        "hero_id": 74,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 6.4
      },
      {
        "hero_id": 107,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 3
      },
      {
        "hero_id": 128,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.4
      },
      {
        "hero_id": 25,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.9
      }
    ]
  },
  {
    "account_id": 100471531,
    "name": "Jabz",
    "real_name": "อนุชา จิระวงศ์",
    "team_id": 9691969,
    "team_name": "Team Nemesis",
    "team_tag": "NMSS",
    "team_logo": "https://cdn.steamusercontent.com/ugc/16578975333650734744/040492179D9E0E83DA0559848D88CFC17A1EFCAC/",
    "country_code": "th",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/enigma.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 1,
    "losses": 9,
    "win_rate": 10,
    "avg_kda": 3,
    "avg_kills": 4.4,
    "avg_deaths": 5.6,
    "avg_assists": 12.4,
    "avg_gpm": 512,
    "avg_xpm": 564,
    "signature_heroes": [
      {
        "hero_id": 33,
        "games": 3,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.9
      },
      {
        "hero_id": 128,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.1
      },
      {
        "hero_id": 23,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.6
      },
      {
        "hero_id": 55,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 5.3
      },
      {
        "hero_id": 77,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.3
      }
    ]
  },
  {
    "account_id": 87063175,
    "name": "LESLÃO",
    "real_name": "Rodrigo Lelis Santos",
    "team_id": 9691969,
    "team_name": "Team Nemesis",
    "team_tag": "NMSS",
    "team_logo": "https://cdn.steamusercontent.com/ugc/16578975333650734744/040492179D9E0E83DA0559848D88CFC17A1EFCAC/",
    "country_code": "br",
    "position": 4,
    "position_name": "4号位 · 游走Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/rattletrap.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 1,
    "losses": 9,
    "win_rate": 10,
    "avg_kda": 2.1,
    "avg_kills": 3.5,
    "avg_deaths": 8.1,
    "avg_assists": 13.6,
    "avg_gpm": 283,
    "avg_xpm": 451,
    "signature_heroes": [
      {
        "hero_id": 51,
        "games": 4,
        "wins": 1,
        "win_rate": 25,
        "kda": 2.1
      },
      {
        "hero_id": 119,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.8
      },
      {
        "hero_id": 79,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.8
      },
      {
        "hero_id": 90,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.2
      },
      {
        "hero_id": 123,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.1
      }
    ]
  },
  {
    "account_id": 81475303,
    "name": "Yamsun",
    "real_name": "Luke Wang",
    "team_id": 9691969,
    "team_name": "Team Nemesis",
    "team_tag": "NMSS",
    "team_logo": "https://cdn.steamusercontent.com/ugc/16578975333650734744/040492179D9E0E83DA0559848D88CFC17A1EFCAC/",
    "country_code": "us",
    "position": 5,
    "position_name": "5号位 · 辅核Hard Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/bane.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 1,
    "losses": 9,
    "win_rate": 10,
    "avg_kda": 1.7,
    "avg_kills": 2.7,
    "avg_deaths": 8.7,
    "avg_assists": 12.4,
    "avg_gpm": 279,
    "avg_xpm": 405,
    "signature_heroes": [
      {
        "hero_id": 3,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 1.4
      },
      {
        "hero_id": 31,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.4
      },
      {
        "hero_id": 87,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.4
      },
      {
        "hero_id": 58,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2
      },
      {
        "hero_id": 110,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.3
      }
    ]
  },
  {
    "account_id": 171262902,
    "name": "watson;,.'",
    "real_name": "Alimzhan Islambekov",
    "team_id": 9823272,
    "team_name": "Team Yandex",
    "team_tag": "TY",
    "team_logo": "https://cdn.steamusercontent.com/ugc/12970505637628494427/B04C3358F4E815ADFC2F8B1B8BE3AB0CE75C8881/",
    "country_code": "kz",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/phantom_lancer.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 17,
    "wins": 14,
    "losses": 3,
    "win_rate": 82.4,
    "avg_kda": 6,
    "avg_kills": 7.7,
    "avg_deaths": 2.5,
    "avg_assists": 7.1,
    "avg_gpm": 754,
    "avg_xpm": 845,
    "signature_heroes": [
      {
        "hero_id": 12,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 5.7
      },
      {
        "hero_id": 145,
        "games": 4,
        "wins": 4,
        "win_rate": 100,
        "kda": 20.3
      },
      {
        "hero_id": 6,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 7
      },
      {
        "hero_id": 11,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 3.6
      },
      {
        "hero_id": 19,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 6
      }
    ]
  },
  {
    "account_id": 56351509,
    "name": "DM",
    "real_name": "Дмитрий Дорохин",
    "team_id": 9823272,
    "team_name": "Team Yandex",
    "team_tag": "TY",
    "team_logo": "https://cdn.steamusercontent.com/ugc/12970505637628494427/B04C3358F4E815ADFC2F8B1B8BE3AB0CE75C8881/",
    "country_code": "ru",
    "position": 2,
    "position_name": "2号位 · 中单Mid",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/centaur.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 17,
    "wins": 14,
    "losses": 3,
    "win_rate": 82.4,
    "avg_kda": 6,
    "avg_kills": 2.6,
    "avg_deaths": 2.6,
    "avg_assists": 13,
    "avg_gpm": 614,
    "avg_xpm": 682,
    "signature_heroes": [
      {
        "hero_id": 96,
        "games": 7,
        "wins": 7,
        "win_rate": 100,
        "kda": 6.4
      },
      {
        "hero_id": 33,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 7.4
      },
      {
        "hero_id": 23,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 6.4
      },
      {
        "hero_id": 2,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 2.9
      },
      {
        "hero_id": 38,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.8
      }
    ]
  },
  {
    "account_id": 312436974,
    "name": "CHIRA_JUNIOR",
    "real_name": "Чирцов Илья",
    "team_id": 9823272,
    "team_name": "Team Yandex",
    "team_tag": "TY",
    "team_logo": "https://cdn.steamusercontent.com/ugc/12970505637628494427/B04C3358F4E815ADFC2F8B1B8BE3AB0CE75C8881/",
    "country_code": "ru",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/slardar.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 17,
    "wins": 14,
    "losses": 3,
    "win_rate": 82.4,
    "avg_kda": 6.6,
    "avg_kills": 8.6,
    "avg_deaths": 2.9,
    "avg_assists": 10.2,
    "avg_gpm": 597,
    "avg_xpm": 734,
    "signature_heroes": [
      {
        "hero_id": 28,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 9.6
      },
      {
        "hero_id": 106,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 4.7
      },
      {
        "hero_id": 74,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 11.6
      },
      {
        "hero_id": 7,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 8.8
      },
      {
        "hero_id": 114,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 4.7
      }
    ]
  },
  {
    "account_id": 103735745,
    "name": "Saksa",
    "real_name": "Мартин Саздов",
    "team_id": 9823272,
    "team_name": "Team Yandex",
    "team_tag": "TY",
    "team_logo": "https://cdn.steamusercontent.com/ugc/12970505637628494427/B04C3358F4E815ADFC2F8B1B8BE3AB0CE75C8881/",
    "country_code": "mk",
    "position": 4,
    "position_name": "4号位 · 游走Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/hoodwink.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 17,
    "wins": 14,
    "losses": 3,
    "win_rate": 82.4,
    "avg_kda": 4.6,
    "avg_kills": 4.4,
    "avg_deaths": 4,
    "avg_assists": 13.8,
    "avg_gpm": 403,
    "avg_xpm": 575,
    "signature_heroes": [
      {
        "hero_id": 123,
        "games": 5,
        "wins": 5,
        "win_rate": 100,
        "kda": 8.9
      },
      {
        "hero_id": 9,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 2.6
      },
      {
        "hero_id": 53,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 6.4
      },
      {
        "hero_id": 90,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 2.7
      },
      {
        "hero_id": 79,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 1.9
      }
    ]
  },
  {
    "account_id": 93817671,
    "name": "Malady",
    "real_name": "Arman Orazbayev",
    "team_id": 9823272,
    "team_name": "Team Yandex",
    "team_tag": "TY",
    "team_logo": "https://cdn.steamusercontent.com/ugc/12970505637628494427/B04C3358F4E815ADFC2F8B1B8BE3AB0CE75C8881/",
    "country_code": "kz",
    "position": 5,
    "position_name": "5号位 · 辅核Hard Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/winter_wyvern.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 17,
    "wins": 14,
    "losses": 3,
    "win_rate": 82.4,
    "avg_kda": 2.9,
    "avg_kills": 2.8,
    "avg_deaths": 5.5,
    "avg_assists": 13.1,
    "avg_gpm": 324,
    "avg_xpm": 501,
    "signature_heroes": [
      {
        "hero_id": 112,
        "games": 5,
        "wins": 5,
        "win_rate": 100,
        "kda": 4.9
      },
      {
        "hero_id": 85,
        "games": 4,
        "wins": 4,
        "win_rate": 100,
        "kda": 2.8
      },
      {
        "hero_id": 30,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 6.4
      },
      {
        "hero_id": 9,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 4
      },
      {
        "hero_id": 51,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      }
    ]
  },
  {
    "account_id": 1044002267,
    "name": "Satanic",
    "real_name": "Alan Gallyamov",
    "team_id": 9824702,
    "team_name": "PVISION",
    "team_tag": "PV",
    "team_logo": "https://cdn.steamusercontent.com/ugc/11751543457229798134/1569CC553CB72963C8EC4C3F807EE50DA925BDC2/",
    "country_code": "ru",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/drow_ranger.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 19,
    "wins": 16,
    "losses": 3,
    "win_rate": 84.2,
    "avg_kda": 7.8,
    "avg_kills": 10.2,
    "avg_deaths": 2.3,
    "avg_assists": 7.7,
    "avg_gpm": 836,
    "avg_xpm": 931,
    "signature_heroes": [
      {
        "hero_id": 6,
        "games": 4,
        "wins": 4,
        "win_rate": 100,
        "kda": 6.4
      },
      {
        "hero_id": 54,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 7.5
      },
      {
        "hero_id": 18,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 35
      },
      {
        "hero_id": 19,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 13.3
      },
      {
        "hero_id": 53,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 6.9
      }
    ]
  },
  {
    "account_id": 106573901,
    "name": "Noone",
    "real_name": "Володимир Міненко",
    "team_id": 9824702,
    "team_name": "PVISION",
    "team_tag": "PV",
    "team_logo": "https://cdn.steamusercontent.com/ugc/11751543457229798134/1569CC553CB72963C8EC4C3F807EE50DA925BDC2/",
    "country_code": "ua",
    "position": 2,
    "position_name": "2号位 · 中单Mid",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/pangolier.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 19,
    "wins": 16,
    "losses": 3,
    "win_rate": 84.2,
    "avg_kda": 9.7,
    "avg_kills": 8.8,
    "avg_deaths": 2.2,
    "avg_assists": 12.1,
    "avg_gpm": 651,
    "avg_xpm": 800,
    "signature_heroes": [
      {
        "hero_id": 120,
        "games": 6,
        "wins": 6,
        "win_rate": 100,
        "kda": 12
      },
      {
        "hero_id": 106,
        "games": 5,
        "wins": 3,
        "win_rate": 60,
        "kda": 8.5
      },
      {
        "hero_id": 13,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 40
      },
      {
        "hero_id": 74,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 10.8
      },
      {
        "hero_id": 107,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 6.9
      }
    ]
  },
  {
    "account_id": 195108598,
    "name": "Noticed",
    "real_name": "Evgeniy Ignatenko",
    "team_id": 9824702,
    "team_name": "PVISION",
    "team_tag": "PV",
    "team_logo": "https://cdn.steamusercontent.com/ugc/11751543457229798134/1569CC553CB72963C8EC4C3F807EE50DA925BDC2/",
    "country_code": "ru",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/beastmaster.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 19,
    "wins": 16,
    "losses": 3,
    "win_rate": 84.2,
    "avg_kda": 12.5,
    "avg_kills": 5.5,
    "avg_deaths": 1.6,
    "avg_assists": 14.9,
    "avg_gpm": 631,
    "avg_xpm": 797,
    "signature_heroes": [
      {
        "hero_id": 38,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 6.5
      },
      {
        "hero_id": 55,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 27.3
      },
      {
        "hero_id": 28,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 22.5
      },
      {
        "hero_id": 60,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 4.7
      },
      {
        "hero_id": 108,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 9.3
      }
    ]
  },
  {
    "account_id": 164199202,
    "name": "9Class",
    "real_name": "Edgar Naltakyan",
    "team_id": 9824702,
    "team_name": "PVISION",
    "team_tag": "PV",
    "team_logo": "https://cdn.steamusercontent.com/ugc/11751543457229798134/1569CC553CB72963C8EC4C3F807EE50DA925BDC2/",
    "country_code": "ru",
    "position": 4,
    "position_name": "4号位 · 游走Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/dark_willow.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 19,
    "wins": 16,
    "losses": 3,
    "win_rate": 84.2,
    "avg_kda": 4.7,
    "avg_kills": 3.5,
    "avg_deaths": 4.1,
    "avg_assists": 15.7,
    "avg_gpm": 375,
    "avg_xpm": 510,
    "signature_heroes": [
      {
        "hero_id": 119,
        "games": 8,
        "wins": 7,
        "win_rate": 87.5,
        "kda": 4.3
      },
      {
        "hero_id": 90,
        "games": 5,
        "wins": 4,
        "win_rate": 80,
        "kda": 5.6
      },
      {
        "hero_id": 107,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 9.5
      },
      {
        "hero_id": 21,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 23
      },
      {
        "hero_id": 86,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 2.2
      }
    ]
  },
  {
    "account_id": 73401082,
    "name": "Dukalis",
    "real_name": "Андрей Куропаткин",
    "team_id": 9824702,
    "team_name": "PVISION",
    "team_tag": "PV",
    "team_logo": "https://cdn.steamusercontent.com/ugc/11751543457229798134/1569CC553CB72963C8EC4C3F807EE50DA925BDC2/",
    "country_code": "ru",
    "position": 5,
    "position_name": "5号位 · 辅核Hard Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/winter_wyvern.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 19,
    "wins": 16,
    "losses": 3,
    "win_rate": 84.2,
    "avg_kda": 4.3,
    "avg_kills": 1.9,
    "avg_deaths": 4.4,
    "avg_assists": 16.7,
    "avg_gpm": 335,
    "avg_xpm": 482,
    "signature_heroes": [
      {
        "hero_id": 112,
        "games": 7,
        "wins": 6,
        "win_rate": 85.7,
        "kda": 5.6
      },
      {
        "hero_id": 123,
        "games": 4,
        "wins": 4,
        "win_rate": 100,
        "kda": 4
      },
      {
        "hero_id": 84,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2.1
      },
      {
        "hero_id": 31,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 3.3
      },
      {
        "hero_id": 51,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 8.3
      }
    ]
  },
  {
    "account_id": 140411011,
    "name": "TraVins",
    "real_name": "Iman Hizbullah",
    "team_id": 9828897,
    "team_name": "REKONIX",
    "team_tag": "RKX",
    "team_logo": "https://cdn.steamusercontent.com/ugc/16170413258693955016/5ABDC787F5CF4BBDD603F15933D9F5B0F8EB0D8A/",
    "country_code": "id",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/gyrocopter.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 2,
    "losses": 8,
    "win_rate": 20,
    "avg_kda": 1.8,
    "avg_kills": 6.1,
    "avg_deaths": 6.5,
    "avg_assists": 5.8,
    "avg_gpm": 676,
    "avg_xpm": 777,
    "signature_heroes": [
      {
        "hero_id": 72,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      },
      {
        "hero_id": 80,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 6
      },
      {
        "hero_id": 6,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.8
      },
      {
        "hero_id": 8,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 15
      },
      {
        "hero_id": 11,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.6
      }
    ]
  },
  {
    "account_id": 181716137,
    "name": "inYourdreaM",
    "real_name": "Muhammad Rizky",
    "team_id": 9828897,
    "team_name": "REKONIX",
    "team_tag": "RKX",
    "team_logo": "https://cdn.steamusercontent.com/ugc/16170413258693955016/5ABDC787F5CF4BBDD603F15933D9F5B0F8EB0D8A/",
    "country_code": "id",
    "position": 2,
    "position_name": "2号位 · 中单Mid",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/storm_spirit.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 2,
    "losses": 8,
    "win_rate": 20,
    "avg_kda": 2.5,
    "avg_kills": 5.8,
    "avg_deaths": 5.5,
    "avg_assists": 7.8,
    "avg_gpm": 537,
    "avg_xpm": 708,
    "signature_heroes": [
      {
        "hero_id": 17,
        "games": 3,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.8
      },
      {
        "hero_id": 38,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 4.1
      },
      {
        "hero_id": 120,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.3
      },
      {
        "hero_id": 13,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.8
      },
      {
        "hero_id": 25,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 3
      }
    ]
  },
  {
    "account_id": 156328257,
    "name": "Fbz",
    "real_name": "Saieful Ilham",
    "team_id": 9828897,
    "team_name": "REKONIX",
    "team_tag": "RKX",
    "team_logo": "https://cdn.steamusercontent.com/ugc/16170413258693955016/5ABDC787F5CF4BBDD603F15933D9F5B0F8EB0D8A/",
    "country_code": "id",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/primal_beast.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 2,
    "losses": 8,
    "win_rate": 20,
    "avg_kda": 2.1,
    "avg_kills": 4.4,
    "avg_deaths": 6.6,
    "avg_assists": 9.4,
    "avg_gpm": 481,
    "avg_xpm": 581,
    "signature_heroes": [
      {
        "hero_id": 137,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.2
      },
      {
        "hero_id": 2,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.4
      },
      {
        "hero_id": 33,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.9
      },
      {
        "hero_id": 47,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.7
      },
      {
        "hero_id": 65,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 4
      }
    ]
  },
  {
    "account_id": 118559150,
    "name": "Varizh",
    "real_name": "Rizki Varizh",
    "team_id": 9828897,
    "team_name": "REKONIX",
    "team_tag": "RKX",
    "team_logo": "https://cdn.steamusercontent.com/ugc/16170413258693955016/5ABDC787F5CF4BBDD603F15933D9F5B0F8EB0D8A/",
    "country_code": "id",
    "position": 4,
    "position_name": "4号位 · 游走Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/crystal_maiden.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 2,
    "losses": 8,
    "win_rate": 20,
    "avg_kda": 1.5,
    "avg_kills": 2.1,
    "avg_deaths": 9.7,
    "avg_assists": 12.7,
    "avg_gpm": 318,
    "avg_xpm": 449,
    "signature_heroes": [
      {
        "hero_id": 5,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.4
      },
      {
        "hero_id": 58,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.8
      },
      {
        "hero_id": 22,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.2
      },
      {
        "hero_id": 31,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 2.3
      },
      {
        "hero_id": 33,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      }
    ]
  },
  {
    "account_id": 155447692,
    "name": "dalul",
    "real_name": "abdalla putra afemi",
    "team_id": 9828897,
    "team_name": "REKONIX",
    "team_tag": "RKX",
    "team_logo": "https://cdn.steamusercontent.com/ugc/16170413258693955016/5ABDC787F5CF4BBDD603F15933D9F5B0F8EB0D8A/",
    "country_code": "id",
    "position": 5,
    "position_name": "5号位 · 辅核Hard Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/techies.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 2,
    "losses": 8,
    "win_rate": 20,
    "avg_kda": 1.8,
    "avg_kills": 3.5,
    "avg_deaths": 9.1,
    "avg_assists": 12.9,
    "avg_gpm": 310,
    "avg_xpm": 457,
    "signature_heroes": [
      {
        "hero_id": 105,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.4
      },
      {
        "hero_id": 21,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 5
      },
      {
        "hero_id": 65,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.3
      },
      {
        "hero_id": 86,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.1
      },
      {
        "hero_id": 100,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      }
    ]
  },
  {
    "account_id": 879017980,
    "name": "DarkLord^",
    "real_name": "Michael Blinov",
    "team_id": 9895247,
    "team_name": "Rune Eaters",
    "team_tag": "RE",
    "team_logo": "https://cdn.steamusercontent.com/ugc/11845515088670662060/69AF28B666A859915784A1FF3C77F23E29057C3F/",
    "country_code": "ru",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/tiny.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 17,
    "wins": 9,
    "losses": 8,
    "win_rate": 52.9,
    "avg_kda": 3.5,
    "avg_kills": 6.5,
    "avg_deaths": 4.6,
    "avg_assists": 9.9,
    "avg_gpm": 676,
    "avg_xpm": 820,
    "signature_heroes": [
      {
        "hero_id": 19,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 5.8
      },
      {
        "hero_id": 21,
        "games": 3,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.7
      },
      {
        "hero_id": 11,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 4.7
      },
      {
        "hero_id": 54,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 4.1
      },
      {
        "hero_id": 6,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 5.3
      }
    ]
  },
  {
    "account_id": 115651292,
    "name": "Copy",
    "real_name": "Philipp Bühler",
    "team_id": 9895247,
    "team_name": "Rune Eaters",
    "team_tag": "RE",
    "team_logo": "https://cdn.steamusercontent.com/ugc/11845515088670662060/69AF28B666A859915784A1FF3C77F23E29057C3F/",
    "country_code": "de",
    "position": 2,
    "position_name": "2号位 · 中单Mid",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/puck.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 17,
    "wins": 9,
    "losses": 8,
    "win_rate": 52.9,
    "avg_kda": 4.6,
    "avg_kills": 7.3,
    "avg_deaths": 4.1,
    "avg_assists": 11.2,
    "avg_gpm": 638,
    "avg_xpm": 857,
    "signature_heroes": [
      {
        "hero_id": 13,
        "games": 5,
        "wins": 3,
        "win_rate": 60,
        "kda": 5.4
      },
      {
        "hero_id": 106,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 9.4
      },
      {
        "hero_id": 28,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 4.7
      },
      {
        "hero_id": 107,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 2.3
      },
      {
        "hero_id": 38,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2
      }
    ]
  },
  {
    "account_id": 203351055,
    "name": "Malik",
    "real_name": "Абдималик Сайлау",
    "team_id": 9895247,
    "team_name": "Rune Eaters",
    "team_tag": "RE",
    "team_logo": "https://cdn.steamusercontent.com/ugc/11845515088670662060/69AF28B666A859915784A1FF3C77F23E29057C3F/",
    "country_code": "kz",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/snapfire.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 17,
    "wins": 9,
    "losses": 8,
    "win_rate": 52.9,
    "avg_kda": 4.9,
    "avg_kills": 7.1,
    "avg_deaths": 4.5,
    "avg_assists": 14.9,
    "avg_gpm": 631,
    "avg_xpm": 802,
    "signature_heroes": [
      {
        "hero_id": 128,
        "games": 5,
        "wins": 3,
        "win_rate": 60,
        "kda": 4.4
      },
      {
        "hero_id": 69,
        "games": 4,
        "wins": 1,
        "win_rate": 25,
        "kda": 3.8
      },
      {
        "hero_id": 2,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2
      },
      {
        "hero_id": 38,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 10.8
      },
      {
        "hero_id": 55,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 18
      }
    ]
  },
  {
    "account_id": 230487729,
    "name": "Ekki",
    "real_name": "Marcel Hołowienko",
    "team_id": 9895247,
    "team_name": "Rune Eaters",
    "team_tag": "RE",
    "team_logo": "https://cdn.steamusercontent.com/ugc/11845515088670662060/69AF28B666A859915784A1FF3C77F23E29057C3F/",
    "country_code": "pl",
    "position": 4,
    "position_name": "4号位 · 游走Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/hoodwink.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 17,
    "wins": 9,
    "losses": 8,
    "win_rate": 52.9,
    "avg_kda": 2.4,
    "avg_kills": 4.1,
    "avg_deaths": 8.1,
    "avg_assists": 15.1,
    "avg_gpm": 409,
    "avg_xpm": 553,
    "signature_heroes": [
      {
        "hero_id": 123,
        "games": 5,
        "wins": 3,
        "win_rate": 60,
        "kda": 3.9
      },
      {
        "hero_id": 65,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 1.6
      },
      {
        "hero_id": 9,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3.1
      },
      {
        "hero_id": 53,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 1.9
      },
      {
        "hero_id": 86,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 1.7
      }
    ]
  },
  {
    "account_id": 1202267677,
    "name": "aik",
    "real_name": "Alim Bespayev",
    "team_id": 9895247,
    "team_name": "Rune Eaters",
    "team_tag": "RE",
    "team_logo": "https://cdn.steamusercontent.com/ugc/11845515088670662060/69AF28B666A859915784A1FF3C77F23E29057C3F/",
    "country_code": "kz",
    "position": 5,
    "position_name": "5号位 · 辅核Hard Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/lich.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 17,
    "wins": 9,
    "losses": 8,
    "win_rate": 52.9,
    "avg_kda": 2,
    "avg_kills": 3.6,
    "avg_deaths": 9.1,
    "avg_assists": 15,
    "avg_gpm": 340,
    "avg_xpm": 509,
    "signature_heroes": [
      {
        "hero_id": 31,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 1.8
      },
      {
        "hero_id": 51,
        "games": 3,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.4
      },
      {
        "hero_id": 85,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 2.5
      },
      {
        "hero_id": 131,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 4.4
      },
      {
        "hero_id": 3,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2.1
      }
    ]
  },
  {
    "account_id": 97658618,
    "name": "Timado",
    "real_name": "Enzo Gianoli O'Connor",
    "team_id": 9895392,
    "team_name": "Virtus.pro",
    "team_tag": "VP",
    "team_logo": "https://cdn.steamusercontent.com/ugc/13061694558372404982/7AC363D410AC6F2F4B016EE7D73B7C266D0113F9/",
    "country_code": "pe",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/nevermore.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 13,
    "wins": 6,
    "losses": 7,
    "win_rate": 46.2,
    "avg_kda": 5.7,
    "avg_kills": 9.6,
    "avg_deaths": 2.8,
    "avg_assists": 6.5,
    "avg_gpm": 756,
    "avg_xpm": 898,
    "signature_heroes": [
      {
        "hero_id": 11,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 6.3
      },
      {
        "hero_id": 19,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.2
      },
      {
        "hero_id": 6,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.8
      },
      {
        "hero_id": 18,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 13
      },
      {
        "hero_id": 21,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 14
      }
    ]
  },
  {
    "account_id": 154715080,
    "name": "Abed",
    "real_name": "Abed Azel L. Yusop",
    "team_id": 9895392,
    "team_name": "Virtus.pro",
    "team_tag": "VP",
    "team_logo": "https://cdn.steamusercontent.com/ugc/13061694558372404982/7AC363D410AC6F2F4B016EE7D73B7C266D0113F9/",
    "country_code": "ph",
    "position": 2,
    "position_name": "2号位 · 中单Mid",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/earth_spirit.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 13,
    "wins": 6,
    "losses": 7,
    "win_rate": 46.2,
    "avg_kda": 4.7,
    "avg_kills": 4.5,
    "avg_deaths": 3.4,
    "avg_assists": 11.5,
    "avg_gpm": 609,
    "avg_xpm": 781,
    "signature_heroes": [
      {
        "hero_id": 107,
        "games": 5,
        "wins": 2,
        "win_rate": 40,
        "kda": 4.3
      },
      {
        "hero_id": 120,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 2.6
      },
      {
        "hero_id": 28,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 11.3
      },
      {
        "hero_id": 13,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 6
      },
      {
        "hero_id": 17,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 4.3
      }
    ]
  },
  {
    "account_id": 126212866,
    "name": "SabeRLighT",
    "real_name": "Jonáš Volek",
    "team_id": 9895392,
    "team_name": "Virtus.pro",
    "team_tag": "VP",
    "team_logo": "https://cdn.steamusercontent.com/ugc/13061694558372404982/7AC363D410AC6F2F4B016EE7D73B7C266D0113F9/",
    "country_code": "cz",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/dark_seer.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 13,
    "wins": 6,
    "losses": 7,
    "win_rate": 46.2,
    "avg_kda": 3,
    "avg_kills": 4.4,
    "avg_deaths": 5.8,
    "avg_assists": 12.8,
    "avg_gpm": 570,
    "avg_xpm": 681,
    "signature_heroes": [
      {
        "hero_id": 55,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 4.2
      },
      {
        "hero_id": 96,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 3.4
      },
      {
        "hero_id": 155,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2.4
      },
      {
        "hero_id": 2,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.1
      },
      {
        "hero_id": 38,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3
      }
    ]
  },
  {
    "account_id": 241884166,
    "name": "Hellscream",
    "real_name": "Kirill Lagutik",
    "team_id": 9895392,
    "team_name": "Virtus.pro",
    "team_tag": "VP",
    "team_logo": "https://cdn.steamusercontent.com/ugc/13061694558372404982/7AC363D410AC6F2F4B016EE7D73B7C266D0113F9/",
    "country_code": "by",
    "position": 4,
    "position_name": "4号位 · 游走Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/rattletrap.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 13,
    "wins": 6,
    "losses": 7,
    "win_rate": 46.2,
    "avg_kda": 2.9,
    "avg_kills": 2.8,
    "avg_deaths": 5.7,
    "avg_assists": 13.5,
    "avg_gpm": 336,
    "avg_xpm": 466,
    "signature_heroes": [
      {
        "hero_id": 51,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 2.9
      },
      {
        "hero_id": 119,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 2.7
      },
      {
        "hero_id": 86,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 1.9
      },
      {
        "hero_id": 107,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.4
      },
      {
        "hero_id": 90,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 9
      }
    ]
  },
  {
    "account_id": 94155156,
    "name": "Fly",
    "real_name": "טל אייזיק",
    "team_id": 9895392,
    "team_name": "Virtus.pro",
    "team_tag": "VP",
    "team_logo": "https://cdn.steamusercontent.com/ugc/13061694558372404982/7AC363D410AC6F2F4B016EE7D73B7C266D0113F9/",
    "country_code": "il",
    "position": 5,
    "position_name": "5号位 · 辅核Hard Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/winter_wyvern.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 13,
    "wins": 6,
    "losses": 7,
    "win_rate": 46.2,
    "avg_kda": 1.8,
    "avg_kills": 2.2,
    "avg_deaths": 7.8,
    "avg_assists": 12,
    "avg_gpm": 320,
    "avg_xpm": 457,
    "signature_heroes": [
      {
        "hero_id": 112,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 1.4
      },
      {
        "hero_id": 131,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 2.2
      },
      {
        "hero_id": 3,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 1.8
      },
      {
        "hero_id": 64,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 2.8
      },
      {
        "hero_id": 51,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.1
      }
    ]
  },
  {
    "account_id": 206642367,
    "name": "Ghost",
    "real_name": "Daniel Chan",
    "team_id": 9964962,
    "team_name": "GamerLegion",
    "team_tag": "GL",
    "team_logo": "https://cdn.steamusercontent.com/ugc/13245379764580870318/1048428BEFAC87EC1C64E15706A4758A173B5BFB/",
    "country_code": "my",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/nevermore.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 3,
    "losses": 7,
    "win_rate": 30,
    "avg_kda": 4.5,
    "avg_kills": 12.2,
    "avg_deaths": 4.6,
    "avg_assists": 8.5,
    "avg_gpm": 767,
    "avg_xpm": 950,
    "signature_heroes": [
      {
        "hero_id": 11,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 3.3
      },
      {
        "hero_id": 36,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 4.5
      },
      {
        "hero_id": 6,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 4.4
      },
      {
        "hero_id": 21,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 28
      },
      {
        "hero_id": 53,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 10.8
      }
    ]
  },
  {
    "account_id": 154974246,
    "name": "RCY",
    "real_name": "Francis Fundemera",
    "team_id": 9964962,
    "team_name": "GamerLegion",
    "team_tag": "GL",
    "team_logo": "https://cdn.steamusercontent.com/ugc/13245379764580870318/1048428BEFAC87EC1C64E15706A4758A173B5BFB/",
    "country_code": "us",
    "position": 2,
    "position_name": "2号位 · 中单Mid",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/earth_spirit.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 3,
    "losses": 7,
    "win_rate": 30,
    "avg_kda": 4.3,
    "avg_kills": 5.9,
    "avg_deaths": 4.8,
    "avg_assists": 14.6,
    "avg_gpm": 628,
    "avg_xpm": 753,
    "signature_heroes": [
      {
        "hero_id": 107,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 4.5
      },
      {
        "hero_id": 47,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.4
      },
      {
        "hero_id": 155,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 18.5
      },
      {
        "hero_id": 23,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.8
      },
      {
        "hero_id": 74,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 5
      }
    ]
  },
  {
    "account_id": 160119017,
    "name": "Fayde",
    "real_name": "Victor Zuev",
    "team_id": 9964962,
    "team_name": "GamerLegion",
    "team_tag": "GL",
    "team_logo": "https://cdn.steamusercontent.com/ugc/13245379764580870318/1048428BEFAC87EC1C64E15706A4758A173B5BFB/",
    "country_code": "us",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/axe.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 3,
    "losses": 7,
    "win_rate": 30,
    "avg_kda": 3.5,
    "avg_kills": 4.9,
    "avg_deaths": 5.5,
    "avg_assists": 14.5,
    "avg_gpm": 549,
    "avg_xpm": 681,
    "signature_heroes": [
      {
        "hero_id": 2,
        "games": 3,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.4
      },
      {
        "hero_id": 33,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.4
      },
      {
        "hero_id": 77,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 54
      },
      {
        "hero_id": 60,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2
      },
      {
        "hero_id": 69,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 14.3
      }
    ]
  },
  {
    "account_id": 191362875,
    "name": "Speeed",
    "real_name": "Paul Bocchicchio ",
    "team_id": 9964962,
    "team_name": "GamerLegion",
    "team_tag": "GL",
    "team_logo": "https://cdn.steamusercontent.com/ugc/13245379764580870318/1048428BEFAC87EC1C64E15706A4758A173B5BFB/",
    "country_code": "us",
    "position": 4,
    "position_name": "4号位 · 游走Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/winter_wyvern.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 3,
    "losses": 7,
    "win_rate": 30,
    "avg_kda": 2.8,
    "avg_kills": 2.8,
    "avg_deaths": 6.8,
    "avg_assists": 15.9,
    "avg_gpm": 338,
    "avg_xpm": 480,
    "signature_heroes": [
      {
        "hero_id": 112,
        "games": 4,
        "wins": 1,
        "win_rate": 25,
        "kda": 2.5
      },
      {
        "hero_id": 31,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.9
      },
      {
        "hero_id": 3,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 5.8
      },
      {
        "hero_id": 75,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.3
      },
      {
        "hero_id": 83,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 8
      }
    ]
  },
  {
    "account_id": 90423751,
    "name": "Bignum",
    "real_name": "Данило Шеховцов",
    "team_id": 9964962,
    "team_name": "GamerLegion",
    "team_tag": "GL",
    "team_logo": "https://cdn.steamusercontent.com/ugc/13245379764580870318/1048428BEFAC87EC1C64E15706A4758A173B5BFB/",
    "country_code": "ua",
    "position": 5,
    "position_name": "5号位 · 辅核Hard Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/dark_willow.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 3,
    "losses": 7,
    "win_rate": 30,
    "avg_kda": 2.8,
    "avg_kills": 3.4,
    "avg_deaths": 6.9,
    "avg_assists": 15.8,
    "avg_gpm": 326,
    "avg_xpm": 492,
    "signature_heroes": [
      {
        "hero_id": 119,
        "games": 8,
        "wins": 2,
        "win_rate": 25,
        "kda": 2.6
      },
      {
        "hero_id": 26,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 4.8
      },
      {
        "hero_id": 90,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3
      }
    ]
  },
  {
    "account_id": 458287006,
    "name": "x123",
    "real_name": "Altanginj Bilguun",
    "team_id": 10019843,
    "team_name": "Inner Circle x Insanity",
    "team_tag": "ICxI",
    "team_logo": "https://cdn.steamusercontent.com/ugc/9964979241844276783/64DDB27F8A50FEA6869CFD8392ED29CE674E26C1/",
    "country_code": "mn",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/drow_ranger.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 0,
    "losses": 10,
    "win_rate": 0,
    "avg_kda": 2.1,
    "avg_kills": 4.6,
    "avg_deaths": 4.2,
    "avg_assists": 4.3,
    "avg_gpm": 597,
    "avg_xpm": 671,
    "signature_heroes": [
      {
        "hero_id": 6,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.7
      },
      {
        "hero_id": 38,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.8
      },
      {
        "hero_id": 145,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.3
      },
      {
        "hero_id": 11,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.7
      },
      {
        "hero_id": 18,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.3
      }
    ]
  },
  {
    "account_id": 262476000,
    "name": "Stojkov",
    "real_name": "Igor Stojkov",
    "team_id": 10019843,
    "team_name": "Inner Circle x Insanity",
    "team_tag": "ICxI",
    "team_logo": "https://cdn.steamusercontent.com/ugc/9964979241844276783/64DDB27F8A50FEA6869CFD8392ED29CE674E26C1/",
    "country_code": "mk",
    "position": 2,
    "position_name": "2号位 · 中单Mid",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/puck.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 0,
    "losses": 10,
    "win_rate": 0,
    "avg_kda": 2.7,
    "avg_kills": 3.8,
    "avg_deaths": 3.8,
    "avg_assists": 6.3,
    "avg_gpm": 525,
    "avg_xpm": 621,
    "signature_heroes": [
      {
        "hero_id": 13,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 4
      },
      {
        "hero_id": 17,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.8
      },
      {
        "hero_id": 25,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.5
      },
      {
        "hero_id": 39,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2
      },
      {
        "hero_id": 74,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 5.8
      }
    ]
  },
  {
    "account_id": 117514269,
    "name": "laise",
    "real_name": "Владислав Лайс",
    "team_id": 10019843,
    "team_name": "Inner Circle x Insanity",
    "team_tag": "ICxI",
    "team_logo": "https://cdn.steamusercontent.com/ugc/9964979241844276783/64DDB27F8A50FEA6869CFD8392ED29CE674E26C1/",
    "country_code": "ua",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/enigma.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 0,
    "losses": 10,
    "win_rate": 0,
    "avg_kda": 1.8,
    "avg_kills": 3.5,
    "avg_deaths": 5,
    "avg_assists": 5.3,
    "avg_gpm": 509,
    "avg_xpm": 586,
    "signature_heroes": [
      {
        "hero_id": 33,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.9
      },
      {
        "hero_id": 108,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.2
      },
      {
        "hero_id": 2,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.3
      },
      {
        "hero_id": 28,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.5
      },
      {
        "hero_id": 69,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0
      }
    ]
  },
  {
    "account_id": 1172719712,
    "name": "Fernans",
    "real_name": "Кочетков Владислав Андрійович",
    "team_id": 10019843,
    "team_name": "Inner Circle x Insanity",
    "team_tag": "ICxI",
    "team_logo": "https://cdn.steamusercontent.com/ugc/9964979241844276783/64DDB27F8A50FEA6869CFD8392ED29CE674E26C1/",
    "country_code": "ua",
    "position": 4,
    "position_name": "4号位 · 游走Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/hoodwink.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 0,
    "losses": 10,
    "win_rate": 0,
    "avg_kda": 1.5,
    "avg_kills": 2.5,
    "avg_deaths": 6.5,
    "avg_assists": 7.5,
    "avg_gpm": 284,
    "avg_xpm": 358,
    "signature_heroes": [
      {
        "hero_id": 123,
        "games": 5,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.8
      },
      {
        "hero_id": 100,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.2
      },
      {
        "hero_id": 21,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 4.5
      },
      {
        "hero_id": 51,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.9
      },
      {
        "hero_id": 128,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.8
      }
    ]
  },
  {
    "account_id": 196400041,
    "name": "Se",
    "real_name": "Tugstur Dashzevge",
    "team_id": 10019843,
    "team_name": "Inner Circle x Insanity",
    "team_tag": "ICxI",
    "team_logo": "https://cdn.steamusercontent.com/ugc/9964979241844276783/64DDB27F8A50FEA6869CFD8392ED29CE674E26C1/",
    "country_code": "mn",
    "position": 5,
    "position_name": "5号位 · 辅核Hard Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/enchantress.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 0,
    "losses": 10,
    "win_rate": 0,
    "avg_kda": 1.2,
    "avg_kills": 1.1,
    "avg_deaths": 6.9,
    "avg_assists": 7.2,
    "avg_gpm": 247,
    "avg_xpm": 344,
    "signature_heroes": [
      {
        "hero_id": 58,
        "games": 4,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.4
      },
      {
        "hero_id": 51,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.7
      },
      {
        "hero_id": 2,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.1
      },
      {
        "hero_id": 100,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.5
      },
      {
        "hero_id": 112,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      }
    ]
  },
  {
    "account_id": 111620041,
    "name": "SumaiL",
    "real_name": "سید سمائل حسن",
    "team_id": 10136357,
    "team_name": "Nigma Galaxy",
    "team_tag": "NGX",
    "team_logo": "https://cdn.steamusercontent.com/ugc/16959999218725724364/1D334B91A52606CA3E0027832D6F646E2A094391/",
    "country_code": "pk",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/alchemist.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 12,
    "wins": 9,
    "losses": 3,
    "win_rate": 75,
    "avg_kda": 6.3,
    "avg_kills": 8.4,
    "avg_deaths": 3,
    "avg_assists": 10.4,
    "avg_gpm": 777,
    "avg_xpm": 835,
    "signature_heroes": [
      {
        "hero_id": 73,
        "games": 4,
        "wins": 4,
        "win_rate": 100,
        "kda": 9
      },
      {
        "hero_id": 21,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 5.1
      },
      {
        "hero_id": 19,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 5.6
      },
      {
        "hero_id": 11,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 15
      },
      {
        "hero_id": 74,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.7
      }
    ]
  },
  {
    "account_id": 210053851,
    "name": "Lorenof",
    "real_name": "Артём Мельник",
    "team_id": 10136357,
    "team_name": "Nigma Galaxy",
    "team_tag": "NGX",
    "team_logo": "https://cdn.steamusercontent.com/ugc/16959999218725724364/1D334B91A52606CA3E0027832D6F646E2A094391/",
    "country_code": "ua",
    "position": 2,
    "position_name": "2号位 · 中单Mid",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/necrolyte.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 12,
    "wins": 9,
    "losses": 3,
    "win_rate": 75,
    "avg_kda": 8.4,
    "avg_kills": 7.8,
    "avg_deaths": 2.3,
    "avg_assists": 11.2,
    "avg_gpm": 710,
    "avg_xpm": 884,
    "signature_heroes": [
      {
        "hero_id": 36,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 24
      },
      {
        "hero_id": 47,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3.2
      },
      {
        "hero_id": 106,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 6.3
      },
      {
        "hero_id": 13,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 6.5
      },
      {
        "hero_id": 17,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 5.8
      }
    ]
  },
  {
    "account_id": 138880576,
    "name": "Davai Lama",
    "real_name": "Cedric Alexander Deckmyn",
    "team_id": 10136357,
    "team_name": "Nigma Galaxy",
    "team_tag": "NGX",
    "team_logo": "https://cdn.steamusercontent.com/ugc/16959999218725724364/1D334B91A52606CA3E0027832D6F646E2A094391/",
    "country_code": "be",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/lycan.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 12,
    "wins": 9,
    "losses": 3,
    "win_rate": 75,
    "avg_kda": 4.6,
    "avg_kills": 5,
    "avg_deaths": 4.2,
    "avg_assists": 14.3,
    "avg_gpm": 662,
    "avg_xpm": 741,
    "signature_heroes": [
      {
        "hero_id": 77,
        "games": 5,
        "wins": 4,
        "win_rate": 80,
        "kda": 8
      },
      {
        "hero_id": 55,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2.1
      },
      {
        "hero_id": 36,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 2.8
      },
      {
        "hero_id": 69,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 5.5
      },
      {
        "hero_id": 98,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.4
      }
    ]
  },
  {
    "account_id": 101356886,
    "name": "GH",
    "real_name": "مارون مرهج",
    "team_id": 10136357,
    "team_name": "Nigma Galaxy",
    "team_tag": "NGX",
    "team_logo": "https://cdn.steamusercontent.com/ugc/16959999218725724364/1D334B91A52606CA3E0027832D6F646E2A094391/",
    "country_code": "lb",
    "position": 4,
    "position_name": "4号位 · 游走Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/bane.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 12,
    "wins": 9,
    "losses": 3,
    "win_rate": 75,
    "avg_kda": 3,
    "avg_kills": 2.6,
    "avg_deaths": 5.7,
    "avg_assists": 14.3,
    "avg_gpm": 356,
    "avg_xpm": 489,
    "signature_heroes": [
      {
        "hero_id": 3,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 1.7
      },
      {
        "hero_id": 50,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 5.7
      },
      {
        "hero_id": 90,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 9.3
      },
      {
        "hero_id": 91,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 11
      },
      {
        "hero_id": 100,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 1.8
      }
    ]
  },
  {
    "account_id": 152168157,
    "name": "OmaR",
    "real_name": "Omar Moughrabi",
    "team_id": 10136357,
    "team_name": "Nigma Galaxy",
    "team_tag": "NGX",
    "team_logo": "https://cdn.steamusercontent.com/ugc/16959999218725724364/1D334B91A52606CA3E0027832D6F646E2A094391/",
    "country_code": "lb",
    "position": 5,
    "position_name": "5号位 · 辅核Hard Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/hoodwink.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 12,
    "wins": 9,
    "losses": 3,
    "win_rate": 75,
    "avg_kda": 3.8,
    "avg_kills": 4,
    "avg_deaths": 5,
    "avg_assists": 15.2,
    "avg_gpm": 337,
    "avg_xpm": 529,
    "signature_heroes": [
      {
        "hero_id": 123,
        "games": 9,
        "wins": 6,
        "win_rate": 66.7,
        "kda": 3.4
      },
      {
        "hero_id": 21,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 4.2
      },
      {
        "hero_id": 51,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 4.8
      },
      {
        "hero_id": 131,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 21
      }
    ]
  },
  {
    "account_id": 177203952,
    "name": "Yuma",
    "real_name": "Yuma Benjamin Langlet Muckenhirn",
    "team_id": 10150538,
    "team_name": "LGD Gaming",
    "team_tag": "LGD",
    "team_logo": "https://cdn.steamusercontent.com/ugc/10055782735581672481/2B2BCEA9CC05286D7164E4548A2EB64CDBC77F31/",
    "country_code": "ni",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/necrolyte.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 14,
    "wins": 7,
    "losses": 7,
    "win_rate": 50,
    "avg_kda": 5,
    "avg_kills": 7.7,
    "avg_deaths": 2.9,
    "avg_assists": 6.4,
    "avg_gpm": 723,
    "avg_xpm": 824,
    "signature_heroes": [
      {
        "hero_id": 36,
        "games": 4,
        "wins": 3,
        "win_rate": 75,
        "kda": 9.8
      },
      {
        "hero_id": 80,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 4.6
      },
      {
        "hero_id": 6,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.9
      },
      {
        "hero_id": 56,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 2.3
      },
      {
        "hero_id": 70,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 24
      }
    ]
  },
  {
    "account_id": 1026694469,
    "name": "osito",
    "real_name": "santiago olivos aguero gustavo ",
    "team_id": 10150538,
    "team_name": "LGD Gaming",
    "team_tag": "LGD",
    "team_logo": "https://cdn.steamusercontent.com/ugc/10055782735581672481/2B2BCEA9CC05286D7164E4548A2EB64CDBC77F31/",
    "country_code": "pe",
    "position": 2,
    "position_name": "2号位 · 中单Mid",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/storm_spirit.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 14,
    "wins": 7,
    "losses": 7,
    "win_rate": 50,
    "avg_kda": 3.2,
    "avg_kills": 5.1,
    "avg_deaths": 4.6,
    "avg_assists": 9.7,
    "avg_gpm": 656,
    "avg_xpm": 776,
    "signature_heroes": [
      {
        "hero_id": 17,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 4.4
      },
      {
        "hero_id": 13,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 2
      },
      {
        "hero_id": 19,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 6.4
      },
      {
        "hero_id": 59,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 12.5
      },
      {
        "hero_id": 36,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.6
      }
    ]
  },
  {
    "account_id": 292921272,
    "name": "Wisper",
    "real_name": "Adrián Céspedes Dobles",
    "team_id": 10150538,
    "team_name": "LGD Gaming",
    "team_tag": "LGD",
    "team_logo": "https://cdn.steamusercontent.com/ugc/10055782735581672481/2B2BCEA9CC05286D7164E4548A2EB64CDBC77F31/",
    "country_code": "bo",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/antimage.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 14,
    "wins": 7,
    "losses": 7,
    "win_rate": 50,
    "avg_kda": 3.1,
    "avg_kills": 6.3,
    "avg_deaths": 4.8,
    "avg_assists": 8.7,
    "avg_gpm": 649,
    "avg_xpm": 807,
    "signature_heroes": [
      {
        "hero_id": 155,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 3.5
      },
      {
        "hero_id": 33,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 3.4
      },
      {
        "hero_id": 128,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2.8
      },
      {
        "hero_id": 14,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 4.5
      },
      {
        "hero_id": 38,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.2
      }
    ]
  },
  {
    "account_id": 105045291,
    "name": "Thiolicor",
    "real_name": "Thiago de Oliveira Cordeiro",
    "team_id": 10150538,
    "team_name": "LGD Gaming",
    "team_tag": "LGD",
    "team_logo": "https://cdn.steamusercontent.com/ugc/10055782735581672481/2B2BCEA9CC05286D7164E4548A2EB64CDBC77F31/",
    "country_code": "br",
    "position": 4,
    "position_name": "4号位 · 游走Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/rattletrap.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 14,
    "wins": 7,
    "losses": 7,
    "win_rate": 50,
    "avg_kda": 2.1,
    "avg_kills": 2.9,
    "avg_deaths": 7.6,
    "avg_assists": 13.4,
    "avg_gpm": 349,
    "avg_xpm": 468,
    "signature_heroes": [
      {
        "hero_id": 51,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 1.8
      },
      {
        "hero_id": 121,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 2
      },
      {
        "hero_id": 123,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 2.4
      },
      {
        "hero_id": 90,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 1.9
      },
      {
        "hero_id": 105,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 1.3
      }
    ]
  },
  {
    "account_id": 81306398,
    "name": "KJ",
    "real_name": "Matheus Diniz",
    "team_id": 10150538,
    "team_name": "LGD Gaming",
    "team_tag": "LGD",
    "team_logo": "https://cdn.steamusercontent.com/ugc/10055782735581672481/2B2BCEA9CC05286D7164E4548A2EB64CDBC77F31/",
    "country_code": "br",
    "position": 5,
    "position_name": "5号位 · 辅核Hard Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/rattletrap.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 14,
    "wins": 7,
    "losses": 7,
    "win_rate": 50,
    "avg_kda": 1.4,
    "avg_kills": 1.4,
    "avg_deaths": 9.3,
    "avg_assists": 12,
    "avg_gpm": 293,
    "avg_xpm": 414,
    "signature_heroes": [
      {
        "hero_id": 51,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 1.2
      },
      {
        "hero_id": 3,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 2.1
      },
      {
        "hero_id": 40,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.6
      },
      {
        "hero_id": 58,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.2
      },
      {
        "hero_id": 87,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 1.6
      }
    ]
  },
  {
    "account_id": 320017600,
    "name": "ssnovv1",
    "real_name": "Kondrashov Ilya",
    "team_id": 10182299,
    "team_name": "L1GA TEAM",
    "team_tag": "L1GA",
    "team_logo": "https://cdn.steamusercontent.com/ugc/12840375036858410683/946851F493233AE9BF459B56784400C08A069893/",
    "country_code": "ru",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/drow_ranger.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 1,
    "losses": 9,
    "win_rate": 10,
    "avg_kda": 2,
    "avg_kills": 3,
    "avg_deaths": 3.6,
    "avg_assists": 4.2,
    "avg_gpm": 682,
    "avg_xpm": 753,
    "signature_heroes": [
      {
        "hero_id": 6,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.7
      },
      {
        "hero_id": 11,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.2
      },
      {
        "hero_id": 54,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.3
      },
      {
        "hero_id": 8,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.5
      },
      {
        "hero_id": 72,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.8
      }
    ]
  },
  {
    "account_id": 140251702,
    "name": "Mirage`",
    "real_name": "Miras Mutanov",
    "team_id": 10182299,
    "team_name": "L1GA TEAM",
    "team_tag": "L1GA",
    "team_logo": "https://cdn.steamusercontent.com/ugc/12840375036858410683/946851F493233AE9BF459B56784400C08A069893/",
    "country_code": "kz",
    "position": 2,
    "position_name": "2号位 · 中单Mid",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/ember_spirit.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 1,
    "losses": 9,
    "win_rate": 10,
    "avg_kda": 2.1,
    "avg_kills": 4.6,
    "avg_deaths": 5,
    "avg_assists": 6.1,
    "avg_gpm": 530,
    "avg_xpm": 603,
    "signature_heroes": [
      {
        "hero_id": 106,
        "games": 6,
        "wins": 1,
        "win_rate": 16.7,
        "kda": 2.7
      },
      {
        "hero_id": 47,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.2
      },
      {
        "hero_id": 74,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2
      },
      {
        "hero_id": 107,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.3
      },
      {
        "hero_id": 126,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.7
      }
    ]
  },
  {
    "account_id": 92487440,
    "name": "Fraser ",
    "real_name": "German Ivan",
    "team_id": 10182299,
    "team_name": "L1GA TEAM",
    "team_tag": "L1GA",
    "team_logo": "https://cdn.steamusercontent.com/ugc/12840375036858410683/946851F493233AE9BF459B56784400C08A069893/",
    "country_code": "ru",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/axe.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 1,
    "losses": 9,
    "win_rate": 10,
    "avg_kda": 1.6,
    "avg_kills": 2.7,
    "avg_deaths": 5.5,
    "avg_assists": 6.2,
    "avg_gpm": 514,
    "avg_xpm": 589,
    "signature_heroes": [
      {
        "hero_id": 2,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.1
      },
      {
        "hero_id": 108,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      },
      {
        "hero_id": 29,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.2
      },
      {
        "hero_id": 38,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2
      },
      {
        "hero_id": 55,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 19
      }
    ]
  },
  {
    "account_id": 123787715,
    "name": "RESPECT",
    "real_name": "Egor Prokurat",
    "team_id": 10182299,
    "team_name": "L1GA TEAM",
    "team_tag": "L1GA",
    "team_logo": "https://cdn.steamusercontent.com/ugc/12840375036858410683/946851F493233AE9BF459B56784400C08A069893/",
    "country_code": "by",
    "position": 4,
    "position_name": "4号位 · 游走Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/ringmaster.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 1,
    "losses": 9,
    "win_rate": 10,
    "avg_kda": 1.3,
    "avg_kills": 1.6,
    "avg_deaths": 7.5,
    "avg_assists": 8.2,
    "avg_gpm": 277,
    "avg_xpm": 340,
    "signature_heroes": [
      {
        "hero_id": 131,
        "games": 5,
        "wins": 1,
        "win_rate": 20,
        "kda": 1.6
      },
      {
        "hero_id": 3,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.9
      },
      {
        "hero_id": 58,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.2
      },
      {
        "hero_id": 85,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.2
      },
      {
        "hero_id": 121,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.5
      }
    ]
  },
  {
    "account_id": 111030315,
    "name": "Zayac",
    "real_name": "Бакыт Эмилжанов",
    "team_id": 10182299,
    "team_name": "L1GA TEAM",
    "team_tag": "L1GA",
    "team_logo": "https://cdn.steamusercontent.com/ugc/12840375036858410683/946851F493233AE9BF459B56784400C08A069893/",
    "country_code": "kg",
    "position": 5,
    "position_name": "5号位 · 辅核Hard Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/earth_spirit.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 1,
    "losses": 9,
    "win_rate": 10,
    "avg_kda": 1.2,
    "avg_kills": 2,
    "avg_deaths": 8.5,
    "avg_assists": 8.5,
    "avg_gpm": 270,
    "avg_xpm": 341,
    "signature_heroes": [
      {
        "hero_id": 107,
        "games": 4,
        "wins": 1,
        "win_rate": 25,
        "kda": 1.7
      },
      {
        "hero_id": 51,
        "games": 3,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.9
      },
      {
        "hero_id": 3,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.3
      },
      {
        "hero_id": 119,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.6
      },
      {
        "hero_id": 123,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.3
      }
    ]
  },
  {
    "account_id": 363758022,
    "name": "Wits",
    "real_name": "Héctor Max Orozco Alza",
    "team_id": 10182309,
    "team_name": "PTime",
    "team_tag": "PT",
    "team_logo": "https://cdn.steamusercontent.com/ugc/11500438161201190376/E39F14A796FD1B573A0DFBF774B134837FC1D13A/",
    "country_code": "pe",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/nevermore.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 4,
    "losses": 6,
    "win_rate": 40,
    "avg_kda": 5.7,
    "avg_kills": 9.1,
    "avg_deaths": 2.9,
    "avg_assists": 7.5,
    "avg_gpm": 731,
    "avg_xpm": 769,
    "signature_heroes": [
      {
        "hero_id": 11,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 6.7
      },
      {
        "hero_id": 56,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 11
      },
      {
        "hero_id": 6,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 3
      },
      {
        "hero_id": 19,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 11.5
      },
      {
        "hero_id": 53,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.9
      }
    ]
  },
  {
    "account_id": 352545711,
    "name": "DarkMago♥",
    "real_name": "Herrera Martínez Oswaldo Gonzalo",
    "team_id": 10182309,
    "team_name": "PTime",
    "team_tag": "PT",
    "team_logo": "https://cdn.steamusercontent.com/ugc/11500438161201190376/E39F14A796FD1B573A0DFBF774B134837FC1D13A/",
    "country_code": "pe",
    "position": 2,
    "position_name": "2号位 · 中单Mid",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/earth_spirit.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 4,
    "losses": 6,
    "win_rate": 40,
    "avg_kda": 4.5,
    "avg_kills": 6.8,
    "avg_deaths": 3.7,
    "avg_assists": 9.7,
    "avg_gpm": 650,
    "avg_xpm": 831,
    "signature_heroes": [
      {
        "hero_id": 107,
        "games": 4,
        "wins": 2,
        "win_rate": 50,
        "kda": 5.8
      },
      {
        "hero_id": 36,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 7.9
      },
      {
        "hero_id": 28,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.9
      },
      {
        "hero_id": 17,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.8
      }
    ]
  },
  {
    "account_id": 252737052,
    "name": "^",
    "real_name": "^",
    "team_id": 10182309,
    "team_name": "PTime",
    "team_tag": "PT",
    "team_logo": "https://cdn.steamusercontent.com/ugc/11500438161201190376/E39F14A796FD1B573A0DFBF774B134837FC1D13A/",
    "country_code": "pe",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/enigma.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 4,
    "losses": 6,
    "win_rate": 40,
    "avg_kda": 3.5,
    "avg_kills": 4.8,
    "avg_deaths": 4.9,
    "avg_assists": 12.5,
    "avg_gpm": 536,
    "avg_xpm": 634,
    "signature_heroes": [
      {
        "hero_id": 33,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 47
      },
      {
        "hero_id": 47,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.2
      },
      {
        "hero_id": 69,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.5
      },
      {
        "hero_id": 65,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 14
      },
      {
        "hero_id": 78,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2
      }
    ]
  },
  {
    "account_id": 1031547092,
    "name": "elmisho ",
    "real_name": "Yelsthin Brayan Verde Hurtado",
    "team_id": 10182309,
    "team_name": "PTime",
    "team_tag": "PT",
    "team_logo": "https://cdn.steamusercontent.com/ugc/11500438161201190376/E39F14A796FD1B573A0DFBF774B134837FC1D13A/",
    "country_code": "pe",
    "position": 4,
    "position_name": "4号位 · 游走Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/hoodwink.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 4,
    "losses": 6,
    "win_rate": 40,
    "avg_kda": 2.7,
    "avg_kills": 3.9,
    "avg_deaths": 6,
    "avg_assists": 12.4,
    "avg_gpm": 346,
    "avg_xpm": 492,
    "signature_heroes": [
      {
        "hero_id": 123,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 3.9
      },
      {
        "hero_id": 2,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2.2
      },
      {
        "hero_id": 111,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3.4
      },
      {
        "hero_id": 65,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 0.6
      },
      {
        "hero_id": 83,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 3
      }
    ]
  },
  {
    "account_id": 157989498,
    "name": "Scofield:?KAT",
    "real_name": "Elvis De la Cruz Peña",
    "team_id": 10182309,
    "team_name": "PTime",
    "team_tag": "PT",
    "team_logo": "https://cdn.steamusercontent.com/ugc/11500438161201190376/E39F14A796FD1B573A0DFBF774B134837FC1D13A/",
    "country_code": "pe",
    "position": 5,
    "position_name": "5号位 · 辅核Hard Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/nyx_assassin.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 10,
    "wins": 4,
    "losses": 6,
    "win_rate": 40,
    "avg_kda": 3,
    "avg_kills": 2.4,
    "avg_deaths": 6.4,
    "avg_assists": 16.6,
    "avg_gpm": 306,
    "avg_xpm": 454,
    "signature_heroes": [
      {
        "hero_id": 88,
        "games": 2,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.5
      },
      {
        "hero_id": 100,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3.7
      },
      {
        "hero_id": 26,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.7
      },
      {
        "hero_id": 51,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 8
      },
      {
        "hero_id": 85,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 6.2
      }
    ]
  },
  {
    "account_id": 331855530,
    "name": "Pure",
    "real_name": "Ivan Moskalenko",
    "team_id": 10182357,
    "team_name": "1w",
    "team_tag": "1w",
    "team_logo": "https://cdn.steamusercontent.com/ugc/10678669599334676082/E48827F4A163D4D02F817EA3C32166D5F1D5FC98/",
    "country_code": "ru",
    "position": 1,
    "position_name": "1号位 · 核心Carry",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/drow_ranger.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 13,
    "wins": 8,
    "losses": 5,
    "win_rate": 61.5,
    "avg_kda": 3.9,
    "avg_kills": 8.6,
    "avg_deaths": 4.5,
    "avg_assists": 8.8,
    "avg_gpm": 776,
    "avg_xpm": 899,
    "signature_heroes": [
      {
        "hero_id": 6,
        "games": 5,
        "wins": 3,
        "win_rate": 60,
        "kda": 4.2
      },
      {
        "hero_id": 46,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 31
      },
      {
        "hero_id": 80,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3.2
      },
      {
        "hero_id": 145,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 3.4
      },
      {
        "hero_id": 67,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 2.1
      }
    ]
  },
  {
    "account_id": 93618577,
    "name": "bzm",
    "real_name": "Bozhidar Bogdanov",
    "team_id": 10182357,
    "team_name": "1w",
    "team_tag": "1w",
    "team_logo": "https://cdn.steamusercontent.com/ugc/10678669599334676082/E48827F4A163D4D02F817EA3C32166D5F1D5FC98/",
    "country_code": "bg",
    "position": 2,
    "position_name": "2号位 · 中单Mid",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/earth_spirit.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 13,
    "wins": 8,
    "losses": 5,
    "win_rate": 61.5,
    "avg_kda": 5.3,
    "avg_kills": 8.6,
    "avg_deaths": 4.2,
    "avg_assists": 13.4,
    "avg_gpm": 701,
    "avg_xpm": 877,
    "signature_heroes": [
      {
        "hero_id": 107,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 2.6
      },
      {
        "hero_id": 74,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 11
      },
      {
        "hero_id": 106,
        "games": 2,
        "wins": 2,
        "win_rate": 100,
        "kda": 7.2
      },
      {
        "hero_id": 7,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 10.7
      },
      {
        "hero_id": 9,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 3.3
      }
    ]
  },
  {
    "account_id": 86698277,
    "name": "33",
    "real_name": "נטע שפירא",
    "team_id": 10182357,
    "team_name": "1w",
    "team_tag": "1w",
    "team_logo": "https://cdn.steamusercontent.com/ugc/10678669599334676082/E48827F4A163D4D02F817EA3C32166D5F1D5FC98/",
    "country_code": "il",
    "position": 3,
    "position_name": "3号位 · 劣单Offlane",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/centaur.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 13,
    "wins": 8,
    "losses": 5,
    "win_rate": 61.5,
    "avg_kda": 5.1,
    "avg_kills": 6.7,
    "avg_deaths": 3.9,
    "avg_assists": 13.2,
    "avg_gpm": 631,
    "avg_xpm": 764,
    "signature_heroes": [
      {
        "hero_id": 96,
        "games": 4,
        "wins": 4,
        "win_rate": 100,
        "kda": 16.5
      },
      {
        "hero_id": 2,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 3.6
      },
      {
        "hero_id": 155,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 3.6
      },
      {
        "hero_id": 55,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1
      },
      {
        "hero_id": 60,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 21
      }
    ]
  },
  {
    "account_id": 346412363,
    "name": "Ari",
    "real_name": "Matthew Walker",
    "team_id": 10182357,
    "team_name": "1w",
    "team_tag": "1w",
    "team_logo": "https://cdn.steamusercontent.com/ugc/10678669599334676082/E48827F4A163D4D02F817EA3C32166D5F1D5FC98/",
    "country_code": "gb",
    "position": 4,
    "position_name": "4号位 · 游走Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/windrunner.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 13,
    "wins": 8,
    "losses": 5,
    "win_rate": 61.5,
    "avg_kda": 3.6,
    "avg_kills": 3.2,
    "avg_deaths": 5.6,
    "avg_assists": 17.2,
    "avg_gpm": 359,
    "avg_xpm": 513,
    "signature_heroes": [
      {
        "hero_id": 21,
        "games": 6,
        "wins": 4,
        "win_rate": 66.7,
        "kda": 4.4
      },
      {
        "hero_id": 90,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 2.6
      },
      {
        "hero_id": 119,
        "games": 3,
        "wins": 1,
        "win_rate": 33.3,
        "kda": 2.6
      },
      {
        "hero_id": 123,
        "games": 1,
        "wins": 1,
        "win_rate": 100,
        "kda": 6.8
      }
    ]
  },
  {
    "account_id": 136829091,
    "name": "Whitemon",
    "real_name": "Matthew Filemon",
    "team_id": 10182357,
    "team_name": "1w",
    "team_tag": "1w",
    "team_logo": "https://cdn.steamusercontent.com/ugc/10678669599334676082/E48827F4A163D4D02F817EA3C32166D5F1D5FC98/",
    "country_code": "id",
    "position": 5,
    "position_name": "5号位 · 辅核Hard Support",
    "avatar": "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/bane.png",
    "is_ti2026": false,
    "ti_seed": "EWC 2026 · 沙特利雅得邀请战队",
    "total_games": 13,
    "wins": 8,
    "losses": 5,
    "win_rate": 61.5,
    "avg_kda": 2.4,
    "avg_kills": 3.1,
    "avg_deaths": 7.5,
    "avg_assists": 15.1,
    "avg_gpm": 330,
    "avg_xpm": 465,
    "signature_heroes": [
      {
        "hero_id": 3,
        "games": 3,
        "wins": 3,
        "win_rate": 100,
        "kda": 3.3
      },
      {
        "hero_id": 100,
        "games": 3,
        "wins": 2,
        "win_rate": 66.7,
        "kda": 3.1
      },
      {
        "hero_id": 31,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 2.3
      },
      {
        "hero_id": 131,
        "games": 2,
        "wins": 1,
        "win_rate": 50,
        "kda": 1.5
      },
      {
        "hero_id": 51,
        "games": 1,
        "wins": 0,
        "win_rate": 0,
        "kda": 1.3
      }
    ]
  }
];
