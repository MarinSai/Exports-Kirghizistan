<script>
  import { onMount } from 'svelte';
  import { T } from './textes.js';
  import { DRAPEAUX } from './drapeaux.js';

  // FMI, Perspectives de l'économie mondiale d'octobre 2026 (API SDMX IMF.RES:WEO, publiée le 13/10/2026), croissance du PIB réel (NGDP_RPCH) en pleine précision, cumul 2022-2025, pays de plus d'un million d'habitants en 2025 (FMI, LP)
  const TOP = [['GUY', 275.0], ['KGZ', 47.2], ['VEN', 44.4], ['GEO', 41.0], ['RWA', 39.8], ['ARM', 38.3], ['TJK', 37.4], ['ETH', 34.4], ['IND', 33.5], ['COD', 33.0], ['NER', 32.8], ['VNM', 31.7], ['BEN', 31.2], ['UZB', 29.6], ['CIV', 28.1], ['PAN', 27.6], ['TGO', 27.6], ['ARE', 26.9], ['GIN', 26.8], ['MNG', 26.7]];
  const REPERES = [['WLD', 14.9, null]];
  const REGION = ['GEO', 'ARM', 'TJK', 'UZB', 'KAZ', 'MNG'];
  const MAX = 64;

  let w = 700, prog = 0, scene;
  $: tel = w < 560;
  $: lh = tel ? 25 : 27;
  $: colRang = 22;
  $: DR = tel ? 14 : 16;
  $: xDr = colRang + 6;
  $: xNom = xDr + DR + 7;
  $: x0 = xNom + (tel ? 92 : 142);
  $: bw = Math.max(120, w - x0 - (tel ? 44 : 150));
  $: sx = (v) => (Math.min(v, MAX) / MAX) * bw;
  $: hTop = TOP.length * lh;
  $: yRep = hTop + 14;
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
    <li><svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true"><rect x="1" y="3" width="16" height="8" rx="1.5" fill="#ef8c9b"/></svg>{T.cle}</li>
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
          <image href={DRAPEAUX[c]} x={xDr} y={y + (lh - DR) / 2} width={DR} height={DR}/>
          <text class="nom" x={xNom} y={y + lh / 2 + 4}>{tel && T.court[c] ? T.court[c] : T.pays[c]}</text>
          <rect x={x0} y={y + 5} width={Math.max(0, sx(v) * av(i))} height={lh - 10} fill={couleur(c)} rx="1.5"/>
          {#if v > MAX}
            <path class="coupure" d="M{x0 + bw - 22},{y + 2} l6,{lh - 4} M{x0 + bw - 15},{y + 2} l6,{lh - 4}"/>
            <text class="val dedans" style="opacity:{av(i) > .95 ? 1 : 0}" x={x0 + bw - 30} y={y + lh / 2 + 4} text-anchor="end">{fmt(v)}{#if !tel}<tspan class="note-b">{'\u00a0· ' + T.notes[c]}</tspan>{/if}</text>
          {/if}
          {#if v <= MAX}<text class="val" style="opacity:{av(i) > .95 ? 1 : 0}" x={x0 + sx(v) + 6} y={y + lh / 2 + 4}>{fmt(v)}{#if T.notes[c] && !tel && v <= MAX}<tspan class="note">{' · ' + T.notes[c]}</tspan>{/if}</text>{/if}
        </g>
      {/each}

      <line class="filet" x1="0" x2={x0 + bw} y1={hTop + 7} y2={hTop + 7}/>

      {#each REPERES as [c, v, rang], i}
        {@const y = yRep + i * lh}
        <text class="rang" x={colRang - 8} y={y + lh / 2 + 4} text-anchor="end">{rang ?? ''}</text>
        <image href={DRAPEAUX[c]} x={xDr} y={y + (lh - DR) / 2} width={DR} height={DR}/>
        <text class="nom" x={xNom} y={y + lh / 2 + 4}>{T.pays[c]}</text>
        <rect x={x0} y={y + 5} width={Math.max(0, sx(v) * av(20 + i))} height={lh - 10} fill={couleur(c)} rx="1.5"/>
        <text class="val" style="opacity:{av(20 + i) > .95 ? 1 : 0}" x={x0 + sx(v) + 6} y={y + lh / 2 + 4}>{fmt(v)}</text>
      {/each}
    </svg>
  </div>

  <p class="note-bas">{T.note}</p>
  <p class="source">{T.source}</p>
</main>

<style>
  .bloc{max-width:1040px;margin:0 auto;padding:6px var(--marge) 10px;display:flex;flex-direction:column;gap:14px}
  header{display:flex;flex-direction:column;gap:6px}
  h1{font-family:var(--titre);font-weight:700;font-size:clamp(21px,3.3vw,28px);line-height:1.16;text-wrap:balance}
  .chapo{font-size:15px;line-height:1.4;color:var(--gris);max-width:70ch}


  .scene svg{display:block;overflow:visible}
  text{font-family:var(--texte);font-variant-numeric:lining-nums tabular-nums}
  .grille{stroke:#ececec;stroke-width:1}
  .rang{font-size:11.5px;fill:#9a9a9f}
  .nom{font-size:13px;fill:#3b3b40}
  .val{font-size:12.5px;font-weight:600;fill:#3b3b40;transition:opacity .25s}
  .note{font-weight:400;fill:var(--gris)}
  .fort .nom{font-weight:600;fill:var(--rouge)}
  .fort .rang{fill:var(--rouge);font-weight:600}
  .fort .val{fill:var(--rouge)}
    .dedans{fill:#3b3b40}
  .note-b{font-weight:400;fill:#55555a}
  .coupure{stroke:#fff;stroke-width:3}
  .filet{stroke:var(--filet);stroke-width:1}
  .reperes{font-size:11.5px;fill:var(--gris);font-style:italic}
  .cle{list-style:none;display:flex;gap:6px 18px;font-size:12.5px;line-height:1.3;color:#3b3b40}
  .cle li{display:flex;align-items:center;gap:6px}
  .cle svg{flex:none;display:block}
  .note-bas{font-size:13px;line-height:1.45;color:var(--gris);margin-bottom:-4px}
  .source{font-size:12px;line-height:1.45;color:var(--gris);border-top:1px solid var(--filet);padding-top:10px}
  @media (max-width:600px){
    .bloc{gap:12px}
    .chapo{font-size:14px}
    .nom{font-size:12.5px}
  }
</style>
