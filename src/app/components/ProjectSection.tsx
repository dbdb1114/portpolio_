import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";
import { useState } from "react";
import { ProjectDetailModal } from "./ProjectDetailModal";

// 와트 프로젝트 이미지는 추후 제공 예정. URL을 받으면 images 배열에 추가
const mainProjects = [
  {
    title: "안전관리 솔루션 백엔드",
    company: "주식회사 와트",
    description: "테스트, 린트, CI가 없는 Spring Boot 3, Java 17, JPA, MS SQL 백엔드를 인수해 운영 이슈 대응과 신규 기능 개발을 맡고 있습니다. 이슈마다 원인, 해결, 판단 근거를 기록합니다.",
    tech: ["Java", "Spring Boot", "JPA", "MS SQL", "Linux", "Claude Code"],
    period: "2026.09 - 현재",
    role: "백엔드",
    images: [],
    tasks: [
      {
        title: "레거시 개선",
        items: [
          "수정 전 @DataJpaTest 특성화 테스트로 현재 동작을 고정하고, 버그는 재현 테스트 실패를 확인한 뒤 수정",
          "테이블별 접근 경로(JPA 엔티티, 네이티브 쿼리, 저장 프로시저, JdbcTemplate)를 전수 열거해 숨은 스키마 의존성을 변경 전에 식별",
          "Projection DTO의 File 참조로 생긴 N+1을 고치고, 같은 DTO를 쓰는 보고서 API까지 공통 쿼리 클래스로 함께 개선",
          "1장짜리 문서, 흩어진 노션 작업 기록, 프론트엔드와 앱 개발자의 설명을 대조해 출처 간 모순 5건과 즉시 조치 항목 6건 문서화"
        ]
      },
      {
        title: "AI 활용",
        items: [
          "컴파일, 전체 테스트, 변경 대상별 테스트를 완료 조건으로 두고 Claude Code 훅으로 강제",
          "사양과 버그 판단, 모호한 요구사항은 에이전트가 결론 내지 않도록 중단 조건 명시",
          "코드 그래프 도구가 Service 간 의존 27건을 0건으로 잡는 것을 실측해, 주입 관계는 코드에서 직접 추출",
          "AI 작업 리포트를 git, 테스트 파일과 대조해 절차 위반 2건 식별"
        ]
      }
    ]
  },
  {
    title: "현장 CCTV 실시간 관제 시스템",
    company: "주식회사 와트",
    description: "고객사 안전관리 솔루션의 CCTV(IP 카메라) 관제 백엔드와, 카메라와 NVR을 다루는 장치 연동 서비스를 단독 개발했고, 내부 테스트까지 마쳤습니다 (2027년 납품 예정). 관제 화면은 다른 개발자가 맡았습니다.",
    tech: ["Java", "Spring Boot", "JPA", "PostgreSQL", "MS SQL", "go2rtc", "Nginx", "Docker"],
    period: "2026.09 - 현재",
    role: "백엔드",
    images: [],
    tasks: [
      {
        title: "설계 및 개발",
        items: [],
        groups: [
          { title: "서비스 구조", items: [
            "카메라 연동을 업무 서버에서 별도 Spring Boot 서비스로 분리",
            "CCTV 등록, 대여와 반납, 점검, 모니터링 API 개발"
          ] },
          { title: "장치 연동", items: [
            "연속 로그인 실패 시 카메라가 잠기는 장비 특성에 맞춰 자동 재시도를 끄고 실패 사유 반환",
            "NVR API로 카메라를 채널에 등록하고, 채널에 붙은 카메라의 영상과 PTZ 제어를 NVR 경유로 처리"
          ] },
          { title: "실시간 제어", items: [
            "PTZ 제어권과 양방향 음성 세션을 소유자 기준으로 관리",
            "브라우저가 연결을 닫지 않으면 카메라 스피커가 점유되는 문제를 오픈소스(go2rtc)에 연결 단위 종료 API(테스트 포함)를 추가해 해결하고 내부 테스트로 확인. 같은 수정을 [go2rtc PR #2600](https://github.com/AlexxIT/go2rtc/pull/2600)으로 제출 (검토 중)"
          ] }
        ]
      },
      {
        title: "운영 및 보안",
        items: [
          "영상과 제어 경로에 nginx auth_request 기반 CCTV 단위 인가 적용",
          "카메라 자격증명을 AES로 암호화하고 로그와 예외의 자격 정보 노출 차단"
        ]
      }
    ]
  },
  {
    title: "스마트 글라스 솔루션",
    company: "주식회사 와트",
    description: "자사 솔루션 와트톡 안의 두 프로젝트, 스마트 글라스 관리 웹과 WebRTC 다자간 영상통화를 개발하고 운영합니다. 한전, 현대, 코오롱 등 고객사와 한국철도공사, 한국지역난방공사 납품 서버에 대응합니다.",
    tech: ["React", "Nuxt", "Vue", "Nginx", "webpack", "Jenkins", "WebRTC", "Janus", "Docker", "Linux"],
    period: "2026.01 - 현재",
    role: "프론트엔드 및 운영",
    images: [],
    tasks: [
      {
        title: "설계 및 개발",
        items: [
          "관리 웹: Google OTP 2차 인증과 웹 설문 플로우를 설계부터 매뉴얼까지 담당",
          "관리 웹: 보고서 다건 출력 문제를 직접 발견해 설계, 구현",
          "관리 웹: 다국어(한국어, 영어, 스페인어) 적용"
        ]
      },
      {
        title: "레거시 개선",
        items: [
          "배포 구조: SSO 인증값을 백엔드로 중계하는 용도로만 운영되던 프론트엔드 서버를 내리고, 중계를 기존 프론트엔드로 옮겨 고객사 내부망에서 운영하는 프로젝트 수를 줄임 (토큰 검증과 권한 확인은 백엔드에서 처리)",
          "관리 웹: 고객사별로 흩어진 React 저장소 2개와 분기 브랜치를 하나의 저장소, 하나의 메인 브랜치로 통합"
        ]
      },
      {
        title: "장애 대응",
        items: [
          "영상통화: 녹화본 누락 장애 때 Linux 서버와 Docker 컨테이너에서 Janus, mp4 인코더, 시그널링 로그를 정상 동작과 비교 분석",
          "영상통화: 잘못된 녹화 저장 경로, 설정 누락, DB 파일 경로 불일치를 원인으로 특정하고, 남아 있던 Janus 원본(mjr)을 mp4로 다시 변환해 녹화 파일 복구"
        ]
      },
      {
        title: "운영 및 보안",
        items: [],
        groups: [
          { title: "빌드와 배포", items: [
            "관리 웹: Jenkins 빌드 OOM 원인을 webpack 병렬 워커로 특정해 피크 메모리 약 42% 절감",
            "관리 웹: npm 개발 서버로 운영되던 프론트엔드를 Nginx 정적 리소스 서빙으로 전환"
          ] },
          { title: "보안 개선", items: [
            "영상통화: 하드코딩된 TURN 자격증명을 HMAC 기반 임시 자격증명으로 바꾸자고 제안하고 프론트엔드 처리 구현",
            "영상통화: 인증번호가 브라우저에 노출되는 취약점을 발견해 조치하고 재발 여부 검증",
            "영상통화: 고객사 요구에 따라 민감 정보 로깅, IP 하드코딩 제거와 파일 업로드 검증 개선"
          ] },
          { title: "납품 서버 운영 (2026.12)", items: [
            "두 기관의 물리 서버 약 8대를 직접 확인해 배포 방식(Docker, Podman, pm2, Tomcat, Windows 등)을 전수 파악하고 구성도로 정리",
            "한국철도공사(Tomcat 3개, Nginx 1개, Janus 1개)와 한국지역난방공사(서비스 약 7개) 인증서를 미리 준비한 스크립트와 점검 절차로 교체",
            "Java 취약점 대응을 위해 한국철도공사 서버의 구버전 JDK를 Amazon Corretto 8로 전환"
          ] }
        ]
      },
      {
        title: "AI 활용",
        items: [
          "관리 웹: 머지 후 검증, CSS 사이드이펙트 분석 등 반복 작업을 Claude Code 스킬로 정형화",
          "관리 웹: ts-morph 의존성 그래프 추출로 기존 코드 분석 범위 최소화"
        ]
      }
    ]
  },
  {
    title: "공공기관 공간 및 데이터 관리 시스템",
    company: "제타럭스 시스템",
    description: "공공기관의 공간 및 데이터 관리 시스템(SI)입니다. 백엔드와 관리자 화면 개발을 맡았습니다.",
    tech: ["Java", "Spring Boot", "MyBatis", "PostgreSQL", "Docker", "Vanilla JS"],
    period: "2024.07 - 2025.01",
    role: "웹 개발 (백엔드 및 화면)",
    images: [
      "https://korea-history-test.s3.ap-northeast-2.amazonaws.com/portpolio/zeta1.png",
      "https://korea-history-test.s3.ap-northeast-2.amazonaws.com/portpolio/zeta2.png"
    ],
    tasks: [
      {
        title: "설계 및 개발",
        items: [
          "권한 시스템을 도입해 사용자 권한별 데이터 마스킹 처리",
          "어노테이션, 리플렉션 기반 업로드와 다운로드 구조로 컬럼 변경 시 수정 범위를 어노테이션 선언으로 한정",
          "MyBatis Interceptor로 API와 쿼리 호출 수를 집계해 ECharts 관리자 대시보드로 시각화"
        ]
      },
      {
        title: "레거시 개선",
        items: [
          "파드 로그로 주소 정제 병목을 특정하고 병렬 처리로 엑셀 업로드 5분 → 2분 단축",
          "DB 스키마 이관을 위해 Java 코드 분석으로 사용 여부별 테이블 분류 자동화",
          "information_schema로 PostgreSQL 오브젝트 연관관계와 영향도를 분석하고 개발 서버 검증 후 운영 반영"
        ]
      },
      {
        title: "장애 대응",
        items: [
          "공공데이터 오픈 API 대량 수집 시 비정형 응답 예외를 별도 로그와 파일로 분리해 문제 데이터를 즉시 식별"
        ]
      }
    ]
  },
  {
    title: "공공기관 민원 콜센터 웹 애플리케이션",
    company: "시스플랫",
    description: "공공기관 민원 콜센터 웹 애플리케이션의 유지보수와 신규 기능 개발을 Sprint 단위로 맡았습니다.",
    tech: ["Spring", "jQuery", "Oracle", "MariaDB"],
    period: "2023.09 - 2023.12",
    role: "웹 개발 (인턴)",
    images: [
      "https://korea-history-test.s3.ap-northeast-2.amazonaws.com/portpolio/soft1.png"
    ],
    tasks: [
      {
        title: "설계 및 개발",
        items: [
          "공통 코드 구조를 설계, 구현해 화면별 커스터마이징 부담 절감",
          "인증, 세션 기반 접근 제어 모듈로 동시 로그인 정책 적용"
        ]
      },
      {
        title: "레거시 개선",
        items: [
          "Oracle에서 MariaDB로 이관하며 영향 범위 점검, 호환성 이슈 대응, 데이터 정합성 검증"
        ]
      }
    ]
  },
  {
    title: "FEMS 공장 데이터 시각화 웹 시스템",
    company: "주식회사 이상 (외주 개발)",
    description: "공장 에너지 사용량 데이터를 시각화하는 웹 시스템 외주 개발입니다. 2인 팀에서 백엔드 전담, 화면 80%를 맡았습니다.",
    tech: ["Java", "Spring Boot", "MySQL", "Thymeleaf", "Chart.js"],
    period: "2023.04 - 2023.06",
    role: "풀스택",
    team: "2명",
    images: [
      "https://korea-history-test.s3.ap-northeast-2.amazonaws.com/portpolio/fems.png",
      "https://korea-history-test.s3.ap-northeast-2.amazonaws.com/portpolio/fems1.png"
    ],
    tasks: [
      {
        title: "설계 및 개발",
        items: [
          "MySQL 데이터 모델 설계",
          "Chart.js 기반 실시간, 누적 에너지 사용량 시각화 화면 구현"
        ]
      },
      {
        title: "장애 대응",
        items: [
          "동시 연산 시 DB 서버 다운을 재현하고, 처리량 기준 테스트로 안정적인 처리 기준 도출",
          "일부 DB 연산을 애플리케이션 처리로 전환해 통계 쿼리 응답 30초 → 5초 단축"
        ]
      }
    ]
  }
];

const subProjects = [
  {
    title: "SpecDrivenBuilder",
    company: "개인 프로젝트",
    description: "비개발자가 만들고 싶은 프로그램을 설명하면, 질문을 주고받아 스펙 문서와 SKILL.md, AGENTS.md를 만들어 주는 LangGraph 빌더입니다. 사용자는 산출물을 받아 Claude Code나 Codex로 바로 실행합니다.",
    tech: ["Python", "LangGraph", "FastAPI", "Claude API", "React", "TypeScript", "Vite", "pytest", "Vitest"],
    period: "2026.11",
    role: "풀스택",
    team: "1명",
    images: [],
    link: "https://github.com/dbdb1114/SpecDrivenBuilder",
    tasks: [
      {
        title: "설계 및 개발",
        items: [
          "요청부터 산출물까지 8개 노드(질문, 기술 선택과 검증, 스킬 선택, 확인, 생성)로 LangGraph 그래프 설계",
          "부족한 정보가 있거나 사용자가 고칠 항목을 고르면 앞 노드로 돌아가는 흐름을 하나의 실행 규칙으로 처리",
          "FastAPI와 React로 질문 묶음, 확인 화면, 산출물 미리보기 화면 구현",
          "노드 설정과 호출 기록을 보는 로컬 전용 백오피스 구현"
        ]
      },
      {
        title: "LLM 비용 측정",
        items: [
          "프롬프트 캐시를 적용하고 호출별 토큰 사용량을 기록해 한 사이클 비용 약 25% 절감 (1회 측정)",
          "호출 기록으로 비용의 73%가 출력이고, 대부분이 산출물 생성 한 번에서 나온다는 것을 확인"
        ]
      },
      {
        title: "품질 관리",
        items: [
          "pytest 테스트 214개와 Vitest 테스트로 노드와 화면 동작 고정",
          "작업 단위마다 계획 문서와 작업 기록을 남기며 PR 26건으로 진행"
        ]
      }
    ]
  },
  {
    title: "한정판매 시스템 (선착순 이커머스)",
    company: "항해99 취업 리부트",
    description: "특정 시간에 오픈되는 선착순 판매 서비스입니다. 1인 개발로 진행했습니다.",
    tech: ["Spring Boot", "Spring WebFlux", "Spring Cloud", "JPA", "MySQL", "Redis", "Docker", "nGrinder"],
    period: "2024.03 - 2024.06",
    role: "백엔드",
    team: "1명",
    images: [],
    tasks: [
      {
        title: "동시성 처리",
        items: [
          "재고 API 100건 이상 동시 요청 시 발생한 NPE를 병렬 테스트로 동시성 이슈로 특정",
          "Redisson 분산락 도입으로 부하 테스트에서 재현되던 동시성 에러 제거"
        ]
      },
      {
        title: "조회 성능 개선",
        items: [
          "Redis 캐시 도입으로 상품 목록, 상세 조회 최대 6초 지연을 평균 700ms로 단축",
          "TPS 155.7 → 423 향상 (nGrinder 측정)",
          "재고 API를 MVC에서 WebFlux로 전환"
        ]
      },
      {
        title: "요구사항 변화에 따른 MSA 전환",
        items: [
          "Spring Cloud Config와 AMQP 기반 Bus로 공통 설정 중앙화와 반영 자동화"
        ]
      }
    ]
  },
  {
    title: "영화 예매 시스템",
    company: "항해99 Redis 심화 활용 교육",
    description: "Redis 심화 활용 교육 과정에서 1인 개발로 구축한 영화 예매 시스템입니다.",
    tech: ["Spring Boot", "Redis", "Java"],
    period: "2025.01 - 2025.02",
    role: "백엔드",
    team: "1명",
    images: [],
    tasks: [
      {
        title: "동시성 제어",
        items: [
          "Redisson 분산락과 Lua Script 원자적 연산을 각각 적용해 동시성 처리 전략 비교"
        ]
      }
    ]
  }
];

export function ProjectSection() {
  const [activeTab, setActiveTab] = useState<"main" | "sub">("main");
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleProjectClick = (project: any) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <section className="min-h-screen w-full flex items-center justify-center bg-gray-50 py-20">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="text-sm text-gray-500 mb-4">03. Project</div>
          <h2 className="text-4xl font-bold text-gray-900 mb-8">프로젝트</h2>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex gap-4 mb-8"
        >
          <button
            onClick={() => setActiveTab("main")}
            className={`px-6 py-2 rounded-lg transition-all ${
              activeTab === "main"
                ? "bg-gray-900 text-white"
                : "bg-white text-gray-600 hover:bg-gray-100"
            }`}
          >
            Main Projects
          </button>
          <button
            onClick={() => setActiveTab("sub")}
            className={`px-6 py-2 rounded-lg transition-all ${
              activeTab === "sub"
                ? "bg-gray-900 text-white"
                : "bg-white text-gray-600 hover:bg-gray-100"
            }`}
          >
            Sub Projects
          </button>
        </motion.div>

        {activeTab === "main" && (
          <div className="space-y-6">
            {mainProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.15,
                  ease: "easeOut"
                }}
                whileHover={{ 
                  y: -5,
                  transition: { duration: 0.2 }
                }}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100"
              >
                <div className="flex items-start justify-between mb-4">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.15 + 0.2 }}
                  >
                    <div className="text-xs text-gray-500 mb-2">{project.company}</div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 flex flex-wrap items-center gap-2">
                      {project.title}
                      {project.period.endsWith("현재") && (
                        <span className="px-2 py-0.5 text-xs font-medium text-blue-700 bg-blue-50 rounded-full align-middle">진행 중</span>
                      )}
                    </h3>
                    <div className="text-sm text-gray-500 mb-4 flex flex-wrap gap-x-3">
                      <span>{project.period}</span>
                      <span>{project.role}</span>
                    </div>
                  </motion.div>
                  <motion.div 
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ 
                      duration: 0.4, 
                      delay: index * 0.15 + 0.3,
                      type: "spring",
                      stiffness: 200
                    }}
                    className="flex gap-2"
                  >
                    <button 
                      onClick={() => handleProjectClick(project)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <ExternalLink className="w-5 h-5 text-gray-600" />
                    </button>
                  </motion.div>
                </div>

                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.15 + 0.4 }}
                  className="text-gray-600 mb-6"
                >
                  {project.description}
                </motion.p>

                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.15 + 0.5 }}
                  className="flex flex-wrap gap-2"
                >
                  {project.tech.map((tech, techIndex) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ 
                        duration: 0.3, 
                        delay: index * 0.15 + 0.6 + techIndex * 0.05
                      }}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            ))}
          </div>
        )}

        {activeTab === "sub" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {subProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.5, 
                  delay: index * 0.1,
                  ease: "easeOut"
                }}
                whileHover={{ 
                  y: -8,
                  transition: { duration: 0.2 }
                }}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="text-xs text-gray-500">{project.company}</div>
                  <motion.div 
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ 
                      duration: 0.3, 
                      delay: index * 0.1 + 0.2,
                      type: "spring"
                    }}
                    className="flex gap-2"
                  >
                    <button 
                      onClick={() => handleProjectClick(project)}
                      className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <ExternalLink className="w-4 h-4 text-gray-600" />
                    </button>
                  </motion.div>
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-2">{project.title}</h3>
                <div className="text-sm text-gray-500 mb-3">{project.period}</div>
                <p className="text-sm text-gray-600 mb-4">{project.description}</p>

                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 + 0.3 }}
                  className="flex flex-wrap gap-2"
                >
                  {project.tech.map((tech, techIndex) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ 
                        duration: 0.3, 
                        delay: index * 0.1 + 0.4 + techIndex * 0.05
                      }}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <ProjectDetailModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        project={selectedProject}
      />
    </section>
  );
}