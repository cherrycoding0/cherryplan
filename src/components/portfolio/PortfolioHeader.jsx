import { Link, useLocation, useNavigate } from 'react-router-dom'
import { profile, sections } from '../../data/portfolio'
import { prefersReducedMotion } from './motion'
import CatAvatar from './CatAvatar'

export const SECTION_LINKS = [
  { id: sections.career.id, label: 'Career' },
  { id: sections.how.id, label: 'How I work' },
  { id: sections.projects.id, label: 'Projects' },
  { id: sections.contact.id, label: 'Contact' },
]

// 헤더 고양이+이름 링크 id. 위로가기 버튼(BackToTop)이 맨 위로 간 뒤 여기로 포커스
export const HOME_LINK_ID = 'pf-home-link'

// 맨 위로 (동작 줄이기면 바로)
export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}

// 홈(/), /apps, /projects 등 포트폴리오 화면 헤더. 미니앱 페이지는 기존 Header 유지.
export default function PortfolioHeader() {
  const location = useLocation()
  const navigate = useNavigate()

  // 홈에서는 페이지 이동 없이 맨 위로. 주소의 #섹션 은 지움. 다른 페이지는 Link 가 홈으로 이동(state.toTop)
  function goTop(e) {
    if (location.pathname !== '/') return
    e.preventDefault()
    scrollToTop()
    if (window.location.hash) window.history.replaceState(null, '', '/')
  }

  function go(e, id) {
    e.preventDefault()
    if (location.pathname === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
      window.history.replaceState(null, '', `#${id}`)
    } else {
      navigate(`/#${id}`)
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-pf-bg/95 backdrop-blur border-b border-pf-line">
      <div className="max-w-[1080px] mx-auto px-6 py-2 flex flex-wrap items-center justify-between gap-x-7 gap-y-1">
        {/* 고양이 + 이름 = 링크 하나. 홈에서는 맨 위로 스크롤, 다른 포트폴리오 페이지에서는 홈 맨 위로 */}
        <Link
          id={HOME_LINK_ID}
          to="/"
          state={{ toTop: true }}
          onClick={goTop}
          aria-label={`${profile.name}, 맨 위로`}
          className="flex items-center gap-2.5 py-2 text-pf-ink rounded-lg"
        >
          <CatAvatar variant="head" size={36} decorative />
          <span className="text-base font-bold">{profile.name}</span>
        </Link>
        <nav className="flex flex-wrap gap-x-6 gap-y-0 text-[15px]">
          {SECTION_LINKS.map(({ id, label }) => (
            <a
              key={id}
              href={`/#${id}`}
              onClick={(e) => go(e, id)}
              className="py-3 font-medium text-pf-ink hover:text-pf-accent transition-colors"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
