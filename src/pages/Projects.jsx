import { sideLabel, sideProjects } from '../data/portfolio'
import ProjectCard from '../components/portfolio/ProjectCard'
import { SectionHead } from '../components/portfolio/ui'

// 사이드 프로젝트 전체 목록. portfolio.js 의 sideProjects 를 전부 보여 준다.
export default function Projects() {
  return (
    <div className="max-w-[1080px] mx-auto px-6 pt-10 pb-20 flex flex-col gap-7 text-[#16181D]">
      <SectionHead label={sideLabel} title="전체 프로젝트" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {sideProjects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </div>
  )
}
