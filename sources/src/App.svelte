<script>
  import { T } from './textes.js';

  // UN Comtrade, en milliards de dollars (extraction du 2 décembre 2026)
  const ANS = [2019, 2020, 2021, 2022, 2023, 2024, 2025];
  const PEKIN = [6.28, 2.87, 7.29, 15.42, 19.72, 19.90, 21.98];
  const BICHKEK = [1.73, 0.74, 1.46, 4.07, 5.35, 5.45, 4.81];
  const RUSSIE = [0.28, 0.22, 0.39, 1.07, 0.82, 0.98, 0.49];

  let w = 700;
  let survol = null;
  import { onMount } from 'svelte';
  let prog = 0, scene;
  const DUREE = 2600;
  onMount(() => {
    const t = new URLSearchParams(location.search).get('t');
    if (t !== null) { prog = Math.min(1, +t); return; }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { prog = 1; return; }
    const io = new IntersectionObserver((es) => {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const pas = (n) => { const u = Math.min(1, (n - t0) / DUREE); prog = u < .5 ? 2*u*u : 1 - Math.pow(-2*u + 2, 2) / 2; if (u < 1) requestAnimationFrame(pas); };
      requestAnimationFrame(pas);
    }, { threshold: 0.35 });
    io.observe(scene);
    return () => io.disconnect();
  });
  // une annotation apparaît quand le tracé atteint son abscisse (indice d'année)
  $: vu = (i) => Math.max(0, Math.min(1, (prog * 6 - i + 0.6) / 0.6));

  $: tel = w < 560;
  $: ml = tel ? 30 : 36;
  $: mr = tel ? 66 : 112;
  $: iw = Math.max(200, w - ml - mr);
  $: x = (i) => ml + (i * iw) / (ANS.length - 1);
  $: guerreX = x(2.5);

  // Panneau 1 : Chine
  $: h1 = tel ? 250 : 300;
  const t1 = 34, b1 = 10, max1 = 25;
  $: y1 = (v) => t1 + (1 - v / max1) * (h1 - t1 - b1);
  $: ticks1 = tel ? [0, 10, 20] : [0, 5, 10, 15, 20, 25];

  // Panneau 2 : Russie (échelle 20 fois plus grande)
  $: h2 = tel ? 150 : 170;
  const t2 = 14, b2 = 26, max2 = 1.25;
  $: y2 = (v) => t2 + (1 - v / max2) * (h2 - t2 - b2);
  const ticks2 = [0, 0.5, 1];

  const fmt = (v, d = 1) => v.toFixed(d).replace('.', ',');
  $: ligne = (vals, y) => vals.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('');
  $: ecartPoly = ligne(PEKIN, y1) + BICHKEK.map((v, i) => i).reverse().map((i) => `L${x(i).toFixed(1)},${y1(BICHKEK[i]).toFixed(1)}`).join('') + 'Z';

  function bouger(e, el) {
    const r = el.getBoundingClientRect();
    const px = e.clientX - r.left;
    const i = Math.round(((px - ml) / iw) * (ANS.length - 1));
    survol = i >= 0 && i < ANS.length ? i : null;
  }
</script>

<main class="bloc" bind:clientWidth={w}>
  <header>
    <h1>{T.titre}</h1>
    <p class="chapo">{T.chapo}</p>
  </header>

  <ul class="cle" aria-label="Clé de lecture">
    <li><svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true"><line x1="1" y1="7" x2="17" y2="7" stroke="#dd203c" stroke-width="2.6" stroke-linecap="round"/></svg>{T.cle[0]}</li>
    <li><svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true"><line x1="1" y1="7" x2="17" y2="7" stroke="#141414" stroke-width="1.6" stroke-dasharray="4 3"/></svg>{T.cle[1]}</li>
    <li><svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true"><defs><pattern id="cleh" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="4" stroke="#dd203c" stroke-width="1.3" stroke-opacity=".55"/></pattern></defs><rect x="1" y="1" width="16" height="12" rx="2" fill="url(#cleh)"/></svg>{T.cle[2]}</li>
    <li><svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true"><line x1="1" y1="7" x2="17" y2="7" stroke="#4a4a4f" stroke-width="2.2" stroke-linecap="round"/></svg>{T.cle[3]}</li>
  </ul>

  <div class="scene" bind:this={scene} role="img" aria-label={T.aria}>
    <p class="panneau">{T.p1}</p>
    <!-- svelte-ignore a11y-no-static-element-interactions -->
    <svg width={w} height={h1} on:pointermove={(e) => bouger(e, e.currentTarget)} on:pointerleave={() => (survol = null)}>
      <defs>
        <clipPath id="trace1"><rect x="0" y="0" width={x(prog * 6) + 6} height={h1}/></clipPath>
        <pattern id="hach" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="5" stroke="#dd203c" stroke-width="1.2" stroke-opacity=".38"/>
        </pattern>
      </defs>
      {#each ticks1 as t}
        <line class="grille" x1={ml} x2={ml + iw} y1={y1(t)} y2={y1(t)} class:base={t === 0}/>
        <text class="axe" x={ml - 7} y={y1(t) + 4} text-anchor="end">{t}</text>
      {/each}
      <text class="axe unite" x={ml - 7} y={t1 - 12} text-anchor="end">{T.unite}</text>

      <line class="guerre" x1={guerreX} x2={guerreX} y1={t1 - 22} y2={h1 - b1}/>
      <text class="guerre-txt" x={guerreX + 6} y={t1 - 14}><tspan class="fort">{T.guerre[0]}</tspan><tspan x={guerreX + 6} dy="13">{T.guerre[1]}</tspan></text>

      <g clip-path="url(#trace1)">
      <path d={ecartPoly} fill="url(#hach)"/>
      <path class="bichkek" d={ligne(BICHKEK, y1)}/>
      <path class="pekin" d={ligne(PEKIN, y1)}/>
      {#each PEKIN as v, i}
        <circle class="pt-rouge" class:plein={i === 6} cx={x(i)} cy={y1(v)} r={i === 6 ? 4.5 : 3.2}/>
      {/each}
      <circle class="pt-encre" cx={x(6)} cy={y1(BICHKEK[6])} r="3.6"/>
      </g>

      <g style="opacity:{vu(6)}">
      <text class="annot-gros rouge" x={x(0.15)} y={y1(21.2)}>{T.fois3[0]}</text>
      <text class="annot" x={x(0.15)} y={y1(21.2) + 17}>{T.fois3[1]}</text>

      <text class="annot-chiffre" x={x(tel ? 4.5 : 4.45)} y={y1(13.6)} text-anchor="middle">{T.ecart[0]}</text>
      <text class="annot halo" x={x(tel ? 4.5 : 4.45)} y={y1(13.6) + 15} text-anchor="middle">{T.ecart[1]}</text>

      <text class="fin rouge" x={x(6) + 10} y={y1(PEKIN[6]) + 5}>{tel ? fmt(PEKIN[6]) : T.finPekin[0]}</text>
      <text class="fin-sous" x={x(6) + 10} y={y1(PEKIN[6]) + 20}>{tel ? T.survol[0] : T.finPekin[1]}</text>
      <text class="fin" x={x(6) + 10} y={y1(BICHKEK[6]) + 5}>{tel ? fmt(BICHKEK[6]) : T.finBichkek[0]}</text>
      <text class="fin-sous" x={x(6) + 10} y={y1(BICHKEK[6]) + 20}>{tel ? T.survol[1] : T.finBichkek[1]}</text>

      </g>
      {#if survol !== null}
        <line class="curseur" x1={x(survol)} x2={x(survol)} y1={t1} y2={h1 - b1}/>
      {/if}
      <rect x={ml - 10} y="0" width={iw + 20} height={h1} fill="transparent"/>
    </svg>

    <p class="panneau">{T.p2} <span class="note">· {T.p2note}</span></p>
    <!-- svelte-ignore a11y-no-static-element-interactions -->
    <svg width={w} height={h2} on:pointermove={(e) => bouger(e, e.currentTarget)} on:pointerleave={() => (survol = null)}>
      {#each ticks2 as t}
        <line class="grille" x1={ml} x2={ml + iw} y1={y2(t)} y2={y2(t)} class:base={t === 0}/>
        <text class="axe" x={ml - 7} y={y2(t) + 4} text-anchor="end">{fmt(t, t % 1 ? 1 : 0)}</text>
      {/each}
      <line class="guerre" x1={guerreX} x2={guerreX} y1={t2 - 6} y2={h2 - b2}/>
      <defs><clipPath id="trace2"><rect x="0" y="0" width={x(prog * 6) + 6} height={h2}/></clipPath></defs>
      <g clip-path="url(#trace2)">
      <path class="russie" d={ligne(RUSSIE, y2)}/>
      {#each RUSSIE as v, i}
        <circle class="pt-gris" class:plein={i === 6} cx={x(i)} cy={y2(v)} r={i === 6 ? 4.2 : 3}/>
      {/each}
      </g>
      <text style="opacity:{vu(3)}" class="annot-chiffre gris" x={x(3) + 9} y={y2(RUSSIE[3]) - 4}>{T.pic[0]}<tspan class="annot-inline">{'\u00a0' + T.pic[1]}</tspan></text>
      <text style="opacity:{vu(6)}" class="fin gris" x={x(6) + 10} y={y2(RUSSIE[6]) + 5}>{tel ? fmt(RUSSIE[6]) : T.finRussie}</text>
      {#each ANS as a, i}
        <text class="axe an" class:actif={survol === i} x={x(i)} y={h2 - 6} text-anchor="middle">{tel && i % 2 && i !== 6 ? '' : a}</text>
      {/each}
      {#if survol !== null}
        <line class="curseur" x1={x(survol)} x2={x(survol)} y1={t2} y2={h2 - b2}/>
      {/if}
      <rect x={ml - 10} y="0" width={iw + 20} height={h2} fill="transparent"/>
    </svg>

    {#if survol !== null}
      <div class="bulle" style="left:{x(survol) + 184 < w ? x(survol) + 14 : x(survol) - 184}px">
        <p class="bulle-an">{ANS[survol]}</p>
        <p><span class="carre rouge-bg"></span>{T.survol[0]} <b>{fmt(PEKIN[survol])}</b></p>
        <p><span class="carre encre-bg"></span>{T.survol[1]} <b>{fmt(BICHKEK[survol])}</b></p>
        <p><span class="carre hach-bg"></span>{T.survol[2]} <b>{fmt(PEKIN[survol] - BICHKEK[survol])}</b></p>
        <p><span class="carre gris-bg"></span>{T.survol[3]} <b>{fmt(RUSSIE[survol], 2)}</b></p>
        <p class="bulle-u">{T.unite}</p>
      </div>
    {/if}
  </div>

  <p class="source">{T.source}</p>
</main>

<style>
  .bloc{max-width:1040px;margin:0 auto;padding:6px var(--marge) 10px;display:flex;flex-direction:column;gap:14px}
  header{display:flex;flex-direction:column;gap:6px}
  h1{font-family:var(--titre);font-weight:700;font-size:clamp(21px,3.3vw,28px);line-height:1.16;text-wrap:balance}
  .chapo{font-size:15px;line-height:1.4;color:var(--gris);max-width:70ch}
  .cle{list-style:none;display:flex;flex-wrap:wrap;gap:6px 18px;font-size:12.5px;line-height:1.3;color:#3b3b40}
  .cle li{display:flex;align-items:center;gap:6px}
  .cle svg{flex:none;display:block}
  .scene{position:relative}
  .scene svg{display:block;overflow:visible;touch-action:pan-y}
  .panneau{font-family:var(--titre);font-weight:700;font-size:15px;line-height:1.2;margin:4px 0 2px}
  .panneau:not(:first-child){margin-top:10px}
  .note{font-family:var(--texte);font-weight:400;font-size:12.5px;color:var(--gris)}
  text{font-family:var(--texte);font-variant-numeric:lining-nums tabular-nums}
  .grille{stroke:#ececec;stroke-width:1}
  .grille.base{stroke:#bdbdbd}
  .axe{font-size:11.5px;fill:#7a7a7f}
  .axe.an{font-size:12.5px;fill:#3b3b40}
  .axe.an.actif{font-weight:600;fill:var(--encre)}
  .guerre{stroke:#9a9a9f;stroke-width:1;stroke-dasharray:2 3}
  .guerre-txt{font-size:11.5px;fill:var(--gris)}
  .guerre-txt .fort{font-weight:600;fill:#3b3b40}
  .pekin{fill:none;stroke:#dd203c;stroke-width:2.6;stroke-linejoin:round;stroke-linecap:round}
  .bichkek{fill:none;stroke:#141414;stroke-width:1.6;stroke-dasharray:5 4}
  .russie{fill:none;stroke:#4a4a4f;stroke-width:2.2;stroke-linejoin:round;stroke-linecap:round}
  .pt-rouge{fill:#fff;stroke:#dd203c;stroke-width:1.8}
  .pt-rouge.plein{fill:#dd203c;stroke:#fff;stroke-width:2}
  .pt-encre{fill:#141414;stroke:#fff;stroke-width:2}
  .pt-gris{fill:#fff;stroke:#4a4a4f;stroke-width:1.6}
  .pt-gris.plein{fill:#4a4a4f;stroke:#fff;stroke-width:2}
  .annot-gros{font-family:var(--titre);font-weight:700;font-size:30px}
  .annot{font-size:13px;fill:#3b3b40}
  .annot-chiffre{font-family:var(--titre);font-weight:700;font-size:16px;fill:var(--rouge);paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round}
  .annot-chiffre.gris{fill:#3b3b40;font-size:15px}
  .annot-inline{font-family:var(--texte);font-weight:400;font-size:12.5px;fill:var(--gris)}
  .halo{paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round}
  .rouge{fill:var(--rouge)}
  .fin{font-family:var(--titre);font-weight:700;font-size:15px;fill:var(--encre)}
  .fin.rouge{fill:var(--rouge)}
  .fin.gris{fill:#4a4a4f}
  .fin-sous{font-size:12px;fill:var(--gris)}
  .curseur{stroke:#141414;stroke-width:1;stroke-opacity:.35}
  .bulle{position:absolute;top:150px;width:170px;background:#fff;border:1px solid var(--filet);border-radius:4px;padding:8px 10px;font-size:12.5px;line-height:1.55;color:#3b3b40;pointer-events:none;box-shadow:0 2px 8px rgba(0,0,0,.06)}
  .bulle p{display:flex;align-items:center;gap:6px}
  .bulle b{margin-left:auto;font-weight:600;color:var(--encre);font-variant-numeric:tabular-nums}
  .bulle-an{font-family:var(--titre);font-weight:700;font-size:14px;color:var(--encre)}
  .bulle-u{justify-content:flex-end;font-size:11px;color:var(--gris)}
  .carre{width:10px;height:3px;flex:none}
  .rouge-bg{background:#dd203c}
  .encre-bg{background:#141414}
  .gris-bg{background:#4a4a4f}
  .hach-bg{height:9px;background:repeating-linear-gradient(45deg,rgba(221,32,60,.5) 0 1.2px,transparent 1.2px 4px)}
  .source{font-size:12px;line-height:1.45;color:var(--gris);border-top:1px solid var(--filet);padding-top:10px}
  @media (max-width:600px){
    .bloc{gap:12px}
    .chapo{font-size:14px}
    .cle{gap:5px 14px;font-size:12px}
    .annot-gros{font-size:24px}
  }
</style>
