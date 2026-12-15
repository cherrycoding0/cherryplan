import { useState } from 'react'
import { Link } from 'react-router-dom'
import { bento, caseStudies, sideProjects } from '../../data/portfolio'
import { CARD } from './ui'
import { ProjectInfo } from './ProjectCard'
import { PopGroup } from './motion'

// 홈 03 / Projects 벤토 그리드. 768px 이상 3열.
// 768px 미만: 큰 카드(hero, tall)는 세로로, 나머지는 가로로 넘기는 카드 줄. 배치는 portfolio.js 의 bento
const SIZE = {
  hero: 'md:col-span-2 md:row-span-2',
  tall: 'md:row-span-2',
  wide: 'md:col-span-3',
}

const HOVER =
  'transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0'

// 캡처 이미지. 못 불러오면 프로젝트 이름만 보임
function Shot({ project, className = 'aspect-video' }) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  return (
    <div className={`relative w-full bg-pf-shot flex items-center justify-center overflow-hidden ${className}`}>
      <span className="text-[15px] font-semibold text-pf-muted px-4 text-center" aria-hidden={loaded}>
        {project.name}
      </span>
      {project.image && !failed && (
        <img
          src={project.image}
          alt={`${project.name} 화면`}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`absolute inset-0 w-full h-full object-cover object-top ${loaded ? '' : 'opacity-0'}`}
        />
      )}
    </div>
  )
}

// 미니홈피: 연보라 배경 위 둥근 그림자 틀 (캡처에 이미 창 모양이 있어 브라우저 바는 없음)
function BrowserFrame({ project }) {
  return (
    <div className="bg-[#EDE7F3] p-5 sm:p-8">
      <div className="rounded-lg overflow-hidden border border-[#D9CFE6] bg-white shadow-sm">
        <Shot project={project} />
      </div>
    </div>
  )
}

const isBig = (cfg) => cfg.size === 'hero' || cfg.size === 'tall'

// 운영 중 띠 (티켓)
function LiveBand({ text }) {
  return (
    <div className="flex items-center gap-2 px-6 py-2.5 bg-[#E8F5E9] text-[13px] font-semibold text-[#1B5E20]">
      <span className="pf-pulse w-2 h-2 rounded-full bg-[#2E7D32]" aria-hidden="true" />
      {text}
    </div>
  )
}

function BentoCard({ project, cfg, index }) {
  const size = cfg.size
  // 큰 카드가 아니면 768px 미만에서는 숨기고 아래 가로 카드 줄로 보여 줌
  const wrap = `pf-pop ${CARD} ${HOVER} overflow-hidden flex ${SIZE[size] || ''} ${isBig(cfg) ? '' : 'max-md:hidden'}`

  if (size === 'wide') {
    return (
      <article className={`${wrap} flex-col md:flex-row`} style={{ '--i': index }}>
        <Shot project={project} className="aspect-video md:aspect-auto md:w-1/2 md:min-h-[260px]" />
        <ProjectInfo project={project} className="px-6 py-6 md:w-1/2" />
      </article>
    )
  }

  return (
    <article className={`${wrap} flex-col`} style={{ '--i': index }}>
      {size === 'hero' ? <BrowserFrame project={project} /> : <Shot project={project} />}

      {cfg.live && <LiveBand text={cfg.live} />}

      {cfg.metric && (
        <div className="px-6 pt-5 flex flex-col gap-1">
          {/* 숫자 + 설명 같은 줄 (좁으면 단어 단위로 줄바꿈), 아래 출처 */}
          <p className="m-0 flex flex-wrap items-baseline gap-x-2 break-keep">
            <span className="text-[24px] md:text-[28px] leading-tight font-bold text-pf-ink">{cfg.metric.value}</span>
            <span className="text-[15px] text-pf-muted">{cfg.metric.caption}</span>
          </p>
          {cfg.metric.source && <span className="text-[13px] text-pf-muted">{cfg.metric.source}</span>}
        </div>
      )}

      <ProjectInfo project={project} extraBadges={cfg.tags} detailArrow={size === 'hero'} compact={isBig(cfg)} />
    </article>
  )
}

// 768px 미만 가로 카드: 이미지, 제목, 한 줄 설명, 링크만
function SwipeCard({ project, cfg, index }) {
  const links = [
    project.demo && { href: project.demo, label: '사이트' },
    project.repo && { href: project.repo, label: 'GitHub' },
    project.blog && { href: project.blog, label: '제작기' },
  ].filter(Boolean)
  const hasDetail = Boolean(caseStudies[project.id])
  return (
    <li style={{ '--i': index }} className={`pf-pop ${CARD} w-[80vw] shrink-0 snap-start overflow-hidden flex flex-col`}>
      <Shot project={project} />
      {cfg.live && <LiveBand text={cfg.live} />}
      <div className="px-5 pt-4 pb-3 flex flex-col gap-1.5 flex-1">
        <h3 className="m-0 text-[17px] font-bold text-pf-ink">{project.name}</h3>
        <p className="m-0 text-sm leading-[1.6] text-pf-muted line-clamp-1">{project.description}</p>
        {(links.length > 0 || hasDetail) && (
          <div className="flex gap-x-5 mt-auto text-sm font-semibold">
            {hasDetail && (
              <Link to={`/projects/${project.id}`} className="py-2.5 text-pf-accent hover:text-pf-accent-hover">
                자세히 보기
              </Link>
            )}
            {links.map(({ href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 text-pf-accent hover:text-pf-accent-hover"
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </div>
    </li>
  )
}

export default function BentoProjects() {
  const byId = Object.fromEntries(sideProjects.map((p) => [p.id, p]))
  const items = bento.filter((b) => byId[b.id])
  const small = items.filter((cfg) => !isBig(cfg))

  return (
    <>
      <PopGroup className="grid grid-cols-1 md:grid-cols-3 gap-5 md:grid-flow-dense">
        {items.map((cfg, i) => (
          <BentoCard key={cfg.id} project={byId[cfg.id]} cfg={cfg} index={i} />
        ))}
      </PopGroup>
      {small.length > 0 && (
        <div className="md:hidden flex flex-col gap-2 -mt-2">
          {/* 화면 양 끝까지 넓혀 넘기되, 넘침은 이 줄 안에서만 (페이지는 가로로 흔들리지 않음) */}
          <PopGroup
            as="ul"
            aria-label="다른 프로젝트"
            className="m-0 -mx-6 px-6 py-1 list-none flex gap-4 overflow-x-auto overscroll-x-contain snap-x snap-mandatory scroll-px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {small.map((cfg, i) => (
              <SwipeCard key={cfg.id} project={byId[cfg.id]} cfg={cfg} index={i + 1} />
            ))}
          </PopGroup>
          <p className="m-0 text-[13px] text-pf-muted">옆으로 넘겨 보기</p>
        </div>
      )}
    </>
  )
}
