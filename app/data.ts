// 이름·소개·걸어온 길·자격은 이 파일에서, 프로젝트는 app/projects.ts에서 고친다.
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
      "AI 서비스 개발 과정. 최종 프로젝트 Estige에서 AI API와 보고서 색인 작업, 캐시를 맡았습니다.",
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

// 프로젝트 내용은 app/projects.ts에 있다.
// 아래는 상세 페이지 없이 "그 외 프로젝트" 목록에만 한 줄로 나오는 것들.
export type ExtraProject = {
  name: string;
  summary: string;
  meta?: string; // 과정 · 기간
  link?: string; // 저장소나 논문 등 바깥 링크
};

export const extraProjects: ExtraProject[] = [
  {
    name: "요가 자세 교정 및 맞춤 동작 추천 웹서비스",
    summary:
      "MediaPipe와 SVM으로 자세를 분석해 교정하고, 설문으로 맞춤 동작을 추천하는 웹서비스. 졸업 논문(제1저자). 설문·추천 화면 프론트엔드 담당",
    meta: "한국정보처리학회 추계학술발표대회 · 2024.10",
    link: "https://koreascience.kr/article/CFKO202433161763067.pub?&lang=ko",
  },
];

export const certificates = [
  { name: "정보처리기사", date: "2026.12" },
  { name: "ADsP (데이터분석 준전문가)", date: "2026.11" },
  { name: "산학협력프로젝트 성과발표회 은상", date: "2023.12" },
  { name: "AI+X 코딩 기초역량 강화 경진대회 2등", date: "2022.01" },
];
