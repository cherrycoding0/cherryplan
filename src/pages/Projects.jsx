import { sideLabel, sideProjects } from '../data/portfolio'
import { ProjectGrid } from '../components/portfolio/ProjectCard'
import { SectionHead } from '../components/portfolio/ui'

// 사이드 프로젝트 전체 목록. portfolio.js 의 sideProjects 를 배열 순서대로 전부 보여 준다 (카드·반응형 규칙은 홈과 같음).
export default function Projects() {
  return (
    <div className="max-w-[1080px] mx-auto px-6 pt-10 pb-20 flex flex-col gap-7 text-pf-ink">
      <SectionHead label={sideLabel} title="전체 프로젝트" />
      <ProjectGrid projects={sideProjects} />
    </div>
  )
}
