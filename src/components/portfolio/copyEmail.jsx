import { useEffect, useRef, useState } from 'react'
import { profile } from '../../data/portfolio'

// 메일 주소 복사 (홈 상단 Contact 버튼, Contact 띠 [복사] 공통). 결과는 CopyToast 가 화면 아래에 보여 준다.
const EVENT = 'pf-copy-toast'

function copyWithInput(text) {
  const input = document.createElement('textarea')
  input.value = text
  input.setAttribute('readonly', '')
  input.style.position = 'fixed'
  input.style.top = '0'
  input.style.left = '-9999px'
  input.style.opacity = '0'
  document.body.appendChild(input)
  input.select()
  input.setSelectionRange(0, text.length) // iOS Safari
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  document.body.removeChild(input)
  return ok
}

export async function copyEmail() {
  const email = profile.email
  let ok = false
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(email)
      ok = true
    }
  } catch {
    ok = false
  }
  if (!ok) ok = copyWithInput(email)
  window.dispatchEvent(
    new CustomEvent(EVENT, { detail: ok ? { text: '메일 주소를 복사했어요', ms: 2000 } : { text: email, ms: 6000 } })
  )
  return ok
}

// 화면 아래 안내. 포트폴리오 화면에 한 번만 둔다(PortfolioFooter).
export function CopyToast() {
  const [msg, setMsg] = useState('')
  const timer = useRef(null)

  useEffect(() => {
    const onToast = (e) => {
      clearTimeout(timer.current)
      setMsg(e.detail.text)
      timer.current = setTimeout(() => setMsg(''), e.detail.ms)
    }
    window.addEventListener(EVENT, onToast)
    return () => {
      window.removeEventListener(EVENT, onToast)
      clearTimeout(timer.current)
    }
  }, [])

  // aria-live 영역은 항상 두고 안의 글만 바꿔야 화면 읽기 프로그램이 읽는다
  return (
    <div
      aria-live="polite"
      className="fixed inset-x-0 bottom-6 z-50 flex justify-center px-4 pointer-events-none"
    >
      {msg && (
        <div className="px-4 py-2.5 rounded-lg bg-pf-ink text-white text-sm font-semibold select-all pointer-events-auto break-all">
          {msg}
        </div>
      )}
    </div>
  )
}
