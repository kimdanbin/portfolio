// 프로젝트 상세 페이지(/projects/...)에 들어가는 글은 전부 이 파일에서 고친다.
// 내용의 출처는 포트폴리오 PDF와 이력서 PDF. 자료에 없는 칸은 비워 두고 "TODO"로 표시했다.

// 상세 페이지 본문을 이루는 조각들
export type Block =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: string[] } // 번호 붙은 처리 순서
  | { type: "sub"; text: string; code?: string } // 작은 제목 (code: API 경로 등)
  | {
      type: "table";
      head: string[];
      rows: string[][];
      mine?: number[]; // 본인이 구현한 줄 번호(0부터). 노란색으로 강조
    }
  | { type: "dl"; items: { term: string; desc: string | string[] }[] } // 문제 → 판단 → 결과
  | { type: "stats"; items: { label: string; before: string; after: string }[] }
  | {
      type: "gallery";
      items: { src: string; caption: string; desc?: string; mine?: boolean }[];
    };

export type Section = { title: string; blocks: Block[] };

export type ProjectDetail = {
  slug: string; // 주소: /projects/{slug}
  name: string;
  summary: string; // 한 줄 설명
  featured: boolean; // true면 첫 화면에 큰 카드, false면 "그 외 프로젝트" 목록
  course: string; // 어느 과정의 프로젝트인지
  period: string;
  team: string;
  purpose?: string;
  role: string[]; // 내가 맡은 것
  tech: string[];
  aiTool?: string; // AI 코딩 도구 사용 여부
  status?: string; // 사용/운영 여부
  repo?: { label: string; url?: string; note?: string };
  contribution?: string; // 커밋·PR 수 같은 기여 기록
  highlights?: string[]; // 카드에 크게 보여 줄 핵심 사실 (위 내용에 있는 것만)
  cover?: string; // 카드에 쓰는 대표 이미지 (public 폴더 기준 경로)
  sections: Section[];
};

export const projects: ProjectDetail[] = [
  {
    slug: "estige",
    name: "Estige",
    summary: "ESG 실적 추이분석 AI 대시보드",
    featured: true,
    course: "SKALA 4기(AI 서비스 개발 교육과정) 최종 프로젝트",
    period: "2026.10 — 2026.12",
    team: "5인 (PM 1, AI 2, 프론트 1, 인프라·백엔드 1). 본인은 AI·백엔드",
    purpose:
      "지속가능경영보고서 PDF에서 ESG 수치를 뽑아 연도별 추이와 기업 간 비교를 보여 주는 사내용 대시보드.",
    role: [
      "AI API 5개 (각주·변동 사유 찾기, 챗봇, 보고서 색인 시작·상태·삭제)",
      "Celery 색인 작업",
      "Redis 캐시",
      "평가 세트·테스트",
      "해석·목표 시뮬레이션 화면의 AI 제안",
    ],
    tech: [
      "Python 3.12",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL(pgvector)",
      "Celery",
      "Redis",
      "OpenAI API",
      "pytest",
      "Docker Compose",
    ],
    aiTool: "사용 (Claude)",
    status:
      "교육과정 Kubernetes 서버에 배포. 현업 멘토 리뷰와 팀 QA에 사용. 교육장 네트워크 안에서만 접속 가능했고 외부 실사용자는 없음",
    repo: {
      label: "github.com/jij0128/skala-esg-dashboard",
      note: "팀 비공개 저장소, 서비스 주소는 내부 전용",
    },
    contribution:
      "본인 PR 39건 머지 (전체 190건), 팀원 PR 리뷰 11건. 주요 PR: #28, #52, #57, #74, #79, #82",
    cover: "/projects/estige-explanations.jpg",
    highlights: ["PR 39건 머지", "테스트 118개", "각주 찾기 평가 24/24"],
    sections: [
      {
        title: "화면",
        blocks: [
          {
            type: "gallery",
            items: [
              {
                src: "/projects/estige-explanations.jpg",
                caption: "각주·변동 사유 찾기",
                desc: "차트의 값을 누르면 원문에서 찾은 각주와 변동 사유를 쪽 번호와 함께 표시",
                mine: true,
              },
              {
                src: "/projects/estige-chatbot.jpg",
                caption: "AI 챗봇",
                desc: "보고서와 대시보드 값을 근거로 답하고 문장마다 출처를 표시",
                mine: true,
              },
              { src: "/projects/estige-trend.jpg", caption: "자사 추이" },
              { src: "/projects/estige-report.jpg", caption: "원문 보고서 확인" },
              { src: "/projects/estige-compare.jpg", caption: "기업 비교" },
              { src: "/projects/estige-simulation.jpg", caption: "목표 시뮬레이션" },
            ],
          },
        ],
      },
      {
        title: "백엔드 구현",
        blocks: [
          { type: "sub", text: "전체 구성" },
          {
            type: "table",
            head: ["구성 요소", "역할"],
            rows: [
              ["web (Vue, Nginx)", "화면. Nginx를 거쳐 api를 호출"],
              ["api (FastAPI)", "관리자 API, 이용자 API"],
              ["api (FastAPI)", "AI API /api/rag"],
              ["redis", "작업 대기열"],
              ["redis", "AI 결과 캐시"],
              ["worker (Celery)", "보고서 색인 작업"],
              ["PostgreSQL + pgvector", "지표값, 보고서 정보, 검색용 조각"],
              ["S3", "원본 PDF"],
              ["doc-processor", "PDF에서 지표 추출"],
            ],
            mine: [2, 4, 5],
          },
          {
            type: "p",
            text: "화면은 Nginx를 거쳐 api를 호출하고, 오래 걸리는 색인은 redis 대기열을 통해 worker가 처리함. 지표값과 검색용 조각(쪽 단위 글 + 임베딩)은 PostgreSQL에, 원본 PDF는 S3에 저장.",
          },
          {
            type: "sub",
            text: "처리 흐름 1: 각주·변동 사유 찾기",
            code: "GET /api/rag/records/{record_id}/explanations",
          },
          {
            type: "p",
            text: "차트에서 값을 누르면 그 값의 산정 기준(각주)과 변동 사유를 보고서 원문에서 찾아 주는 기능.",
          },
          {
            type: "steps",
            items: [
              "Redis에 저장된 결과가 있으면 AI 호출 없이 바로 응답",
              "DB에서 누른 값을 읽어 검색어 구성 (지표명, 연도, 값, 단위, 범위). 없는 기록이면 404",
              "그 보고서 안에서 키워드 검색(BM25) + 임베딩 검색. 값이 나온 쪽과 앞뒤 쪽은 항상 포함 (최대 8쪽). 색인이 안 끝난 보고서면 409",
              "LLM이 해당 쪽들에서 각주와 변동 사유를 원문 그대로 인용. 호출 실패 시 502",
              "인용문이 실제 그 쪽 원문에 있는지 코드로 대조해서 없으면 버림. 남는 게 없으면 빈 목록(화면에는 \"찾지 못함\")",
              "결과를 Redis에 저장 (찾은 결과 30일, 빈 결과 7일)",
            ],
          },
          {
            type: "sub",
            text: "처리 흐름 2: 보고서 색인",
            code: "POST · GET · DELETE /api/rag/index",
          },
          {
            type: "p",
            text: "관리자가 PDF를 올리면 쪽 단위로 나눠 임베딩을 만들고 저장하는 작업.",
          },
          {
            type: "steps",
            items: [
              "작업 기록을 queued로 남기고 Celery 대기열에 넣은 뒤 202 응답. 같은 보고서가 진행 중이면 409",
              "worker가 running으로 바꾸고 PDF 읽기 → 쪽별 조각 → 임베딩 → DB 저장. 끝나면 done 또는 failed와 오류 내용 기록",
              "상태 조회 API가 최근 작업 기록과 저장된 쪽·조각 수를 반환",
            ],
          },
          { type: "sub", text: "구현 방식과 선택 이유" },
          {
            type: "table",
            head: ["구현 방식", "이유"],
            rows: [
              [
                "키워드 검색 + 임베딩 검색, 값이 나온 쪽 ±1쪽은 항상 포함",
                "임베딩 검색만으로는 정답 쪽을 못 찾는 경우가 있었음. 표 각주는 대부분 값과 같은 쪽에 있어서 그 쪽을 무조건 넣으면 놓치지 않음",
              ],
              [
                "AI 인용문을 코드로 원문과 대조",
                "AI가 원문에 없는 문장을 만들어 낼 수 있음. 지어낸 설명이 화면에 나가면 대시보드 값 자체를 믿기 어려워짐",
              ],
              [
                "색인을 Celery 작업으로 분리, 작업 기록은 DB에",
                "임베딩은 외부 API 호출이라 업로드 요청 안에서 하면 응답이 늦고 실패 시 재시도가 어려움. 대기열에 못 넣으면 failed로 남겨 다시 시작 가능하게 함",
              ],
              [
                "캐시 열쇠에 모델명, 프롬프트, 값 내용, 색인 작업 번호의 해시 포함",
                "관리자가 값을 고치거나 보고서를 다시 색인하면 예전 결과가 나오면 안 됨. Redis 연결이 안 되면 캐시만 건너뛰고 응답",
              ],
            ],
          },
        ],
      },
      {
        title: "문제 해결: 과거 연도 값의 변동 사유를 못 찾던 문제",
        blocks: [
          {
            type: "dl",
            items: [
              {
                term: "문제 상황",
                desc: "최근 연도 값은 각주와 변동 사유가 나오는데, 과거 연도 값을 누르면 변동 사유가 \"찾지 못함\"으로 나옴. 예: SK주식회사 2021년 온실가스 배출량 증가 사유는 보고서에 적혀 있는데 찾지 못함.",
              },
              {
                term: "원인 파악",
                desc: [
                  "대시보드 값마다 정답 쪽과 찾아야 할 단어를 PDF에서 직접 확인해 정답 세트를 만들고, 값마다 여러 번 실행해 채점하는 스크립트 작성 (PR #52)",
                  "실패를 \"검색\"(AI에게 정답 쪽을 못 보여 줌)과 \"AI 판단\"(보여 줬는데 못 고름)으로 나눠 기록. 과거 연도 문제는 전부 \"검색\" 실패",
                  "원문을 확인해 보니 변동 사유는 그 연도 실적을 처음 실은 보고서에 있었음 (2021년 실적 사유는 2022년 보고서 84쪽). 화면의 확정값은 최신 보고서 값이라 최신 보고서 안에서만 찾고 있었음",
                ],
              },
              {
                term: "수정 (PR #57)",
                desc: [
                  "같은 회사 보고서 중 그 연도를 처음 보고한 보고서를 찾아, 그 보고서의 쪽도 AI에게 함께 전달",
                  "쪽은 확정값 연결 정보를 따라가 같은 값이 실린 쪽을 먼저 쓰고, 없으면 같은 검색어로 검색 (최대 3쪽)",
                  "각주는 원래 보고서 것만, 변동 사유는 그 해 보고서 것도 인정",
                  "검색어 임베딩은 한 번만 만들어 두 보고서 검색에 같이 사용",
                ],
              },
              {
                term: "확인 방법과 결과",
                desc: "정답 세트에 과거 연도 문제 2개를 추가하고 수정 전후를 같은 조건(값 12개 × 2번)으로 실행.",
              },
            ],
          },
          {
            type: "stats",
            items: [
              { label: "통과", before: "20/24", after: "24/24" },
              { label: "1번 평균 시간", before: "5.6초", after: "5.5초" },
              { label: "1번 평균 비용", before: "$0.0090", after: "$0.0100" },
            ],
          },
          {
            type: "p",
            text: "비용은 약 11% 증가. 그 해 보고서가 붙는 값에서만 늘었고 나머지는 입력 토큰 수가 수정 전과 같음. 이후 그 해 보고서를 고르는 함수의 단위 테스트 추가 (PR #62).",
          },
        ],
      },
      {
        title: "AI 활용 및 검증",
        blocks: [
          { type: "sub", text: "AI를 활용한 작업" },
          {
            type: "p",
            text: "API 명세서 검토, 구현 코드와 테스트 코드 초안, PR 본문 정리에 Claude 사용. 처음 해 보는 분야라 AI가 쓴 코드 비중이 컸고, 그래서 팀 저장소에 올리기 전에 직접 실행해서 결과를 확인한 것만 올림.",
          },
          { type: "sub", text: "채택·수정한 이유" },
          {
            type: "table",
            head: ["대상", "판단", "이유"],
            rows: [
              [
                "임베딩 검색만 쓰는 검색 코드",
                "수정",
                "실제 보고서로 돌려 보니 정답 쪽을 못 찾음. 키워드 검색을 같이 쓰도록 변경",
              ],
              [
                "회사·연도를 파일 이름에서 추측하는 코드",
                "수정",
                "파일 이름이 제각각이라 틀릴 수 있음. 직접 확인해서 만든 목록에서 읽도록 변경",
              ],
              [
                "첫 평가에서 실패로 채점된 4건 (18/22)",
                "수정",
                "PDF 원문과 대조해 보니 1문제는 AI가 고른 각주가 맞고 정답지가 틀렸음. 1문제는 정답이 애매해서 제외 (이후 20/20)",
              ],
              [
                "각주 찾기의 검색·인용·검사 로직",
                "채택",
                "실제 값 4개로 실행해 인용한 각주가 전부 원문 검사를 통과하는 것을 확인",
              ],
            ],
          },
          { type: "sub", text: "검증 방법과 결과" },
          {
            type: "table",
            head: ["방법", "내용", "결과"],
            rows: [
              [
                "단위 테스트",
                "OpenAI, Redis, Celery를 가짜 객체로 바꿔 비용 없이 실행. 값 수정·재색인 시 캐시 무효화, Redis 장애 시 응답, 색인 작업 상태 전환 등",
                "담당 폴더 테스트 118개",
              ],
              [
                "평가 세트",
                "실제 모델로 정답 쪽과 단어를 맞히는지 채점, 1번당 시간·비용 기록. 비용이 들어서 자동 테스트에는 안 넣고 변경할 때 직접 실행",
                "각주 찾기 24/24, 챗봇 11/11. 챗봇 1번 평균 3.3초, $0.0049",
              ],
              [
                "PR 기록",
                "이슈 하나에 PR 하나. PR 본문에 테스트 방법과 평가 결과를 기록",
                "PR 39건 머지",
              ],
            ],
          },
        ],
      },
      {
        title: "운영·협업에서 개선한 것",
        blocks: [
          {
            type: "list",
            items: [
              "AI API 명세서를 작성해 팀에 공유. 입력을 회사·지표·연도 대신 값 번호(record_id) 하나로 제안했고, 같은 조건에 값이 여러 개라 특정이 안 되는 문제 때문에 팀 명세의 다른 API에도 반영됨. 명세서의 담당 표로 업로드·색인 상태 조회 담당을 정리",
              "각주 찾기 결과를 Redis에 저장. 한 번에 약 $0.01, 5~9초 걸리던 것이 같은 값을 다시 누르면 AI 호출 없이 1초 안에 응답 (PR #79)",
              "OpenAI 예산이 정해져 있어서 요청마다 토큰 수, 비용, 단계별 시간을 로그로 남김 (PR #52)",
              "챗봇 QA에서 나온 문제 수정: 출처 없는 숫자, 모호한 질문에 대한 답, 웹 검색 실패 시 답하지 못하던 문제 (PR #132, #248, #285)",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "travel-shooting",
    name: "Travel Shooting",
    summary: "레저·티켓 이용 후기 공유 플랫폼",
    featured: true,
    course: "내일배움캠프 스프링 백엔드 7기 최종 프로젝트",
    period: "2025.01.06 — 2025.02.11 (6주)",
    team: "4인 (전원 백엔드). 본인은 부리더",
    purpose:
      "레저·티켓 상품을 예약·결제하고, 이용한 사람만 후기를 쓸 수 있는 여행 후기 서비스.",
    role: [
      "후기 게시글(포스터) CRUD",
      "첨부파일 업로드 (S3)",
      "댓글, 좋아요",
      "배포 (Docker, GitHub Actions, EC2)",
    ],
    tech: [
      "Java 21",
      "Spring Boot 3.4",
      "Spring Security",
      "JPA",
      "MySQL",
      "Redis",
      "AWS S3·EC2",
      "Docker",
      "GitHub Actions",
    ],
    aiTool: "ChatGPT에 질문하며 작성 (개념·오류 원인·설정 해석). 코드 생성 도구는 미사용",
    status: "EC2에 배포해 발표·시연. 실제 사용자 및 운영 경험 없음",
    repo: {
      label: "github.com/kimdanbin/travel-shooting",
      url: "https://github.com/kimdanbin/travel-shooting",
      note: "API 명세는 Wiki. 서비스 주소 없음",
    },
    contribution:
      "본인 커밋 75건 (머지 커밋 제외 전체 432건): PosterService, S3Service, LikePosterService, CommentService, cd-test.yml",
    cover: "/projects/travel-shooting-aws.jpg",
    highlights: ["본인 커밋 75건", "main 병합 → EC2 자동 배포"],
    sections: [
      {
        title: "배포 구성",
        blocks: [
          {
            type: "gallery",
            items: [
              {
                src: "/projects/travel-shooting-aws.jpg",
                caption: "AWS 아키텍처",
                desc: "Route 53 → EC2(Docker) → RDS·Redis·S3",
              },
            ],
          },
        ],
      },
      {
        title: "담당 기능",
        blocks: [
          {
            type: "list",
            items: [
              "포스터(여행 후기) CRUD와 소프트 삭제. 결제자 본인 여부와 결제 승인 상태를 확인하고 같은 결제로 쓴 포스터가 있으면 막아 결제 1건당 포스터 1개만 쓰도록 제한",
              "포스터·레저 상품 이미지 S3 업로드·삭제, 최신 쇼츠 5개 조회",
              "포스터 좋아요·취소, 내가 좋아요한 포스터 조회",
              "댓글 CRUD, 관리자 권한 댓글 삭제",
              "CI/CD 배포 파이프라인",
            ],
          },
        ],
      },
      {
        title: "문제 해결: 배포 자동화",
        blocks: [
          {
            type: "dl",
            items: [
              {
                term: "문제",
                desc: "서버에 배포되지 않으면 기능이 사용자에게 닿지 않는데, 배포는 매번 EC2에 접속해 손으로 해야 했습니다. 목표를 최종 발표 전까지 팀원 누구나 main 병합만으로 서버에 반영되게 하는 것으로 잡고 배포를 자원했습니다.",
              },
              {
                term: "판단",
                desc: "GitHub Actions로 push와 PR마다 테스트가 도는 CI를 먼저 만들었습니다. 배포 방식은 팀원들과 JAR 직접 실행과 Docker를 비교해, 환경 간 실행 차이를 줄일 수 있는 Docker와 멀티스테이지 Dockerfile을 택했습니다.",
              },
              {
                term: "과정",
                desc: "처음에는 ECR에 이미지를 올리고 EC2에서 배포 스크립트로 실행하는 구성이었는데, 4시간 동안 13차례 커밋하며 AWS 인증 키 누락, ECR 저장소 미인식, SSH 키 인식 실패, 로컬 기준으로 쓴 스크립트 경로 문제를 하나씩 고쳤습니다. 이후 Docker Hub와 Docker Compose 중심으로 단순화하고, GitHub Secrets 값으로 서버의 .env를 만들도록 바꿨습니다.",
              },
              {
                term: "결과",
                desc: "최종 발표 전에 main에 병합하면 별도 작업 없이 서버까지 자동 배포되는 흐름을 완성했습니다.",
              },
            ],
          },
          { type: "sub", text: "CI · 모든 브랜치의 push와 PR" },
          {
            type: "steps",
            items: ["브랜치 push · PR", "GitHub Actions CI (JDK 21 · gradlew test)"],
          },
          { type: "sub", text: "CD · main 병합 시" },
          {
            type: "steps",
            items: [
              "main 병합",
              "Docker 이미지 빌드 (멀티스테이지 빌드)",
              "Docker Hub 푸시 (이미지 :latest)",
              "EC2 배포 (SSH): Secrets로 .env 생성, compose down·pull·up",
            ],
          },
          {
            type: "p",
            text: "main에 병합하면 이미지 빌드부터 EC2 컨테이너 재시작까지 손을 대지 않고 이어집니다.",
          },
        ],
      },
      {
        title: "협업",
        blocks: [
          {
            type: "p",
            text: "팀 저장소를 만들고, 처음 협업하는 팀원들에게 브랜치·PR 사용법을 알려 코드를 합치는 흐름을 만들었습니다.",
          },
        ],
      },
    ],
  },
  {
    slug: "pickup-shuttle",
    name: "픽업셔틀",
    summary: "대학생 음료 대리 픽업 서비스",
    featured: true,
    course: "카카오 테크 캠퍼스 1기 3단계 팀 프로젝트",
    period: "2023.09 — 2023.11",
    team: "6명 (백엔드 3·프론트 3). 본인은 프론트엔드",
    purpose:
      "배달은 부담스럽고 직접 포장하러 가기는 번거로운 대학생과, 픽업팁을 받고 음료를 대신 가져다주는 '피커'를 연결하는 서비스.",
    role: [
      "메인 페이지 (상단 메뉴, 최신 공고 3개, Footer)",
      "공고 상세 페이지 (작성자·피커, 매칭 전후 분기, 공고 삭제)",
      "마이페이지와 학생증 업로드·인증 화면",
    ],
    tech: ["JavaScript", "React", "React Query", "Tailwind CSS", "MSW"],
    status: "교육과정에서 제공한 서버에 배포해 최종 과제로 제출. 지금은 서버가 종료됨",
    repo: {
      label: "github.com/Step3-kakao-tech-campus/Team12_FE",
      url: "https://github.com/Step3-kakao-tech-campus/Team12_FE",
    },
    contribution: "본인 커밋 46건 (머지 커밋 제외 전체 577건), 2023.09.30 — 2023.11.11",
    highlights: ["본인 커밋 46건", "첫 팀 협업 프로젝트"],
    sections: [
      {
        title: "내가 만든 화면",
        blocks: [
          {
            type: "dl",
            items: [
              {
                term: "메인 페이지",
                desc: "상단 내비게이션으로 공고 작성·공고 현황·마이페이지로 이동하고, 공고 현황에 올라온 가장 최근 공고 3개를 간략히 보여 줍니다. Footer도 만들었습니다.",
              },
              {
                term: "공고 상세 페이지",
                desc: [
                  "픽업할 카페, 전달 장소, 메뉴, 픽업팁 등 공고의 상세 정보를 보여 줍니다",
                  "작성자이고 매칭 전이면 옵션 버튼으로 공고를 삭제할 수 있고, 매칭 후에는 삭제가 막히고 수락한 피커의 정보가 나타납니다",
                  "피커이고 매칭 전이면 픽업하기로 공고를 수락하고, 매칭 후에는 픽업하기 버튼이 비활성화됩니다",
                ],
              },
              {
                term: "마이페이지·학생증 인증",
                desc: "학생증 인증 여부에 따라 USER / STUDENT로 나뉘는 마이페이지와, 학생증을 올려 인증을 신청하는 화면을 만들었습니다. 신청 후에는 인증 검토 중이라는 메시지를 보여 줍니다.",
              },
            ],
          },
        ],
      },
      {
        title: "협업",
        blocks: [
          {
            type: "p",
            text: "처음 해 본 협업 프로젝트로 백엔드 팀과 API 명세를 맞추며 화면을 만들었고, 여기서 익힌 GitHub 협업 방식을 이후 Travel Shooting 팀에 전했습니다.",
          },
        ],
      },
    ],
  },
  {
    slug: "youth-policy-agent",
    name: "청년정책 안내 AI 에이전트",
    summary: "조건에 맞는 청년정책 찾기",
    featured: false,
    course: "SKALA 4기 개인 과제",
    period: "2026.10 (3일)",
    team: "개인",
    purpose:
      "나이·지역 같은 조건을 말하면 신청 가능한 청년정책과 세부 기준을 근거 문서와 함께 안내.",
    role: [
      "채팅 API",
      "에이전트 흐름",
      "정책 조회 도구 서버",
      "문서 검색",
      "화면",
      "평가 스크립트",
    ],
    tech: ["Python", "FastAPI", "LangGraph", "MCP(FastMCP)", "Chroma", "Vue 3", "pytest"],
    aiTool:
      "사용 (Claude). 화면과 서버 코드는 AI 작성 비중이 크고, 에이전트 흐름과 문서 검색을 중심으로 직접 확인",
    status: "과제 제출용. 실제 사용자 및 운영 경험 없음",
    repo: {
      label: "github.com/kimdanbin/skala-youth-policy-agent",
      url: "https://github.com/kimdanbin/skala-youth-policy-agent",
      note: "서비스 주소 없음",
    },
    cover: "/projects/youth-policy-chat.jpg",
    highlights: ["답변마다 참고 문서 쪽수 표시"],
    sections: [
      {
        title: "화면",
        blocks: [
          {
            type: "gallery",
            items: [
              {
                src: "/projects/youth-policy-chat.jpg",
                caption: "답변 화면",
                desc: "답변 아래에 참고한 문서 쪽수와 처리 경로 표시",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "igeoljune",
    name: "이걸주네?",
    summary: "AI 맞춤 선물 추천 서비스",
    featured: false,
    course: "SKALA 미니 프로젝트",
    period: "2026.09.02 — 2026.09.04 (3일)",
    team: "6명. 본인은 백엔드",
    role: ["API·DB 설계 확인과 구현"],
    tech: ["Java 21", "Spring Boot", "JPA", "PostgreSQL", "Mock AI"],
    repo: {
      label: "github.com/beshurl/igeoljune",
      url: "https://github.com/beshurl/igeoljune",
    },
    highlights: ["3일 만에 추천 흐름 전체 구현"],
    sections: [
      {
        title: "문제 해결: 추천 API를 동기 방식으로 바꾼 판단",
        blocks: [
          {
            type: "dl",
            items: [
              {
                term: "문제",
                desc: "처음 명세는 AI 추천을 비동기로 처리해 '처리 중' 상태를 먼저 돌려주고 결과는 나중에 조회하는 구조였습니다. AI에게 명세 검토를 맡기자 이 구조를 전제로 실패 사유·완료 시각 컬럼과 폴링 규칙을 더하라는 제안이 왔습니다.",
              },
              {
                term: "판단",
                desc: "이번에는 실제 LLM 대신 즉시 응답하는 Mock AI를 쓰기로 해서, 비동기를 유지하면 쓰이지 않을 폴링 코드만 늘어난다고 봤습니다. 풀 문제를 '3일 안에 추천 흐름 전체를 확실히 동작시키는 것'으로 다시 잡고, 추천 API를 후보를 바로 돌려주는 동기 방식으로 바꿨습니다. 결과를 만들지 못하면 저장을 롤백하고 오류를 반환하게 했습니다. 나중에 실제 LLM을 붙일 때를 대비해 상태·실패 코드 컬럼은 남기고, AI 호출부는 인터페이스로 분리했습니다.",
              },
              {
                term: "구현",
                desc: "도메인 규칙은 서버에서 막았습니다. 최소 예산이 최대 예산보다 크면 거부하고, 이미 쓰는 이메일, 이미 등록된 취향, 추천 결과가 있는 조건의 삭제는 409로 돌려줬습니다. 다른 사용자의 데이터는 요청마다 대상에서 사용자까지 소유권을 확인해 403으로 막았습니다. 추천 생성은 트랜잭션으로 묶고, AI 결과가 잘못되면 예외로 바꿔 저장 전체가 롤백되게 했습니다.",
              },
              {
                term: "결과",
                desc: "3일 안에 회원가입부터 추천, 재추천까지 전체 흐름을 구현하고 통합 테스트를 마쳤고, 프론트엔드도 폴링 없이 결과를 바로 보여줄 수 있었습니다.",
              },
            ],
          },
        ],
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
