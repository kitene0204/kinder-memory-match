/**
 * js/sound.js
 * 별도의 mp3 파일 없이 브라우저의 Web Audio 기능으로 귀여운 효과음을 만들고,
 * 한국어 음성 읽기(TTS)로 카드 이름을 읽어주는 모듈입니다.
 */

class SoundManager {
  constructor() {
    this.ctx = null;
    this.soundEnabled = true; // 효과음 켜짐/꺼짐
    this.ttsEnabled = true;   // 음성 읽기 켜짐/꺼짐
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
   * 한국어 음성으로 카드 이름을 또박또박 읽어주는 함수입니다.
   * @param {string} text 읽어줄 문장 (예: "강아지", "딸기! 짝꿍 찾았어요!")
   */
  speakKorean(text) {
    if (!this.ttsEnabled || !('speechSynthesis' in window) || !text) return;
    try {
      // 이전에 읽고 있던 음성이 겹치지 않게 취소하고 새로 읽습니다.
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'ko-KR';
      utter.rate = 0.96;  // 아이들이 듣기 좋은 약간 차분한 속도
      utter.pitch = 1.08; // 밝고 친근한 목소리 톤
      utter.volume = 1;

      const voices = window.speechSynthesis.getVoices();
      const koVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('ko'));
      if (koVoice) {
        utter.voice = koVoice;
      }
      window.speechSynthesis.speak(utter);
    } catch {
      // 일부 브라우저에서 음성 합성 권한이 없어도 게임은 정상 진행되도록 무시합니다.
    }
  }

  /** 진행 중인 음성을 멈춥니다. */
  stopSpeech() {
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
