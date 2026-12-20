// 사이트에 들어가는 글은 전부 이 파일에서 고친다.
// "TODO"가 붙은 곳은 아직 내용이 정해지지 않은 자리.

export const profile = {
  name: "김단빈",
  role: "백엔드 개발자",
  // TODO: 한 줄 메시지 확정하기
  tagline:
    "프론트엔드, 백엔드, AI를 차례로 배우며 요청이 오가는 흐름 전체를 이해하려는 백엔드 개발자",
  email: "rlaeksqls@naver.com",
  github: "https://github.com/kimdanbin",
};

// TODO: 소개 문단 다듬기
export const about = [
  "웹 서비스가 화면에서 서버, 그리고 AI까지 어떻게 이어지는지 직접 겪어 보고 싶어 프론트엔드, 백엔드, AI 과정을 차례로 거쳤습니다.",
  "그중 가장 익숙한 분야는 Spring 기반 백엔드입니다. 설계한 API가 화면과 AI 기능에 어떻게 쓰이는지까지 생각하며 개발합니다.",
];

export type JourneyItem = {
  period: string;
  title: string;
  org: string;
  description: string;
  tags: string[];
};

export const journey: JourneyItem[] = [
  {
    period: "2026.07 — 2026.12",
    title: "SKALA 4기 · AI 서비스 개발",
    org: "SK(주) · 대한상공회의소",
    description:
      "AI 서비스 개발 과정. 최종 팀 프로젝트에서 ESG 보고서를 검색해 답하는 RAG 기능 등 AI 개발을 맡았습니다.",
    tags: ["Python", "LangChain", "LangGraph", "RAG"],
  },
  {
    period: "2024.09 — 2025.02",
    title: "내일배움캠프 · 실무형 스프링 백엔드 7기",
    org: "팀스파르타",
    description:
      "Spring 백엔드 과정. 최종 프로젝트 Travel Shooting에서 후기 게시글·좋아요·댓글 API, S3 이미지 업로드, 자동 배포를 맡았습니다.",
    tags: ["Java", "Spring Boot", "JPA", "AWS", "GitHub Actions", "Docker"],
  },
  {
    period: "2024.06 — 2024.08",
    title: "개발팀 인턴 (산학 연계)",
    org: "(주)온디",
    description:
      "스터디카페 키오스크와 연결된 안드로이드 앱의 화면 구성과 UI 구현을 보조했습니다.",
    tags: ["Java", "Android"],
  },
  {
    period: "2023.04 — 2023.11",
    title: "카카오 테크 캠퍼스 1기 · 프론트엔드",
    org: "카카오",
    description:
      "웹 프론트엔드 과정. 처음으로 6명이 함께한 팀 프로젝트 픽업셔틀에서 React 화면을 개발했습니다.",
    tags: ["JavaScript", "React"],
  },
  {
    period: "2026.02",
    title: "소프트웨어공학과 졸업",
    org: "전남대학교",
    description: "",
    tags: [],
  },
];

export type Project = {
  name: string;
  summary: string;
  meta: string; // 과정 · 인원 · 기간
  role: string[];
  // TODO: 프로젝트마다 문제 해결 하나씩 채우기
  problem?: string;
  tags: string[];
  github?: string;
  image?: string; // public 폴더 안 경로. 없으면 회색 자리 표시
};

export const featured: Project[] = [
  {
    name: "Estige",
    summary: "ESG 정량 실적의 추이를 분석하는 AI 대시보드",
    meta: "SKALA 최종 프로젝트 · 팀 5명 · 2026.10 — 2026.12",
    role: [
      "ESG 보고서를 임베딩해 근거를 찾아 답하는 RAG 기능",
      "질문 유형을 먼저 판단한 뒤 답변 모델을 나눠 쓰는 흐름",
    ],
    tags: ["Python", "RAG", "OpenAI API"],
    github: "https://github.com/jij0128/skala-esg-dashboard",
  },
  {
    name: "Travel Shooting",
    summary: "결제한 여행에만 후기를 남길 수 있는 여행 후기 서비스의 백엔드",
    meta: "내일배움캠프 최종 프로젝트 · 팀 4명 · 2025.01 — 2025.02",
    role: [
      "후기 게시글·좋아요·댓글 API",
      "AWS S3 이미지 업로드",
      "GitHub Actions로 EC2 자동 배포",
    ],
    tags: ["Java", "Spring Boot", "JPA", "AWS EC2·S3", "GitHub Actions"],
    github: "https://github.com/kimdanbin/travel-shooting",
  },
  {
    name: "픽업셔틀",
    summary: "TODO: 한 줄 설명",
    meta: "카카오 테크 캠퍼스 최종 프로젝트 · 팀 6명 · 2023",
    role: ["React 프론트엔드 화면 개발"],
    tags: ["JavaScript", "React"],
    github: "https://github.com/Step3-kakao-tech-campus/Team12_FE",
  },
];

export type SmallProject = {
  name: string;
  summary: string;
  meta: string;
  github?: string;
};

export const others: SmallProject[] = [
  {
    name: "청년정책 안내 AI 에이전트",
    summary: "공개 청년정책 자료를 검색해 안내하는 AI 에이전트 (개인 과제)",
    meta: "SKALA · 2026.10",
    github: "https://github.com/kimdanbin/skala-youth-policy-agent",
  },
  {
    name: "이걸주네?",
    summary: "AI 선물 추천 서비스, 백엔드 구현 담당",
    meta: "SKALA 미니 프로젝트 · 2026.09",
    github: "https://github.com/beshurl/igeoljune",
  },
  {
    name: "요가 자세 교정 서비스",
    summary: "설문·추천 화면 프론트엔드 담당",
    meta: "TODO: 과정·기간",
  },
];

export const certificates = [
  { name: "정보처리기사", date: "2026.12" },
  { name: "ADsP (데이터분석 준전문가)", date: "2026.11" },
  { name: "산학협력프로젝트 성과발표회 은상", date: "2023.12" },
  { name: "AI+X 코딩 기초역량 강화 경진대회 2등", date: "2022.01" },
];
