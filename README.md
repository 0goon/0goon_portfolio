#요구사항 명세서
📄 개인 포트폴리오 1페이지 웹사이트 기능 명세서
🎯 목적
#
모던하고 전문적인 인상을 주는 개인 포트폴리오 1페이지 웹사이트를 구축한다.
단순한 자기소개 페이지가 아닌, 방문자가 직관적으로 경력, 역량, 프로젝트, 연락 수단을 파악할 수 있도록 구성한다.

🧩 페이지 구성요소
섹션	주요 내용	비고
1. 헤더(Header)	- 로고(이니셜 또는 심볼)
- 네비게이션 메뉴 (About / Skills / Projects / Contact)
- 다크모드 토글	반응형 고정 헤더
2. 히어로(Hero Section)	- 프로필 이미지 또는 심플한 그래픽
- 이름, 직무명 (예: "Creative Frontend Developer")
- 짧은 소개 문장
- 주요 CTA 버튼 (예: “프로젝트 보기”, “이력서 다운로드”)	화면 진입 시 애니메이션 효과
3. 소개(About Section)	- 경력 요약 및 전문분야
- 주요 기술 스택 요약 아이콘
- 간단한 인생 철학 or 일하는 방식	시각적 타임라인 or 카드 레이아웃
4. 기술 스택(Skills)	- 프론트엔드 / 백엔드 / 디자인 / 협업 툴 등 카테고리화
- 각 기술의 숙련도 표시 (Progress Bar or Badge)	Tailwind + Radix Progress 활용
5. 프로젝트(Projects)	- 대표 프로젝트 3~6개 카드 형식
- 프로젝트명, 설명, 사용기술, 썸네일, 깃허브/데모 링크	이미지 Lazy Loading 적용
6. 연락(Contact)	- 이메일, 깃허브, 링크드인, SNS 아이콘
- 간단한 문의 폼 (이름, 이메일, 메시지)
- 폼 제출 시 이메일 API 연동	폼 전송 완료 토스트 표시
7. 푸터(Footer)	- 저작권 문구
- 소셜 링크	작은 폰트, 최소한의 디자인
⚙️ 기능 명세
기능명	설명	구현 방식
반응형 레이아웃	모든 섹션은 모바일 우선 디자인	Tailwind breakpoints (sm, md, lg)
다크모드 전환	라이트/다크모드 전환 가능	Shadcn Theme Toggle 사용
애니메이션 효과	Hero, Project 카드 진입 시 fade-in / slide-up	Framer Motion 사용
이미지 최적화	WebP 포맷, Lazy Loading, 크기 명시	Next/Image
네비게이션 스크롤	메뉴 클릭 시 섹션 스무스 스크롤 이동	scroll-behavior: smooth
URL 상태 관리	?section=projects 등 URL 파라미터로 섹션 위치 저장	nuqs 사용
폼 제출 처리	Contact 폼 입력 후 Email API 호출	Next.js API Route (Server Action)
SEO 설정	메타태그, OG태그, favicon 등 기본 SEO 구성	Next.js metadata API 사용
접근성(Accessibility)	키보드 포커스, aria-label 지원	Radix UI 및 시멘틱 HTML 사용
🧱 기술 스택
구분	기술
프레임워크	Next.js (App Router)
언어	TypeScript
UI 라이브러리	React + Shadcn UI + Radix UI
스타일링	Tailwind CSS
애니메이션	Framer Motion
상태 관리	nuqs (URL state)
배포	Vercel 또는 Netlify
📐 디자인 가이드

톤앤매너: 모던 / 심플 / 신뢰감 있는 컬러 팔레트 (화이트, 네이비, 민트 등)

폰트: Pretendard 또는 Inter

레이아웃 폭: 최대 1280px, 내부 여백 16~24px

버튼: Rounded-xl, soft shadow

아이콘: Lucide React 아이콘 세트 사용

🚀 추가 제안 (선택 사항)

다국어 지원 (i18n)

블로그 섹션 연결 (Markdown 기반)

방문자 통계 (Simple Analytics)