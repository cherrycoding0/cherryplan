import { useEffect, useRef, useState } from 'react'

// 포트폴리오 움직임 공통. 라이브러리 없이 CSS + IntersectionObserver.
// prefers-reduced-motion: reduce 면 모두 끄고 바로 최종 상태로 보여 준다.

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

// 요소가 화면에 처음 들어오면 true (한 번만)
// 기본값: 조금이라도(화면 아래 10% 위로) 들어오면. 비율 기준은 화면보다 긴 섹션에서 영영 안 켜질 수 있어 쓰지 않음
export function useInViewOnce(options = { threshold: 0, rootMargin: '0px 0px -10% 0px' }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || seen) return
    if (!('IntersectionObserver' in window)) {
      setSeen(true)
      return
    }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        setSeen(true)
        io.disconnect()
      }
    }, options)
    io.observe(el)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen])
  return [ref, seen]
}

// 섹션 등장: 아래 16px 에서 0.5초 동안 떠오르며 나타남 (index.css .pf-reveal)
export function Reveal({ as: Tag = 'section', className = '', children, ...rest }) {
  const [ref, seen] = useInViewOnce()
  return (
    <Tag ref={ref} className={`pf-reveal ${seen ? 'is-in' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

// 카드·칩 묶음: 묶음이 화면에 들어오면 안의 .pf-pop 이 순서대로(style --i) 살짝 커졌다 자리 잡음 (index.css .pf-pop)
export function PopGroup({ as: Tag = 'div', className = '', children, ...rest }) {
  const [ref, seen] = useInViewOnce()
  return (
    <Tag ref={ref} className={`pf-pop-group ${seen ? 'is-in' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
