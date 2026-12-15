import { sections, skillsTitle, skillGroups, licenses, certificates } from '../../data/portfolio'
import { CARD, SectionHead } from './ui'
import { PopGroup, Reveal } from './motion'

const anthropicCerts = certificates.filter((c) => c.issuer === 'Anthropic')
const otherCerts = certificates.filter((c) => c.issuer !== 'Anthropic')

// 칩: 실무(●)는 연분홍 배경 + 진한 체리 글씨, 개인 프로젝트(○)는 흰 배경 + 회색 테두리. 색 말고 점 모양으로도 구분
const CHIP = {
  work: { dot: '●', className: 'bg-pf-band border-pf-band text-pf-accent', label: '실무' },
  side: { dot: '○', className: 'bg-white border-pf-line-strong text-pf-muted', label: '개인 프로젝트' },
}

function SkillChip({ name, kind, index, delay }) {
  const c = CHIP[kind] || CHIP.side
  return (
    <li
      style={{ '--i': index, '--d': `${delay}ms` }}
      className={`pf-pop pf-pop-chip inline-flex items-center gap-1.5 px-2.5 py-0.5 md:px-3 md:py-1 rounded-full border text-[13px] md:text-[14px] leading-[1.5] font-medium ${c.className}`}>
      <span className="text-[10px]" aria-hidden="true">
        {c.dot}
      </span>
      {name}
      <span className="sr-only">({c.label})</span>
    </li>
  )
}

function CheckIcon() {
  return (
    <svg className="shrink-0 mt-[5px] w-4 h-4 text-pf-accent" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8.5l3.2 3L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// 05 / Skills: 범례 + 기술 4칸(PC 2×2) + 자격·수료 2칸
export default function SkillsSection() {
  return (
    <Reveal className="flex flex-col gap-5 md:gap-7">
      <SectionHead id={sections.skills.id} label={sections.skills.label} title={skillsTitle}>
        <p className="m-0 text-[13px] text-pf-muted">
          <span aria-hidden="true">●</span> 실무 <span className="ml-2" aria-hidden="true">○</span> 개인 프로젝트
        </p>
      </SectionHead>

      <PopGroup className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-5">
        {skillGroups.map(({ label, items }, gi) => (
          <div key={label} style={{ '--i': gi }} className={`pf-pop ${CARD} p-4 md:p-6 flex flex-col gap-2.5 md:gap-3`}>
            <h3 className="m-0 text-[16px] md:text-[17px] font-bold text-pf-ink">{label}</h3>
            <ul className="m-0 p-0 list-none flex flex-wrap gap-1.5 md:gap-2">
              {/* 칩은 카드가 자리 잡은 뒤(카드 순서 × 70ms + 0.2초)부터 순서대로 */}
              {items.map((it, ci) => (
                <SkillChip key={it.name} {...it} index={ci} delay={gi * 70 + 200} />
              ))}
            </ul>
          </div>
        ))}
      </PopGroup>

      <PopGroup className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-5">
        <div style={{ '--i': 0 }} className={`pf-pop ${CARD} p-4 md:p-6 flex flex-col gap-2.5 md:gap-3`}>
          <h3 className="m-0 text-[16px] md:text-[17px] font-bold text-pf-ink">자격</h3>
          <ul className="m-0 p-0 list-none flex flex-col gap-1 md:gap-1.5 text-[14px] md:text-[15px] leading-[1.6] text-pf-ink">
            {licenses.map((line) => (
              <li key={line} className="flex gap-2">
                <CheckIcon />
                {line}
              </li>
            ))}
          </ul>
        </div>

        <div id="certs" style={{ '--i': 1 }} className={`pf-pop ${CARD} p-4 md:p-6 flex flex-col gap-2.5 md:gap-3 scroll-mt-32 md:scroll-mt-20`}>
          <h3 className="m-0 text-[16px] md:text-[17px] font-bold text-pf-ink">수료</h3>
          <div className="flex flex-col gap-1 md:gap-2 text-[14px] md:text-[15px] leading-[1.6] text-pf-ink">
            {anthropicCerts.length > 0 && (
              <details className="group">
                <summary className="inline-flex items-center gap-1.5 min-h-[44px] cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  Anthropic 교육 과정 {anthropicCerts.length}개
                  <span className="text-pf-accent transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true">
                    ▾
                  </span>
                </summary>
                <ul className="m-0 mb-1 p-0 list-none flex flex-wrap gap-x-4 gap-y-1 text-[13px]">
                  {anthropicCerts.map((c) => (
                    <li key={c.name}>
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-pf-accent hover:text-pf-accent-hover underline underline-offset-2"
                      >
                        {c.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            )}
            {otherCerts.map((c) => (
              <div key={c.name}>
                {c.name}, {c.date}
              </div>
            ))}
          </div>
        </div>
      </PopGroup>
    </Reveal>
  )
}
