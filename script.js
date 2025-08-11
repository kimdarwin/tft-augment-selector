// TFT 증강 리스트
const augmentList = [
    "9,000볼트",
    "가지 뻗기",
    "가지 뻗기+",
    "거대한 거인",
    "결과 예측",
    "과적",
    "국왕시해자",
    "급매",
    "끈끈한 우정",
    "눈에는 눈",
    "눈에는 눈+",
    "다 쓸 데가 있다니까 I",
    "단결된 의지 I",
    "단짝 I",
    "대격변 생성기",
    "도둑 무리 I",
    "도화선 점화",
    "부스러기",
    "부식",
    "새로고침 이월",
    "새로고침의 날 I",
    "생존자",
    "서열 상승 I",
    "수호자 I",
    "수호자의 친구",
    "신중한 제작",
    "아이템 꾸러미 I",
    "아이템 수집가 I",
    "연결 불가",
    "완전체",
    "운동장의 정의",
    "위약 효과",
    "위약 효과+",
    "위험한 행보",
    "유리 대포 I",
    "유용한 금속",
    "은빛 운명",
    "은빛 운명+",
    "은빛 운명++",
    "은수저",
    "일상물",
    "임무 재시작",
    "입맛대로 고르는 부품",
    "자리 비움",
    "재생의 바람 I",
    "전리품 I",
    "젊음, 광란, 자유",
    "점심값",
    "정교한 공예",
    "정렬",
    "조작된 상점+",
    "종목 분산 투자",
    "종목 분산 투자+",
    "준비 I",
    "준비 운동 I",
    "중심 잡기",
    "증강된 힘",
    "지표면의 거인",
    "참는 자에게 복을",
    "커다란 친구 I",
    "판도라의 대기석",
    "판도라의 아이템",
    "편식",
    "하나, 둘, 다섯!",
    "하나, 둘, 셋",
    "협력 I",
    "혼돈의 진화",
    "회복의 구 I",
    "효율적인 소비자",
    "후반 전문가",
    "후발 주자",
    "훈련 봇 변환",
    "휴대용 대격변 생성기",
    "2만한 가치",
    "2인조",
    "4단계 한 쌍",
    "4후지원",
    "7의 전설",
    "가늠할 수 없는 악",
    "가시 박힌 갑옷",
    "강한 자가 살아남는다",
    "결투가 문장",
    "계산된 패배",
    "고전압",
    "골렘화",
    "과다치유",
    "관통하는 시각",
    "교원 회의",
    "교환의 장",
    "그랜드 슬램",
    "금빛 운명",
    "금빛 운명+",
    "금속 너클",
    "기다림의 미학",
    "깊어지는 그림자",
    "깨어나는 신의 눈",
    "끈질긴 연구",
    "끝판왕",
    "나 혼자 레벨업",
    "나는 다리",
    "나는 머리",
    "나는 팔",
    "내면의 어둠",
    "눈부신 기교",
    "다이아몬드 손",
    "단짝 II",
    "달빛",
    "더욱 치명적인 모자",
    "도굴꾼 I",
    "돈벼락",
    "돈벼락+",
    "두둑한 새로고침",
    "마법 주사위",
    "마법사 문장",
    "마지막 세이브",
    "맑은 정신",
    "멈추지 않는다",
    "문제가 두 배",
    "미래 지향적 사고",
    "반짝이는 것들",
    "반짝이는 것들+",
    "방랑하는 조련사 I",
    "배부른 주문술사",
    "백댄서",
    "별 수호자 문장",
    "별들의 탄생",
    "보물 사냥",
    "복제",
    "복제 시설",
    "봉쇄자 문장",
    "불장난",
    "불타는 영혼 I",
    "사이버네틱 통신 II",
    "사전 계획",
    "삼인방 I",
    "새로운 도전자",
    "새로운 시대",
    "새로운 시대+",
    "서열 상승 II",
    "선물 꾸러미",
    "선제적 보호",
    "소규모 팀",
    "소울 파이터 문장",
    "수련 I",
    "수완가",
    "수정 갬빗 문장",
    "수호자 II",
    "수호자의 호의",
    "숭고한 희생",
    "슈프림 셀 문장",
    "슬쩍하기",
    "시간 건너뛰기",
    "신동 문장",
    "실컷 울어봐라",
    "쓰레기 청소부",
    "아이템 수집가 II",
    "악령 문장",
    "악의적 수익 창출",
    "어수선한 마음",
    "엄청나게 이로운 효과!",
    "영웅 꾸러미",
    "영웅 꾸러미+",
    "영웅 꾸러미++",
    "영웅 입문",
    "영원한 브론즈 I",
    "오오라 축적",
    "완벽한 적응",
    "왕관의 무게",
    "왕관의 의지",
    "요리용 냄비",
    "요새 문장",
    "우정의 힘",
    "우주 캠프",
    "울부짖는 돌풍",
    "유리 대포 II",
    "유리한 조건",
    "유성",
    "의자를 집어던지세요!",
    "이단아 문장",
    "이단적 우위",
    "이중 기술",
    "작은 친구들",
    "재빠른 무장",
    "재빠른 무장+",
    "재활용 쓰레기통",
    "재활용 쓰레기통+",
    "적을 알라",
    "적응형 스타일",
    "전리품 II",
    "전쟁기계 문장",
    "전투사관학교 문장",
    "전학생",
    "점수판 등반가",
    "정밀 사격",
    "정상을 노려라!",
    "정신 결속",
    "조용한 사직",
    "종을 울려라",
    "주인공 버프",
    "준비 II",
    "준비 운동 II",
    "창의 의지",
    "책략가 문장",
    "처형자 문장",
    "철퇴의 의지",
    "초능력 대장간",
    "초월",
    "최고의 스승",
    "출정",
    "치명적인 칼날",
    "커다란 친구 II",
    "큰 꾸러미",
    "탈출 속도",
    "태양불꽃판",
    "테슬라 코일",
    "토너먼트의 거인",
    "토너먼트의 인기 스타",
    "투자 전략 I",
    "특별 맞춤 설정",
    "파이트 머니",
    "판도라의 아이템 II",
    "포탑 방어",
    "폭발적인 성장",
    "폭발적인 성장+",
    "프로레슬러 문장",
    "피의 격노",
    "하나 더!",
    "하나 더!+",
    "학급 회장",
    "헤비급 문장",
    "황금 단두대",
    "황금 더미",
    "황금빛 퀘스트",
    "황혼 강습",
    "회복의 구 II",
    "휴대용 대장간",
    "흡혈의 활력",
    "희생양",
    "9개의 목숨",
    "간이 대장간",
    "결투가 머리띠",
    "결투가 왕관",
    "고귀한 모험",
    "극진한 헌신",
    "급식소",
    "기다림의 미학 II",
    "꼬꼬마 거인",
    "꼬꼬마 거인+",
    "나는 머리",
    "넘치는 대검",
    "넘치는 지팡이",
    "넘치는 허리띠",
    "대관식",
    "도굴꾼 II",
    "레벨 업!",
    "마법사 머리띠",
    "마법사 왕관",
    "무한한 힘",
    "방랑하는 조련사 II",
    "별 수호자 머리띠",
    "별 수호자 왕관",
    "봉쇄자 머리띠",
    "봉쇄자 왕관",
    "불타는 영혼 II",
    "붉고 푸른 효과",
    "빌붙기",
    "빛비늘 정수",
    "사이버네틱 통신 III",
    "삼인방 II",
    "생일 선물",
    "소울 파이터 머리띠",
    "소울 파이터 왕관",
    "속임수 잔치",
    "수련 II",
    "수정 갬빗 머리띠",
    "수정 갬빗 왕관",
    "수호자의 선택",
    "슈프림 셀 머리띠",
    "슈프림 셀 왕관",
    "신동 머리띠",
    "신동 왕관",
    "악령 머리띠",
    "악령 왕관",
    "양보다 질",
    "영원한 브론즈 II",
    "예상된 예상 밖의 결과",
    "요새 머리띠",
    "요새 왕관",
    "유연함",
    "응당한 대가",
    "이단아 머리띠",
    "이단아 왕관",
    "이세계",
    "입문용 키트",
    "장기 투자",
    "저격수 머리띠",
    "저격수 왕관",
    "전략가의 주방",
    "전리품 III",
    "전쟁기계 머리띠",
    "전쟁기계 왕관",
    "전투사관학교 머리띠",
    "전투사관학교 왕관",
    "주사위 던지기",
    "주인공",
    "준비 운동 III",
    "진형 유지",
    "찬란한 유물",
    "찬란한 재조정기",
    "책략가 머리띠",
    "책략가 왕관",
    "처형자 머리띠",
    "처형자 왕관",
    "최대치",
    "최후의 초월",
    "출세가도",
    "친구 만들기!",
    "투자 전략 II",
    "투자+",
    "투자++",
    "파묻힌 보물 III",
    "판도라의 아이템 III",
    "프로레슬러 머리띠",
    "프로레슬러 왕관",
    "프리즘 공급",
    "프리즘 운명",
    "프리즘 티켓",
    "행운의 장갑",
    "행운의 장갑+",
    "헤비급 머리띠",
    "헤비급 왕관",
    "헤지 펀드",
    "혼돈의 부름",
    "황금 알",
    "흥청망청"
];

// 전역 변수
let currentAugments = [];
let selectedAugment = null;

// DOM 요소들
const augmentCards = document.querySelectorAll('.augment-card');
const newAugmentsBtn = document.getElementById('newAugments');
const resetSelectionBtn = document.getElementById('resetSelection');
const searchResult = document.getElementById('searchResult');
const selectedAugmentSpan = document.getElementById('selectedAugment');
const googleSearchIframe = document.getElementById('googleSearch');

// 초기화
document.addEventListener('DOMContentLoaded', function() {
    generateNewAugments();
    setupEventListeners();
});

// 이벤트 리스너 설정
function setupEventListeners() {
    // 새로운 증강 버튼
    newAugmentsBtn.addEventListener('click', function() {
        generateNewAugments();
        resetSelection();
    });
    
    // 선택 초기화 버튼
    resetSelectionBtn.addEventListener('click', resetSelection);
    
    // 증강 카드 클릭 이벤트
    augmentCards.forEach((card, index) => {
        card.addEventListener('click', function() {
            selectAugment(index);
        });
    });
}

// 새로운 증강 3개 생성
function generateNewAugments() {
    currentAugments = [];
    const shuffled = [...augmentList].sort(() => 0.5 - Math.random());
    
    for (let i = 0; i < 3; i++) {
        currentAugments.push(shuffled[i]);
    }
    
    updateAugmentDisplay();
}

// 증강 표시 업데이트
function updateAugmentDisplay() {
    augmentCards.forEach((card, index) => {
        const content = card.querySelector('.augment-content');
        const title = content.querySelector('h3');
        const description = content.querySelector('p');
        
        if (currentAugments[index]) {
            title.textContent = `증강 ${index + 1}`;
            description.textContent = currentAugments[index];
        } else {
            title.textContent = `증강 ${index + 1}`;
            description.textContent = '증강을 선택하세요';
        }
    });
}

// 증강 선택
function selectAugment(index) {
    if (!currentAugments[index]) return;
    
    // 이전 선택 해제
    augmentCards.forEach(card => card.classList.remove('selected'));
    
    // 새로운 선택
    augmentCards[index].classList.add('selected');
    selectedAugment = currentAugments[index];
    
    // 구글 검색 결과 표시
    showGoogleSearch(selectedAugment);
}

// 구글 검색 결과 표시
function showGoogleSearch(augment) {
    selectedAugmentSpan.textContent = augment;
    
    // 구글 검색 URL 생성 (한국어로 검색)
    const searchQuery = encodeURIComponent(`TFT ${augment} 증강`);
    const googleSearchUrl = `https://www.google.com/search?q=${searchQuery}&hl=ko`;
    
    googleSearchIframe.src = googleSearchUrl;
    searchResult.classList.remove('hidden');
    
    // 검색 결과로 스크롤
    searchResult.scrollIntoView({ behavior: 'smooth' });
}

// 선택 초기화
function resetSelection() {
    augmentCards.forEach(card => card.classList.remove('selected'));
    selectedAugment = null;
    searchResult.classList.add('hidden');
    googleSearchIframe.src = '';
} 