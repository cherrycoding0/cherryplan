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

// "17만 명" → { num: 17, before: '', after: '만 명' }
function splitNumber(text) {
  const m = String(text).match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/)
  if (!m) return null
  return { before: m[1], num: Number(m[2]), after: m[3], decimals: (m[2].split('.')[1] || '').length }
}

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)

// 화면에 보이면 0 에서 목표값까지 카운트업 (끝으로 갈수록 느려짐)
export function CountUp({ value, duration = 1400, className = '' }) {
  const parts = splitNumber(value)
  const [ref, seen] = useInViewOnce({ threshold: 0.6 })
  const [shown, setShown] = useState(() => (parts && !prefersReducedMotion() ? 0 : parts?.num))

  useEffect(() => {
    if (!parts || !seen) return
    if (prefersReducedMotion()) {
      setShown(parts.num)
      return
    }
    let raf
    const start = performance.now()
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      setShown(parts.num * easeOutCubic(t))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen])

  if (!parts) return <span className={className}>{value}</span>
  const num = parts.decimals ? shown.toFixed(parts.decimals) : Math.round(shown)
  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">
        {parts.before}
        <span className="tabular-nums">{num}</span>
        {parts.after}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  )
}
