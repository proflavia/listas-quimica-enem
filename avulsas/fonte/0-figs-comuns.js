/* ---------- Listas avulsas · figuras comuns (átomos, rótulos, provetas) ---------- */
const AT = { H: ['#FFFFFF', 7], C: ['#3B3B3B', 10], O: ['#E0473B', 10], N: ['#3F6FD8', 10], S: ['#E2B23A', 11], Na: ['#8E5BD6', 11], Cl: ['#3FAE5A', 11] };
const at = (x, y, e) => `<circle cx="${x}" cy="${y}" r="${AT[e][1]}" fill="${AT[e][0]}" stroke="var(--ink)" stroke-width="1.3"/>`;
const tx = (x, y, t, cls, a, extra) => `<text x="${x}" y="${y}" text-anchor="${a || 'middle'}" class="pt ${cls || 'pt-strong'}"${extra ? ' ' + extra : ''}>${t}</text>`;
/* legenda de átomos: [['C','carbono'],['O','oxigênio']] */
const legendaAt = (x, y, itens) => itens.map(([e, n], i) => at(x + i * 92, y, e) + tx(x + i * 92 + 15, y + 4, n, 'pt', 'start')).join('');
/* seta de reação */
const setaReacao = (x1, x2, y) => { const [d, m] = seta('var(--ink)'); return d + `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="var(--ink)" stroke-width="2" marker-end="${m}"/>`; };

/* Rótulo de embalagem: título, linhas de texto */
const rotulo = (aria, titulo, linhas, w) => {
  const W = w || 300, H = 44 + linhas.length * 22 + 12;
  return fig(`0 0 ${W} ${H}`, aria,
    `<rect x="4" y="4" width="${W - 8}" height="${H - 8}" rx="12" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>` +
    `<rect x="4" y="4" width="${W - 8}" height="34" rx="12" fill="var(--sign)"/><rect x="4" y="26" width="${W - 8}" height="12" fill="var(--sign)"/>` +
    `<text x="${W / 2}" y="27" text-anchor="middle" class="pt pt-strong" style="fill:#fff">${titulo}</text>` +
    linhas.map((l, i) => `<text x="18" y="${62 + i * 22}" class="pt">${l}</text>`).join(''), W);
};

/* Proveta graduada. o = {x, y (topo), h (altura útil), w, max, passo, rotulo (a cada quantos mL escrever), vol (nível do líquido), cor, solido: [vol inferior ocupado] } */
function provetaSVG(o){
  const x = o.x, y = o.y, h = o.h || 170, w = o.w || 46, max = o.max, passo = o.passo, rot = o.rotulo || passo * 5;
  const yv = v => +(y + h - v / max * h).toFixed(1);
  let s = '';
  const nivel = yv(o.vol);
  s += `<rect x="${x}" y="${nivel}" width="${w}" height="${(y + h - nivel).toFixed(1)}" fill="${o.cor || 'var(--plot2)'}" opacity=".35"/>`;
  s += `<line x1="${x}" y1="${nivel}" x2="${x + w}" y2="${nivel}" stroke="${o.cor || 'var(--plot2)'}" stroke-width="2.4"/>`;
  if (o.objeto) s += o.objeto;
  for (let v = 0; v <= max + 1e-9; v += passo){
    const yy = yv(v), grande = Math.abs(v / rot - Math.round(v / rot)) < 1e-6;
    s += `<line x1="${x}" y1="${yy}" x2="${x + (grande ? 16 : 9)}" y2="${yy}" stroke="var(--ink)" stroke-width="${grande ? 1.4 : 1}"/>`;
    if (grande && v > 0) s += `<text x="${x + 20}" y="${yy + 4}" class="pt" style="font-size:11px">${nf(+v.toFixed(2))}</text>`;
  }
  s += `<path d="M${x - 6} ${y - 14} H${x} V${y + h} H${x + w} V${y - 14} H${x + w + 6}" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/>`;
  s += `<path d="M${x - 14} ${y + h + 12} H${x + w + 14} L${x + w + 8} ${y + h} H${x - 8} Z" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>`;
  s += `<text x="${x + w / 2}" y="${y - 20}" text-anchor="middle" class="pt" style="font-size:11px">mL</text>`;
  return s;
}
/* Balança digital com leitura */
const balanca = (x, y, leitura, w) => { w = w || 120;
  return `<rect x="${x}" y="${y}" width="${w}" height="40" rx="8" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>` +
    `<rect x="${x + 14}" y="${y + 8}" width="${w - 28}" height="24" rx="4" fill="var(--eq-bg)" stroke="var(--line)"/>` +
    `<text x="${x + w / 2}" y="${y + 25}" text-anchor="middle" class="pt pt-strong">${leitura}</text>` +
    `<rect x="${x - 6}" y="${y - 6}" width="${w + 12}" height="6" rx="2" fill="var(--muted)"/>`; };
