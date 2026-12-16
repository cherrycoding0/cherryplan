import { useEffect, useRef, useState } from 'react'
import { askSuggestions, sections } from '../../data/portfolio'
import { jumpToSection } from './sectionJump'
import { copyEmail } from './copyEmail'
import { ASK_DAILY, ASK_URL, getAskChat, setAskChat, setAskRemaining, setAskStatus, useAskState } from './askStore'

// Ask Julie 질문 영역: /api/ask-julie(server/ask-julie.js)에 묻고 포폴 근거 답변을 보여 준다.
// 메인 AI 창(HeroAiWindow)과 구석 치즈냥 창(CornerCat)이 같이 쓴다. 남은 횟수는 askStore 로 공유
const ASK_MAX = 200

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

// visible: false 면 자리만 잡고 숨김(메인 창 재생 중). inPanel: 구석 치즈냥 창 안(항상 펼침, 위 구분선 없음)
// onSource: 근거 링크를 눌렀을 때. 없으면 바로 섹션으로 이동(메인 창). 구석 창은 창을 닫은 뒤 이동
export default function AskArea({ visible = true, inPanel = false, onSource = jumpToSection }) {
  const [text, setText] = useState('')
  const { status, remaining, chats } = useAskState()
  // 마지막 질문·답변은 askStore 에 창별로 보관 (구석 창을 닫았다 열어도 유지)
  const scope = inPanel ? 'panel' : 'hero'
  const { answer, pending } = chats[scope] || getAskChat(scope)
  const setPending = (v) => setAskChat(scope, { pending: v })
  const setAnswer = (v) => setAskChat(scope, { answer: v })
  // 768px 미만 메인 창: 처음엔 "Julie에게 질문하기" 버튼만. 누르면 펼치고 입력창에 커서
  const [open, setOpen] = useState(inPanel)
  const inputRef = useRef(null)
  useEffect(() => {
    if (open && !inPanel) inputRef.current?.focus()
  }, [open, inPanel])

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
      if (typeof data.remaining === 'number') setAskRemaining(data.remaining)
      if (r.status === 503) {
        setAskStatus('off')
      } else if (r.ok) {
        setAnswer({ q, a: data.answer, sources: data.sources || [] })
        setText('')
      } else if (r.status === 429 && data.code === 'daily') {
        setAskRemaining(0)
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

  const wrap = inPanel ? '' : 'mt-5 pt-5 border-t border-white/15'

  if (status === 'off') {
    return (
      <div className={`${wrap} ${visible ? '' : 'invisible'}`} aria-hidden={!visible}>
        <p className="m-0 text-sm text-[#C9CAD6]">지금은 질문을 받지 않아요</p>
      </div>
    )
  }

  const locked = pending || used

  return (
    // 재생 중에도 자리를 미리 잡아 두어(visibility) 끝날 때 아래 화면이 밀리지 않게 함
    <div className={`${wrap} ${visible ? '' : 'invisible'}`} aria-hidden={!visible}>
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
                        onClick={() => onSource(id)}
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

