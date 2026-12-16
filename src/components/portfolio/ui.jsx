import { useEffect, useState } from 'react'

export const CARD = 'bg-white border border-pf-line rounded-xl'

// 제목(h2) 밑 손글씨 밑줄: 체리색 구불구불한 선 120×10, 굵기 3, 끝 둥글게. 장식
export function Squiggle({ className = '' }) {
  return (
    <svg
      viewBox="0 0 120 10"
      width="120"
      height="10"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`block shrink-0 ${className}`}
    >
      <path
        d="M3 5.5q7-4.5 14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0"
        stroke="#FF6B8A"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

// 섹션 위의 작은 라벨 + 제목 (title 이 없으면 라벨만)
export function SectionHead({ id, label, title, children }) {
  return (
    <div id={id} className="flex flex-col gap-2 scroll-mt-32 md:scroll-mt-20">
      {/* 근거 링크로 이동할 때 포커스 받는 자리(tabindex=-1, 테두리 안 보임). 제목 없으면 라벨이 받음 */}
      <div
        data-section-label
        tabIndex={title ? undefined : -1}
        className="pf-focus-target text-[13px] font-semibold tracking-[0.04em] text-pf-accent"
      >
        {label}
      </div>
      {title && (
        <>
          <h2 tabIndex={-1} className="pf-focus-target m-0 text-[24px] md:text-[30px] leading-[1.3] break-keep font-bold text-pf-ink">{title}</h2>
          <Squiggle className="-mt-0.5" />
        </>
      )}
      {children}
    </div>
  )
}

// public/ 아래 파일이 실제로 있는지 확인.
// 배포(Cloudflare Pages SPA 대체)와 vite dev 모두 없는 경로에 index.html을 돌려주므로
// 상태 코드가 아니라 content-type으로 판단한다.
export function useFileExists(url, typeHint) {
  const [exists, setExists] = useState(false)
  useEffect(() => {
    let alive = true
    fetch(url, { method: 'HEAD' })
      .then((res) => {
        const type = res.headers.get('content-type') || ''
        if (alive) setExists(res.ok && type.includes(typeHint))
      })
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [url, typeHint])
  return exists
}
