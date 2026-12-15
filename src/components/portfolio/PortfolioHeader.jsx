import { Link, useLocation, useNavigate } from 'react-router-dom'
import { profile, sections } from '../../data/portfolio'
import { prefersReducedMotion } from './motion'

export const SECTION_LINKS = [
  { id: sections.projects.id, label: 'Projects' },
  { id: sections.career.id, label: 'Career' },
  { id: sections.how.id, label: 'How I work' },
  { id: sections.contact.id, label: 'Contact' },
]

// 이름 첫 글자 두 개 ("Julie Park" → "JP")
const initials = profile.name
  .split(' ')
  .map((w) => w[0])
  .join('')
  .slice(0, 2)
  .toUpperCase()

// 홈(/), /apps, /projects 등 포트폴리오 화면 헤더. 미니앱 페이지는 기존 Header 유지.
export default function PortfolioHeader() {
  const location = useLocation()
  const navigate = useNavigate()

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
        <Link to="/" className="flex items-center gap-2.5 py-2 text-pf-ink">
          <span
            className="w-8 h-8 rounded-full bg-pf-accent text-white text-[13px] font-bold flex items-center justify-center"
            aria-hidden="true"
          >
            {initials}
          </span>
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
