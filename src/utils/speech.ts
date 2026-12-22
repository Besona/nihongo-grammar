// Web Speech API Japanese TTS helper with graceful fallback

let cachedJaVoice: SpeechSynthesisVoice | null = null;

function pickJapaneseVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return cachedJaVoice;

  const preferred =
    voices.find((v) => v.lang.toLowerCase().startsWith('ja') && /kyoko|otoya|haruka|nanami|google/i.test(v.name)) ||
    voices.find((v) => v.lang.toLowerCase() === 'ja-jp') ||
    voices.find((v) => v.lang.toLowerCase().startsWith('ja')) ||
    null;

  cachedJaVoice = preferred;
  return preferred;
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function speakJapanese(text: string, rate = 1.0, onEnd?: () => void): boolean {
  if (!isSpeechSupported()) return false;
  try {
    window.speechSynthesis.cancel();
    // Clean parenthetical annotations like （か） into smooth spoken form
    const cleaned = text
      .replace(/（/g, '')
      .replace(/）/g, '')
      .replace(/\(/g, '')
      .replace(/\)/g, '')
      .replace(/×/g, '')
      .trim();

    const utter = new SpeechSynthesisUtterance(cleaned);
    utter.lang = 'ja-JP';
    utter.rate = Math.min(1.5, Math.max(0.55, rate));
    utter.pitch = 1.0;

    const voice = pickJapaneseVoice();
    if (voice) {
      utter.voice = voice;
    }

    if (onEnd) {
      utter.onend = onEnd;
      utter.onerror = onEnd;
    }

    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    return false;
  }
}

export function stopSpeaking(): void {
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
