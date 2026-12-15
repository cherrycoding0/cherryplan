import { useEffect, useRef, useState } from 'react'
import CatAvatar from './CatAvatar'
import { prefersReducedMotion } from './motion'

// 픽셀 하트(7×6 칸). 체리 핑크 + 밝은 점 하나
function PixelHeart() {
  return (
    <svg viewBox="0 0 7 6" width="12" height="11" shapeRendering="crispEdges" aria-hidden="true">
      <path fill="#FF6B8A" d="M1 0h2v1h1V0h2v1h1v2H6v1H5v1H4v1H3V5H2V4H1V3H0V1h1z" />
      <path fill="#FFE4EC" d="M1 1h1v1H1z" />
    </svg>
  )
}

// 하트 5개가 퍼지는 방향(x, y px)과 시작 지연
const HEARTS = [
  { dx: -26, dy: -34, delay: 0 },
  { dx: -12, dy: -46, delay: 60 },
  { dx: 2, dy: -52, delay: 120 },
  { dx: 16, dy: -44, delay: 40 },
  { dx: 28, dy: -32, delay: 100 },
]

// 동작 줄이기용 하트 3개: 고양이 머리 위 제자리 (가운데 기준 x, y px). 이동·크기 변화 없이 opacity 만
const CALM_HEARTS = [
  { x: -20, y: 4 },
  { x: -6, y: -2 },
  { x: 8, y: 4 },
]

// About 이름 옆 치즈냥: 누르면 깡충(0.6초) + 픽셀 하트 5개 톡톡(0.9초). 연타하면 처음부터 다시
// key 를 바꿔 요소를 새로 그려서 애니메이션을 재시작한다.
// 동작 줄이기면 고양이는 가만히, 하트 3개가 제자리에서 나타났다 사라짐(index.css .pf-heart-calm) + 화면 낭독기 "냥!"
export default function PetCat() {
  const [pets, setPets] = useState(0)
  const [say, setSay] = useState('')
  const sayTimer = useRef(null)
  useEffect(() => () => clearTimeout(sayTimer.current), [])

  function pet() {
    setPets((n) => n + 1)
    if (!prefersReducedMotion()) return
    // 연타해도 매번 한 번씩 읽히게 비웠다가 다시 넣고, 잠시 뒤 비움
    clearTimeout(sayTimer.current)
    setSay('')
    sayTimer.current = setTimeout(() => {
      setSay('냥!')
      sayTimer.current = setTimeout(() => setSay(''), 1000)
    }, 50)
  }

  return (
    <button
      type="button"
      onClick={pet}
      aria-label="치즈냥 쓰다듬기"
      className="relative shrink-0 p-0 bg-transparent border-0 rounded-lg cursor-pointer"
    >
      <span key={pets} className={`block ${pets > 0 ? 'pf-hop' : ''}`}>
        <CatAvatar variant="full" size={72} decorative className="max-md:!w-14 max-md:!h-14" />
      </span>
      {pets > 0 && (
        <span key={`h${pets}`} className="pointer-events-none absolute left-1/2 top-2 -ml-1.5" aria-hidden="true">
          {HEARTS.map((h, i) => (
            <span
              key={i}
              className="pf-heart absolute left-0 top-0"
              style={{ '--dx': `${h.dx}px`, '--dy': `${h.dy}px`, animationDelay: `${h.delay}ms` }}
            >
              <PixelHeart />
            </span>
          ))}
        </span>
      )}
      {pets > 0 && (
        <span key={`c${pets}`} className="pointer-events-none absolute left-1/2 top-0" aria-hidden="true">
          {CALM_HEARTS.map((h, i) => (
            <span key={i} className="pf-heart-calm absolute" style={{ left: h.x, top: h.y }}>
              <PixelHeart />
            </span>
          ))}
        </span>
      )}
      <span className="sr-only" role="status" aria-live="polite">
        {say}
      </span>
    </button>
  )
}
