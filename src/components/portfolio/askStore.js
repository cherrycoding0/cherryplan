import { useSyncExternalStore } from 'react'

// Ask Julie 켜짐 여부·오늘 남은 횟수 공유 저장소.
// 메인 AI 창과 구석 치즈냥 창이 같은 값을 보도록 한 곳에서만 들고 있는다.
export const ASK_URL = '/.netlify/functions/ask-julie'
export const ASK_DAILY = 10

let state = { status: 'loading', remaining: ASK_DAILY } // status: loading | on | off
let fetched = false
const listeners = new Set()

function emit(next) {
  state = { ...state, ...next }
  listeners.forEach((fn) => fn())
}

export function setAskStatus(status) {
  emit({ status })
}

export function setAskRemaining(remaining) {
  emit({ remaining })
}

// 켜짐 여부와 오늘 남은 횟수 (Gemini 호출 없음). 페이지에서 한 번만 부름
function loadOnce() {
  if (fetched) return
  fetched = true
  fetch(`${ASK_URL}?status=1`)
    .then(async (r) => {
      const data = await r.json().catch(() => ({}))
      // 200 이 아니면(꺼짐 503, 서버 오류 502 등) 질문 버튼 대신 안내 한 줄
      if (!r.ok) return emit({ status: 'off' })
      emit({ status: 'on', ...(typeof data.remaining === 'number' ? { remaining: data.remaining } : {}) })
    })
    .catch(() => emit({ status: 'off' }))
}

function subscribe(fn) {
  listeners.add(fn)
  loadOnce()
  return () => listeners.delete(fn)
}

export function useAskState() {
  return useSyncExternalStore(subscribe, () => state)
}
