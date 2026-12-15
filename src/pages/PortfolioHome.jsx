import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { apps } from '../data/apps'
import { copyEmail } from '../components/portfolio/copyEmail'
import {
  profile,
  sections,
  aboutLine,
  builtWith,
  sideTitle,
  sideProjects,
  sideMore,
  postsTitle,
  posts,
  stackTitle,
  stack,
  education,
  licenses,
  certificates,
  miniApps,
} from '../data/portfolio'
import AiWorkflow from '../components/portfolio/AiWorkflow'
import BentoProjects from '../components/portfolio/BentoProjects'
import CareerSection from '../components/portfolio/CareerSection'
import ContactBand from '../components/portfolio/ContactBand'
import HeroAiWindow from '../components/portfolio/HeroAiWindow'
import BeforeAfter from '../components/portfolio/BeforeAfter'
import { CARD, SectionHead, useFileExists } from '../components/portfolio/ui'
import { Reveal } from '../components/portfolio/motion'
import CatAvatar from '../components/portfolio/CatAvatar'

// 알약 모양 테두리 버튼 (메인 GitHub·LinkedIn·Contact). 768px 미만은 같은 폭 3칸 한 줄
const PILL =
  'inline-flex items-center justify-center min-h-[44px] md:min-h-[48px] px-2 md:px-6 rounded-full text-[14px] md:text-[15px] font-semibold bg-transparent border border-pf-line-strong text-pf-ink hover:border-pf-accent hover:text-pf-accent transition-colors'

// 예전 주소(#side 등)로 들어와도 새 섹션으로
const LEGACY_HASH = { side: 'projects', way: 'how', 'ai-work': 'how', stack: 'skills', posts: 'writing' }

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

// 수료 목록 (넓은 화면은 펼친 그대로, 768px 미만은 접어 둔 안에서 같은 목록)
function CertList() {
  return (
    <>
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
    </>
  )
}

export default function PortfolioHome() {
  const location = useLocation()
  const hasResume = useFileExists(profile.resume, 'pdf')
  const moreProjects = sideProjects.filter((p) => !p.featured)
  const visiblePosts = posts.filter((p) => p.url)
  const miniAppCount = apps.filter((a) => !a.external && !a.showcase).length

  // /apps 등에서 /#career 로 들어오면 해당 섹션으로 이동
  useEffect(() => {
    const raw = location.hash.slice(1)
    if (!raw) return
    const id = LEGACY_HASH[raw] || raw
    const t = setTimeout(() => document.getElementById(id)?.scrollIntoView(), 60)
    return () => clearTimeout(t)
  }, [location.hash])

  return (
    <div className="max-w-[1080px] mx-auto px-6 pt-10 pb-20 flex flex-col gap-14 md:gap-[88px] text-pf-ink max-md:break-keep">
      {/* 01 / About. 넓은 화면(761px~)은 2단: 왼쪽 소개, 오른쪽 AI 창. 760px 이하는 소개 아래로 */}
      <Reveal className="grid grid-cols-1 min-[761px]:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_400px] gap-10 items-center">
        <div className="flex flex-col gap-6 min-w-0">
          <SectionHead id={sections.about.id} label={sections.about.label} />
          {/* 캐릭터(PC 72px, 768px 미만 56px) + 이름 줄, 세로 가운데 */}
          <div className="-mt-3 flex items-center gap-3">
            <CatAvatar variant="full" size={72} className="max-md:!w-14 max-md:!h-14" />
            <p className="m-0 text-[17px]">
              <b className="text-pf-ink">{profile.name}</b> <span className="text-pf-muted whitespace-nowrap">{aboutLine}</span>
            </p>
          </div>
          <h1 className="m-0 text-[28px] md:text-[32px] lg:text-[40px] min-[1280px]:text-[46px] leading-[1.25] tracking-[-0.01em] font-bold max-w-[880px] whitespace-pre-line break-keep">
            {profile.headline}
          </h1>
          <p className="m-0 text-base md:text-lg leading-[1.7] text-pf-muted max-w-[720px]">
            {profile.intro.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </p>
          <div className="grid grid-cols-3 gap-2 md:flex md:flex-wrap md:gap-3">
            {hasResume && (
              <a href={profile.resume} target="_blank" rel="noopener noreferrer" className={PILL}>
                이력서 PDF
              </a>
            )}
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className={PILL}>
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={PILL}>
              LinkedIn
            </a>
            {profile.email && (
              <button type="button" onClick={copyEmail} className={`${PILL} cursor-pointer`}>
                Contact
              </button>
            )}
          </div>
        </div>
        <HeroAiWindow />
      </Reveal>

      {/* Built with: 위아래 얇은 선 사이 한 줄 */}
      <Reveal
        aria-label="Built with"
        className="border-y border-pf-line py-4 flex flex-col gap-2 min-[761px]:flex-row min-[761px]:items-center min-[761px]:gap-6"
      >
        <span className="text-[13px] font-bold text-pf-accent shrink-0">Built with</span>
        <div className="flex flex-col gap-1 min-[761px]:flex-row min-[761px]:items-center min-[761px]:gap-0">
          {[builtWith.ai, builtWith.ship].map((group, gi) => (
            <p
              key={gi}
              className={`m-0 text-[15px] leading-[1.6] text-pf-muted ${
                gi > 0 ? 'min-[761px]:border-l min-[761px]:border-pf-line-strong min-[761px]:pl-5 min-[761px]:ml-5' : ''
              }`}
            >
              {group.join(' · ')}
            </p>
          ))}
        </div>
      </Reveal>

      {/* 02 / How I work */}
      <AiWorkflow />

      {/* 03 / Projects */}
      <Reveal className="flex flex-col gap-7">
        <SectionHead id={sections.projects.id} label={sections.projects.label} title={sideTitle} />
        <BentoProjects />
        {moreProjects.length > 0 && (
          <Link
            to="/projects"
            className="text-[15px] leading-[1.7] text-pf-accent hover:text-pf-accent-hover underline underline-offset-4"
          >
            {sideMore}: {moreProjects.map((p) => p.name).join(', ')}
          </Link>
        )}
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
      </Reveal>

      {/* UI/UX 전후: beforeAfter 가 비면 숨김 */}
      <BeforeAfter />

      {/* 04 / Career */}
      <CareerSection />

      {/* 05 / Skills */}
      <Reveal className="flex flex-col gap-7">
        <SectionHead id={sections.skills.id} label={sections.skills.label} title={stackTitle} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className={`${CARD} p-6 flex flex-col gap-3 text-[15px] leading-[1.7] text-pf-muted`}>
            <h3 className="m-0 text-[17px] font-bold text-pf-ink">기술</h3>
            {stack.map(({ label, items }) => (
              <div key={label}>
                {/* 768px 이상: 한 줄 글 / 미만: 작은 꼬리표 줄바꿈 */}
                <div className="hidden md:block">
                  <b className="text-pf-ink">{label}</b> {items}
                </div>
                <div className="md:hidden flex flex-wrap items-center gap-1.5">
                  <b className="text-sm text-pf-ink mr-1">{label}</b>
                  <ul className="contents">
                    {items.split(', ').map((it) => (
                      <li key={it} className="px-2.5 py-1 rounded-full bg-pf-bg border border-pf-line text-[13px] leading-[1.4] text-pf-ink">
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          <div className={`${CARD} p-6 flex flex-col gap-4 md:gap-6 text-[14px] leading-[1.5] md:text-[15px] md:leading-[1.7] text-pf-muted`}>
            <div className="flex flex-col gap-1 md:gap-2">
              <h3 className="m-0 text-[17px] font-bold text-pf-ink">학력</h3>
              {education.map((line) => (
                <div key={line}>{line}</div>
              ))}
            </div>
            <div className="flex flex-col gap-1 md:gap-2">
              <h3 className="m-0 text-[17px] font-bold text-pf-ink">자격</h3>
              {licenses.map((line) => (
                <div key={line}>{line}</div>
              ))}
            </div>
            <div id="certs" className="flex flex-col gap-2 scroll-mt-32 md:scroll-mt-20">
              {/* 768px 이상: 펼친 그대로 */}
              <div className="hidden md:flex flex-col gap-2">
              <h3 className="m-0 text-[17px] font-bold text-pf-ink">수료</h3>
              <CertList />
              </div>
              {/* 768px 미만: 접어 둠 */}
              <details className="md:hidden group">
                <summary className="flex items-center gap-1.5 min-h-[44px] text-[17px] font-bold text-pf-ink cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  수료 {certificates.length}개 보기
                  <span className="text-pf-accent transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true">
                    ▾
                  </span>
                </summary>
                <div className="flex flex-col gap-2 pt-1">
                  <CertList />
                </div>
              </details>
            </div>
          </div>
        </div>
      </Reveal>

      {/* 06 / Writing: url 이 있는 글만, 하나도 없으면 섹션 숨김 */}
      {visiblePosts.length > 0 && (
        <Reveal className="flex flex-col gap-7">
          <SectionHead id={sections.writing.id} label={sections.writing.label} title={postsTitle} />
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
        </Reveal>
      )}

      {/* 07 / Contact */}
      <ContactBand />
    </div>
  )
}
