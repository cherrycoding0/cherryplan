import { prefersReducedMotion } from './motion'

// Ask Julie 근거 링크("근거: 04 Career")로 섹션 이동:
// 1) 부드럽게 스크롤(동작 줄이기면 바로) 2) 섹션 제목에 포커스(tabindex=-1, 테두리 안 보임)
// 3) 도착하면 섹션 테두리가 연분홍으로 1초 반짝 (index.css .pf-flash, 동작 줄이기면 opacity 만)
const FLASH_MS = 1000
// scrollend 를 모르는 브라우저용: 스크롤이 이만큼 멈추면 도착으로 봄. 스크롤이 아예 없으면 START_MS 뒤
const SETTLE_MS = 150
const START_MS = 300
const MAX_MS = 2500

// 섹션 제목: SectionHead 의 h2, 제목 없는 섹션(About)은 라벨, Contact 띠는 h2(메일)
function headingOf(el) {
  const h = el.querySelector('h2') || el.querySelector('[data-section-label]') || el
  if (!h.hasAttribute('tabindex')) h.setAttribute('tabindex', '-1')
  h.classList.add('pf-focus-target')
  return h
}

const flashTimers = new WeakMap()

function flash(section) {
  section.classList.remove('pf-flash')
  // 연타해도 처음부터 다시 재생되게 한 번 그려 준 뒤 다시 붙임
  void section.offsetWidth
  section.classList.add('pf-flash')
  clearTimeout(flashTimers.get(section))
  flashTimers.set(section, setTimeout(() => section.classList.remove('pf-flash'), FLASH_MS))
}

// 제목이 스크롤 목표 자리(scroll-margin-top)에 왔는지. 페이지 끝이라 더 못 가는 경우도 도착으로 봄
function atTarget(el) {
  const mt = parseFloat(getComputedStyle(el).scrollMarginTop) || 0
  const top = el.getBoundingClientRect().top
  const maxY = document.documentElement.scrollHeight - window.innerHeight
  return Math.abs(top - mt) < 4 || (top > mt && window.scrollY >= maxY - 2) || (top < mt && window.scrollY <= 0)
}

export function jumpToSection(id) {
  const el = document.getElementById(id)
  if (!el) return
  const section = el.closest('section') || el
  const reduce = prefersReducedMotion()

  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
  headingOf(el).focus({ preventScroll: true })

  if (reduce) {
    flash(section)
    return
  }
  // 스크롤이 끝난 뒤 반짝
  let done = false
  let settle = setTimeout(arrive, START_MS)
  const cap = setTimeout(() => arrive('cap'), MAX_MS)
  function onScroll() {
    clearTimeout(settle)
    settle = setTimeout(arrive, SETTLE_MS)
  }
  function arrive(e) {
    if (done) return
    // 아직 가는 중이면(스크롤 시작이 늦은 경우 등) 더 기다림. 최대 MAX_MS
    const capped = e === 'cap'
    if (!capped && !atTarget(el)) {
      clearTimeout(settle)
      settle = setTimeout(arrive, SETTLE_MS)
      return
    }
    done = true
    clearTimeout(settle)
    clearTimeout(cap)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('scrollend', arrive)
    flash(section)
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('scrollend', arrive)
}
