import { useState } from 'react'
import PasswordModal from './PasswordModal'
import { getSyncPassword, setSyncPassword, clearSyncPassword, isAuthError } from '../utils/syncAuth'

export default function NotionSyncButton({ onSync, disabled = false, label = '노션 동기화' }) {
  const [state,       setState]       = useState('idle') // idle | loading | done | error
  const [showModal,   setShowModal]   = useState(false)
  const [errMsg,      setErrMsg]      = useState('')
  const [pwInvalid,   setPwInvalid]   = useState(false)

  async function runSync() {
    setState('loading')
    setErrMsg('')
    try {
      const { errors } = await onSync()
      if (errors.length === 0) {
        setState('done')
      } else {
        setState('error')
        setErrMsg(errors[0].error)
      }
    } catch (e) {
      if (isAuthError(e)) {
        // 서버가 401 → 저장한 비밀번호 폐기 후 다시 입력받기
        clearSyncPassword()
        setState('idle')
        setPwInvalid(true)
        setShowModal(true)
        return
      }
      setState('error')
      setErrMsg(e.message)
    } finally {
      setTimeout(() => { setState('idle'); setErrMsg('') }, 5000)
    }
  }

  function handleClick() {
    if (state === 'loading' || disabled) return
    // 비밀번호는 서버가 판정 (공개 배포에서 무단 쓰기 방지)
    if (getSyncPassword()) {
      runSync()
    } else {
      setPwInvalid(false)
      setShowModal(true)
    }
  }

  const styles = {
    idle:    { backgroundColor: '#F5F5F5', color: '#555',    borderColor: '#E0E0E0' },
    loading: { backgroundColor: '#F5F5F5', color: '#999',    borderColor: '#E0E0E0' },
    done:    { backgroundColor: '#E8F5E9', color: '#4CAF50', borderColor: '#4CAF50' },
    error:   { backgroundColor: '#FFEBEE', color: '#F44336', borderColor: '#F44336' },
  }
  const labels = {
    idle:    `↗ ${label}`,
    loading: '⏳ 동기화 중...',
    done:    '✅ 완료',
    error:   '❌ 실패',
  }

  return (
    <>
      <div className="flex flex-col items-end gap-1">
        <button
          onClick={handleClick}
          disabled={state === 'loading' || disabled}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all disabled:opacity-40 whitespace-nowrap"
          style={styles[state]}
          title="노션 DB에 동기화"
        >
          {labels[state]}
        </button>
        {errMsg && (
          <p className="text-xs text-red-400 max-w-xs text-right break-all">{errMsg}</p>
        )}
      </div>

      {showModal && (
        <PasswordModal
          title="🔒 노션 동기화"
          invalid={pwInvalid}
          onSubmit={(pw) => { setSyncPassword(pw); setShowModal(false); runSync() }}
          onCancel={() => setShowModal(false)}
        />
      )}
    </>
  )
}

