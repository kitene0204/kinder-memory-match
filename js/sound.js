/**
 * js/sound.js
 * 1) 별도의 mp3 없이 브라우저의 Web Audio 기능으로 귀여운 효과음을 만듭니다.
 * 2) 미리 생성한 귀여운 AI 여학생 목소리 MP3(./audio/words/, ./audio/phrases/)를 재생하며,
 *    파일을 불러올 수 없을 때는 브라우저의 여성 한국어 음성(TTS)으로 자동 폴백합니다.
 */

const MALE_VOICE_KEYWORDS = ['injoon', 'hyunsu', 'bongjin', 'gookmin', 'male', '남성'];
const FEMALE_VOICE_PRIORITY = [
  'seohyeon',
  'sunhi',
  'jimin',
  'yujin',
  'yuna',
  'google',
  'heami',
  'sora',
  'female',
  '여성'
];

class SoundManager {
  constructor() {
    this.ctx = null;
    this.soundEnabled = true; // 효과음 켜짐/꺼짐
    this.ttsEnabled = true;   // 음성 읽기 켜짐/꺼짐

    this.currentAudio = null; // 현재 재생 중인 MP3 오디오 객체
    this.playToken = 0;       // 연속 클릭 시 이전 오디오 재생 큐를 취소하기 위한 토큰
    this.cachedVoice = null;  // 폴백용 브라우저 여성 음성 캐시

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.addEventListener?.('voiceschanged', () => {
        this.cachedVoice = this.pickCuteFemaleVoice();
      });
    }
  }

  /**
   * 오디오 장치를 처음 사용할 때 안전하게 열어줍니다.
   * (브라우저는 사용자가 화면을 한 번 누른 뒤에야 소리를 낼 수 있습니다.)
   */
  ensureContext() {
    if (!this.soundEnabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  /**
   * 지정한 주파수(Hz)와 길이(초)로 부드러운 음을 하나 재생하는 기본 함수입니다.
   */
  playTone({ freq, endFreq = null, duration = 0.14, delay = 0, type = 'sine', volume = 0.18 }) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }

    // 소리가 딱딱 끊기지 않고 동글동글하게 시작하고 끝나도록 볼륨을 조절합니다.
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  /** 버튼 누를 때 가벼운 "톡!" 소리 */
  playClick() {
    this.playTone({ freq: 520, endFreq: 680, duration: 0.08, type: 'triangle', volume: 0.14 });
  }

  /** 카드를 뒤집을 때 경쾌한 "쓩~" 소리 */
  playFlip() {
    this.playTone({ freq: 380, endFreq: 620, duration: 0.1, type: 'sine', volume: 0.15 });
  }

  /** 짝 맞추기 성공! 맑은 "딩동댕~" (연속 성공할수록 음정이 조금씩 올라갑니다) */
  playMatch(combo = 1) {
    const boost = Math.min(combo - 1, 4) * 35;
    this.playTone({ freq: 523.25 + boost, duration: 0.14, delay: 0, type: 'triangle', volume: 0.2 });
    this.playTone({ freq: 659.25 + boost, duration: 0.15, delay: 0.09, type: 'triangle', volume: 0.2 });
    this.playTone({ freq: 783.99 + boost, duration: 0.26, delay: 0.18, type: 'sine', volume: 0.22 });
  }

  /** 짝이 다를 때: 아이들이 놀라지 않게 부드러운 "통~ 통~" */
  playMismatch() {
    this.playTone({ freq: 310, endFreq: 270, duration: 0.12, delay: 0, type: 'sine', volume: 0.12 });
    this.playTone({ freq: 250, endFreq: 210, duration: 0.16, delay: 0.11, type: 'sine', volume: 0.12 });
  }

  /** 잠깐 엿보기 버튼을 눌렀을 때 반짝이는 소리 */
  playPeek() {
    [523, 659, 784, 1046].forEach((freq, idx) => {
      this.playTone({ freq, duration: 0.12, delay: idx * 0.055, type: 'sine', volume: 0.14 });
    });
  }

  /** 모든 카드를 다 맞췄을 때 축하 팡파르! */
  playWin() {
    const notes = [
      { freq: 523.25, delay: 0, duration: 0.14 },
      { freq: 659.25, delay: 0.11, duration: 0.14 },
      { freq: 783.99, delay: 0.22, duration: 0.14 },
      { freq: 1046.5, delay: 0.34, duration: 0.42 },
      { freq: 783.99, delay: 0.52, duration: 0.14 },
      { freq: 1046.5, delay: 0.66, duration: 0.55 }
    ];
    notes.forEach((n) => {
      this.playTone({ freq: n.freq, duration: n.duration, delay: n.delay, type: 'triangle', volume: 0.22 });
    });
  }

  /**
   * MP3 파일 배열을 순서대로 재생합니다.
   * 파일 로드나 재생에 실패하면 브라우저 여성 음성(TTS)으로 자동 폴백합니다.
   */
  playAudioSequence(urls, fallbackText = '') {
    if (!this.ttsEnabled) return;
    this.stopSpeech();

    const token = ++this.playToken;
    let index = 0;

    const playNext = () => {
      if (token !== this.playToken || !this.ttsEnabled) return;
      if (index >= urls.length) {
        this.currentAudio = null;
        return;
      }

      const url = urls[index];
      index += 1;

      const audio = new Audio(url);
      audio.volume = 1;
      this.currentAudio = audio;

      audio.addEventListener('ended', () => {
        if (token === this.playToken) {
          playNext();
        }
      });

      audio.addEventListener('error', () => {
        if (token === this.playToken) {
          this.currentAudio = null;
          this.speakFallbackKorean(fallbackText);
        }
      });

      audio.play().catch(() => {
        if (token === this.playToken) {
          this.currentAudio = null;
          this.speakFallbackKorean(fallbackText);
        }
      });
    };

    playNext();
  }

  /** 카드 그림 이름 1개를 귀여운 AI 여학생 목소리로 읽어줍니다. */
  speakWord(itemId, fallbackName) {
    if (!itemId) {
      this.speakFallbackKorean(fallbackName);
      return;
    }
    this.playAudioSequence([`./audio/words/${itemId}.mp3`], fallbackName);
  }

  /** 짝 맞추기 성공 시 그림 이름 + 축하 멘트를 이어서 들려줍니다. */
  speakMatch(itemId, itemName) {
    const fallbackText = `${itemName}! 짝꿍 찾았어요!`;
    this.playAudioSequence(
      [`./audio/words/${itemId}.mp3`, './audio/phrases/match.mp3'],
      fallbackText
    );
  }

  /** 음성 ON·승리 축하 멘트를 귀여운 AI 여학생 목소리로 들려줍니다. */
  speakPhrase(phraseKey, fallbackText) {
    this.playAudioSequence([`./audio/phrases/${phraseKey}.mp3`], fallbackText);
  }

  /**
   * 브라우저 내장 한국어 음성 중 남성 음성을 제외하고
   * 가장 밝고 귀여운 여성/여학생 음성을 골라줍니다. (폴백용)
   */
  pickCuteFemaleVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    const koVoices = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith('ko'));
    if (koVoices.length === 0) return null;

    const nonMale = koVoices.filter((v) => {
      const name = v.name.toLowerCase();
      return !MALE_VOICE_KEYWORDS.some((kw) => name.includes(kw));
    });
    const pool = nonMale.length > 0 ? nonMale : koVoices;

    for (const kw of FEMALE_VOICE_PRIORITY) {
      const matched = pool.find((v) => v.name.toLowerCase().includes(kw));
      if (matched) return matched;
    }
    return pool[0];
  }

  /** MP3를 못 쓰는 환경에서 브라우저 여성 음성으로 또박또박 읽어주는 폴백 함수입니다. */
  speakFallbackKorean(text) {
    if (!this.ttsEnabled || !('speechSynthesis' in window) || !text) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'ko-KR';

      const voice = this.cachedVoice || this.pickCuteFemaleVoice();
      if (voice) {
        this.cachedVoice = voice;
        utter.voice = voice;
      }

      const voiceName = (voice?.name || '').toLowerCase();
      const isNatural = voiceName.includes('natural') || voiceName.includes('online');
      utter.rate = isNatural ? 1.04 : 1.05;
      utter.pitch = isNatural ? 1.14 : 1.28;
      utter.volume = 1;

      window.speechSynthesis.speak(utter);
    } catch {
      // 일부 브라우저에서 음성 합성 권한이 없어도 게임은 정상 진행되도록 무시합니다.
    }
  }

  /** 기존 호출 호환용 별칭 */
  speakKorean(text) {
    this.speakFallbackKorean(text);
  }

  /** 진행 중인 MP3와 음성을 모두 멈춥니다. */
  stopSpeech() {
    this.playToken += 1;
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch {
        // 무시
      }
      this.currentAudio = null;
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // 무시
      }
    }
  }
}

export const soundManager = new SoundManager();
