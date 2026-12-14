import { useState } from 'react'
import { CARD } from './ui'

// 사이드 프로젝트 카드. 캡처는 public/portfolio/<id>.png, 없으면 회색 칸에 이름 표시.
export default function ProjectCard({ project }) {
  const { id, name, description, design, stack, demo, repo } = project
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <article className={`${CARD} overflow-hidden flex flex-col`}>
      <div className="w-full aspect-video bg-pf-shot flex items-center justify-center">
        {imgFailed ? (
          <span className="text-[13px] text-pf-muted px-4 text-center">{name}</span>
        ) : (
          <img
            src={`/portfolio/${id}.png`}
            alt={`${name} 화면 캡처`}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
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
