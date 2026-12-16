/* Música ambiental interactiva, sintetizada en el navegador con Web Audio (0 bytes de audio en el repositorio).
 * Es una pieza ORIGINAL de estilo contemplativo (colchón de órgano + arpegio suave + eco largo), inspirada en ese
 * tipo de atmósfera; no contiene ni reproduce música de ninguna película.
 * Interactiva: cada objetivo cambia el acorde; el volumen es bajo por defecto y existe un «modo voz» que baja aún más. */
(function () {
  "use strict";
  const ACORDES = [
    [38, 57, 62, 65, 69, 76], [34, 53, 60, 62, 65, 69], [41, 57, 60, 65, 67, 72],
    [36, 55, 60, 64, 67, 74], [34, 53, 60, 62, 65, 69], [38, 57, 62, 65, 69, 74]
  ];
  // acorde de cada objetivo (0..7); el 0 sirve también para la portada
  const POR_OBJETIVO = [0, 1, 2, 3, 4, 5, 1, 3];
  const PATRON = [2, 4, 5, 3, 2, 4, 3, 1, 2, 3, 5, 4, 2, 1, 3, 4];
  const PASO = 0.3125;
  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);

  let ctx = null, bus, duck, master, wet, dly, pad = null, timer = null, siguiente = 0, paso = 0, acorde = 0;
  let volumen = 0.35, voz = false, sonando = false;

  const nivel = () => volumen * volumen * 1.6;

  function ruido(seg) { // respuesta de impulso sintética para la reverberación
    const n = Math.floor(ctx.sampleRate * seg), b = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.6); }
    return b;
  }

  function montar() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    bus = ctx.createGain();
    duck = ctx.createGain();
    master = ctx.createGain(); master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -24; comp.ratio.value = 3; comp.attack.value = .02; comp.release.value = .4;
    const rev = ctx.createConvolver(); rev.buffer = ruido(3.6);
    wet = ctx.createGain(); wet.gain.value = .55;
    dly = ctx.createDelay(1); dly.delayTime.value = PASO * 3;
    const fb = ctx.createGain(); fb.gain.value = .38;
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 2400;
    dly.connect(lp); lp.connect(fb); fb.connect(dly);
    bus.connect(duck); bus.connect(rev); rev.connect(wet); wet.connect(duck);
    dly.connect(rev); lp.connect(duck);
    duck.connect(master); master.connect(comp); comp.connect(ctx.destination);
  }

  function colchon(t, idx) { // órgano suave: notas del acorde con ligera desafinación
    const ch = ACORDES[idx], g = ctx.createGain(), f = ctx.createBiquadFilter();
    f.type = "lowpass"; f.frequency.setValueAtTime(500, t); f.frequency.linearRampToValueAtTime(1500, t + 6);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + 2.6);
    g.connect(f); f.connect(bus);
    const osc = [];
    ch.forEach((m, k) => {
      const grave = k === 0, v = grave ? .16 : .05;
      [-1, 1].forEach((z) => {
        const o = ctx.createOscillator(), h = ctx.createOscillator(), og = ctx.createGain(), hg = ctx.createGain();
        o.type = grave ? "triangle" : "sine"; h.type = "sine";
        o.frequency.value = hz(m); h.frequency.value = hz(m) * 2.002;
        o.detune.value = z * 5; h.detune.value = z * 5;
        og.gain.value = v; hg.gain.value = v * .35;
        o.connect(og).connect(g); h.connect(hg).connect(g);
        o.start(t); h.start(t); osc.push(o, h);
      });
    });
    return { g, osc, f };
  }

  function soltar(p, t) {
    if (!p) return;
    p.g.gain.cancelScheduledValues(t); p.g.gain.setValueAtTime(p.g.gain.value, t); p.g.gain.linearRampToValueAtTime(0, t + 3.2);
    p.osc.forEach((o) => { try { o.stop(t + 3.4); } catch (e) {} });
  }

  function pulso(t, m, v, pan) {
    const o = ctx.createOscillator(), h = ctx.createOscillator(), g = ctx.createGain(), p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    o.type = "triangle"; h.type = "sine"; o.frequency.value = hz(m); h.frequency.value = hz(m) * 2.005;
    const hg = ctx.createGain(); hg.gain.value = .35;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.9);
    o.connect(g); h.connect(hg).connect(g);
    if (p) { p.pan.value = pan; g.connect(p); p.connect(bus); p.connect(dly); } else { g.connect(bus); g.connect(dly); }
    o.start(t); h.start(t); o.stop(t + 2); h.stop(t + 2);
  }

  function planificar() {
    const hasta = ctx.currentTime + .6;
    while (siguiente < hasta) {
      const ch = ACORDES[acorde], compas = Math.floor(paso / 16), k = paso % 16;
      const dispersa = compas % 4 === 0 && k % 2 === 1; // cada cuatro compases la textura respira
      if (!dispersa && !(compas % 4 === 3 && k % 4 === 3)) {
        pulso(siguiente, ch[PATRON[k]] + 12 * (k === 0 ? 0 : 0), k % 4 === 0 ? .075 : .04, Math.sin(paso * 3.8) * .45);
      }
      if (k === 0 && compas % 2 === 0) pulso(siguiente, ch[0] + 12, .06, 0);
      siguiente += PASO; paso++;
    }
  }

  function cambiarAcorde(i) {
    if (i === acorde && pad) return;
    acorde = i;
    if (!ctx || !sonando) return;
    const t = ctx.currentTime + .05;
    soltar(pad, t); pad = colchon(t, acorde);
  }

  function aplicarNivel(seg) {
    if (!ctx) return;
    const v = sonando ? nivel() : 0, t = ctx.currentTime;
    master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(master.gain.value, t);
    master.gain.linearRampToValueAtTime(v, t + (seg || .25));
    const d = voz ? .28 : 1;
    duck.gain.cancelScheduledValues(t); duck.gain.setValueAtTime(duck.gain.value || 1, t);
    duck.gain.linearRampToValueAtTime(d, t + .4);
  }

  const M = window.Musica = {
    get activo() { return sonando; },
    get voz() { return voz; },
    get volumen() { return volumen; },
    iniciar() {
      if (!ctx) montar();
      if (ctx.state === "suspended") ctx.resume();
      if (sonando) return;
      sonando = true;
      const t = ctx.currentTime + .05;
      siguiente = t + .2; paso = 0;
      pad = colchon(t, acorde);
      clearInterval(timer); timer = setInterval(planificar, 60);
      aplicarNivel(3);
    },
    detener() {
      if (!ctx || !sonando) return;
      sonando = false; aplicarNivel(1);
      const t = ctx.currentTime + 1;
      soltar(pad, t); pad = null;
      clearInterval(timer); timer = null;
      setTimeout(() => { if (!sonando && ctx) ctx.suspend(); }, 4600);
    },
    alternar() { sonando ? M.detener() : M.iniciar(); return sonando; },
    setVolumen(v) { volumen = Math.max(0, Math.min(1, v)); if (sonando) aplicarNivel(.15); },
    setVoz(v) { voz = !!v; aplicarNivel(); },
    objetivo(i) { cambiarAcorde(POR_OBJETIVO[Math.max(0, Math.min(7, i))]); }
  };
})();
