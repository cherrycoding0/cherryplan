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
import { Reveal } from './motion'

// 02 / How I work: 4단계 가로 카드(폰은 세로) + 맡기는 것과 직접 하는 것 규칙
export default function AiWorkflow() {
  const anthropicCount = certificates.filter((c) => c.issuer === 'Anthropic').length

  return (
    <Reveal className="flex flex-col gap-7">
      <SectionHead id={sections.how.id} label={sections.how.label} title={aiWorkTitle} />
      <ol className="m-0 p-0 list-none grid grid-cols-1 md:grid-cols-4 gap-4">
        {aiWorkSteps.map((s, i) => (
          <li key={s.title} className={`${CARD} p-5 flex flex-col gap-2`}>
            <span className="text-xs font-bold tracking-[0.06em] text-pf-accent">STEP {i + 1}</span>
            <h3 className="m-0 text-[18px] font-bold text-pf-ink">{s.title}</h3>
            <p className="m-0 text-[15px] leading-[1.6] text-pf-muted">{s.desc}</p>
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm text-pf-muted">
        {anthropicCount > 0 && (
          <p className="m-0">
            Anthropic 교육 과정 {anthropicCount}개 수료{' '}
            <a href="#certs" className="text-pf-accent hover:text-pf-accent-hover underline underline-offset-2">
              수료 내역 보기
            </a>
          </p>
        )}
        {howPageLink && (
          <Link to={howPageLink} className="font-semibold text-pf-accent hover:text-pf-accent-hover">
            이 사이트를 만든 과정 보기 →
          </Link>
        )}
      </div>

      {/* 맡기는 것과 직접 하는 것 (기존 "일하는 방식" 규칙) */}
      <div className="flex flex-col gap-4 mt-4">
        <h3 className="m-0 text-[20px] font-bold text-pf-ink">{workTitle}</h3>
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
    </Reveal>
  )
}
