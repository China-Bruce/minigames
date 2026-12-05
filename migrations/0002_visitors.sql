-- 独立访客：每个 IP（加盐 SHA-256，不存原始 IP）只记一行，从上线这天开始计
CREATE TABLE IF NOT EXISTS visitors (
  ip_hash    TEXT PRIMARY KEY,          -- sha256(IP_SALT|ip) 前 32 位
  first_seen INTEGER NOT NULL           -- 第一次来访，unix 毫秒
);
