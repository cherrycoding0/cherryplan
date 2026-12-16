// /api/tmdb → server/tmdb.js
import { handler } from '../../server/tmdb.js'
import { pagesHandler } from '../../server/http.js'

export const onRequest = pagesHandler(handler)
