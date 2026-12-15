import { Link } from 'react-router-dom'
import AppCard from '../components/AppCard'
import { apps } from '../data/apps'
import { SectionHead } from '../components/portfolio/ui'

// 예전 홈에 있던 앱 카드 목록과 개발 일지를 옮겨 온 페이지 (/apps)
export default function Apps() {
  const showcaseApps = apps.filter((app) => app.external || app.showcase)
  const miniApps = apps.filter((app) => !app.external && !app.showcase)

  return (
    <div className="max-w-[1080px] mx-auto px-6 pt-10 pb-20 flex flex-col gap-[72px] text-pf-ink">
      <section id="showcase" className="flex flex-col gap-7 scroll-mt-24">
        <SectionHead label="미니앱 모음" title={`실전 프로젝트 ${showcaseApps.length}개`}>
          <p className="m-0 text-base leading-[1.7] text-pf-muted">
            실제 사용자를 위해 기획하고 배포한 서비스입니다.
          </p>
        </SectionHead>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {showcaseApps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      </section>

      <section id="miniapps" className="flex flex-col gap-7 scroll-mt-24">
        <SectionHead label="미니앱 모음" title={`연습 미니앱 ${miniApps.length}개`}>
          <p className="m-0 text-base leading-[1.7] text-pf-muted">
            기능 단위로 빠르게 만들어 본 앱입니다. 카드를 누르면 바로 실행됩니다.
          </p>
        </SectionHead>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {miniApps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      </section>

      <section id="devlog" className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-7 py-6 bg-pf-band rounded-xl">
        <div className="text-[15px] leading-[1.6] text-pf-muted">
          <b className="text-pf-ink">개발 일지</b> 미니앱을 만들며 남긴 기록과 통합 대시보드
        </div>
        <div className="flex gap-6">
          <Link to="/devlog" className="inline-flex items-center min-h-[44px] text-[15px] font-semibold text-pf-accent hover:text-pf-accent-hover">
            개발 일지
          </Link>
          <Link to="/dashboard" className="inline-flex items-center min-h-[44px] text-[15px] font-semibold text-pf-accent hover:text-pf-accent-hover">
            대시보드
          </Link>
        </div>
      </section>
    </div>
  )
}
