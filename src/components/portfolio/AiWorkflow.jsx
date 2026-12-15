import { aiWorkLabel, aiWorkTitle, aiWorkSteps, certificates } from '../../data/portfolio'
import { CARD, SectionHead } from './ui'

// 홈 "AI와 일하는 방식": 4단계 흐름. 데스크톱은 가로, 모바일은 세로
export default function AiWorkflow() {
  const anthropicCount = certificates.filter((c) => c.issuer === 'Anthropic').length

  return (
    <section className="flex flex-col gap-7">
      <SectionHead id="ai-work" label={aiWorkLabel} title={aiWorkTitle} />
      <ol className="m-0 p-0 list-none flex flex-col md:flex-row md:items-stretch gap-3">
        {aiWorkSteps.map((s, i) => (
          <li key={s.title} className="flex flex-col md:flex-row md:items-center gap-3 md:flex-1">
            <div className={`${CARD} p-5 flex flex-col gap-2 h-full md:flex-1`}>
              <div className="flex items-baseline gap-2">
                <span className="text-[13px] font-semibold text-pf-accent">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="m-0 text-[17px] font-bold text-pf-ink">{s.title}</h3>
              </div>
              <p className="m-0 text-[15px] leading-[1.6] text-pf-muted">{s.desc}</p>
            </div>
            {i < aiWorkSteps.length - 1 && (
              <span className="self-center text-pf-line-strong text-lg leading-none rotate-90 md:rotate-0" aria-hidden="true">
                →
              </span>
            )}
          </li>
        ))}
      </ol>
      {anthropicCount > 0 && (
        <p className="m-0 text-sm text-pf-muted">
          Anthropic 교육 과정 {anthropicCount}개 수료{' '}
          <a href="#certs" className="text-pf-accent hover:text-pf-accent-hover underline underline-offset-2">
            수료 내역 보기
          </a>
        </p>
      )}
    </section>
  )
}
