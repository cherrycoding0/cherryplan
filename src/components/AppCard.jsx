import { useNavigate } from 'react-router-dom'

// /apps 의 앱 카드. 포트폴리오 화면 규칙: 얇은 테두리, 모서리 12px, 그림자·이모지·그라데이션 없음
export default function AppCard({ app }) {
  const navigate = useNavigate()
  const { name, description, tags, path, highlight, external } = app

  const open = () =>
    external ? window.open(external, '_blank', 'noopener') : navigate(path)

  return (
    <article
      onClick={open}
      className="group bg-white border border-pf-line rounded-xl hover:border-pf-accent cursor-pointer p-5 flex flex-col gap-2.5 transition-colors"
      role="button"
      tabIndex={0}
      aria-label={external ? `${name} 새 탭에서 열기` : `${name} 앱 열기`}
      onKeyDown={(e) => e.key === 'Enter' && open()}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="m-0 font-bold text-[17px] text-pf-ink leading-tight">{name}</h3>
        {external && (
          <span className="shrink-0 text-[13px] font-semibold text-pf-muted group-hover:text-pf-accent" aria-hidden="true">
            새 탭 ↗
          </span>
        )}
      </div>

      <p className="m-0 text-sm text-pf-muted leading-relaxed">{description}</p>

      <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
        {highlight && (
          <span className="text-xs font-semibold text-pf-accent border border-pf-accent px-2 py-0.5 rounded-lg">
            AI 사용
          </span>
        )}
        {tags.map((tag) => (
          <span key={tag} className="text-xs text-pf-muted bg-pf-bg border border-pf-line px-2 py-0.5 rounded-lg">
            {tag}
          </span>
        ))}
      </div>
    </article>
  )
}
