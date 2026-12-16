(function () {
  "use strict";
  const D = window.OBJETIVOS, F = window.FORMAL, N = D.length, M = window.Musica;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reducir = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const grilla = $("grilla");
  const IC = window.ICONOS;
  const lupa = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------- construir las 8 tarjetas ---------- */
  grilla.innerHTML = D.map((o, i) => `
    <li><button class="tarjeta" type="button" data-i="${i}" aria-label="Objetivo ${i + 1}: ${esc(o.titulo)}. ${esc(F[i])} Abrir ampliado.">
      <div class="pic" style="--fondo:${IC[i].fondo}">${IC[i].svg}<span class="num">${i + 1}</span><span class="ampl">${lupa}</span></div>
      <div class="cuerpo"><h2>${esc(o.titulo)}</h2><p>${esc(F[i])}</p></div>
      <span class="barra-t"></span>
    </button></li>`).join("");
  grilla.querySelectorAll("li").forEach((li) => { li.style.display = "contents"; });
  const tarjetas = [...grilla.querySelectorAll(".tarjeta")];

  /* ---------- aviso ---------- */
  let ta = 0;
  function aviso(t) { const a = $("aviso"); a.textContent = t; a.classList.add("on"); clearTimeout(ta); ta = setTimeout(() => a.classList.remove("on"), 2200); }

  tarjetas.forEach((t, i) => {
    t.addEventListener("pointerenter", () => { if (!tour && !modalAbierto()) M.objetivo(i); });
    t.addEventListener("click", () => abrir(i));
  });

  /* ---------- ampliación ---------- */
  let mi = -1;
  const velo = $("velo"), mv = $("m-visor");
  const modalAbierto = () => !velo.hidden;
  function llenar(i) {
    mi = (i + N) % N; const o = D[mi];
    $("m-num").textContent = `OBJETIVO ${mi + 1} DE ${N}`; $("m-tit").textContent = o.titulo; $("m-desc").textContent = F[mi]; $("m-cap").textContent = o.cap;
    mv.style.setProperty("--fondo", IC[mi].fondo); mv.innerHTML = IC[mi].svg;
    M.objetivo(mi); history.replaceState(null, "", "#" + (mi + 1));
  }
  function abrir(i) { setTour(false); velo.hidden = false; llenar(i); $("m-cerrar").focus(); }
  function cerrar() { velo.hidden = true; mv.innerHTML = ""; const k = mi; mi = -1; if (k >= 0) tarjetas[k].focus({ preventScroll: true }); }
  $("m-cerrar").onclick = cerrar;
  velo.addEventListener("click", (e) => { if (e.target === velo) cerrar(); });
  $("m-prev").onclick = () => llenar(mi - 1);
  $("m-next").onclick = () => llenar(mi + 1);

  /* ---------- recorrido: destaca un objetivo tras otro ---------- */
  let tour = false, ti = -1, timer = 0, t0 = 0, durMs = 1;
  function destacar(i) {
    ti = (i + N) % N;
    tarjetas.forEach((t, k) => { t.classList.toggle("activa", k === ti); t.querySelector(".barra-t").style.width = "0"; });
    M.objetivo(ti); history.replaceState(null, "", "#" + (ti + 1));
    t0 = performance.now(); durMs = (D[ti].dur + 3) * 1000;
    aviso(`${ti + 1}. ${D[ti].titulo}`);
  }
  function tic() {
    const x = Math.min(1, (performance.now() - t0) / durMs);
    tarjetas[ti].querySelector(".barra-t").style.width = (x * 100).toFixed(1) + "%";
    if (x >= 1) { if (ti === N - 1) { setTour(false); aviso("Fin del recorrido"); } else destacar(ti + 1); }
  }
  function setTour(v, desde) {
    if (v === tour) return;
    tour = v; grilla.classList.toggle("tour", v);
    $("b-tour").setAttribute("aria-pressed", String(v));
    $("t-tour").textContent = v ? "Pausar recorrido" : (ti >= 0 && ti < N - 1 ? "Continuar recorrido" : "Recorrer los 8 objetivos");
    clearInterval(timer);
    if (v) {
      if (!M.activo) { M.iniciar(); pintarAudio(); }
      destacar(desde != null ? desde : (ti < 0 || ti >= N - 1 ? 0 : ti));
      timer = setInterval(tic, 100);
    } else {
      tarjetas.forEach((t) => { t.classList.remove("activa"); t.querySelector(".barra-t").style.width = "0"; });
    }
  }
  $("b-tour").onclick = () => setTour(!tour);

  /* ---------- música ---------- */
  function pintarAudio() {
    $("a-play").setAttribute("aria-pressed", String(M.activo));
    $("a-play").setAttribute("aria-label", M.activo ? "Silenciar música ambiental" : "Activar música ambiental");
    $("a-voz").setAttribute("aria-pressed", String(M.voz));
  }
  $("a-play").onclick = () => { M.alternar(); pintarAudio(); aviso(M.activo ? "Música ambiental activada" : "Música en silencio"); };
  $("a-vol").oninput = (e) => M.setVolumen(e.target.value / 100);
  $("a-vol").onchange = () => { if (!M.activo) { M.iniciar(); pintarAudio(); } };
  const alternarVoz = () => { M.setVoz(!M.voz); if (M.voz && !M.activo) M.iniciar(); pintarAudio(); aviso(M.voz ? "Modo voz: la música baja para que se escuche al presentador" : "Música a su nivel normal"); };
  $("a-voz").onclick = alternarVoz;
  M.setVolumen($("a-vol").value / 100);

  /* ---------- pantalla completa ---------- */
  function pantalla() { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => {}); }
  $("b-full").onclick = pantalla;
  document.addEventListener("fullscreenchange", () => document.body.classList.toggle("full", !!document.fullscreenElement));

  /* ---------- teclado ---------- */
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = e.target.tagName;
    if (tag === "INPUT" && !/^Arrow/.test(e.key)) return;
    if (modalAbierto()) {
      if (e.key === "Escape") cerrar();
      else if (e.key === "ArrowRight") llenar(mi + 1);
      else if (e.key === "ArrowLeft") llenar(mi - 1);
      else if (/^[mMvVfF]$/.test(e.key)) {} else return;
    }
    switch (e.key) {
      case " ": if (tag === "BUTTON" || modalAbierto()) return; e.preventDefault(); setTour(!tour); break;
      case "ArrowRight": if (!modalAbierto()) { e.preventDefault(); if (tour) destacar(ti + 1); else { setTour(true, ti < 0 ? 0 : ti + 1); } } break;
      case "ArrowLeft": if (!modalAbierto()) { e.preventDefault(); if (tour) destacar(ti - 1); else { setTour(true, ti <= 0 ? N - 1 : ti - 1); } } break;
      case "Enter": if (tag !== "BUTTON" && ti >= 0 && tour) { abrir(ti); } break;
      case "m": case "M": $("a-play").click(); break;
      case "v": case "V": alternarVoz(); break;
      case "f": case "F": pantalla(); break;
      case "Escape": if (tour) setTour(false); break;
    }
  });

  /* ---------- reposo: la barra de control se atenúa al presentar ---------- */
  let ri = 0;
  const despertar = () => { document.body.classList.remove("inactivo"); clearTimeout(ri); if (tour || document.fullscreenElement) ri = setTimeout(() => document.body.classList.add("inactivo"), 3500); };
  ["pointermove", "keydown", "pointerdown"].forEach((ev) => addEventListener(ev, despertar, { passive: true }));

  document.addEventListener("visibilitychange", () => { if (document.hidden && tour) setTour(false); });

  /* ---------- enlace directo: index.html#4 destaca el objetivo 4 ---------- */
  const h = parseInt(location.hash.slice(1), 10);
  if (h >= 1 && h <= N) { ti = h - 1; tarjetas[ti].classList.add("activa"); grilla.classList.add("tour"); setTimeout(() => { if (!tour) { grilla.classList.remove("tour"); tarjetas[ti].classList.remove("activa"); } }, 4000); }
  pintarAudio();
})();
