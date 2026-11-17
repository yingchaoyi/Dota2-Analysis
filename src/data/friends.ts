/**
 * @file friends.ts
 * @description 战队核心好友成员常量名册
 * 作为本地静态兜底，防止网络或后端瞬时异常时列表为空
 */

export interface FriendMember {
  id: string;
  name: string;
  avatar?: string;
  rank_tier?: number;
  leaderboard_rank?: number | null;
  isPro?: boolean;
}

export const DEFAULT_FRIENDS: FriendMember[] = [
  { id: '172306454', name: '比卡超' },
  { id: '140158584', name: '忙哥' },
  { id: '136905764', name: '学妹' },
  { id: '203128028', name: '阮祯' },
  { id: '256924165', name: '刘邦' },
  { id: '127737687', name: '蔡老板' },
  { id: '332882599', name: '社长' },
  { id: '192373602', name: '盖哥' },
  { id: '139964979', name: '小烨' },
  { id: '151521331', name: '迷拟Q' },
  { id: '814487126', name: '小刘' },
  { id: '173946017', name: '鲍老师' },
  { id: '179574321', name: '猫猫头' },
  { id: '772672869', name: '垚子' },
  { id: '179647724', name: '牛男' },
  { id: '454938374', name: '鲁鲁修' },
  { id: '179963560', name: '皮卡丘' },
  { id: '198044348', name: '科比' },
  { id: '179908439', name: '鑫处' },
  { id: '321289428', name: 'dick' },
];
