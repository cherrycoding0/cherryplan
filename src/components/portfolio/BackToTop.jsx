import { useEffect, useState } from 'react'
import { HOME_LINK_ID, scrollToTop } from './PortfolioHeader'

// 화면 높이 1배 이상 내려가면 true, 맨 위 근처(화면 높이 절반 미만)로 오면 false. 그 사이는 직전 상태 유지
export function useScrolledPastViewport() {
  const [past, setPast] = useState(false)
  useEffect(() => {
    const check = () => {
      const y = window.scrollY
      const vh = window.innerHeight
      setPast((prev) => (prev ? y >= vh * 0.5 : y >= vh))
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
  }, [])
  return past
}

// 위로가기 버튼: 구석 치즈냥 바로 위(간격 10px)에 쌓임. 치즈냥이 숨은 구간에선 치즈냥 자리에.
// 위치(bottom)는 CornerCat 이 --cb(치즈냥 bottom) 와 aboveCat 으로 정함. 40px(768px 미만 36px), 가운데 맞춤
// 누르면 맨 위로(동작 줄이기면 바로) → 헤더 이름 링크로 포커스
export default function BackToTop({ visible, aboveCat, catBottom }) {
  // 치즈냥(56px / 64px)이 둥둥 떠 가장 높이 올라간 4px 위에서도 10px 띄움, 또는 치즈냥 자리. 가로는 치즈냥 가운데
  const pos = aboveCat
    ? 'bottom-[calc(var(--cb,16px)+70px)] md:bottom-[calc(var(--cb,24px)+78px)]'
    : 'bottom-[var(--cb,16px)] md:bottom-[var(--cb,24px)]'

  function goTop() {
    scrollToTop()
    document.getElementById(HOME_LINK_ID)?.focus({ preventScroll: true })
  }

  return (
    <button
      type="button"
      onClick={goTop}
      aria-label="맨 위로"
      style={catBottom != null ? { '--cb': `${catBottom}px` } : undefined}
      aria-hidden={!visible}
      tabIndex={visible ? undefined : -1}
      className={`pf-back-top fixed z-40 right-[26px] md:right-9 ${pos} ${visible ? '' : 'is-hidden'} w-9 h-9 md:w-10 md:h-10 rounded-full bg-white border-2 border-pf-band text-pf-accent shadow-[0_6px_14px_-4px_rgba(255,107,138,0.5)] hover:border-[#FF6B8A] flex items-center justify-center cursor-pointer`}
    >
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] md:w-5 md:h-5" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
        <path d="M12 19V5M5.5 11.5L12 5l6.5 6.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  )
}
