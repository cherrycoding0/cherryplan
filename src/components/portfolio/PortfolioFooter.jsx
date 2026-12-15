import { profile } from '../../data/portfolio'
import { copyEmail, CopyToast } from './copyEmail'

const ICON = 'w-4 h-4 shrink-0'

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className={ICON} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className={ICON} fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.05c.53-1 1.83-1.75 3.4-1.75 3.6 0 4.25 2.2 4.25 5.1v6.15h-4v-5.45c0-1.3-.03-2.97-1.8-2.97-1.82 0-2.1 1.42-2.1 2.88v5.54h-4v-11Z" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className={ICON} fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  )
}

const LINK = 'inline-flex items-center gap-1.5 min-h-[44px] text-pf-ink hover:text-pf-accent transition-colors'

export default function PortfolioFooter() {
  const links = [
    profile.linkedin && { href: profile.linkedin, label: 'LinkedIn', Icon: LinkedInIcon, external: true },
    profile.github && { href: profile.github, label: 'GitHub', Icon: GitHubIcon, external: true },
  ].filter(Boolean)

  return (
    <footer className="mt-auto">
      <div className="max-w-[1080px] mx-auto px-6 pt-10 pb-8 border-t border-pf-line flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <p className="m-0 text-lg font-bold text-pf-ink">Contact</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm">
            {profile.email && (
              <span className="inline-flex items-center gap-1.5 min-h-[44px] text-pf-ink">
                <MailIcon />
                {profile.email}
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="메일 주소 복사"
                  className="ml-1 min-h-[32px] px-2.5 rounded-md border border-pf-line-strong bg-transparent text-xs font-semibold text-pf-muted hover:border-pf-accent hover:text-pf-accent cursor-pointer"
                >
                  복사
                </button>
              </span>
            )}
            {links.map(({ href, label, Icon, external }) => (
              <a
                key={label}
                href={href}
                className={LINK}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <Icon />
                {label}
              </a>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm">
          <span className="text-pf-muted">© {profile.name}</span>
          {profile.updated && <span className="text-pf-muted">마지막 업데이트 {profile.updated}</span>}
        </div>
      </div>
      <CopyToast />
    </footer>
  )
}
