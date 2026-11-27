/**
 * 后端认可的游戏清单 + 排行榜防刷参数。新游戏要上排行榜，在这里加一条。
 *  maxScore : 单次提交的分数上限
 *  maxPerSec: 每秒最多能得多少分（按「开局令牌 → 提交」的实际耗时算），超过视为作弊
 *  minSec   : 开局到提交最少要经过的秒数
 *  maxSec   : 令牌有效期（秒）
 */
export const GAMES = {
  'high-pressure-wash': { title: '高压水枪洗地', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'peel-screen-film': { title: '撕手机膜', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'peel-orange': { title: '剥橘子', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'crush-noodles': { title: '捏碎方便面', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'pull-radish': { title: '拔萝卜', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'shear-sheep': { title: '给羊剪毛', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'pet-cat': { title: '撸猫', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'bubble-gum': { title: '吹泡泡糖', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'poke-jelly': { title: '戳果冻', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'swat-mosquito': { title: '拍蚊子', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'smash-ice': { title: '敲冰面', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'fry-egg': { title: '打蛋煎蛋', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'snow-globe': { title: '摇雪花球', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'elevator-button': { title: '疯狂按电梯', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'rubber-duck-army': { title: '橡皮鸭军团', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'popcorn-pot': { title: '爆米花锅', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'peel-egg': { title: '剥鸡蛋壳', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'dog-bubble-bath': { title: '给狗搓泡泡澡', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'toothpaste-art': { title: '挤牙膏画画', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'pupu-nose': { title: '噗噗鼻', rank: true, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'lemon-foosball': { title: '柠檬桌上足球', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'pluck-pluck': { title: '拔拔鼻毛', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'bubble-wrap': { title: '捏泡泡纸', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'soap-cutting': { title: '切肥皂', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'mud-pig-wash': { title: '洗猪', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'sablune': { title: '切沙装罐', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'fluid': { title: '流体', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'sand-and-ink': { title: '墨息', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'grain': { title: '落沙', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'fireworks': { title: '烟花秀', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'physics-sandbox': { title: '物理沙盒', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'stress-relief': { title: '解压中心', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'particle-life': { title: '粒子生命', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'suika': { title: '合成西瓜', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'color-buttons': { title: '彩色按钮', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'milk-cow': { title: '挤牛奶', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'slime-squish': { title: '捏史莱姆', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'keyboard-clack': { title: '敲键盘', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'lawn-mowing': { title: '割草', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'wood-plane': { title: '刨木头', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'pottery-wheel': { title: '陶艺转盘', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'pin-art': { title: '针板画', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'block-snap': { title: '积木拼插', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'crank-music-box': { title: '摇柄八音盒', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'abacus-beads': { title: '算盘珠', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
  'zipper': { title: '拉链', rank: false, maxScore: 1000000, maxPerSec: 400, minSec: 5, maxSec: 3 * 3600 },
};

export const isGame = slug => Object.prototype.hasOwnProperty.call(GAMES, slug);
