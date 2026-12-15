import { Link, Navigate, useParams } from 'react-router-dom'
import { caseStudies } from '../data/portfolio'
import { CARD, Squiggle } from '../components/portfolio/ui'

// 사이드 프로젝트 상세 (/projects/:id). 내용은 portfolio.js 의 caseStudies. 빈 값은 블록째 숨김
const has = (v) => (Array.isArray(v) ? v.length > 0 : Boolean(v))

function Block({ title, children }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="m-0 text-[20px] font-bold text-pf-ink">{title}</h2>
      <Squiggle className="-mt-1.5" />
      {children}
    </section>
  )
}

export default function CaseStudy() {
  const { id } = useParams()
  const cs = caseStudies[id]
  if (!cs) return <Navigate to="/projects" replace />

  const overview = (cs.overview || []).filter((o) => has(o.value))
  const split = cs.aiSplit || {}
  const splitRows = [
    { key: 'me', label: '직접', value: split.me },
    { key: 'ai', label: 'AI', value: split.ai },
    { key: 'how', label: '방식', value: split.how },
  ].filter((r) => has(r.value))

  return (
    <article className="max-w-[800px] mx-auto px-6 pt-8 pb-20 flex flex-col gap-10 text-pf-ink">
      <div className="flex flex-col gap-5">
        <Link to="/#side" className="self-start py-2 text-sm font-semibold text-pf-accent hover:text-pf-accent-hover">
          ← 사이드 프로젝트
        </Link>
        {cs.image && (
          <div className={`${CARD} overflow-hidden aspect-video bg-pf-shot`}>
            <img src={cs.image} alt={`${cs.title} 화면`} className="w-full h-full object-cover object-top" />
          </div>
        )}
        <div className="flex flex-col gap-3">
          <h1 className="m-0 text-[32px] leading-[1.3] font-bold break-keep">{cs.title}</h1>
          {cs.summary && <p className="m-0 text-[17px] leading-[1.7] text-pf-muted break-keep">{cs.summary}</p>}
          {cs.demo && (
            <a
              href={cs.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start mt-1 px-4 py-2.5 rounded-lg bg-pf-accent hover:bg-pf-accent-hover text-white text-sm font-semibold"
            >
              사이트 보기
            </a>
          )}
        </div>
      </div>

      {overview.length > 0 && (
        <Block title="개요">
          <dl className={`${CARD} m-0 px-6 py-5 flex flex-col gap-3 text-[15px] leading-[1.6]`}>
            {overview.map((o) => (
              <div key={o.label} className="flex flex-col sm:flex-row gap-1 sm:gap-4">
                <dt className="shrink-0 w-12 font-semibold text-pf-muted">{o.label}</dt>
                <dd className="m-0">{o.value}</dd>
              </div>
            ))}
          </dl>
        </Block>
      )}

      {has(cs.why) && (
        <Block title="왜 만들었나">
          <p className="m-0 text-[15px] leading-[1.8]">{cs.why}</p>
        </Block>
      )}

      {has(cs.decisions) && (
        <Block title="내가 결정한 것">
          <ol className="m-0 p-0 list-none flex flex-col gap-3">
            {cs.decisions.map((d, i) => (
              <li key={d.title} className={`${CARD} px-6 py-4 flex gap-3`}>
                <span className="shrink-0 text-[15px] font-bold text-pf-accent">{i + 1}</span>
                <div className="flex flex-col gap-1">
                  <h3 className="m-0 text-[16px] font-bold">{d.title}</h3>
                  {d.body && <p className="m-0 text-[15px] leading-[1.7] text-pf-muted">{d.body}</p>}
                </div>
              </li>
            ))}
          </ol>
        </Block>
      )}

      {splitRows.length > 0 && (
        <Block title="AI와 나눈 방식">
          <dl className={`${CARD} m-0 px-6 py-5 flex flex-col gap-3 text-[15px] leading-[1.7]`}>
            {splitRows.map((r) => (
              <div key={r.key} className="flex items-baseline gap-3">
                <dt
                  className={`shrink-0 min-w-[40px] text-center text-xs font-semibold rounded-md px-1.5 py-0.5 ${
                    r.key === 'me' ? 'text-white bg-pf-accent' : 'text-pf-muted bg-pf-bg border border-pf-line'
                  }`}
                >
                  {r.label}
                </dt>
                <dd className="m-0">{r.value}</dd>
              </div>
            ))}
          </dl>
        </Block>
      )}

      {has(cs.features) && (
        <Block title="주요 기능">
          <ul className="m-0 pl-5 flex flex-col gap-1.5 text-[15px] leading-[1.7] list-disc marker:text-pf-accent">
            {cs.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </Block>
      )}

      {has(cs.troubles) && (
        <Block title="막혔던 것과 해결">
          <div className="flex flex-col gap-3">
            {cs.troubles.map((t) => (
              <div key={t.problem} className={`${CARD} px-6 py-5 flex flex-col gap-2 text-[15px] leading-[1.7]`}>
                {[
                  ['문제', t.problem],
                  ['원인', t.cause],
                  ['해결', t.solution],
                ]
                  .filter(([, v]) => has(v))
                  .map(([label, v]) => (
                    <p key={label} className="m-0">
                      <span className="font-semibold text-pf-accent mr-2">{label}</span>
                      {v}
                    </p>
                  ))}
              </div>
            ))}
          </div>
        </Block>
      )}

      {has(cs.results) && (
        <Block title="결과">
          <ul className="m-0 pl-5 flex flex-col gap-1.5 text-[15px] leading-[1.7] list-disc marker:text-pf-accent">
            {cs.results.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </Block>
      )}
    </article>
  )
}
