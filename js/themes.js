/**
 * js/themes.js
 * 유치원 아이들이 좋아할 6가지 카드 주제(테마) 데이터를 모아둔 파일입니다.
 * 나중에 새로운 그림이나 주제를 추가하고 싶을 때 이 파일만 고치면 됩니다.
 */

export const THEMES = [
  {
    id: 'animals',
    name: '동물 친구들',
    emoji: '🐶',
    description: '귀여운 강아지, 사자, 토끼 친구를 찾아요!',
    // 화면 전체 배경색 (부드러운 그라데이션)
    bgGradient: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 45%, #dcfce7 100%)',
    // 카드 뒷면 색상과 대표 무늬
    cardBackGradient: 'linear-gradient(145deg, #fb923c 0%, #f59e0b 100%)',
    cardBackBorder: '#fff7ed',
    cardBackPattern: '🐾',
    accentColor: '#ea580c',
    items: [
      { id: 'dog', emoji: '🐶', name: '강아지', bg: '#fef3c7' },
      { id: 'cat', emoji: '🐱', name: '고양이', bg: '#fce7f3' },
      { id: 'rabbit', emoji: '🐰', name: '토끼', bg: '#ffe4e6' },
      { id: 'bear', emoji: '🐻', name: '곰', bg: '#ffedd5' },
      { id: 'lion', emoji: '🦁', name: '사자', bg: '#fef08a' },
      { id: 'elephant', emoji: '🐘', name: '코끼리', bg: '#e0f2fe' },
      { id: 'giraffe', emoji: '🦒', name: '기린', bg: '#fef9c3' },
      { id: 'penguin', emoji: '🐧', name: '펭귄', bg: '#dbeafe' },
      { id: 'panda', emoji: '🐼', name: '판다', bg: '#dcfce7' },
      { id: 'fox', emoji: '🦊', name: '여우', bg: '#ffedd5' },
      { id: 'frog', emoji: '🐸', name: '개구리', bg: '#d9f99d' },
      { id: 'chick', emoji: '🐥', name: '병아리', bg: '#fef08a' }
    ]
  },
  {
    id: 'fruits',
    name: '새콤달콤 과일',
    emoji: '🍓',
    description: '맛있는 딸기, 수박, 바나나 짝꿍 찾기!',
    bgGradient: 'linear-gradient(135deg, #ffe4e6 0%, #fecdd3 45%, #fef9c3 100%)',
    cardBackGradient: 'linear-gradient(145deg, #fb7185 0%, #e11d48 100%)',
    cardBackBorder: '#fff1f2',
    cardBackPattern: '🌸',
    accentColor: '#e11d48',
    items: [
      { id: 'strawberry', emoji: '🍓', name: '딸기', bg: '#ffe4e6' },
      { id: 'apple', emoji: '🍎', name: '사과', bg: '#fee2e2' },
      { id: 'banana', emoji: '🍌', name: '바나나', bg: '#fef9c3' },
      { id: 'grape', emoji: '🍇', name: '포도', bg: '#f3e8ff' },
      { id: 'watermelon', emoji: '🍉', name: '수박', bg: '#dcfce7' },
      { id: 'peach', emoji: '🍑', name: '복숭아', bg: '#ffedd5' },
      { id: 'orange', emoji: '🍊', name: '오렌지', bg: '#ffedd5' },
      { id: 'cherry', emoji: '🍒', name: '체리', bg: '#fce7f3' },
      { id: 'pineapple', emoji: '🍍', name: '파인애플', bg: '#fef08a' },
      { id: 'kiwi', emoji: '🥝', name: '키위', bg: '#ecfccb' },
      { id: 'lemon', emoji: '🍋', name: '레몬', bg: '#fef9c3' },
      { id: 'mango', emoji: '🥭', name: '망고', bg: '#fde68a' }
    ]
  },
  {
    id: 'vehicles',
    name: '부릉부릉 탈것',
    emoji: '🚒',
    description: '소방차, 경찰차, 로켓이 슝슝 달려요!',
    bgGradient: 'linear-gradient(135deg, #bae6fd 0%, #e0f2fe 50%, #dbeafe 100%)',
    cardBackGradient: 'linear-gradient(145deg, #38bdf8 0%, #0284c7 100%)',
    cardBackBorder: '#f0f9ff',
    cardBackPattern: '☁️',
    accentColor: '#0284c7',
    items: [
      { id: 'firetruck', emoji: '🚒', name: '소방차', bg: '#fee2e2' },
      { id: 'police', emoji: '🚓', name: '경찰차', bg: '#dbeafe' },
      { id: 'bus', emoji: '🚌', name: '버스', bg: '#fef9c3' },
      { id: 'train', emoji: '🚂', name: '기차', bg: '#e0e7ff' },
      { id: 'airplane', emoji: '✈️', name: '비행기', bg: '#e0f2fe' },
      { id: 'rocket', emoji: '🚀', name: '로켓', bg: '#f3e8ff' },
      { id: 'ship', emoji: '🚢', name: '배', bg: '#cffafe' },
      { id: 'taxi', emoji: '🚕', name: '택시', bg: '#fef08a' },
      { id: 'ambulance', emoji: '🚑', name: '구급차', bg: '#ffe4e6' },
      { id: 'bicycle', emoji: '🚲', name: '자전거', bg: '#dcfce7' },
      { id: 'helicopter', emoji: '🚁', name: '헬리콥터', bg: '#e0f2fe' },
      { id: 'truck', emoji: '🚚', name: '트럭', bg: '#ffedd5' }
    ]
  },
  {
    id: 'snacks',
    name: '달콤한 간식',
    emoji: '🍰',
    description: '케이크, 아이스크림, 도넛이 한가득!',
    bgGradient: 'linear-gradient(135deg, #fae8ff 0%, #fce7f3 50%, #ffedd5 100%)',
    cardBackGradient: 'linear-gradient(145deg, #c084fc 0%, #9333ea 100%)',
    cardBackBorder: '#faf5ff',
    cardBackPattern: '✨',
    accentColor: '#9333ea',
    items: [
      { id: 'cake', emoji: '🍰', name: '케이크', bg: '#fce7f3' },
      { id: 'icecream', emoji: '🍦', name: '아이스크림', bg: '#e0f2fe' },
      { id: 'donut', emoji: '🍩', name: '도넛', bg: '#ffedd5' },
      { id: 'cookie', emoji: '🍪', name: '쿠키', bg: '#fef3c7' },
      { id: 'candy', emoji: '🍬', name: '사탕', bg: '#fae8ff' },
      { id: 'cupcake', emoji: '🧁', name: '컵케이크', bg: '#ffe4e6' },
      { id: 'pudding', emoji: '🍮', name: '푸딩', bg: '#fef9c3' },
      { id: 'chocolate', emoji: '🍫', name: '초콜릿', bg: '#fde68a' },
      { id: 'pizza', emoji: '🍕', name: '피자', bg: '#ffedd5' },
      { id: 'burger', emoji: '🍔', name: '햄버거', bg: '#fef3c7' },
      { id: 'waffle', emoji: '🧇', name: '와플', bg: '#fef08a' },
      { id: 'popcorn', emoji: '🍿', name: '팝콘', bg: '#fee2e2' }
    ]
  },
  {
    id: 'dinoSea',
    name: '공룡과 바다',
    emoji: '🦖',
    description: '멋진 공룡과 헤엄치는 바다 친구들!',
    bgGradient: 'linear-gradient(135deg, #ccfbf1 0%, #d1fae5 50%, #e0f2fe 100%)',
    cardBackGradient: 'linear-gradient(145deg, #34d399 0%, #059669 100%)',
    cardBackBorder: '#ecfdf5',
    cardBackPattern: '🫧',
    accentColor: '#059669',
    items: [
      { id: 'trex', emoji: '🦖', name: '티라노', bg: '#dcfce7' },
      { id: 'brachio', emoji: '🦕', name: '브라키오', bg: '#d1fae5' },
      { id: 'whale', emoji: '🐳', name: '고래', bg: '#dbeafe' },
      { id: 'dolphin', emoji: '🐬', name: '돌고래', bg: '#e0f2fe' },
      { id: 'octopus', emoji: '🐙', name: '문어', bg: '#ffe4e6' },
      { id: 'turtle', emoji: '🐢', name: '거북이', bg: '#ecfccb' },
      { id: 'shark', emoji: '🦈', name: '상어', bg: '#e2e8f0' },
      { id: 'crab', emoji: '🦀', name: '꽃게', bg: '#fee2e2' },
      { id: 'fish', emoji: '🐠', name: '열대어', bg: '#fef3c7' },
      { id: 'jellyfish', emoji: '🪼', name: '해파리', bg: '#f3e8ff' },
      { id: 'shell', emoji: '🐚', name: '조개', bg: '#fce7f3' },
      { id: 'lobster', emoji: '🦞', name: '랍스터', bg: '#ffedd5' }
    ]
  },
  {
    id: 'rainbow',
    name: '무지개 섞어 놀이',
    emoji: '🌈',
    description: '모든 주제가 알록달록 섞여 나와요!',
    bgGradient: 'linear-gradient(135deg, #fce7f3 0%, #fef3c7 33%, #dcfce7 66%, #dbeafe 100%)',
    cardBackGradient: 'linear-gradient(145deg, #f472b6 0%, #fb923c 50%, #38bdf8 100%)',
    cardBackBorder: '#ffffff',
    cardBackPattern: '⭐',
    accentColor: '#db2777',
    // 무지개 주제는 실행할 때 위 5개 주제의 그림을 골고루 섞어서 가져옵니다.
    items: []
  }
];

/**
 * 배열을 무작위로 골고루 섞어주는 함수 (피셔-예이츠 셔플 알고리즘)
 */
export function shuffleArray(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * 선택한 주제(themeId)에서 필요한 쌍 개수(pairCount)만큼 그림 목록을 뽑아줍니다.
 */
export function getThemeById(themeId) {
  return THEMES.find((theme) => theme.id === themeId) || THEMES[0];
}

export function pickItemsForTheme(themeId, pairCount) {
  if (themeId === 'rainbow') {
    // 5개 일반 주제에서 모든 아이템을 모아 무작위로 섞은 뒤 필요한 개수만큼 뽑습니다.
    const pool = THEMES.filter((t) => t.id !== 'rainbow').flatMap((t) => t.items);
    return shuffleArray(pool).slice(0, pairCount);
  }
  const theme = getThemeById(themeId);
  return shuffleArray(theme.items).slice(0, pairCount);
}
