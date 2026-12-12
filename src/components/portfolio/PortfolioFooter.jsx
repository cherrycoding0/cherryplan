import { profile } from '../../data/portfolio'

export default function PortfolioFooter() {
  return (
    <footer className="mt-auto">
      <div className="max-w-[1080px] mx-auto px-6 py-6 border-t border-[#E3E5E1] text-sm text-[#4A4F57]">
        {profile.name} ·{' '}
        {profile.email ? (
          <a href={`mailto:${profile.email}`} className="text-[#0B6E63] hover:text-[#084F47]">
            {profile.email}
          </a>
        ) : (
          '[이메일]'
        )}
      </div>
    </footer>
  )
}
