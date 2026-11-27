/**
 * 后端认可的游戏清单 + 排行榜防刷参数。新游戏要上排行榜，在这里加一条。
 *  maxScore : 单次提交的分数上限
 *  maxPerSec: 每秒最多能得多少分（按「开局令牌 → 提交」的实际耗时算），超过视为作弊
 *  minSec   : 开局到提交最少要经过的秒数
 *  maxSec   : 令牌有效期（秒）
 */
export const GAMES = {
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
};

export const isGame = slug => Object.prototype.hasOwnProperty.call(GAMES, slug);
