import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { apps } from '../data/apps'
import { copyEmail } from '../components/portfolio/copyEmail'
import {
  profile,
  sections,
  aboutRole,
  aboutLine,
  builtWith,
  sideTitle,
  sideProjects,
  sideMore,
  postsTitle,
  posts,
  miniApps,
} from '../data/portfolio'
import AiWorkflow from '../components/portfolio/AiWorkflow'
import BentoProjects from '../components/portfolio/BentoProjects'
import CareerSection from '../components/portfolio/CareerSection'
import ContactBand from '../components/portfolio/ContactBand'
import HeroAiWindow from '../components/portfolio/HeroAiWindow'
import BeforeAfter from '../components/portfolio/BeforeAfter'
import SkillsSection from '../components/portfolio/SkillsSection'
import { CARD, SectionHead, useFileExists } from '../components/portfolio/ui'
import { Reveal } from '../components/portfolio/motion'
import CatAvatar from '../components/portfolio/CatAvatar'

// 알약 모양 테두리 버튼 (메인 GitHub·LinkedIn·Contact). 768px 미만은 같은 폭 3칸 한 줄
const PILL =
  'inline-flex items-center justify-center min-h-[44px] md:min-h-[48px] px-2 md:px-6 rounded-full text-[14px] md:text-[15px] font-semibold bg-transparent border border-pf-line-strong text-pf-ink hover:border-pf-accent hover:text-pf-accent transition-colors'

// 예전 주소(#side 등)로 들어와도 새 섹션으로
const LEGACY_HASH = { side: 'projects', way: 'how', 'ai-work': 'how', stack: 'skills', posts: 'writing' }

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
            {/* 캐릭터 → 치즈냥 마을 방명록(새 탭). 768px 이상에서만 hover·포커스 말풍선 */}
            {profile.guestbook ? (
              <a
                href={profile.guestbook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="치즈냥 마을 방명록으로 이동(새 탭)"
                className="group relative shrink-0 rounded-lg transition-transform hover:-translate-y-0.5 focus-visible:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <CatAvatar variant="full" size={72} decorative className="max-md:!w-14 max-md:!h-14" />
                <span
                  className="max-md:hidden pointer-events-none absolute left-1/2 bottom-full mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-full bg-pf-ink px-3 py-1 text-[12px] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 after:content-[''] after:absolute after:left-1/2 after:top-full after:-translate-x-1/2 after:border-4 after:border-transparent after:border-t-pf-ink"
                  aria-hidden="true"
                >
                  놀러 와요
                </span>
              </a>
            ) : (
              <CatAvatar variant="full" size={72} className="max-md:!w-14 max-md:!h-14" />
            )}
            <div className="flex flex-col leading-[1.45]">
              <b className="text-[17px] text-pf-ink">{profile.name}</b>
              <span className="text-[15px] font-semibold text-pf-ink">{aboutRole}</span>
              <span className="text-[14px] text-pf-muted whitespace-nowrap">{aboutLine}</span>
            </div>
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
      <SkillsSection />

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
