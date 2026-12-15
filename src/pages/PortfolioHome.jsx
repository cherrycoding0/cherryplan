import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { apps } from '../data/apps'
import { copyEmail } from '../components/portfolio/copyEmail'
import {
  profile,
  stats,
  careerIntro,
  careers,
  workLabel,
  workTitle,
  rules,
  rulesNote,
  sideLabel,
  sideTitle,
  sideProjects,
  sideMore,
  postsLabel,
  postsTitle,
  posts,
  stackLabel,
  stackTitle,
  stack,
  education,
  licenses,
  certificates,
  miniApps,
} from '../data/portfolio'
import ProjectCard from '../components/portfolio/ProjectCard'
import AiWorkflow from '../components/portfolio/AiWorkflow'
import BeforeAfter from '../components/portfolio/BeforeAfter'
import { CARD, SectionHead, useFileExists } from '../components/portfolio/ui'

const BTN = 'inline-flex items-center min-h-[48px] px-[22px] rounded-lg text-[15px] transition-colors'

const anthropicCerts = certificates.filter((c) => c.issuer === 'Anthropic')
const otherCerts = certificates.filter((c) => c.issuer !== 'Anthropic')

// ['2026.03', '2026.04'] → '2026.03 ~ 04' (연도가 다르면 '2025.12 ~ 2026.01')
function monthRange(list) {
  const dates = list.map((c) => c.date.slice(0, 7)).sort()
  const [first, last] = [dates[0], dates[dates.length - 1]]
  if (first === last) return first
  return first.slice(0, 4) === last.slice(0, 4) ? `${first} ~ ${last.slice(5)}` : `${first} ~ ${last}`
}

function CertName({ cert }) {
  if (!cert.url) return <span className="text-pf-ink">{cert.name}</span>
  return (
    <a
      href={cert.url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-pf-accent hover:text-pf-accent-hover underline underline-offset-2"
    >
      {cert.name}
    </a>
  )
}

export default function PortfolioHome() {
  const location = useLocation()
  const hasResume = useFileExists(profile.resume, 'pdf')
  const featured = sideProjects.filter((p) => p.featured)
  const moreProjects = sideProjects.filter((p) => !p.featured)
  const visiblePosts = posts.filter((p) => p.url)
  const miniAppCount = apps.filter((a) => !a.external && !a.showcase).length

  // /apps 등에서 /#career 로 들어오면 해당 섹션으로 이동
  useEffect(() => {
    const id = location.hash.slice(1)
    if (!id) return
    const t = setTimeout(() => document.getElementById(id)?.scrollIntoView(), 60)
    return () => clearTimeout(t)
  }, [location.hash])

  return (
    <div className="max-w-[1080px] mx-auto px-6 pt-10 pb-20 flex flex-col gap-[88px] text-pf-ink">
      {/* 소개 */}
      <section className="flex flex-col gap-6">
        <div className="text-[15px] font-semibold text-pf-accent">{profile.label}</div>
        <h1 className="m-0 text-[32px] md:text-[52px] leading-[1.25] tracking-[-0.01em] font-bold max-w-[880px] whitespace-pre-line break-keep">
          {profile.headline}
        </h1>
        <p className="m-0 text-base md:text-lg leading-[1.7] text-pf-muted max-w-[720px]">
          {profile.intro.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </p>
        <div className="flex flex-wrap gap-3">
          {hasResume && (
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className={`${BTN} font-semibold border border-pf-line-strong hover:border-pf-accent hover:text-pf-accent`}
            >
              이력서 PDF
            </a>
          )}
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`${BTN} font-semibold border border-pf-line-strong hover:border-pf-accent hover:text-pf-accent`}
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={`${BTN} font-semibold border border-pf-line-strong hover:border-pf-accent hover:text-pf-accent`}
          >
            LinkedIn
          </a>
          {profile.email && (
            <button
              type="button"
              onClick={copyEmail}
              className={`${BTN} bg-transparent font-semibold border border-pf-line-strong hover:border-pf-accent hover:text-pf-accent cursor-pointer`}
            >
              Contact
            </button>
          )}
        </div>
      </section>

      {/* 숫자 4개 */}
      <section className={`${CARD} p-6 md:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8`}>
        {stats.map(({ value, desc }) => (
          <div key={value} className="flex flex-col gap-1.5">
            <div className="text-[28px] md:text-[30px] leading-tight font-bold">{value}</div>
            <div className="text-sm leading-[1.5] text-pf-muted">{desc}</div>
          </div>
        ))}
      </section>

      {/* AI와 일하는 방식 */}
      <AiWorkflow />

      {/* 경력 */}
      <section className="flex flex-col gap-7">
        <SectionHead id="career" label={careerIntro.label} title={careerIntro.title} />
        <div className="flex flex-col gap-2 max-w-[760px]">
          <p className="m-0 text-base leading-[1.7] text-pf-muted">{careerIntro.text}</p>
          {careerIntro.note && <p className="m-0 text-base leading-[1.7] text-pf-muted">{careerIntro.note}</p>}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {careers.map((c) => (
            <article key={c.title} className={`${CARD} p-6 flex flex-col gap-3`}>
              <div className="text-[13px] font-semibold text-pf-accent">{c.tag}</div>
              <h3 className="m-0 text-xl leading-[1.35] font-bold">{c.title}</h3>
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
        </div>
      </section>

      {/* 일하는 방식 */}
      <section className="flex flex-col gap-7">
        <SectionHead id="way" label={workLabel} title={workTitle} />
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
      </section>

      {/* 사이드 프로젝트 */}
      <section className="flex flex-col gap-7">
        <SectionHead id="side" label={sideLabel} title={sideTitle} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {featured.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
        {moreProjects.length > 0 && (
          <Link
            to="/projects"
            className="text-[15px] leading-[1.7] text-pf-accent hover:text-pf-accent-hover underline underline-offset-4"
          >
            {sideMore}: {moreProjects.map((p) => p.name).join(', ')}
          </Link>
        )}
      </section>

      {/* UI/UX 전후: beforeAfter 가 비면 숨김 */}
      <BeforeAfter />

      {/* 쓴 글: url 이 있는 글만, 하나도 없으면 섹션 숨김 */}
      {visiblePosts.length > 0 && (
        <section className="flex flex-col gap-7">
          <SectionHead id="posts" label={postsLabel} title={postsTitle} />
          <ul className={`${CARD} m-0 px-6 md:px-8 py-2 list-none flex flex-col divide-y divide-pf-line`}>
            {visiblePosts.map((post) => (
              <li key={post.url}>
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 min-h-[56px] py-3 text-base leading-[1.5] text-pf-ink hover:text-pf-accent transition-colors"
                >
                  <span>{post.title}</span>
                  <span className="shrink-0 text-sm font-semibold text-pf-accent" aria-hidden="true">
                    읽기
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 기술과 자격 */}
      <section className="flex flex-col gap-7">
        <SectionHead id="stack" label={stackLabel} title={stackTitle} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className={`${CARD} p-6 flex flex-col gap-3 text-[15px] leading-[1.7] text-pf-muted`}>
            <h3 className="m-0 text-[17px] font-bold text-pf-ink">기술</h3>
            {stack.map(({ label, items }) => (
              <div key={label}>
                <b className="text-pf-ink">{label}</b> {items}
              </div>
            ))}
          </div>
          <div className={`${CARD} p-6 flex flex-col gap-6 text-[15px] leading-[1.7] text-pf-muted`}>
            <div className="flex flex-col gap-2">
              <h3 className="m-0 text-[17px] font-bold text-pf-ink">학력</h3>
              {education.map((line) => (
                <div key={line}>{line}</div>
              ))}
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="m-0 text-[17px] font-bold text-pf-ink">자격</h3>
              {licenses.map((line) => (
                <div key={line}>{line}</div>
              ))}
            </div>
            <div id="certs" className="flex flex-col gap-2 scroll-mt-32 md:scroll-mt-20">
              <h3 className="m-0 text-[17px] font-bold text-pf-ink">수료</h3>
              {otherCerts.map((c) => (
                <div key={c.name}>
                  <CertName cert={c} /> <span className="text-sm">· {c.issuer} · {c.date}</span>
                </div>
              ))}
              {anthropicCerts.length > 0 && (
                <div>
                  Anthropic 교육 과정 {anthropicCerts.length}개 수료 ({monthRange(anthropicCerts)})
                  <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-[13px]">
                    {anthropicCerts.map((c) => (
                      <CertName key={c.name} cert={c} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 미니앱 모음 */}
      <section className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-7 py-6 bg-pf-band rounded-xl">
        <div className="text-[15px] leading-[1.6] text-pf-muted">
          <b className="text-pf-ink">미니앱 모음</b> {miniApps.replace('{count}', miniAppCount)}
        </div>
        <Link
          to="/apps"
          className="inline-flex items-center min-h-[44px] text-[15px] font-semibold text-pf-accent hover:text-pf-accent-hover"
        >
          모두 보기
        </Link>
      </section>
    </div>
  )
}
