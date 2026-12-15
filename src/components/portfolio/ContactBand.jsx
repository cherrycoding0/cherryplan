import { profile, sections } from '../../data/portfolio'
import { copyEmail } from './copyEmail'
import { Reveal } from './motion'

// 버튼 3개([복사] LinkedIn GitHub): 768px 미만은 같은 폭 3칸 한 줄 (메인 버튼과 같은 모양)
const PILL =
  'inline-flex items-center justify-center min-h-[44px] md:min-h-[48px] px-2 md:px-6 rounded-full text-[14px] md:text-[15px] font-semibold transition-colors'
const OUTLINE = `${PILL} border border-white/50 text-white hover:border-white hover:bg-white/10`

// 07 / Contact: 진한 남색 띠. 폰은 라벨·메일 아래 버튼 3칸, PC 는 메일 오른쪽에 버튼 한 줄
export default function ContactBand() {
  return (
    <Reveal
      id={sections.contact.id}
      className="scroll-mt-32 md:scroll-mt-20 bg-pf-ink text-white rounded-xl px-7 py-9 md:px-10 md:py-11 flex flex-col gap-6"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
      <div className="flex flex-col gap-2 min-w-0">
        {/* 남색 위 작은 글씨는 연분홍(pf-band)으로 대비 확보 */}
        <div className="text-[13px] font-semibold tracking-[0.04em] text-pf-band">{sections.contact.label}</div>
        {/* 메일 주소는 한 덩어리로 (중간에서 줄바꿈 안 함) */}
        {profile.email && <h2 className="m-0 text-[16px] md:text-[20px] leading-[1.4] font-bold whitespace-nowrap">{profile.email}</h2>}
      </div>
      <div className="grid grid-cols-3 gap-2 md:flex md:gap-3 md:shrink-0">
        {profile.email && (
          <button
            type="button"
            onClick={copyEmail}
            aria-label="메일 주소 복사"
            className={`${PILL} bg-white text-pf-ink hover:bg-pf-band cursor-pointer border-0`}
          >
            복사
          </button>
        )}
        {profile.linkedin && (
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={OUTLINE}>
            LinkedIn
          </a>
        )}
        {profile.github && (
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={OUTLINE}>
            GitHub
          </a>
        )}
      </div>
      </div>
      {profile.guestbook && (
        <a
          href={profile.guestbook}
          target="_blank"
          rel="noopener noreferrer"
          className="self-start text-[13px] font-semibold text-pf-band hover:text-white underline-offset-2 hover:underline transition-colors"
        >
          치즈냥 마을에 방명록 남기기 →
        </a>
      )}
    </Reveal>
  )
}
