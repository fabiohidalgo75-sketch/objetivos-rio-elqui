(function () {
  "use strict";
  const D = window.OBJETIVOS, N = D.length, M = window.Musica;
  const $ = (id) => document.getElementById(id);
  const reducir = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dos = (n) => String(n).padStart(2, "0");
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const visor = $("visor"), img = $("v-img"), anim = $("v-anim"), propio = $("v-propio"), barraT = $("v-barra");
  const texto = document.querySelector(".texto");
  let act = -1, auto = false, tAuto = 0, rafAuto = 0, t0 = 0, durMs = 0;

  /* ---------- construir progreso y tira de miniaturas ---------- */
  $("progreso").innerHTML = D.map((o, i) => `<button type="button" role="tab" aria-label="Objetivo ${i + 1}: ${esc(o.titulo)}" data-i="${i}"></button>`).join("");
  $("tira").innerHTML = D.map((o, i) => `<li><button type="button" data-i="${i}" aria-label="Objetivo ${i + 1}: ${esc(o.titulo)}" title="${esc(o.titulo)}">${
    o.img ? `<img src="${o.img}" alt="" loading="lazy" decoding="async">` : `<span class="p8">Evaluación<br>del servicio</span>`
  }<span class="n">${dos(i + 1)}</span></button></li>`).join("");
  $("progreso").onclick = $("tira").onclick = (e) => { const b = e.target.closest("button"); if (b) ir(+b.dataset.i, true); };

  /* ---------- aviso ---------- */
  let ta = 0;
  function aviso(t) { const a = $("aviso"); a.textContent = t; a.classList.add("on"); clearTimeout(ta); ta = setTimeout(() => a.classList.remove("on"), 1700); }

  /* ---------- mostrar un objetivo ---------- */
  function ir(i, manual) {
    i = (i + N) % N;
    if (manual && auto) { t0 = performance.now(); } // al navegar a mano, el recorrido sigue desde ese objetivo
    if (i === act) { if (manual) reiniciar(); return; }
    const o = D[i], primera = act < 0;
    act = i;
    texto.classList.add("cambia");
    setTimeout(() => {
      $("n-act").textContent = dos(i + 1); $("t-act").textContent = o.titulo; $("d-act").textContent = o.texto;
      texto.classList.remove("cambia");
    }, primera ? 0 : 220);
    $("v-cap").textContent = o.cap;
    document.querySelectorAll("#progreso button").forEach((b, k) => { b.classList.toggle("hecho", k < i); b.classList.toggle("act", k === i); b.setAttribute("aria-selected", String(k === i)); b.style.setProperty("--p", "100%"); });
    document.querySelectorAll("#tira button").forEach((b, k) => { if (k === i) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
    const sel = document.querySelector(`#tira button[data-i="${i}"]`); // en móvil, centra la miniatura activa
    if (sel && getComputedStyle($("tira")).display === "flex") sel.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    cargar(o);
    history.replaceState(null, "", "#" + (i + 1));
    M.objetivo(i);
    t0 = performance.now(); durMs = (o.dur + 3) * 1000;
  }

  function cargar(o) {
    const propia = !!o.propio;
    visor.classList.toggle("es-propio", propia);
    propio.hidden = !propia;
    if (propia) {
      propio.innerHTML = o.propio.map(([h, l, c]) => `<div class="paso ${c === "oro" ? "oro" : ""}"><span class="bola"></span><div><h4>${esc(h)}</h4><p>${esc(l)}</p></div></div>`).join("");
      anim.removeAttribute("src"); listo(false); img.removeAttribute("src");
      return;
    }
    propio.innerHTML = "";
    img.src = o.img; img.alt = o.cap;
    listo(false);
    if (visor.dataset.modo === "animada") anim.src = o.anim; else anim.removeAttribute("src");
  }
  function listo(v) { anim.classList.toggle("listo", v); $("lienzo").classList.toggle("ok", v); }
  anim.addEventListener("load", () => { if (anim.getAttribute("src")) listo(true); });

  function reiniciar() {
    const o = D[act]; t0 = performance.now();
    if (o.propio) { const h = propio.innerHTML; propio.innerHTML = ""; void propio.offsetWidth; propio.innerHTML = h; }
    else if (visor.dataset.modo === "animada") { listo(false); anim.src = o.anim + "&r=" + Date.now(); }
    aviso("Reiniciado");
  }
  function modo(v) {
    visor.dataset.modo = v;
    document.querySelectorAll("#seg-modo button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.v === v)));
    const o = D[act];
    if (!o || o.propio) return;
    if (v === "animada") { listo(false); anim.src = o.anim; } else { anim.removeAttribute("src"); listo(false); }
  }
  $("seg-modo").onclick = (e) => { const b = e.target.closest("button"); if (b) modo(b.dataset.v); };
  $("b-rein").onclick = reiniciar;

  /* ---------- pantalla completa ---------- */
  function pantalla() {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (visor.requestFullscreen) visor.requestFullscreen();
  }
  $("b-ampliar").onclick = pantalla;
  visor.addEventListener("dblclick", pantalla);
  visor.addEventListener("touchstart", () => { visor.classList.add("toque"); }, { passive: true });

  /* ---------- recorrido automático (como el video) ---------- */
  function setAuto(v) {
    auto = v; $("b-auto").setAttribute("aria-pressed", String(v));
    $("b-auto").setAttribute("aria-label", v ? "Pausar recorrido automático" : "Reproducir recorrido automático");
    clearInterval(rafAuto);
    if (v) { t0 = performance.now(); rafAuto = setInterval(() => tic(performance.now()), 100); }
    else { barraT.style.width = "0"; document.querySelectorAll("#progreso button.act").forEach((b) => b.style.setProperty("--p", "100%")); }
  }
  function tic(now) {
    if (!auto) return;
    const x = Math.min(1, (now - t0) / durMs);
    barraT.style.width = (x * 100).toFixed(2) + "%";
    const b = document.querySelector("#progreso button.act"); if (b) b.style.setProperty("--p", (x * 100).toFixed(1) + "%");
    if (x >= 1) { if (act === N - 1) { setAuto(false); aviso("Fin del recorrido"); return; } ir(act + 1); }
  }
  $("b-auto").onclick = () => setAuto(!auto);
  $("b-prev").onclick = () => ir(act - 1, true);
  $("b-next").onclick = () => ir(act + 1, true);

  /* ---------- música ---------- */
  function pintarAudio() {
    $("a-play").setAttribute("aria-pressed", String(M.activo));
    $("a-play").setAttribute("aria-label", M.activo ? "Silenciar música ambiental" : "Activar música ambiental");
    $("a-voz").setAttribute("aria-pressed", String(M.voz));
  }
  function musica(v) { v ? M.iniciar() : M.detener(); pintarAudio(); }
  $("a-play").onclick = () => { musica(!M.activo); aviso(M.activo ? "Música activada" : "Música en silencio"); };
  $("a-vol").oninput = (e) => M.setVolumen(e.target.value / 100);
  $("a-vol").addEventListener("change", () => { if (!M.activo) musica(true); });
  const alternarVoz = () => { M.setVoz(!M.voz); if (M.voz && !M.activo) M.iniciar(); pintarAudio(); aviso(M.voz ? "Modo voz: la música baja para que se escuche al presentador" : "Música a su nivel normal"); };
  $("a-voz").onclick = alternarVoz;
  M.setVolumen($("a-vol").value / 100);

  /* ---------- presentación ---------- */
  function presentar(v) {
    document.body.classList.toggle("presentando", v);
    $("b-presentar").textContent = v ? "Salir" : "Presentar";
    if (v) {
      scrollTo({ top: 0, behavior: "instant" });
      if (!M.activo) musica(true);
      ir(0, true); setAuto(!reducir);
      if (!document.fullscreenElement && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
    } else {
      setAuto(false);
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      $("objetivos").scrollIntoView({ behavior: "instant" });
    }
  }
  $("b-presentar").onclick = () => presentar(!document.body.classList.contains("presentando"));
  $("b-iniciar").onclick = () => { musica(true); presentar(true); };

  /* ---------- teclado ---------- */
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target.tagName;
    if (t === "INPUT" && e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    switch (e.key) {
      case "ArrowRight": case "PageDown": e.preventDefault(); ir(act + 1, true); break;
      case "ArrowLeft": case "PageUp": e.preventDefault(); ir(act - 1, true); break;
      case " ": if (t === "BUTTON" || t === "A") return; e.preventDefault(); setAuto(!auto); break;
      case "a": case "A": modo(visor.dataset.modo === "animada" ? "fija" : "animada"); break;
      case "r": case "R": reiniciar(); break;
      case "f": case "F": pantalla(); break;
      case "m": case "M": $("a-play").click(); break;
      case "v": case "V": alternarVoz(); break;
      case "Escape": if (document.body.classList.contains("presentando") && !document.fullscreenElement) presentar(false); break;
    }
  });
  document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement && document.body.classList.contains("presentando")) presentar(false); });

  /* ---------- adornos de la portada ---------- */
  const barra = $("barra");
  addEventListener("scroll", () => barra.classList.toggle("borde", scrollY > 8), { passive: true });
  if (!reducir) {
    const rio = $("rio");
    addEventListener("pointermove", (e) => {
      const x = (e.clientX / innerWidth - .5) * 2, y = (e.clientY / innerHeight - .5) * 2;
      rio.style.setProperty("--px", (x * -14).toFixed(1) + "px"); rio.style.setProperty("--py", (y * -10).toFixed(1) + "px");
    }, { passive: true });
  }
  // el iframe solo se anima mientras se ve; si la pestaña se oculta, se detiene el recorrido automático
  document.addEventListener("visibilitychange", () => { if (document.hidden && auto) setAuto(false); });

  /* ---------- arranque ---------- */
  const h = parseInt(location.hash.slice(1), 10);
  ir(h >= 1 && h <= N ? h - 1 : 0);
  addEventListener("hashchange", () => { const k = parseInt(location.hash.slice(1), 10); if (k >= 1 && k <= N && k - 1 !== act) ir(k - 1); });
  if (h >= 1 && h <= N) $("objetivos").scrollIntoView({ behavior: "instant" });
  pintarAudio();
})();
