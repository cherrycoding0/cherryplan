// 포트폴리오 홈(/)과 전체 프로젝트(/projects)는 이 파일만 읽습니다.
// 문구를 바꿀 때는 여기만 고치면 됩니다.

export const profile = {
  name: 'Julie Park',
  nameKo: '박주리', // 헤더에서 이름 옆에 작은 글씨로 표시
  label: 'AI-native Full-stack Developer, 7년 차 개발자',
  headline: '아이디어 하나로\n서비스 하나를,\n혼자서도 끝까지 만듭니다.', // \n 위치에서 줄바꿈 (세 줄 고정)
  intro: [
    '기획, UI/UX, 개발, 배포, 알리기까지. AI와 역할을 나눠 빠르게 만들고, 결정과 책임은 제가 집니다.',
  ],
  github: 'https://github.com/cherrycoding0',
  blog: 'https://cherrycoding0.tistory.com',
  email: 'wnfl2828@gmail.com', // Contact 버튼·푸터 [복사]로 클립보드에 복사. 비어 있으면 숨김
  resume: '/resume.pdf', // public/resume.pdf 가 없으면 버튼이 숨겨짐
  updated: '2026.12', // 푸터 "마지막 업데이트"
  guestbook: 'https://cherryplan-pixel-guestbook.vercel.app/', // About 캐릭터, Contact 띠 아래 링크
}

// Ask Julie 가 읽는 방명록 마을 소개
export const guestbookNote =
  '포트폴리오 캐릭터 치즈냥이 사는 픽셀 마을 방명록을 운영하고 있습니다. 방문자가 캐릭터를 골라 글을 남기면 승인 후 공개됩니다.'


// 홈 섹션 순서와 제목 위 작은 라벨. id 는 헤더 메뉴·주소(#id) 에 쓰임
export const sections = {
  about: { id: 'about', label: '01 / About' },
  career: { id: 'career', label: '02 / Career' },
  how: { id: 'how', label: '03 / How I work' },
  projects: { id: 'projects', label: '04 / Projects' },
  skills: { id: 'skills', label: '05 / Skills' },
  writing: { id: 'writing', label: '06 / Writing' },
  contact: { id: 'contact', label: '07 / Contact' },
}

// 메인 라벨 아래: 이름(굵게) 다음 줄에 역할(영어, 진하게), 그 아래 이 문구(회색)
export const aboutRole = 'AI-native Full-stack Developer'
export const aboutLine = '박주리 · 7년 차 개발자'

// 메인 오른쪽 AI 창: 실제 작업 기록을 재구성한 대화 (who: '나' | 'AI')
export const heroScript = [
  { who: '나', text: '포폴 카드에 이미지 6개를 연결해 줘' },
  { who: 'AI', text: '먼저 조사했어요. 바뀔 파일 2개, 미니앱은 건드리지 않습니다. 진행할까요?' },
  { who: '나', text: '승인. 증빙 이미지는 커밋하지 마' },
  { who: 'AI', text: '반영 완료. 커밋 3070959, 미리보기 배포 ✓' },
]

// AI 창 질문 영역의 추천 질문 (ASK_ENABLED 가 true 일 때만 보임)
export const askSuggestions = ['가장 큰 프로젝트는?', 'AI를 어떻게 써요?', '백엔드 경험은?']

// 메인 Built with 줄 (도구 이름만, 로고 없음)
export const builtWith = {
  ai: ['Claude Code', 'Claude', 'Claude API', 'Gemini API'],
  ship: ['GitHub Actions', 'Supabase', 'Netlify', 'Vercel'],
}

// Ask Julie 근거용 문장 (화면 표시 없음)
export const aiTools = 'ChatGPT 등 여러 AI 도구를 비교해 써 보고, 기획과 개발은 Claude를 주력으로 씁니다.'

// 숫자 데이터 (홈 화면에서는 빠짐. Ask Julie 근거로 남겨 둠)
export const stats = [
  { value: '17만 명', desc: '유형 테스트 누적 사용자' },
  { value: '9개', desc: '미니앱 7일 제작' },
  { value: '3개월', desc: '백엔드 전환 후 신규 기능 3건' },
  { value: '7년 차', desc: '프론트엔드에서 풀스택으로' },
]

// 숫자 줄 아래 "AI와 일하는 방식" 4단계
export const aiWorkLabel = '작업 흐름'
export const aiWorkTitle = 'AI와 일하는 방식'
export const aiWorkSteps = [
  { title: '기획', desc: 'AI와 기획 방향과 화면 시안을 여러 개 내고, 고르는 건 제가 합니다' },
  { title: '조사', desc: '코드를 바꾸기 전에 먼저 조사하고 멈춥니다. 승인 후에만 수정합니다' },
  { title: '구현', desc: '기획 대화와 코딩 작업을 나눠, 바뀌면 안 되는 범위를 먼저 정합니다' },
  { title: '점검', desc: '비밀값, 공개 범위, 빌드를 직접 확인하고 배포합니다' },
]
// 4단계 아래 "이 사이트를 만든 과정 보기 →" 링크 주소. 비어 있으면 숨김 (5단계에서 '/how')
export const howPageLink = ''

export const careerIntro = {
  label: '경력',
  title: '퍼블리셔에서 풀스택까지',
  text: '2020년 2월 퍼블리셔로 입사해 2024년부터 React 프론트엔드를, 2026년 9월부터 백엔드와 DB까지 맡고 있습니다.',
  mobileText: '자동차 부품 이커머스에서 B2C 쇼핑몰, B2B, ERP를 맡고 있습니다.', // 768px 미만에서 text·note 대신 이 한 줄
  note: '회사 지원 Claude Max로 업무 전반에 AI를 활용하고, 작업 방식·맥락·인수인계 문서를 만들어 팀원 4명과 공유했습니다.', // 소개 아래 한 줄. 비면 숨김
  start: '2019년 10월 웹 퍼블리셔로 개발 경력 시작', // 화면에는 안 나오고 Ask Julie 만 읽음 (careerIntro 를 통째로 전달)
}

// 경력 섹션 맨 위 세로 타임라인 (오래된 것부터, 최근일수록 점 색이 진함)
export const careerTimeline = [
  { date: '2019.10', title: '웹 퍼블리셔로 시작', desc: 'CJ오쇼핑 V커머스운영팀(계약직)에서 자사몰 2곳의 PC·모바일 화면을 혼자 퍼블리싱했고, 계약을 1개월 연장했습니다.' },
  { date: '2020.02', title: '퍼블리셔로 입사', desc: '자동차 부품 이커머스에서 JSP 기반 쇼핑몰 퍼블리싱, Adobe XD 시안 제작, jQuery로 UI 개선을 맡았습니다.' },
  { date: '2024', title: 'React 프론트엔드 전환', desc: 'React 화면 개발을 시작하고, 2025년 쇼핑몰 React 리뉴얼에서 게시판과 마이페이지를 직접 개발했습니다.' },
  { date: '2026', title: '운영 요청 처리 표준화', desc: '반복 요청을 SQL 모음으로 표준화해 건당 처리 시간을 30분~1시간에서 약 15분으로 줄였습니다.' },
  { date: '2026.09', title: '풀스택 전환', desc: 'Java, Spring Boot, SQL Server 저장 프로시저까지 맡아 3개월간 신규 기능 3건을 개발했습니다.' },
  { date: '2026.10', title: '비회원 구매 오픈', desc: '프론트엔드, 백엔드, DB까지 혼자 개발. 화면 17종, API 20개. 오픈 후 2개월간 장애 0건.' },
]
// 경력 카드 묶음 제목. 화면에서 뒤에 " N건" 을 붙임 (PC 소제목, 768px 미만 접기 제목 공통)
export const careerCardsTitle = '자동차 부품 이커머스 · 주요 프로젝트'

export const careers = [
  {
    tag: '신규 기능, 2026',
    title: '비회원 구매와 주문조회',
    problem: '회원가입을 해야만 구매할 수 있어 구매 문턱이 높았습니다.',
    action: '기획팀 기획서를 바탕으로 프론트엔드, 백엔드, DB까지 혼자 개발했습니다. 회원 전용이던 장바구니, 주문, 결제 흐름에 비회원 경로를 추가하고, 미결 안건 12건을 의사결정표로 정리해 확정했습니다. 화면 17종과 API 20개를 설계, 구현했습니다.',
    result: '4주 만에 운영 배포. 2026.10 오픈 후 2개월간 장애 0건. 단위 테스트 134개, 기존 회원 흐름은 변경 없이 유지했습니다.',
  },
  {
    tag: '신규 기능, 2026',
    title: '차량번호 없이 차량등록',
    problem: '차량번호 조회가 안 되는 고객은 맞는 부품을 찾지 못했습니다.',
    action: '브랜드부터 등급까지 4단계 선택 기능을 화면, API, DB까지 단독으로 개발했습니다.',
    result: '착수 1개월 만에 운영 배포. 기획 테스트 메모 12건을 모두 반영했습니다.',
  },
  {
    tag: '동시성, 2026',
    title: '선착순 쿠폰 발급',
    problem: '몇 초에 몰리는 요청에서 수량 초과와 중복 발급 위험이 있었습니다.',
    action: '잠금 안에서 최종 판정하고 잠금 전 조회로 사전 차단하는 구조를 설계했습니다.',
    result: '운영 회차마다 약 3초 안에 마감, 중복 0건. 천만 행대 테이블의 전체 스캔을 운영 반영 전에 찾아 고쳤습니다.',
  },
  {
    tag: '장애 대응, 2026',
    title: '로그인 토큰 갱신 오류',
    problem: '오랜만에 접속하면 내 차량이 선택되지 않았습니다.',
    action: '프론트 문제로 보이던 현상을 서버 인증 처리까지 추적해 선제 갱신을 추가했습니다.',
    result: '분석부터 운영 반영까지 1일. 재현 방법을 만들어 확인 시간을 5분 이내로 줄였습니다.',
  },
  {
    tag: '협업, 2024 ~ 2025',
    title: '쇼핑몰 전면 리뉴얼',
    problem: '기존 JSP 기반 쇼핑몰을 React로 전환해야 했습니다.',
    action: '사내 유일한 프론트엔드 담당으로 외주 개발사와 주 1~2회 조율하고, 게시판과 마이페이지는 직접 개발했습니다.',
    result: '오픈 후 외주 산출물을 인수해 사내에서 운영하고 있습니다.',
  },
  {
    tag: '운영 표준화, 2026',
    title: '운영 요청 처리 절차',
    problem: '데이터 수정 요청 처리가 담당자 경험에 의존했습니다.',
    action: '유형별 처리 절차 12종과 검증된 SQL, 복구 쿼리를 만들었습니다.',
    result: '반복 요청을 SQL 모음으로 표준화해 건당 처리 시간을 30분~1시간에서 약 15분으로, 하루 처리량을 5~6건에서 15건 이상으로 늘렸습니다. 1만여 개 업체의 잔액을 전수 점검해 불일치 6곳을 찾았습니다.',
  },
]

export const workLabel = '일하는 방식'
export const workTitle = 'AI에 맡기는 것과 직접 하는 것을 나눕니다'

export const rules = [
  { title: '조회 먼저, 수정은 승인 후.', desc: '원인을 확인하기 전에는 코드를 고치지 않습니다.' },
  { title: '운영 실행은 사람이.', desc: 'SQL 초안은 AI가 쓰고 테스트 DB에서 먼저 실행한 뒤, 운영 실행은 직접 판단합니다.' },
  { title: '복구 쿼리를 먼저 씁니다.', desc: '쓰기 작업 전에 되돌릴 방법을 준비합니다.' },
  { title: '바뀌는 것과 바뀌지 않는 것을 적습니다.', desc: '변경 범위를 명시하고 회귀 항목을 테스트에 넣습니다.' },
  { title: '인수인계 파일로 잇습니다.', desc: '세션이 바뀌어도 작업이 이어지게 다음 작업과 결과를 기록합니다.' },
]

export const rulesNote =
  '규칙은 실패에서 나왔습니다. AI가 세운 설계가 기존 흐름과 맞지 않았던 뒤로 기존 프로시저를 먼저 읽고 설계하고, 첫 실행에서 실패한 SQL 뒤로 테스트 DB 선실행을 규칙으로 두었습니다.'

export const sideLabel = '사이드 프로젝트'
export const sideTitle = '직접 기획하고 배포한 것들'

// 새 프로젝트 추가: 항목 하나 + 캡처를 public/portfolio/ 에 넣고 image 에 경로 지정
// image 가 없으면 캡처 자리에 프로젝트 이름만 표시
// featured: true 면 홈에도 표시, false 면 /projects 에만 표시
// demo(사이트), repo(GitHub), blog(제작기) 는 값이 있을 때만 링크로 표시
// badge 는 이름 옆 작은 배지(예: '운영 중'). 비어 있으면 숨김
// me(내가 결정한 일), ai(AI가 한 일)는 설명 아래 두 줄(결정 줄 먼저). 빈 값이면 그 줄 숨김
export const sideProjects = [
  {
    id: 'quiz',
    name: '캐릭터 유형 테스트',
    description: '영화 캐릭터 매칭 유형 테스트를 5일 만에 만들어 누적 사용자 17만 명 이상을 기록했습니다(Google Analytics, 2026.01~12).',
    design: '화면 흐름과 점수 구조를 먼저 정하고, 공유하고 싶은 결과 문구를 중심으로 설계했습니다. 제작 과정을 올린 X 게시물은 조회 108만 회를 기록했습니다.',
    stack: 'React, TypeScript, Vite, Vercel',
    demo: 'https://the-kings-warden2.vercel.app/',
    repo: '',
    blog: 'https://cherrycoding0.tistory.com/9',
    image: '/portfolio/quiz.png',
    ai: '화면 코드, 결과 계산 로직',
    me: '문항과 결과 유형 설계, 공유 흐름, X 홍보',
    featured: true,
  },
  {
    id: 'ticket',
    name: '티켓 오픈 캘린더',
    description: '예매처 3곳에서 공연 72개, 일정 257건을 매일 자동 수집하는 캘린더를 만들었습니다(2026.12 기준).',
    badge: '운영 중',
    design: '서비스 키는 배포 비밀값에만 두고, 화면은 공개 키와 행 수준 보안으로 읽기만 하도록 했습니다.',
    stack: 'Node.js, GitHub Actions, Supabase',
    demo: 'https://ticket-please.pages.dev/',
    repo: 'https://github.com/cherrycoding0/ticket-open-calendar',
    image: '/portfolio/ticket.png',
    ai: '예매처별 수집기 코드',
    me: '수집 대상, 일정 표시 규칙, 자동 수집 주기',
    featured: true,
  },
  {
    id: 'shorts',
    name: '영상 분석 파이프라인',
    description: '채널을 스캔해 이슈 점수를 매기고, 자막과 댓글로 쇼츠 구간을 AI로 분석하도록 만들었습니다. 자동 생성한 쇼츠 최고 조회수 5만 회를 기록했습니다.',
    design: '예약 실행, 알림, 결과 사이트 자동 배포까지 한 흐름으로 묶었습니다.',
    stack: 'Python, LLM API, GitHub Actions',
    demo: '',
    repo: '',
    image: '/portfolio/shorts.png',
    ai: '파이프라인 코드, 영상 분석',
    me: '채널 선정 기준, 자동 실행 구조',
    featured: true,
  },
  {
    id: 'minihome',
    name: '레트로 미니홈피',
    description: '팬 커뮤니티용 레트로 미니홈피를 16일간 커밋 131개로 만들었습니다.',
    badge: '2026.12 공개 예정',
    design: '테이블 7개와 RPC 함수 14개를 설계했고, 앨범 첫 화면 이미지를 14.4MB에서 1.1MB로 줄였습니다.',
    stack: 'React, TypeScript, Supabase, Vercel',
    demo: 'https://woosan-minihome.vercel.app/',
    repo: '',
    image: '/portfolio/minihome.png',
    ai: '픽셀 미니룸, 화면 코드',
    me: '레트로 감성 재현 범위, 꾸미기 기능',
    featured: true,
  },
  {
    id: 'bday',
    name: '생일 축하 페이지',
    description: '팬 커뮤니티용 생일 축하 페이지로, 실시간 롤링페이퍼와 AI 리캡 카드를 제공했습니다.',
    design: 'AI 요약 호출을 IP당 분당 5회로 제한하고 1시간 캐시를 두었습니다.',
    stack: 'Next.js, TypeScript, Supabase',
    demo: 'https://bday-recap.vercel.app',
    repo: 'https://github.com/cherrycoding0/bday-recap',
    image: '/portfolio/bday.png',
    ai: '화면 코드, AI 리캡 카드',
    me: '참여 흐름(월드컵, 테스트, 메시지), 도배 방지 규칙',
    featured: true,
  },
  {
    id: 'picbti',
    name: '픽BTI',
    description: '이미지 분석과 음성 합성을 하나의 흐름으로 연결했습니다.',
    design: '',
    stack: '',
    demo: 'https://pic-bti.netlify.app/',
    repo: '',
    image: '/portfolio/pick.png',
    ai: '사진 분석, 음성 기능 연결',
    me: '결과 문구 톤, 공유 흐름',
    featured: true,
  },
  {
    id: 'motion',
    name: '모션 스터디 갤러리',
    description:
      '코드로 만든 모션 작품을 감상하고, 작품마다 제작 프롬프트와 응용 템플릿을 복사해 나만의 버전으로 다시 만들 수 있는 갤러리입니다.',
    design: '빌드 없는 정적 사이트로 만들고, 작품은 원본 HTML을 고치지 않고 iframe으로 띄우며, 프롬프트는 작품마다 파일로 관리해 공개용 사본만 내보내게 했습니다.',
    stack: 'HTML, CSS, Vanilla JS',
    demo: 'https://cherryplan-motion.vercel.app/',
    repo: '',
    image: '/portfolio/motion.png',
    ai: '',
    me: '',
    featured: true,
  },
]

// 홈의 "더 보기" 줄 (/projects 로 가는 링크). 뒤에 featured: false 항목 이름이 자동으로 붙음
// featured: false 항목이 하나도 없으면 홈에서 숨김
// 사이드 프로젝트 상세 페이지 (/projects/:id). 키는 sideProjects 의 id 와 같게. 빈 값('' 또는 [])은 화면에서 숨김
export const caseStudies = {
  minihome: {
    title: '레트로 미니홈피',
    summary:
      '2000년대 미니홈피 감성을 되살린 팬 커뮤니티용 크리스마스 사이트를, 기획부터 UI/UX, 개발, 운영까지 혼자 만들었습니다.',
    image: '/portfolio/minihome.png',
    overview: [
      { label: '기간', value: '2026.11.29 ~ 2026.12.14 (16일, 커밋 131개)' },
      { label: '역할', value: '기획, UI/UX, 이미지 소품 제작, 개발, 배포 전부 혼자' },
      {
        label: '기술',
        value: 'React 19, TypeScript, Vite, Tailwind CSS v4, Supabase(PostgreSQL, RPC 함수), Vercel(Routing Middleware, Functions)',
      },
      { label: '상태', value: '2026.12.24 공개 예정' },
    ],
    demo: 'https://woosan-minihome.vercel.app/',
    why:
      '좋아하는 두 멤버의 팬들이 크리스마스에 함께 머물 수 있는 공간을 만들고 싶었습니다. 단순한 축하 페이지가 아니라, 팬들이 익숙하게 느끼는 레트로 미니홈피 형식을 빌려 들어와서 둘러보고 흔적을 남기는 사이트로 기획했습니다.',
    decisions: [
      {
        title: '홈은 두 개, 서로 이웃으로 연결',
        body: '멤버별 홈을 완전히 분리하고(미니룸, 방명록, 일촌평이 따로) 이웃 이동으로 오가게 했습니다.',
      },
      {
        title: '팬이 쓰는 곳은 방명록 하나',
        body: '관리 부담을 줄이려고 사진 댓글 등은 빼고, 참여를 방명록에 모았습니다.',
      },
      {
        title: '방명록이 트리를 꾸미게',
        body: '방명록 하나가 미니룸 트리의 오너먼트 하나가 되도록 해, 글을 남길수록 방이 꾸며지게 했습니다.',
      },
      {
        title: '오래 둘 수 있는 디자인',
        body: '프레임은 원래 미니홈피 형식을 지키고, 크리스마스 요소는 미니룸 소품에만 넣어 시즌이 지나도 유지할 수 있게 했습니다.',
      },
      {
        title: '공개 전 기대감',
        body: '데스크톱 화면에 공개 카운트다운과 월드컵, 취향표, 게임 아이콘을 두어 공개 전에도 즐길 거리를 만들었습니다.',
      },
      {
        title: '방명록 도배는 서버에서 막기',
        body: '한 사람 30초에 1개, 1시간에 10개, 같은 글 10분 내 재작성 금지, 사이트 전체 1분 60개로 제한하고, 삭제 비밀번호는 bcrypt로 저장했습니다.',
      },
    ],
    aiSplit: {
      ai: '화면 코드, 기능 구현, 버그 수정',
      me: '기획, 화면 구성 결정, 미니룸 소품 이미지, 10문 10답과 사진 선정, BGM 목록, 공개 범위 판단',
      how: '기능마다 AI가 먼저 조사하고 멈추면, 제가 범위를 승인한 뒤 수정하게 했습니다. 바뀌면 안 되는 부분을 먼저 정해 두고 작업했습니다.',
    },
    features: [
      '로딩 화면과 데스크톱(홈 아이콘, 공개 카운트다운)',
      '미니룸(픽셀 소품, 트리 오너먼트, 걸어 다니는 캐릭터와 말풍선)',
      '탭: Home, Profile, Diary, Album, Visitor',
      'BGM 플레이어(탭과 홈을 옮겨도 이어서 재생)',
      '방명록, 일촌평, 방문자 수(실제 집계)',
      '방명록 도배 방지',
      '한국어/영어 전환(브라우저 언어로 첫 선택)',
      '사진 월드컵과 실시간 랭킹, 결과 카드 이미지 저장',
      '3×3 취향표 만들기(내 기기 사진, 직접 쓴 글, 영상), 이미지 저장과 공유',
      '데스크톱 미니 게임',
      '사진 하트, 앨범 검색',
      '다이어리: 교환일기, N년 전 오늘, 달력',
      '눈 내리기 켜기·끄기',
      '공개 전 잠금 화면과 시간 잠금',
      '모바일 대응: 좁은 화면은 한 단, 터치 영역 40px 이상, 아이폰 입력칸 확대 방지',
    ],
    troubles: [
      {
        problem: '폰에서만 타자 효과, 눈 내리기, 월드컵 하트, 캐릭터 걷기가 사라졌습니다.',
        cause:
          'iOS "동작 줄이기"와 안드로이드 "애니메이션 제거" 설정이 켜져 있으면 브라우저가 동작 줄이기 신호를 보내는데, 코드가 이 신호를 받으면 효과를 통째로 껐습니다. 사용자가 직접 켠 눈도 CSS가 다시 멈추게 덮어쓰고 있었습니다.',
        solution:
          '끄는 대신 줄이는 쪽으로 바꿨습니다. 타자 효과는 속도만 2배로, 하트는 작은 하트 하나가 떠올랐다 사라지게 했고, 사용자가 켠 눈은 덮어쓰지 않게 했습니다. 아이폰·안드로이드 에뮬레이션에서 설정을 켠 경우와 끈 경우를 모두 확인했습니다.',
      },
      {
        problem: '사진 하트 수와 월드컵 집계가 사진과 어긋났습니다. 앨범 글 안의 사진 순서가 바뀌거나 같은 사진이 여러 폴더에 있으면, 같은 사진인데도 하트와 집계가 따로 쌓였습니다.',
        cause:
          '사진을 "글 번호 + 글 안 순서"로 구분하고 있어서, 데이터를 정리할 때마다 같은 사진의 식별 키가 바뀌었습니다. 하트, 월드컵 집계, 실시간 랭킹이 모두 이 키를 기준으로 저장되고 있었습니다.',
        solution:
          '사진 주소에서 뽑은, 순서가 바뀌어도 같은 값이 나오는 키로 바꿨습니다. 하트·월드컵 집계·랭킹이 모두 같은 키를 쓰게 하고, DB의 하트 테이블 제약을 새 키 형식만 받도록 다시 만들었습니다. 랭킹은 지금 앨범에 있는 사진만 보여 주게 했습니다.',
      },
    ],
    results: ['공개 후 업데이트 예정 (방문자 수, 방명록 수)'],
  },
  quiz: {
    title: '캐릭터 유형 테스트',
    summary: '작품 속 캐릭터 5유형 중 나와 맞는 유형을 찾아 주는 테스트로, 누적 사용자 17만 명 이상을 기록했습니다.',
    image: '/portfolio/quiz.png',
    overview: [
      { label: '기간', value: '기획 포함 5일, 개발 3일(2026.02.22 ~ 02.24, 커밋 31개)' },
      { label: '역할', value: '기획, 문항·결과 설계, 개발, 배포, 홍보 전부 혼자' },
      {
        label: '기술',
        value: 'React 18, TypeScript, Vite 5, Tailwind CSS v3, React Router, Firebase(Firestore), Google Analytics, Vercel',
      },
      { label: '상태', value: '운영 중 (사이트 접속 가능, 2026.12 확인)' },
    ],
    demo: 'https://the-kings-warden2.vercel.app/',
    why: '영화를 본 관객이 자기와 닮은 캐릭터를 찾아보고 결과를 공유하며 놀 수 있게 만들고 싶었습니다.',
    decisions: [
      {
        title: '동점이면 마지막 선택 우선',
        body: '선택지마다 유형 점수를 2~3점 더하고, 최고 점수가 같으면 마지막에 고른 유형을, 그래도 같으면 정해 둔 순서를 따르게 했습니다.',
      },
      {
        title: '참여 흐름을 단계별로 측정',
        body: '테스트 시작, 문항 응답, 테스트 완료, 결과 유형을 Google Analytics 이벤트로 남겼습니다.',
      },
      {
        title: '참여자 수는 한 세션에 한 번만',
        body: '결과 화면에서 Firestore 참여자 수를 1 올리되, 같은 브라우저 세션에서는 다시 올리지 않게 했습니다.',
      },
    ],
    aiSplit: {
      ai: '화면 코드, 결과 계산 로직',
      me: '문항과 결과 유형 설계, 결과 문구, 공유 흐름, X 홍보',
      how: '문항과 점수 구조를 먼저 정해 넘기고, AI가 만든 화면을 직접 테스트하며 고쳤습니다.',
    },
    features: [
      '인트로, 10문항(문항당 선택지 4개), 결과 분석 로딩, 결과 화면 순서',
      '진행률 표시(현재 문항 / 전체 문항)',
      '캐릭터 5유형 결과: 이미지, 한 줄 타이틀, 설명, 공유용 문구',
      '결과 문구 복사, 다시 테스트하기',
      '누적 참여자 수 표시',
      '모바일 우선 레이아웃(최대 폭 480px, 터치 영역 44px)',
    ],
    troubles: [],
    results: [
      '누적 사용자 17만 명 이상 (Google Analytics, 2026.01~12)',
      '제작 과정을 올린 X 게시물 조회 108만 회',
    ],
  },
  ticket: {
    title: '티켓 오픈 캘린더',
    summary:
      '예매처 3곳의 콘서트 티켓 오픈 공지를 자동으로 모아, 선예매·일반 예매·취소 마감 일정을 한 캘린더로 보여 주는 서비스입니다.',
    image: '/portfolio/ticket.png',
    overview: [
      { label: '기간', value: '2026.12.08 ~ 2026.12.14 (7일, 커밋 65개)' },
      { label: '역할', value: '기획, 개발, 배포, 운영 혼자' },
      {
        label: '기술',
        value:
          'HTML, CSS, Vanilla JavaScript(빌드 없음), Node.js 20(외부 의존성 없는 수집기), Supabase(PostgreSQL, RLS, Auth), GitHub Actions, Cloudflare Pages',
      },
      { label: '상태', value: '운영 중 (하루 4회 자동 수집)' },
    ],
    demo: 'https://ticket-please.pages.dev/',
    why: '예매처마다 오픈 일정과 취소표 일정을 따로 확인해야 하는 게 번거로워서, 한 화면에 모아 보려고 만들었습니다.',
    decisions: [
      {
        title: '서비스 키는 비밀값에만, 화면은 읽기만',
        body: 'service 키는 GitHub Actions 비밀값에만 두고, 화면에는 공개 키만 넣었습니다. 행 수준 보안(RLS)으로 화면용 테이블 6개만 누구나 읽게 하고, 쓰기는 관리자 계정만 가능하게 했습니다.',
      },
      {
        title: '예매처마다 수집기를 따로',
        body: '예매처마다 페이지 구조가 달라 수집기를 파일 단위로 나눴습니다. 한 곳이 실패해도 나머지는 계속 수집하고, 모든 수집기에 DB에 쓰지 않는 시험 실행과 저장한 표본 재사용 옵션을 두어 예매처에 요청을 다시 보내지 않고 파서를 고칠 수 있게 했습니다.',
      },
      {
        title: '같은 공연은 합치고, 애매하면 사람이 판단',
        body: '공연장 이름, 첫 공연일, 제목 유사도로 같은 공연을 판정해 확실하면 자동으로 합치고, 애매하면 관리자 화면의 합치기 후보로 올리게 했습니다.',
      },
      {
        title: '예매처 요청은 최소로',
        body: '새 공지만 상세를 읽고, 요청 사이에 2초 간격을 두었습니다.',
      },
      {
        title: '스키마는 마이그레이션 파일로',
        body: '다른 서비스와 같이 쓰는 DB라 기존 객체를 덮어쓰는 SQL을 쓰지 않았습니다. 새 컬럼이 아직 없어도 화면과 수집기가 멈추지 않게 폴백을 넣었습니다.',
      },
    ],
    aiSplit: {
      ai: '예매처별 수집기 코드',
      me: '수집 대상, 일정 표시 규칙, 자동 수집 주기',
      how: '작업 맥락 문서 하나에 구조와 결정 사항을 쌓아 두고, 새 작업은 그 문서를 읽고 이어가게 했습니다. 다음 단계는 제가 보낼 때까지 시작하지 않게 했습니다.',
    },
    features: [
      '예매처 3곳 공지 자동 수집(GitHub Actions 예약 실행)',
      '월간 캘린더, 날짜순 리스트, 임박한 일정, 모바일 점 캘린더',
      '공연 상세: 회차별 취소 마감, 취소표 지점과 그날까지의 수수료',
      '인기 공연 필터(찜 수·공지 조회수 1,000 이상)',
      '회차 딥링크, 구글 캘린더 링크 복사, .ics 내려받기',
      '관리자 화면: 일정 수정, 공연 숨기기, 상품 URL 직접 추가, 합치기 후보 처리',
      '하단 방문자 수(브라우저당 하루 1회, 관리자 제외)',
    ],
    troubles: [
      {
        problem: '로그인한 상태에서 화면이 "불러오는 중…"에서 멈췄습니다.',
        cause: '로그인 상태 변화 콜백 안에서 권한 확인 RPC를 기다리는 동안, 토큰 갱신 잠금과 맞물려 이후 쿼리가 끝없이 대기했습니다.',
        solution: '권한 확인을 콜백 밖(setTimeout 0)에서 실행하게 바꿔, 로그인 상태에서도 정상으로 불러오게 했습니다.',
      },
      {
        problem: '첫 수집에서 service 키로도 쓰기가 권한 오류(42501)로 거부됐습니다.',
        cause: 'SQL 에디터로 만든 테이블에 역할별 GRANT가 자동으로 붙지 않았습니다.',
        solution: 'GRANT를 마이그레이션 파일로 명시하고, 테이블을 추가할 때마다 GRANT를 함께 넣는 규칙을 정했습니다.',
      },
    ],
    results: ['공연 72개, 일정 257건 수집 (2026.12 기준)'],
  },
  bday: {
    title: '생일 축하 페이지',
    summary: '팬 커뮤니티용 온라인 생일 페이지로, 카운트다운과 실시간 롤링페이퍼, 유형 테스트, AI 리캡 카드를 제공했습니다.',
    image: '/portfolio/bday.png',
    overview: [
      { label: '기간', value: '2026.08.13 ~ 2026.08.21 (9일, 커밋 28개)' },
      { label: '역할', value: '기획, 개발, 배포 전부 (AI 페어 프로그래밍 활용)' },
      {
        label: '기술',
        value: 'Next.js 16(App Router), React 19, TypeScript, Tailwind CSS v4, Supabase(PostgreSQL, Auth, RLS, Realtime), Vercel, Canvas API, LLM API',
      },
      { label: '상태', value: '사이트 접속 가능 (2026.12 확인)' },
    ],
    demo: 'https://bday-recap.vercel.app',
    why: '팬 커뮤니티가 생일을 함께 축하하며 메시지를 남길 수 있는 온라인 생일 페이지로 기획했습니다.',
    decisions: [
      {
        title: '테스트에서 메시지로 이어지는 흐름',
        body: '유형 테스트나 사진 월드컵을 끝내야 메시지 폼이 열리고, 메시지를 남기면 닉네임과 순번이 새겨진 카드를 받게 해 참여를 롤링페이퍼로 이었습니다.',
      },
      {
        title: '하트는 +1만 가능하게',
        body: '익명 사용자가 메시지 내용은 못 바꾸고 하트만 1씩 올리도록 security definer RPC로 막았습니다.',
      },
      {
        title: '삭제 권한은 DB에서',
        body: '관리자 삭제를 화면에서 숨기는 대신 RLS 정책으로 걸어, 직접 REST 호출로도 지울 수 없게 했습니다.',
      },
      {
        title: 'AI 호출 비용 막기',
        body: 'AI 리캡은 1시간 캐시와 IP당 분당 5회 제한을 두고, 키가 없거나 실패하면 통계 기반 리캡과 유형별 문구로 대신해 카드 발급이 멈추지 않게 했습니다.',
      },
      {
        title: '콘텐츠는 설정 파일 하나로',
        body: '문항, 유형, 사진 같은 콘텐츠를 설정 파일로 분리해 다음 생일 때 코드 수정 없이 바꿀 수 있게 했습니다.',
      },
    ],
    aiSplit: {
      ai: '화면 코드, AI 리캡 카드',
      me: '참여 흐름(월드컵, 테스트, 메시지), 도배 방지 규칙',
      how: 'AI가 스스로 판단한 사항은 확신도와 되돌리는 방법을 구현 노트에 함께 기록하게 했습니다.',
    },
    features: [
      '생일 카운트다운, 당일 자정 축하 모드',
      '실시간 롤링페이퍼(하트, 하트순 정렬, 메시지 띠배너)',
      '유형 테스트(5문항, 6유형)와 결과 카드',
      '사진 월드컵(32강)과 명예의 전당',
      '메시지 목표 진행바(실시간)',
      '메시지 필터(비속어·링크·연락처·도배 차단)와 의심 메시지 AI 2차 심사',
      'AI 리캡 카드와 카드용 한 줄 코멘트',
      '관리자 로그인과 메시지 삭제',
    ],
    troubles: [
      {
        problem: '유형 테스트 결과가 한 유형에 32%, 다른 유형에 5%로 쏠렸습니다.',
        cause: '경계 규칙으로 나누는 분류 방식에 사각지대가 있었습니다.',
        solution: '답 조합 243개를 모두 시뮬레이션하고, 대표점에서 가장 가까운 유형으로 나누는 방식으로 바꿔 유형별 12~19%로 고르게 했습니다.',
      },
      {
        problem: 'iOS(카카오톡·사파리·크롬)에서 메시지 띠배너가 멈췄습니다.',
        cause: 'iOS WebKit의 CSS 키프레임 애니메이션 문제였습니다.',
        solution: 'requestAnimationFrame과 translate3d로 직접 움직이게 바꿨습니다.',
      },
      {
        problem: '"ㅇ" 한 글자 메시지가 등록됐습니다.',
        cause: '메시지 길이 검증이 없었습니다.',
        solution: '10자 규칙과 자모 도배 차단을 넣고, DB CHECK 제약으로 한 번 더 막았습니다.',
      },
    ],
    results: [],
  },
  motion: {
    title: '모션 스터디 갤러리',
    summary: '코드로 만든 모션을 브라우저에서 바로 감상하고, 제작 프롬프트를 복사해 나만의 버전으로 다시 만들 수 있는 갤러리입니다.',
    image: '/portfolio/motion.png',
    overview: [
      { label: '기간', value: '2026.10.07 (하루, 커밋 8개)' },
      { label: '역할', value: '기획, 크리에이티브 디렉션, 작품 검수와 공개 승인 (커밋 모두 본인)' },
      {
        label: '기술',
        value: 'HTML, CSS, Vanilla JS(빌드 없음), GSAP core(홈 오프닝, 셀프 호스팅), Playwright(테스트, 미리보기 캡처), ffmpeg, Vercel',
      },
      { label: '상태', value: 'v0.1 공개 (2026.10.07), 작품 4점' },
    ],
    demo: 'https://cherryplan-motion.vercel.app/',
    why: 'X에 공유한 모션은 영상으로만 소비되고 제작 방법을 찾기 어려워서, 방문자가 작품을 직접 실행해 보고 프롬프트를 복사해 응용할 수 있는 갤러리로 기획했습니다.',
    decisions: [
      {
        title: '프레임워크 없이, 빌드 없이',
        body: '페이지가 적고 상호작용이 복사·시트·접기 수준이라 React나 번들러를 쓰지 않았습니다. public 폴더가 그대로 배포됩니다.',
      },
      {
        title: '작품은 원본 그대로 iframe으로',
        body: '작품의 전역 CSS·JS가 사이트 화면과 부딪히지 않도록 작품 파일을 따로 두고 상세 페이지에서 정사각형 iframe으로 띄웠습니다. 배포본은 원본을 그대로 복사합니다.',
      },
      {
        title: '복사는 미리 불러오고 3단계로 대비',
        body: 'iOS Safari는 클릭 뒤 비동기 요청을 거친 복사를 거부해서, 프롬프트를 페이지 로드 때 미리 받아 두고 클립보드 API, execCommand, 수동 복사 상자 순서로 대비했습니다.',
      },
      {
        title: '검증 안 된 프롬프트는 재현용으로 표시',
        body: '실제 입력 문구와 대조하지 않은 프롬프트는 "재현용 프롬프트"로 표시하고 결과가 다를 수 있다고 안내했습니다. 내부 메모는 공개 사본에 넣지 않았습니다.',
      },
      {
        title: '공개 승인한 작품만 공개',
        body: '제작 예정 작품의 번호나 제목이 방문자 브라우저에 보이지 않도록, 공개 레지스트리에는 공개 승인한 작품만 두었습니다.',
      },
    ],
    aiSplit: {
      ai: '저장한 프롬프트 원문으로 작품 제작, 사이트 통합과 테스트',
      me: '크리에이티브 디렉션 결정, 작품 검수와 공개 승인, 라이선스 선택',
      how: '작품 하나씩 제작, 브라우저 렌더 확인, 검수, 개선 순서로 진행하고, 제가 승인한 뒤에 다음 작품으로 넘어갔습니다.',
    },
    features: [
      '갤러리: 화면에 보이는 카드만 반복 영상 미리보기, 미리보기 정지 버튼',
      '작품 상세: 정사각형 작품 화면, 재생·정지',
      '프롬프트 복사(재현용·원본 구분)와 원본 HTML 보기',
      '내 버전 만들기: 몇 칸만 채우면 응용 프롬프트를 미리 보고 복사',
      '녹화 모드(?record=1): 화면 UI 없이 작품만',
      '홈 오프닝 애니메이션, 동작 줄이기 설정이면 정적 화면',
      '카드에서 상세로 이어지는 화면 전환(View Transitions)',
    ],
    troubles: [
      {
        problem: '갤러리용 반복 영상의 처음과 끝 이음새가 어긋났습니다.',
        cause: '가짜 시계로 캡처하니 첫 장면이 작품이 그려지기 전 상태였고, 화면 갱신이 16ms 간격에서만 일어나 루프 끝 시점(9.000초)을 정확히 찍을 수 없었습니다.',
        solution: '작품의 시간과 화면 갱신을 직접 제어하는 캡처 도구로 바꿔 1/30초씩 한 프레임씩 찍고, 마지막 프레임이 첫 프레임과 픽셀 단위로 같은지 자동으로 확인하게 했습니다.',
      },
      {
        problem: '평범한 중급 휴대폰에서도 첫 방문 오프닝이 축약판으로 나올 수 있었습니다.',
        cause: 'CPU 코어 수와 메모리 용량으로 저사양을 추측했는데, 이 값은 애니메이션 성능을 나타내지 못했습니다.',
        solution: 'CPU 스로틀링으로 실제 프레임을 재 보고 기기 추측을 없앴습니다. 첫 방문은 전체, 재방문과 데이터 절약 모드만 축약판, 동작 줄이기는 정적 화면으로 정했습니다.',
      },
      {
        problem: '휴대폰에서 오프닝이 저절로 끊길 수 있었습니다.',
        cause: '주소창이 접히고 펼쳐질 때도 화면 크기 변경 이벤트가 오는데, 모든 크기 변경에서 오프닝을 건너뛰고 있었습니다.',
        solution: '화면 폭이 바뀔 때(회전 등)만 건너뛰게 했습니다.',
      },
    ],
    results: [],
  },
}

// 홈 Projects 벤토 그리드: 놓는 순서와 칸 크기·추가 표시 (id 는 sideProjects 의 id)
// size: hero(2열×2행) · tall(1열×2행) · wide(3열) · 없으면 1칸
export const bento = [
  { id: 'minihome', size: 'hero', tags: ['16일, 커밋 131개'] },
  { id: 'quiz', size: 'tall', metric: { value: '17만 명', caption: '누적 사용자', source: 'Google Analytics 2026.01~12' } },
  { id: 'ticket', live: '운영 중, 매일 자동 수집' },
  { id: 'bday' },
  { id: 'picbti' },
  { id: 'shorts', size: 'wide' },
  { id: 'motion', size: 'wide' },
]

export const sideMore = '더 보기'

// UI/UX 전후 비교. 비어 있으면 홈에서 섹션 숨김
// 형식: { title: '', before: '/portfolio/xxx-before.png', after: '/portfolio/xxx-after.png', change: '한 줄 설명' }
export const beforeAfterLabel = 'UI/UX'
export const beforeAfterTitle = '바꾸기 전과 후'
export const beforeAfter = []

export const postsLabel = '쓴 글'
export const postsTitle = '작업하며 정리한 글'

// url 이 빈 항목은 화면에 표시하지 않음. 전부 비어 있으면 "쓴 글" 섹션 자체가 숨겨짐
export const posts = [
  { title: 'AI로 조회수 108만 유형 테스트 만든 법', url: 'https://cherrycoding0.tistory.com/9' },
  { title: 'AI 유형 테스트 주제 잡는 법 + 원샷 프롬프트 공개', url: 'https://cherrycoding0.tistory.com/10' },
  { title: "카카오 옴니AI 'Kanana-o' 사용기", url: 'https://cherrycoding0.tistory.com/19' },
  { title: '바이브코딩 후기: 프론트엔드 7년 차의 솔직 리뷰', url: 'https://cherrycoding0.tistory.com/27' },
]

export const skillsTitle = '실무 스킬과 자격'

// kind: 'work' 실무 / 'side' 개인 프로젝트
const w = (name) => ({ name, kind: 'work' })
const sd = (name) => ({ name, kind: 'side' })
export const skillGroups = [
  { label: '프론트엔드', items: [w('React'), w('TypeScript'), w('Recoil'), w('Vite'), w('Tailwind CSS'), sd('Next.js')] },
  { label: '백엔드', items: [w('Java'), w('Spring Boot'), w('MyBatis'), w('REST API')] },
  { label: 'DB', items: [w('SQL Server'), w('저장 프로시저'), sd('PostgreSQL'), sd('Supabase')] },
  { label: '배포·운영', items: [w('Git'), w('Jenkins'), sd('GitHub Actions'), sd('Vercel'), sd('Netlify')] },
]

// 자격. 이 순서 그대로 표시(날짜순 정렬 안 함). date 가 비면 날짜 칸 없이. Ask Julie 도 이 목록을 읽음
export const licenses = [
  { name: '정보처리산업기사', note: '', issuer: '한국산업인력공단', date: '2016.06' },
  { name: 'SQLD', note: '', issuer: '한국데이터산업진흥원', date: '2023.04' },
  { name: '정보처리기사', note: '필기 합격 · 실기 2027 응시 예정', issuer: '한국산업인력공단', date: '' },
  { name: 'ERP정보관리사 2급', note: '회계, 물류, 인사', issuer: '한국생산성본부', date: '2014.06 ~ 2015.05' },
  { name: '사무자동화산업기사', note: '', issuer: '한국산업인력공단', date: '2015.10' },
  { name: 'GTQ 1급', note: '', issuer: '한국생산성본부', date: '2019.09' },
  { name: '컴퓨터활용능력 2급', note: '', issuer: '대한상공회의소', date: '2015.08' },
]

// 수료. url 이 있으면 이름에 링크. 홈에서는 Anthropic 과정을 한 줄로 묶어 표시
export const certificates = [
  { name: 'Google Analytics 개인 자격(GAIQ)', issuer: 'Google', date: '2026.02', url: '' },
  { name: 'Claude Code in Action', issuer: 'Anthropic', date: '2026.03', url: 'https://verify.skilljar.com/c/iyb643a9mkrs' },
  { name: 'Claude Code 101', issuer: 'Anthropic', date: '2026.04', url: 'https://verify.skilljar.com/c/xzy52i5mavvj' },
  { name: 'AI Fluency Framework & Foundations', issuer: 'Anthropic', date: '2026.04', url: 'https://verify.skilljar.com/c/is798rxk68yo' },
  { name: 'Introduction to Claude Cowork', issuer: 'Anthropic', date: '2026.03', url: 'https://verify.skilljar.com/c/zj68rjizu9wc' },
  { name: 'Claude 101', issuer: 'Anthropic', date: '2026.03', url: 'https://verify.skilljar.com/c/4sggmzss489r' },
]

// {count} 는 apps.js 의 연습용 앱 개수로 바뀜
export const miniApps = '독서 기록, 포모도로, 습관 트래커 등 연습용 앱 {count}개'
