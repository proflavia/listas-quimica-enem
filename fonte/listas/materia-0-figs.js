/* ---------- Propriedades da matéria · figuras e ferramentas das listas 1, 2 e 3 ---------- */
const TOOLS_MAT = [
  ['Massa e volume', 'Massa: quantidade de matéria (mg, g, kg, t). Volume: espaço ocupado (mL, L, cm³, m³). 1 mL = 1 cm³ · 1 L = 1000 mL.'],
  ['Densidade', 'Relaciona massa e volume (d = m/V). Mesma massa: o de <b>menor volume</b> é o mais denso. Mesmo volume: o de <b>maior massa</b> é o mais denso. O menos denso flutua sobre o mais denso.'],
  ['Densidades importantes', 'gasolina 0,74 · etanol 0,79 · óleo de soja 0,91 · gelo 0,92 · água 1,00 · água do mar 1,03 · mel 1,40 (g/mL, aproximados)'],
  ['Mudanças de estado', 'Absorvem energia: fusão, vaporização (evaporação, ebulição, calefação), sublimação. Liberam energia: solidificação, condensação/liquefação.'],
  ['PF e PE', 'Ponto de fusão = ponto de solidificação; ponto de ebulição = ponto de condensação. Água: PF 0 °C, PE 100 °C. Etanol: PF −115 °C, PE 78 °C (a 1 atm).'],
  ['Pressão e ebulição', 'Maior altitude = menor pressão = menor PE. Maior pressão (panela de pressão) = maior PE. Substância pura: patamares de temperatura constantes.'],
  ['Temperatura', '0 °C = 273 K. Temperatura mede a agitação das partículas; calor é energia em trânsito.']
];

const _c = (x, y, r, cor) => `<circle cx="${x}" cy="${y}" r="${r || 6}" fill="${cor || 'var(--sign)'}" stroke="var(--surface)" stroke-width="1.2"/>`;
const _t = (x, y, t, cls, a) => `<text x="${x}" y="${y}" text-anchor="${a || 'middle'}" class="pt ${cls || 'pt-strong'}">${t}</text>`;
const _r = (x, y, w, h, extra) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="var(--ink)" stroke-width="1.8" ${extra || ''}/>`;
const _agua = 'var(--plot2)';

/* L1 Q1: modelos de partículas */
const FIG_PARTICULAS = fig('0 0 340 130', 'Três quadros, cada um com 12 bolinhas que representam partículas de uma mesma substância. No modelo 1, as 12 bolinhas estão bem afastadas e espalhadas por todo o quadro. No modelo 2, as 12 bolinhas estão encostadas e organizadas em fileiras regulares. No modelo 3, as 12 bolinhas estão próximas umas das outras, desordenadas, ocupando a parte de baixo do quadro.',
  _r(8, 8, 100, 92, 'rx="6"') + _r(120, 8, 100, 92, 'rx="6"') + _r(232, 8, 100, 92, 'rx="6"') +
  [[20, 22], [52, 18], [90, 24], [34, 44], [72, 40], [97, 52], [18, 66], [55, 62], [83, 74], [30, 88], [64, 90], [96, 88]].map(([x, y]) => _c(x, y)).join('') +
  [0, 1, 2, 3].map(i => [0, 1, 2].map(j => _c(144 + i * 17, 56 + j * 16)).join('')).join('') +
  [[248, 90], [262, 88], [277, 91], [292, 87], [307, 90], [320, 88], [255, 76], [270, 74], [285, 77], [300, 73], [314, 76], [278, 61]].map(([x, y]) => _c(x, y)).join('') +
  _t(58, 120, 'modelo 1', 'pt-lab') + _t(170, 120, 'modelo 2', 'pt-lab') + _t(282, 120, 'modelo 3', 'pt-lab'), 340);

/* L1 Q4: duas latas num tanque com água */
const _lata = (x, y, lab) => `<rect x="${x}" y="${y}" width="34" height="50" rx="5" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/><line x1="${x}" y1="${y + 8}" x2="${x + 34}" y2="${y + 8}" stroke="var(--ink)" stroke-width="1.2"/>` + _t(x + 17, y + 32, lab);
const FIG_LATAS = fig('0 0 300 180', 'Tanque com água visto de lado. A lata 1 está flutuando, com a parte de cima acima da superfície da água. A lata 2 está deitada no fundo do tanque.',
  `<rect x="20" y="40" width="260" height="125" fill="${_agua}" opacity=".28"/>` +
  `<path d="M20 15 V165 H280 V15" fill="none" stroke="var(--ink)" stroke-width="2.4"/>` +
  `<line x1="20" y1="40" x2="280" y2="40" stroke="var(--ink)" stroke-width="1.2" stroke-dasharray="5 4"/>` +
  _lata(70, 22, '1') +
  `<rect x="180" y="128" width="58" height="34" rx="5" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/><line x1="188" y1="128" x2="188" y2="162" stroke="var(--ink)" stroke-width="1.2"/>` + _t(213, 150, '2') +
  _t(272, 60, 'água', 'pt', 'end'), 300);

/* L1 Q5: funil de decantação com duas camadas */
const FIG_FUNIL = (() => {
  const id = 'clf' + (++_uid);
  const corpo = 'M120 30 C80 40 70 80 100 120 L135 160 L145 160 L180 120 C210 80 200 40 160 30 Z';
  return fig('0 0 280 230', 'Funil de decantação preso a um suporte, com uma torneira embaixo. Dentro dele, dois líquidos separados em duas camadas: a camada X em cima e a camada Y embaixo.',
    `<defs><clipPath id="${id}"><path d="${corpo}"/></clipPath></defs>` +
    `<g clip-path="url(#${id})"><rect x="60" y="50" width="160" height="40" fill="var(--lane, #EED98E)" opacity=".75"/><rect x="60" y="90" width="160" height="80" fill="${_agua}" opacity=".35"/></g>` +
    `<g clip-path="url(#${id})"><line x1="60" y1="90" x2="220" y2="90" stroke="var(--ink)" stroke-width="1.2"/></g>` +
    `<path d="${corpo}" fill="none" stroke="var(--ink)" stroke-width="2.2"/>` +
    `<rect x="130" y="14" width="20" height="16" rx="3" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>` +
    `<path d="M137 160 V205 M143 160 V205" stroke="var(--ink)" stroke-width="2"/><rect x="126" y="172" width="28" height="9" rx="2" fill="var(--ink)"/>` +
    _t(232, 74, 'X', 'pt-lab', 'start') + _t(232, 124, 'Y', 'pt-lab', 'start') +
    `<line x1="200" y1="70" x2="226" y2="70" stroke="var(--muted)"/><line x1="196" y1="120" x2="226" y2="120" stroke="var(--muted)"/>`, 280);
})();

/* L1 Q6: faixas de estado físico da água e do etanol */
const FIG_FAIXAS = (() => {
  const sx = t => +(40 + (t + 140) / 260 * 280).toFixed(1);
  const barra = (y, pf, pe, nome) => {
    const seg = (a, b, txt, op) => `<rect x="${sx(a)}" y="${y}" width="${sx(b) - sx(a)}" height="22" fill="var(--sign)" opacity="${op}"/>` + `<text x="${(sx(a) + sx(b)) / 2}" y="${y + 15}" text-anchor="middle" class="pt pt-car">${txt}</text>`;
    return _t(36, y + 15, nome, 'pt-strong', 'end') + seg(-140, pf, 'S', .95) + seg(pf, pe, 'L', .7) + seg(pe, 120, 'G', .45);
  };
  const tk = [-115, 0, 78, 100];
  return fig('0 0 340 180', 'Duas barras horizontais sobre uma escala de temperatura de −140 °C a 120 °C. Barra da água: sólido até 0 °C, líquido de 0 °C a 100 °C e gás acima de 100 °C. Barra do etanol: sólido até −115 °C, líquido de −115 °C a 78 °C e gás acima de 78 °C.',
    barra(20, 0, 100, 'água') + barra(62, -115, 78, 'etanol') +
    `<line x1="${sx(-140)}" y1="104" x2="${sx(120)}" y2="104" stroke="var(--muted)" stroke-width="1.5"/>` +
    tk.map(t => `<line x1="${sx(t)}" y1="14" x2="${sx(t)}" y2="108" stroke="var(--ink)" stroke-width="1" stroke-dasharray="3 3"/><text x="${sx(t)}" y="${t === 78 ? 134 : 122}" text-anchor="middle" class="pt">${nf(t).replace('-', '−')}</text>`).join('') +
    _t(330, 150, 'temperatura (°C) a 1 atm', 'pt', 'end') + _t(40, 170, 'S: sólido · L: líquido · G: gás', 'pt-strong', 'start'), 340);
})();

/* L2 Q1: curva de aquecimento de X */
const FIG_CURVA_X = plot({ aria: 'Gráfico da temperatura, em graus Celsius, em função do tempo, em minutos, durante o aquecimento da substância X. A temperatura sobe de −40 °C a −20 °C entre 0 e 2 minutos, fica constante em −20 °C até 4 minutos, sobe até 60 °C aos 6 minutos, fica constante em 60 °C até 9 minutos e depois sobe até 90 °C aos 11 minutos.',
  xmin: 0, xmax: 12, ymin: -40, ymax: 100, xt: [0, 2, 4, 6, 8, 10, 12], yt: [-40, -20, 0, 20, 40, 60, 80, 100],
  xl: 'tempo (min)', yl: 'T (°C)', L: [{ p: [[0, -40], [2, -20], [4, -20], [6, 60], [9, 60], [11, 90]], c: 'var(--sign)' }] });

/* L2 Q2: gelo em dois copos */
const _copo = (x, lab, cuboY) => `<rect x="${x}" y="50" width="90" height="100" fill="${_agua}" opacity=".25"/>` +
  `<path d="M${x - 4} 25 L${x} 150 H${x + 90} L${x + 94} 25" fill="none" stroke="var(--ink)" stroke-width="2.2"/>` +
  `<line x1="${x}" y1="50" x2="${x + 90}" y2="50" stroke="var(--ink)" stroke-width="1.2" stroke-dasharray="5 4"/>` +
  `<rect x="${x + 30}" y="${cuboY}" width="28" height="26" rx="4" fill="var(--surface)" stroke="var(--ink)" stroke-width="2" opacity=".95"/>` + _t(x + 45, 172, lab, 'pt-lab');
const FIG_COPOS = fig('0 0 300 185', 'Dois copos iguais com líquidos incolores, até a mesma altura. No copo 1, o cubo de gelo flutua, com uma pequena parte acima da superfície. No copo 2, o cubo de gelo está no fundo.',
  _copo(30, 'copo 1', 40) + _copo(180, 'copo 2', 122), 300);

/* L2 Q4: três cubos de mesma massa */
const _cubo = (x, s, lab) => { const y = 142 - s, d = s * .35;
  return `<path d="M${x} ${y} h${s} v${s} h${-s} Z" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>` +
    `<path d="M${x} ${y} l${d} ${-d} h${s} l${-d} ${d} M${x + s} ${y} l${d} ${-d} v${s} l${-d} ${d}" fill="none" stroke="var(--ink)" stroke-width="2"/>` + _t(x + s / 2, 164, lab, 'pt-lab'); };
const FIG_CUBOS = fig('0 0 320 175', 'Três cubos maciços desenhados lado a lado, todos com massa de 100 g. O cubo A é o menor, o cubo B tem tamanho intermediário e o cubo C é o maior.',
  _t(160, 16, 'todos com massa de 100 g', 'pt-strong') + _cubo(30, 34, 'A') + _cubo(110, 54, 'B') + _cubo(200, 78, 'C'), 320);

/* L2 Q6: ponto de ebulição da água × altitude (valores aproximados) */
const FIG_ALTITUDE = plot({ aria: 'Gráfico do ponto de ebulição da água, em graus Celsius, em função da altitude, em metros, de 0 a 4 000 m. A curva desce de 100 °C ao nível do mar até cerca de 87 °C a 4 000 m.',
  xmin: 0, xmax: 4000, ymin: 85, ymax: 100, xt: [0, 1000, 2000, 3000, 4000], yt: [85, 90, 95, 100], l: 40,
  xl: 'altitude (m)', yl: 'PE (°C)', L: [{ p: [[0, 100], [1000, 96.7], [2000, 93.4], [3000, 90], [4000, 86.6]], c: 'var(--sign)' }] });

/* L2 Q7: curvas de aquecimento das amostras 1 e 2 (esboço, sem escala) */
const _curva = (pts, lab, aria) => plot({ aria, W: 300, H: 170, xmin: 0, xmax: 10, ymin: 0, ymax: 10, xt: [], yt: [], noxl: true,
  xl: 'tempo', yl: 'T', L: [{ p: pts, c: 'var(--sign)' }], ann: [[5, 9.6, lab]] });
const FIG_AMOSTRA1 = _curva([[0, 1], [1.5, 3], [3.5, 3], [5.5, 7], [8.5, 7], [9.8, 9]], 'amostra 1', 'Esboço da curva de aquecimento da amostra 1, temperatura em função do tempo: a temperatura sobe, fica constante num primeiro patamar horizontal, sobe de novo e fica constante num segundo patamar horizontal, depois sobe.');
const FIG_AMOSTRA2 = _curva([[0, 1], [1.5, 2.8], [3.5, 3.6], [5.5, 6.6], [8.5, 7.6], [9.8, 9]], 'amostra 2', 'Esboço da curva de aquecimento da amostra 2, temperatura em função do tempo: a temperatura sobe sempre; nos dois trechos de mudança de estado ela continua subindo, mais devagar, sem formar patamares horizontais.');

/* L2 Q10: seringa tampada antes e depois de empurrar o êmbolo */
const _seringa = (y, emb, pts, lab) => `<rect x="30" y="${y}" width="230" height="40" rx="4" fill="none" stroke="var(--ink)" stroke-width="2"/>` +
  `<rect x="18" y="${y + 13}" width="12" height="14" fill="var(--ink)"/>` +
  `<rect x="${emb}" y="${y + 3}" width="8" height="34" fill="var(--ink)"/><line x1="${emb + 8}" y1="${y + 20}" x2="300" y2="${y + 20}" stroke="var(--ink)" stroke-width="4"/>` +
  pts.map(([x, yy]) => _c(x, y + yy, 4.5)).join('') + _t(30, y - 6, lab, 'pt-strong', 'start');
const FIG_SERINGA = fig('0 0 320 150', 'Duas seringas com a ponta tampada contendo ar. Na de cima, antes, o êmbolo está bem puxado e 8 bolinhas que representam partículas de ar estão espalhadas por um espaço grande. Na de baixo, depois, o êmbolo foi empurrado até a metade e as mesmas 8 bolinhas ocupam um espaço menor.',
  _seringa(20, 240, [[50, 12], [80, 28], [110, 14], [140, 30], [170, 10], [195, 26], [220, 14], [60, 30]], 'antes') +
  _seringa(96, 140, [[45, 12], [60, 28], [78, 14], [92, 30], [105, 12], [118, 26], [128, 12], [52, 22]], 'depois'), 320);

/* L3 Q2: aquecimento de 100 g e 200 g do mesmo sólido */
const FIG_DUAS_MASSAS = plot({ aria: 'Gráfico da temperatura, em graus Celsius, em função do tempo, em minutos, para duas amostras do mesmo sólido aquecidas pela mesma fonte. Amostra de 100 g, linha contínua: sobe de 20 °C a 80 °C em 2 minutos, fica em 80 °C até 5 minutos e sobe até 100 °C aos 6 minutos. Amostra de 200 g, linha tracejada: sobe de 20 °C a 80 °C em 4 minutos, fica em 80 °C até 10 minutos e sobe até 100 °C aos 12 minutos.',
  xmin: 0, xmax: 12, ymin: 0, ymax: 120, xt: [0, 2, 4, 6, 8, 10, 12], yt: [0, 20, 40, 60, 80, 100, 120],
  xl: 'tempo (min)', yl: 'T (°C)', L: [
    { p: [[0, 20], [2, 80], [5, 80], [6, 100]], c: 'var(--sign)', lab: '100 g', lp: [4.8, 104] },
    { p: [[0, 20], [4, 80], [10, 80], [12, 100]], c: 'var(--muted)', dash: '7 5', lab: '200 g', lp: [9.6, 64] }] });

/* L3 Q3: teste de flutuação de três amostras */
const _bq = (x, y, cheio, cima) => `<rect x="${x}" y="${y + 12}" width="56" height="44" fill="${cheio}" opacity=".3"/>` +
  `<path d="M${x} ${y} V${y + 56} H${x + 56} V${y}" fill="none" stroke="var(--ink)" stroke-width="2"/>` +
  `<line x1="${x}" y1="${y + 12}" x2="${x + 56}" y2="${y + 12}" stroke="var(--ink)" stroke-width="1" stroke-dasharray="4 3"/>` +
  `<rect x="${x + 21}" y="${cima ? y + 6 : y + 44}" width="14" height="11" rx="2" fill="var(--ink)"/>`;
const FIG_AMBAR = fig('0 0 320 250', 'Quadro com os resultados do teste. Colunas: água pura e água saturada com sal. Amostra 1: flutua na água pura e flutua na água com sal. Amostra 2: afunda na água pura e flutua na água com sal. Amostra 3: afunda na água pura e afunda na água com sal.',
  _t(150, 16, 'água pura', 'pt-strong') + _t(250, 16, 'água com sal', 'pt-strong') +
  [[true, true], [false, true], [false, false]].map(([a, b], i) => _t(64, 62 + i * 76, 'amostra ' + (i + 1), 'pt-strong', 'end') + _bq(122, 28 + i * 76, _agua, a) + _bq(222, 28 + i * 76, 'var(--lane, #EED98E)', b)).join(''), 320);

/* L3 Q5: curva de aquecimento da mistura Y (dados fictícios) */
const FIG_MISTURA_Y = plot({ aria: 'Gráfico da temperatura, em graus Celsius, em função do tempo, em minutos, durante o aquecimento da mistura Y. A temperatura sobe de −40 °C a −20 °C entre 0 e 2 minutos; entre 2 e 4 minutos, durante a fusão, continua subindo, mais devagar, até −12 °C; sobe até 78 °C aos 8 minutos; fica constante em 78 °C até 11 minutos e depois sobe.',
  xmin: 0, xmax: 12, ymin: -40, ymax: 100, xt: [0, 2, 4, 6, 8, 10, 12], yt: [-40, -20, 0, 20, 40, 60, 80, 100],
  xl: 'tempo (min)', yl: 'T (°C)', L: [{ p: [[0, -40], [2, -20], [4, -12], [8, 78], [11, 78], [12, 95]], c: 'var(--sign)' }] });

/* L3 Q6: massa de água em dois recipientes ao longo do tempo */
const FIG_EVAP = plot({ aria: 'Gráfico da massa de água, em gramas, em função do tempo, em horas, em dois recipientes deixados na mesma sala. Os dois começam com 100 g. No recipiente 1, linha contínua, a massa cai até 40 g em 6 horas. No recipiente 2, linha tracejada, a massa cai só até 90 g em 6 horas.',
  xmin: 0, xmax: 6, ymin: 0, ymax: 100, xt: [0, 1, 2, 3, 4, 5, 6], yt: [0, 20, 40, 60, 80, 100],
  xl: 'tempo (h)', yl: 'massa (g)', L: [
    { p: [[0, 100], [6, 40]], c: 'var(--sign)', lab: 'recipiente 1', lp: [0.6, 70] },
    { p: [[0, 100], [6, 90]], c: 'var(--muted)', dash: '7 5', lab: 'recipiente 2', lp: [3.2, 102] }] });

/* L3 Q9: ponto de ebulição da água × pressão (valores aproximados) */
const FIG_PRESSAO = plot({ aria: 'Gráfico do ponto de ebulição da água, em graus Celsius, em função da pressão, em atmosferas, de 0 a 2 atm. A curva é crescente e cada vez menos inclinada. Pontos marcados: 0,5 atm e 81 °C; 1 atm e 100 °C; 1,5 atm e 111 °C; 2 atm e 120 °C.',
  xmin: 0, xmax: 2, ymin: 60, ymax: 130, xt: [0.5, 1, 1.5, 2], yt: [65, 81, 100, 111, 120], l: 42,
  xl: 'pressão (atm)', yl: 'PE (°C)', pts: [[0.5, 81], [1, 100], [1.5, 111], [2, 120]],
  L: [{ p: [[0.25, 65], [0.5, 81], [0.75, 91.7], [1, 100], [1.25, 106], [1.5, 111], [1.75, 116], [2, 120]], c: 'var(--sign)' }] });
