import { useEffect, useState } from 'react'
import { prefersReducedMotion } from './motion'

const SRC = {
  full: { idle: '/portfolio/character/cat-idle.png', blink: '/portfolio/character/cat-blink.png' },
  head: { idle: '/portfolio/character/cat-head-idle.png', blink: '/portfolio/character/cat-head-blink.png' },
}
const BLINK_MS = 150
const MIN_GAP_MS = 4000
const MAX_GAP_MS = 6000

// 치즈냥 캐릭터: idle 을 보여 주다가 4~6초 무작위 간격으로 0.15초 눈 감기. 동작 줄이기면 idle 고정
// decorative: 장식용(AI 창 안의 작은 것)이면 alt="" + aria-hidden
export default function CatAvatar({ variant = 'head', size = 36, decorative = false, className = '' }) {
  const src = SRC[variant] || SRC.head
  const [blink, setBlink] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion()) return undefined
    // 두 이미지를 미리 불러 둬서 깜빡일 때 끊기지 않게
    Object.values(src).forEach((url) => {
      const img = new Image()
      img.src = url
    })
    let gap
    let close
    const schedule = () => {
      gap = setTimeout(() => {
        setBlink(true)
        close = setTimeout(() => {
          setBlink(false)
          schedule()
        }, BLINK_MS)
      }, MIN_GAP_MS + Math.random() * (MAX_GAP_MS - MIN_GAP_MS))
    }
    schedule()
    return () => {
      clearTimeout(gap)
      clearTimeout(close)
    }
  }, [src])

  return (
    <img
      src={blink ? src.blink : src.idle}
      alt={decorative ? '' : 'Julie의 치즈냥 캐릭터'}
      aria-hidden={decorative ? 'true' : undefined}
      width={size}
      height={size}
      draggable="false"
      className={`shrink-0 select-none ${className}`}
      style={{ width: size, height: size }}
    />
  )
}
