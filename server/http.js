// Pages Functions 진입점 공용 변환.
// server/*.js 본체는 event 모양 입력 { httpMethod, path, headers, queryStringParameters, body, selfOrigin } 을 받고
// { statusCode, headers, body } 를 돌려준다. 여기서 Request → event, 결과 → Response 로 바꾼다.

export async function toEvent(request) {
  const url = new URL(request.url)
  const method = request.method.toUpperCase()
  return {
    httpMethod: method,
    path: url.pathname,
    headers: Object.fromEntries([...request.headers].map(([k, v]) => [k.toLowerCase(), v])),
    queryStringParameters: Object.fromEntries(url.searchParams),
    body: method === 'GET' || method === 'HEAD' ? '' : await request.text(),
    selfOrigin: url.origin,
  }
}

export function toResponse(result) {
  const noBody = result.statusCode === 204 || result.statusCode === 304
  return new Response(noBody ? null : result.body ?? '', {
    status: result.statusCode,
    headers: result.headers || {},
  })
}

// handler(event, env) 를 Pages 의 onRequest(context) 로 감싼다
export function pagesHandler(handler) {
  return async (context) => toResponse(await handler(await toEvent(context.request), context.env || {}))
}
