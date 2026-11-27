-- 关脑小游戏 Turn Off Brain（turnoffbrain.com）D1 初始结构
-- 本地：wrangler d1 migrations apply turnoffbrain --local
-- 线上：wrangler d1 migrations apply turnoffbrain --remote

-- 浏览量：每个游戏路径一行
CREATE TABLE IF NOT EXISTS views (
  path       TEXT PRIMARY KEY,          -- /games/<slug>/
  count      INTEGER NOT NULL DEFAULT 0,
  updated_at INTEGER NOT NULL DEFAULT 0 -- unix 秒
);

-- 浏览量去重：同一 IP（加盐哈希）同一路径同一天只计一次
CREATE TABLE IF NOT EXISTS view_seen (
  key TEXT PRIMARY KEY,                 -- sha256(ip_hash|path|day)
  day TEXT NOT NULL                     -- yyyy-mm-dd（北京时间）
);
CREATE INDEX IF NOT EXISTS idx_view_seen_day ON view_seen(day);

-- 限频计数（固定窗口）
CREATE TABLE IF NOT EXISTS rate_limits (
  key        TEXT PRIMARY KEY,
  win        INTEGER NOT NULL,
  count      INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_rate_limits_exp ON rate_limits(expires_at);

-- 排行榜开局令牌：开局领取，提交时校验耗时，一次性
CREATE TABLE IF NOT EXISTS rank_tokens (
  tok        TEXT PRIMARY KEY,
  game       TEXT NOT NULL,
  dev        TEXT NOT NULL,
  ip_hash    TEXT NOT NULL,
  created_at INTEGER NOT NULL,          -- unix 毫秒
  used       INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_rank_tokens_created ON rank_tokens(created_at);

-- 总榜：每个设备每个游戏只留最高分
CREATE TABLE IF NOT EXISTS scores (
  game       TEXT NOT NULL,
  dev        TEXT NOT NULL,
  name       TEXT NOT NULL,
  score      INTEGER NOT NULL,
  ip_hash    TEXT NOT NULL,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (game, dev)
);
CREATE INDEX IF NOT EXISTS idx_scores_rank ON scores(game, score DESC);

-- 今日榜：每个设备每个游戏每天只留最高分
CREATE TABLE IF NOT EXISTS scores_daily (
  game       TEXT NOT NULL,
  day        TEXT NOT NULL,
  dev        TEXT NOT NULL,
  name       TEXT NOT NULL,
  score      INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (game, day, dev)
);
CREATE INDEX IF NOT EXISTS idx_daily_rank ON scores_daily(game, day, score DESC);
