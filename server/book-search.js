// 도서 검색 프록시 — 카카오 책 검색 API. REST API 키는 서버(환경변수 KAKAO_REST_API_KEY)에서만 사용
// 응답은 독서 기록(ReadingLog)이 쓰던 모양 그대로: { item: [{ title, author, publisher, cover, isbn, isbn13, pubDate, link }] }

const cors = () => ({
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
})

const reply = (statusCode, body) => ({ statusCode, headers: cors(), body: JSON.stringify(body) })

// 입력 상한
const MAX_QUERY_CHARS = 100
const MAX_RESULTS = 20

// env: 환경변수 (Pages 는 context.env, 로컬 vite 는 .env)
export const handler = async (event, env = process.env) => {
  if (event.httpMethod !== 'GET') {
    return reply(405, { error: 'Method Not Allowed' })
  }

  const apiKey = env.KAKAO_REST_API_KEY
  if (!apiKey) {
    return reply(503, { error: '도서 검색이 아직 설정되지 않았어요.', item: [] })
  }

  const qs = event.queryStringParameters || {}
  const query = String(qs.Query ?? qs.query ?? '').trim()
  if (!query) return reply(200, { item: [] })
  if (query.length > MAX_QUERY_CHARS) return reply(413, { error: '검색어가 너무 길어요', item: [] })

  const size = Math.min(Math.max(parseInt(qs.MaxResults ?? qs.size, 10) || 8, 1), MAX_RESULTS)
  const url = `https://dapi.kakao.com/v3/search/book?query=${encodeURIComponent(query)}&size=${size}`

  try {
    const res = await fetch(url, { headers: { Authorization: `KakaoAK ${apiKey}` } })
    if (!res.ok) {
      console.error('[book-search] 카카오 오류:', res.status)
      return reply(502, { error: '검색에 실패했어요', item: [] })
    }
    const data = await res.json()
    const item = (data.documents || []).map((d) => {
      const isbns = String(d.isbn || '').split(' ').filter(Boolean)
      return {
        title: d.title || '',
        author: (d.authors || []).join(', '),
        publisher: d.publisher || '',
        cover: d.thumbnail || '',
        isbn: isbns.find((n) => n.length === 10) || '',
        isbn13: isbns.find((n) => n.length === 13) || '',
        pubDate: (d.datetime || '').slice(0, 10),
        link: d.url || '',
      }
    })
    return reply(200, { item })
  } catch (err) {
    console.error('[book-search] 검색 실패:', err)
    return reply(500, { error: '검색에 실패했어요', item: [] })
  }
}
