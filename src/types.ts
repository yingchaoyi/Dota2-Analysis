/**
 * @file types.ts
 * @description Dota 2 战队数据分析平台核心数据模型与 TypeScript 接口定义
 * 包含战队成员、英雄数据、比赛明细、选手战绩、视野与眼位数据、双人默契度等类型声明
 */

/**
 * 战队预设好友 / 选手基础信息
 */
export interface Friend {
  /** 选手 Steam 32位数字 Account ID (字符串形式) */
  id: string;
  /** 战队内部或自定义昵称 (如 "比卡超", "忙哥") */
  name: string;
  isPro?: boolean;
  teamTag?: string;
  teamName?: string;
  positionName?: string;
  avatar?: string;
  countryCode?: string;
  realName?: string;
  tiSeed?: string;
}

/**
 * Dota 2 英雄基础配置与静态属性接口
 */
export interface Hero {
  /** 英雄数字 ID (如 1: 敌法师, 14: 帕吉) */
  id: number;
  /** 英雄英文内部代号 (如 "npc_dota_hero_antimage") */
  name: string;
  /** 英雄本地化英文显示名 (如 "Anti-Mage") */
  localized_name: string;
  /** 主属性 ('str' 力量 | 'agi' 敏捷 | 'int' 智力 | 'all' 全才) */
  primary_attr: string;
  /** 攻击类型 ('Melee' 近战 | 'Ranged' 远程) */
  attack_type: string;
  /** 官方定位标签 (如 ['Carry', 'Escape', 'Nuker']) */
  roles: string[];
  /** 英雄横版高清立绘相对路径 */
  img: string;
  /** 英雄头像小图标相对路径 */
  icon: string;
  /** 基础生命值 */
  base_health: number;
  /** 基础魔法值 */
  base_mana: number;
}

/**
 * 英雄全天梯/职业比赛综合胜率与出场统计
 */
export interface HeroStats extends Hero {
  /** 职业比赛胜场数 */
  pro_win: number;
  /** 职业比赛被选场次 */
  pro_pick: number;
  /** 英雄数字 ID (兼容 OpenDota hero_id 字段) */
  hero_id: number;
  /** 先锋分段 (Tier 1) 选取次数 */
  "1_pick": number;
  /** 先锋分段 (Tier 1) 获胜次数 */
  "1_win": number;
  /** 卫士分段 (Tier 2) 选取次数 */
  "2_pick": number;
  /** 卫士分段 (Tier 2) 获胜次数 */
  "2_win": number;
  /** 中军分段 (Tier 3) 选取次数 */
  "3_pick": number;
  /** 中军分段 (Tier 3) 获胜次数 */
  "3_win": number;
  /** 统帅分段 (Tier 4) 选取次数 */
  "4_pick": number;
  /** 统帅分段 (Tier 4) 获胜次数 */
  "4_win": number;
  /** 传奇分段 (Tier 5) 选取次数 */
  "5_pick": number;
  /** 传奇分段 (Tier 5) 获胜次数 */
  "5_win": number;
  /** 万古流芳分段 (Tier 6) 选取次数 */
  "6_pick": number;
  /** 万古流芳分段 (Tier 6) 获胜次数 */
  "6_win": number;
  /** 超凡入圣分段 (Tier 7) 选取次数 */
  "7_pick": number;
  /** 超凡入圣分段 (Tier 7) 获胜次数 */
  "7_win": number;
  /** 冠绝一世分段 (Tier 8) 选取次数 */
  "8_pick": number;
  /** 冠绝一世分段 (Tier 8) 获胜次数 */
  "8_win": number;
}

/**
 * 单场比赛简要数据（用于比赛列表、近期战绩等）
 */
export interface Match {
  /** 比赛唯一数字 ID (如 8965811702) */
  match_id: number;
  /** 玩家槽位编号 (0-4 为天辉，128-132 为夜魇) */
  player_slot: number;
  /** 是否天辉方获胜 (true: 天辉胜, false: 夜魇胜) */
  radiant_win: boolean;
  /** 比赛时长 (单位: 秒) */
  duration: number;
  /** 游戏模式编号 (22: 全选模式, 23: 快速模式等) */
  game_mode: number;
  /** 房间类型编号 (7: 天梯排位, 0: 普通匹配等) */
  lobby_type: number;
  /** 本场使用的英雄数字 ID */
  hero_id: number;
  /** 比赛开始时间戳 (Unix 秒) */
  start_time: number;
  /** 录像解析版本号 (null 表示未深度解析) */
  version: number | null;
  /** 击杀数 */
  kills: number;
  /** 阵亡数 */
  deaths: number;
  /** 助攻数 */
  assists: number;
  /** 技能分段 (1: 常规, 2: 高阶, 3: 顶尖) */
  skill: number | null;
  /** 本场平均段位积分 (如 54 代表传奇4星) */
  average_rank: number | null;
  /** 离线/逃跑状态码 (0: 正常打完, 1+: 强退) */
  leaver_status: number;
  /** 组队开黑人数 (如 1: 单排, 2: 双排, 5: 五黑) */
  party_size: number | null;
  /** 分路代号 (1: 优势路, 2: 中路, 3: 劣势路, 4: 打野, 5: 游走) */
  lane: number | null;
  /** 分路角色代号 (1: 核心, 2: 辅助, 3: 劣后) */
  lane_role: number | null;
  /** Stratz 平台识别的分路名称 (可选) */
  stratz_lane?: string | null;
  /** Stratz 平台识别的位置角色 (可选) */
  stratz_role?: string | null;
  /** 英雄命石/变体代号 (可选) */
  hero_variant?: number | null;
  /** 每分钟金钱 (GPM) */
  gold_per_min?: number;
  /** 每分钟经验 (XPM) */
  xp_per_min?: number;
  /** 全场正补数 */
  last_hits?: number;
  /** 全场反补数 */
  denies?: number;
  /** 英雄造成的总伤害 */
  hero_damage?: number;
  /** 建筑/防御塔伤害 */
  tower_damage?: number;
  /** 英雄总治疗量 */
  hero_healing?: number;
}

/**
 * 胜负场次统计接口
 */
export interface WL {
  /** 胜场 */
  win: number;
  /** 负场 */
  lose: number;
}

/**
 * 单场比赛完整深度明细接口（包含全部 10 名选手数据、版本、地区）
 */
export interface MatchDetail extends Partial<Match> {
  /** 比赛唯一数字 ID */
  match_id: number;
  /** 是否天辉方获胜 */
  radiant_win: boolean;
  /** 比赛时长 (秒) */
  duration: number;
  /** 比赛开始时间戳 */
  start_time: number;
  /** 参赛全部 10 名选手的深度战绩数据 */
  players: PlayerDetail[];
  /** 游戏补丁版本编号 (如 56) */
  patch?: number;
  /** 比赛服务器地区编号 (如 2: US West, 15: China) */
  region?: number;
  /** 天辉比分 */
  radiant_score?: number;
  /** 夜魇比分 */
  dire_score?: number;
  /** 比赛经济领先曲线 (正数代表天辉领先，负数代表夜魇领先) */
  radiant_gold_adv?: number[];
  /** 比赛经验领先曲线 (正数代表天辉领先，负数代表夜魇领先) */
  radiant_xp_adv?: number[];
  /** 天辉战队信息 */
  radiant_team?: {
    team_id?: number;
    name?: string;
    tag?: string;
    logo_url?: string;
  };
  /** 夜魇战队信息 */
  dire_team?: {
    team_id?: number;
    name?: string;
    tag?: string;
    logo_url?: string;
  };
  /** 是否由于回放损坏导致部分高级战报缺失（仅保留真实比分与选手基础数据） */
  is_replay_corrupted?: boolean;
}

/**
 * 单场比赛中单名选手的深度详细战绩
 */
export interface PlayerDetail {
  /** 是否由于回放损坏导致部分高级战报缺失 */
  is_replay_corrupted?: boolean;
  /** 选手 Steam 32位数字 Account ID (0 或未绑定表示匿名) */
  account_id: number;
  /** 选手主显示名称 (优先官方比赛 ID，如 Yatoro) */
  personaname: string;
  /** 战队/职业官方认证比赛 ID (如 Yatoro) */
  name?: string;
  /** 职业官方比赛名称 (如 Yatoro) */
  pro_name?: string;
  /** Steam 社区真实账号昵称 (如 征夷大将軍) */
  steam_persona?: string;
  /** 选手真实姓名 (如 Ilya Mulyarchuk) */
  real_name?: string;
  /** 所用英雄数字 ID */
  hero_id: number;
  /** 击杀数 */
  kills: number;
  /** 阵亡数 */
  deaths: number;
  /** 助攻数 */
  assists: number;
  /** 全场正补数 */
  last_hits: number;
  /** 全场反补数 */
  denies: number;
  /** 每分钟金钱 (GPM) */
  gold_per_min: number;
  /** 每分钟经验 (XPM) */
  xp_per_min: number;
  /** 终局英雄等级 (1-30) */
  level: number;
  /** 终局净资产 (Net Worth) */
  net_worth?: number;
  /** 选手槽位编号 (0-4 为天辉, 128-132 为夜魇) */
  player_slot?: number;
  /** 开黑组队队伍识别代号 (相同数字代表同一开黑队伍) */
  party_id?: number | null;
  /** 开黑队伍总人数 (1 为单排, 2 为双排, 5 为五黑) */
  party_size?: number | null;
  /** 物品栏 0 号格装备 ID */
  item_0: number;
  /** 物品栏 1 号格装备 ID */
  item_1: number;
  /** 物品栏 2 号格装备 ID */
  item_2: number;
  /** 物品栏 3 号格装备 ID */
  item_3: number;
  /** 物品栏 4 号格装备 ID */
  item_4: number;
  /** 物品栏 5 号格装备 ID */
  item_5: number;
  /** 中立装备槽物品 ID */
  item_neutral: number;
  /** 背包 0 号格物品 ID */
  backpack_0: number;
  /** 背包 1 号格物品 ID */
  backpack_1: number;
  /** 背包 2 号格物品 ID */
  backpack_2: number;
  /** 技能升级时间序列 (技能 ID 数组) */
  ability_upgrades_arr: number[];
  /** 胜负结果 (1: 胜利, 0: 失败) */
  win: number;
  /** 本场累计获取的总金钱 */
  total_gold: number;
  /** 本场累计获取的总经验 */
  total_xp: number;
  /** 是否属于天辉阵营 (true: 天辉, false: 夜魇) */
  isRadiant: boolean;
  /** 对敌方英雄造成的伤害总量 */
  hero_damage: number;
  /** 对防御塔造成的伤害总量 */
  tower_damage?: number;
  /** 对友方英雄的治疗量 */
  hero_healing: number;
  /** 承受伤害统计 (按来源记录的字典或总承受值) */
  damage_taken?: Record<string, number> | number;
  /** 是否拥有阿哈利姆神杖 (1: 已拥有) */
  aghanims_scepter?: number;
  /** 是否拥有阿哈利姆魔晶 (1: 已拥有) */
  aghanims_shard?: number;
  /** 是否吞噬过月之银标 (1: 已吞噬) */
  moonshard?: number;
  /** 永久增益效果记录 (如吃A杖、肉山掉落等) */
  permanent_buffs?: Array<{ permanent_buff: number; stack_count: number; grant_time: number }>;
  /** 附加召唤物/副单位装备 (如德鲁伊小熊 spirit_bear) */
  additional_units?: Array<{
    unitname: string;
    item_0?: number;
    item_1?: number;
    item_2?: number;
    item_3?: number;
    item_4?: number;
    item_5?: number;
    backpack_0?: number;
    backpack_1?: number;
    backpack_2?: number;
    item_neutral?: number;
    item_neutral2?: number;
  }>;
  
  // ----- 辅助物资与视野投入 (Support & Wards) -----
  /** 购买假眼 (侦查守卫) 数量 */
  purchase_ward_observer?: number;
  /** 购买真眼 (岗哨守卫) 数量 */
  purchase_ward_sentry?: number;
  /** 购买显影之尘数量 */
  purchase_dust?: number;
  /** 购买诡计之雾数量 */
  purchase_smoke_of_deceit?: number;
  /** 购买真视宝石数量 */
  purchase_gem?: number;
  /** 购买回城卷轴数量 */
  purchase_tpscroll?: number;
  /** 道具购买总览字典 (key 为道具代号，value 为购买总数) */
  purchase?: Record<string, number>;
  /** 放置假眼总数 */
  obs_placed?: number;
  /** 放置真眼总数 */
  sen_placed?: number;
  /** 假眼放置时间与坐标日志序列 (用于计算存活时长与热力图) */
  obs_log?: Array<{ time: number; key?: string; ehandle?: number; [key: string]: any }>;
  /** 假眼离场/被排/过期日志序列 */
  obs_left_log?: Array<{ time: number; key?: string; ehandle?: number; attackername?: string; [key: string]: any }>;
  /** 真眼放置时间与坐标日志序列 */
  sen_log?: Array<{ time: number; key?: string; ehandle?: number; [key: string]: any }>;
  /** 真眼离场/被排/过期日志序列 */
  sen_left_log?: Array<{ time: number; key?: string; ehandle?: number; [key: string]: any }>;
  /** 成功拆除的敌方假眼数量 */
  observer_wards_destroyed?: number;
  /** 成功拆除的敌方真眼数量 */
  sentry_wards_destroyed?: number;
  /** 摧毁守卫总计数 */
  ward_destruction_count?: number;
  /** 击杀假眼统计 (兼容 OpenDota observer_kills 字段) */
  observer_kills?: number;
  /** 击杀真眼统计 (兼容 OpenDota sentry_kills 字段) */
  sentry_kills?: number;
  /** 成功拉野/堆野营地次数 */
  camps_stacked?: number;
  /** 成功堆叠的野怪总只数 */
  creeps_stacked?: number;

  // ----- 分路与前10分钟发育曲线 (CS & Laning) -----
  /** 每分钟累计正补数时间序列数组 (如 index 10 为 10 分钟正补) */
  lh_t?: number[];
  /** 每分钟累计反补数时间序列数组 (如 index 10 为 10 分钟反补) */
  dn_t?: number[];
  /** 每分钟累计经济时间序列数组 (如 index 10 为 10 分钟经济) */
  gold_t?: number[];
  /** 每分钟累计经验时间序列数组 (如 index 10 为 10 分钟经验) */
  xp_t?: number[];
  /** 判定分路 (1: 优势路, 2: 中路, 3: 劣势路, 4: 打野, 5: 游走) */
  lane?: number | null;
  /** 判定分路角色 (1: 核心, 2: 辅助, 3: 劣后) */
  lane_role?: number | null;
  /** 对线发育效率原始值 */
  lane_efficiency?: number;
  /** 对线期补刀效率百分比 (基于前 10 分钟兵线总兵数计算) */
  lane_efficiency_pct?: number;

  // ----- 神符拾取统计 (Runes) -----
  /** 拾取神符总数 */
  rune_pickups?: number;
  /** 各类型神符拾取次数统计字典 */
  runes?: Record<string, number>;
  /** 神符拾取时间日志序列 */
  runes_log?: Array<{ time: number; key: string | number }>;

  // ----- 击杀与死伤明细 (Kill breakdown) -----
  /** 击杀目标字典 (key 为被击杀英雄名称，value 为击杀次数) */
  killed?: Record<string, number>;
  /** 击杀者字典 (key 为击杀本选手的敌方英雄名称，value 为被杀次数) */
  killed_by?: Record<string, number>;
  /** 击杀发生时间与开雾状态日志 */
  kills_log?: Array<{ time: number; key: string; smoke?: boolean }>;
  /** 平台基准能力百分位数据 (如 GPM、KPM 等在同英雄玩家中的百分位) */
  benchmarks?: Record<string, { raw: number; pct: number }>;
}

/**
 * 战队成员 / 好友同行分析对象（用于队友胜率面板）
 */
export interface SquadPeer {
  /** 选手 Steam 32位数字 Account ID (字符串) */
  id: string;
  /** 战队内部设定名字 */
  name: string;
  /** Steam 社区昵称 */
  personaname: string;
  /** Steam 头像小图 */
  avatar: string | null;
  /** Steam 头像高清大图 */
  avatarfull: string | null;
  /** 最近一次同局对战的时间戳 (Unix 秒) */
  last_played: number | null;
  /** 作为队友共同出战的总场次 */
  with_games: number;
  /** 作为队友共同出战的获胜场次 */
  with_win: number;
  /** 作为队友共同出战的失败场次 */
  with_loss: number;
  /** 队友胜率百分比 (0-100) */
  win_rate: number;
  /** 作为对手相遇的总场次 */
  against_games: number;
  /** 作为对手相遇时本方获胜的场次 */
  against_win: number;
  /** 是否存在有效对战历史数据 */
  has_data: boolean;
  /** 是否属于非预设外围好友 */
  is_external?: boolean;
}

/**
 * 双人默契对战单局概要信息
 */
export interface DuoMatch {
  /** 比赛唯一 ID */
  match_id: number;
  /** 选手 1 的槽位编号 */
  player_slot: number;
  /** 天辉是否获胜 */
  radiant_win: boolean;
  /** 该局双人组是否取胜 */
  is_win: boolean;
  /** 比赛时长 (秒) */
  duration: number;
  /** 游戏模式代号 */
  game_mode: number;
  /** 房间类型代号 */
  lobby_type: number;
  /** 比赛开始时间戳 (Unix 秒) */
  start_time: number;
  /** 选手 1 使用的英雄 ID */
  p1_hero_id: number;
  /** 选手 1 击杀数 */
  p1_kills: number;
  /** 选手 1 阵亡数 */
  p1_deaths: number;
  /** 选手 1 助攻数 */
  p1_assists: number;
  /** 选手 2 使用的英雄 ID (若在同一队) */
  p2_hero_id: number | null;
  /** 选手 2 击杀数 */
  p2_kills?: number | null;
  /** 选手 2 阵亡数 */
  p2_deaths?: number | null;
  /** 选手 2 助攻数 */
  p2_assists?: number | null;
}

/**
 * 战队双人开黑默契度统计聚合数据
 */
export interface DuoSynergyData {
  /** 选手 1 信息 */
  player1: Friend;
  /** 选手 2 信息 */
  player2: Friend;
  /** 共同出战总局数 */
  games: number;
  /** 共同获胜局数 */
  win: number;
  /** 共同失利局数 */
  lose: number;
  /** 共同出战胜率 (0-100) */
  winRate: number;
  /** 分页请求单页限制数 */
  limit?: number;
  /** 分页请求偏移量 */
  offset?: number;
  /** 是否存在更多历史对局 */
  hasMore?: boolean;
  /** 共同出战的比赛列表明细 */
  matches: DuoMatch[];
}

/**
 * S-Tier 顶级职业赛事定义 (与 TI2026 同级别)
 */
export interface STierTournament {
  /** 赛事唯一识别 ID (如 'ti2026', 'riyadh2026') */
  id: string;
  /** 赛事正式完整名称 (如 'The International 2026') */
  name: string;
  /** 赛事简写显示名 (如 'TI 2026', 'Riyadh 2026') */
  short_name: string;
  /** 赛事级别 (固定为 'S-Tier') */
  tier: 'S-Tier';
  /** 举办时间范围 (如 '2026.09') */
  dates: string;
  /** 举办城市/地区 (如 '德国 汉堡', '沙特 利雅得') */
  location: string;
  /** 总奖金池 (如 '$3,500,000+', '$5,000,000') */
  prize_pool: string;
  /** 赛事简述与背景说明 */
  description: string;
  /** 赛事主题主色系 Hex (如 '#e11d48', '#0284c7') */
  color: string;
  /** 联赛关联 OpenDota league_id */
  league_id?: number;
}

/**
 * TI2026 职业选手招牌英雄胜率模型
 */
export interface ProSignatureHero {
  hero_id: number;
  games: number;
  wins: number;
  win_rate: number;
  kda: number;
}

/**
 * 参加 TI2026 的职业选手完整数据模型
 */
export interface ProPlayer {
  /** 选手 32位 Steam Account ID */
  account_id: number;
  /** 比赛常用昵称 (如 'Yatoro', 'Ame', 'Nisha') */
  name: string;
  /** 真实姓名 (如 'Illya Mulyarchuk', '王淳煜') */
  real_name: string;
  /** 所属战队 ID */
  team_id: number;
  /** 战队全称 (如 'Team Spirit', 'Xtreme Gaming') */
  team_name: string;
  /** 战队缩写 (如 'Spirit', 'XG', 'Falcons') */
  team_tag: string;
  /** 战队图标/Logo URL */
  team_logo: string;
  /** 选手所属国家/地区代码 (如 'ua', 'cn', 'pl', 'sk') */
  country_code: string;
  /** 场上主打位置 (1: 优势路核心, 2: 中单, 3: 劣势路, 4: 游走辅助, 5: 优势路辅助) */
  position: 1 | 2 | 3 | 4 | 5;
  /** 场上位置中文名 (如 '1号位 · 核心Carry') */
  position_name: string;
  /** 是否为战队主教练 (可选) */
  is_coach?: boolean;
  /** 战队教练说明 (可选) */
  coach_info?: string;
  /** 选手官方或高保真头像 URL */
  avatar: string;
  /** 是否参加 TI2026 (严格校验: true) */
  is_ti2026: boolean;
  /** TI2026 晋级资格来源 (如 '直邀 · DPT积分榜首', '中国区预选赛冠军') */
  ti_seed: string;
  /** 在 S-Tier 赛事中的总场次 */
  total_games: number;
  /** 在 S-Tier 赛事中的胜场数 */
  wins: number;
  /** 在 S-Tier 赛事中的败场数 */
  losses: number;
  /** 在 S-Tier 赛事中的胜率 (0-100) */
  win_rate: number;
  /** 场均 KDA 比值 */
  avg_kda: number;
  /** 场均击杀 */
  avg_kills: number;
  /** 场均阵亡 */
  avg_deaths: number;
  /** 场均助攻 */
  avg_assists: number;
  /** 场均每分钟金钱 (GPM) */
  avg_gpm: number;
  /** 场均每分钟经验 (XPM) */
  avg_xpm: number;
  /** 绝活/高胜率招牌英雄列表 */
  signature_heroes: ProSignatureHero[];
  /** 各 S-Tier 赛事专属数据对比切片 */
  tournament_stats?: Record<string, {
    tournament_id: string;
    games: number;
    wins: number;
    losses: number;
    win_rate: number;
    avg_kda: number;
    avg_gpm: number;
    avg_xpm: number;
  }>;
}

/**
 * S-Tier 级别职业比赛单场记录模型
 */
export interface ProMatch {
  /** 比赛唯一数字 ID */
  match_id: number;
  /** 所属 S-Tier 赛事 ID (如 'ti2026', 'riyadh2026') */
  tournament_id: string;
  /** 所属赛事显示全名 */
  tournament_name: string;
  /** 赛事级别 (固定为 'S-Tier') */
  tournament_tier: 'S-Tier';
  /** 赛程阶段 (如 '总决赛 BO5 决胜局', '胜者组半决赛 BO3') */
  stage: string;
  /** 比赛开始时间戳 (秒) */
  start_time: number;
  /** 比赛持续时间 (秒) */
  duration: number;
  /** 天辉战队名称 */
  radiant_team_name: string;
  /** 天辉战队简称 */
  radiant_team_tag: string;
  /** 夜魇战队名称 */
  dire_team_name: string;
  /** 夜魇战队简称 */
  dire_team_tag: string;
  /** 是否天辉方胜利 */
  radiant_win: boolean;
  /** 该选手是否作为当前行焦点 */
  player_account_id: number;
  /** 该选手昵称 */
  player_name: string;
  /** 该选手所属战队简称 */
  player_team_tag: string;
  /** 对手战队简称 */
  opponent_team_tag: string;
  /** 该选手阵营是否获胜 */
  is_win: boolean;
  /** 选手使用的英雄 ID */
  hero_id: number;
  /** 击杀 */
  kills: number;
  /** 死亡 */
  deaths: number;
  /** 助攻 */
  assists: number;
  /** KDA */
  kda: number;
  /** GPM */
  gold_per_min: number;
  /** XPM */
  xp_per_min: number;
  /** 正补 */
  last_hits: number;
  /** 反补 */
  denies: number;
  /** 英雄伤害 */
  hero_damage: number;
  /** 建筑物伤害 */
  tower_damage: number;
  /** 终局核心六神装/装备物品 ID 列表 */
  items: number[];
  /** 所属系列赛 ID (如 427702 为总决赛) */
  series_id?: number;
  /** 天辉比分 (可选) */
  radiant_score?: number;
  /** 夜魇比分 (可选) */
  dire_score?: number;
}

/**
 * 官方系列赛 (Series) 结构
 */
export interface TI2026Series {
  series_id: number;
  stage_name: string;
  stage_type: 'group' | 'elimination' | 'playoff';
  round_label: string;
  team1_name: string;
  team1_tag: string;
  team1_score: number;
  team2_name: string;
  team2_tag: string;
  team2_score: number;
  winner_tag: string;
  date: string;
  format: 'BO3' | 'BO5' | 'BO1' | 'BO2';
}

