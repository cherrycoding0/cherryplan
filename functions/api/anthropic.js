// /api/anthropic → server/anthropic.js
import { handler } from '../../server/anthropic.js'
import { pagesHandler } from '../../server/http.js'

export const onRequest = pagesHandler(handler)
