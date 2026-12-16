// Ask Julie 저장소. 표 구조는 migrations/0001_ask_julie.sql
// 배포: d1Store(context.env.ASK_DB)  /  로컬 vite: memoryStore() (같은 메서드, 메모리에만 저장)
//
// incrDaily(day, who)        → 올린 뒤 count (원자적: INSERT ... ON CONFLICT DO UPDATE ... RETURNING)
// decrDaily(day, who)        → 되돌리기 (0 아래로 안 내려감)
// getDaily(day, who)         → count (없으면 0)
// addAttempt(who, now)       → { id, recent }  기록하고, 이 기록을 포함한 최근 1분 시도 수
// removeAttempt(id)
// addLog(day, ts, q)
// listLogs()                 → [{ q, date }] 최근 것부터
// cleanup(today, limitDay, now) → 하루 한 번만 limitDay 이전 기록 삭제

const MINUTE = 60e3

export function d1Store(db) {
  return {
    async incrDaily(day, who) {
      return db
        .prepare(
          'INSERT INTO ask_daily (day, who, count) VALUES (?1, ?2, 1) ' +
            'ON CONFLICT (day, who) DO UPDATE SET count = count + 1 RETURNING count',
        )
        .bind(day, who)
        .first('count')
    },
    async decrDaily(day, who) {
      await db
        .prepare('UPDATE ask_daily SET count = MAX(count - 1, 0) WHERE day = ?1 AND who = ?2')
        .bind(day, who)
        .run()
    },
    async getDaily(day, who) {
      return (await db.prepare('SELECT count FROM ask_daily WHERE day = ?1 AND who = ?2').bind(day, who).first('count')) ?? 0
    },
    // batch 는 한 트랜잭션: 넣고 세는 사이에 다른 요청이 끼지 않음
    async addAttempt(who, now) {
      const [ins, cnt] = await db.batch([
        db.prepare('INSERT INTO ask_attempts (who, ts) VALUES (?1, ?2) RETURNING id').bind(who, now),
        db.prepare('SELECT COUNT(*) AS n FROM ask_attempts WHERE who = ?1 AND ts > ?2').bind(who, now - MINUTE),
      ])
      return { id: ins.results[0].id, recent: cnt.results[0].n }
    },
    async removeAttempt(id) {
      await db.prepare('DELETE FROM ask_attempts WHERE id = ?1').bind(id).run()
    },
    async addLog(day, ts, q) {
      await db.prepare('INSERT INTO ask_log (day, ts, q) VALUES (?1, ?2, ?3)').bind(day, ts, q).run()
    },
    async listLogs() {
      const { results } = await db.prepare('SELECT q, day AS date FROM ask_log ORDER BY ts DESC, id DESC').all()
      return results
    },
    async cleanup(today, limitDay, now) {
      const last = await db.prepare("SELECT value FROM ask_meta WHERE key = 'cleaned'").first('value')
      if (last === today) return
      await db.batch([
        db.prepare('DELETE FROM ask_daily WHERE day < ?1').bind(limitDay),
        db.prepare('DELETE FROM ask_log WHERE day < ?1').bind(limitDay),
        db.prepare('DELETE FROM ask_attempts WHERE ts < ?1').bind(now - 86400e3),
        db
          .prepare("INSERT INTO ask_meta (key, value) VALUES ('cleaned', ?1) ON CONFLICT (key) DO UPDATE SET value = excluded.value")
          .bind(today),
      ])
    },
  }
}

// 로컬 개발용. Node 하나에서 순서대로 돌아서 원자성 문제 없음
export function memoryStore() {
  const daily = new Map() // `${day}|${who}` → count
  let attempts = [] // { id, who, ts }
  let logs = [] // { day, ts, q }
  let cleaned = null
  let seq = 0
  const k = (day, who) => `${day}|${who}`
  return {
    async incrDaily(day, who) {
      const n = (daily.get(k(day, who)) || 0) + 1
      daily.set(k(day, who), n)
      return n
    },
    async decrDaily(day, who) {
      daily.set(k(day, who), Math.max((daily.get(k(day, who)) || 0) - 1, 0))
    },
    async getDaily(day, who) {
      return daily.get(k(day, who)) || 0
    },
    async addAttempt(who, now) {
      const id = ++seq
      attempts.push({ id, who, ts: now })
      return { id, recent: attempts.filter((a) => a.who === who && a.ts > now - MINUTE).length }
    },
    async removeAttempt(id) {
      attempts = attempts.filter((a) => a.id !== id)
    },
    async addLog(day, ts, q) {
      logs.push({ day, ts, q })
    },
    async listLogs() {
      return [...logs].sort((a, b) => b.ts - a.ts).map((l) => ({ q: l.q, date: l.day }))
    },
    async cleanup(today, limitDay, now) {
      if (cleaned === today) return
      for (const key of daily.keys()) if (key.split('|')[0] < limitDay) daily.delete(key)
      logs = logs.filter((l) => l.day >= limitDay)
      attempts = attempts.filter((a) => a.ts >= now - 86400e3)
      cleaned = today
    },
  }
}
