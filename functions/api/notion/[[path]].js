// /api/notion/* → server/notion-proxy.js (경로 전체를 받아 허용 목록과 비교)
import { handler } from '../../../server/notion-proxy.js'
import { pagesHandler } from '../../../server/http.js'

export const onRequest = pagesHandler(handler)
