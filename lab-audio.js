/**
 * lab-audio.js — Bo Am Thanh Web Audio API 0-dependency cho 47 Thi Nghiem Ao Vat Ly 6-12
 * Ho tro phat am song am that (Hz + bien do), tieng va cham, cong tac, may dem Geiger, tieng vang...
 */
(function (global) {
  let ctx = null;
  let enabled = true;
  let osc = null;
  let oscGain = null;

  function ensureCtx() {
    if (!enabled) return null;
    if (!ctx) {
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function updateButtons() {
    document.querySelectorAll("[data-audio-toggle]").forEach((btn) => {
      btn.textContent = enabled ? "🔊 Âm thanh: Bật" : "🔇 Âm thanh: Tắt";
      btn.classList.toggle("muted", !enabled);
    });
  }

  const LabAudio = {
    isEnabled() { return enabled; },
    toggle() {
      enabled = !enabled;
      if (!enabled) this.stopTone();
      else this.playClick();
      updateButtons();
      return enabled;
    },
    bindToggleButtons() {
      document.querySelectorAll("[data-audio-toggle]").forEach((btn) => {
        btn.onclick = () => this.toggle();
      });
      updateButtons();
    },
    playClick() {
      const c = ensureCtx(); if (!c) return;
      const now = c.currentTime;
      const o = c.createOscillator(), g = c.createGain();
      o.type = "triangle";
      o.frequency.setValueAtTime(760, now);
      o.frequency.exponentialRampToValueAtTime(340, now + 0.045);
      g.gain.setValueAtTime(0.14, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      o.connect(g); g.connect(c.destination);
      o.start(now); o.stop(now + 0.055);
    },
    playSwitch() {
      const c = ensureCtx(); if (!c) return;
      const now = c.currentTime;
      const o = c.createOscillator(), g = c.createGain();
      o.type = "square";
      o.frequency.setValueAtTime(1400, now);
      o.frequency.exponentialRampToValueAtTime(420, now + 0.035);
      g.gain.setValueAtTime(0.12, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      o.connect(g); g.connect(c.destination);
      o.start(now); o.stop(now + 0.045);
    },
    playImpact(intensity = 0.8) {
      const c = ensureCtx(); if (!c) return;
      const now = c.currentTime;
      const vol = Math.max(0.12, Math.min(0.45, intensity * 0.38));
      const o = c.createOscillator(), g = c.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(145, now);
      o.frequency.exponentialRampToValueAtTime(42, now + 0.18);
      g.gain.setValueAtTime(vol, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      o.connect(g); g.connect(c.destination);
      o.start(now); o.stop(now + 0.24);
    },
    playBounce() {
      const c = ensureCtx(); if (!c) return;
      const now = c.currentTime;
      const o = c.createOscillator(), g = c.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(280, now);
      o.frequency.exponentialRampToValueAtTime(520, now + 0.09);
      o.frequency.exponentialRampToValueAtTime(260, now + 0.18);
      g.gain.setValueAtTime(0.16, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      o.connect(g); g.connect(c.destination);
      o.start(now); o.stop(now + 0.22);
    },
    playSplash() {
      const c = ensureCtx(); if (!c) return;
      const now = c.currentTime;
      const o = c.createOscillator(), g = c.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(340, now);
      o.frequency.exponentialRampToValueAtTime(880, now + 0.14);
      g.gain.setValueAtTime(0.18, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      o.connect(g); g.connect(c.destination);
      o.start(now); o.stop(now + 0.2);
    },
    playSpark() {
      const c = ensureCtx(); if (!c) return;
      const now = c.currentTime;
      const len = Math.floor(c.sampleRate * 0.09);
      const buf = c.createBuffer(1, len, c.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.28));
      const src = c.createBufferSource();
      src.buffer = buf;
      const flt = c.createBiquadFilter();
      flt.type = "bandpass"; flt.frequency.value = 2600;
      const g = c.createGain(); g.gain.value = 0.22;
      src.connect(flt); flt.connect(g); g.connect(c.destination);
      src.start(now);
    },
    playGeiger() {
      const c = ensureCtx(); if (!c) return;
      const now = c.currentTime;
      const o = c.createOscillator(), g = c.createGain();
      o.type = "sawtooth";
      o.frequency.setValueAtTime(2400 + Math.random() * 600, now);
      g.gain.setValueAtTime(0.14, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.012);
      o.connect(g); g.connect(c.destination);
      o.start(now); o.stop(now + 0.015);
    },
    playSuccess() {
      const c = ensureCtx(); if (!c) return;
      const now = c.currentTime;
      [523.25, 659.25, 783.99].forEach((fr, idx) => {
        const o = c.createOscillator(), g = c.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(fr, now + idx * 0.075);
        g.gain.setValueAtTime(0.13, now + idx * 0.075);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.075 + 0.28);
        o.connect(g); g.connect(c.destination);
        o.start(now + idx * 0.075); o.stop(now + idx * 0.075 + 0.3);
      });
    },
    playBeep(freq = 660, dur = 0.14, vol = 0.18) {
      const c = ensureCtx(); if (!c) return;
      const now = c.currentTime;
      const o = c.createOscillator(), g = c.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(Math.max(40, Math.min(4000, freq)), now);
      g.gain.setValueAtTime(vol, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      o.connect(g); g.connect(c.destination);
      o.start(now); o.stop(now + dur + 0.02);
    },
    playEcho(delaySec = 0.25) {
      this.playBeep(620, 0.14, 0.24);
      if (delaySec > 0.02) {
        setTimeout(() => this.playBeep(590, 0.16, 0.12), Math.min(2500, delaySec * 1000));
      }
    },
    startTone(freq = 440, amp = 0.2, waveType = "sine") {
      const c = ensureCtx(); if (!c) return;
      this.stopTone();
      osc = c.createOscillator();
      oscGain = c.createGain();
      osc.type = waveType;
      osc.frequency.setValueAtTime(Math.max(50, Math.min(3500, freq)), c.currentTime);
      oscGain.gain.setValueAtTime(Math.max(0.0, Math.min(0.35, amp)), c.currentTime);
      osc.connect(oscGain);
      oscGain.connect(c.destination);
      osc.start();
    },
    updateTone(freq, amp) {
      if (!ctx || !osc || !oscGain || !enabled) return;
      const now = ctx.currentTime;
      osc.frequency.setTargetAtTime(Math.max(50, Math.min(3500, freq)), now, 0.03);
      oscGain.gain.setTargetAtTime(Math.max(0.0, Math.min(0.35, amp)), now, 0.03);
    },
    stopTone() {
      if (osc) {
        try { osc.stop(); osc.disconnect(); } catch (_) {}
        osc = null;
      }
      if (oscGain) {
        try { oscGain.disconnect(); } catch (_) {}
        oscGain = null;
      }
    }
  };

  global.LabAudio = LabAudio;
  document.addEventListener("DOMContentLoaded", () => LabAudio.bindToggleButtons());
})(window);
