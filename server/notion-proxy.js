import { createHash, timingSafeEqual } from 'node:crypto'

// 노션 프록시 — 토큰은 서버에서만 사용.
// src/utils/notionSync.js · AiDiary.jsx 가 실제로 쓰는 경로·메서드만 허용하고(그 외 403),
// 비밀번호(x-sync-password 헤더 ↔ 서버 환경변수 SYNC_PASSWORD) 없이는
// NOTION_PUBLIC_DB_IDS / NOTION_PUBLIC_DIARY_DB_ID 에 등록된 DB의 query만 통과시킨다.

const json = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
  body: JSON.stringify(body),
})

// 32자리 16진수 (하이픈 없는 형태 또는 8-4-4-4-12 UUID 형태)
const ID_RE = /^(?:[0-9a-f]{32}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i
const normId = (id) => id.replace(/-/g, '').toLowerCase()

// notionSync.js 가 호출하는 경로·메서드 (id 자리는 형식 검사 전이라 일단 아무 문자열이나 잡음)
const ROUTES = [
  { method: 'POST',  re: /^\/v1\/search$/,                    kind: 'search' },
  { method: 'POST',  re: /^\/v1\/databases$/,                 kind: 'createDatabase' },
  { method: 'POST',  re: /^\/v1\/databases\/([^/]+)\/query$/, kind: 'query' },
  { method: 'POST',  re: /^\/v1\/pages$/,                     kind: 'createPage' },
  { method: 'PATCH', re: /^\/v1\/pages\/([^/]+)$/,            kind: 'updatePage' },
]

function matchRoute(method, path) {
  for (const r of ROUTES) {
    const m = path.match(r.re)
    if (m && r.method === method) return { kind: r.kind, id: m[1] }
  }
  return null
}

// "id1,id2,..." → 정규화된 ID 배열 (형식이 틀린 값은 무시)
function idList(value) {
  return (value || '')
    .split(',')
    .map((s) => s.trim())
    .filter((s) => ID_RE.test(s))
    .map(normId)
}

const sha256 = (s) => createHash('sha256').update(String(s)).digest()

// 'ok' | 'missing' | 'wrong' | 'unset'
function checkPassword(headers, env) {
  const expected = env.SYNC_PASSWORD
  if (!expected) return 'unset'
  const given = headers['x-sync-password'] ?? headers['X-Sync-Password']
  if (!given) return 'missing'
  // 클라이언트는 encodeURIComponent 로 보냄 (헤더에 한글 등 비ASCII 문자를 못 넣기 때문)
  let decoded
  try { decoded = decodeURIComponent(given) } catch { return 'wrong' }
  return timingSafeEqual(sha256(decoded), sha256(expected)) ? 'ok' : 'wrong'
}

const PUBLIC_DIARY_FILTER = { property: '공개', checkbox: { equals: true } }

// query 에서 노션으로 넘기는 body 키
const QUERY_KEYS = ['filter', 'sorts', 'page_size', 'start_cursor']

function buildQueryBody(raw, forcePublic) {
  let body
  try { body = raw ? JSON.parse(raw) : {} } catch { return null }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return null
  const out = {}
  for (const k of QUERY_KEYS) if (body[k] !== undefined) out[k] = body[k]
  if (forcePublic) {
    // 클라이언트 필터와 and 로 합침 → 어떤 값을 보내도 공개=true 조건을 뺄 수 없음
    out.filter = out.filter && typeof out.filter === 'object'
      ? { and: [PUBLIC_DIARY_FILTER, out.filter] }
      : PUBLIC_DIARY_FILTER
  }
  return JSON.stringify(out)
}

// env: 환경변수 (Pages 는 context.env). 경로는 /api/notion/v1/... → /v1/...
export const handler = async (event, env = process.env) => {
  const notionPath = (event.path || '').replace(/^\/api\/notion(?=\/|$)/, '')
  const method = (event.httpMethod || '').toUpperCase()

  const route = matchRoute(method, notionPath)
  if (!route) return json(403, { error: '허용되지 않은 요청이에요' })

  if (route.id !== undefined && !ID_RE.test(route.id)) {
    return json(400, { error: 'ID 형식이 올바르지 않아요' })
  }

  const auth = checkPassword(event.headers || {}, env)
  const id = route.id ? normId(route.id) : null
  const diaryDbId = idList(env.NOTION_PUBLIC_DIARY_DB_ID)[0] || null
  const isQuery = route.kind === 'query'
  const isDiaryQuery = isQuery && id === diaryDbId

  if (auth !== 'ok') {
    const isPublicQuery = isQuery
      && (isDiaryQuery || idList(env.NOTION_PUBLIC_DB_IDS).includes(id))
    if (!isPublicQuery) {
      // 비밀번호 없이 목록 밖 DB 조회 → 403
      if (isQuery && auth !== 'wrong') return json(403, { error: '허용되지 않은 DB예요' })
      if (auth === 'unset') return json(503, { error: '동기화 비밀번호가 서버에 설정되지 않았어요' })
      return json(401, { error: '비밀번호가 틀렸어요' })
    }
  }

  let body = event.body || undefined
  if (isQuery && (auth !== 'ok' || isDiaryQuery)) {
    // 비밀번호 없는 조회는 허용 키만 전달. AI 일기 DB는 비밀번호가 있어도 공개 일기만.
    body = buildQueryBody(event.body, isDiaryQuery)
    if (body === null) return json(400, { error: '요청 형식이 올바르지 않아요' })
  }

  try {
    const res = await fetch(`https://api.notion.com${notionPath}`, {
      method,
      headers: {
        'Authorization': `Bearer ${env.NOTION_TOKEN}`,
        'Notion-Version': '2022-06-28',
        'Content-Type': 'application/json',
      },
      body,
    })
    const text = await res.text()
    if (!res.ok) {
      // 노션 원문은 로그에만 남기고, 클라이언트에는 오류 코드만 전달
      console.error('[notion-proxy] 노션 오류:', res.status, method, notionPath, text)
      let code = 'unknown'
      let archived = false
      try {
        const data = JSON.parse(text)
        code = typeof data.code === 'string' ? data.code : code
        archived = /archived/i.test(data.message || '')
      } catch { /* 노션이 JSON이 아닌 응답을 준 경우 */ }
      // archived: notionSync.js 가 보관된 페이지를 새로 만드는 판단에 사용
      return json(res.status, archived
        ? { error: '노션 요청에 실패했어요', code, archived: true }
        : { error: '노션 요청에 실패했어요', code })
    }
    return {
      statusCode: res.status,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: text,
    }
  } catch (err) {
    console.error('[notion-proxy] 요청 실패:', err)
    return json(500, { error: '노션 요청에 실패했어요' })
  }
}
