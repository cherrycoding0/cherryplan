import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CARD } from './ui'
import { caseStudies } from '../../data/portfolio'

// 역할 분담 줄 앞의 작은 라벨
const ROLE = 'shrink-0 min-w-[36px] text-center text-xs font-semibold rounded-md px-1.5 py-0.5'

// 사이드 프로젝트 카드. 캡처는 project.image 경로, 없거나 못 불러오면 빈 칸에 이름만 표시.
export default function ProjectCard({ project }) {
  const { name, image } = project
  const [imgFailed, setImgFailed] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)

  return (
    <article className={`${CARD} overflow-hidden flex flex-col`}>
      {/* 캡처가 없거나 불러오는 중이면 프로젝트 이름만 보임. 깨진 이미지·대체 글자는 노출하지 않음 */}
      <div className="relative w-full aspect-video bg-pf-shot flex items-center justify-center">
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
      <ProjectInfo project={project} />
    </article>
  )
}

// 카드 본문(이름·배지·설명·결정/AI 줄·설계·기술·링크). 홈 벤토 카드와 /projects 카드 공용
// extraBadges: 이름 옆에 더 붙일 배지, detailArrow: '자세히 보기 →' 처럼 화살표 붙이기
// compact: 768px 미만에서 설계 문장과 기술 목록 줄을 숨김 (홈 벤토 큰 카드)
export function ProjectInfo({ project, extraBadges = [], detailArrow = false, compact = false, className = 'px-6 pt-5 pb-6' }) {
  const { id, name, badge, description, ai, me, design, stack, demo, repo, blog } = project
  const links = [
    demo && { href: demo, label: '사이트' },
    repo && { href: repo, label: 'GitHub' },
    blog && { href: blog, label: '제작기' },
  ].filter(Boolean)
  const hasDetail = Boolean(caseStudies[id])
  const badges = [badge, ...extraBadges].filter(Boolean)

  return (
    <div className={`${className} flex flex-col gap-2.5 flex-1`}>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <h3 className="m-0 text-[19px] font-bold text-pf-ink">{name}</h3>
        {badges.map((b) => (
          <span key={b} className="text-xs font-semibold text-pf-accent border border-pf-accent rounded-lg px-2 py-0.5">
            {b}
          </span>
        ))}
      </div>
      {description && <p className="m-0 text-[15px] leading-[1.6] text-pf-muted">{description}</p>}
      {(me || ai) && (
        <dl className="m-0 flex flex-col gap-1.5 text-sm leading-[1.6]">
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
      {design && <p className={`m-0 text-sm leading-[1.6] text-pf-ink ${compact ? 'max-md:hidden' : ''}`}>{design}</p>}
      {stack && <div className={`text-[13px] text-pf-muted ${compact ? 'max-md:hidden' : ''}`}>{stack}</div>}
      {(links.length > 0 || hasDetail) && (
        <div className="flex flex-wrap gap-x-5 mt-auto pt-1 text-sm font-semibold">
          {hasDetail && (
            <Link to={`/projects/${id}`} className="py-2 text-pf-accent hover:text-pf-accent-hover">
              {detailArrow ? '자세히 보기 →' : '자세히 보기'}
            </Link>
          )}
          {links.map(({ href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 text-pf-accent hover:text-pf-accent-hover"
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
