/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cherry: {
          pink: '#FF6B8A',
          deep: '#E84393',
          soft: '#FFE4EC',
        },
        // 포트폴리오 화면(/, /apps, /projects) 전용 색. 색을 바꿀 때는 여기만 고치면 됩니다.
        pf: {
          accent: '#D81B60', // 라벨, 링크, 주 버튼 배경, 번호
          'accent-hover': '#AD1457',
          result: '#FFF0F4', // 경력 카드 결과 박스
          bg: '#FAFAFA', // 페이지 배경
          band: '#FFE4EC', // 미니앱 모음 띠
          shot: '#F6ECEF', // 캡처 빈 칸
          line: '#F0E4E8', // 카드 테두리
          'line-strong': '#E5CDD5', // 보조 버튼 테두리
          ink: '#1A1A2E', // 본문 글자
          muted: '#4A4F57', // 보조 글자
        },
      },
      fontFamily: {
        sans: ['Pretendard', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
