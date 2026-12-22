/* カゲオクリ — small WebAudio sound kit. No audio files. */
(function (root) {
  'use strict';
  var ctx = null, master = null, rain = null, drone = null, on = true;
  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    var AC = root.AudioContext || root.webkitAudioContext; if (!AC) return;
    ctx = new AC(); master = ctx.createGain(); master.gain.value = on ? 0.8 : 0; master.connect(ctx.destination);
  }
  function whiteBuf(sec) {
    var b = ctx.createBuffer(1, Math.floor(ctx.sampleRate * sec), ctx.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b;
  }
  function brownBuf(sec) {
    var b = ctx.createBuffer(1, Math.floor(ctx.sampleRate * sec), ctx.sampleRate), d = b.getChannelData(0), last = 0;
    for (var i = 0; i < d.length; i++) { var w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
    return b;
  }
  function tone(freq, dur, type, vol, when, slideTo) {
    if (!ctx) return; when = when || 0;
    var o = ctx.createOscillator(), g = ctx.createGain(), t0 = ctx.currentTime + when;
    o.type = type || 'square'; o.frequency.setValueAtTime(freq, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol || 0.05, t0 + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + 0.02);
  }
  function burst(dur, vol, filt, freq, when, buf) {
    if (!ctx) return; when = when || 0;
    var s = ctx.createBufferSource(), g = ctx.createGain(), f = ctx.createBiquadFilter(), t0 = ctx.currentTime + when;
    s.buffer = buf || whiteBuf(dur + 0.05); f.type = filt || 'bandpass'; f.frequency.value = freq || 1500; f.Q.value = 0.7;
    g.gain.setValueAtTime(vol || 0.1, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    s.connect(f); f.connect(g); g.connect(master); s.start(t0); s.stop(t0 + dur + 0.05);
  }
  // school chime (Westminster): E C D G / G D E C
  function chime(vol) {
    var E = 659.3, C = 523.3, D = 587.3, Gl = 392, seq = [E, C, D, Gl, Gl, D, E, C];
    for (var i = 0; i < seq.length; i++) { tone(seq[i], 1.4, 'sine', vol || 0.07, i * 0.62); tone(seq[i] * 2, 0.6, 'sine', (vol || 0.07) * 0.25, i * 0.62); }
  }
  var SFX = {
    blip: function () { tone(760 + Math.random() * 60, 0.03, 'square', 0.014); },
    low: function () { tone(330 + Math.random() * 30, 0.04, 'square', 0.014); },
    step: function () { burst(0.04, 0.05, 'lowpass', 900); },
    heel: function () { tone(1900, 0.03, 'square', 0.02); burst(0.04, 0.05, 'highpass', 2600); },
    door: function () { burst(0.22, 0.07, 'lowpass', 700); tone(160, 0.12, 'triangle', 0.05); },
    slide: function () { burst(0.35, 0.05, 'bandpass', 900); },
    clue: function () { tone(660, 0.14, 'triangle', 0.08); tone(990, 0.3, 'triangle', 0.07, 0.11); },
    wrong: function () { tone(110, 0.35, 'sawtooth', 0.07); tone(104, 0.4, 'sawtooth', 0.05, 0.05); },
    right: function () { tone(523, 0.12, 'triangle', 0.08); tone(659, 0.12, 'triangle', 0.08, 0.1); tone(784, 0.35, 'triangle', 0.08, 0.2); },
    heart: function () { tone(70, 0.18, 'sine', 0.4, 0, 40); tone(65, 0.2, 'sine', 0.3, 0.22, 38); },
    page: function () { burst(0.12, 0.05, 'highpass', 4000); },
    pinpon: function () { tone(784, 0.5, 'sine', 0.09); tone(988, 0.5, 'sine', 0.09, 0.32); tone(1175, 0.5, 'sine', 0.09, 0.64); tone(1568, 0.9, 'sine', 0.08, 0.96); },
    ponpin: function () { tone(1568, 0.5, 'sine', 0.08); tone(1175, 0.5, 'sine', 0.08, 0.32); tone(988, 0.5, 'sine', 0.08, 0.64); tone(784, 0.9, 'sine', 0.08, 0.96); },
    chime: function () { chime(0.06); },
    thunder: function () { burst(2.4, 0.5, 'lowpass', 160, 0, brownBuf(2.6)); burst(0.5, 0.25, 'lowpass', 420); },
    switch: function () { tone(2400, 0.02, 'square', 0.04); burst(0.03, 0.06, 'highpass', 3000); },
    hum: function () { tone(100, 0.5, 'sawtooth', 0.02); tone(120, 0.5, 'sawtooth', 0.015); },
    scream: function () { tone(900, 0.8, 'sawtooth', 0.04, 0, 1400); tone(700, 0.7, 'sine', 0.05, 0.05, 1200); },
    sting: function () { tone(55, 1.6, 'sawtooth', 0.09); tone(58.3, 1.6, 'sawtooth', 0.07); tone(880, 1.2, 'sine', 0.025); tone(932, 1.2, 'sine', 0.02); },
    shutter: function () { burst(0.05, 0.12, 'highpass', 3000); burst(0.08, 0.08, 'bandpass', 1200, 0.07); },
    ring: function () { for (var i = 0; i < 2; i++) for (var k = 0; k < 10; k++) tone(k % 2 ? 1300 : 1100, 0.04, 'square', 0.03, i * 1.4 + k * 0.045); },
    dial: function () { for (var k = 0; k < 6; k++) burst(0.03, 0.05, 'bandpass', 1800, k * 0.09); },
    siren: function () { for (var i = 0; i < 4; i++) { tone(770, 0.6, 'sine', 0.03, i * 1.2, 960); tone(960, 0.6, 'sine', 0.03, i * 1.2 + 0.6, 770); } },
    tap: function () { tone(1320, 0.035, 'triangle', 0.05); tone(990, 0.05, 'triangle', 0.035, 0.03); },
    // the day of the festival
    crowd: function () { for (var i = 0; i < 9; i++) tone(260 + Math.random() * 420, 0.09, 'triangle', 0.012, i * 0.11 + Math.random() * 0.06); },
    snap: function () { burst(0.09, 0.4, 'highpass', 1800); burst(0.35, 0.3, 'bandpass', 700, 0.03); tone(140, 0.3, 'sawtooth', 0.08, 0.02, 60); },
    thud: function () { burst(0.3, 0.6, 'lowpass', 180, 0, brownBuf(0.5)); tone(62, 0.3, 'sine', 0.35, 0, 38); },
    flip: function () { burst(0.16, 0.08, 'highpass', 3500); tone(420, 0.18, 'triangle', 0.05, 0.05, 840); },
    wind: function () { burst(1.8, 0.1, 'bandpass', 500); },
    // three far-off chords, four voices
    choir: function () { [[262, 330, 392, 523], [220, 349, 440, 523], [247, 294, 392, 587]].forEach(function (ch, k) { ch.forEach(function (f, i) { tone(f, 2.6, 'sine', 0.022 - i * 0.003, k * 2.1); tone(f * 1.004, 2.6, 'triangle', 0.006, k * 2.1 + 0.05); }); }); },
    choir3: function () { [[262, 330, 392], [220, 349, 440], [247, 294, 392]].forEach(function (ch, k) { ch.forEach(function (f, i) { tone(f, 2.6, 'sine', 0.022 - i * 0.003, k * 2.1); }); }); },
    crack: function () { burst(0.5, 0.35, 'bandpass', 500); burst(0.12, 0.4, 'highpass', 2000, 0.02); tone(90, 0.5, 'sawtooth', 0.09, 0.05, 45); },
    clunk: function () { tone(180, 0.06, 'square', 0.05); burst(0.05, 0.08, 'highpass', 2500, 0.02); },
    train: function () { for (var i = 0; i < 8; i++) burst(0.16, 0.07, 'lowpass', 500, i * 0.34); tone(620, 1.1, 'triangle', 0.03, 0.3); tone(780, 1.1, 'triangle', 0.025, 0.3); },
    aki: function () { [523, 523, 587, 494].forEach(function (f, i) { tone(f, 2.4, 'sine', 0.016, i * 2.1); tone(f * 2, 1.6, 'sine', 0.003, i * 2.1); }); },
    pick: function () { tone(1200, 0.05, 'triangle', 0.05); tone(1600, 0.08, 'triangle', 0.04, 0.05); }
  };
  function play(name) { if (!ctx || !on || root.SND.hush) return; try { SFX[name] && SFX[name](); } catch (e) { } }

  // rain: hiss + low rumble. level 'out' (outdoors) or 'in' (through glass)
  var rainLevel = 'in';
  function ambient(start) {
    if (!ctx) return;
    if (!start) { if (rain) { rain.g.gain.setTargetAtTime(0, ctx.currentTime, 0.6); var a = rain; setTimeout(function () { try { a.s.stop(); a.s2.stop(); } catch (e) { } }, 3000); rain = null; } return; }
    if (rain) return;
    var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = whiteBuf(3); s.loop = true; f.type = 'bandpass'; f.frequency.value = 2600; f.Q.value = 0.4;
    var s2 = ctx.createBufferSource(), f2 = ctx.createBiquadFilter();
    s2.buffer = brownBuf(4); s2.loop = true; f2.type = 'lowpass'; f2.frequency.value = 400;
    g.gain.value = 0; s.connect(f); f.connect(g); s2.connect(f2); f2.connect(g); g.connect(master); s.start(); s2.start();
    rain = { s: s, s2: s2, g: g, f: f };
    level(rainLevel);
  }
  function level(l) {
    rainLevel = l; if (!rain) return;
    var out = l === 'out', t = ctx.currentTime;
    rain.g.gain.setTargetAtTime(out ? 0.13 : 0.035, t, 0.5);
    rain.f.frequency.setTargetAtTime(out ? 3200 : 1400, t, 0.5);
  }
  // a slow, low pulse for tense moments
  function tension(start) {
    if (!ctx) return;
    if (!start) { if (drone) { clearInterval(drone.iv); drone = null; } return; }
    if (drone) return;
    var n = 0;
    function beat() { if (!on) return; tone(n % 8 < 4 ? 55 : 52, 1.2, 'triangle', 0.09); if (n % 4 === 2) tone(n % 8 < 4 ? 220 : 207.7, 0.9, 'sine', 0.018); n++; }
    beat(); drone = { iv: setInterval(beat, 1300) };
  }
  function setOn(v) { on = v; if (master) master.gain.setTargetAtTime(v ? 0.8 : 0, ctx.currentTime, 0.05); }
  // a floor board giving a note, and a run of them
  function creak(f, when) { if (!ctx || !on || root.SND.hush) return; tone(f, 0.22, 'triangle', 0.09, when, f * 0.97); burst(0.12, 0.05, 'bandpass', f * 3, when); }
  root.SND = { creak: creak, init: init, play: play, ambient: ambient, level: level, tension: tension, setOn: setOn, isOn: function () { return on; } };
})(window);
