/* ===== Ajudantes usados em todas as listas ===== */
const f = (n, d) => `<span class="frac"><span>${n}</span><span>${d}</span></span>`;
const L = ['A','B','C','D','E'];
const nf = v => String(v).replace('.', ',');
let _uid = 0;

/* Figura SVG genérica (segue o tema claro/escuro). vb = "0 0 L A" */
const fig = (vb, aria, inner, w) => `<figure class="fig"${w ? ` style="max-width:${w}px"` : ''}><svg viewBox="${vb}" class="plot" role="img" aria-label="${aria}">${inner}</svg></figure>`;
/* Ponta de seta: devolve [defs, url] com id único */
function seta(cor){ const id = 'sa' + (++_uid); return [`<defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="${cor}"/></marker></defs>`, `url(#${id})`]; }

/* Pontos de uma senoide: y = A·sen(2π(x − x0)/λ + fase) */
function sen(A, lam, xa, xb, fase, n){ n = n || 120; fase = fase || 0; const p = []; for (let k = 0; k <= n; k++){ const x = xa + (xb - xa) * k / n; p.push([+x.toFixed(4), +(A * Math.sin(2 * Math.PI * x / lam + fase)).toFixed(4)]); } return p; }

/* Gráfico cartesiano. o = {aria, xmin, xmax, ymin, ymax, xt, yt, xl, yl, L:[{p, c, dash, w, lab, lp}], pts, ann:[[x,y,txt,anchor,cor]], dims:[[x1,y1,x2,y2,txt,dx,dy]], H, W} */
function plot(o){
  const W = o.W || 340, H = o.H || 236, l = o.l || 46, r = 18, t = 28, b = 40;
  const x0 = o.xmin || 0, y0 = o.ymin || 0;
  const sx = x => +(l + (x - x0) / (o.xmax - x0) * (W - l - r)).toFixed(1);
  const sy = y => +(H - b - (y - y0) / (o.ymax - y0) * (H - t - b)).toFixed(1);
  const [defs, mk] = seta('var(--ink)');
  let s = `<svg viewBox="0 0 ${W} ${H}" class="plot" role="img" aria-label="${o.aria}">${defs}`;
  (o.xt || []).forEach(x => { s += `<line x1="${sx(x)}" y1="${sy(y0)}" x2="${sx(x)}" y2="${sy(o.ymax)}" stroke="var(--line)"/>`; if (!o.noxl) s += `<text x="${sx(x)}" y="${sy(y0)+16}" text-anchor="middle" class="pt">${nf(x)}</text>`; });
  (o.yt || []).forEach(y => { s += `<line x1="${sx(x0)}" y1="${sy(y)}" x2="${sx(o.xmax)}" y2="${sy(y)}" stroke="var(--line)"/><text x="${sx(x0)-7}" y="${sy(y)+4}" text-anchor="end" class="pt">${nf(y)}</text>`; });
  const yax = (y0 < 0 && o.ymax > 0) ? 0 : y0;
  s += `<line x1="${sx(x0)}" y1="${sy(yax)}" x2="${sx(o.xmax)}" y2="${sy(yax)}" stroke="var(--muted)" stroke-width="1.5"/><line x1="${sx(x0)}" y1="${sy(y0)}" x2="${sx(x0)}" y2="${sy(o.ymax)}" stroke="var(--muted)" stroke-width="1.5"/>`;
  s += `<text x="${W-r}" y="${H-6}" text-anchor="end" class="pt">${o.xl}</text><text x="${sx(x0)}" y="16" text-anchor="middle" class="pt">${o.yl}</text>`;
  o.L.forEach(ln => {
    s += `<polyline points="${ln.p.map(([x,y]) => sx(x)+','+sy(y)).join(' ')}" fill="none" stroke="${ln.c}" stroke-width="${ln.w || 3}" stroke-linecap="round" stroke-linejoin="round"${ln.dash ? ` stroke-dasharray="${ln.dash}"` : ''}/>`;
    if (ln.lab){ const [x, y] = ln.lp || ln.p[ln.p.length-1]; s += `<text x="${sx(x)}" y="${sy(y)}" class="pt pt-lab" style="fill:${ln.c}">${ln.lab}</text>`; }
  });
  (o.dims || []).forEach(([xa, ya, xb, yb, txt, dx, dy]) => {
    s += `<line x1="${sx(xa)}" y1="${sy(ya)}" x2="${sx(xb)}" y2="${sy(yb)}" stroke="var(--ink)" stroke-width="1.4" marker-start="${mk}" marker-end="${mk}"/>`;
    if (txt) s += `<text x="${(sx(xa)+sx(xb))/2 + (dx||0)}" y="${(sy(ya)+sy(yb))/2 + (dy||-6)}" text-anchor="middle" class="pt pt-strong">${txt}</text>`;
  });
  (o.pts || []).forEach(([x, y]) => { s += `<circle cx="${sx(x)}" cy="${sy(y)}" r="4.5" fill="var(--ink)" stroke="var(--surface)" stroke-width="2"/>`; });
  (o.ann || []).forEach(([x, y, txt, a, c]) => { s += `<text x="${sx(x)}" y="${sy(y)}" text-anchor="${a || 'middle'}" class="pt pt-strong"${c ? ` style="fill:${c}"` : ''}>${txt}</text>`; });
  return `<figure class="fig">${s}</svg></figure>`;
}

/* Tabela simples: cab = [..], linhas = [[..],[..]] */
const tabela = (cab, linhas, esq) => `<div class="tblwrap tbl-txt${esq ? ' tbl-esq' : ''}"><table>${cab ? `<tr>${cab.map(c => `<th>${c}</th>`).join('')}</tr>` : ''}${linhas.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;

/* Pegadinha: de onde vem cada alternativa errada. Uso: warn: erros([['12 g/L', 'esqueceu de converter mL para L'], ...]) */
const erros = linhas => `De onde vem cada alternativa errada:<ul class="erros">${linhas.map(([a, t]) => `<li><b>${a}</b> ${t}</li>`).join('')}</ul>`;

/* Ícones prontos para usar no campo ico dos temas */
/* Capelo (revisão para o vestibular) */
const CAPELO = '<svg viewBox="0 0 40 40" width="30" height="30" aria-hidden="true"><path d="M2 15 L20 7 L38 15 L20 23 Z" fill="currentColor"/><path d="M10 19 V28 Q20 34 30 28 V19 L20 23 Z" fill="currentColor"/><path d="M34 16.5 V27" stroke="currentColor" stroke-width="2"/><circle cx="34" cy="28.5" r="2.2" fill="currentColor"/></svg>';
/* Cartão-resposta (ícone da revisão para a prova) */
const CARTAO = '<svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true"><rect x="5" y="3" width="30" height="34" rx="3" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="12.5" cy="12" r="2.7" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="20" cy="12" r="2.7" fill="currentColor" stroke="currentColor" stroke-width="1.5"/><circle cx="27.5" cy="12" r="2.7" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12.5" cy="21" r="2.7" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="20" cy="21" r="2.7" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="27.5" cy="21" r="2.7" fill="currentColor" stroke="currentColor" stroke-width="1.5"/><circle cx="12.5" cy="30" r="2.7" fill="currentColor" stroke="currentColor" stroke-width="1.5"/><circle cx="20" cy="30" r="2.7" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="27.5" cy="30" r="2.7" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
/* Erlenmeyer (vidraria) */
const FRASCO = '<svg viewBox="0 0 40 40" width="30" height="30" aria-hidden="true"><path d="M15 4 h10 M17 4 v12 L7 34 Q6 37 9 37 h22 Q34 37 33 34 L23 16 V4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M11.5 27 h17 L32 34 Q33 36 30.5 36 h-21 Q7 36 8 34 Z" fill="currentColor"/></svg>';

/* Fórmula ou equação química sem quebra de linha, com índices e cargas automáticos.
   qf('H2SO4') → H₂SO₄ · qf('SO4^2-') → SO₄²⁻ · qf('2 H2 + O2 -> 2 H2O') · qf('N2 + 3 H2 <=> 2 NH3')
   Coeficientes (número no começo ou depois de espaço) ficam normais; número depois de letra ou ")" vira índice. */
const qf = s => `<span class="qf">${String(s)
  .replace(/<=>/g, '⇌').replace(/->/g, '→')
  .replace(/\^(\d*[+\-−])/g, (_, c) => `<sup>${c.replace('-', '−')}</sup>`)
  .replace(/([A-Za-z\)\]])(\d+)/g, '$1<sub>$2</sub>')}</span>`;

/* Nomes com hífen (propan-2-ol, 3-metil-hexano) não quebram no meio da linha. Não mexe dentro de figuras SVG nem de tags. */
const semQuebra = h => String(h).split(/(<svg[\s\S]*?<\/svg>)/).map(p => p.startsWith('<svg') ? p :
  p.split(/(<[^>]+>)/).map(t => t.startsWith('<') ? t : t.replace(/[0-9A-Za-zÀ-ÿ,]+(?:-[0-9A-Za-zÀ-ÿ,]+)+/g, m => `<span class="qf">${m}</span>`)).join('')).join('');
const listaSemQuebra = Q => Q.forEach(q => {
  ['text', 'hint', 'alt', 'warn'].forEach(k => { if (q[k]) q[k] = semQuebra(q[k]); });
  q.opts = q.opts.map(semQuebra); q.steps = q.steps.map(([r, h]) => [r, semQuebra(h)]);
});
