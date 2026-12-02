<script>
  import { onMount } from 'svelte';
  import { T } from './textes.js';

  // FMI, Perspectives de l'économie mondiale, croissance du PIB réel (NGDP_RPCH), cumul 2022-2025, pays de plus d'un million d'habitants en 2025 (FMI, LP)
  const TOP = [['GUY', 274.8], ['KGZ', 47.2], ['VEN', 44.4], ['GEO', 41.1], ['RWA', 39.8], ['ARM', 38.3], ['TJK', 37.4], ['ETH', 34.6], ['IND', 33.4], ['COD', 33.0], ['NER', 32.8], ['VNM', 31.8], ['BEN', 31.4], ['UZB', 29.6], ['CIV', 28.0], ['PAN', 27.6], ['TGO', 27.6], ['ARE', 26.9], ['GIN', 26.8], ['MNG', 26.6]];
  const REPERES = [['KAZ', 21.3, null], ['WLD', 14.9, null], ['RUS', 8.7, null], ['EU', 7.5, null]];
  const REGION = ['GEO', 'ARM', 'TJK', 'UZB', 'KAZ'];
  const MAX = 64;

  let w = 700, prog = 0, scene;
  $: tel = w < 560;
  $: lh = tel ? 25 : 27;
  $: colRang = 26;
  $: colNom = tel ? 96 : 128;
  $: x0 = colRang + colNom;
  $: bw = Math.max(120, w - x0 - (tel ? 44 : 150));
  $: sx = (v) => (Math.min(v, MAX) / MAX) * bw;
  $: hTop = TOP.length * lh;
  $: yRep = hTop + 34;
  $: hTot = yRep + REPERES.length * lh + 4;
  const fmt = (v) => v.toFixed(1).replace('.', ',') + ' %';
  const couleur = (c) => (c === 'KGZ' ? '#dd203c' : REGION.includes(c) ? '#ef8c9b' : c === 'WLD' || c === 'RUS' || c === 'EU' ? '#6e6e73' : '#c9c9cd');
  // chaque barre pousse avec un léger décalage
  $: av = (i) => { const u = Math.max(0, Math.min(1, prog * 1.6 - i * 0.025)); return 1 - Math.pow(1 - u, 3); };

  onMount(() => {
    const t = new URLSearchParams(location.search).get('t');
    if (t !== null) { prog = +t; return; }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { prog = 1; return; }
    const io = new IntersectionObserver((es) => {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const pas = (n) => { prog = Math.min(1, (n - t0) / 1800); if (prog < 1) requestAnimationFrame(pas); };
      requestAnimationFrame(pas);
    }, { threshold: 0.35 });
    io.observe(scene);
    return () => io.disconnect();
  });
</script>

<main class="bloc" bind:clientWidth={w}>
  <header>
    <h1>{T.titre}</h1>
    <p class="chapo">{T.chapo}</p>
  </header>

  <ul class="cle" aria-label="Clé de lecture">
    <li><svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true"><rect x="1" y="3" width="16" height="8" rx="1.5" fill="#dd203c"/></svg>{T.cle[0]}</li>
    <li><svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true"><rect x="1" y="3" width="16" height="8" rx="1.5" fill="#ef8c9b"/></svg>{T.cle[1]}</li>
    <li><svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true"><rect x="1" y="3" width="16" height="8" rx="1.5" fill="#c9c9cd"/></svg>{T.cle[2]}</li>
  </ul>

  <div class="scene" bind:this={scene} role="img" aria-label={T.aria}>
    <svg width={w} height={hTot}>
      {#each [0, 20, 40, 60] as g}
        <line class="grille" x1={x0 + sx(g)} x2={x0 + sx(g)} y1="0" y2={hTop}/>
      {/each}

      {#each TOP as [c, v], i}
        {@const y = i * lh}
        {@const fort = c === 'KGZ'}
        <g class:fort>
          <text class="rang" x={colRang - 8} y={y + lh / 2 + 4} text-anchor="end">{i + 1}</text>
          <text class="nom" x={x0 - 8} y={y + lh / 2 + 4} text-anchor="end">{tel && T.court[c] ? T.court[c] : T.pays[c]}</text>
          <rect x={x0} y={y + 5} width={Math.max(0, sx(v) * av(i))} height={lh - 10} fill={couleur(c)} rx="1.5"/>
          {#if v > MAX}
            <path class="coupure" d="M{x0 + bw - 22},{y + 2} l6,{lh - 4} M{x0 + bw - 15},{y + 2} l6,{lh - 4}"/>
            <text class="val dedans" style="opacity:{av(i) > .95 ? 1 : 0}" x={x0 + bw - 30} y={y + lh / 2 + 4} text-anchor="end">{fmt(v)}{#if !tel}<tspan class="note-b">{'\u00a0· ' + T.notes[c]}</tspan>{/if}</text>
          {/if}
          {#if v <= MAX}<text class="val" style="opacity:{av(i) > .95 ? 1 : 0}" x={x0 + sx(v) + 6} y={y + lh / 2 + 4}>{fmt(v)}{#if T.notes[c] && !tel && v <= MAX}<tspan class="note">{' · ' + T.notes[c]}</tspan>{/if}</text>{/if}
        </g>
      {/each}

      <line class="filet" x1="0" x2={x0 + bw} y1={hTop + 10} y2={hTop + 10}/>
      <text class="reperes" x={x0 - 8} y={hTop + 27} text-anchor="end">{T.reperes}</text>

      {#each REPERES as [c, v, rang], i}
        {@const y = yRep + i * lh}
        <text class="rang" x={colRang - 8} y={y + lh / 2 + 4} text-anchor="end">{rang ?? ''}</text>
        <text class="nom" x={x0 - 8} y={y + lh / 2 + 4} text-anchor="end">{T.pays[c]}</text>
        <rect x={x0} y={y + 5} width={Math.max(0, sx(v) * av(20 + i))} height={lh - 10} fill={couleur(c)} rx="1.5"/>
        <text class="val" style="opacity:{av(20 + i) > .95 ? 1 : 0}" x={x0 + sx(v) + 6} y={y + lh / 2 + 4}>{fmt(v)}</text>
      {/each}
    </svg>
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
  .scene svg{display:block;overflow:visible}
  text{font-family:var(--texte);font-variant-numeric:lining-nums tabular-nums}
  .grille{stroke:#ececec;stroke-width:1}
  .rang{font-size:11.5px;fill:#9a9a9f}
  .nom{font-size:13px;fill:#3b3b40}
  .val{font-size:12.5px;font-weight:600;fill:#3b3b40;transition:opacity .25s}
  .note{font-weight:400;fill:var(--gris)}
  .fort .nom{font-family:var(--titre);font-weight:700;font-size:14.5px;fill:var(--rouge)}
  .fort .rang{fill:var(--rouge);font-weight:600}
  .fort .val{fill:var(--rouge);font-family:var(--titre);font-weight:700;font-size:14px}
    .dedans{fill:#3b3b40}
  .note-b{font-weight:400;fill:#55555a}
  .coupure{stroke:#fff;stroke-width:3}
  .filet{stroke:var(--filet);stroke-width:1}
  .reperes{font-size:11.5px;fill:var(--gris);font-style:italic}
  .source{font-size:12px;line-height:1.45;color:var(--gris);border-top:1px solid var(--filet);padding-top:10px}
  @media (max-width:600px){
    .bloc{gap:12px}
    .chapo{font-size:14px}
    .cle{gap:5px 14px;font-size:12px}
    .nom{font-size:12.5px}
  }
</style>
