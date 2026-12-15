import { profile, sections } from '../../data/portfolio'
import { copyEmail } from './copyEmail'
import { Reveal } from './motion'

const PILL = 'inline-flex items-center min-h-[48px] px-6 rounded-full text-[15px] font-semibold transition-colors'

// 07 / Contact: 진한 남색 띠. 왼쪽 라벨+이메일, 오른쪽 복사·LinkedIn·GitHub
export default function ContactBand() {
  return (
    <Reveal
      id={sections.contact.id}
      className="scroll-mt-32 md:scroll-mt-20 bg-pf-ink text-white rounded-xl px-7 py-9 md:px-10 md:py-11 flex flex-col md:flex-row md:items-center md:justify-between gap-7"
    >
      <div className="flex flex-col gap-2 min-w-0">
        {/* 남색 위 작은 글씨는 연분홍(pf-band)으로 대비 확보 */}
        <div className="text-[13px] font-semibold tracking-[0.04em] text-pf-band">{sections.contact.label}</div>
        {profile.email && (
          <h2 className="m-0 text-[24px] md:text-[32px] leading-[1.3] font-bold break-all">{profile.email}</h2>
        )}
      </div>
      <div className="flex flex-wrap gap-3 shrink-0">
        {profile.email && (
          <button
            type="button"
            onClick={copyEmail}
            className={`${PILL} bg-white text-pf-ink hover:bg-pf-band cursor-pointer border-0`}
          >
            메일 주소 복사
          </button>
        )}
        {profile.linkedin && (
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={`${PILL} border border-white/50 text-white hover:border-white hover:bg-white/10`}
          >
            LinkedIn
          </a>
        )}
        {profile.github && (
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`${PILL} border border-white/50 text-white hover:border-white hover:bg-white/10`}
          >
            GitHub
          </a>
        )}
      </div>
    </Reveal>
  )
}
