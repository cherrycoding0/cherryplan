import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CARD } from './ui'
import { PopGroup } from './motion'
import { caseStudies } from '../../data/portfolio'

// 역할 분담 줄 앞의 작은 라벨
const ROLE = 'shrink-0 min-w-[36px] text-center text-xs font-semibold rounded-md px-1.5 py-0.5'

const HOVER =
  'transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0'

// 링크 한 개. 터치 영역 44px
const LINK = 'inline-flex items-center min-h-[44px] text-pf-accent hover:text-pf-accent-hover'

// 프로젝트 카드 그리드. 홈 Projects 와 /projects 공용
// 1024px 이상 3열, 768~1023px 2열, 768px 미만 1열(세로로 전부). 같은 줄 카드는 높이가 같고 링크 줄은 아래에 붙음
export function ProjectGrid({ projects }) {
  return (
    <PopGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {projects.map((p, i) => (
        <ProjectCard key={p.id} project={p} index={i} />
      ))}
    </PopGroup>
  )
}

// 사이드 프로젝트 카드. 캡처는 16:9, 없거나 못 불러오면 빈 칸에 이름만 표시.
// 768px 미만은 짧게: 이미지, 제목, 배지, 설명 한 줄, 링크만 (결정·AI 줄, 설계 문장, 기술 줄 숨김)
export default function ProjectCard({ project, index = 0 }) {
  const { id, name, image, badge, description, ai, me, design, stack, demo, repo, blog } = project
  const [imgFailed, setImgFailed] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)
  const links = [
    demo && { href: demo, label: '사이트' },
    repo && { href: repo, label: 'GitHub' },
    blog && { href: blog, label: '제작기' },
  ].filter(Boolean)
  const hasDetail = Boolean(caseStudies[id])

  return (
    <article style={{ '--i': index }} className={`pf-pop ${CARD} ${HOVER} overflow-hidden flex flex-col`}>
      {/* 캡처가 없거나 불러오는 중이면 프로젝트 이름만 보임. 깨진 이미지·대체 글자는 노출하지 않음 */}
      <div className="relative w-full aspect-video bg-pf-shot flex items-center justify-center overflow-hidden">
        <span className="text-[15px] font-semibold text-pf-muted px-4 text-center" aria-hidden={imgLoaded}>
          {name}
        </span>
        {image && !imgFailed && (
          <img
            src={image}
            alt={`${name} 화면`}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgFailed(true)}
            className={`absolute inset-0 w-full h-full object-cover object-top ${imgLoaded ? '' : 'opacity-0'}`}
          />
        )}
      </div>

      <div className="px-5 pt-4 pb-2 md:px-6 md:pt-5 md:pb-3 flex flex-col gap-2 md:gap-2.5 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <h3 className="m-0 text-[17px] md:text-[19px] font-bold text-pf-ink">{name}</h3>
          {badge && (
            <span className="text-xs font-semibold text-pf-accent border border-pf-accent rounded-lg px-2 py-0.5">{badge}</span>
          )}
        </div>
        {description && (
          <p className="m-0 text-sm md:text-[15px] leading-[1.6] text-pf-muted max-md:line-clamp-1">{description}</p>
        )}
        {(me || ai) && (
          <dl className="m-0 flex flex-col gap-1.5 text-sm leading-[1.6] max-md:hidden">
            {me && (
              <div className="flex items-baseline gap-2">
                <dt className={`${ROLE} text-white bg-pf-accent`}>결정</dt>
                <dd className="m-0 text-pf-ink">{me}</dd>
              </div>
            )}
            {ai && (
              <div className="flex items-baseline gap-2">
                <dt className={`${ROLE} text-pf-muted bg-pf-bg border border-pf-line`}>AI</dt>
                <dd className="m-0 text-pf-muted">{ai}</dd>
              </div>
            )}
          </dl>
        )}
        {design && <p className="m-0 text-sm leading-[1.6] text-pf-ink max-md:hidden">{design}</p>}
        {stack && <div className="text-[13px] text-pf-muted max-md:hidden">{stack}</div>}
        {(links.length > 0 || hasDetail) && (
          <div className="flex flex-wrap gap-x-5 mt-auto text-sm font-semibold">
            {hasDetail && (
              <Link to={`/projects/${id}`} className={LINK}>
                자세히 보기
              </Link>
            )}
            {links.map(({ href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={LINK}>
                {label}
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
