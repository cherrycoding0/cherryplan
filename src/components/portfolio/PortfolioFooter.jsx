import { profile } from '../../data/portfolio'

export default function PortfolioFooter() {
  return (
    <footer className="mt-auto">
      <div className="max-w-[1080px] mx-auto px-6 py-6 border-t border-pf-line text-sm text-pf-muted">
        {profile.name}
        {profile.email && (
          <>
            {' · '}
            <a href={`mailto:${profile.email}`} className="text-pf-accent hover:text-pf-accent-hover">
              {profile.email}
            </a>
          </>
        )}
      </div>
    </footer>
  )
}
