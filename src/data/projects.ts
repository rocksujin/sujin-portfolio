type Highlights = string[] | { label: string; items: string[] }[];

export type Project = {
  slug: string;
  title: string;
  company: string;
  period: string;
  role?: string;
  stack: string[];
  summary: string;
  summaryKo?: string;
  problem: string;
  problemKo?: string;
  highlights: Highlights;
  highlightsKo?: Highlights;
  result: string;
  resultKo?: string;
  thumbnail?: string;
  isMockImage?: boolean;
  category?: "work" | "personal";
  githubUrl?: string;
  liveUrl?: string;
  sectionMedia?: {
    afterLabel: string;
    type: "image" | "video";
    src: string;
    caption?: string;
  }[];
};

export const projects: Project[] = [
  {
    slug: "crm-platform",
    title: "CRM Platform for Experts",
    company: "Asurion Korea",
    period: "Jan 2026 - Mar 2026",
    thumbnail: "/images/mockup_crm.png",
    isMockImage: true,
    stack: ["React18", "Next.js 16", "TypeScript", "Styled-Components", "SCSS"],
    summary:
      "This project started with a harder task than writing code — convincing the team to strip out MUI, which had been adopted hastily early on, and rebuild from scratch. Internal tooling meant no one felt urgency to improve it, so I made the case on maintainability and future scalability. The component system I built was scoped for expansion into a larger platform ecosystem.",
    summaryKo:
      "이 프로젝트는 코드를 작성하는 일보다, 초반에 급하게 도입했던 MUI를 걷어내고 처음부터 다시 만들자고 팀을 설득하는 일이 먼저였습니다. 사내 툴이다 보니 아무도 개선 필요성을 느끼지 못하던 상황에서, 유지보수성과 향후 확장성을 근거로 내세웠습니다. 이렇게 구축한 컴포넌트 시스템은 더 큰 플랫폼 생태계로의 확장까지 검토되었습니다.",
    problem:
      "The team had moved fast with MUI under deadline pressure, and customizing it to match the design specs had become a growing burden. Developers felt no urgency, since it was internal tooling, but designers wanted their specs matched — closing that gap was the first challenge. On top of that, development was running ahead of design before specs were finalized, so I had to independently define the folder structure, layout, and component architecture myself.",
    problemKo:
      "팀은 마감에 쫓겨 MUI로 빠르게 개발을 진행했지만, 이를 디자인 시안에 맞게 커스터마이징하는 작업 자체가 점점 큰 부담이 되었습니다. 개발자들은 사내 툴이라는 이유로 별다른 긴급함을 느끼지 못했지만, 디자이너는 시안대로 구현되길 원했고, 이 온도차를 좁히는 게 첫 번째 과제였습니다. 게다가 디자인 스펙이 완성되기 전에 개발이 먼저 진행되는 구조였기 때문에, 폴더 구조와 레이아웃, 컴포넌트 아키텍처까지 혼자 독립적으로 정의해야 했습니다.",
    highlights: [
      'Advocated for removing MUI entirely, making the case through maintainability and scalability. Arguments alone weren\'t enough, so I visually rendered how changing a single color variable would ripple across the whole screen. "Change navy-10 once, it updates everywhere" — seeing it made the case far faster than explaining it.',
      "Designed independent components (Button, Input, Select) with systematized variants. Separated component styles with Styled-Components and page layouts with SCSS — deliberately architected for reuse across future platforms.",
      "Owned structural decisions that neither design nor development formally defined, like where side-drawers mount, how repeated components nest, and how files are organized. Invisible work, but the kind that determines whether a codebase stays clean at scale.",
      "Worked side-by-side with a developer to validate STT accuracy and AI chat behavior in real time. When the AI's call-summary feature needed UI that didn't exist yet, like how a summary should surface visually mid-call, I defined those interactions together with the designer on the spot, without waiting for a spec.",
    ],
    highlightsKo: [
      'MUI를 완전히 제거하자고 주장하며 유지보수성과 확장성을 근거로 팀을 설득했습니다. 말로만 설명해서는 설득력이 부족해, 색상 변수가 바뀌면 전체 화면에 어떻게 반영되는지 직접 시각적으로 렌더링해서 보여줬습니다. "navy-10 하나만 바꾸면 전체에 반영됩니다" — 직접 눈으로 보여주는 것이 말로 설명하는 것보다 훨씬 빠르게 설득력을 가졌습니다.',
      "Button, Input, Select 등 독립적인 컴포넌트를 체계화된 variant 구조로 설계했습니다. 컴포넌트 스타일은 Styled-Components로, 페이지 레이아웃은 SCSS로 분리해, 향후 다른 플랫폼에서도 재사용할 수 있도록 처음부터 의도적으로 구조를 짰습니다.",
      "사이드 드로어가 어디에 마운트되는지, 반복되는 컴포넌트가 어떻게 중첩되는지, 파일을 어떻게 구성할지처럼 디자인도 개발도 명시적으로 정의하지 않은 구조적 결정들을 직접 판단하고 정리했습니다. 눈에 잘 띄지 않는 작업이지만 규모가 커졌을 때 코드베이스가 깔끔하게 유지되는지를 좌우하는 부분이었습니다.",
      "개발자와 나란히 앉아 STT 정확도와 AI 챗 동작을 실시간으로 검증했습니다. AI 통화 요약 기능에 통화 중간 요약이 어떻게 시각적으로 노출되어야 하는지처럼 아직 존재하지 않는 UI가 필요했을 때는, 스펙을 기다리지 않고 디자이너와 함께 그 자리에서 인터랙션을 정의했습니다.",
    ],
    result:
      "Delivered a design system of 20+ components that eliminated MUI dependency in favor of a fully custom system built for long-term maintainability. The system's reception led to leadership-level discussions about extending it into a larger platform ecosystem, and it's now reliably supporting subsequent AI chat and STT feature expansions.",
    resultKo:
      "MUI 의존성을 걷어내고 장기적인 유지보수를 고려한 완전한 커스텀 디자인 시스템을 20개 이상의 컴포넌트로 완성했습니다. 이 시스템에 대한 긍정적인 반응은 더 큰 플랫폼 생태계로의 확장을 제안하는 리더십 차원의 논의로 이어졌고, 이후 AI 챗과 STT 기능 확장도 이 아키텍처 위에서 안정적으로 지원되고 있습니다.",
    category: "work",
  },
  {
    slug: "admin-portal",
    title: "Admin Portal for Operations",
    company: "Asurion Korea",
    period: "Aug 2022 - Oct 2026",
    thumbnail: "/images/mockup_admin.png",
    isMockImage: true,
    stack: ["React", "TypeScript", "Sass", "Next.js"],
    summary:
      "This project changed a workflow where even a simple announcement required an IT request and a deployment cycle. Built to give business teams direct control over their content — and architected so well from the start that it went on to run two more services years later without any structural changes.",
    summaryKo:
      "이 프로젝트는 단순한 공지 하나 올리는 데도 IT 요청과 배포 사이클이 필요했던 워크플로우를 바꿔놓았습니다. 비즈니스 팀이 콘텐츠를 직접 관리할 수 있게 만들었고, 처음부터 구조를 잘 설계해둔 덕분에 3년 뒤 완전히 다른 서비스에서도 수정 없이 그대로 쓸 수 있었습니다.",
    problem:
      "Non-technical teams — Marketing, HR, Security — had no way to update content on their own. Even a single popup line, announcement, or terms change had to go through an IT request and wait its turn in the deployment queue, which made everything slow. The scope also kept growing well past the original plan, so the architecture needed to stay flexible enough to absorb whatever came next.",
    problemKo:
      "마케팅, HR, 보안 등 비개발 조직은 콘텐츠 하나 바꾸는 데도 스스로 할 수 있는 게 없었습니다. 팝업 문구 하나, 공지 하나, 약관 한 줄을 고치는 데도 IT에 요청을 넣고 배포 순서를 기다려야 했고, 그만큼 처리 속도가 느렸습니다. 처음 기획했던 범위도 이후 계속 늘어나면서, 구조 자체를 유연하게 짜둘 필요가 있었습니다.",
    highlights: [
      "Designed a modular architecture from day one so scope could keep expanding without structural rework. What started as 4 main menus and 10 sub-menus has grown to 9 main menus and 26 sub-menus.",
      "Extracted recurring elements — CKEditor, image upload, form components — into shared components, so scope growth meant expanding variants rather than building from scratch each time.",
      "Prioritized an intuitive, minimal UX, since this was an admin tool built for non-technical operators.",
      'The 1920px min-width was originally fixed by the planner, but after seeing colleagues struggle with the portal on laptops during remote work and meetings, I proposed and built a 1280px responsive layout instead. Feedback afterward: "So much easier to use on a laptop."',
    ],
    highlightsKo: [
      "처음부터 모듈형 아키텍처로 설계해서, 구조를 다시 짜지 않고도 계속 범위를 넓힐 수 있게 했습니다. 4개 메인 메뉴, 10개 서브 메뉴로 시작했던 구성이 지금은 9개 메인 메뉴, 26개 서브 메뉴까지 늘었습니다.",
      "CKEditor, 이미지 업로드, 폼 컴포넌트처럼 반복되는 요소는 공통 컴포넌트로 빼놨습니다. 그래서 범위가 늘어날 때마다 새로 만들기보다 variant만 늘리는 방식으로 대응할 수 있었습니다.",
      "비개발자 운영자가 쓰는 관리자 도구인 만큼, 직관적이고 미니멀한 UX를 우선했습니다.",
      '원래 기획 단계에서 1920px 고정 너비로 스펙이 정해져 있었지만, 재택근무나 회의 중 동료들이 노트북으로 포털을 쓰는 모습을 보고 문제를 느꼈습니다. 1280px 반응형 레이아웃으로 바꾸자고 직접 제안하고 구현까지 진행했고, 이후 "노트북에서 훨씬 쓰기 편해졌어요"라는 피드백을 받았습니다.',
    ],
    result:
      "Multiple business teams — Security, Marketing, SCM, HR, AI Operations — gained the ability to manage content independently, without IT involvement or deployment cycles. The architecture, originally scoped for the SKT Portal, was later adopted for two more services with no structural changes required — one architecture now running three production platforms.",
    resultKo:
      "보안, 마케팅, SCM, HR, AI Operations 등 여러 비즈니스 팀이 IT 개입이나 배포 사이클 없이 콘텐츠를 독립적으로 관리할 수 있게 됐습니다. 원래 SKT 포털을 위해 설계했던 아키텍처는 이후 구조 변경 없이 다른 서비스에도 그대로 적용됐고, 지금은 하나의 아키텍처로 3개의 서비스 플랫폼을 운영하고 있습니다.",
    category: "work",
  },
  {
    slug: "ai-chat",
    title: "Generative AI Chat Interface",
    company: "Asurion Korea",
    period: "Feb 2025 - Apr 2025",
    thumbnail: "/images/mockup_ai.png",
    isMockImage: true,
    stack: ["React19", "TypeScript", "Next.js", "SCSS"],
    summary:
      "This project had no planner and no spec to work from, so before touching any code, I spent a day on the call center floor. What I saw was 25 open memo windows — agents copying and pasting their way through every shift. I started with a standalone AI chat platform, built first to prove the interaction pattern before deciding where it belonged. It was later folded into the CRM, with other platforms next in line.",
    summaryKo:
      "담당 기획자도, 참고할 스펙도 없는 상태에서 시작된 프로젝트였습니다. 그래서 작업에 들어가기 전 콜센터 현장부터 직접 찾아갔고, 25개의 메모창을 띄워놓고 매 근무마다 복사-붙여넣기를 반복하는 상담원들의 모습을 봤습니다. 어디에 통합할지 정하기 전에, 먼저 인터랙션 패턴부터 검증하기 위한 독립형 AI 챗 플랫폼으로 시작했습니다. 이후 CRM에 통합됐고, 다른 플랫폼으로의 확장도 순서를 기다리고 있습니다.",
    problem:
      "Agents were managing dozens of memo windows across their screens, manually copying and pasting responses throughout every shift. This was the core inefficiency. With no existing reference for this kind of AI interface internally, the development team had to define and anticipate every use case ourselves — developer and designer working together to cover the unknowns, treating this as a pattern to validate before deciding where it belonged.",
    problemKo:
      "상담원들은 화면 곳곳에 수십 개의 메모창을 띄워두고 근무 내내 답변을 복사해 붙여넣고 있었습니다. 이것이 핵심 비효율이었습니다. 사내에 참고할 만한 AI 인터페이스 사례도 없다 보니, 개발팀이 모든 use case를 직접 정의하고 예측해야 했습니다. 개발자와 디자이너가 함께 미지의 영역을 하나씩 채워나가며, 어디에 적용할지 정하기 전에 먼저 패턴부터 검증하는 방식으로 접근했습니다.",
    highlights: [
      "AI responses were unpredictable and there was no fixed spec to build against, so the priority was making the system's state unambiguous to agents at every moment.",
      "Disabled input during active streaming with a responding placeholder — giving agents an unambiguous signal of system state.",
      "Built markdown rendering using react-markdown, remark-gfm, github-markdown-css, and DOMPurify. Customized visual elements including link colors to match the platform's design theme.",
      "Designed dedicated error and timeout UI states, ensuring agents could recover gracefully without confusion.",
      "Architected the system to be platform-agnostic from the start — the same interaction model is now live inside the CRM, with structure in place to extend to additional platforms.",
    ],
    highlightsKo: [
      "AI 응답은 예측하기 어렵고 정해진 스펙도 없었기 때문에, 상담원이 지금 시스템이 어떤 상태인지 혼란 없이 알 수 있게 만드는 데 가장 공을 들였습니다.",
      '응답이 스트리밍되는 동안에는 입력을 막고 "응답 중" 플레이스홀더를 띄워서, 상담원이 지금 시스템이 어떤 상태인지 바로 알 수 있게 했습니다.',
      "react-markdown, remark-gfm, github-markdown-css, DOMPurify를 활용해 마크다운 렌더링을 구현했습니다. 링크 색상을 비롯한 시각 요소를 플랫폼 디자인 테마에 맞게 커스터마이징했습니다.",
      "전용 에러 및 타임아웃 UI 상태를 설계해, 상담원이 혼란 없이 자연스럽게 복구할 수 있도록 했습니다.",
      "처음부터 특정 플랫폼에 종속되지 않도록 시스템을 설계했습니다. 동일한 인터랙션 모델이 CRM 안에서도 그대로 작동하며, 추가 플랫폼으로 확장할 수 있는 구조도 마련되어 있습니다.",
    ],
    result:
      "Shipped in one month as a standalone platform, the interface proved its value quickly enough that it was later folded into the CRM — agents no longer need to leave their primary workspace to access AI assistance, with the same pattern now under consideration for additional platforms. At its core, this was an HCI problem of working with an unpredictable AI, solved through UX that let people read the system's state without ambiguity.",
    resultKo:
      "독립형 플랫폼으로 한 달 만에 출시했고, 그 가치를 빠르게 입증하며 이후 CRM에도 통합됐습니다. 이제 상담원은 주 업무 화면을 벗어나지 않고도 AI의 도움을 받을 수 있고, 동일한 패턴을 추가 플랫폼에도 적용하는 방안이 검토되고 있습니다. 예측 불가능한 AI를 다루는 HCI 문제를, 사람이 시스템 상태를 오해 없이 읽을 수 있는 UX로 풀어낸 프로젝트였습니다.",
    category: "work",
  },
  {
    slug: "skt-portal",
    title: "SKT Device Insurance & Protection Portal",
    company: "Asurion Korea",
    period: "Aug 2022 - Oct 2026",
    thumbnail: "/images/screen_skt.png",
    stack: ["React16", "JavaScript", "Less", "CSS", "Redux", "Webpack"],
    summary:
      'When I first opened the codebase, I found inconsistent code and files scattered without logic, along with multiple "common" files with different names doing the same thing. It was the accumulated result of work by roughly 50+ developers over the years before I even joined. This was a live, high-traffic site with real customers and an active team of developers working in parallel, so my focus was on improving the codebase incrementally without ever risking what was already running in production.',
    summaryKo:
      '처음 코드베이스를 열었을 때, 일관성 없는 코드와 파일들, 이름만 다를 뿐 같은 역할을 하는 여러 개의 "common" 파일들을 마주했습니다. 제가 합류하기 전, 대략 50명 이상의 개발자가 수년간 작업해온 결과가 그대로 쌓여 있었습니다. 실제 고객이 쓰는 트래픽 많은 라이브 서비스였고, 여러 개발자가 동시에 작업하고 있었기 때문에, 운영 중인 서비스를 위험에 빠뜨리지 않으면서 코드베이스를 점진적으로 개선하는 데 집중했습니다.',
    problem:
      "No UI or style documentation existed, and naming conventions and CSS methodologies were used differently by the global and local teams. Years of accumulated dead code, duplicate mobile/PC implementations, and inconsistent patterns had created a codebase prone to deployment-time bugs.",
    problemKo:
      "UI나 스타일 관련 문서가 전혀 없었고, 네이밍 컨벤션과 CSS 방법론도 글로벌팀과 국내팀이 다르게 사용했습니다. 수년간 쌓인 dead code, 모바일/PC 중복 구현, 일관성 없는 패턴들 때문에 배포할 때마다 버그가 나기 쉬운 코드베이스였습니다.",
    highlights: [
      "Respected existing patterns, but wrote all new code to a consistently higher standard, incrementally improving codebase coherence.",
      "Removed dead code and unused tracking scripts, and consolidated device-specific implementations into single components, cutting code volume by approximately 75% in affected areas.",
      "Extended antd's Datepicker beyond its defaults. Added a confirm button, repositioned the mobile close button, and handled divergent mobile/PC requirements within a single component.",
      "Was brought in to support the frontend team for the My Page launch, building 4 menu pages under My Page together with one other developer. Split responsibilities across markup, styling, and a dedicated history page to hit the launch.",
    ],
    highlightsKo: [
      "기존 패턴은 존중하되, 새로 작성하는 코드는 일관되게 더 높은 기준으로 작성해서 코드베이스의 일관성을 점진적으로 개선했습니다.",
      "dead code와 사용하지 않는 트래킹 스크립트를 제거하고, 기기별로 나뉘어 있던 구현을 단일 컴포넌트로 통합해서 해당 영역의 코드량을 약 75% 줄였습니다.",
      "antd의 Datepicker를 기본 기능 이상으로 확장했습니다. 확인 버튼을 추가하고 모바일 닫기 버튼 위치를 조정했으며, 서로 다른 모바일/PC 요구사항을 하나의 컴포넌트 안에서 처리했습니다.",
      "마이페이지 오픈 당시 프론트엔드 팀을 지원하기 위해 투입되어, 다른 개발자 1명과 함께 마이페이지 하위의 4개 메뉴 페이지를 구현했습니다. 마크업과 스타일링, 별도의 히스토리 페이지로 역할을 나눠 출시를 맞췄습니다.",
    ],
    result:
      "This project gave me a firsthand view of what an unmanaged codebase costs over time. Over four years, I delivered ~20 pages end-to-end, including high-traffic surfaces like the main homepage and My Page, while continuously refactoring legacy code without disrupting a live production environment. I also handled high-risk, consumer-facing changes within this codebase, including a full font replacement and design renewal. I maintained this codebase alongside the Admin Portal, handling ongoing CRs as they came in.",
    resultKo:
      "이 프로젝트를 통해 관리되지 않은 코드베이스가 시간이 지나며 어떤 대가를 치르는지 직접 체감했습니다. 4년에 걸쳐 메인 홈페이지, 마이페이지 등 트래픽이 많은 화면을 포함해 약 20개 페이지를 처음부터 끝까지 담당했고, 운영 중인 서비스에 지장을 주지 않으면서 레거시 코드를 지속적으로 리팩터링했습니다. 폰트 전체 교체, 디자인 리뉴얼 같은 소비자 대상의 리스크 큰 변경 작업도 이 안에서 처리했고, Admin Portal과 함께 이 코드베이스를 유지보수하며 CR을 처리했습니다.",
    category: "work",
    liveUrl: "https://tallcare.co.kr/",
  },
  {
    slug: "legal-request-hub",
    title: "Legal Request Hub for Asurion Korea",
    company: "Solo Project",
    period: "Jul 2026 - Oct 2026",
    role: "Design & UI/UX & Full-stack Engineer",
    thumbnail: "/images/mockup_legal.png",
    isMockImage: true,
    stack: ["React19", "Vite+Express", "TypeScript", "SCSS", "AWS S3", "AWS SES", "Claude Code"],
    summary:
      "After learning that the Legal team was losing track of contract review requests managed through email and verbal communication, I designed and built an internal platform from scratch to standardize the entire process — from submission to review to history management — in one place. I owned the project end-to-end: design, UX, frontend development, and database setup.",
    summaryKo:
      "법무팀이 계약 검토 요청을 이메일과 구두로만 관리하다 보니, 요청이 누락되고 처리 현황을 파악하기 어렵다는 문제를 발견했습니다. 이를 해결하기 위해 제출부터 검토, 이력 관리까지 전 과정을 한곳에서 표준화하는 사내 플랫폼을 직접 설계하고 구축했습니다. 디자인, UX 설계, 프론트엔드 개발, 데이터베이스 구성까지 프로젝트 전 과정을 혼자 담당했습니다.",
    problem:
      "The Legal team had already tried to standardize the process using a SharePoint form, but it fell short — approvals were still handled manually, follow-ups had to be chased down by hand, and completing a single request meant several rounds of back-and-forth email. Without a way to track status, manage history, or handle the full review lifecycle in one place, requests continued to get lost and the process remained inconsistent depending on who was handling it. Revised and signed contract documents were also scattered across individual employees' personal PCs, with no systematic way to manage them.",
    problemKo:
      "법무팀은 이미 SharePoint 폼으로 프로세스를 표준화하려 시도했지만, 승인은 여전히 수기로 처리하고 후속 확인도 사람이 직접 챙겨야 했으며, 요청 하나를 완료하기까지 이메일을 여러 차례 주고받아야 했습니다. 상태 추적, 이력 관리, 검토 전체 흐름을 한곳에서 다룰 방법이 없다 보니 요청이 계속 누락됐고, 담당자마다 처리 방식이 제각각이었습니다. 또한 수정본·날인본 같은 계약 서류가 개인 PC에 흩어져 보관되면서 체계적으로 관리되지 못했습니다.",
    highlights: [
      {
        label: "UX/UI",
        items: [
          "Designed with a restrained slate palette to establish a tone of trust and professionalism — appropriate for a legal workflow context.",
          "Defined every color, spacing, radius, and shadow value as a design token in _variables.scss, with every screen referencing that single source — so the entire look can be updated from one place.",
          "Chose not to use a UI library, for the sake of control and consistency across the project, and built components from scratch instead. Accessibility was the baseline: semantic HTML, proper labeling, focus management, and full keyboard navigation, all handled in custom SCSS.",
          "Replaced browser- and OS-dependent elements — <select>, date inputs, modals — whose behavior varies unpredictably across environments, with themed, keyboard-accessible custom components (Select, DatePicker, ConfirmDialog). Implemented focus trapping, focus return, and background scroll lock for modals myself.",
          "As the number of components grew, states and variants became easy to lose track of, so I built a separate Component Lab to review each component's states, interactions, accessibility, and API — keeping reusability and quality consistent over time.",

          "Implemented a fully responsive layout that accounted for mobile hamburger navigation, 200% browser zoom, and long text line-wrapping.",
          "In Phase 2, the stakeholders grew to include requesters, the Legal team, approvers (functional heads, financial controllers, and executives), and administrators, so I redesigned the menu structure from the ground up, including role-specific views and an admin view.",
        ],
      },
      {
        label: "Tech Stack & Architecture",
        items: [
          "Chose React, TypeScript, Vite, and SCSS as the stack — SSR and SEO were not requirements, so a lightweight, interaction-heavy SPA was the better fit for this tool.",
          "Split frontend and backend, but shared validation logic and types through a common module — keeping rules like deadline validation and data types in one place that both client and server rely on, eliminating an entire class of bugs caused by client/server validation drifting apart.",
          "Separated environment configuration from code via runtime injection instead of hardcoding, and stored uploaded files in object storage rather than volatile local disk. Containerized the SPA and API together in a single Docker container, so the app stays stable through redeploys and restarts.",
          "Applied client-side routing that preserves list state in the URL — search, filters, and page state all live in the URL, so returning from a detail view restores the exact previous context.",
          "I split permissions by role and added an admin role so approvers can be managed directly in the database. Even as roles, menus, and data grew, the Phase 1 architecture extended without major changes.",
        ],
      },
      {
        label: "Infrastructure & Data Design",
        items: [
          "Structured S3 storage by employee ID and request number, so every file is traceable and organized from the moment it's uploaded.",
          "Implemented SSO-based authentication and integrated Secret Manager, following internal infrastructure team standards throughout.",
          "Designed the database schema and submitted it as a DDL request to the infrastructure team, defining the full data structure before implementation began.",
          "Designed and implemented a status notification system — admins receive alerts via Microsoft Teams webhooks, and requesters via email through AWS SES, keeping both parties informed without manual follow-up.",
          "As roles multiplied, I significantly expanded the database schema and defined new notification rules, such as for approvers holding multiple roles and for rejections, wiring them into SES. Every approval action is recorded in logs, keeping a full audit trail.",
        ],
      },
    ],
    highlightsKo: [
      {
        label: "UX/UI",
        items: [
          "법무 워크플로우에는 화려함보다 신뢰감과 전문성이 우선이라고 판단해, 차분한 슬레이트 팔레트로 전체 톤을 잡았습니다.",
          "색·간격·반경·그림자를 일관성과 유지보수성을 위해, 모든 값을 _variables.scss에 디자인 토큰으로 정의하고 전 화면이 이를 참조하도록 설계했습니다. 덕분에 룩 변경을 한 곳에서 처리할 수 있습니다.",
          "프로젝트의 통제력과 일관성을 위해 UI 라이브러리를 쓰지 않기로 결정하고, 컴포넌트를 처음부터 직접 구현했습니다. 대신 접근성을 기준으로 삼아 시맨틱 HTML, 적절한 라벨링, 포커스 관리, 완전한 키보드 내비게이션까지 모두 커스텀 SCSS로 처리했습니다.",
          "브라우저·OS마다 동작이 제각각인 <select>·날짜 입력·모달은 그대로 두면 일관성과 접근성을 해친다고 판단해, 테마와 키보드 접근성을 갖춘 커스텀 컴포넌트(Select, DatePicker, ConfirmDialog)로 대체했습니다. 모달에는 포커스 트랩·복귀·배경 스크롤 잠금을 직접 구현했습니다.",
          "컴포넌트가 늘어날수록 상태와 변형을 놓치기 쉽다고 보고, 각 컴포넌트를 상태·인터랙션·접근성·API 관점에서 확인할 수 있는 Component Lab을 별도로 구축해 재사용성과 품질을 지속적으로 관리했습니다.",
          "모바일 햄버거 내비게이션, 200% 확대, 긴 텍스트 줄바꿈까지 고려한 반응형 레이아웃을 구현했습니다.",
          "Phase 2에서는 이해관계자가 요청자, Legal팀, 승인권자(functional head, financial controller, executives)와 관리자로 늘어나, 역할별 화면과 관리자 뷰를 포함해 메뉴 구성을 처음부터 다시 설계했습니다.",
        ],
      },
      {
        label: "Tech Stack & Architecture",
        items: [
          "React, TypeScript, Vite, SCSS를 기술 스택으로 선택했습니다 — SSR과 SEO가 요구사항이 아니었기 때문에, 가볍고 상호작용이 풍부한 SPA 방식이 이 도구에 더 적합하다고 판단했습니다.",
          "프론트엔드와 백엔드를 분리하되, 검증 로직과 타입은 shared 모듈로 공유하도록 설계했습니다. 마감일 검증 같은 규칙과 데이터 타입을 한곳에 두고 클라이언트·서버가 동일하게 사용하게 해, 양쪽 검증이 어긋나 생기는 버그를 원천적으로 차단했습니다.",
          "환경 설정은 하드코딩 대신 런타임 주입 방식으로 분리하고, 업로드 파일은 휘발성 로컬 디스크가 아닌 오브젝트 스토리지에 저장했습니다. SPA와 API를 함께 서빙하는 단일 Docker 컨테이너로 구성해, 배포·재시작에도 안정적으로 동작하도록 설계했습니다.",
          "목록의 상태를 URL에 보존하는 클라이언트 라우팅을 적용했습니다. 검색·필터·페이지 상태를 URL에 담아, 상세 화면에 다녀와도 이전 맥락이 그대로 복원되도록 했습니다.",
          "권한을 역할별로 나누고, 승인권자를 DB에서 직접 관리할 수 있도록 관리자 역할을 별도로 부여했습니다. 역할이 늘어나 메뉴와 데이터 구성은 커졌지만, Phase 1 구조는 큰 수정 없이 그대로 확장할 수 있었습니다.",
        ],
      },
      {
        label: "Infrastructure & Data Design",
        items: [
          "S3 스토리지를 사번과 요청 번호 기준으로 구조화해, 업로드되는 순간부터 모든 파일이 추적 가능하고 체계적으로 정리되도록 했습니다.",
          "SSO 기반 인증을 구현하고 Secret Manager를 연동했으며, 전 과정에서 사내 인프라 팀의 표준을 따랐습니다.",
          "데이터베이스 스키마를 설계하고 DDL 요청 형태로 인프라 팀에 제출했으며, 구현을 시작하기 전에 전체 데이터 구조를 먼저 정의했습니다.",
          "상태 알림 시스템을 설계하고 구현했습니다 — 관리자는 Microsoft Teams webhook으로, 의뢰자는 AWS SES를 통한 이메일로 알림을 받아, 별도로 확인하지 않아도 양쪽 모두 진행 상황을 파악할 수 있습니다.",
          "역할이 늘어나면서 DB 스키마를 대폭 확장했고, 승인권자가 여러 역할을 겸직하는 경우와 반려 시 알림 등 규칙을 새로 정립해 SES에 연동했습니다. 모든 승인 이력은 로그로 남겨 감사 추적이 가능하도록 했습니다.",
        ],
      },
    ],
    result:
      "Response was strongly positive, not just from the Legal team but from other internal users of the platform as well. Right after launch, the Finance team asked whether their approval process could be brought onto the same platform, so I gathered the requirements and shipped it as Phase 2. Interest then spread globally as well: the Japan Legal team took the code to use as a reference when requesting a similar tool from their own IT team, and the US headquarters team kept sending technical questions, which I answered directly.",
    resultKo:
      "법무팀뿐 아니라 플랫폼을 사용하는 다른 내부 직원들의 반응도 매우 긍정적이었습니다. 런칭 직후 Finance 팀에서 승인 프로세스를 같은 플랫폼에 통합할 수 있냐는 문의가 들어왔고, 요구사항을 파악해 Phase 2로 런칭했습니다. 이후 관심은 글로벌에도 이어졌습니다. 일본 Legal 팀은 자체 IT팀에 유사한 도구 제작을 요청하기 위한 레퍼런스로 코드를 전달받아 갔고, 미국 본사 팀에서는 기술 문의가 계속 들어와 직접 답변했습니다.",
    category: "personal",
    sectionMedia: [
      {
        afterLabel: "UX/UI",
        type: "image",
        src: "/images/legal-component_1.png",
      },
      {
        afterLabel: "UX/UI",
        type: "image",
        src: "/images/legal-component_2.png",
      },
      {
        afterLabel: "UX/UI",
        type: "video",
        src: "/videos/legal-demo-1.mov",
      },
      {
        afterLabel: "UX/UI",
        type: "video",
        src: "/videos/legal-demo-2.mov",
      },
    ],
  },
  {
    slug: "a11y-analyzer",
    title: "Accessibility Flow Analyzer",
    company: "Personal Project",
    period: "2026",
    thumbnail: "/images/screen_kayai.png",
    stack: ["React19", "TypeScript", "SCSS", "Vite8", "Claude Code"],
    summary:
      "Something I'd been thinking about but hadn't actually built yet — this project let me put it into practice. Enter any public URL or paste a component snippet, and it analyzes the code against WCAG and KWCAG standards, then overlays the focus flow directly on the page so you can see, not just read, how a screen reader or keyboard user would move through it.",
    summaryKo:
      "평소에 접근성에 대해 생각해왔던 것들을 직접 구현해보고 싶어서 개인적으로 시작한 도구입니다. 공개된 URL이나 컴포넌트 코드 스니펫을 입력하면 WCAG와 KWCAG 기준에 따라 코드를 분석하고, 스크린 리더나 키보드 사용자가 실제로 어떻게 이동하는지 페이지 위에 포커스 흐름을 오버레이로 보여줍니다. 읽는 게 아니라 눈으로 직접 확인할 수 있게 만들었습니다.",
    problem:
      "Accessibility audits are usually either too abstract (a checklist of rules) or too disconnected from the actual interface (a report you read separately from the page). I wanted to see the focus order the same way a user experiences it — visually, in context — rather than inferring it from a list of violations.",
    problemKo:
      "접근성 진단은 대체로 너무 추상적이거나(규칙 체크리스트), 실제 인터페이스와 동떨어져 있습니다(페이지와 별도로 읽는 리포트). 위반 목록을 보고 유추하는 대신, 사용자가 실제로 경험하는 방식 그대로 시각적으로, 맥락 안에서 포커스 순서를 확인하고 싶었습니다.",
    highlights: [
      "Built dual input modes: full URL analysis for any public website, and direct snippet analysis for in-progress component code.",
      "Implemented WCAG and KWCAG rule checks to evaluate semantic structure, ARIA usage, and keyboard accessibility.",
      "Designed a focus-flow overlay that renders directly on top of the analyzed page, visually tracing the tab order step by step instead of presenting it as a disconnected report.",
    ],
    highlightsKo: [
      "두 가지 입력 방식을 구현했습니다. 공개 웹사이트 전체를 분석하는 URL 모드와, 개발 중인 컴포넌트 코드를 바로 분석하는 스니펫 모드입니다.",
      "WCAG와 KWCAG 규칙 검사를 구현해, 시맨틱 구조·ARIA 사용·키보드 접근성을 평가합니다.",
      "분석 대상 페이지 위에 직접 렌더링되는 포커스 흐름 오버레이를 설계해, 별도의 리포트 대신 탭 순서를 단계별로 시각적으로 추적할 수 있게 했습니다.",
    ],
    result:
      "Built through vibe coding with Claude Code, this was the first time I turned an idea I'd only thought about into an actual working tool. The AI-explanation feature is still incomplete since I couldn't wire up a paid API, but it was a meaningful project regardless — I still use it to validate accessibility decisions on real interfaces, including my own portfolio.",
    resultKo:
      "Claude Code를 활용해 바이브 코딩으로, 평소 생각만 해왔던 아이디어를 처음 실제 도구로 구현해본 프로젝트입니다. 유료 API 연동은 하지 못해 AI 설명 파트는 완성하지 못했지만, 제 포트폴리오를 포함한 실제 인터페이스에서 접근성 결정을 검증해보는 데는 여전히 의미 있는 작업이었습니다.",
    category: "personal",
    githubUrl: "https://github.com/rocksujin/accessibility-project",
    liveUrl: "https://rocksujin.github.io/accessibility-project/",
  },
];
