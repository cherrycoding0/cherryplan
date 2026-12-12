// 노션 동기화·AI 기능 비밀번호
// 비밀번호 판정은 서버(Netlify Function)가 한다. 클라이언트는 사용자가 입력한 값을
// 이번 탭 세션 동안 보관했다가 x-sync-password 헤더로 보내고, 401이 오면 지운다.
const KEY = 'cherryplan_sync_pw'
const LEGACY_KEY = 'cherryplan_sync_auth' // 예전 방식('true' 저장) 키

export class SyncAuthError extends Error {
  constructor() {
    super('비밀번호가 틀렸어요')
    this.name = 'SyncAuthError'
  }
}

export function isAuthError(err) {
  return err instanceof SyncAuthError || err?.name === 'SyncAuthError'
}

export function getSyncPassword() {
  try { return sessionStorage.getItem(KEY) || '' } catch { return '' }
}

export function setSyncPassword(pw) {
  try {
    sessionStorage.setItem(KEY, pw)
    sessionStorage.removeItem(LEGACY_KEY)
  } catch { /* 저장 불가 환경이면 이번 요청만 실패 */ }
}

export function clearSyncPassword() {
  try { sessionStorage.removeItem(KEY) } catch { /* noop */ }
}

// 헤더에는 비ASCII 문자를 넣을 수 없어 인코딩해서 보냄 (서버에서 디코드)
export function authHeaders() {
  const pw = getSyncPassword()
  return pw ? { 'x-sync-password': encodeURIComponent(pw) } : {}
}
