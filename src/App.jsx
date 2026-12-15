import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import PortfolioHome from './pages/PortfolioHome'
import Projects from './pages/Projects'
import CaseStudy from './pages/CaseStudy'
import NotFound from './pages/NotFound'
import Apps from './pages/Apps'
import PortfolioHeader from './components/portfolio/PortfolioHeader'
import PortfolioFooter from './components/portfolio/PortfolioFooter'
import GridBackdrop from './components/portfolio/GridBackdrop'
import ReadingLog from './pages/ReadingLog'
import MovieLog from './pages/MovieLog'
import Pomodoro from './pages/Pomodoro'
import RetroBoard from './pages/RetroBoard'
import HabitTracker from './pages/HabitTracker'
import Budget from './pages/Budget'
import AiDiary from './pages/AiDiary'
import MoodTracker from './pages/MoodTracker'
import Dashboard from './pages/Dashboard'
import PicBti from './pages/PicBti'
import DevLog from './pages/DevLog'
import { PomodoroProvider, usePomodoroContext } from './context/PomodoroContext'

function formatTime(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0')
  const s = String(seconds % 60).padStart(2, '0')
  return `${m}:${s}`
}

// 전역 플로팅 포모도로 버튼
function PomodoroFloat() {
  const { mode, timeLeft, isRunning, isActive, handleStartPause, handleReset, modes } = usePomodoroContext()
  const navigate = useNavigate()
  const location = useLocation()
  const currentMode = modes[mode]

  // 포모도로 페이지에서는 숨김 (페이지 자체에 컨트롤이 있으므로)
  if (!isActive || location.pathname === '/pomodoro') return null

  return (
    // data-pomodoro-float: 구석 치즈냥(CornerCat)이 이 위로 올라가 쌓일 때 위치를 재는 표시 (모양·위치 영향 없음)
    <div data-pomodoro-float className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {/* 종료 버튼 */}
      <button
        onClick={handleReset}
        title="타이머 종료"
        className="w-10 h-10 rounded-full bg-white border border-gray-200 shadow-lg flex items-center justify-center text-gray-400 hover:text-red-400 hover:border-red-200 transition-all duration-200 active:scale-95"
      >
        ✕
      </button>
      {/* 재생/일시정지 토글 버튼 */}
      <button
        onClick={handleStartPause}
        title={isRunning ? '일시정지' : '재생'}
        className="w-14 h-14 rounded-full shadow-xl flex items-center justify-center text-white text-xl transition-all duration-200 hover:opacity-90 active:scale-95"
        style={{ backgroundColor: currentMode.color }}
      >
        {isRunning ? '⏸' : '▶'}
      </button>
      {/* 남은 시간 — 클릭 시 포모도로 페이지로 이동 */}
      <button
        onClick={() => navigate('/pomodoro')}
        className="text-xs font-bold px-2.5 py-1 rounded-full text-white shadow hover:opacity-80 transition-opacity"
        style={{ backgroundColor: currentMode.color }}
        title="포모도로 페이지로 이동"
      >
        {currentMode.label} {formatTime(timeLeft)}
      </button>
    </div>
  )
}

function AnimatedRoutes() {
  const location = useLocation()
  const mainRef = useRef(null)
  const listScrollY = useRef({}) // 홈(/)과 앱 목록(/apps)에서 보던 스크롤 위치 저장
  const prevPath = useRef(location.pathname)

  useEffect(() => {
    // 스크롤 처리: 목록 페이지를 떠날 때 위치를 저장하고, 돌아오면 보던 위치로
    const LIST_PATHS = ['/', '/apps']
    if (LIST_PATHS.includes(prevPath.current) && prevPath.current !== location.pathname) {
      listScrollY.current[prevPath.current] = window.scrollY
    }
    // 헤더 "맨 위로" 링크(state.toTop)로 왔으면 저장 위치 대신 맨 위
    const restore = LIST_PATHS.includes(location.pathname) && !location.state?.toTop
    window.scrollTo(0, restore ? listScrollY.current[location.pathname] ?? 0 : 0)
    prevPath.current = location.pathname

    // 동작 줄이기 설정이면 페이지 전환 효과 없이 바로 보여 줌
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (mainRef.current && !reduce) {
      mainRef.current.style.opacity = '0'
      mainRef.current.style.transform = 'translateY(8px)'
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (mainRef.current) {
            mainRef.current.style.transition = 'opacity 250ms ease, transform 250ms ease'
            mainRef.current.style.opacity = '1'
            mainRef.current.style.transform = 'translateY(0)'
          }
        })
      })
    }
  }, [location.pathname])

  return (
    <main ref={mainRef} className="min-h-screen">
      <Routes location={location}>
        <Route path="/" element={<PortfolioHome />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<CaseStudy />} />
        <Route path="/apps" element={<Apps />} />
        <Route path="/reading-log" element={<ReadingLog />} />
        <Route path="/movie-log" element={<MovieLog />} />
        <Route path="/pomodoro" element={<Pomodoro />} />
        <Route path="/retro-board" element={<RetroBoard />} />
        <Route path="/habit-tracker" element={<HabitTracker />} />
        <Route path="/budget" element={<Budget />} />
        <Route path="/ai-diary" element={<AiDiary />} />
        <Route path="/mood-tracker" element={<MoodTracker />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/pic-bti" element={<PicBti />} />
        <Route path="/devlog" element={<DevLog />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
  )
}

// 미니앱 페이지는 기존 헤더·푸터, 그 밖(포트폴리오·상세·404)은 새 헤더·푸터
const MINIAPP_PATHS = [
  '/reading-log', '/movie-log', '/pomodoro', '/retro-board', '/habit-tracker', '/budget',
  '/ai-diary', '/mood-tracker', '/dashboard', '/pic-bti', '/devlog',
]

function AppShell() {
  const { pathname } = useLocation()
  const isPortfolio = !MINIAPP_PATHS.includes(pathname.replace(/\/+$/, '') || '/')
  return (
    // 포트폴리오: 배경은 움직이는 모눈 레이어(GridBackdrop)가 깔리므로 여기엔 배경색을 두지 않음
    <div className="flex flex-col min-h-screen">
      {isPortfolio && <GridBackdrop />}
      {isPortfolio ? <PortfolioHeader /> : <Header />}
      <AnimatedRoutes />
      {isPortfolio ? <PortfolioFooter /> : <Footer />}
      <PomodoroFloat />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <PomodoroProvider>
        <AppShell />
      </PomodoroProvider>
    </BrowserRouter>
  )
}
