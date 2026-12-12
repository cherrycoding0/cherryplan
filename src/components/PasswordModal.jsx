import { useState } from 'react'

// 비밀번호 입력 모달 — 맞는지는 서버 응답(401)으로 판정하므로 여기서는 입력값만 넘긴다.
// invalid: 직전 시도가 401이었을 때 true
export default function PasswordModal({ title, invalid = false, onSubmit, onCancel }) {
  const [input, setInput] = useState('')
  const [error, setError] = useState(invalid)

  function handleSubmit(e) {
    e.preventDefault()
    if (!input) {
      setError(true)
      return
    }
    onSubmit(input)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-xl p-6 flex flex-col gap-4 w-72"
      >
        <div>
          <h2 className="font-extrabold text-[#1A1A2E] text-base">{title}</h2>
          <p className="text-xs text-gray-400 mt-1">비밀번호를 입력하세요</p>
        </div>
        <input
          autoFocus
          type="password"
          value={input}
          onChange={(e) => { setInput(e.target.value); setError(false) }}
          placeholder="비밀번호"
          className={`px-4 py-2.5 rounded-xl border text-sm focus:outline-none transition-colors ${
            error ? 'border-red-400 bg-red-50' : 'border-gray-200 focus:border-[#FF6B8A]'
          }`}
        />
        {error && <p className="text-xs text-red-400 -mt-2">비밀번호가 틀렸어요</p>}
        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 py-2 rounded-xl text-sm font-bold text-white"
            style={{ backgroundColor: '#FF6B8A' }}
          >
            확인
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-2 rounded-xl text-sm font-bold text-gray-400 bg-gray-100 hover:bg-gray-200"
          >
            취소
          </button>
        </div>
      </form>
    </div>
  )
}
