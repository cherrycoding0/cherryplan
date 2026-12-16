// /api/ask-julie → server/ask-julie.js. 저장소는 D1 바인딩 ASK_DB
// 어떤 오류든 내부 정보 없이 502 한 가지로만 응답
import { askJulie, allowedOrigin, RETRY } from '../../server/ask-julie.js'
import { d1Store } from '../../server/ask-julie-store.js'
import { toEvent, toResponse } from '../../server/http.js'

export async function onRequest(context) {
  const env = context.env || {}
  const event = await toEvent(context.request)
  let result
  try {
    result = await askJulie(event, env, env.ASK_DB ? d1Store(env.ASK_DB) : null)
  } catch (err) {
    console.error('[ask-julie] 처리 실패:', err?.name)
    const origin = allowedOrigin(event.headers.origin, env, event.selfOrigin)
    const headers = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', Vary: 'Origin' }
    if (origin) headers['Access-Control-Allow-Origin'] = origin
    result = { statusCode: 502, headers, body: JSON.stringify({ error: RETRY }) }
  }
  return toResponse(result)
}
