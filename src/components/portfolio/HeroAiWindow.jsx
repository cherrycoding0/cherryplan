import { useEffect, useRef, useState } from 'react'
import { heroScript, askSuggestions } from '../../data/portfolio'
import { prefersReducedMotion, useInViewOnce } from './motion'

// 메인 01 오른쪽 "julie-ai" 창. 실제 작업 기록을 재구성한 대화를 한 줄씩 재생한다.
// 질문 영역은 3단계(실제 답변)용 자리. ASK_ENABLED 가 false 면 아예 그리지 않고, true 여도 지금은 요청을 보내지 않는다.
export const ASK_ENABLED = false

const STEP_MS = 1100 // 줄 간격
const FIRST_MS = 400 // 첫 줄까지
const ASK_MAX = 200
const ASK_DAILY = 10

const WHO_COLOR = { 나: 'text-[#FF8FA8]', AI: 'text-[#8FD3FF]' }

function AskArea({ visible }) {
  const [text, setText] = useState('')
  const [answer] = useState(null) // { q, a, source } — 3단계에서 채움

  return (
    // 재생 중에도 자리를 미리 잡아 두어(visibility) 끝날 때 아래 화면이 밀리지 않게 함
    <div className={`mt-5 pt-5 border-t border-white/15 flex flex-col gap-3 ${visible ? '' : 'invisible'}`} aria-hidden={!visible}>
      <p className="m-0 text-[15px] font-semibold text-white">이제 Julie에 대해 물어보세요</p>
      <div className="flex flex-wrap gap-2">
        {askSuggestions.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => setText(q)}
            className="min-h-[44px] px-4 rounded-full border border-white/30 bg-transparent text-sm text-[#E4E4EC] hover:border-white cursor-pointer"
          >
            {q}
          </button>
        ))}
      </div>
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault() // 3단계 전까지 아무 요청도 보내지 않음
        }}
      >
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, ASK_MAX))}
          maxLength={ASK_MAX}
          placeholder="질문을 입력하세요"
          aria-label="Julie에게 질문"
          className="flex-1 min-w-0 min-h-[44px] px-4 rounded-full bg-[#26263F] border border-white/20 text-sm text-white placeholder:text-[#A0A3B1] focus:outline-none focus:border-[#FF8FA8]"
        />
        <button
          type="submit"
          aria-label="질문 보내기"
          className="shrink-0 w-11 h-11 rounded-full bg-pf-accent hover:bg-pf-accent-hover text-white flex items-center justify-center cursor-pointer border-0"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </form>
      <div className="flex justify-between gap-3 text-xs text-[#A0A3B1]">
        <span>AI가 포폴 내용만 근거로 요약한 답변입니다</span>
        <span className="shrink-0 tabular-nums">
          오늘 남은 질문 {ASK_DAILY}/{ASK_DAILY}
        </span>
      </div>
      {answer && (
        <div className="rounded-xl bg-[#26263F] px-4 py-3.5 flex flex-col gap-1.5 text-sm leading-[1.6]">
          <p className="m-0 font-semibold text-[#FF8FA8]">Q. {answer.q}</p>
          <p className="m-0 text-[#E4E4EC]">{answer.a}</p>
          <p className="m-0 text-xs text-[#A0A3B1]">근거: {answer.source}</p>
        </div>
      )}
    </div>
  )
}

export default function HeroAiWindow() {
  const total = heroScript.length
  const [count, setCount] = useState(() => (prefersReducedMotion() ? total : 0))
  const [run, setRun] = useState(0) // 다시 재생할 때마다 +1
  const timers = useRef([])
  // 창이 화면에 30% 이상 보일 때 처음 한 번 재생 시작
  const [winRef, seen] = useInViewOnce({ threshold: 0.3 })

  useEffect(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    if (prefersReducedMotion()) {
      setCount(total)
      return
    }
    if (!seen) return
    setCount(0)
    for (let i = 1; i <= total; i++) {
      timers.current.push(setTimeout(() => setCount(i), FIRST_MS + (i - 1) * STEP_MS))
    }
    return () => timers.current.forEach(clearTimeout)
  }, [run, total, seen])

  const playing = count < total

  return (
    <div ref={winRef} className="w-full rounded-[20px] bg-pf-ink shadow-[0_24px_60px_-12px_rgba(26,26,46,0.45)] overflow-hidden">
      {/* 상단 바 */}
      <div className="flex items-center gap-3 px-4 h-12 border-b border-white/10">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="w-3 h-3 rounded-full bg-[#FF8FA8]" />
          <span className="w-3 h-3 rounded-full bg-[#F6C26B]" />
          <span className="w-3 h-3 rounded-full bg-[#7FCB8B]" />
        </div>
        <span className="pf-mono text-[13px] text-[#C9CAD6]">julie-ai</span>
        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          className="ml-auto min-h-[44px] px-3 bg-transparent border-0 text-xs font-semibold text-[#C9CAD6] hover:text-white cursor-pointer"
        >
          다시 재생
        </button>
      </div>

      <div className="px-5 pt-4 pb-6">
        <p className="m-0 mb-4 text-xs text-[#A0A3B1]">실제 작업 기록을 재구성한 장면</p>
        {/* 4줄 자리를 모두 그려 두고 아직 안 나온 줄은 숨김 → 재생 중 높이 고정 */}
        <ol className="m-0 p-0 list-none flex flex-col gap-3 pf-mono text-[14px] leading-[1.6]" aria-live="off">
          {heroScript.map((line, i) => {
            const shown = i < count
            return (
              <li key={i} className="relative flex gap-3">
                {!shown && playing && i === count && (
                  <span className="pf-blink absolute left-0 top-[3px] w-2 h-[18px] bg-[#FF8FA8]" aria-hidden="true" />
                )}
                <span className={`flex gap-3 ${shown ? 'pf-line-in' : 'invisible'}`}>
                  <span className={`shrink-0 w-6 font-bold ${WHO_COLOR[line.who] || 'text-[#E4E4EC]'}`}>{line.who}</span>
                  <span className="text-[#E4E4EC] break-keep">{line.text}</span>
                </span>
              </li>
            )
          })}
        </ol>
        {ASK_ENABLED && <AskArea visible={!playing} />}
      </div>
    </div>
  )
}
