# 🍒 CherryPlan

> 기획부터 배포까지, AI와 함께 만든 미니앱 포트폴리오

## 소개

Claude(AI 코딩 어시스턴트)를 활용해 빠르게 프로토타이핑한 미니앱들을 한 곳에 모은 포트폴리오 허브입니다. React + Vite + Tailwind CSS로 제작했고 Netlify에 배포합니다. 외부 API 키가 필요한 기능은 클라이언트에 키를 노출하지 않도록 Netlify Functions로 프록시 처리했습니다.

## 실행 방법

```bash
# 의존성 설치
npm install

# 개발 서버 시작 (http://localhost:5173)
npm run dev

# 프로덕션 빌드
npm run build

# 빌드 결과 미리보기
npm run preview
```

### 환경 변수 설정

`.env.example`을 복사해 `.env`를 만들고 값을 채웁니다.

```bash
cp .env.example .env
```

API 키와 비밀번호는 **서버(Netlify Functions)에서만** 사용하므로 `VITE_` 접두사 없이 등록합니다. (`VITE_` 접두사 변수는 클라이언트 번들에 그대로 포함되므로 민감 정보는 넣지 않습니다.)

| 변수 | 용도 | 노출 |
|------|------|------|
| `GEMINI_API_KEY` | AI 일기 / 무드 트래커 (Google Gemini `gemini-3.6-flash`) | 서버 전용 |
| `TMDB_API_KEY` | 영화·드라마 검색 | 서버 전용 |
| `KAKAO_REST_API_KEY` | 도서 검색 (카카오 책 검색) | 서버 전용 |
| `NOTION_TOKEN` | 노션 동기화 | 서버 전용 |
| `SYNC_PASSWORD` | 노션 동기화·AI 기능 비밀번호. 서버가 `x-sync-password` 헤더와 비교해 다르면 401 | 서버 전용 |
| `NOTION_PUBLIC_DB_IDS` | 비밀번호 없이 조회를 허용할 노션 DB ID (쉼표 구분, 목록 밖은 403) | 서버 전용 |
| `NOTION_PUBLIC_DIARY_DB_ID` | AI 일기 DB ID. 비밀번호 없이 조회 가능하되 공개=true 일기만 | 서버 전용 |
| `VITE_NOTION_PARENT_PAGE_ID` | 노션 DB 자동 생성 시 부모 페이지 (선택) | 클라이언트 |
| `VITE_NOTION_MOVIE_DB_ID` / `VITE_NOTION_MOOD_DB_ID` | 영화·무드 DB를 직접 지정 (선택, 없으면 자동 생성) | 클라이언트 |

비밀번호는 화면에서 입력받아 요청 헤더로 보내고, 맞는지는 서버 응답(401)으로 판정합니다.

로컬 개발은 Netlify Functions를 함께 띄우려면 `netlify dev`를, 프론트만 볼 때는 `npm run dev`를 사용하세요. (`npm run dev`의 Vite 프록시는 로컬 전용이라 비밀번호를 검사하지 않습니다.)

## 포트폴리오에 사이드 프로젝트 추가

1. `src/data/portfolio.js`의 `sideProjects`에 항목 하나를 추가합니다 (`id`, `name`, `description`, `design`, `stack`, `demo`, `repo`, `featured`).
2. 화면 캡처를 `public/portfolio/<id>.png`로 넣습니다 (16:9 권장, 없으면 회색 칸에 이름이 표시됨).
3. `featured: true`면 홈에도, `false`면 `/projects`에만 표시됩니다. `demo`, `repo`는 값이 있을 때만 링크가 생깁니다.

## 앱 목록

`src/data/apps.js` 기준. 외부 링크 앱은 별도 배포된 프로젝트입니다.

| # | 앱 | 설명 | 태그 | 난이도 |
|---|-----|------|------|--------|
| 1 | 🎂 생일 축하 페이지 | 사진드컵·유형테스트·실시간 롤링페이퍼. 실사용자가 있는 팬 프로젝트 (외부 링크) | Next.js, Supabase, Realtime, AI | ⭐⭐⭐ |
| 2 | 👑 왕과 사는 남자 유형 테스트 | 10문항으로 알아보는 나의 캐릭터 유형. 역사 드라마 테마 성격 테스트 (외부 링크) | Next.js, 유형테스트, SEO | ⭐⭐ |
| 3 | 🎊 BOYNEXTDOOR 2025 RECAP | 한 해의 순간을 모은 팬 리캡 페이지. 공유용 카드 미리보기 지원 (외부 링크) | 팬페이지, Recap, OG | ⭐⭐ |
| 4 | 📸 픽BTI | 사진 한 장 올리면 AI가 오늘의 MBTI를 분석하고 30초 팟캐스트로 수다떨어요 | Kanana-o, 멀티모달 AI, TTS | ⭐⭐⭐ |
| 5 | 📚 독서 기록 | 읽은 책을 기록하고 별점과 감상을 남겨요 | localStorage, CRUD | ⭐ |
| 6 | 🎬 영화/드라마 기록 | 보고싶은 작품을 기록하고 별점과 감상을 남겨요 | 엔터테인먼트, TMDB, 기록 | ⭐⭐ |
| 7 | ⏱️ 포모도로 타이머 | 25분 집중, 5분 휴식. 생산성을 높여요 | 타이머, 기록 | ⭐ |
| 8 | 📋 태스크 보드 | 할 일을 카드로 관리하고 드래그로 이동해요 | 칸반, 드래그앤드롭 | ⭐⭐ |
| 9 | ✅ 습관 트래커 | 매일 체크하고 연속 달성 스트릭을 쌓아요 | 히트맵, 스트릭 | ⭐⭐ |
| 10 | 💰 간단한 가계부 | 수입과 지출을 기록하고 차트로 확인해요 | Chart.js, 통계 | ⭐⭐ |
| 11 | 🤖 AI 일기 도우미 | 일기를 쓰면 AI가 감정을 분석하고 위로해줘요 | AI | ⭐⭐⭐ |
| 12 | 😌 무드 트래커 | 오늘 기분을 기록하고 AI의 한 마디를 받아요 | 감정, AI, 기록 | ⭐⭐ |
| 13 | 📊 통합 대시보드 | 모든 앱의 데이터를 한눈에 요약해서 봐요 | 요약, 통계 | ⭐ |

## 기술 스택

- **프레임워크**: React 18 + Vite 5
- **라우팅**: React Router v6
- **스타일링**: Tailwind CSS v3
- **차트**: Chart.js (react-chartjs-2)
- **폰트**: Pretendard (CDN)
- **데이터 저장**: localStorage
- **서버리스**: Netlify Functions (API 키 프록시)
- **AI**: Google Gemini API (`gemini-3.6-flash`, AI 일기·무드 트래커) / Kanana-o (픽BTI)
- **배포**: Netlify

## 프로젝트 구조

```
├── index.html
├── netlify.toml           # 배포·리다이렉트 설정
├── netlify/functions/     # book-search / tmdb / anthropic / notion-proxy (API 키 서버 처리)
└── src/
    ├── components/        # Header, Footer, AppCard, DevDiarySection ...
    ├── context/           # 전역 포모도로 상태
    ├── pages/             # 각 앱 페이지
    ├── utils/             # 노션 동기화
    ├── data/apps.js       # 앱 메타데이터 (여기에 추가하면 홈에 자동 반영)
    └── App.jsx            # 라우터 설정
```

---

Made with ♥ by [cherrycoding0](https://github.com/cherrycoding0/cherryplan)
