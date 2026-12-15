import { Link } from 'react-router-dom'

// 없는 주소로 들어왔을 때 (라우트 '*')
export default function NotFound() {
  return (
    <div className="max-w-[1080px] mx-auto px-6 py-28 flex flex-col items-center gap-5 text-center text-pf-ink">
      <div className="text-[13px] font-semibold tracking-[0.04em] text-pf-accent">404</div>
      <h1 className="m-0 text-[28px] leading-[1.3] font-bold">페이지를 찾을 수 없어요</h1>
      <p className="m-0 text-[15px] leading-[1.6] text-pf-muted">주소가 바뀌었거나 없는 페이지입니다.</p>
      <Link
        to="/"
        className="mt-2 px-5 py-2.5 rounded-lg bg-pf-accent hover:bg-pf-accent-hover text-white text-sm font-semibold"
      >
        홈으로
      </Link>
    </div>
  )
}
