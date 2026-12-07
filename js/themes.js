/**
 * js/themes.js
 * 유치원 아이들이 좋아할 6가지 카드 주제(테마) 데이터를 모아둔 파일입니다.
 * 솜사탕 팔레트(#FFD6E0, #FFEFCF, #C1E7E3, #B8C0FF)에 맞춘 파스텔 색상으로 통일되어 있습니다.
 */

export const THEMES = [
  {
    id: 'animals',
    name: '동물 친구들',
    emoji: '🐶',
    description: '귀여운 강아지, 사자, 토끼 친구를 찾아요!',
    // 화면 전체 배경색 (솜사탕 크림~핑크~민트 그라데이션)
    bgGradient: 'linear-gradient(135deg, #FFEFCF 0%, #FFD6E0 55%, #C1E7E3 100%)',
    // 카드 뒷면 색상과 대표 무늬
    cardBackGradient: 'linear-gradient(145deg, #FFD6E0 0%, #B8C0FF 100%)',
    cardBackBorder: '#FFFFFF',
    cardBackPattern: '🐾',
    accentColor: '#3B469B',
    items: [
      { id: 'dog', emoji: '🐶', name: '강아지', bg: '#FFEFCF' },
      { id: 'cat', emoji: '🐱', name: '고양이', bg: '#FFD6E0' },
      { id: 'rabbit', emoji: '🐰', name: '토끼', bg: '#FFE6EE' },
      { id: 'bear', emoji: '🐻', name: '곰', bg: '#FFEFCF' },
      { id: 'lion', emoji: '🦁', name: '사자', bg: '#FFF5DB' },
      { id: 'elephant', emoji: '🐘', name: '코끼리', bg: '#C1E7E3' },
      { id: 'giraffe', emoji: '🦒', name: '기린', bg: '#FFEFCF' },
      { id: 'penguin', emoji: '🐧', name: '펭귄', bg: '#E7EAFF' },
      { id: 'panda', emoji: '🐼', name: '판다', bg: '#C1E7E3' },
      { id: 'fox', emoji: '🦊', name: '여우', bg: '#FFD6E0' },
      { id: 'frog', emoji: '🐸', name: '개구리', bg: '#C1E7E3' },
      { id: 'chick', emoji: '🐥', name: '병아리', bg: '#FFEFCF' }
    ]
  },
  {
    id: 'fruits',
    name: '새콤달콤 과일',
    emoji: '🍓',
    description: '맛있는 딸기, 수박, 바나나 짝꿍 찾기!',
    bgGradient: 'linear-gradient(135deg, #FFD6E0 0%, #FFEFCF 55%, #C1E7E3 100%)',
    cardBackGradient: 'linear-gradient(145deg, #FFD6E0 0%, #FFEFCF 100%)',
    cardBackBorder: '#FFFFFF',
    cardBackPattern: '🌸',
    accentColor: '#9D2750',
    items: [
      { id: 'strawberry', emoji: '🍓', name: '딸기', bg: '#FFD6E0' },
      { id: 'apple', emoji: '🍎', name: '사과', bg: '#FFE6EE' },
      { id: 'banana', emoji: '🍌', name: '바나나', bg: '#FFEFCF' },
      { id: 'grape', emoji: '🍇', name: '포도', bg: '#B8C0FF' },
      { id: 'watermelon', emoji: '🍉', name: '수박', bg: '#C1E7E3' },
      { id: 'peach', emoji: '🍑', name: '복숭아', bg: '#FFD6E0' },
      { id: 'orange', emoji: '🍊', name: '오렌지', bg: '#FFEFCF' },
      { id: 'cherry', emoji: '🍒', name: '체리', bg: '#FFD6E0' },
      { id: 'pineapple', emoji: '🍍', name: '파인애플', bg: '#FFEFCF' },
      { id: 'kiwi', emoji: '🥝', name: '키위', bg: '#C1E7E3' },
      { id: 'lemon', emoji: '🍋', name: '레몬', bg: '#FFEFCF' },
      { id: 'mango', emoji: '🥭', name: '망고', bg: '#FFF5DB' }
    ]
  },
  {
    id: 'vehicles',
    name: '부릉부릉 탈것',
    emoji: '🚒',
    description: '소방차, 경찰차, 로켓이 슝슝 달려요!',
    bgGradient: 'linear-gradient(135deg, #C1E7E3 0%, #FFEFCF 50%, #B8C0FF 100%)',
    cardBackGradient: 'linear-gradient(145deg, #C1E7E3 0%, #B8C0FF 100%)',
    cardBackBorder: '#FFFFFF',
    cardBackPattern: '☁️',
    accentColor: '#185F5A',
    items: [
      { id: 'firetruck', emoji: '🚒', name: '소방차', bg: '#FFD6E0' },
      { id: 'police', emoji: '🚓', name: '경찰차', bg: '#B8C0FF' },
      { id: 'bus', emoji: '🚌', name: '버스', bg: '#FFEFCF' },
      { id: 'train', emoji: '🚂', name: '기차', bg: '#E7EAFF' },
      { id: 'airplane', emoji: '✈️', name: '비행기', bg: '#C1E7E3' },
      { id: 'rocket', emoji: '🚀', name: '로켓', bg: '#B8C0FF' },
      { id: 'ship', emoji: '🚢', name: '배', bg: '#C1E7E3' },
      { id: 'taxi', emoji: '🚕', name: '택시', bg: '#FFEFCF' },
      { id: 'ambulance', emoji: '🚑', name: '구급차', bg: '#FFD6E0' },
      { id: 'bicycle', emoji: '🚲', name: '자전거', bg: '#C1E7E3' },
      { id: 'helicopter', emoji: '🚁', name: '헬리콥터', bg: '#E7EAFF' },
      { id: 'truck', emoji: '🚚', name: '트럭', bg: '#FFEFCF' }
    ]
  },
  {
    id: 'snacks',
    name: '달콤한 간식',
    emoji: '🍰',
    description: '케이크, 아이스크림, 도넛이 한가득!',
    bgGradient: 'linear-gradient(135deg, #B8C0FF 0%, #FFD6E0 52%, #FFEFCF 100%)',
    cardBackGradient: 'linear-gradient(145deg, #B8C0FF 0%, #FFD6E0 100%)',
    cardBackBorder: '#FFFFFF',
    cardBackPattern: '✨',
    accentColor: '#5B3E96',
    items: [
      { id: 'cake', emoji: '🍰', name: '케이크', bg: '#FFD6E0' },
      { id: 'icecream', emoji: '🍦', name: '아이스크림', bg: '#C1E7E3' },
      { id: 'donut', emoji: '🍩', name: '도넛', bg: '#FFEFCF' },
      { id: 'cookie', emoji: '🍪', name: '쿠키', bg: '#FFEFCF' },
      { id: 'candy', emoji: '🍬', name: '사탕', bg: '#B8C0FF' },
      { id: 'cupcake', emoji: '🧁', name: '컵케이크', bg: '#FFD6E0' },
      { id: 'pudding', emoji: '🍮', name: '푸딩', bg: '#FFEFCF' },
      { id: 'chocolate', emoji: '🍫', name: '초콜릿', bg: '#E7EAFF' },
      { id: 'pizza', emoji: '🍕', name: '피자', bg: '#FFEFCF' },
      { id: 'burger', emoji: '🍔', name: '햄버거', bg: '#FFF5DB' },
      { id: 'waffle', emoji: '🧇', name: '와플', bg: '#FFEFCF' },
      { id: 'popcorn', emoji: '🍿', name: '팝콘', bg: '#FFD6E0' }
    ]
  },
  {
    id: 'dinoSea',
    name: '공룡과 바다',
    emoji: '🦖',
    description: '멋진 공룡과 헤엄치는 바다 친구들!',
    bgGradient: 'linear-gradient(135deg, #C1E7E3 0%, #E7EAFF 50%, #FFEFCF 100%)',
    cardBackGradient: 'linear-gradient(145deg, #C1E7E3 0%, #FFEFCF 100%)',
    cardBackBorder: '#FFFFFF',
    cardBackPattern: '🫧',
    accentColor: '#245B7A',
    items: [
      { id: 'trex', emoji: '🦖', name: '티라노', bg: '#C1E7E3' },
      { id: 'brachio', emoji: '🦕', name: '브라키오', bg: '#C1E7E3' },
      { id: 'whale', emoji: '🐳', name: '고래', bg: '#B8C0FF' },
      { id: 'dolphin', emoji: '🐬', name: '돌고래', bg: '#C1E7E3' },
      { id: 'octopus', emoji: '🐙', name: '문어', bg: '#FFD6E0' },
      { id: 'turtle', emoji: '🐢', name: '거북이', bg: '#C1E7E3' },
      { id: 'shark', emoji: '🦈', name: '상어', bg: '#E7EAFF' },
      { id: 'crab', emoji: '🦀', name: '꽃게', bg: '#FFD6E0' },
      { id: 'fish', emoji: '🐠', name: '열대어', bg: '#FFEFCF' },
      { id: 'jellyfish', emoji: '🪼', name: '해파리', bg: '#B8C0FF' },
      { id: 'shell', emoji: '🐚', name: '조개', bg: '#FFD6E0' },
      { id: 'lobster', emoji: '🦞', name: '랍스터', bg: '#FFEFCF' }
    ]
  },
  {
    id: 'rainbow',
    name: '무지개 섞어 놀이',
    emoji: '🌈',
    description: '모든 주제가 알록달록 섞여 나와요!',
    bgGradient: 'linear-gradient(135deg, #FFD6E0 0%, #FFEFCF 34%, #C1E7E3 68%, #B8C0FF 100%)',
    cardBackGradient: 'linear-gradient(145deg, #FFD6E0 0%, #FFEFCF 35%, #C1E7E3 70%, #B8C0FF 100%)',
    cardBackBorder: '#FFFFFF',
    cardBackPattern: '⭐',
    accentColor: '#7B2F6E',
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
