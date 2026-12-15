import { useSyncExternalStore } from 'react'

// Ask Julie 켜짐 여부·오늘 남은 횟수 공유 저장소.
// 메인 AI 창과 구석 치즈냥 창이 같은 값을 보도록 한 곳에서만 들고 있는다.
export const ASK_URL = '/.netlify/functions/ask-julie'
export const ASK_DAILY = 10

// chats: 창별(hero = 메인 AI 창, panel = 구석 치즈냥 창) 마지막 질문·답변 { answer, pending }.
// 구석 창은 닫혔다 열려도 그대로 보이도록 컴포넌트가 아니라 여기에 둔다
let state = { status: 'loading', remaining: ASK_DAILY, chats: {} } // status: loading | on | off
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

const EMPTY_CHAT = { answer: null, pending: false } // answer: { q, a, sources, error }

export function getAskChat(scope) {
  return state.chats[scope] || EMPTY_CHAT
}

export function setAskChat(scope, next) {
  emit({ chats: { ...state.chats, [scope]: { ...getAskChat(scope), ...next } } })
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
