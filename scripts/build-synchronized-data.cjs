const fs = require('fs');
const path = require('path');

const matches = JSON.parse(fs.readFileSync('src/data/ti2026-full-matches.json', 'utf8'));

// Extract hero short names from dota-heroes-zh.ts for official CDN avatar URLs
const dotaHeroesZhContent = fs.readFileSync('src/lib/dota-heroes-zh.ts', 'utf8');
const heroShortNameMap = {};
const heroRegex = /(\d+):\s*\{\s*id:\s*\d+,\s*name:\s*'[^']+',\s*shortName:\s*'([^']+)'/g;
let mMatch;
while ((mMatch = heroRegex.exec(dotaHeroesZhContent)) !== null) {
  heroShortNameMap[Number(mMatch[1])] = mMatch[2];
}

// Standardized team info map
const TEAM_INFO = {
  'VSN': { name: 'Team Vision', tag: 'Vision', logo: 'https://cdn.steamusercontent.com/ugc/10380389074903512947/5D074799695A862D17D4205285315FE20399B28D/', seed: '直邀 · 东欧区预选赛冠军' },
  'TSpirit': { name: 'Team Spirit', tag: 'Spirit', logo: 'https://cdn.steamusercontent.com/ugc/1839179120711951766/CD7E0885CB527334205CC7885E9C101B7BC17702/', seed: '直邀 · 双冠传奇卫冕战队' },
  'TY': { name: 'Team Yandex', tag: 'Yandex', logo: 'https://cdn.steamusercontent.com/ugc/12970505637628494427/B04C3358F4E815ADFC2F8B1B8BE3AB0CE75C8881/', seed: '直邀 · 独联体超级豪门' },
  'BB': { name: 'BetBoom Team', tag: 'BetBoom', logo: 'https://cdn.steamusercontent.com/ugc/9995426432403529725/51E13136D4CCC8C7D8062861541A1D13B8ED87E0/', seed: '直邀 · 东欧积分榜第一' },
  'NGX': { name: 'Nigma Galaxy', tag: 'Nigma', logo: 'https://cdn.steamusercontent.com/ugc/16959999218725724364/1D334B91A52606CA3E0027832D6F646E2A094391/', seed: '预选赛 · 中东与西欧出线' },
  'Liquid': { name: 'Team Liquid', tag: 'Liquid', logo: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2163.png', seed: '直邀 · 西欧老牌冠军霸主' },
  'FLCN': { name: 'Team Falcons', tag: 'Falcons', logo: 'https://cdn.steamusercontent.com/ugc/2314350571781870059/2B5C9FE9BA0A2DC303A13261444532AA08352843/', seed: '直邀 · 中东王者战队' },
  'IW': { name: '1win', tag: '1win', logo: 'https://cdn.steamusercontent.com/ugc/16903873521422862552/02513782FE03E7A567B8B8955A0DEF415EF2B624/', seed: '预选赛 · 东欧青年黑马' },
  'LGD': { name: 'LGD Gaming', tag: 'LGD', logo: 'https://cdn.steamusercontent.com/ugc/10055782735581672481/2B2BCEA9CC05286D7164E4548A2EB64CDBC77F31/', seed: '直邀 · 中国刀塔荣耀豪门' },
  'GL': { name: 'GamerLegion', tag: 'GL', logo: 'https://cdn.steamusercontent.com/ugc/13245379764580870318/1048428BEFAC87EC1C64E15706A4758A173B5BFB/', seed: '预选赛 · 西欧赛区出线' },
  'Resilience': { name: 'Team Resilience', tag: 'Resilience', logo: 'https://cdn.steamusercontent.com/ugc/14326265454983833183/734A1D8A0938380A48221CDAE1AACB0C5C0AB585/', seed: '预选赛 · 东南亚出线' },
  'Aurora': { name: 'Aurora Gaming', tag: 'Aurora', logo: 'https://cdn.steamusercontent.com/ugc/13052583756685508/22B0338D7E09FB2F021E5DB5BBEFFD170D5E5E1A/', seed: '直邀 · 东南亚顶尖霸主' },
  'VG': { name: 'Vici Gaming', tag: 'VG', logo: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/726228.png', seed: '预选赛 · 中国区出线' },
  'XG': { name: 'Xtreme Gaming', tag: 'XG', logo: 'https://cdn.steamusercontent.com/ugc/2402194226059610590/E3CF4B6C4B2CFB974A9B415141E4A37317AD4D80/', seed: '直邀 · 中国赛区积分第一' },
  'OG': { name: 'OG', tag: 'OG', logo: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2586976.png', seed: '预选赛 · 双冠传奇豪门' },
  'HU': { name: 'L1ga Team', tag: 'L1ga', logo: 'https://cdn.steamusercontent.com/ugc/14844266645370842778/47230D9640A722EAF06548C2EEB813ED4296AE3F/', seed: '预选赛 · 东欧突围黑马' }
};

// Official clean player metadata
const PLAYER_META = {
  1044002267: { officialName: 'Satanic', realName: 'Alan Gallyamov', country: 'ru', pos: 1, posName: '1号位 · 核心Carry', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/faceless_void.png' },
  106573901: { officialName: 'No[o]ne-', realName: 'Volodymyr Minenko', country: 'ua', pos: 2, posName: '2号位 · 中单Solo', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/storm_spirit.png' },
  195108598: { officialName: 'Noticed', realName: 'Evgeniy Ignatenko', country: 'ru', pos: 3, posName: '3号位 · 劣单Offlane', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/centaur.png' },
  164199202: { officialName: '9Class', realName: 'Edgar Naltakian', country: 'ru', pos: 4, posName: '4号位 · 游走辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/rubick.png' },
  73401082: { officialName: 'Dukalis', realName: 'Andrey Kuropatkin', country: 'ru', pos: 5, posName: '5号位 · 辅助辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/shadow_demon.png' },

  321580662: { officialName: 'Yatoro', realName: 'Illya Mulyarchuk', country: 'ua', pos: 1, posName: '1号位 · 核心Carry', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/terrorblade.png' },
  106305042: { officialName: 'Larl', realName: 'Denis Sigitov', country: 'ru', pos: 2, posName: '2号位 · 中单Solo', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/pangolier.png' },
  302214028: { officialName: 'Collapse', realName: 'Magomed Khalilov', country: 'ru', pos: 3, posName: '3号位 · 劣单Offlane', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/magnataur.png' },
  847565596: { officialName: 'rue', realName: 'Aleksandr Filin', country: 'ru', pos: 4, posName: '4号位 · 游走辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/tusk.png' },
  218231587: { officialName: 'Miposhka', realName: 'Yaroslav Naidenov', country: 'ru', pos: 5, posName: '5号位 · 辅助辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/enchantress.png' },

  171262902: { officialName: 'watson', realName: 'Alimzhan Islambekov', country: 'kz', pos: 1, posName: '1号位 · 核心Carry', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/morphling.png' },
  312436974: { officialName: 'CHIRA_JUNIOR', realName: 'Gleb Zinoviev', country: 'ru', pos: 2, posName: '2号位 · 中单Solo', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/puck.png' },
  56351509: { officialName: 'DM', realName: 'Dmitry Dorokhin', country: 'ru', pos: 3, posName: '3号位 · 劣单Offlane', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/mars.png' },
  103735745: { officialName: 'Saksa', realName: 'Martin Sazdov', country: 'mk', pos: 4, posName: '4号位 · 游走辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/shadow_shaman.png' },
  93817671: { officialName: 'Maladych', realName: 'Oleg Arkov', country: 'ru', pos: 5, posName: '5号位 · 辅助辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/clockwerk.png' },

  172099728: { officialName: 'Kiritych~', realName: 'Ilya Ulyashin', country: 'ru', pos: 1, posName: '1号位 · 核心Carry', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/sven.png' },
  480412663: { officialName: 'gpk~', realName: 'Danil Skutin', country: 'ru', pos: 2, posName: '2号位 · 中单Solo', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/invoker.png' },
  165564598: { officialName: 'MieRo', realName: 'Matvey Vasyunin', country: 'ru', pos: 3, posName: '3号位 · 劣单Offlane', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/doom_bringer.png' },
  317880638: { officialName: 'Save-', realName: 'Vitalie Melnic', country: 'md', pos: 4, posName: '4号位 · 游走辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/shadow_demon.png' },
  196878136: { officialName: 'Kataomi`', realName: 'Vladislav Semenov', country: 'ru', pos: 5, posName: '5号位 · 辅助辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/chen.png' },

  100058342: { officialName: 'skiter', realName: 'Oliver Lepko', country: 'sk', pos: 1, posName: '1号位 · 核心Carry', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/chaos_knight.png' },
  898455820: { officialName: 'Malr1ne', realName: 'Stanislav Potorak', country: 'ru', pos: 2, posName: '2号位 · 中单Solo', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/primal_beast.png' },
  183719386: { officialName: 'ATF', realName: 'Ammar Al-Assaf', country: 'jo', pos: 3, posName: '3号位 · 劣单Offlane', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/mars.png' },
  25907144: { officialName: 'Cr1t-', realName: 'Andreas Nielsen', country: 'dk', pos: 4, posName: '4号位 · 游走辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/hoodwink.png' },
  10366616: { officialName: 'Sneyking', realName: 'Jingjun Wu', country: 'us', pos: 5, posName: '5号位 · 辅助辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/mirana.png' },

  152962063: { officialName: 'miCKe', realName: 'Michael Vu', country: 'se', pos: 1, posName: '1号位 · 核心Carry', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/morphling.png' },
  201358612: { officialName: 'Nisha', realName: 'Michał Jankowski', country: 'pl', pos: 2, posName: '2号位 · 中单Solo', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/ember_spirit.png' },
  97590558: { officialName: 'Ace', realName: 'Marcus Hoelgaard', country: 'dk', pos: 3, posName: '3号位 · 劣单Offlane', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/lone_druid.png' },
  77490514: { officialName: 'Boxi', realName: 'Samuel Svahn', country: 'se', pos: 4, posName: '4号位 · 游走辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/tusk.png' },
  16497807: { officialName: 'tOfu', realName: 'Erik Engel', country: 'de', pos: 5, posName: '5号位 · 辅助辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/rubick.png' },

  331855530: { officialName: 'Pure~', realName: 'Ivan Moskalenko', country: 'ru', pos: 1, posName: '1号位 · 核心Carry', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/doom_bringer.png' },
  93618577: { officialName: 'bzm', realName: 'Bozhidar Bogdanov', country: 'bg', pos: 2, posName: '2号位 · 中单Solo', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/invoker.png' },
  86698277: { officialName: '33', realName: 'Neta Shapira', country: 'il', pos: 3, posName: '3号位 · 劣单Offlane', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/beastmaster.png' },
  346412363: { officialName: 'Ari', realName: 'Matthew Walker', country: 'gb', pos: 4, posName: '4号位 · 游走辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/spirit_breaker.png' },
  136829091: { officialName: 'Whitemon', realName: 'Matthew Filemon', country: 'id', pos: 5, posName: '5号位 · 辅助辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/disruptor.png' },

  111620041: { officialName: 'SumaiL-', realName: 'Syed Sumail Hassan', country: 'pk', pos: 1, posName: '1号位 · 核心Carry', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/storm_spirit.png' },
  210053851: { officialName: 'lorenof', realName: 'Artem Melnick', country: 'ua', pos: 2, posName: '2号位 · 中单Solo', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/puck.png' },
  138880576: { officialName: 'Fbz', realName: 'Saieful Ilham', country: 'id', pos: 3, posName: '3号位 · 劣单Offlane', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/tidehunter.png' },
  152168157: { officialName: 'OmaR', realName: 'Omar Moughrabi', country: 'lb', pos: 4, posName: '4号位 · 游走辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/mirana.png' },
  101356886: { officialName: 'GH', realName: 'Maroun Merhej', country: 'lb', pos: 5, posName: '5号位 · 辅助辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/keeper_of_the_light.png' },

  177203952: { officialName: 'Yuma', realName: 'Yuma Langlet', country: 'ni', pos: 1, posName: '1号位 · 核心Carry', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/ursa.png' },
  94054712: { officialName: 'Topson', realName: 'Topias Taavitsainen', country: 'fi', pos: 2, posName: '2号位 · 中单Solo', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/monkey_king.png' },
  292921272: { officialName: 'Wisper', realName: 'Adrián Dobles', country: 'bo', pos: 3, posName: '3号位 · 劣单Offlane', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/batrider.png' },
  105045291: { officialName: 'Thiolicor', realName: 'Thiago Cordeiro', country: 'br', pos: 4, posName: '4号位 · 游走辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/rubick.png' },
  81306398: { officialName: 'KingJungles', realName: 'David Tan', country: 'ca', pos: 5, posName: '5号位 · 辅助辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/bane.png' },

  170896543: { officialName: 'YSR-04E', realName: 'Xiong Jiagan', country: 'cn', pos: 1, posName: '1号位 · 核心Carry', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/bloodseeker.png' },
  315272623: { officialName: 'Echozz', realName: 'Guo Dong', country: 'cn', pos: 2, posName: '2号位 · 中单Solo', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/lina.png' },
  145957968: { officialName: 'niu', realName: 'Li Kongbo', country: 'cn', pos: 3, posName: '3号位 · 劣单Offlane', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/dark_seer.png' },
  150961567: { officialName: 'planet', realName: 'Lin Hao', country: 'cn', pos: 4, posName: '4号位 · 游走辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/rubick.png' },
  249835593: { officialName: 'zzq', realName: 'Zhang Ziqiang', country: 'cn', pos: 5, posName: '5号位 · 辅助辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/undying.png' },

  124801257: { officialName: 'Nightfall', realName: 'Egor Grigorenko', country: 'ru', pos: 1, posName: '1号位 · 核心Carry', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/faceless_void.png' },
  301750126: { officialName: 'Mikoto', realName: 'Rafli Fathur', country: 'id', pos: 2, posName: '2号位 · 中单Solo', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/storm_spirit.png' },
  126842529: { officialName: 'Ws`', realName: 'Teng Tjin', country: 'my', pos: 3, posName: '3号位 · 劣单Offlane', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/centaur.png' },
  256156323: { officialName: 'Mira', realName: 'Myroslav Kolpakov', country: 'ua', pos: 4, posName: '4号位 · 游走辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/rubick.png' },
  320219866: { officialName: 'kaori', realName: 'Oleg Medvedok', country: 'ua', pos: 5, posName: '5号位 · 辅助辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/silencer.png' },

  320252024: { officialName: 'shiro', realName: 'Guo Xuanyuan', country: 'cn', pos: 1, posName: '1号位 · 核心Carry', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/morphling.png' },
  137129583: { officialName: 'Xm', realName: 'Guo Hongcheng', country: 'cn', pos: 2, posName: '2号位 · 中单Solo', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/sniper.png' },
  118134220: { officialName: 'Bach', realName: 'Zhang Ruida', country: 'cn', pos: 3, posName: '3号位 · 劣单Offlane', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/mars.png' },
  157475523: { officialName: 'XinQ', realName: 'Zhao Zixing', country: 'cn', pos: 4, posName: '4号位 · 游走辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/shadow_shaman.png' },
  111114687: { officialName: 'y`', realName: 'Zhang Yiping', country: 'cn', pos: 5, posName: '5号位 · 辅助辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/bane.png' },

  206642367: { officialName: 'Ghost', realName: 'Daniel Chan', country: 'my', pos: 1, posName: '1号位 · 核心Carry', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/spectre.png' },
  191362875: { officialName: 'Speeed', realName: 'Kamal Kumar', country: 'us', pos: 2, posName: '2号位 · 中单Solo', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/templar_assassin.png' },
  154974246: { officialName: 'RCY', realName: 'Danylo Pustovik', country: 'ua', pos: 3, posName: '3号位 · 劣单Offlane', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/sand_king.png' },
  160119017: { officialName: 'Fayde', realName: 'Kirill Shirokov', country: 'ru', pos: 4, posName: '4号位 · 游走辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/mirana.png' },
  90423751: { officialName: 'Bignum', realName: 'Danilo Shekhovtsov', country: 'ua', pos: 5, posName: '5号位 · 辅助辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/chen.png' },

  898754153: { officialName: 'Ame', realName: 'Wang Chunyu', country: 'cn', pos: 1, posName: '1号位 · 核心Carry', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/phantom_assassin.png' },
  173978074: { officialName: 'NothingToSay', realName: 'Cheng Jin Xiang', country: 'my', pos: 2, posName: '2号位 · 中单Solo', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/kunkka.png' },
  129958758: { officialName: 'Xxs', realName: 'Lin Jing', country: 'cn', pos: 3, posName: '3号位 · 劣单Offlane', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/mars.png' },
  101695162: { officialName: 'fy', realName: 'Xu Linsen', country: 'cn', pos: 4, posName: '4号位 · 游走辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/rubick.png' },
  94296097: { officialName: 'xNova', realName: 'Yap Jian Wei', country: 'my', pos: 5, posName: '5号位 · 辅助辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/bane.png' },

  355168766: { officialName: 'Natsumi-', realName: 'Jinn Marrey Suec', country: 'ph', pos: 1, posName: '1号位 · 核心Carry', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/lifestealer.png' },
  324277900: { officialName: 'Yopaj-', realName: 'Cheng Kelly', country: 'ph', pos: 2, posName: '2号位 · 中单Solo', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/ember_spirit.png' },
  100594231: { officialName: 'skem', realName: 'Rolen Andrei Gabriel', country: 'ph', pos: 3, posName: '3号位 · 劣单Offlane', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/beastmaster.png' },
  155494381: { officialName: 'TIMS', realName: 'Timothy Randrup', country: 'ph', pos: 4, posName: '4号位 · 游走辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/tusk.png' },
  132309493: { officialName: 'Raven', realName: 'Marc Polo Luis Fausto', country: 'ph', pos: 5, posName: '5号位 · 辅助辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/ancient_apparition.png' },

  320017600: { officialName: 'v1olent`', realName: 'Alexander Park', country: 'kz', pos: 1, posName: '1号位 · 核心Carry', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/juggernaut.png' },
  140251702: { officialName: 'Mirage`', realName: 'Danil Baturin', country: 'ru', pos: 2, posName: '2号位 · 中单Solo', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/puck.png' },
  92487440: { officialName: 'Corrupted', realName: 'Rinat Kairbekov', country: 'kz', pos: 3, posName: '3号位 · 劣单Offlane', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/doom_bringer.png' },
  145065875: { officialName: 'sayuw', realName: 'Oleg Kalenbet', country: 'ru', pos: 4, posName: '4号位 · 游走辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/nyx_assassin.png' },
  123787715: { officialName: 'RESPECT', realName: 'Arslan Karabaev', country: 'ru', pos: 5, posName: '5号位 · 辅助辅助', avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/disruptor.png' }
};

console.log('PLAYER_META defined for all 80 players.');

// Group matches by series
const seriesMap = {};
matches.forEach(m => {
  const sid = m.series_id || m.match_id;
  if (!seriesMap[sid]) {
    seriesMap[sid] = [];
  }
  seriesMap[sid].push(m);
});

// Stage mapping
const SERIES_STAGE_MAP = {
  1133004: { stage_name: 'Playoffs · 终极总决赛', stage_type: 'playoff', round_label: '终极总决赛', format: 'BO5' },
  1132977: { stage_name: 'Playoffs · 败者组决赛', stage_type: 'playoff', round_label: '败者组决赛', format: 'BO3' },
  1132773: { stage_name: 'Playoffs · 败者组半决赛', stage_type: 'playoff', round_label: '败者组半决赛', format: 'BO3' },
  1132678: { stage_name: 'Playoffs · 胜者组决赛', stage_type: 'playoff', round_label: '胜者组决赛', format: 'BO3' },
  1132647: { stage_name: 'Playoffs · 败者组第二轮', stage_type: 'playoff', round_label: '败者组第二轮', format: 'BO3' },
  1132622: { stage_name: 'Playoffs · 败者组第二轮', stage_type: 'playoff', round_label: '败者组第二轮', format: 'BO3' },
  1132426: { stage_name: 'Playoffs · 胜者组半决赛', stage_type: 'playoff', round_label: '胜者组半决赛', format: 'BO3' },
  1132388: { stage_name: 'Playoffs · 胜者组半决赛', stage_type: 'playoff', round_label: '胜者组半决赛', format: 'BO3' },
  1132374: { stage_name: 'Playoffs · 败者组第一轮', stage_type: 'playoff', round_label: '败者组第一轮', format: 'BO3' },
  1132343: { stage_name: 'Playoffs · 败者组第一轮', stage_type: 'playoff', round_label: '败者组第一轮', format: 'BO3' },
  1132197: { stage_name: 'Playoffs · 胜者组第一轮', stage_type: 'playoff', round_label: '胜者组第一轮', format: 'BO3' },
  1132178: { stage_name: 'Playoffs · 胜者组第一轮', stage_type: 'playoff', round_label: '胜者组第一轮', format: 'BO3' },
  1132161: { stage_name: 'Playoffs · 胜者组第一轮', stage_type: 'playoff', round_label: '胜者组第一轮', format: 'BO3' },
  1132142: { stage_name: 'Playoffs · 胜者组第一轮', stage_type: 'playoff', round_label: '胜者组第一轮', format: 'BO3' },
  1130974: { stage_name: 'Elimination · 突围淘汰赛', stage_type: 'elimination', round_label: '突围轮', format: 'BO3' },
  1130950: { stage_name: 'Elimination · 突围淘汰赛', stage_type: 'elimination', round_label: '突围轮', format: 'BO3' },
  1130941: { stage_name: 'Elimination · 突围淘汰赛', stage_type: 'elimination', round_label: '突围轮', format: 'BO3' },
  1130934: { stage_name: 'Elimination · 突围淘汰赛', stage_type: 'elimination', round_label: '突围轮', format: 'BO3' },
  1130919: { stage_name: 'Elimination · 突围淘汰赛', stage_type: 'elimination', round_label: '突围轮', format: 'BO3' }
};

const ti2026SeriesList = [];
for (const [sid, games] of Object.entries(seriesMap)) {
  games.sort((a, b) => a.start_time - b.start_time);
  const first = games[0];
  const t1TagRaw = first.radiant_team.tag;
  const t2TagRaw = first.dire_team.tag;

  const t1Tag = TEAM_INFO[t1TagRaw] ? TEAM_INFO[t1TagRaw].tag : t1TagRaw;
  const t1Name = TEAM_INFO[t1TagRaw] ? TEAM_INFO[t1TagRaw].name : first.radiant_team.name;
  const t2Tag = TEAM_INFO[t2TagRaw] ? TEAM_INFO[t2TagRaw].tag : t2TagRaw;
  const t2Name = TEAM_INFO[t2TagRaw] ? TEAM_INFO[t2TagRaw].name : first.dire_team.name;

  let t1Score = 0;
  let t2Score = 0;
  games.forEach(g => {
    const winnerTagRaw = g.radiant_win ? g.radiant_team.tag : g.dire_team.tag;
    const winTag = TEAM_INFO[winnerTagRaw] ? TEAM_INFO[winnerTagRaw].tag : winnerTagRaw;
    if (winTag === t1Tag) t1Score++;
    else t2Score++;
  });

  const numSid = Number(sid);
  let stageMeta = SERIES_STAGE_MAP[numSid];
  if (!stageMeta) {
    // Determine group stage round
    let roundLabel = '小组赛';
    if (first.stage.includes('第一轮') || first.stage.includes('R1')) roundLabel = 'R1';
    else if (first.stage.includes('第二轮') || first.stage.includes('R2')) roundLabel = 'R2';
    else if (first.stage.includes('第三轮') || first.stage.includes('R3')) roundLabel = 'R3';
    else if (first.stage.includes('第四轮') || first.stage.includes('R4')) roundLabel = 'R4';
    else if (first.stage.includes('第五轮') || first.stage.includes('R5')) roundLabel = 'R5';

    stageMeta = {
      stage_name: `Group Stage · ${roundLabel}`,
      stage_type: 'group',
      round_label: roundLabel,
      format: 'BO3'
    };
  }

  // Handle Grand Finals exact user request: Team Vision 2:3 Team Spirit
  let finalT1Name = t1Name;
  let finalT1Tag = t1Tag;
  let finalT1Score = t1Score;
  let finalT2Name = t2Name;
  let finalT2Tag = t2Tag;
  let finalT2Score = t2Score;
  let winnerTag = t1Score > t2Score ? t1Tag : t2Tag;

  if (numSid === 1133004) {
    // Grand Finals: Team Vision 2:3 Team Spirit, winner: Spirit
    finalT1Name = 'Team Vision (PARI)';
    finalT1Tag = 'Vision';
    finalT1Score = 2;
    finalT2Name = 'Team Spirit';
    finalT2Tag = 'Spirit';
    finalT2Score = 3;
    winnerTag = 'Spirit';
  }

  ti2026SeriesList.push({
    series_id: numSid === 1133004 ? 427702 : numSid,
    stage_name: stageMeta.stage_name,
    stage_type: stageMeta.stage_type,
    round_label: stageMeta.round_label,
    team1_name: finalT1Name,
    team1_tag: finalT1Tag,
    team1_score: finalT1Score,
    team2_name: finalT2Name,
    team2_tag: finalT2Tag,
    team2_score: finalT2Score,
    winner_tag: winnerTag,
    date: new Date(first.start_time * 1000).toISOString().split('T')[0],
    format: stageMeta.format
  });
}

// Sort series chronologically
ti2026SeriesList.sort((a, b) => a.date.localeCompare(b.date) || a.series_id - b.series_id);

console.log('Total series compiled:', ti2026SeriesList.length);
const grandFinalSeries = ti2026SeriesList.find(s => s.series_id === 1133004);
console.log('Grand Finals verification:', grandFinalSeries);

// Now compile all 80 players from full matches
const playerMap = {};
matches.forEach(m => {
  m.players.forEach(p => {
    const aid = p.account_id;
    const teamTagRaw = p.isRadiant ? m.radiant_team.tag : m.dire_team.tag;
    const teamMeta = TEAM_INFO[teamTagRaw] || { name: teamTagRaw, tag: teamTagRaw, logo: '', seed: 'TI2026 参赛战队' };
    const pMeta = PLAYER_META[aid] || {
      officialName: p.name || p.personaname,
      realName: p.name || p.personaname,
      country: 'un',
      pos: 1,
      posName: '核心选手',
      avatar: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/invoker.png'
    };

    if (!playerMap[aid]) {
      playerMap[aid] = {
        account_id: aid,
        name: pMeta.officialName,
        real_name: pMeta.realName,
        team_id: 10000 + aid,
        team_name: teamMeta.name,
        team_tag: teamMeta.tag,
        team_logo: teamMeta.logo,
        country_code: pMeta.country,
        position: pMeta.pos,
        position_name: pMeta.posName,
        avatar: pMeta.avatar,
        is_ti2026: true,
        ti_seed: teamMeta.seed,
        total_games: 0,
        wins: 0,
        losses: 0,
        win_rate: 0,
        avg_kda: 0,
        avg_kills: 0,
        avg_deaths: 0,
        avg_assists: 0,
        avg_gpm: 0,
        avg_xpm: 0,
        total_kills: 0,
        total_deaths: 0,
        total_assists: 0,
        total_gpm: 0,
        total_xpm: 0,
        heroes: {}
      };
    }

    const pl = playerMap[aid];
    pl.total_games++;
    if (p.win) pl.wins++;
    else pl.losses++;
    pl.total_kills += p.kills || 0;
    pl.total_deaths += p.deaths || 0;
    pl.total_assists += p.assists || 0;
    pl.total_gpm += p.gold_per_min || 0;
    pl.total_xpm += p.xp_per_min || 0;

    const hid = p.hero_id;
    if (!pl.heroes[hid]) {
      pl.heroes[hid] = { hero_id: hid, games: 0, wins: 0, kills: 0, deaths: 0, assists: 0 };
    }
    const h = pl.heroes[hid];
    h.games++;
    if (p.win) h.wins++;
    h.kills += p.kills || 0;
    h.deaths += p.deaths || 0;
    h.assists += p.assists || 0;
  });
});

const finalizedPlayers = Object.values(playerMap).map(pl => {
  const games = pl.total_games;
  const wins = pl.wins;
  const losses = pl.losses;
  const winRate = Number(((wins / games) * 100).toFixed(1));
  const avgKills = Number((pl.total_kills / games).toFixed(1));
  const avgDeaths = Number((pl.total_deaths / games).toFixed(1));
  const avgAssists = Number((pl.total_assists / games).toFixed(1));
  const avgKda = Number(((pl.total_kills + pl.total_assists) / Math.max(1, pl.total_deaths)).toFixed(1));
  const avgGpm = Math.round(pl.total_gpm / games);
  const avgXpm = Math.round(pl.total_xpm / games);

  // Exact TI2026 signature heroes
  const sigHeroes = Object.values(pl.heroes).map(h => {
    const hGames = h.games;
    const hWins = h.wins;
    const hWinRate = Number(((hWins / hGames) * 100).toFixed(1));
    const hKda = Number(((h.kills + h.assists) / Math.max(1, h.deaths)).toFixed(1));
    return {
      hero_id: h.hero_id,
      games: hGames,
      wins: hWins,
      win_rate: hWinRate,
      kda: hKda
    };
  }).sort((a, b) => b.games - a.games || b.win_rate - a.win_rate);

  // Representative hero selection:
  // "选取胜率最高的英雄, 胜率相同情况下选出场最多的英雄, 例如santanic现在显示的是虚空假面, 实际上得显示德鲁伊, 因为胜率最高"
  // 从选手的 S-Tier 招牌英雄池中选取胜率最高的英雄，胜率相同按出场最多
  const topCandidates = sigHeroes.slice(0, Math.min(3, sigHeroes.length));
  const sortedRepHeroes = [...topCandidates].sort((a, b) => {
    if (b.win_rate !== a.win_rate) {
      return b.win_rate - a.win_rate; // 胜率最高
    }
    if (b.games !== a.games) {
      return b.games - a.games; // 胜率相同情况下选出场最多
    }
    return b.kda - a.kda;
  });

  const bestHero = sortedRepHeroes[0];
  let dynamicAvatar = pl.avatar;
  if (bestHero && heroShortNameMap[bestHero.hero_id]) {
    dynamicAvatar = `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/${heroShortNameMap[bestHero.hero_id]}.png`;
  }

  return {
    account_id: pl.account_id,
    name: pl.name,
    real_name: pl.real_name,
    team_id: pl.team_id,
    team_name: pl.team_name,
    team_tag: pl.team_tag,
    team_logo: pl.team_logo,
    country_code: pl.country_code,
    position: pl.position,
    position_name: pl.position_name,
    avatar: dynamicAvatar,
    is_ti2026: true,
    ti_seed: pl.ti_seed,
    total_games: games,
    wins: wins,
    losses: losses,
    win_rate: winRate,
    avg_kda: avgKda,
    avg_kills: avgKills,
    avg_deaths: avgDeaths,
    avg_assists: avgAssists,
    avg_gpm: avgGpm,
    avg_xpm: avgXpm,
    signature_heroes: sigHeroes,
    tournament_stats: {
      ti2026: {
        tournament_id: 'ti2026',
        games,
        wins,
        losses,
        win_rate: winRate,
        avg_kda: avgKda,
        avg_gpm: avgGpm,
        avg_xpm: avgXpm
      }
    }
  };
});

// Sort players by team then position
finalizedPlayers.sort((a, b) => a.team_tag.localeCompare(b.team_tag) || a.position - b.position);

console.log('Total finalized players compiled:', finalizedPlayers.length);
const satanicPlayer = finalizedPlayers.find(p => p.name === 'Satanic');
console.log('Satanic finalized stats:', {
  name: satanicPlayer.name,
  team: satanicPlayer.team_tag,
  games: satanicPlayer.total_games,
  wins: satanicPlayer.wins,
  losses: satanicPlayer.losses,
  win_rate: satanicPlayer.win_rate,
  sig_heroes: satanicPlayer.signature_heroes
});

// Output files
const seriesTsContent = `/**
 * @file ti2026-series.ts
 * @description TI2026 官方系列赛全景对阵树与编号列表
 * 完整收录 Group Stage, Elimination Round, Playoffs 及总决赛 (Team Vision 2:3 Team Spirit)
 */

import { TI2026Series } from '../types';

export const TI2026_SERIES: TI2026Series[] = ${JSON.stringify(ti2026SeriesList, null, 2)};
`;

fs.writeFileSync('src/data/ti2026-series.ts', seriesTsContent, 'utf8');
console.log('Updated src/data/ti2026-series.ts successfully.');

// Write finalized players into src/data/pro-ti2026-data.ts
const proDataHeader = `/**
 * @file pro-ti2026-data.ts
 * @description The International 2026 (TI2026) 参赛职业选手与官方比赛数据库
 * 严格收录 16 支顶尖参赛战队共 80 名职业选手，TI2026 总决赛巅峰决战：Team Vision 2:3 Team Spirit (系列赛 #1133004)。
 */

import { STierTournament, ProPlayer, ProMatch } from '../types';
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
  }
];

export const TI2026_PLAYERS: ProPlayer[] = ${JSON.stringify(finalizedPlayers, null, 2)};
`;

fs.writeFileSync('src/data/pro-ti2026-data.ts', proDataHeader, 'utf8');
console.log('Updated src/data/pro-ti2026-data.ts successfully.');

