// 01 About 가장자리에 떠다니는 픽셀 낙서(체리·하트·별). 장식이라 aria-hidden, pointer-events none.
// 자리: 글자·버튼·AI 창과 안 겹치는 곳만 (About 섹션 기준 절대 위치).
//  - 768px 이상(2단): AI 창 위·아래 빈칸, 왼쪽 글과 AI 창 사이 40px 틈
//  - 768px 미만: "01 / About" 줄 오른쪽 끝, 이름 줄 오른쪽 끝, AI 창 아래 틈

// 문자 한 칸 = 픽셀 1칸. '.' 은 빈칸
const ART = {
  cherry: {
    rows: ['......GGG.', '.....G.G..', '....G..G..', '...G...G..', '..G....G..', '.RR...RR..', 'RWRR.RWRR.', 'RRRR.RRRR.', '.RR...RR..'],
    colors: { G: '#5FA35F', R: '#E84393', W: '#FFE4EC' },
  },
  heart: {
    rows: ['.HH.HH.', 'HWHHHHH', 'HHHHHHH', '.HHHHH.', '..HHH..', '...H...'],
    colors: { H: '#FF6B8A', W: '#FFE4EC' },
  },
  star: {
    rows: ['....Y....', '....Y....', '...YYY...', 'YYYYYYYYY', '.YYYYYYY.', '..YYYYY..', '..YY.YY..', '.YY...YY.', '.Y.....Y.'],
    colors: { Y: '#F6C26B' },
  },
}

function PixelArt({ kind, size }) {
  const { rows, colors } = ART[kind]
  const w = Math.max(...rows.map((r) => r.length))
  const h = rows.length
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={size} height={(size * h) / w} shapeRendering="crispEdges" className="block">
      {rows.flatMap((row, y) =>
        [...row].map((c, x) => (colors[c] ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={colors[c]} /> : null))
      )}
    </svg>
  )
}

// mobile: true 면 768px 미만에서도 보임(3개). 위치 클래스는 768px 미만 / 이상을 따로
const DOODLES = [
  { kind: 'cherry', size: 26, dur: 6.2, delay: -1.1, mobile: true, pos: 'top-[-6px] right-1 md:top-[-4px] md:right-[8%]' },
  {
    kind: 'heart',
    size: 20,
    dur: 5.4,
    delay: -3.2,
    mobile: true,
    // 2단이 되는 761px 부터 글과 AI 창 사이 틈으로
    pos: 'top-[54px] right-1 min-[761px]:top-[22%] min-[761px]:right-auto min-[761px]:left-1/2 min-[761px]:-ml-[10px] lg:left-auto lg:ml-0 lg:right-[410px]',
  },
  { kind: 'star', size: 22, dur: 7.1, delay: -0.4, mobile: true, pos: 'bottom-[-40px] left-2 md:left-auto md:bottom-[-14px] md:right-[26%]' },
  { kind: 'star', size: 18, dur: 5.0, delay: -2.4, pos: 'top-[6px] right-[34%]' },
  {
    kind: 'cherry',
    size: 24,
    dur: 7.5,
    delay: -4.6,
    pos: 'bottom-[18%] left-1/2 -ml-[12px] lg:left-auto lg:ml-0 lg:right-[408px]',
  },
  { kind: 'heart', size: 22, dur: 6.6, delay: -5.3, pos: 'bottom-[-30px] right-[2%]' },
]

export default function PixelDoodles() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {DOODLES.map((d, i) => (
        <span
          key={i}
          data-doodle
          className={`pf-doodle absolute ${d.pos} ${d.mobile ? '' : 'max-md:hidden'}`}
          style={{ '--dur': `${d.dur}s`, '--delay': `${d.delay}s` }}
        >
          <PixelArt kind={d.kind} size={d.size} />
        </span>
      ))}
    </div>
  )
}
