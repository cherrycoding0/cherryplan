import { beforeAfter, beforeAfterLabel, beforeAfterTitle } from '../../data/portfolio'
import { CARD, SectionHead } from './ui'

function Shot({ src, label, title }) {
  return (
    <figure className="m-0 flex flex-col gap-1.5">
      <div className="w-full aspect-video bg-pf-shot rounded-lg overflow-hidden">
        {src && (
          <img src={src} alt={`${title} ${label}`} loading="lazy" className="w-full h-full object-cover object-top" />
        )}
      </div>
      <figcaption className="text-[13px] font-semibold text-pf-muted">{label}</figcaption>
    </figure>
  )
}

// 홈 "UI/UX 전후" 섹션. portfolio.js 의 beforeAfter 가 비어 있으면 아무것도 그리지 않음
export default function BeforeAfter() {
  if (beforeAfter.length === 0) return null

  return (
    <section className="flex flex-col gap-7">
      <SectionHead id="before-after" label={beforeAfterLabel} title={beforeAfterTitle} />
      <div className="flex flex-col gap-5">
        {beforeAfter.map((item) => (
          <article key={item.title} className={`${CARD} p-6 flex flex-col gap-4`}>
            <h3 className="m-0 text-[19px] font-bold text-pf-ink">{item.title}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Shot src={item.before} label="전" title={item.title} />
              <Shot src={item.after} label="후" title={item.title} />
            </div>
            {item.change && <p className="m-0 text-[15px] leading-[1.6] text-pf-muted">{item.change}</p>}
          </article>
        ))}
      </div>
    </section>
  )
}
