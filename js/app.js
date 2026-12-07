/**
 * js/app.js
 * 「짝꿍 톡톡! 메모리 놀이」의 전체 화면 전환과 카드 게임 규칙을 담당하는 메인 파일입니다.
 */

import { THEMES, getThemeById, pickItemsForTheme, shuffleArray } from './themes.js';
import { soundManager } from './sound.js';
import { confettiManager } from './confetti.js';

/**
 * 난이도 설정표입니다.
 * 전자칠판 가로 화면에 가장 예쁘게 들어가도록 가로(cols) × 세로(rows) 칸 수를 맞추었습니다.
 */
const DIFFICULTIES = {
  easy: { id: 'easy', label: '🌱 쉬워요', sub: '6장 (3쌍)', pairs: 3, cols: 3, rows: 2 },
  normal: { id: 'normal', label: '🌼 재밌어요', sub: '12장 (6쌍)', pairs: 6, cols: 4, rows: 3 },
  hard: { id: 'hard', label: '🌟 도전해요', sub: '16장 (8쌍)', pairs: 8, cols: 4, rows: 4 }
};

/** 게임의 현재 상태를 모두 담아두는 객체입니다. */
const state = {
  themeId: 'animals',   // 선택한 주제
  difficulty: 'normal', // 선택한 난이도 ('easy' | 'normal' | 'hard')
  mode: 'coop',         // 놀이 방식 ('coop': 다 함께, 'versus': 파랑팀 vs 분홍팀)
  showLabels: true,     // 카드 아래 한글 이름 보이기 여부
  cards: [],            // 현재 판에 놓인 카드 배열
  flippedIndices: [],   // 지금 열어둔 카드 번호(최대 2장)
  isLocked: false,      // 두 장을 비교하거나 엿보는 동안 다른 카드 터치 막기
  isPeeking: false,     // 잠깐 엿보기 진행 중인지 여부
  moves: 0,             // 뒤집어 본 횟수
  matchedPairs: 0,      // 찾은 짝 개수
  combo: 0,             // 연속 성공 횟수
  currentTeam: 'blue',  // 팀 대결일 때 현재 차례 ('blue' | 'pink')
  scores: { blue: 0, pink: 0 }, // 팀 대결 점수
  peekTimerId: null,
  mismatchTimerId: null
};

/** 자주 쓰는 HTML 요소들을 미리 찾아둡니다. */
const el = {
  homeScreen: document.getElementById('homeScreen'),
  gameScreen: document.getElementById('gameScreen'),
  themeGrid: document.getElementById('themeGrid'),
  difficultyGroup: document.getElementById('difficultyGroup'),
  modeGroup: document.getElementById('modeGroup'),
  startGameBtn: document.getElementById('startGameBtn'),

  homeBtn: document.getElementById('homeBtn'),
  hudThemeBadge: document.getElementById('hudThemeBadge'),
  hudCoopStats: document.getElementById('hudCoopStats'),
  hudPairCount: document.getElementById('hudPairCount'),
  hudMoveCount: document.getElementById('hudMoveCount'),
  hudVersusStats: document.getElementById('hudVersusStats'),
  blueScoreBox: document.getElementById('blueScoreBox'),
  pinkScoreBox: document.getElementById('pinkScoreBox'),
  blueScoreVal: document.getElementById('blueScoreVal'),
  pinkScoreVal: document.getElementById('pinkScoreVal'),
  turnBanner: document.getElementById('turnBanner'),

  peekBtn: document.getElementById('peekBtn'),
  labelToggleBtn: document.getElementById('labelToggleBtn'),
  ttsToggleBtn: document.getElementById('ttsToggleBtn'),
  soundToggleBtn: document.getElementById('soundToggleBtn'),
  restartBtn: document.getElementById('restartBtn'),

  cardBoard: document.getElementById('cardBoard'),
  cheerToast: document.getElementById('cheerToast'),

  winModal: document.getElementById('winModal'),
  winEmoji: document.getElementById('winEmoji'),
  winTitle: document.getElementById('winTitle'),
  winDesc: document.getElementById('winDesc'),
  winSummary: document.getElementById('winSummary'),
  playAgainBtn: document.getElementById('playAgainBtn'),
  chooseThemeBtn: document.getElementById('chooseThemeBtn'),
  confettiCanvas: document.getElementById('confettiCanvas')
};

/**
 * 시작 화면의 6가지 주제 카드를 화면에 그려줍니다.
 */
function renderThemeCards() {
  el.themeGrid.innerHTML = '';
  THEMES.forEach((theme) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `theme-card ${state.themeId === theme.id ? 'is-selected' : ''}`;
    btn.style.setProperty('--theme-accent', theme.accentColor);
    btn.style.setProperty('--theme-back', theme.cardBackGradient);
    btn.dataset.themeId = theme.id;

    // 주제 대표 미리보기 이모지 3개를 살짝 보여줍니다.
    const previewEmojis =
      theme.id === 'rainbow'
        ? ['🐶', '🍓', '🚀']
        : theme.items.slice(0, 3).map((item) => item.emoji);

    btn.innerHTML = `
      <div class="theme-card-top">
        <span class="theme-main-emoji">${theme.emoji}</span>
        <div class="theme-preview-dots">
          ${previewEmojis.map((em) => `<span>${em}</span>`).join('')}
        </div>
      </div>
      <div class="theme-card-name">${theme.name}</div>
      <div class="theme-card-desc">${theme.description}</div>
      <div class="theme-selected-mark">선택됨 ✓</div>
    `;

    btn.addEventListener('click', () => {
      soundManager.playClick();
      state.themeId = theme.id;
      applyThemeBackground(theme.id);
      renderThemeCards();
    });

    el.themeGrid.appendChild(btn);
  });
}

/** 선택한 주제에 맞춰 화면 전체 배경색을 부드럽게 바꿉니다. */
function applyThemeBackground(themeId) {
  const theme = getThemeById(themeId);
  document.body.style.background = theme.bgGradient;
}

/** 난이도 버튼과 놀이 모드 버튼의 선택 표시를 업데이트합니다. */
function syncHomeOptionButtons() {
  el.difficultyGroup.querySelectorAll('.option-pill').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.difficulty === state.difficulty);
  });
  el.modeGroup.querySelectorAll('.option-pill').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.mode === state.mode);
  });
}

/** 화면 상단(HUD)의 점수와 안내 문구를 최신 상태로 업데이트합니다. */
function updateHud() {
  const theme = getThemeById(state.themeId);
  const diff = DIFFICULTIES[state.difficulty];
  el.hudThemeBadge.textContent = `${theme.emoji} ${theme.name}`;

  if (state.mode === 'coop') {
    el.hudCoopStats.classList.remove('hidden');
    el.hudVersusStats.classList.add('hidden');
    el.hudPairCount.textContent = `${state.matchedPairs} / ${diff.pairs}쌍`;
    el.hudMoveCount.textContent = `${state.moves}번`;
  } else {
    el.hudCoopStats.classList.add('hidden');
    el.hudVersusStats.classList.remove('hidden');
    el.blueScoreVal.textContent = `${state.scores.blue}점`;
    el.pinkScoreVal.textContent = `${state.scores.pink}점`;
    el.blueScoreBox.classList.toggle('is-turn', state.currentTeam === 'blue');
    el.pinkScoreBox.classList.toggle('is-turn', state.currentTeam === 'pink');

    if (state.currentTeam === 'blue') {
      el.turnBanner.textContent = '💙 파랑팀 차례!';
      el.turnBanner.className = 'turn-banner team-blue';
    } else {
      el.turnBanner.textContent = '💖 분홍팀 차례!';
      el.turnBanner.className = 'turn-banner team-pink';
    }
  }

  // 선생님 도구 버튼 상태 표시
  el.labelToggleBtn.classList.toggle('is-on', state.showLabels);
  el.labelToggleBtn.textContent = state.showLabels ? '가 한글 ON' : '가 한글 OFF';

  el.ttsToggleBtn.classList.toggle('is-on', soundManager.ttsEnabled);
  el.ttsToggleBtn.textContent = soundManager.ttsEnabled ? '🗣️ 음성 ON' : '🗣️ 음성 OFF';

  el.soundToggleBtn.classList.toggle('is-on', soundManager.soundEnabled);
  el.soundToggleBtn.textContent = soundManager.soundEnabled ? '🔊 소리 ON' : '🔇 소리 OFF';
}

/** 화면 가운데에 잠깐 나타났다 사라지는 응원 배너를 띄웁니다. */
let toastTimerId = null;
function showCheerToast(message, variant = 'good') {
  clearTimeout(toastTimerId);
  el.cheerToast.textContent = message;
  el.cheerToast.className = `cheer-toast is-visible is-${variant}`;
  toastTimerId = setTimeout(() => {
    el.cheerToast.classList.remove('is-visible');
  }, 1450);
}

/**
 * 선택한 주제와 난이도로 새 카드 판을 만듭니다.
 */
function startNewGame() {
  clearPendingTimers();
  soundManager.stopSpeech();
  confettiManager.stop();
  el.winModal.classList.add('hidden');

  const theme = getThemeById(state.themeId);
  const diff = DIFFICULTIES[state.difficulty];
  applyThemeBackground(state.themeId);

  // 주제에서 필요한 쌍만큼 그림을 뽑은 뒤, 똑같은 그림 2장씩 만들어 섞습니다.
  const picked = pickItemsForTheme(state.themeId, diff.pairs);
  const deck = shuffleArray([...picked, ...picked]).map((item, idx) => ({
    uid: idx,
    number: idx + 1, // 전자칠판에서 아이들이 번호로 말할 수 있도록 1번부터 번호를 붙입니다.
    itemId: item.id,
    emoji: item.emoji,
    name: item.name,
    bg: item.bg,
    flipped: false,
    matched: false,
    matchedBy: null // 팀 대결일 때 'blue' 또는 'pink'
  }));

  state.cards = deck;
  state.flippedIndices = [];
  state.isLocked = false;
  state.isPeeking = false;
  state.moves = 0;
  state.matchedPairs = 0;
  state.combo = 0;
  state.currentTeam = 'blue';
  state.scores = { blue: 0, pink: 0 };

  // 화면 전환: 홈 화면 숨기고 게임 화면 보이기
  el.homeScreen.classList.add('hidden');
  el.gameScreen.classList.remove('hidden');

  // 카드 보드 칸 수(가로/세로) 지정
  el.cardBoard.style.setProperty('--cols', String(diff.cols));
  el.cardBoard.style.setProperty('--rows', String(diff.rows));
  el.cardBoard.dataset.difficulty = state.difficulty;
  el.cardBoard.style.setProperty('--card-back-bg', theme.cardBackGradient);
  el.cardBoard.style.setProperty('--card-back-border', theme.cardBackBorder);

  renderBoard();
  updateHud();

  showCheerToast(`${theme.emoji} ${theme.name} 시작!`, 'info');
}

/** 진행 중이던 타이머(엿보기/오답 닫기)를 안전하게 정리합니다. */
function clearPendingTimers() {
  if (state.peekTimerId) {
    clearTimeout(state.peekTimerId);
    state.peekTimerId = null;
  }
  if (state.mismatchTimerId) {
    clearTimeout(state.mismatchTimerId);
    state.mismatchTimerId = null;
  }
}

/**
 * 카드 보드(HTML)를 그립니다.
 */
function renderBoard() {
  const theme = getThemeById(state.themeId);
  el.cardBoard.innerHTML = '';

  state.cards.forEach((card, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'memory-card';
    button.dataset.index = String(index);
    button.setAttribute('aria-label', `${card.number}번 카드`);

    button.innerHTML = `
      <div class="card-inner">
        <div class="card-face card-back">
          <span class="card-number-badge">${card.number}</span>
          <span class="card-back-pattern">${theme.cardBackPattern}</span>
          <span class="card-back-hint">톡!</span>
        </div>
        <div class="card-face card-front" style="--item-bg: ${card.bg};">
          <span class="card-front-number">${card.number}</span>
          <span class="card-team-badge hidden"></span>
          <div class="card-emoji-circle">
            <span class="card-emoji">${card.emoji}</span>
          </div>
          <span class="card-label ${state.showLabels ? '' : 'hidden'}">${card.name}</span>
        </div>
      </div>
    `;

    button.addEventListener('click', () => handleCardTap(index));
    el.cardBoard.appendChild(button);
  });
}

/** 특정 카드의 화면 표시 상태(뒤집힘/맞춤 완료)만 빠르게 반영합니다. */
function syncCardElement(index) {
  const card = state.cards[index];
  const cardEl = el.cardBoard.children[index];
  if (!card || !cardEl) return;

  cardEl.classList.toggle('is-flipped', card.flipped || card.matched);
  cardEl.classList.toggle('is-matched', card.matched);

  const badge = cardEl.querySelector('.card-team-badge');
  if (badge) {
    if (card.matched && card.matchedBy) {
      badge.classList.remove('hidden', 'team-blue', 'team-pink');
      badge.classList.add(card.matchedBy === 'blue' ? 'team-blue' : 'team-pink');
      badge.textContent = card.matchedBy === 'blue' ? '💙' : '💖';
    } else {
      badge.classList.add('hidden');
    }
  }
}

/** 모든 카드의 한글 이름 보이기/숨기기를 반영합니다. */
function syncAllCardLabels() {
  el.cardBoard.querySelectorAll('.card-label').forEach((labelEl) => {
    labelEl.classList.toggle('hidden', !state.showLabels);
  });
}

/**
 * 아이가 전자칠판에서 카드를 터치했을 때 실행되는 핵심 함수입니다.
 */
function handleCardTap(index) {
  if (state.isLocked || state.isPeeking) return;

  const card = state.cards[index];
  if (!card || card.flipped || card.matched) return;

  // 카드를 앞면으로 뒤집습니다.
  card.flipped = true;
  state.flippedIndices.push(index);
  syncCardElement(index);
  soundManager.playFlip();

  // 첫 번째 카드만 연 상태라면 그림 이름을 읽어주고 두 번째 카드를 기다립니다.
  if (state.flippedIndices.length === 1) {
    soundManager.speakWord(card.itemId, card.name);
    return;
  }

  // 두 번째 카드까지 열었으면 비교를 시작합니다.
  state.moves += 1;
  state.isLocked = true;
  const [firstIdx, secondIdx] = state.flippedIndices;
  const firstCard = state.cards[firstIdx];
  const secondCard = state.cards[secondIdx];

  if (firstCard.itemId === secondCard.itemId) {
    // 짝을 맞췄을 때!
    firstCard.matched = true;
    secondCard.matched = true;
    state.matchedPairs += 1;
    state.combo += 1;

    if (state.mode === 'versus') {
      firstCard.matchedBy = state.currentTeam;
      secondCard.matchedBy = state.currentTeam;
      state.scores[state.currentTeam] += 1;
    }

    syncCardElement(firstIdx);
    syncCardElement(secondIdx);
    updateHud();

    // 맞춘 카드 위치 주변에 예쁜 색종이 폭죽을 터뜨립니다.
    const secondEl = el.cardBoard.children[secondIdx];
    if (secondEl) {
      const rect = secondEl.getBoundingClientRect();
      confettiManager.burstAt(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }

    soundManager.playMatch(state.combo);
    const cheerMsg =
      state.mode === 'versus'
        ? `${state.currentTeam === 'blue' ? '💙 파랑팀' : '💖 분홍팀'} 짝꿍 찾았다! 한 번 더!`
        : `딩동댕! ${secondCard.emoji} ${secondCard.name} 짝꿍 찾았어요!`;
    showCheerToast(cheerMsg, 'good');
    soundManager.speakMatch(secondCard.itemId, secondCard.name);

    state.flippedIndices = [];
    state.isLocked = false;

    // 모든 쌍을 다 찾았는지 확인합니다.
    const totalPairs = DIFFICULTIES[state.difficulty].pairs;
    if (state.matchedPairs >= totalPairs) {
      setTimeout(finishGame, 650);
    }
  } else {
    // 서로 다른 그림일 때: 0.95초 동안 아이들이 그림을 기억할 시간을 준 뒤 다시 덮습니다.
    state.combo = 0;
    soundManager.speakWord(secondCard.itemId, secondCard.name);
    updateHud();

    state.mismatchTimerId = setTimeout(() => {
      firstCard.flipped = false;
      secondCard.flipped = false;
      syncCardElement(firstIdx);
      syncCardElement(secondIdx);
      soundManager.playMismatch();

      if (state.mode === 'versus') {
        state.currentTeam = state.currentTeam === 'blue' ? 'pink' : 'blue';
        updateHud();
        showCheerToast(
          state.currentTeam === 'blue' ? '💙 파랑팀 차례예요!' : '💖 분홍팀 차례예요!',
          'info'
        );
      }

      state.flippedIndices = [];
      state.isLocked = false;
      state.mismatchTimerId = null;
    }, 950);
  }
}

/**
 * 👀 잠깐 엿보기 기능: 아직 맞추지 못한 카드를 2초 동안 모두 열어서 보여줍니다.
 */
function handlePeek() {
  if (state.isLocked || state.isPeeking) return;
  const unflippedUnmatched = state.cards
    .map((c, idx) => ({ c, idx }))
    .filter(({ c }) => !c.matched && !c.flipped);

  if (unflippedUnmatched.length === 0) return;

  state.isPeeking = true;
  state.isLocked = true;
  soundManager.playPeek();
  showCheerToast('👀 2초 동안 잘 기억해 보세요!', 'info');

  unflippedUnmatched.forEach(({ c, idx }) => {
    c.flipped = true;
    syncCardElement(idx);
  });

  state.peekTimerId = setTimeout(() => {
    unflippedUnmatched.forEach(({ c, idx }) => {
      c.flipped = false;
      syncCardElement(idx);
    });
    state.isPeeking = false;
    state.isLocked = false;
    state.peekTimerId = null;
  }, 2000);
}

/**
 * 모든 짝을 다 맞췄을 때 축하 모달을 띄워주는 함수입니다.
 */
function finishGame() {
  soundManager.playWin();
  confettiManager.celebrateAll();

  const diff = DIFFICULTIES[state.difficulty];
  if (state.mode === 'coop') {
    el.winEmoji.textContent = '🎉';
    el.winTitle.textContent = '와! 모든 짝꿍을 다 찾았어요!';
    el.winDesc.textContent = `${diff.pairs}쌍의 그림을 모두 기억해 냈어요. 정말 최고예요!`;
    el.winSummary.innerHTML = `
      <div class="win-stat-chip">⭐ 찾은 짝 <strong>${diff.pairs}쌍</strong></div>
      <div class="win-stat-chip">🖐️ 뒤집은 횟수 <strong>${state.moves}번</strong></div>
    `;
    soundManager.speakPhrase('win_coop', '와! 모든 짝꿍을 다 찾았어요! 정말 최고예요!');
  } else {
    const { blue, pink } = state.scores;
    if (blue > pink) {
      el.winEmoji.textContent = '🏆';
      el.winTitle.textContent = '💙 파랑팀 승리!';
      el.winDesc.textContent = '파랑팀도 분홍팀도 끝까지 정말 잘했어요!';
      soundManager.speakPhrase('win_blue', '와! 파랑팀이 이겼어요! 모두 정말 잘했어요!');
    } else if (pink > blue) {
      el.winEmoji.textContent = '🏆';
      el.winTitle.textContent = '💖 분홍팀 승리!';
      el.winDesc.textContent = '분홍팀도 파랑팀도 끝까지 정말 잘했어요!';
      soundManager.speakPhrase('win_pink', '와! 분홍팀이 이겼어요! 모두 정말 잘했어요!');
    } else {
      el.winEmoji.textContent = '🤝';
      el.winTitle.textContent = '사이좋은 무승부!';
      el.winDesc.textContent = '파랑팀과 분홍팀 모두 똑같이 잘 맞췄어요!';
      soundManager.speakPhrase('win_draw', '사이좋은 무승부예요! 모두 최고예요!');
    }
    el.winSummary.innerHTML = `
      <div class="win-stat-chip team-blue">💙 파랑팀 <strong>${blue}점</strong></div>
      <div class="win-stat-chip team-pink">💖 분홍팀 <strong>${pink}점</strong></div>
    `;
  }

  el.winModal.classList.remove('hidden');
}

/** 홈 화면(주제 고르기 화면)으로 돌아갑니다. */
function goToHome() {
  clearPendingTimers();
  soundManager.stopSpeech();
  confettiManager.stop();
  el.winModal.classList.add('hidden');
  el.gameScreen.classList.add('hidden');
  el.homeScreen.classList.remove('hidden');
  applyThemeBackground(state.themeId);
}

/** 버튼 클릭 이벤트들을 모두 연결합니다. */
function bindEvents() {
  el.difficultyGroup.querySelectorAll('.option-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      soundManager.playClick();
      state.difficulty = btn.dataset.difficulty;
      syncHomeOptionButtons();
    });
  });

  el.modeGroup.querySelectorAll('.option-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      soundManager.playClick();
      state.mode = btn.dataset.mode;
      syncHomeOptionButtons();
    });
  });

  el.startGameBtn.addEventListener('click', () => {
    soundManager.playClick();
    startNewGame();
  });

  el.homeBtn.addEventListener('click', () => {
    soundManager.playClick();
    goToHome();
  });

  el.peekBtn.addEventListener('click', handlePeek);

  el.labelToggleBtn.addEventListener('click', () => {
    soundManager.playClick();
    state.showLabels = !state.showLabels;
    syncAllCardLabels();
    updateHud();
  });

  el.ttsToggleBtn.addEventListener('click', () => {
    soundManager.ttsEnabled = !soundManager.ttsEnabled;
    if (!soundManager.ttsEnabled) {
      soundManager.stopSpeech();
    } else {
      soundManager.playClick();
      soundManager.speakPhrase('tts_on', '귀여운 목소리가 켜졌어요!');
    }
    updateHud();
  });

  el.soundToggleBtn.addEventListener('click', () => {
    soundManager.soundEnabled = !soundManager.soundEnabled;
    if (soundManager.soundEnabled) {
      soundManager.playClick();
    }
    updateHud();
  });

  el.restartBtn.addEventListener('click', () => {
    soundManager.playClick();
    startNewGame();
  });

  el.playAgainBtn.addEventListener('click', () => {
    soundManager.playClick();
    startNewGame();
  });

  el.chooseThemeBtn.addEventListener('click', () => {
    soundManager.playClick();
    goToHome();
  });
}

/** 웹페이지가 열리면 가장 먼저 실행되는 초기화 함수입니다. */
function init() {
  confettiManager.init(el.confettiCanvas);
  applyThemeBackground(state.themeId);
  renderThemeCards();
  syncHomeOptionButtons();
  bindEvents();

  // 한국어 음성을 미리 불러와 둡니다.
  if ('speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
  }
}

init();
