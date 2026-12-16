// /api/book-search → server/book-search.js
import { handler } from '../../server/book-search.js'
import { pagesHandler } from '../../server/http.js'

export const onRequest = pagesHandler(handler)
