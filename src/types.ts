export interface Friend {
  id: string;
  name: string;
}

export interface Hero {
  id: number;
  name: string;
  localized_name: string;
  primary_attr: string;
  attack_type: string;
  roles: string[];
  img: string;
  icon: string;
  base_health: number;
  base_mana: number;
}

export interface HeroStats extends Hero {
  pro_win: number;
  pro_pick: number;
  hero_id: number;
  "1_pick": number;
  "1_win": number;
  "2_pick": number;
  "2_win": number;
  "3_pick": number;
  "3_win": number;
  "4_pick": number;
  "4_win": number;
  "5_pick": number;
  "5_win": number;
  "6_pick": number;
  "6_win": number;
  "7_pick": number;
  "7_win": number;
  "8_pick": number;
  "8_win": number;
}

export interface Match {
  match_id: number;
  player_slot: number;
  radiant_win: boolean;
  duration: number;
  game_mode: number;
  lobby_type: number;
  hero_id: number;
  start_time: number;
  version: number | null;
  kills: number;
  deaths: number;
  assists: number;
  skill: number | null;
  average_rank: number | null;
  leaver_status: number;
  party_size: number | null;
  lane: number | null;
  lane_role: number | null;
  stratz_lane?: string | null;
  stratz_role?: string | null;
  hero_variant?: number | null;
  gold_per_min?: number;
  xp_per_min?: number;
  last_hits?: number;
  denies?: number;
  hero_damage?: number;
  tower_damage?: number;
  hero_healing?: number;
}

export interface WL {
  win: number;
  lose: number;
}

export interface MatchDetail extends Match {
  players: PlayerDetail[];
  patch: number;
  region: number;
}

export interface PlayerDetail {
  account_id: number;
  personaname: string;
  hero_id: number;
  kills: number;
  deaths: number;
  assists: number;
  last_hits: number;
  denies: number;
  gold_per_min: number;
  xp_per_min: number;
  level: number;
  item_0: number;
  item_1: number;
  item_2: number;
  item_3: number;
  item_4: number;
  item_5: number;
  item_neutral: number;
  backpack_0: number;
  backpack_1: number;
  backpack_2: number;
  ability_upgrades_arr: number[];
  win: number;
  total_gold: number;
  total_xp: number;
  isRadiant: boolean;
  hero_damage: number;
  hero_healing: number;
}

export interface SquadPeer {
  id: string;
  name: string;
  personaname: string;
  avatar: string | null;
  avatarfull: string | null;
  last_played: number | null;
  with_games: number;
  with_win: number;
  with_loss: number;
  win_rate: number;
  against_games: number;
  against_win: number;
  has_data: boolean;
  is_external?: boolean;
}

export interface DuoMatch {
  match_id: number;
  player_slot: number;
  radiant_win: boolean;
  is_win: boolean;
  duration: number;
  game_mode: number;
  lobby_type: number;
  start_time: number;
  p1_hero_id: number;
  p1_kills: number;
  p1_deaths: number;
  p1_assists: number;
  p2_hero_id: number | null;
  p2_kills?: number | null;
  p2_deaths?: number | null;
  p2_assists?: number | null;
}

export interface DuoSynergyData {
  player1: Friend;
  player2: Friend;
  games: number;
  win: number;
  lose: number;
  winRate: number;
  limit?: number;
  offset?: number;
  hasMore?: boolean;
  matches: DuoMatch[];
}
