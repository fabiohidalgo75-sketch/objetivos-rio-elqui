/* Ocho íconos animados (SVG puro, sin imágenes). Cada uno resume en un golpe de vista el objetivo de su tarjeta.
 * Lienzo 320 x 170. Las animaciones (clases ic-*) están en lamina.css. */
(function () {
  "use strict";
  const K = "#0b3a3f", AZ = "#2f8fd6", AG = "#3aa6e0", TE = "#19c4a8", AM = "#f2a93b", RO = "#d3162b", NA = "#f07c2c", VE = "#5cbf5a";
  const S = `stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  const svg = (c) => `<svg class="ic" viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">${c}</svg>`;

  /* 1 · Antecedentes: capas de datos (agua, geodesia, territorio) + lupa que las revisa */
  const rombo = (y) => `M160 ${y - 30} L240 ${y} L160 ${y + 30} L80 ${y} Z`;
  const i1 = svg(`
    <g class="a ic-flota" style="animation-delay:-.2s"><path d="${rombo(122)}" fill="#cfe6f7" ${S}/>
      <path d="M118 124c10-8 20 8 30 0s20 8 30 0 20 8 30 0" fill="none" stroke="${AG}" stroke-width="4" stroke-linecap="round"/></g>
    <g class="a ic-flota" style="animation-delay:-1s"><path d="${rombo(96)}" fill="#c8f1e8" ${S}/>
      <path d="M160 82v28M140 96h40" stroke="${K}" stroke-width="3" stroke-linecap="round"/><circle cx="160" cy="96" r="7" fill="none" stroke="${K}" stroke-width="3"/></g>
    <g class="a ic-flota" style="animation-delay:-1.8s"><path d="${rombo(70)}" fill="#ffe5b0" ${S}/>
      <rect x="136" y="62" width="14" height="12" rx="2" fill="${RO}"/><rect x="154" y="58" width="14" height="14" rx="2" fill="${NA}"/><rect x="172" y="64" width="14" height="10" rx="2" fill="${VE}"/></g>
    <g class="a ic-barre"><g transform="translate(150 44)"><line x1="13" y1="13" x2="32" y2="32" stroke="${K}" stroke-width="7" stroke-linecap="round"/><circle r="19" fill="rgba(255,255,255,.6)" ${S} stroke-width="4"/></g></g>
    <g class="a ic-flota" style="animation-delay:-.6s"><path d="M274 18c0 0-13 17-13 26a13 13 0 0 0 26 0c0-9-13-26-13-26z" fill="${AZ}" ${S}/></g>
    <g class="a ic-flota" style="animation-delay:-1.4s"><path d="M46 24a12 12 0 0 1 12 12c0 11-12 26-12 26s-12-15-12-26a12 12 0 0 1 12-12z" fill="${RO}" ${S}/><circle cx="46" cy="36" r="4.5" fill="#fff"/></g>`);

  /* 2 · Tramo urbano: el río entre los dos puentes */
  const cauce = "M-10 120C60 120 80 60 160 85S260 130 330 70";
  const puente = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-42" y="-10" width="84" height="20" rx="5" fill="#fff" ${S}/>
      <line x1="-36" y1="0" x2="36" y2="0" stroke="#b8c6c9" stroke-width="2" stroke-dasharray="6 6"/><g class="a ic-auto"><rect x="-6" y="-5" width="12" height="10" rx="3" fill="${RO}"/></g></g>`;
  const i2 = svg(`
    <path d="${cauce}" fill="none" stroke="#eadfbf" stroke-width="52" stroke-linecap="round"/>
    <path d="${cauce}" fill="none" stroke="${AG}" stroke-width="36" stroke-linecap="round"/>
    <path d="${cauce}" fill="none" stroke="#d6f0fd" stroke-width="4" stroke-linecap="round" stroke-dasharray="12 16" class="ic-fluye"/>
    ${puente(71, 93, 63)}${puente(249, 109, 91)}
    <g class="a ic-pulsa"><path d="M71 30H249" stroke="${TE}" stroke-width="4" stroke-linecap="round"/><path d="M71 22v16M249 22v16" stroke="${TE}" stroke-width="4" stroke-linecap="round"/>
      <path d="M86 30l10-7v14zM234 30l-10-7v14z" fill="${TE}"/></g>
    <path d="M71 40v34M249 40v50" stroke="${K}" stroke-width="2.5" stroke-dasharray="3 5" stroke-linecap="round"/>`);

  /* 3 · Control geodésico: satélite GNSS, antena en terreno y vector a la base */
  const arco = (r) => `M${160 - r * 0.72} ${92 - r * 0.72}A${r} ${r} 0 0 1 ${160 + r * 0.72} ${92 - r * 0.72}`;
  const i3 = svg(`
    <ellipse cx="160" cy="50" rx="122" ry="26" fill="none" stroke="#9fb8bb" stroke-width="2.5" stroke-dasharray="3 7" stroke-linecap="round"/>
    <path d="M10 153H310" stroke="${K}" stroke-width="3" stroke-linecap="round"/><path d="M24 153l-7 8M60 153l-7 8M96 153l-7 8M224 153l-7 8M260 153l-7 8M296 153l-7 8" stroke="#9fb8bb" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M160 102L133 153M160 102L187 153M160 102V153" stroke="${K}" stroke-width="4" stroke-linecap="round"/>
    <rect x="146" y="98" width="28" height="9" rx="4" fill="${AM}" ${S}/><path d="M149 98a11 11 0 0 1 22 0z" fill="${TE}" ${S}/>
    <path class="ic-senal" style="animation-delay:0s" d="${arco(24)}" fill="none" stroke="${TE}" stroke-width="5" stroke-linecap="round"/>
    <path class="ic-senal" style="animation-delay:.3s" d="${arco(40)}" fill="none" stroke="${TE}" stroke-width="5" stroke-linecap="round"/>
    <path class="ic-senal" style="animation-delay:.6s" d="${arco(56)}" fill="none" stroke="${TE}" stroke-width="5" stroke-linecap="round"/>
    <path d="M262 153l-15-26h30z" fill="${RO}" ${S}/><path d="M190 146H240" stroke="${RO}" stroke-width="4" stroke-dasharray="9 9" stroke-linecap="round" class="ic-fluye"/>
    <g><animateMotion dur="11s" repeatCount="indefinite" path="M38 50a122 26 0 1 1 244 0a122 26 0 1 1-244 0"/>
      <rect x="-22" y="-5" width="14" height="10" rx="1.5" fill="${AZ}" ${S} stroke-width="2.5"/><rect x="8" y="-5" width="14" height="10" rx="1.5" fill="${AZ}" ${S} stroke-width="2.5"/>
      <rect x="-8" y="-8" width="16" height="16" rx="3" fill="#fff" ${S}/><circle cy="-13" r="2.5" fill="${RO}"/></g>`);

  /* 4 · Vuelo con dron: dron que recorre el tramo y fotografía el terreno */
  const i4 = svg(`
    <path d="M30 165L56 134H264L290 165Z" fill="#dbeed9" ${S} stroke-width="2.5"/>
    <path d="M58 150C100 136 130 166 190 150S252 146 276 142" fill="none" stroke="${AG}" stroke-width="9" stroke-linecap="round"/>
    <path d="M70 158H252" stroke="#9fb8bb" stroke-width="2.5" stroke-dasharray="3 7" stroke-linecap="round"/>
    <g class="a ic-patrulla"><g transform="translate(160 40)">
      <polygon points="0,16 -58,96 58,96" fill="${AM}" fill-opacity=".28" stroke="${AM}" stroke-width="2.5" stroke-dasharray="6 6" stroke-linejoin="round" class="ic-fluye"/>
      <g class="a ic-flota"><path d="M-24-2L-50-12M24-2L50-12" stroke="${K}" stroke-width="4" stroke-linecap="round"/>
        <ellipse class="a ic-aspa" cx="-50" cy="-16" rx="28" ry="4.5" fill="${TE}" fill-opacity=".85"/><ellipse class="a ic-aspa" style="animation-delay:-.05s" cx="50" cy="-16" rx="28" ry="4.5" fill="${TE}" fill-opacity=".85"/>
        <rect x="-24" y="-10" width="48" height="22" rx="11" fill="${K}"/><rect x="-12" y="-5" width="24" height="7" rx="3.5" fill="${TE}"/>
        <path d="M-14 12l-6 8M14 12l6 8" stroke="${K}" stroke-width="3" stroke-linecap="round"/><circle cy="15" r="6" fill="${AM}" ${S} stroke-width="2.5"/></g></g></g>`);

  /* 5 · Productos: ortomosaico, MDT con curvas de nivel y perfil */
  const loma = "M232 40C255 42 272 58 268 74C264 90 240 94 222 88C200 82 196 56 210 46C216 42 224 40 232 40Z";
  const aro = (s) => `<g transform="translate(233 66) scale(${s}) translate(-233 -66)"><path class="a ic-respira" style="animation-delay:${(1 - s) * -2.4}s" d="${loma}" fill="none" stroke="${K}" stroke-width="${(3 / s).toFixed(1)}" stroke-linejoin="round"/></g>`;
  const col = ["#7fb069", "#c9a66b", "#9aa5ad", "#5c9a5c", "#e0c48a", "#7fb069", "#b8b19c", "#6a9a6e", "#d9b27c"];
  const teselas = col.map((c, n) => `<rect class="a ic-tesela" style="animation-delay:${(n % 3 + Math.floor(n / 3)) * -.35}s" x="${38 + (n % 3) * 36}" y="${33 + Math.floor(n / 3) * 36}" width="32" height="32" rx="4" fill="${c}"/>`).join("");
  const perfil = "M176 138L196 122L216 130L236 108L256 124L276 112";
  const i5 = svg(`
    <rect x="30" y="25" width="124" height="120" rx="12" fill="#fff" ${S}/>${teselas}
    <rect x="168" y="25" width="124" height="120" rx="12" fill="#e6f5ec" ${S}/>${aro(1)}${aro(.64)}${aro(.3)}<circle cx="233" cy="66" r="4.5" fill="${RO}"/>
    <path d="M176 99H284" stroke="#b6cfc0" stroke-width="2.5" stroke-dasharray="4 5"/>
    <path d="${perfil}" fill="none" stroke="${AZ}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" pathLength="100" class="ic-dibuja"/>
    <circle r="6" fill="${RO}" stroke="#fff" stroke-width="2.5"><animateMotion dur="3.6s" repeatCount="indefinite" path="${perfil}" keyTimes="0;1" keyPoints="0;1" calcMode="linear"/></circle>`);

  /* 6 · Análisis satelital: satélite que barre el terreno y clasifica coberturas */
  const tipos = [AG, AG, VE, VE, "#d9b27c", VE, AG, "#9aa5ad", AG, AG, VE, "#d9b27c", VE, "#9aa5ad", "#d9b27c", VE];
  const px = tipos.map((c, n) => `<rect class="ic-cls" style="--c:${c};animation-delay:${((n % 8) + Math.floor(n / 8)) * .22}s" x="${40 + (n % 8) * 30}" y="${108 + Math.floor(n / 8) * 30}" width="26" height="26" rx="4"/>`).join("");
  const i6 = svg(`${px}
    <g class="a ic-barrido"><g transform="translate(160 30)">
      <polygon points="0,12 -70,104 70,104" fill="${TE}" fill-opacity=".22" stroke="${TE}" stroke-width="2.5" stroke-dasharray="6 6" stroke-linejoin="round" class="ic-fluye"/>
      <g class="a ic-flota"><g transform="rotate(-12)"><rect x="-56" y="-8" width="38" height="16" rx="2" fill="${AZ}" ${S} stroke-width="2.5"/><path d="M-43-8v16M-30-8v16" stroke="${K}" stroke-width="2"/>
        <rect x="18" y="-8" width="38" height="16" rx="2" fill="${AZ}" ${S} stroke-width="2.5"/><path d="M31-8v16M44-8v16" stroke="${K}" stroke-width="2"/>
        <rect x="-18" y="-12" width="36" height="24" rx="5" fill="#fff" ${S}/><circle cy="0" r="5" fill="${AM}" ${S} stroke-width="2.5"/></g></g></g></g>`);

  /* 7 · Diagnóstico territorial: manzanas por prioridad y marcador de ubicación */
  const prio = [[3, 3, 2, 1, 3], [2, 1, 0, 1, 2], [3, 2, 1, 2, 3]];
  const cp = ["#e5383b", "#f4872a", "#f7c948", "#6cc070"];
  const manz = prio.map((f, r) => f.map((v, c) => `<rect class="ic-prio" style="animation-delay:${(r + c) * -.28}s" x="${44 + c * 48}" y="${34 + r * 38}" width="40" height="30" rx="6" fill="${cp[v]}"/>`).join("")).join("");
  const i7 = svg(`
    <rect x="34" y="24" width="252" height="126" rx="14" fill="#fff" ${S} stroke-width="2.5"/>${manz}
    <g class="a ic-cae"><path d="M160 62a15 15 0 0 1 15 15c0 14-15 32-15 32s-15-18-15-32a15 15 0 0 1 15-15z" fill="${RO}" ${S}/><circle cx="160" cy="77" r="5.5" fill="#fff"/></g>
    <ellipse class="a ic-sombra" cx="160" cy="112" rx="14" ry="4" fill="${K}" fill-opacity=".28"/>
    <g><circle cx="106" cy="160" r="5" fill="${cp[0]}"/><circle cx="136" cy="160" r="5" fill="${cp[1]}"/><circle cx="166" cy="160" r="5" fill="${cp[2]}"/><circle cx="196" cy="160" r="5" fill="${cp[3]}"/></g>`);

  /* 8 · Evaluación técnico-económica: engranaje (técnico) + monedas (económico) */
  let g = "";
  for (let n = 0; n < 8; n++) {
    const p = (a, r) => `${(Math.cos((a * Math.PI) / 180) * r).toFixed(1)} ${(Math.sin((a * Math.PI) / 180) * r).toFixed(1)}`;
    const b = n * 45;
    g += `${n ? "L" : "M"}${p(b - 14, 31)}L${p(b - 8, 43)}L${p(b + 8, 43)}L${p(b + 14, 31)}`;
  }
  const monedas = [0, 1, 2, 3].map((n) => `<g class="a ic-moneda" style="animation-delay:${n * .55}s"><g transform="translate(225 ${128 - n * 13})">
      <rect x="-34" y="0" width="68" height="11" fill="#d99a1e" ${S} stroke-width="2.5"/><ellipse rx="34" ry="11" fill="${AM}" ${S} stroke-width="2.5"/>${n === 3 ? `<text y="5" text-anchor="middle" font-size="14" font-weight="800" fill="${K}" font-family="Segoe UI,Arial,sans-serif" stroke="none">$</text>` : ""}</g></g>`).join("");
  const i8 = svg(`
    <g transform="translate(88 86)"><g class="a ic-giro"><path d="${g}Z" fill="${TE}" ${S}/><circle r="14" fill="#fff" ${S}/></g></g>
    <g class="a ic-pulsa"><path d="M160 72v28M146 86h28" stroke="${K}" stroke-width="6" stroke-linecap="round"/></g>
    ${monedas}`);

  const fondos = ["#eaf3fb", "#eaf7f4", "#edf6f2", "#fff4de", "#f1f6ea", "#e9f4fb", "#fdeeea", "#fff4de"];
  window.ICONOS = [i1, i2, i3, i4, i5, i6, i7, i8].map((s, n) => ({ svg: s, fondo: fondos[n] }));
})();
