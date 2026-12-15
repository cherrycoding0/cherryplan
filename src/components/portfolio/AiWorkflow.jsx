import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  sections,
  aiWorkTitle,
  aiWorkSteps,
  howPageLink,
  certificates,
  workTitle,
  rules,
  rulesNote,
} from '../../data/portfolio'
import { CARD, SectionHead } from './ui'
import { PopGroup, Reveal } from './motion'

// "Anthropic 교육 과정 n개 수료  수료 내역 보기 ▾": 누르면 바로 아래에 과정 목록(수료증 링크)을 펼침
function AnthropicCerts() {
  const [open, setOpen] = useState(false)
  const list = certificates.filter((c) => c.issuer === 'Anthropic')
  if (list.length === 0) return null
  return (
    <div className="flex flex-col gap-2">
      <p className="m-0">
        Anthropic 교육 과정 {list.length}개 수료{' '}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="anthropic-certs"
          className="p-0 bg-transparent border-0 text-sm text-pf-accent hover:text-pf-accent-hover underline underline-offset-2 cursor-pointer"
        >
          {open ? '접기 ▴' : '수료 내역 보기 ▾'}
        </button>
      </p>
      {open && (
        <ul id="anthropic-certs" className="m-0 p-0 list-none flex flex-wrap gap-x-4 gap-y-1 text-[13px]">
          {list.map((c) => (
            <li key={c.name}>
              {c.url ? (
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pf-accent hover:text-pf-accent-hover underline underline-offset-2"
                >
                  {c.name}
                </a>
              ) : (
                <span className="text-pf-ink">{c.name}</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

// 02 / How I work: 4단계 가로 카드(폰은 세로) + 맡기는 것과 직접 하는 것 규칙
export default function AiWorkflow() {
  return (
    <Reveal className="flex flex-col gap-7">
      <SectionHead id={sections.how.id} label={sections.how.label} title={aiWorkTitle} />
      {/* 768px 이상: 4단계 카드 / 미만: 테두리 없는 번호 목록 */}
      <PopGroup as="ol" className="m-0 p-0 list-none grid grid-cols-1 md:grid-cols-4 gap-4">
        {aiWorkSteps.map((s, i) => (
          <li
            key={s.title}
            style={{ '--i': i }}
            className="pf-pop flex gap-3 md:flex-col md:gap-2 md:p-5 md:bg-white md:border md:border-pf-line md:rounded-xl"
          >
            <span className="md:hidden shrink-0 w-6 h-6 mt-0.5 rounded-full bg-pf-band text-pf-accent text-xs font-bold flex items-center justify-center">
              {i + 1}
            </span>
            <span className="max-md:hidden text-xs font-bold tracking-[0.06em] text-pf-accent">STEP {i + 1}</span>
            <div className="flex flex-col gap-0.5 md:gap-2 min-w-0">
              <h3 className="m-0 text-[16px] md:text-[18px] font-bold text-pf-ink">{s.title}</h3>
              <p className="m-0 text-[15px] leading-[1.6] text-pf-muted max-md:break-keep">{s.desc}</p>
            </div>
          </li>
        ))}
      </PopGroup>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm text-pf-muted">
        <AnthropicCerts />
        {howPageLink && (
          <Link to={howPageLink} className="font-semibold text-pf-accent hover:text-pf-accent-hover">
            이 사이트를 만든 과정 보기 →
          </Link>
        )}
      </div>

      {/* 맡기는 것과 직접 하는 것 (기존 "일하는 방식" 규칙) */}
      <div className="flex flex-col gap-4 mt-4">
        <h3 className="m-0 text-[20px] font-bold text-pf-ink break-keep">{workTitle}</h3>
        <details className="group">
          <summary className="inline-flex items-center gap-1.5 min-h-[44px] text-[15px] font-semibold text-pf-accent hover:text-pf-accent-hover cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            규칙 {rules.length}가지 더 보기
            <span className="transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true">
              ▾
            </span>
          </summary>
          <div className="flex flex-col gap-4 pt-3">
        <ol className={`${CARD} m-0 px-6 md:px-8 py-7 list-none flex flex-col gap-4`}>
          {rules.map((r, i) => (
            <li key={r.title} className="flex gap-4 items-baseline">
              <span className="text-[15px] font-semibold text-pf-accent min-w-[24px]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="text-base leading-[1.6]">
                <b>{r.title}</b> <span className="text-pf-muted">{r.desc}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="m-0 text-[15px] leading-[1.7] text-pf-muted max-w-[760px]">{rulesNote}</p>
          </div>
        </details>
      </div>
    </Reveal>
  )
}
