import { useEffect, useRef, useState } from 'react'
import { heroScript, askSuggestions, sections } from '../../data/portfolio'
import { prefersReducedMotion, useInViewOnce } from './motion'
import { copyEmail } from './copyEmail'
import CatAvatar from './CatAvatar'

// 메인 01 오른쪽 "julie-ai" 창. 실제 작업 기록을 재구성한 대화를 한 줄씩 재생한다.
// 재생이 끝나면 질문 영역(Ask Julie): netlify/functions/ask-julie.js 에 묻고 포폴 근거 답변을 보여 준다.
export const ASK_ENABLED = true
const ASK_URL = '/.netlify/functions/ask-julie'

const START_DELAY_MS = 1000 // 창이 60% 보인 뒤 기다리는 시간
const REPLAY_DELAY_MS = 300 // 다시 재생 누른 뒤
const CHAR_MS = 30 // "AI" 줄 글자당
const LINE_GAP_MS = 600 // 줄 사이 쉼
const ASK_MAX = 200
const ASK_DAILY = 10

const WHO_COLOR = { 나: 'text-[#FF8FA8]', AI: 'text-[#8FD3FF]' }

// 서버 오류 → 짧은 안내
function errorText(status, data) {
  if (status === 429 && data?.code === 'minute') return '1분에 3번까지 물어볼 수 있어요. 잠시 후 다시 시도해 주세요.'
  if (status === 429 && data?.code === 'site') return '오늘 받을 수 있는 질문이 모두 찼어요. Contact로 물어봐 주세요.'
  if (status === 403) return '이 주소에서는 질문할 수 없어요.'
  if (status === 400) return data?.error || '질문은 200자까지 쓸 수 있어요.'
  return '잠시 후 다시 시도해 주세요.'
}

// "04 / Career" → "04 Career"
const sourceLabel = (id) => (sections[id]?.label || id).replace(' / ', ' ')

function goToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}

function AskArea({ visible }) {
  const [text, setText] = useState('')
  const [status, setStatus] = useState('loading') // loading | on | off
  const [remaining, setRemaining] = useState(ASK_DAILY)
  const [pending, setPending] = useState(false)
  const [answer, setAnswer] = useState(null) // { q, a, sources, error }
  // 768px 미만: 처음엔 "Julie에게 질문하기" 버튼만. 누르면 펼치고 입력창에 커서
  const [open, setOpen] = useState(false)
  const inputRef = useRef(null)
  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  // 켜짐 여부와 오늘 남은 횟수 (Gemini 호출 없음)
  useEffect(() => {
    let alive = true
    fetch(`${ASK_URL}?status=1`)
      .then(async (r) => {
        const data = await r.json().catch(() => ({}))
        if (!alive) return
        // 200 이 아니면(꺼짐 503, 서버 오류 502 등) 질문 버튼 대신 안내 한 줄
        if (!r.ok) return setStatus('off')
        if (typeof data.remaining === 'number') setRemaining(data.remaining)
        setStatus('on')
      })
      .catch(() => alive && setStatus('off'))
    return () => {
      alive = false
    }
  }, [])

  const used = remaining <= 0

  async function ask(raw) {
    const q = raw.trim().slice(0, ASK_MAX)
    if (!q || pending || used) return
    setPending(true)
    setAnswer({ q })
    try {
      const r = await fetch(ASK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q }),
      })
      const data = await r.json().catch(() => ({}))
      if (typeof data.remaining === 'number') setRemaining(data.remaining)
      if (r.status === 503) {
        setStatus('off')
      } else if (r.ok) {
        setAnswer({ q, a: data.answer, sources: data.sources || [] })
        setText('')
      } else if (r.status === 429 && data.code === 'daily') {
        setRemaining(0)
        setAnswer(null)
      } else {
        setAnswer({ q, error: errorText(r.status, data) })
      }
    } catch {
      setAnswer({ q, error: '잠시 후 다시 시도해 주세요.' })
    } finally {
      setPending(false)
    }
  }

  if (status === 'off') {
    return (
      <div className={`mt-5 pt-5 border-t border-white/15 ${visible ? '' : 'invisible'}`} aria-hidden={!visible}>
        <p className="m-0 text-sm text-[#C9CAD6]">지금은 질문을 받지 않아요</p>
      </div>
    )
  }

  const locked = pending || used

  return (
    // 재생 중에도 자리를 미리 잡아 두어(visibility) 끝날 때 아래 화면이 밀리지 않게 함
    <div className={`mt-5 pt-5 border-t border-white/15 ${visible ? '' : 'invisible'}`} aria-hidden={!visible}>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded="false"
          className="md:hidden w-full min-h-[44px] px-4 rounded-full border border-pf-accent bg-transparent text-[15px] font-semibold text-white hover:bg-white/5 cursor-pointer"
        >
          Julie에게 질문하기
        </button>
      )}
      <div className={`flex flex-col gap-3 ${open ? '' : 'max-md:hidden'}`}>
      <p className="m-0 text-[15px] font-semibold text-white">이제 Julie에 대해 물어보세요</p>
      <div className="flex flex-wrap gap-2">
        {askSuggestions.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => ask(q)}
            disabled={locked}
            className="min-h-[44px] px-4 rounded-full border border-white/30 bg-transparent text-sm text-[#E4E4EC] hover:border-white cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:border-white/30"
          >
            {q}
          </button>
        ))}
      </div>
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          ask(text)
        }}
      >
        <input
          ref={inputRef}
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, ASK_MAX))}
          maxLength={ASK_MAX}
          disabled={used}
          placeholder="질문을 입력하세요"
          aria-label="Julie에게 질문"
          className="flex-1 min-w-0 min-h-[44px] px-4 rounded-full bg-[#26263F] border border-white/20 text-sm text-white placeholder:text-[#A0A3B1] focus:outline-none focus:border-[#FF8FA8] disabled:opacity-60"
        />
        <button
          type="submit"
          aria-label="질문 보내기"
          disabled={locked || !text.trim()}
          className="shrink-0 w-11 h-11 rounded-full bg-pf-accent hover:bg-pf-accent-hover text-white flex items-center justify-center cursor-pointer border-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:bg-pf-accent"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </form>
      <p className="m-0 text-xs leading-[1.5] text-[#A0A3B1] break-keep">
        질문은 답변 생성을 위해 Google Gemini로 전달되고, 답변 개선을 위해 30일간 보관 후 삭제됩니다. 개인정보는 입력하지 마세요.
      </p>
      <div className="flex justify-between gap-3 text-xs text-[#A0A3B1]">
        <span className="break-keep">AI가 포폴 내용만 근거로 요약한 답변입니다</span>
        <span className="shrink-0 tabular-nums">
          오늘 남은 질문 {Math.max(0, remaining)}/{ASK_DAILY}
        </span>
      </div>
      <div aria-live="polite">
        {used && (
          <div className="rounded-xl bg-[#26263F] px-4 py-3.5 flex flex-col gap-2 text-sm leading-[1.6]">
            <p className="m-0 text-[#E4E4EC]">오늘 질문 횟수를 다 썼어요. 더 궁금한 건 Contact로 물어봐 주세요.</p>
            <button
              type="button"
              onClick={copyEmail}
              aria-label="메일 주소 복사"
              className="self-start min-h-[44px] px-4 rounded-full bg-white text-pf-ink text-sm font-semibold border-0 cursor-pointer hover:bg-[#FFE4EC]"
            >
              복사
            </button>
          </div>
        )}
        {!used && answer && (
          <div className="rounded-xl bg-[#26263F] px-4 py-3.5 flex flex-col gap-1.5 text-sm leading-[1.6]">
            <p className="m-0 font-semibold text-[#FF8FA8] break-keep">Q. {answer.q}</p>
            {pending ? (
              <p className="m-0 text-[#C9CAD6]">답변을 정리하고 있어요…</p>
            ) : answer.error ? (
              <p className="m-0 text-[#E4E4EC]">{answer.error}</p>
            ) : (
              <>
                <p className="m-0 text-[#E4E4EC] break-keep">{answer.a}</p>
                {answer.sources?.length > 0 && (
                  <p className="m-0 flex flex-wrap items-center gap-x-2 text-xs text-[#A0A3B1]">
                    근거:
                    {answer.sources.map((id) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => goToSection(id)}
                        className="min-h-[44px] bg-transparent border-0 p-0 text-xs text-[#A0A3B1] underline underline-offset-2 hover:text-white cursor-pointer"
                      >
                        {sourceLabel(id)}
                      </button>
                    ))}
                  </p>
                )}
              </>
            )}
          </div>
        )}
      </div>
      </div>
    </div>
  )
}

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
