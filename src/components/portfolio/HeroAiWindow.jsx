import { useEffect, useRef, useState } from 'react'
import { heroScript } from '../../data/portfolio'
import { prefersReducedMotion, useInViewOnce } from './motion'
import CatAvatar from './CatAvatar'
import AskArea from './AskJulie'

// 메인 01 오른쪽 "julie-ai" 창. 실제 작업 기록을 재구성한 대화를 한 줄씩 재생한다.
// 재생이 끝나면 질문 영역(Ask Julie, AskJulie.jsx)을 보여 준다.
export const ASK_ENABLED = true
// 구석 치즈냥(CornerCat)이 이 창이 화면에 보이는지 지켜볼 때 쓰는 id
export const HERO_AI_ID = 'julie-ai-window'

const START_DELAY_MS = 1000 // 창이 60% 보인 뒤 기다리는 시간
const REPLAY_DELAY_MS = 300 // 다시 재생 누른 뒤
const CHAR_MS = 30 // "AI" 줄 글자당
const LINE_GAP_MS = 600 // 줄 사이 쉼
const WHO_COLOR = { 나: 'text-[#FF8FA8]', AI: 'text-[#8FD3FF]' }

// 재생 일정: "나" 줄은 한 번에, "AI" 줄은 한 글자씩. [시각, 줄, 글자 수] 목록
function buildSchedule(lines, startMs) {
  const steps = []
  let t = startMs
  lines.forEach((line, i) => {
    const len = line.text.length
    if (line.who === 'AI') {
      for (let c = 1; c <= len; c++) steps.push([t + (c - 1) * CHAR_MS, i, c])
      t += len * CHAR_MS
    } else {
      steps.push([t, i, len])
    }
    t += LINE_GAP_MS
  })
  steps.push([t - LINE_GAP_MS, lines.length, 0]) // 끝
  return steps
}

export default function HeroAiWindow() {
  const total = heroScript.length
  const done = { line: total, chars: 0 }
  // pos: line 앞의 줄은 다 보이고, line 줄은 chars 글자까지 보임
  const [pos, setPos] = useState(() => (prefersReducedMotion() ? done : { line: 0, chars: 0 }))
  const [run, setRun] = useState(0) // 다시 재생할 때마다 +1
  const timers = useRef([])
  // 창이 화면에 60% 이상 보이면 1초 뒤 처음 한 번 재생 시작
  const [winRef, seen] = useInViewOnce({ threshold: 0.6 })

  useEffect(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    if (prefersReducedMotion()) {
      setPos(done)
      return
    }
    if (!seen) return
    setPos({ line: 0, chars: 0 })
    const steps = buildSchedule(heroScript, run === 0 ? START_DELAY_MS : REPLAY_DELAY_MS)
    for (const [at, line, chars] of steps) {
      timers.current.push(setTimeout(() => setPos({ line, chars }), at))
    }
    return () => timers.current.forEach(clearTimeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run, total, seen])

  const playing = pos.line < total
  // 커서: 지금 쓰는 줄 끝 (아직 글자가 없으면 바로 앞 줄 끝, 첫 줄 전이면 첫 줄 앞)
  const cursorLine = pos.chars > 0 || pos.line === 0 ? pos.line : pos.line - 1

  return (
    <div id={HERO_AI_ID} ref={winRef} className="w-full rounded-[20px] bg-pf-ink shadow-[0_24px_60px_-12px_rgba(26,26,46,0.45)] overflow-hidden">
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
        {/* 화면 읽기용: 전체 대화를 한 번에 */}
        <ol className="sr-only">
          {heroScript.map((line, i) => (
            <li key={i}>
              {line.who}: {line.text}
            </li>
          ))}
        </ol>
        {/* 4줄 전체 글자를 투명하게 깔아 자리를 잡고, 그 위에 지금까지 쓴 글자만 겹침 → 재생 중 높이 고정 */}
        <ol className="m-0 p-0 list-none flex flex-col gap-3 pf-mono text-[14px] leading-[1.6]" aria-hidden="true">
          {heroScript.map((line, i) => {
            const chars = i < pos.line ? line.text.length : i === pos.line ? pos.chars : 0
            const started = chars > 0
            const cursor = playing && i === cursorLine
            return (
              <li key={i} className="relative flex gap-3">
                <span className={`shrink-0 w-6 font-bold ${WHO_COLOR[line.who] || 'text-[#E4E4EC]'} ${started ? '' : 'invisible'}`}>
                  {/* 화자 "나" 는 치즈냥 얼굴(장식), "AI" 는 글자 */}
                  {line.who === '나' ? <CatAvatar variant="head" size={20} decorative className="mt-px" /> : line.who}
                </span>
                <span className="relative flex-1 min-w-0 break-keep">
                  <span className="invisible">{line.text}</span>
                  <span className="absolute inset-0 text-[#E4E4EC]">
                    {line.text.slice(0, chars)}
                    {cursor && (
                      <span className="pf-blink inline-block align-[-3px] w-2 h-[18px] ml-0.5 bg-[#FF8FA8]" />
                    )}
                  </span>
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
