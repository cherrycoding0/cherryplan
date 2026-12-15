import { useState } from 'react'
import { bento, sideProjects } from '../../data/portfolio'
import { CARD } from './ui'
import { ProjectInfo } from './ProjectCard'

// 홈 03 / Projects 벤토 그리드. 3열, 760px 이하 1열. 배치는 portfolio.js 의 bento
const SIZE = {
  hero: 'min-[761px]:col-span-2 min-[761px]:row-span-2',
  tall: 'min-[761px]:row-span-2',
  wide: 'min-[761px]:col-span-3',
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

// 미니홈피: 연보라 배경 위 브라우저 창 틀
function BrowserFrame({ project }) {
  return (
    <div className="bg-[#EDE7F3] p-5 sm:p-8">
      <div className="rounded-lg overflow-hidden border border-[#D9CFE6] bg-white shadow-sm">
        <div className="flex items-center gap-1.5 px-3 h-7 bg-[#F6F2FA] border-b border-[#E4DCEE]" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-[#F28B82]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#F6C26B]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#7FCB8B]" />
        </div>
        <Shot project={project} />
      </div>
    </div>
  )
}

function BentoCard({ project, cfg }) {
  const size = cfg.size
  const wrap = `${CARD} ${HOVER} overflow-hidden flex ${SIZE[size] || ''}`

  if (size === 'wide') {
    return (
      <article className={`${wrap} flex-col md:flex-row`}>
        <Shot project={project} className="aspect-video md:aspect-auto md:w-1/2 md:min-h-[260px]" />
        <ProjectInfo project={project} className="px-6 py-6 md:w-1/2" />
      </article>
    )
  }

  return (
    <article className={`${wrap} flex-col`}>
      {size === 'hero' ? <BrowserFrame project={project} /> : <Shot project={project} />}

      {cfg.live && (
        <div className="flex items-center gap-2 px-6 py-2.5 bg-[#E8F5E9] text-[13px] font-semibold text-[#1B5E20]">
          <span className="pf-pulse w-2 h-2 rounded-full bg-[#2E7D32]" aria-hidden="true" />
          {cfg.live}
        </div>
      )}

      {cfg.metric && (
        <div className="px-6 pt-5 flex flex-col gap-1">
          <span className="text-[44px] leading-none font-bold text-pf-ink">{cfg.metric.value}</span>
          <span className="text-[13px] text-pf-muted">{cfg.metric.label}</span>
        </div>
      )}

      <ProjectInfo project={project} extraBadges={cfg.tags} detailArrow={size === 'hero'} />
    </article>
  )
}

export default function BentoProjects() {
  const byId = Object.fromEntries(sideProjects.map((p) => [p.id, p]))
  const items = bento.filter((b) => byId[b.id])

  return (
    <div className="grid grid-cols-1 min-[761px]:grid-cols-3 gap-5 min-[761px]:grid-flow-dense">
      {items.map((cfg) => (
        <BentoCard key={cfg.id} project={byId[cfg.id]} cfg={cfg} />
      ))}
    </div>
  )
}
