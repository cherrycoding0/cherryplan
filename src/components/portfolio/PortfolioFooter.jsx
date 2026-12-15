import { profile } from '../../data/portfolio'
import { CopyToast } from './copyEmail'

// 포트폴리오 화면 푸터: 한 줄. 연락처 묶음은 홈의 Contact 띠(ContactBand)에 있음
export default function PortfolioFooter() {
  return (
    <footer className="mt-auto">
      <div className="max-w-[1080px] mx-auto px-6 py-8 border-t border-pf-line text-sm text-pf-muted">
        © {profile.name}
        {profile.updated && <> · 마지막 업데이트 {profile.updated}</>}
      </div>
      <CopyToast />
    </footer>
  )
}
