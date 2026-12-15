import { createPortal } from 'react-dom'

// 포트폴리오 화면 배경: 연분홍 모눈(칸 28px)이 30초에 한 칸씩 대각선으로 흐른다 (index.css .pf-grid).
// 화면보다 한 칸 큰 고정 레이어를 transform 으로 움직임(background-position 애니메이션보다 가벼움).
// body 로 포털: <main> 등 transform 조상이 있어도 화면에 고정되게. 카드·Contact 띠는 자기 배경이 있어 글 위엔 안 보임
export default function GridBackdrop() {
  return createPortal(<div className="pf-grid" aria-hidden="true" />, document.body)
}
