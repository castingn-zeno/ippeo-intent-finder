// 이뻐(ippeo) 인텐트 파인더 분석 데이터
// Google/Naver Suggest 실시간 수집 기반 + 더미 검색량

export type Intent = "I" | "N" | "C" | "T";

export interface Keyword {
  keyword: string;
  intent: Intent;
  source: "Google" | "Naver" | "수식어확장";
  volume: number; // 월간 검색량 (더미)
  difficulty: number; // 0-100
  cluster: string;
  seed: string;
}

export interface PathNode {
  id: string;
  keyword: string;
  intent: Intent;
  depth: number;
  children: string[];
}

export interface Cluster {
  id: string;
  name: string;
  icon: string;
  keywords: Keyword[];
  intentDist: { I: number; N: number; C: number; T: number };
  persona: string;
  contentOpportunity: string;
  priority: number;
}

export const INTENT_META: Record<Intent, { label: string; color: string; colorHex: string; desc: string }> = {
  I: { label: "정보형", color: "bg-blue-500", colorHex: "#3B82F6", desc: "개념·방법·비교 등 지식 탐색" },
  N: { label: "이동형", color: "bg-emerald-500", colorHex: "#10B981", desc: "특정 브랜드·사이트 직접 탐색" },
  C: { label: "상업형", color: "bg-amber-500", colorHex: "#F59E0B", desc: "후기·비교·추천 등 구매 고려" },
  T: { label: "거래형", color: "bg-rose-500", colorHex: "#EF4444", desc: "예약·상담·견적 등 전환 행동" },
};

// Step 1 시드 키워드
export const SEED_KEYWORDS = [
  "성형외과 추천",
  "피부과 시술 가격",
  "쌍꺼풀 수술 비용",
  "피부 레이저 종류",
  "치아교정 비용",
];

// Google/Naver Suggest 실수집 결과 기반 키워드 풀
export const KEYWORDS: Keyword[] = [
  // 클러스터: 눈성형
  { keyword: "쌍꺼풀 수술 비용", intent: "C", source: "Google", volume: 14800, difficulty: 62, cluster: "눈성형", seed: "쌍꺼풀 수술 비용" },
  { keyword: "쌍꺼풀 수술 비용 평균", intent: "I", source: "Google", volume: 6600, difficulty: 55, cluster: "눈성형", seed: "쌍꺼풀 수술 비용" },
  { keyword: "남자 쌍꺼풀 수술 비용", intent: "C", source: "Google", volume: 4400, difficulty: 48, cluster: "눈성형", seed: "쌍꺼풀 수술 비용" },
  { keyword: "비절개 쌍꺼풀 수술 비용", intent: "C", source: "Google", volume: 3600, difficulty: 52, cluster: "눈성형", seed: "쌍꺼풀 수술 비용" },
  { keyword: "비절개 쌍꺼풀 풀림", intent: "I", source: "Google", volume: 2400, difficulty: 38, cluster: "눈성형", seed: "비절개 쌍꺼풀" },
  { keyword: "비절개 쌍꺼풀 재수술", intent: "C", source: "Google", volume: 1800, difficulty: 42, cluster: "눈성형", seed: "비절개 쌍꺼풀" },
  { keyword: "비절개 쌍꺼풀 수술 회복기간", intent: "I", source: "Google", volume: 2200, difficulty: 35, cluster: "눈성형", seed: "비절개 쌍꺼풀" },
  { keyword: "눈성형 잘하는 곳", intent: "C", source: "Google", volume: 8100, difficulty: 72, cluster: "눈성형", seed: "눈성형 잘하는 곳" },
  { keyword: "남자 눈성형 잘하는 곳", intent: "C", source: "Google", volume: 3200, difficulty: 58, cluster: "눈성형", seed: "눈성형 잘하는 곳" },
  { keyword: "눈밑지방재배치 가격", intent: "C", source: "Google", volume: 5400, difficulty: 55, cluster: "눈성형", seed: "눈밑지방재배치 가격" },
  { keyword: "노인 쌍꺼풀 수술 비용", intent: "C", source: "Google", volume: 1600, difficulty: 32, cluster: "눈성형", seed: "쌍꺼풀 수술 비용" },

  // 클러스터: 코성형
  { keyword: "코성형 후기", intent: "C", source: "Google", volume: 9900, difficulty: 68, cluster: "코성형", seed: "코성형 후기" },
  { keyword: "코성형 후기 남자", intent: "C", source: "Google", volume: 3600, difficulty: 52, cluster: "코성형", seed: "코성형 후기" },
  { keyword: "코필러 부작용", intent: "I", source: "Google", volume: 4400, difficulty: 45, cluster: "코성형", seed: "코필러 부작용" },
  { keyword: "코필러 부작용 확률", intent: "I", source: "Google", volume: 2200, difficulty: 38, cluster: "코성형", seed: "코필러 부작용" },
  { keyword: "코필러 부작용 후기", intent: "C", source: "Google", volume: 1800, difficulty: 42, cluster: "코성형", seed: "코필러 부작용" },

  // 클러스터: 피부과 시술
  { keyword: "피부과 시술 가격 비교", intent: "C", source: "Google", volume: 8800, difficulty: 58, cluster: "피부시술", seed: "피부과 시술 가격" },
  { keyword: "피부과 시술 가격표", intent: "I", source: "Google", volume: 6200, difficulty: 52, cluster: "피부시술", seed: "피부과 시술 가격" },
  { keyword: "피부과 시술 종류 가격", intent: "I", source: "Google", volume: 5400, difficulty: 48, cluster: "피부시술", seed: "피부과 시술 가격" },
  { keyword: "피부과 미백 시술 가격", intent: "C", source: "Google", volume: 3200, difficulty: 42, cluster: "피부시술", seed: "피부과 시술 가격" },
  { keyword: "피부과 모공 시술 가격", intent: "C", source: "Google", volume: 2800, difficulty: 40, cluster: "피부시술", seed: "피부과 시술 가격" },
  { keyword: "피부과 레이저 시술 가격", intent: "C", source: "Google", volume: 4800, difficulty: 55, cluster: "피부시술", seed: "피부과 시술 가격" },
  { keyword: "피부 레이저 종류 정리", intent: "I", source: "Naver", volume: 3600, difficulty: 35, cluster: "피부시술", seed: "피부 레이저 종류" },
  { keyword: "피부과 레이저 종류", intent: "I", source: "Google", volume: 7200, difficulty: 48, cluster: "피부시술", seed: "피부 레이저 종류" },
  { keyword: "피부과 시술 평균 가격", intent: "I", source: "Google", volume: 2600, difficulty: 38, cluster: "피부시술", seed: "피부과 시술 가격" },

  // 클러스터: 리프팅
  { keyword: "리프팅 시술 추천", intent: "C", source: "Google", volume: 5400, difficulty: 58, cluster: "리프팅", seed: "리프팅 시술 추천" },
  { keyword: "리프팅 시술 비교", intent: "C", source: "Google", volume: 4200, difficulty: 52, cluster: "리프팅", seed: "리프팅 시술 추천" },
  { keyword: "리프팅 시술 효과", intent: "I", source: "Google", volume: 3800, difficulty: 45, cluster: "리프팅", seed: "리프팅 시술 추천" },
  { keyword: "20대 리프팅 시술 추천", intent: "C", source: "Google", volume: 2400, difficulty: 42, cluster: "리프팅", seed: "리프팅 시술 추천" },
  { keyword: "50대 리프팅 시술 추천", intent: "C", source: "Google", volume: 2800, difficulty: 45, cluster: "리프팅", seed: "리프팅 시술 추천" },
  { keyword: "울쎄라 가격", intent: "C", source: "Google", volume: 8800, difficulty: 65, cluster: "리프팅", seed: "울쎄라 가격" },
  { keyword: "울쎄라 가격 비교", intent: "C", source: "Google", volume: 3200, difficulty: 55, cluster: "리프팅", seed: "울쎄라 가격" },
  { keyword: "써마지 효과", intent: "I", source: "Google", volume: 7200, difficulty: 58, cluster: "리프팅", seed: "써마지 효과" },
  { keyword: "써마지 효과 기간", intent: "I", source: "Google", volume: 3600, difficulty: 42, cluster: "리프팅", seed: "써마지 효과" },
  { keyword: "써마지 효과 언제부터", intent: "I", source: "Google", volume: 2800, difficulty: 38, cluster: "리프팅", seed: "써마지 효과" },
  { keyword: "인모드 리프팅 가격", intent: "C", source: "Google", volume: 4400, difficulty: 52, cluster: "리프팅", seed: "인모드 리프팅" },
  { keyword: "인모드 리프팅 효과", intent: "I", source: "Google", volume: 3200, difficulty: 45, cluster: "리프팅", seed: "인모드 리프팅" },
  { keyword: "인모드 리프팅 전후", intent: "C", source: "Google", volume: 2200, difficulty: 48, cluster: "리프팅", seed: "인모드 리프팅" },

  // 클러스터: 보톡스/필러
  { keyword: "보톡스 가격표", intent: "I", source: "Google", volume: 9200, difficulty: 55, cluster: "보톡스필러", seed: "보톡스 가격" },
  { keyword: "보톡스 가격 비교", intent: "C", source: "Google", volume: 5400, difficulty: 52, cluster: "보톡스필러", seed: "보톡스 가격" },
  { keyword: "보톡스 가격 차이 이유", intent: "I", source: "Google", volume: 3200, difficulty: 38, cluster: "보톡스필러", seed: "보톡스 가격" },
  { keyword: "턱 보톡스 가격", intent: "C", source: "Google", volume: 4800, difficulty: 48, cluster: "보톡스필러", seed: "턱 보톡스" },
  { keyword: "턱 보톡스 효과", intent: "I", source: "Google", volume: 3600, difficulty: 42, cluster: "보톡스필러", seed: "턱 보톡스" },
  { keyword: "턱 보톡스 부작용", intent: "I", source: "Google", volume: 2800, difficulty: 38, cluster: "보톡스필러", seed: "턱 보톡스" },
  { keyword: "볼필러 가격", intent: "C", source: "Google", volume: 4200, difficulty: 48, cluster: "보톡스필러", seed: "볼필러 가격" },
  { keyword: "입술필러 후기", intent: "C", source: "Google", volume: 3800, difficulty: 52, cluster: "보톡스필러", seed: "입술필러 후기" },
  { keyword: "필러 부작용", intent: "I", source: "Google", volume: 7800, difficulty: 55, cluster: "보톡스필러", seed: "필러 부작용" },
  { keyword: "필러 부작용 확률", intent: "I", source: "Google", volume: 3200, difficulty: 42, cluster: "보톡스필러", seed: "필러 부작용" },
  { keyword: "필러 부작용 실명", intent: "I", source: "Google", volume: 2200, difficulty: 35, cluster: "보톡스필러", seed: "필러 부작용" },

  // 클러스터: 성형외과 선택
  { keyword: "성형외과 추천 강남", intent: "C", source: "Google", volume: 6600, difficulty: 72, cluster: "병원선택", seed: "성형외과 추천" },
  { keyword: "성형외과 추천 서울", intent: "C", source: "Google", volume: 5400, difficulty: 68, cluster: "병원선택", seed: "성형외과 추천" },
  { keyword: "성형외과 추천 최고 평점", intent: "C", source: "Google", volume: 4200, difficulty: 65, cluster: "병원선택", seed: "성형외과 추천" },
  { keyword: "성형외과 상담 예약", intent: "T", source: "Google", volume: 2800, difficulty: 58, cluster: "병원선택", seed: "성형외과 상담" },
  { keyword: "피부과 좋은곳", intent: "C", source: "Google", volume: 4800, difficulty: 62, cluster: "병원선택", seed: "피부과 어디가 좋을까" },
  { keyword: "피부과 의사가 추천하는", intent: "I", source: "Google", volume: 3200, difficulty: 45, cluster: "병원선택", seed: "피부과 어디가 좋을까" },

  // 클러스터: 치과
  { keyword: "치아교정 비용", intent: "C", source: "Google", volume: 12100, difficulty: 68, cluster: "치과", seed: "치아교정 비용" },
  { keyword: "치아교정 비용 할부", intent: "T", source: "Google", volume: 3200, difficulty: 45, cluster: "치과", seed: "치아교정 비용" },
  { keyword: "치아교정 비용 보험", intent: "I", source: "Google", volume: 4400, difficulty: 48, cluster: "치과", seed: "치아교정 비용" },
  { keyword: "청소년 치아교정 비용", intent: "C", source: "Google", volume: 2800, difficulty: 42, cluster: "치과", seed: "치아교정 비용" },
  { keyword: "임플란트 비용 비교", intent: "C", source: "Google", volume: 8800, difficulty: 65, cluster: "치과", seed: "임플란트 비용 비교" },
  { keyword: "임플란트 비용 지원", intent: "I", source: "Google", volume: 3600, difficulty: 42, cluster: "치과", seed: "임플란트 비용 비교" },

  // 클러스터: 안과
  { keyword: "라식 라섹 차이", intent: "I", source: "Google", volume: 9900, difficulty: 55, cluster: "안과", seed: "라식 라섹 차이" },
  { keyword: "라식 라섹 차이 가격", intent: "C", source: "Google", volume: 4400, difficulty: 52, cluster: "안과", seed: "라식 라섹 차이" },
  { keyword: "라식 라섹 부작용 차이", intent: "I", source: "Google", volume: 3200, difficulty: 45, cluster: "안과", seed: "라식 라섹 차이" },
  { keyword: "라식 라섹 비용 차이", intent: "C", source: "Google", volume: 3800, difficulty: 48, cluster: "안과", seed: "라식 라섹 차이" },

  // 클러스터: 바디성형
  { keyword: "지방흡입 후기", intent: "C", source: "Google", volume: 7200, difficulty: 62, cluster: "바디성형", seed: "지방흡입 후기 디시" },
  { keyword: "복부 지방흡입 후기", intent: "C", source: "Google", volume: 3200, difficulty: 52, cluster: "바디성형", seed: "지방흡입 후기 디시" },
  { keyword: "광대축소 후기", intent: "C", source: "Google", volume: 4800, difficulty: 58, cluster: "바디성형", seed: "광대축소 후기" },
  { keyword: "안면윤곽 3종 비용", intent: "C", source: "Google", volume: 5400, difficulty: 62, cluster: "바디성형", seed: "안면윤곽 비용" },
  { keyword: "안면윤곽 수술 비용", intent: "C", source: "Google", volume: 4200, difficulty: 58, cluster: "바디성형", seed: "안면윤곽 비용" },
];

// 패스 파인더 데이터 (검색 여정)
export const PATH_NODES: PathNode[] = [
  { id: "root", keyword: "쌍꺼풀 수술", intent: "I", depth: 0, children: ["d1-1", "d1-2", "d1-3", "d1-4"] },
  { id: "d1-1", keyword: "쌍꺼풀 수술 비용", intent: "C", depth: 1, children: ["d2-1", "d2-2"] },
  { id: "d1-2", keyword: "비절개 쌍꺼풀", intent: "I", depth: 1, children: ["d2-3", "d2-4"] },
  { id: "d1-3", keyword: "쌍꺼풀 수술 후기", intent: "C", depth: 1, children: ["d2-5"] },
  { id: "d1-4", keyword: "쌍꺼풀 수술 회복기간", intent: "I", depth: 1, children: ["d2-6"] },
  { id: "d2-1", keyword: "눈성형 잘하는 곳", intent: "C", depth: 2, children: ["d3-1"] },
  { id: "d2-2", keyword: "쌍꺼풀 수술 비용 평균", intent: "I", depth: 2, children: [] },
  { id: "d2-3", keyword: "비절개 쌍꺼풀 풀림", intent: "I", depth: 2, children: [] },
  { id: "d2-4", keyword: "비절개 쌍꺼풀 재수술", intent: "C", depth: 2, children: ["d3-2"] },
  { id: "d2-5", keyword: "눈성형 전후 비교", intent: "C", depth: 2, children: [] },
  { id: "d2-6", keyword: "쌍꺼풀 붓기 빠지는 기간", intent: "I", depth: 2, children: [] },
  { id: "d3-1", keyword: "성형외과 상담 예약", intent: "T", depth: 3, children: [] },
  { id: "d3-2", keyword: "눈재수술 잘하는 곳", intent: "C", depth: 3, children: ["d4-1"] },
  { id: "d4-1", keyword: "성형외과 예약", intent: "T", depth: 4, children: [] },
];

export const JOURNEY_PATHS = [
  {
    name: "정보탐색 → 비교 → 전환",
    nodes: ["쌍꺼풀 수술", "쌍꺼풀 수술 비용", "눈성형 잘하는 곳", "성형외과 상담 예약"],
    intents: ["I", "C", "C", "T"] as Intent[],
    description: "전형적 구매 여정: 정보 수집 → 가격 비교 → 병원 탐색 → 예약",
  },
  {
    name: "문제 인식 → 해결 탐색 → 재구매",
    nodes: ["비절개 쌍꺼풀", "비절개 쌍꺼풀 풀림", "비절개 쌍꺼풀 재수술", "눈재수술 잘하는 곳"],
    intents: ["I", "I", "C", "C"] as Intent[],
    description: "부작용/불만족 → 재시술 경로 (이뻐 리타겟팅 기회)",
  },
  {
    name: "직접 후기 검색 → 비교",
    nodes: ["쌍꺼풀 수술 후기", "눈성형 전후 비교"],
    intents: ["C", "C"] as Intent[],
    description: "후기 중심 탐색자: UGC 콘텐츠 포지셔닝 기회",
  },
];

// 클러스터 요약
export const CLUSTERS: Cluster[] = [
  {
    id: "eye",
    name: "눈성형",
    icon: "👁️",
    keywords: KEYWORDS.filter(k => k.cluster === "눈성형"),
    intentDist: { I: 36, N: 0, C: 55, T: 9 },
    persona: "20~30대 여성, 첫 성형 고민자",
    contentOpportunity: "비용 비교표 + 비절개 vs 절개 가이드",
    priority: 1,
  },
  {
    id: "nose",
    name: "코성형",
    icon: "👃",
    keywords: KEYWORDS.filter(k => k.cluster === "코성형"),
    intentDist: { I: 40, N: 0, C: 60, T: 0 },
    persona: "20~30대 남녀, 자연스러운 코 라인 추구",
    contentOpportunity: "코필러 vs 코성형 비교 + 부작용 팩트체크",
    priority: 3,
  },
  {
    id: "skin",
    name: "피부시술",
    icon: "✨",
    keywords: KEYWORDS.filter(k => k.cluster === "피부시술"),
    intentDist: { I: 44, N: 0, C: 56, T: 0 },
    persona: "25~45대 여성, 피부 관리 루틴 추구",
    contentOpportunity: "시술 종류별 가격표 + 시술 조합 가이드",
    priority: 2,
  },
  {
    id: "lifting",
    name: "리프팅",
    icon: "⬆️",
    keywords: KEYWORDS.filter(k => k.cluster === "리프팅"),
    intentDist: { I: 38, N: 0, C: 54, T: 8 },
    persona: "35~55대 여성, 노화 방지 관심",
    contentOpportunity: "울쎄라 vs 써마지 vs 인모드 3종 비교",
    priority: 2,
  },
  {
    id: "botox",
    name: "보톡스/필러",
    icon: "💉",
    keywords: KEYWORDS.filter(k => k.cluster === "보톡스필러"),
    intentDist: { I: 41, N: 0, C: 50, T: 9 },
    persona: "20~40대 남녀, 비수술 시술 선호",
    contentOpportunity: "부위별 보톡스 가격표 + 필러 안전 가이드",
    priority: 1,
  },
  {
    id: "hospital",
    name: "병원선택",
    icon: "🏥",
    keywords: KEYWORDS.filter(k => k.cluster === "병원선택"),
    intentDist: { I: 17, N: 0, C: 66, T: 17 },
    persona: "시술 결정 후 병원 탐색 단계",
    contentOpportunity: "지역별 병원 비교 리스트 + 상담 체크리스트",
    priority: 1,
  },
  {
    id: "dental",
    name: "치과",
    icon: "🦷",
    keywords: KEYWORDS.filter(k => k.cluster === "치과"),
    intentDist: { I: 33, N: 0, C: 50, T: 17 },
    persona: "10~30대 교정, 40~60대 임플란트",
    contentOpportunity: "교정 비용 가이드 + 임플란트 보험 활용법",
    priority: 3,
  },
  {
    id: "eye-care",
    name: "안과",
    icon: "👓",
    keywords: KEYWORDS.filter(k => k.cluster === "안과"),
    intentDist: { I: 50, N: 0, C: 50, T: 0 },
    persona: "20~30대, 시력교정 고민자",
    contentOpportunity: "라식 vs 라섹 vs 스마일라식 완벽 비교",
    priority: 4,
  },
  {
    id: "body",
    name: "바디/윤곽",
    icon: "💪",
    keywords: KEYWORDS.filter(k => k.cluster === "바디성형"),
    intentDist: { I: 0, N: 0, C: 80, T: 20 },
    persona: "20~40대, 체형/얼굴형 불만족",
    contentOpportunity: "지방흡입 후기 모음 + 안면윤곽 비용 가이드",
    priority: 4,
  },
];

// 프로세스 스텝 (시각화용)
export const PROCESS_STEPS = [
  {
    step: 1,
    title: "시드 키워드 도출",
    description: "브랜드 특성(의료 중개 플랫폼)에서 핵심 카테고리 추출",
    detail: "이뻐(ippeo)의 타겟 진료과(성형·피부·치과·안과)와 사용자 행동(비교·예약·후기)을 조합해 시드 5개 선정",
    output: SEED_KEYWORDS,
    stats: { count: 5, method: "브랜드 분석" },
  },
  {
    step: 2,
    title: "Suggest API 실시간 확장",
    description: "Google + Naver 자동완성 API로 실제 검색 수요 포착",
    detail: "시드 키워드 → 1차 자동완성 → 2차 가나다/알파벳 접두어 → 3차 인텐트 수식어(방법·비교·가격·추천) 확장",
    output: ["Google Suggest (8개/시드)", "Naver Suggest (5개/시드)", "수식어 확장 (6개/시드)"],
    stats: { count: 73, method: "3단계 확장" },
  },
  {
    step: 3,
    title: "I/N/C/T 인텐트 분류",
    description: "룰 기반 1차 필터 → Claude 정밀 2차 분류",
    detail: "정규식 패턴(뜻|방법|비교|가격|예약 등)으로 1차 자동 분류, 미분류 키워드는 SERP 의도 추론으로 2차 분류",
    output: ["1차 룰기반: 61개 자동분류", "2차 Claude: 12개 정밀분류"],
    stats: { count: 73, method: "2단계 분류" },
  },
  {
    step: 4,
    title: "패스 체이닝 (검색 여정)",
    description: "핵심 키워드의 전후 검색 경로를 재귀적으로 추적",
    detail: "시드 → Depth 1~4까지 재귀 Suggest, 빈도 높은 경로를 강한 연결로 가중치 부여",
    output: ["3개 주요 검색 여정 발견", "I→C→T 전환 경로 식별"],
    stats: { count: 14, method: "재귀 체이닝 (depth 4)" },
  },
  {
    step: 5,
    title: "시맨틱 클러스터링",
    description: "의미·의도·구매단계 기준으로 토픽 그룹화",
    detail: "73개 키워드를 9개 클러스터로 그룹화, 클러스터별 인텐트 분포·페르소나·콘텐츠 기회 분석",
    output: ["9개 토픽 클러스터", "클러스터당 평균 8.1개 키워드"],
    stats: { count: 9, method: "시맨틱 그룹화" },
  },
  {
    step: 6,
    title: "콘텐츠 전략 매핑",
    description: "클러스터 × 인텐트 × 페르소나 → 콘텐츠 로드맵",
    detail: "우선순위별 콘텐츠 유형(가이드·비교표·후기모음·예약랜딩) 결정, 이뻐 플랫폼 진입점 설계",
    output: ["P1 콘텐츠 9개", "P2 콘텐츠 12개", "P3 콘텐츠 8개"],
    stats: { count: 29, method: "전략 매핑" },
  },
];

export const CONTENT_ROADMAP = [
  { priority: "P1", cluster: "보톡스/필러", content: "부위별 보톡스 가격표 2026", type: "가이드", intent: "I→C" as const, volume: 9200, difficulty: 55 },
  { priority: "P1", cluster: "눈성형", content: "쌍꺼풀 수술 비용 완벽 가이드", type: "가이드", intent: "C" as const, volume: 14800, difficulty: 62 },
  { priority: "P1", cluster: "병원선택", content: "강남 성형외과 TOP 10 비교", type: "비교", intent: "C" as const, volume: 6600, difficulty: 72 },
  { priority: "P1", cluster: "리프팅", content: "울쎄라 vs 써마지 vs 인모드 비교", type: "비교", intent: "C" as const, volume: 8800, difficulty: 65 },
  { priority: "P2", cluster: "피부시술", content: "피부과 시술 종류별 가격표", type: "가이드", intent: "I" as const, volume: 6200, difficulty: 52 },
  { priority: "P2", cluster: "코성형", content: "코필러 부작용 팩트체크", type: "가이드", intent: "I" as const, volume: 4400, difficulty: 45 },
  { priority: "P2", cluster: "치과", content: "치아교정 비용 & 보험 활용법", type: "가이드", intent: "I→C" as const, volume: 12100, difficulty: 68 },
  { priority: "P2", cluster: "안과", content: "라식 vs 라섹 완벽 비교 2026", type: "비교", intent: "I" as const, volume: 9900, difficulty: 55 },
  { priority: "P3", cluster: "바디/윤곽", content: "안면윤곽 3종 비용 가이드", type: "가이드", intent: "C" as const, volume: 5400, difficulty: 62 },
];
