import { useState } from 'react'
import { CARD } from './ui'

// 사이드 프로젝트 카드. 캡처는 public/portfolio/<id>.png, 없으면 빈 칸에 이름만 표시.
export default function ProjectCard({ project }) {
  const { id, name, description, design, stack, demo, repo } = project
  const [imgFailed, setImgFailed] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)

  return (
    <article className={`${CARD} overflow-hidden flex flex-col`}>
      {/* 캡처가 없거나 불러오는 중이면 프로젝트 이름만 보임. 깨진 이미지·대체 글자는 노출하지 않음 */}
      <div className="relative w-full aspect-video bg-pf-shot flex items-center justify-center">
        <span className="text-[15px] font-semibold text-pf-muted px-4 text-center" aria-hidden={imgLoaded}>
          {name}
        </span>
        {!imgFailed && (
          <img
            src={`/portfolio/${id}.png`}
            alt={imgLoaded ? `${name} 화면` : ''}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgFailed(true)}
            className={`absolute inset-0 w-full h-full object-cover ${imgLoaded ? '' : 'opacity-0'}`}
          />
        )}
      </div>
      <div className="px-6 pt-5 pb-6 flex flex-col gap-2.5 flex-1">
        <h3 className="m-0 text-[19px] font-bold text-pf-ink">{name}</h3>
        {description && <p className="m-0 text-[15px] leading-[1.6] text-pf-muted">{description}</p>}
        {design && <p className="m-0 text-sm leading-[1.6] text-pf-ink">{design}</p>}
        {stack && <div className="text-[13px] text-pf-muted">{stack}</div>}
        {(demo || repo) && (
          <div className="flex flex-wrap gap-x-5 mt-auto pt-1 text-sm font-semibold">
            {demo && (
              <a href={demo} target="_blank" rel="noopener noreferrer" className="py-2 text-pf-accent hover:text-pf-accent-hover">
                데모 보기
              </a>
            )}
            {repo && (
              <a href={repo} target="_blank" rel="noopener noreferrer" className="py-2 text-pf-accent hover:text-pf-accent-hover">
                코드 보기
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
