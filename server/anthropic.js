// AI 프록시 — Google Gemini 사용, API 키는 서버(환경변수)에서만 처리
// 클라이언트는 기존 Claude 형식({ system, messages })으로 요청/응답을 주고받음
// 비밀번호(x-sync-password 헤더 ↔ 서버 환경변수 SYNC_PASSWORD)가 맞아야 호출 가능
import { createHash, timingSafeEqual } from 'node:crypto'

const cors = () => ({
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
})

// 입력 상한
const MAX_BODY_BYTES = 20000   // 요청 body 전체
const MAX_MESSAGES = 4         // messages 개수
const MAX_MESSAGE_CHARS = 4000 // messages content 합계
const MAX_SYSTEM_CHARS = 1000  // system 프롬프트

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

const reply = (statusCode, body) => ({ statusCode, headers: cors(), body: JSON.stringify(body) })

// env: 환경변수 (Pages 는 context.env, 로컬 vite 는 .env)
export const handler = async (event, env = process.env) => {
  if (event.httpMethod !== 'POST') {
    return reply(405, { error: 'Method Not Allowed' })
  }

  const auth = checkPassword(event.headers || {}, env)
  if (auth === 'unset') return reply(503, { error: 'AI 비밀번호가 서버에 설정되지 않았어요.' })
  if (auth !== 'ok') return reply(401, { error: '비밀번호가 틀렸어요' })

  const apiKey = env.GEMINI_API_KEY
  if (!apiKey) {
    return reply(503, { error: 'AI 기능이 아직 설정되지 않았어요.' })
  }

  const raw = event.body || '{}'
  if (Buffer.byteLength(raw, 'utf8') > MAX_BODY_BYTES) {
    return reply(413, { error: '입력이 너무 길어요' })
  }

  let body
  try { body = JSON.parse(raw) } catch { return reply(400, { error: '요청 형식이 올바르지 않아요' }) }
  const messages = Array.isArray(body?.messages) ? body.messages : null
  if (!messages || messages.length === 0
      || messages.some((m) => !m || typeof m.content !== 'string')
      || (body.system !== undefined && typeof body.system !== 'string')) {
    return reply(400, { error: '요청 형식이 올바르지 않아요' })
  }
  const totalChars = messages.reduce((n, m) => n + m.content.length, 0)
  if (messages.length > MAX_MESSAGES || totalChars > MAX_MESSAGE_CHARS
      || (body.system || '').length > MAX_SYSTEM_CHARS) {
    return reply(413, { error: `입력이 너무 길어요 (최대 ${MAX_MESSAGE_CHARS.toLocaleString()}자)` })
  }

  try {
    // 기존 Claude 형식 body → Gemini 형식 변환
    const userText = messages.map((m) => m.content).join('\n')
    const payload = {
      contents: [{ role: 'user', parts: [{ text: userText }] }],
      // thinking 모델이 내부 추론에 토큰을 쓰므로 여유 있게 + JSON 강제 출력
      generationConfig: { maxOutputTokens: 4096, responseMimeType: 'application/json' },
    }
    if (body.system) {
      payload.systemInstruction = { parts: [{ text: body.system }] }
    }

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${apiKey}`,
      { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }
    )

    if (!res.ok) {
      const errText = await res.text()
      console.error('[anthropic] Gemini 오류:', res.status, errText)
      return reply(res.status, { error: 'AI 오류' })
    }

    const data = await res.json()
    const parts = data?.candidates?.[0]?.content?.parts || []
    const text = parts.map((p) => p.text || '').join('')
    // Gemini 응답 → 기존 Claude 형식으로 감싸서 반환 (클라이언트가 그대로 파싱)
    return { statusCode: 200, headers: cors(), body: JSON.stringify({ content: [{ text }] }) }
  } catch (err) {
    console.error('[anthropic] 요청 실패:', err)
    return reply(500, { error: 'AI 요청에 실패했어요' })
  }
}
