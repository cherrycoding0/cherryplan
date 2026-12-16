import { sections, careerIntro, careerTimeline, careerCardsTitle, careers } from '../../data/portfolio'
import { CARD, SectionHead } from './ui'
import { PopGroup, Reveal } from './motion'

// 점 색: 오래된 것은 연하게, 최근일수록 진한 체리색
function dotOpacity(i, total) {
  if (total <= 1) return 1
  return 0.3 + (0.7 * i) / (total - 1)
}

// 02 / Career: 세로 타임라인 + 주요 프로젝트 카드(문제/한 일/결과)
export default function CareerSection() {
  return (
    <Reveal className="flex flex-col gap-7">
      <SectionHead id={sections.career.id} label={sections.career.label} title={careerIntro.title} />

      <PopGroup as="ol" className="relative m-0 p-0 list-none flex flex-col gap-6 pl-7 max-w-[760px]">
        <span className="absolute left-[7px] top-2 bottom-2 w-px bg-pf-line-strong" aria-hidden="true" />
        {careerTimeline.map((t, i) => (
          <li key={t.date + t.title} style={{ '--i': i }} className="pf-pop relative flex flex-col gap-1">
            <span
              className="absolute -left-7 top-1.5 w-[15px] h-[15px] rounded-full border-2 border-pf-bg bg-pf-accent"
              style={{ opacity: dotOpacity(i, careerTimeline.length) }}
              aria-hidden="true"
            />
            <span className="text-[13px] font-semibold text-pf-muted tabular-nums">{t.date}</span>
            <h3 className="m-0 text-[17px] font-bold text-pf-ink">{t.title}</h3>
            <p className="m-0 text-[15px] leading-[1.6] text-pf-muted">{t.desc}</p>
          </li>
        ))}
      </PopGroup>

      <div className="flex flex-col gap-2 max-w-[760px] mt-4">
        {/* PC 소제목. 768px 미만은 아래 접기 제목이 같은 문구라 숨김 */}
        <h3 className="m-0 text-[20px] font-bold text-pf-ink max-md:hidden">
          {careerCardsTitle} {careers.length}건
        </h3>
        <p className="m-0 text-base leading-[1.7] text-pf-muted max-md:hidden">{careerIntro.text}</p>
        {careerIntro.note && <p className="m-0 text-base leading-[1.7] text-pf-muted max-md:hidden">{careerIntro.note}</p>}
        {careerIntro.mobileText && (
          <p className="m-0 text-[15px] leading-[1.6] text-pf-muted break-keep md:hidden">{careerIntro.mobileText}</p>
        )}
      </div>
      <PopGroup className="hidden md:grid grid-cols-2 gap-5">
        {/* 768px 이상: 카드 그대로 */}
        {careers.map((c, i) => (
          <article key={c.title} style={{ '--i': i }} className={`pf-pop ${CARD} p-6 flex flex-col gap-3`}>
            <div className="text-[13px] font-semibold text-pf-accent">{c.tag}</div>
            <h4 className="m-0 text-xl leading-[1.35] font-bold">{c.title}</h4>
            <p className="m-0 text-[15px] leading-[1.6] text-pf-muted">
              <b className="text-pf-ink">문제</b> {c.problem}
            </p>
            <p className="m-0 text-[15px] leading-[1.6] text-pf-muted">
              <b className="text-pf-ink">한 일</b> {c.action}
            </p>
            <p className="m-0 mt-auto text-[15px] leading-[1.6] bg-pf-result rounded-lg px-3 py-2.5">
              <b>결과</b> {c.result}
            </p>
          </article>
        ))}
      </PopGroup>
      {/* 768px 미만: 카드 6장 묶음. 처음엔 펼친 상태(제목 누르면 접힘). 카드마다 분류·제목·결과만 보이고, 누르면 문제/한 일 */}
      <details open className="md:hidden group/all -mt-3">
        <summary className="inline-flex items-center gap-1.5 min-h-[44px] text-[15px] font-semibold text-pf-accent cursor-pointer list-none [&::-webkit-details-marker]:hidden">
          {careerCardsTitle} {careers.length}건
          <span className="transition-transform group-open/all:rotate-180 motion-reduce:transition-none" aria-hidden="true">
            ▾
          </span>
        </summary>
        <div className="flex flex-col gap-3 pt-2">
        {careers.map((c) => (
          <details key={c.title} className={`${CARD} group`}>
            <summary className="p-5 flex flex-col gap-2 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <span className="flex items-center justify-between gap-3">
                <span className="text-[13px] font-semibold text-pf-accent">{c.tag}</span>
                <span className="text-[13px] font-semibold text-pf-muted">
                  <span className="group-open:hidden">자세히 ▾</span>
                  <span className="hidden group-open:inline">접기 ▴</span>
                </span>
              </span>
              <h4 className="m-0 text-lg leading-[1.35] font-bold break-keep">{c.title}</h4>
              <p className="m-0 text-[15px] leading-[1.6] bg-pf-result rounded-lg px-3 py-2.5">
                <b>결과</b> {c.result}
              </p>
            </summary>
            <div className="px-5 pb-5 -mt-1 flex flex-col gap-3">
              <p className="m-0 text-[15px] leading-[1.6] text-pf-muted">
                <b className="text-pf-ink">문제</b> {c.problem}
              </p>
              <p className="m-0 text-[15px] leading-[1.6] text-pf-muted">
                <b className="text-pf-ink">한 일</b> {c.action}
              </p>
            </div>
          </details>
        ))}
        </div>
      </details>
    </Reveal>
  )
}
