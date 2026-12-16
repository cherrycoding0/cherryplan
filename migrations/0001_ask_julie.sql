-- Ask Julie 저장소 (D1, 바인딩 ASK_DB)
-- 날짜(day)는 한국 시간 YYYY-MM-DD, 시각(ts)은 밀리초. IP 는 원문 없이 ASK_IP_SALT 로 해시한 32자만 저장

-- 하루 성공 횟수. who = IP 해시 또는 '_site'(사이트 전체)
-- 질문 전에 count = count + 1 로 자리를 잡고, 제한 초과·Gemini 실패면 되돌린다
CREATE TABLE IF NOT EXISTS ask_daily (
  day   TEXT    NOT NULL,
  who   TEXT    NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, who)
);

-- 1분 시도 기록 (시도 기준: Gemini 호출 전에 남김)
CREATE TABLE IF NOT EXISTS ask_attempts (
  id  INTEGER PRIMARY KEY AUTOINCREMENT,
  who TEXT    NOT NULL,
  ts  INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_ask_attempts_who_ts ON ask_attempts (who, ts);
CREATE INDEX IF NOT EXISTS idx_ask_attempts_ts ON ask_attempts (ts);

-- 질문 기록 (질문 내용과 날짜만. IP·답변 저장 안 함)
CREATE TABLE IF NOT EXISTS ask_log (
  id  INTEGER PRIMARY KEY AUTOINCREMENT,
  day TEXT    NOT NULL,
  ts  INTEGER NOT NULL,
  q   TEXT    NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_ask_log_day ON ask_log (day);
CREATE INDEX IF NOT EXISTS idx_ask_log_ts ON ask_log (ts);

-- 마지막 정리일 등 한 줄짜리 값 (key = 'cleaned')
CREATE TABLE IF NOT EXISTS ask_meta (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
