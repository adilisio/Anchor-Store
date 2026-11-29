/**
 * Pure-code WebAudio level-up jingle (1997 mall arcade / cash-register arpeggio).
 * Zero external audio files; safely no-ops when muted or when AudioContext is unavailable.
 */

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx) {
    try {
      sharedCtx = new AudioCtx();
    } catch {
      return null;
    }
  }
  return sharedCtx;
}

export function playLevelUpJingle(muted: boolean): boolean {
  if (muted) return false;
  const ctx = getAudioContext();
  if (!ctx) return false;

  try {
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const now = ctx.currentTime;
    // Bright C5 -> E5 -> G5 -> C6 arcade arpeggio + crisp register chime
    const notes: Array<{ freq: number; start: number; dur: number; type: OscillatorType; gain: number }> = [
      { freq: 523.25, start: 0.0, dur: 0.11, type: 'triangle', gain: 0.16 },
      { freq: 659.25, start: 0.09, dur: 0.11, type: 'triangle', gain: 0.16 },
      { freq: 783.99, start: 0.18, dur: 0.12, type: 'triangle', gain: 0.18 },
      { freq: 1046.5, start: 0.28, dur: 0.34, type: 'triangle', gain: 0.2 },
      { freq: 1567.98, start: 0.3, dur: 0.28, type: 'sine', gain: 0.08 },
    ];

    for (const n of notes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = n.type;
      osc.frequency.setValueAtTime(n.freq, now + n.start);

      gain.gain.setValueAtTime(0.0001, now + n.start);
      gain.gain.exponentialRampToValueAtTime(n.gain, now + n.start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + n.start + n.dur);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.start);
      osc.stop(now + n.start + n.dur + 0.02);
    }
    return true;
  } catch {
    return false;
  }
}
