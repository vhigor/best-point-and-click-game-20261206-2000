// Sounds, synthesized with WebAudio: no audio files, no network. A soft
// blip for a click, a low thud for a wrong use, a little arpeggio for the
// win, and a meow-shaped slide for Barnaby.

let audioCtx = null;

function ctx() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function tone(freq, dur, type, gain, when = 0, slideTo = null) {
  const ac = ctx();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ac.currentTime + when);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, ac.currentTime + when + dur);
  amp.gain.setValueAtTime(gain, ac.currentTime + when);
  amp.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + when + dur);
  osc.connect(amp);
  amp.connect(ac.destination);
  osc.start(ac.currentTime + when);
  osc.stop(ac.currentTime + when + dur + 0.05);
}

export function playSound(name) {
  try {
    switch (name) {
      case 'pick':
        tone(660, 0.08, 'sine', 0.08);
        break;
      case 'step':
        tone(220, 0.06, 'triangle', 0.05);
        break;
      case 'talk':
        tone(520, 0.07, 'sine', 0.06);
        tone(640, 0.09, 'sine', 0.06, 0.08);
        break;
      case 'use':
        tone(440, 0.1, 'triangle', 0.08);
        tone(660, 0.12, 'triangle', 0.08, 0.09);
        break;
      case 'nope':
        tone(180, 0.16, 'sawtooth', 0.04);
        break;
      case 'meow':
        tone(620, 0.28, 'sine', 0.09, 0, 880);
        break;
      case 'win':
        [523, 659, 784, 1047].forEach((freq, i) => tone(freq, 0.22, 'triangle', 0.09, i * 0.12));
        break;
      default:
        break;
    }
  } catch {
    // Audio is decoration; a browser without it still plays fine.
  }
}
