import { Link, useLocation, useNavigate } from 'react-router-dom'
import { profile } from '../../data/portfolio'

export const SECTION_LINKS = [
  { id: 'career', label: '경력' },
  { id: 'way', label: '일하는 방식' },
  { id: 'side', label: '사이드 프로젝트' },
  { id: 'stack', label: '기술과 자격' },
]

// 홈(/), /apps, /projects 에서만 쓰는 헤더. 미니앱 페이지는 기존 Header 유지.
export default function PortfolioHeader() {
  const location = useLocation()
  const navigate = useNavigate()

  function go(e, id) {
    e.preventDefault()
    if (location.pathname === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      window.history.replaceState(null, '', `#${id}`)
    } else {
      navigate(`/#${id}`)
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-[#F6F7F4]/95 backdrop-blur border-b border-[#E3E5E1]">
      <div className="max-w-[1080px] mx-auto px-6 py-2 flex flex-wrap items-center justify-between gap-x-7 gap-y-1">
        <Link to="/" className="text-base font-bold text-[#16181D] py-3">
          {profile.name}
        </Link>
        <nav className="flex flex-wrap gap-x-6 gap-y-0 text-[15px]">
          {SECTION_LINKS.map(({ id, label }) => (
            <a
              key={id}
              href={`/#${id}`}
              onClick={(e) => go(e, id)}
              className="py-3 text-[#0B6E63] hover:text-[#084F47] transition-colors"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
