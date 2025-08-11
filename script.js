// TFT 증강 리스트 (이름과 설명 포함)
const augmentList = [
    { name: "9,000볼트", description: "케넨을 획득합니다. 가장 강한 아군 케넨이 원거리 딜러로 변하고 관통하는 표창을 던져 적을 기절시키며 고정 피해를 입힙니다." },
    { name: "가지 뻗기", description: "무작위 상징 1개를 획득합니다." },
    { name: "가지 뻗기+", description: "무작위 상징과 재조합기를 획득합니다. 재조합기로 어떤 아이템이든 다시 만들 수 있습니다." },
    { name: "거대한 거인", description: "현재 및 최대 플레이어 체력이 25 증가합니다. 공동 선택 라운드 시 일찍 움직일 수 있지만 이동 속도가 큰 폭으로 감소합니다." },
    { name: "결과 예측", description: "연승을 4연승으로 설정합니다. 4골드를 획득합니다." },
    { name: "과적", description: "다음 스테이지를 진행하는 동안 대기석이 2개가 됩니다. 이후 조합 아이템 2개를 획득합니다." },
    { name: "국왕시해자", description: "플레이어 대상 전투 승리 후 1골드를 획득합니다. 상대 플레이어의 체력이 더 높았다면, 대신 6골드를 획득합니다." },
    { name: "급매", description: "라운드마다 상점에서 3단계 이하의 무작위 챔피언을 1명 훔칩니다. 1골드를 획득합니다." },
    { name: "끈끈한 우정", description: "하급 챔피언 복제기를 획득합니다. 플레이어 대상 전투를 5회 치른 후 다시 획득합니다. 3단계 이하의 챔피언을 복제할 수 있습니다." },
    { name: "눈에는 눈", description: "아군 챔피언이 15명 사망할 때마다 무작위 조합 아이템 1개를 획득합니다. (최대 3개)" },
    { name: "눈에는 눈+", description: "무작위 조합 아이템 1개를 획득합니다. 아군 챔피언이 16명 사망할 때마다 조합 아이템을 추가로 1개 획득합니다. (최대 2개)" },
    { name: "다 쓸 데가 있다니까 I", description: "아이템을 장착하지 않은 챔피언이 사망하면 50% 확률로 1골드를 떨어뜨립니다." },
    { name: "단결된 의지 I", description: "아군 유닛이 고유 특성이 아닌 전체적으로 활성화된 특성 하나당 1.5%의 공격력과 1.5의 주문력을 획득합니다." },
    { name: "단짝 I", description: "둘이서 고립된 유닛은 전투 시작 시 공격 속도가 12%, 방어력이 12 증가합니다." },
    { name: "대격변 생성기", description: "전장의 챔피언들이 1단계 더 높은 무작위 챔피언으로 영구히 바뀝니다. (최대 5단계) 자석 제거기 2개를 획득합니다." },
    { name: "도둑 무리 I", description: "도적의 장갑 1개를 획득합니다." },
    { name: "도화선 점화", description: "후방 가로 2열에서 전투를 시작한 유닛이 전투 시작 6초 후 총 60의 마나를 나누어 얻습니다." },
    { name: "부스러기", description: "다음 공동 선택 2회에서 선택되지 않은 챔피언 1명과 해당 챔피언이 보유한 아이템을 획득합니다. 1골드를 획득합니다." },
    { name: "부식", description: "전방 가로 2열에 있는 적 챔피언들의 방어력 및 마법 저항력이 2초마다 3 감소합니다." },
    { name: "새로고침 이월", description: "사용하지 않은 증강 새로고침 1회마다 무료 상점 새로고침을 3회 얻습니다. 3골드를 획득합니다." },
    { name: "새로고침의 날 I", description: "무료 상점 새로고침을 11회 얻습니다." },
    { name: "생존자", description: "플레이어 3명이 탈락하면 92골드를 획득합니다." },
    { name: "서열 상승 I", description: "아군이 사망할 때마다 특성을 한 개 이상 공유하는 아군이 주문력을 3, 공격력을 3%, 방어력을 3, 마법 저항력을 3 얻습니다." },
    { name: "수호자 I", description: "전투 시작: 인접한 아군이 있는 유닛이 8초 동안 145의 보호막을 얻습니다. 이 보호막은 중첩됩니다." },
    { name: "수호자의 친구", description: "즉시 무작위 2단계 챔피언을 1명 획득합니다. 레벨 업할 때마다 동일한 챔피언을 1명 획득합니다." },
    { name: "신중한 제작", description: "플레이어 대상 전투를 8번 치른 후 유물 모루를 획득합니다. 모루가 4가지 선택지를 제시합니다. 유물은 고유한 효과를 지닌 강력한 아이템입니다." },
    { name: "아이템 꾸러미 I", description: "무작위 완성 아이템 1개를 획득합니다." },
    { name: "아이템 수집가 I", description: "장착한 아이템 한 종류당 아군이 공격력을 1, 주문력을 1 얻습니다." },
    { name: "연결 불가", description: "1단계 챔피언의 복사본을 1명씩 획득합니다." },
    { name: "완전체", description: "자크를 획득합니다. 가장 강한 아군 자크가 전문가로 변하고 전장을 튕겨 다니며 반경 1칸에 피해를 입힙니다." },
    { name: "운동장의 정의", description: "가렌을 획득합니다. 가장 강한 아군 가렌이 전사로 변하고 더 이상 체력을 회복하지 않지만, 피해량이 증가하며 약한 적을 처형합니다." },
    { name: "위약 효과", description: "아군이 공격 속도를 1% 얻습니다. 8골드를 획득합니다." },
    { name: "위약 효과+", description: "아군이 공격 속도를 1% 얻습니다. 15골드를 획득합니다." },
    { name: "위험한 행보", description: "아군 전략가가 체력을 20 잃지만, 플레이어 대상 전투를 7번 치른 후 30골드를 획득합니다." },
    { name: "유리 대포 I", description: "후방 가로 1열에서 전투를 시작한 유닛이 전투 시작 시 체력이 90%로 조정되지만 피해 증폭을 13% 얻습니다." },
    { name: "유용한 금속", description: "조합 아이템 모루 1개와 4골드를 획득합니다." },
    { name: "은빛 운명", description: "무작위 실버 증강을 얻고 4골드를 획득합니다." },
    { name: "은빛 운명+", description: "무작위 실버 증강을 얻고 8골드를 획득합니다." },
    { name: "은빛 운명++", description: "무작위 실버 증강을 얻고 10골드를 획득합니다." },
    { name: "은수저", description: "10의 경험치를 획득합니다." },
    { name: "일상물", description: "스테이지당 두 번 무작위 챔피언 1명을 획득합니다. 스테이지마다 무작위 챔피언의 단계가 증가합니다. 이 효과는 5단계 챔피언 2명을 획득한 후 종료됩니다." },
    { name: "임무 재시작", description: "전장과 대기석의 모든 아군 챔피언을 제거합니다. 무작위 3단계 2성 챔피언 2명, 2단계 2성 챔피언 3명, 1단계 2성 챔피언 1명을 획득합니다." },
    { name: "입맛대로 고르는 부품", description: "조합 아이템을 얻을 때마다 조합 아이템 모루를 대신 획득합니다. 모루가 4가지 선택지를 제시합니다." },
    { name: "자리 비움", description: "다음 3라운드 동안 아무 행동을 취할 수 없습니다. 이후 20골드를 얻습니다." },
    { name: "재생의 바람 I", description: "전투 시작 10초 후 아군 유닛이 잃은 체력의 40%를 회복합니다." },
    { name: "전리품 I", description: "적 처치 시 25% 확률로 전리품을 획득합니다." },
    { name: "젊음, 광란, 자유", description: "공동 선택 라운드에서 언제나 자유롭게 움직일 수 있습니다. 5골드를 획득합니다." },
    { name: "점심값", description: "적 전략가에게 8의 피해를 입힐 때마다 2골드를 획득합니다." },
    { name: "정교한 공예", description: "완성 아이템을 만들 때마다 새로고침을 2회 얻습니다." },
    { name: "정렬", description: "아군이 전방 2열에서 전투를 시작하는 유닛 하나당 방어력 및 마법 저항력을 2 얻습니다." },
    { name: "조작된 상점+", description: "다음 상점 및 각 4번째 상점이 모두 3단계 챔피언으로 채워집니다. 새로고침을 5회 얻습니다." },
    { name: "종목 분산 투자", description: "1골드를 획득합니다. 라운드마다 활성화된 고유 특성이 아닌 특성 3개당 1골드를 획득합니다." },
    { name: "종목 분산 투자+", description: "4골드를 획득합니다. 라운드마다 활성화된 고유 특성이 아닌 특성 3개당 1골드를 획득합니다." },
    { name: "준비 I", description: "대기석의 챔피언은 라운드마다 영구적으로 30의 체력과 2%의 공격력, 2의 주문력을 얻습니다. 이 효과는 1번으로 시작해 최대 4번까지 중첩됩니다." },
    { name: "준비 운동 I", description: "아군의 공격 속도가 즉시 6% 증가합니다. 매 라운드 종료 후에 효과가 0.5% 추가로 증가합니다." },
    { name: "중심 잡기", description: "전방 가로 1열 중앙에서 전투를 시작하는 아군 챔피언이 피해 증폭을 15%, 최대 체력을 15% 얻습니다." },
    { name: "증강된 힘", description: "다음 증강이 한 단계 높아집니다." },
    { name: "지표면의 거인", description: "말파이트를 획득합니다. 가장 강한 아군 말파이트가 전사로 변하고 공격 속도가 증가합니다. 또한 이제 주변 적에게 돌진해 공중에 띄우며 강력한 피해를 입힙니다." },
    { name: "참는 자에게 복을", description: "라운드마다, 지난 라운드에서 챔피언을 구매하지 않았다면 무료 새로고침을 2회 얻습니다." },
    { name: "커다란 친구 I", description: "체력이 1750 이상인 아군 옆에서 전투를 시작하는 아군 유닛이 내구력을 7% 얻습니다." },
    { name: "판도라의 대기석", description: "라운드가 시작될 때마다 대기석 가장 오른쪽 3명의 챔피언이 동일한 단계의 무작위 챔피언으로 변신합니다. 2골드를 획득합니다." },
    { name: "판도라의 아이템", description: "라운드 시작: 대기석의 아이템이 무작위로 변합니다. 무작위 조합 아이템 1개를 획득합니다." },
    { name: "편식", description: "다른 모든 증강 선택에서 증강 새로고침 횟수를 +3 얻습니다. 7골드를 획득합니다." },
    { name: "하나, 둘, 다섯!", description: "무작위 조합 아이템 1개, 2골드, 무작위 5단계 챔피언 1명을 획득합니다." },
    { name: "하나, 둘, 셋", description: "1단계 챔피언 2명, 2단계 챔피언 2명, 3단계 챔피언 1명을 획득합니다." },
    { name: "협력 I", description: "무작위 조합 아이템 1개, 무작위 3단계 챔피언 2명을 획득합니다." },
    { name: "혼돈의 진화", description: "챔피언의 별 레벨을 올리면 체력 100, 내구력 6%, 주문력 12, 공격력 12%, 공격 속도 10% 중 하나를 부여합니다. 추가 능력치는 중첩됩니다." },
    { name: "회복의 구 I", description: "적이 사망하면 가장 가까운 아군이 체력을 200 회복합니다." },
    { name: "효율적인 소비자", description: "다음 공동 선택 4회 동안 선택한 챔피언의 복사본을 하나 더 획득합니다." },
    { name: "후반 전문가", description: "9레벨에 도달하면 33골드를 획득합니다." },
    { name: "후발 주자", description: "전장 및 대기석에 있는 챔피언을 판매합니다. 무작위 1단계 2성 챔피언 4명을 획득합니다. 다음 3라운드 동안 상점이 비활성화됩니다." },
    { name: "훈련 봇 변환", description: "전장 및 대기석에 있는 모든 챔피언을 잃습니다. 잃은 챔피언 체력 총합의 80%를 지닌 훈련 봇을 획득합니다. 훈련 봇은 스테이지마다 체력을 1000 얻습니다." },
    { name: "휴대용 대격변 생성기", description: "1단계 또는 2단계 챔피언을 한 단계 더 높은 챔피언으로 변신시키는 소모품인 휴대용 대격변 생성기 2개를 획득합니다. 별 레벨은 유지됩니다. 또한 재조합기 2개를 획득합니다." }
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
const openSearchBtn = document.getElementById('openSearch');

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
    
    // 구글 검색 버튼
    openSearchBtn.addEventListener('click', function() {
        if (selectedAugment) {
            openGoogleSearch(selectedAugment);
        }
    });
    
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
            title.textContent = currentAugments[index].name;
            description.textContent = currentAugments[index].description;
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
    selectedAugmentSpan.textContent = augment.name;
    searchResult.classList.remove('hidden');
    
    // 검색 결과로 스크롤
    searchResult.scrollIntoView({ behavior: 'smooth' });
}

// 새 탭에서 구글 검색 열기
function openGoogleSearch(augment) {
    const searchQuery = encodeURIComponent(`TFT ${augment.name} 증강`);
    const googleSearchUrl = `https://www.google.com/search?q=${searchQuery}&hl=ko`;
    window.open(googleSearchUrl, '_blank');
}

// 선택 초기화
function resetSelection() {
    augmentCards.forEach(card => card.classList.remove('selected'));
    selectedAugment = null;
    searchResult.classList.add('hidden');
} 