import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { profile } from '../../data/portfolio'
import CatAvatar from './CatAvatar'
import AskArea from './AskJulie'
import { HERO_AI_ID } from './HeroAiWindow'
import { usePomodoroContext } from '../../context/PomodoroContext'
import { jumpToSection } from './sectionJump'
import BackToTop, { useScrolledPastViewport } from './BackToTop'

// 화면 오른쪽 아래 구석 치즈냥 버튼. 메인 AI 창이 화면 위로 지나가면 통통 튀어나온다.
// 누르면 Ask Julie 작은 창(PC: 버튼 위 / 768px 미만: 아래에서 올라오는 시트). 질문·남은 횟수는 메인 창과 공유
// body 로 포털: 페이지 전환 효과가 <main> 에 transform 을 남겨 fixed 가 화면 대신 main 에 붙는 걸 피함
const BUBBLE_MS = 4000
const BUBBLES = [
  { text: '궁금한 거 물어보세요' },
  { text: '방명록도 놀러 와요', href: profile.guestbook },
  { text: '프로젝트 구경하고 가요' },
]

const BUBBLE_BASE =
  'pf-bubble-in absolute whitespace-nowrap rounded-full bg-white border border-pf-band px-3.5 py-1.5 text-[13px] font-semibold text-pf-ink shadow-[0_6px_16px_-6px_rgba(255,107,138,0.6)] after:content-[\'\'] after:absolute after:border-[6px] after:border-transparent'
// 기본: 버튼 위. 위로가기 버튼이 위에 있을 땐 겹치지 않게 버튼 왼쪽(꼬리가 오른쪽).
// 세로 가운데는 transform 대신 margin(등장 애니메이션이 transform 을 쓰므로)
const BUBBLE_ABOVE = `${BUBBLE_BASE} right-0 bottom-full mb-3 after:right-6 after:top-full after:border-t-white`
const BUBBLE_LEFT = `${BUBBLE_BASE} right-full mr-3 top-1/2 -mt-[16px] after:left-full after:top-1/2 after:-translate-y-1/2 after:border-l-white`

// 말풍선 3개를 4초 간격으로 한 바퀴만 돌린다. start 가 처음 true 가 되면 시작
function useBubbleCycle(start) {
  const [index, setIndex] = useState(-1)
  const timers = useRef(null)
  // 한 번 시작하면 끝까지 돈다(숨겨져도 이어서). 언마운트 때만 정리
  useEffect(() => () => timers.current?.forEach(clearTimeout), [])
  useEffect(() => {
    if (!start || timers.current) return
    setIndex(0)
    timers.current = BUBBLES.map((_, i) =>
      setTimeout(() => setIndex(i + 1 < BUBBLES.length ? i + 1 : -1), BUBBLE_MS * (i + 1))
    )
  }, [start])
  return index
}

// 전역 포모도로 플로팅(App.jsx, data-pomodoro-float)이 보이면 그 위로 12px 띄워 쌓을 bottom(px). 안 보이면 null
const STACK_GAP = 12
function usePomodoroStackBottom() {
  const { isActive } = usePomodoroContext()
  const [bottom, setBottom] = useState(null)
  useEffect(() => {
    if (!isActive) {
      setBottom(null)
      return undefined
    }
    let el = null
    const measure = () => {
      el = el || document.querySelector('[data-pomodoro-float]')
      if (!el) return setBottom(null)
      setBottom(Math.round(window.innerHeight - el.getBoundingClientRect().top + STACK_GAP))
    }
    const ro = 'ResizeObserver' in window ? new ResizeObserver(measure) : null
    // 포모도로 버튼은 같은 렌더에서 막 생기므로 한 박자 뒤에 잰다
    const t = setTimeout(() => {
      measure()
      if (el) ro?.observe(el)
    }, 0)
    window.addEventListener('resize', measure)
    return () => {
      clearTimeout(t)
      ro?.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [isActive])
  return bottom
}

export default function CornerCat() {
  const [pastHero, setPastHero] = useState(false)
  const [open, setOpen] = useState(false)
  const buttonRef = useRef(null)
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  const wasOpen = useRef(false)
  // 근거 링크로 닫을 때 갈 섹션 id. 있으면 닫힌 뒤 버튼 대신 그 섹션 제목으로 포커스
  const jumpTo = useRef(null)
  const shown = pastHero || open
  const bubble = useBubbleCycle(shown)
  const stackBottom = usePomodoroStackBottom()
  // 위로가기: 화면 1배 이상 내려갔고 Ask Julie 창이 닫혀 있을 때. 치즈냥이 보이면 그 위, 숨었으면 그 자리
  const pastViewport = useScrolledPastViewport()
  const backVisible = pastViewport && !open
  const BUBBLE_CLASS = backVisible ? BUBBLE_LEFT : BUBBLE_ABOVE

  // 메인 AI 창이 화면에 보이면 숨김, 화면 위로 지나가면 등장
  useEffect(() => {
    const el = document.getElementById(HERO_AI_ID)
    if (!el || !('IntersectionObserver' in window)) return undefined
    const io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // 열릴 때 입력창(못 쓰면 닫기 버튼)으로 포커스, 닫히면 버튼으로 복귀. Esc 로 닫기
  useEffect(() => {
    if (open) {
      wasOpen.current = true
      const t = setTimeout(() => {
        const input = panelRef.current?.querySelector('input:not([disabled])')
        ;(input || closeRef.current)?.focus()
      }, 0)
      const onKey = (e) => e.key === 'Escape' && setOpen(false)
      document.addEventListener('keydown', onKey)
      return () => {
        clearTimeout(t)
        document.removeEventListener('keydown', onKey)
      }
    }
    if (jumpTo.current) {
      // 창을 먼저 닫고(이 렌더에서 사라짐) → 섹션으로 스크롤 → 제목 포커스 → 반짝
      const id = jumpTo.current
      jumpTo.current = null
      jumpToSection(id)
    } else if (wasOpen.current) {
      buttonRef.current?.focus()
    }
    return undefined
  }, [open])

  function closeAndJump(id) {
    jumpTo.current = id
    setOpen(false)
  }

  const current = !open && bubble >= 0 ? BUBBLES[bubble] : null

  return createPortal(
    <>
      {open && (
        <>
          {/* 768px 미만: 뒤를 살짝 어둡게, 누르면 닫힘 */}
          <div className="md:hidden fixed inset-0 z-40 bg-pf-ink/40" aria-hidden="true" onClick={() => setOpen(false)} />
          {/* 포모도로 위로 올라갔으면 창도 버튼(64px) + 16px 위로 (--panel-bottom) */}
          <div
            ref={panelRef}
            id="corner-ask-julie"
            role="dialog"
            aria-label="Ask Julie"
            style={stackBottom != null ? { '--panel-bottom': `${stackBottom + 64 + 16}px` } : undefined}
            className="pf-panel-in fixed z-50 inset-x-0 bottom-0 max-h-[85vh] rounded-t-[20px] md:inset-x-auto md:right-6 md:bottom-[var(--panel-bottom,104px)] md:w-[380px] md:max-h-[calc(100vh-128px)] md:rounded-[20px] bg-pf-ink shadow-[0_24px_60px_-12px_rgba(26,26,46,0.55)] flex flex-col overflow-hidden"
          >
            <div className="flex items-center gap-2.5 pl-4 pr-1 h-12 border-b border-white/10 shrink-0">
              <CatAvatar variant="head" size={24} decorative />
              <span className="pf-mono text-[13px] text-[#C9CAD6]">Ask Julie</span>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Ask Julie 닫기"
                className="ml-auto w-11 h-11 flex items-center justify-center bg-transparent border-0 rounded-full text-[#C9CAD6] hover:text-white cursor-pointer"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <div className="px-5 pt-4 pb-6 overflow-y-auto overscroll-contain">
              <AskArea inPanel onSource={closeAndJump} />
            </div>
          </div>
        </>
      )}

      <BackToTop visible={backVisible} aboveCat={shown} catBottom={stackBottom} />

      <div
        className={`pf-corner-cat fixed z-40 right-4 bottom-4 md:right-6 md:bottom-6 ${shown ? '' : 'is-hidden'}`}
        style={stackBottom != null ? { bottom: stackBottom } : undefined}
        aria-hidden={!shown}
      >
        {current &&
          (current.href ? (
            <a key={bubble} href={current.href} target="_blank" rel="noopener noreferrer" className={`${BUBBLE_CLASS} hover:text-pf-accent`}>
              {current.text} →<span className="sr-only">(새 탭)</span>
            </a>
          ) : (
            <p key={bubble} className={`m-0 pointer-events-none ${BUBBLE_CLASS}`} aria-hidden="true">
              {current.text}
            </p>
          ))}
        <div className="pf-float">
          <button
            ref={buttonRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Ask Julie 열기"
            aria-expanded={open}
            aria-controls={open ? 'corner-ask-julie' : undefined}
            className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-white border-2 border-pf-band shadow-[0_8px_20px_-4px_rgba(255,107,138,0.6)] hover:shadow-[0_10px_24px_-4px_rgba(232,67,147,0.6)] flex items-center justify-center cursor-pointer transition-shadow"
          >
            <CatAvatar variant="head" size={40} decorative className="md:!w-11 md:!h-11" />
          </button>
        </div>
      </div>
    </>,
    document.body
  )
}
