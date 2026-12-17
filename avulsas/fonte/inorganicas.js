/* ---------- Funções inorgânicas e pH · listas avulsas 1 (básica) e 2 (intermediária), padrão ENEM ---------- */
const TOOLS_INO = [
  ['Ácido (Arrhenius)', 'Em água, libera H⁺ (H₃O⁺). Fórmula começa com H: HCl, H₂SO₄, HNO₃, H₃PO₄, H₂CO₃.'],
  ['Base (Arrhenius)', 'Em água, libera OH⁻. Metal + OH: NaOH, KOH, Ca(OH)₂, Mg(OH)₂. A amônia (NH₃) também deixa a água básica.'],
  ['Sal', 'Cátion de uma base + ânion de um ácido: NaCl, CaCO₃, NaHCO₃, K₂SO₄, NH₄Cl.'],
  ['Óxido', 'Dois elementos, sendo o oxigênio o mais eletronegativo. Ácido (não metal: CO₂, SO₂, SO₃, NO₂) → forma ácido com a água. Básico (metal: CaO, Na₂O, MgO) → forma base. Neutro: CO, NO, N₂O.'],
  ['Força', 'Forte: ioniza ou dissocia quase totalmente (HCl, HNO₃, H₂SO₄; NaOH, KOH). Fraco: pouco (H₂CO₃, CH₃COOH, HCN; NH₃, Mg(OH)₂). Oxiácidos: (nº de O − nº de H) = 0 fraco, 1 moderado, 2 forte, 3 muito forte.'],
  ['Caráter do sal', 'Ácido forte + base forte → neutro (NaCl). Ácido fraco + base forte → básico (NaHCO₃, Na₂CO₃, CaCO₃). Ácido forte + base fraca → ácido (NH₄Cl).'],
  ['Escala de pH (25 °C)', 'pH < 7 ácido · pH = 7 neutro · pH > 7 básico. Cada unidade a menos de pH = 10 vezes mais H⁺. Chuva natural ≈ 5,6; chuva ácida < 5,6.']
];

/* gráfico de barras simples. itens: [[rótulo, valor, texto do valor]] */
function barras(aria, itens, o){
  const W = o.W || 340, H = o.H || 230, l = o.l || 44, b = 46, t = 26, r = 12;
  const n = itens.length, bw = (W - l - r) / n;
  const sy = v => +(H - b - (v - (o.ymin || 0)) / (o.ymax - (o.ymin || 0)) * (H - t - b)).toFixed(1);
  let s = '';
  (o.yt || []).forEach(v => { s += `<line x1="${l}" y1="${sy(v)}" x2="${W - r}" y2="${sy(v)}" stroke="var(--line)"/><text x="${l - 6}" y="${sy(v) + 4}" text-anchor="end" class="pt">${nf(v)}</text>`; });
  if (o.ref) s += `<line x1="${l}" y1="${sy(o.ref[0])}" x2="${W - r}" y2="${sy(o.ref[0])}" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="6 4"/><text x="${l + 4}" y="${sy(o.ref[0]) - 5}" text-anchor="start" class="pt pt-strong">${o.ref[1]}</text>`;
  itens.forEach(([lab, v, txt], i) => {
    const x = l + i * bw + bw * 0.2, w = bw * 0.6;
    s += `<rect x="${x.toFixed(1)}" y="${sy(v)}" width="${w.toFixed(1)}" height="${(sy(o.ymin || 0) - sy(v)).toFixed(1)}" rx="3" fill="var(--sign)" opacity=".85"/>`;
    if (txt) s += `<text x="${(x + w / 2).toFixed(1)}" y="${sy(v) - 6}" text-anchor="middle" class="pt pt-strong">${txt}</text>`;
    s += `<text x="${(x + w / 2).toFixed(1)}" y="${H - b + 18}" text-anchor="middle" class="pt">${lab}</text>`;
  });
  s += `<line x1="${l}" y1="${sy(o.ymin || 0)}" x2="${W - r}" y2="${sy(o.ymin || 0)}" stroke="var(--muted)" stroke-width="1.5"/><line x1="${l}" y1="${sy(o.ymin || 0)}" x2="${l}" y2="${t - 6}" stroke="var(--muted)" stroke-width="1.5"/>`;
  s += `<text x="${l}" y="14" text-anchor="middle" class="pt">${o.yl}</text>`;
  if (o.xl) s += `<text x="${W - r}" y="${H - 6}" text-anchor="end" class="pt">${o.xl}</text>`;
  return fig(`0 0 ${W} ${H}`, aria, s, W);
}

/* L1 Q4: escala de pH com produtos */
const FIG_ESCALA = (() => {
  const x = v => 20 + v * 21.4;
  const cores = ['#D7263D', '#E4572E', '#F28C28', '#F6B93B', '#F7D86A', '#C9D96A', '#8CC66B', '#5BB98C', '#45A9A6', '#3D8FC0', '#3E6FC2', '#4D55B8', '#5C43A8', '#5B2F8F'];
  let s = cores.map((c, i) => `<rect x="${x(i).toFixed(1)}" y="60" width="21.4" height="22" fill="${c}"/>`).join('');
  s += `<rect x="20" y="60" width="${(14 * 21.4).toFixed(1)}" height="22" fill="none" stroke="var(--ink)" stroke-width="1.4"/>`;
  for (let v = 0; v <= 14; v += 1) s += `<line x1="${x(v).toFixed(1)}" y1="82" x2="${x(v).toFixed(1)}" y2="${v % 7 ? 87 : 90}" stroke="var(--ink)"/>` + (v % 2 === 0 ? `<text x="${x(v).toFixed(1)}" y="101" text-anchor="middle" class="pt">${v}</text>` : '');
  const prod = [[2, 'suco de limão', 1], [5, 'café', 0], [7, 'água pura', 1], [10, 'leite de magnésia', 0], [12, 'água sanitária', 1]];
  prod.forEach(([v, n, cima]) => {
    const y = cima ? 22 : 128, yl = cima ? 58 : 106;
    s += `<line x1="${x(v).toFixed(1)}" y1="${cima ? 28 : 112}" x2="${x(v).toFixed(1)}" y2="${yl}" stroke="var(--ink)" stroke-width="1.2"/>` + tx(x(v).toFixed(1), y, n, 'pt pt-strong', 'middle', 'style="font-size:14px"');
  });
  s += tx(170, 146, 'pH', 'pt');
  return fig('0 0 340 152', 'Escala de pH de 0 a 14, colorida do vermelho, no lado ácido, ao roxo, no lado básico. Estão marcados: suco de limão em pH 2, café em pH 5, água pura em pH 7, leite de magnésia em pH 10 e água sanitária em pH 12.', s, 340);
})();

/* L1 Q5: modelo de ionização de dois ácidos */
const _ion = (x, y, t, cor) => `<circle cx="${x}" cy="${y}" r="9" fill="${cor}" stroke="var(--ink)" stroke-width="1.1"/><text x="${x}" y="${y + 3.5}" text-anchor="middle" class="pt pt-strong" style="font-size:9px;fill:#fff">${t}</text>`;
const _hp = (x, y) => _ion(x, y, 'H⁺', '#D7263D');
const _xm = (x, y, t) => _ion(x, y, t, '#3E6FC2');
const _mol = (x, y, t) => `<circle cx="${x}" cy="${y}" r="7" fill="#D7263D" stroke="var(--ink)" stroke-width="1.1"/><circle cx="${x + 13}" cy="${y}" r="9" fill="#3E6FC2" stroke="var(--ink)" stroke-width="1.1"/><text x="${x + 6}" y="${y - 12}" text-anchor="middle" class="pt" style="font-size:9px">${t}</text>`;
const _bequer = (x, lab) => `<path d="M${x} 22 V132 Q${x} 140 ${x + 8} 140 H${x + 122} Q${x + 130} 140 ${x + 130} 132 V22" fill="none" stroke="var(--ink)" stroke-width="2"/><rect x="${x + 2}" y="40" width="126" height="98" fill="var(--plot2)" opacity=".18"/>` + tx(x + 65, 158, lab, 'pt');
const FIG_IONIZ = fig('0 0 320 166', 'Dois béqueres com soluções de mesma concentração, representadas por partículas. No béquer 1, com o ácido HX, só há íons soltos: seis íons H mais e seis íons X menos, e nenhuma molécula inteira. No béquer 2, com o ácido HY, há cinco moléculas HY inteiras e só um íon H mais e um íon Y menos.',
  _bequer(10, 'solução 1: ácido HX') + _bequer(180, 'solução 2: ácido HY') +
  [[34, 60], [80, 56], [120, 70], [40, 104], [86, 98], [116, 120]].map(([a, b]) => _hp(a, b)).join('') +
  [[58, 74], [100, 80], [30, 128], [64, 122], [102, 110], [60, 50]].map(([a, b]) => _xm(a, b, 'X⁻')).join('') +
  [[196, 62], [246, 54], [210, 100], [262, 92], [230, 128]].map(([a, b]) => _mol(a, b, 'HY')).join('') +
  _hp(286, 66) + _xm(286, 120, 'Y⁻'), 320);

/* L1 Q7: pH do solo em três talhões */
const FIG_SOLO = barras('Gráfico de barras do pH do solo de três talhões de uma fazenda. Talhão 1: pH 4,5. Talhão 2: pH 6,0. Talhão 3: pH 5,0. Uma linha tracejada marca o pH 5,5.',
  [['talhão 1', 4.5, '4,5'], ['talhão 2', 6.0, '6,0'], ['talhão 3', 5.0, '5,0']], { ymin: 3, ymax: 7, yt: [3, 4, 5, 6, 7], yl: 'pH', ref: [5.5, 'pH 5,5'], H: 220 });

/* L1 Q8: pH da superfície do oceano × ano */
const FIG_OCEANO = plot({ aria: 'Gráfico do pH médio da água da superfície de um oceano, no eixo vertical, de 8,00 a 8,15, em função do ano, no eixo horizontal, de 1990 a 2020. Os pontos caem de forma contínua: cerca de 8,11 em 1990, 8,09 em 2000, 8,07 em 2010 e 8,05 em 2020.',
  xmin: 1990, xmax: 2022, ymin: 8.0, ymax: 8.15, xt: [1990, 2000, 2010, 2020], yt: [8.0, 8.05, 8.1, 8.15], l: 50, xl: 'ano', yl: 'pH',
  L: [{ p: [[1990, 8.11], [2000, 8.09], [2010, 8.07], [2020, 8.05]], c: 'var(--sign)' }], pts: [[1990, 8.11], [2000, 8.09], [2010, 8.07], [2020, 8.05]] });

/* L2 Q2: grau de ionização */
const FIG_ALFA = barras('Gráfico de barras do grau de ionização, em porcentagem, de quatro ácidos em soluções de mesma concentração, valores aproximados. HCl: 92 por cento. HF: 8 por cento. CH3COOH, o ácido acético: 1,3 por cento. HCN: 0,01 por cento, uma barra quase invisível.',
  [['HCl', 92, '92%'], ['HF', 8, '8%'], ['ác. acético', 1.3, '1,3%'], ['HCN', 0.01, '0,01%']], { ymin: 0, ymax: 100, yt: [0, 25, 50, 75, 100], yl: 'α (%)', H: 220 });

/* L2 Q4: pH da chuva em três cidades */
const FIG_CHUVA = barras('Gráfico de barras do pH médio da chuva em três cidades. Cidade 1: pH 4,0. Cidade 2: pH 5,0. Cidade 3: pH 6,0. Uma linha tracejada marca o pH 5,6, da chuva natural.',
  [['cidade 1', 4.0, '4,0'], ['cidade 2', 5.0, '5,0'], ['cidade 3', 6.0, '6,0']], { ymin: 3, ymax: 7, yt: [3, 4, 5, 6, 7], yl: 'pH', ref: [5.6, 'chuva natural 5,6'], H: 220 });

/* L2 Q9: teste de condutividade com lâmpadas */
const _lamp = (x, brilho, lab) => {
  const raios = brilho === 2 ? [0, 45, 90, 135, 180, 225, 315].map(a => { const r1 = 22, r2 = 34, c = Math.cos(a * Math.PI / 180), s = -Math.sin(a * Math.PI / 180); return `<line x1="${(x + r1 * c).toFixed(1)}" y1="${(40 + r1 * s).toFixed(1)}" x2="${(x + r2 * c).toFixed(1)}" y2="${(40 + r2 * s).toFixed(1)}" stroke="#E2B23A" stroke-width="2.6" stroke-linecap="round"/>`; }).join('') :
    brilho === 1 ? [45, 90, 135].map(a => { const r1 = 22, r2 = 28, c = Math.cos(a * Math.PI / 180), s = -Math.sin(a * Math.PI / 180); return `<line x1="${(x + r1 * c).toFixed(1)}" y1="${(40 + r1 * s).toFixed(1)}" x2="${(x + r2 * c).toFixed(1)}" y2="${(40 + r2 * s).toFixed(1)}" stroke="#E2B23A" stroke-width="2" stroke-linecap="round"/>`; }).join('') : '';
  const fill = brilho === 2 ? '#F7D86A' : brilho === 1 ? '#F3E7B5' : 'var(--surface)';
  return raios + `<circle cx="${x}" cy="40" r="15" fill="${fill}" stroke="var(--ink)" stroke-width="1.8"/><rect x="${x - 7}" y="54" width="14" height="9" fill="var(--muted)"/>` +
    `<line x1="${x - 4}" y1="63" x2="${x - 14}" y2="104" stroke="var(--ink)" stroke-width="1.6"/><line x1="${x + 4}" y1="63" x2="${x + 14}" y2="104" stroke="var(--ink)" stroke-width="1.6"/>` +
    `<path d="M${x - 32} 82 V138 Q${x - 32} 144 ${x - 26} 144 H${x + 26} Q${x + 32} 144 ${x + 32} 138 V82" fill="none" stroke="var(--ink)" stroke-width="2"/><rect x="${x - 30}" y="96" width="60" height="46" fill="var(--plot2)" opacity=".22"/>` +
    tx(x, 162, lab, 'pt');
};
const FIG_LAMP = fig('0 0 330 170', 'Três montagens iguais de teste de condutividade elétrica, cada uma com dois fios mergulhados em uma solução e ligados a uma lâmpada. Na solução 1, a lâmpada acende com brilho forte. Na solução 2, acende com brilho fraco. Na solução 3, a lâmpada fica apagada.',
  _lamp(55, 2, 'solução 1') + _lamp(165, 1, 'solução 2') + _lamp(275, 0, 'solução 3'), 330);

/* L2 Q10: cores do indicador de repolho roxo */
const FIG_REPOLHO = (() => {
  const faixas = [[1, 3, '#D7263D', 'vermelho'], [3, 6, '#E06AA0', 'rosa'], [6, 8, '#7B4BA8', 'roxo'], [8, 9, '#3E6FC2', 'azul'], [9, 13, '#3FAE5A', 'verde'], [13, 14, '#E2C23A', 'amarelo']];
  const x = v => 20 + (v - 1) * 23;
  let s = faixas.map(([a, b, c, n], i) => `<rect x="${x(a)}" y="30" width="${(b - a) * 23}" height="26" fill="${c}"/>` +
    `<text x="${x((a + b) / 2)}" y="${i % 2 ? 76 : 22}" text-anchor="middle" class="pt pt-strong">${n}</text>`).join('');
  s += `<rect x="${x(1)}" y="30" width="${13 * 23}" height="26" fill="none" stroke="var(--ink)" stroke-width="1.4"/>`;
  for (let v = 1; v <= 14; v++) s += `<line x1="${x(v)}" y1="56" x2="${x(v)}" y2="60" stroke="var(--ink)"/>` + (v % 2 === 1 ? `<text x="${x(v)}" y="${v % 2 ? 92 : 92}" text-anchor="middle" class="pt">${v}</text>` : '');
  s += tx(170, 108, 'pH', 'pt');
  return fig('0 0 340 114', 'Faixas de cor do extrato de repolho roxo conforme o pH: vermelho de pH 1 a 3; rosa de 3 a 6; roxo de 6 a 8; azul de 8 a 9; verde de 9 a 13; amarelo de 13 a 14.', s, 340);
})();

/* ===================== Lista 1 · básica ===================== */
const Q_INO1 = [
  {
    nivel: 'básico',
    mod: 'Inédita. Identificar base pela fórmula (soda cáustica em desentupidores). H24.',
    text: `Desentupidores de pia vendidos em supermercados contêm soda cáustica, uma substância muito corrosiva que, em água, libera íons hidroxila, ${qf('OH^-')}, e por isso é classificada como base.
      Entre as substâncias abaixo, a que pertence à função base é`,
    opts: [qf('HCl') + '.', qf('NaOH') + '.', qf('NaCl') + '.', qf('CaO') + '.', qf('H2SO4') + '.'],
    ans: 1,
    hint: 'Procure a fórmula que tem um metal ligado ao grupo OH.',
    steps: [
      ['Como reconhecer', 'Bases de Arrhenius: metal + grupo OH, que se solta como ' + qf('OH^-') + ' na água.'],
      ['Resposta', `${qf('NaOH')} (hidróxido de sódio) → ${qf('Na^+')} + ${qf('OH^-')}: <span class="hl">${qf('NaOH')}</span>.`]
    ],
    alt: 'Pela "cara" da fórmula: ácido começa com H (HCl, H₂SO₄); base termina com OH (NaOH); sal é metal + resto de ácido (NaCl); óxido é elemento + O (CaO).',
    warn: erros([
      [qf('HCl') + ':', 'é ácido: em água libera ' + qf('H^+') + ', não ' + qf('OH^-') + '.'],
      [qf('NaCl') + ':', 'é sal: tem o sódio, mas não tem o grupo OH.'],
      [qf('CaO') + ':', 'é óxido (básico): forma base ao reagir com a água, mas ele mesmo não tem OH.'],
      [qf('H2SO4') + ':', 'é ácido; o oxigênio na fórmula não significa que exista o grupo OH livre.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Identificar sais pela fórmula em produtos domésticos. H24.',
    text: `Um estudante listou alguns produtos que encontrou em casa e pesquisou a fórmula da principal substância de cada um.
      ${tabela(['Produto', 'Substância principal'], [['ácido muriático', qf('HCl')], ['soda cáustica', qf('NaOH')], ['sal de cozinha', qf('NaCl')], ['fermento (bicarbonato)', qf('NaHCO3')], ['cal virgem', qf('CaO')]])}
      As substâncias da tabela que pertencem à função sal são`,
    opts: [qf('HCl') + ' e ' + qf('NaCl') + '.', qf('NaOH') + ' e ' + qf('NaHCO3') + '.', qf('NaCl') + ' e ' + qf('CaO') + '.', qf('NaCl') + ' e ' + qf('NaHCO3') + '.', qf('HCl') + ' e ' + qf('NaHCO3') + '.'],
    ans: 3,
    hint: 'Um sal tem o cátion de uma base (um metal, por exemplo) e o ânion de um ácido. Ele não é ácido de fórmula começando com H, nem tem OH, nem é só metal + O.',
    steps: [
      ['Classificando', `${qf('HCl')}: ácido · ${qf('NaOH')}: base · ${qf('NaCl')}: sal (${qf('Na^+')} e ${qf('Cl^-')}) · ${qf('NaHCO3')}: sal (${qf('Na^+')} e ${qf('HCO3^-')}) · ${qf('CaO')}: óxido.`],
      ['Resposta', `<span class="hl">${qf('NaCl')} e ${qf('NaHCO3')}</span>`]
    ],
    alt: 'O bicarbonato tem um H na fórmula, mas no meio, preso ao ânion ' + qf('HCO3^-') + '. O que define o sal é ter um cátion diferente de ' + qf('H^+') + ' ligado ao ânion de um ácido.',
    warn: erros([
      [qf('HCl') + ' e ' + qf('NaCl') + ':', 'acertou o NaCl, mas o HCl é ácido (começa com H e libera ' + qf('H^+') + ').'],
      [qf('NaOH') + ' e ' + qf('NaHCO3') + ':', 'acertou o bicarbonato, mas o NaOH é base (tem OH).'],
      [qf('NaCl') + ' e ' + qf('CaO') + ':', 'acertou o NaCl, mas o CaO é óxido: só tem metal e oxigênio.'],
      [qf('HCl') + ' e ' + qf('NaHCO3') + ':', 'achou que o cloro faz do HCl um sal, como no NaCl; o HCl é o ácido.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Caráter básico de óxido de metal (cal virgem). H24 e H18.',
    text: `A cal virgem é usada na construção civil e na agricultura. Ao ser misturada com água, ela reage e forma a cal hidratada, uma base, liberando calor.
      Entre os óxidos abaixo, o que, ao reagir com a água, forma uma base é`,
    opts: [qf('CaO') + '.', qf('CO2') + '.', qf('SO2') + '.', qf('SO3') + '.', qf('NO2') + '.'],
    ans: 0,
    hint: 'Óxidos de metais e óxidos de não metais se comportam de modo oposto com a água. Qual dos elementos ligados ao oxigênio é um metal?',
    steps: [
      ['Óxido de metal', `O cálcio é metal: ${qf('CaO')} é óxido básico.<div class="eq">${qf('CaO + H2O -> Ca(OH)2')}</div>`],
      ['Os outros', `C, S e N são não metais: ${qf('CO2')}, ${qf('SO2')}, ${qf('SO3')} e ${qf('NO2')} são óxidos ácidos (formam ácidos com a água).`],
      ['Resposta', `<span class="hl">${qf('CaO')}</span>`]
    ],
    alt: 'Por isso a cal é usada para corrigir solos ácidos e tratar efluentes: o óxido básico neutraliza ácidos. Cuidado: a reação com a água esquenta muito e a cal irrita a pele e os olhos.',
    warn: erros([
      [qf('CO2') + ':', 'é óxido ácido: com a água forma ácido carbônico (é o que deixa a água com gás levemente ácida).'],
      [qf('SO2') + ':', 'é óxido ácido, um dos causadores da chuva ácida.'],
      [qf('SO3') + ':', 'é óxido ácido: com a água forma ácido sulfúrico.'],
      [qf('NO2') + ':', 'é óxido ácido, liberado pelos motores; também causa chuva ácida.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Leitura da escala de pH com produtos do cotidiano (valores aproximados). H17 e H24.',
    text: `A figura mostra os valores aproximados de pH de alguns produtos comuns.
      ${FIG_ESCALA}
      Os produtos de caráter básico são`,
    opts: ['café, água pura e leite de magnésia.', 'café e água pura.', 'leite de magnésia e água sanitária.', 'água pura e leite de magnésia.', 'suco de limão e água sanitária.'],
    ans: 2,
    hint: 'Em que valor de pH uma solução é neutra? Os básicos estão de que lado desse valor?',
    steps: [
      ['A escala', 'A 25 °C: pH < 7 é ácido; pH = 7 é neutro; pH > 7 é básico.'],
      ['Leitura', 'Acima de 7: leite de magnésia (10) e água sanitária (12).'],
      ['Resposta', '<span class="hl">leite de magnésia e água sanitária</span>']
    ],
    alt: 'Quanto mais longe do 7, mais forte o caráter: o limão (pH 2) é bem mais ácido que o café (pH 5), e a água sanitária (pH 12) é mais básica que o leite de magnésia (pH 10).',
    warn: erros([
      ['café, água pura e leite de magnésia:', 'pegou tudo do meio da escala para a direita; o café (pH 5) é ácido e a água pura (pH 7) é neutra.'],
      ['café e água pura:', 'o café é ácido e a água pura é neutra.'],
      ['água pura e leite de magnésia:', 'acertou o leite de magnésia, mas a água pura (pH 7) é neutra.'],
      ['suco de limão e água sanitária:', 'escolheu os extremos da escala; o limão está no lado ácido.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Força de ácidos por modelo de partículas (ionização total × parcial). H17 e H24.',
    text: `A figura representa, com partículas, duas soluções aquosas de mesma concentração, preparadas com os ácidos HX e HY. As moléculas de água não foram desenhadas.
      ${FIG_IONIZ}
      O ácido forte e a justificativa correta são:`,
    opts: ['HY, pois mantém mais moléculas inteiras dissolvidas na solução.', 'HY, pois libera menos íons e é mais concentrado.', 'HX, pois suas moléculas não se quebram na água.', 'os dois, pois ambos têm hidrogênio ionizável.', 'HX, pois quase todas as suas moléculas se ionizaram.'],
    ans: 4,
    hint: 'Ácido forte é o que "se desfaz" em íons quase por completo na água. Em qual béquer quase não sobraram moléculas inteiras?',
    steps: [
      ['Solução 1', 'Só íons ' + qf('H^+') + ' e X⁻: o HX se ionizou praticamente todo.'],
      ['Solução 2', 'Quase tudo continua como HY inteiro; poucas moléculas se ionizaram.'],
      ['Resposta', '<span class="hl">HX, pois quase todas as suas moléculas se ionizaram</span>. HY é ácido fraco.']
    ],
    alt: 'Mais íons ' + qf('H^+') + ' na mesma concentração = solução mais ácida (pH menor) e que conduz melhor a corrente elétrica. É o que acontece com HCl (forte) e ácido acético do vinagre (fraco).',
    warn: erros([
      ['HY, pois tem mais moléculas inteiras:', 'inverteu a ideia: moléculas inteiras são as que NÃO se ionizaram; isso é sinal de ácido fraco.'],
      ['HY, pois libera menos íons e é mais concentrado:', 'as duas soluções têm a mesma concentração; liberar menos íons indica ácido fraco.'],
      ['HX, pois suas moléculas não se quebram:', 'acertou o ácido, mas a justificativa é o contrário: as moléculas de HX se ionizaram.'],
      ['os dois:', 'ter H ionizável faz a substância ser ácido, mas a força depende de quanto ela ioniza.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Inspirada nos itens do ENEM sobre chuva ácida (ENEM 2023). Óxidos ácidos causadores. H24 e H30 (avaliar propostas de intervenção ambiental).',
    text: `A chuva ácida danifica monumentos, plantações e lagos. Ela acontece quando gases lançados por indústrias, usinas termelétricas e veículos reagem com a água da atmosfera, formando ácidos.
      Os dois gases que mais contribuem para a formação da chuva ácida são`,
    opts: [qf('O2') + ' e ' + qf('N2') + '.', qf('SO2') + ' e ' + qf('NO2') + '.', qf('CH4') + ' e ' + qf('H2O') + '.', qf('CO') + ' e ' + qf('CH4') + '.', qf('NH3') + ' e ' + qf('O2') + '.'],
    ans: 1,
    hint: 'Quais gases são óxidos de não metal capazes de formar ácidos fortes com a água?',
    steps: [
      ['Óxidos ácidos', `${qf('SO2')} (da queima de combustíveis com enxofre) e ${qf('NO2')} (dos motores) reagem com a água e o oxigênio do ar.`],
      ['Ácidos formados', `<div class="eq">${qf('SO2')} → ${qf('H2SO4')} (ácido sulfúrico)</div><div class="eq">${qf('NO2')} → ${qf('HNO3')} (ácido nítrico)</div>Resposta: <span class="hl">${qf('SO2')} e ${qf('NO2')}</span>.`]
    ],
    alt: 'Toda chuva é levemente ácida (pH ≈ 5,6) por causa do ' + qf('CO2') + ' do ar, que forma ácido carbônico, um ácido fraco. A chuva ácida, com pH abaixo de 5,6, vem dos óxidos de enxofre e nitrogênio, que formam ácidos fortes.',
    warn: erros([
      [qf('O2') + ' e ' + qf('N2') + ':', 'são os principais gases do ar, mas não são óxidos e não formam ácido com a água.'],
      [qf('CH4') + ' e ' + qf('H2O') + ':', 'o metano é gás de efeito estufa, mas não forma ácido; o vapor de água participa da chuva ácida, mas não é ele que a torna ácida.'],
      [qf('CO') + ' e ' + qf('CH4') + ':', 'são poluentes, mas o CO é óxido neutro e o metano não é óxido.'],
      [qf('NH3') + ' e ' + qf('O2') + ':', 'a amônia deixa a água básica, o oposto de ácida.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. pH de solos e calagem com calcário (sal de caráter básico), a partir de gráfico. Faixa de pH ideal simplificada no enunciado. H17 e H24 e H30.',
    text: `Um agrônomo analisou o solo de três talhões de uma fazenda onde será plantada soja. Considere que essa cultura se desenvolve bem em solos com pH a partir de 5,5. Para os talhões com pH abaixo desse valor, ele recomendou a calagem, que é a aplicação de calcário (${qf('CaCO3')}) no solo.
      ${FIG_SOLO}
      Os talhões que precisam de calagem e o motivo do uso do calcário são:`,
    opts: ['1 e 3, pois o calcário tem caráter ácido e reduz o pH.', '2, pois o calcário tem caráter básico e eleva o pH.', '2, pois o calcário tem caráter ácido e reduz o pH.', '1 e 3, pois o calcário tem caráter básico e eleva o pH.', 'todos, pois o calcário tem caráter básico e eleva o pH.'],
    ans: 3,
    hint: 'Quais barras ficam abaixo da linha de pH 5,5? Para corrigir um solo ácido, o pH precisa subir ou descer?',
    steps: [
      ['Leitura', 'Abaixo de 5,5: talhão 1 (4,5) e talhão 3 (5,0). O talhão 2 (6,0) já está adequado.'],
      ['O calcário', `${qf('CaCO3')} é um sal de ácido fraco (carbônico) com base forte: tem caráter básico e neutraliza a acidez do solo.<div class="eq">${qf('CaCO3 + 2 H^+ -> Ca^2+ + H2O + CO2')}</div>`],
      ['Resposta', '<span class="hl">1 e 3, pois o calcário tem caráter básico e eleva o pH</span>']
    ],
    alt: 'Neutralizar = consumir os ' + qf('H^+') + '. Com menos ' + qf('H^+') + ', o pH sobe. Além disso, o calcário fornece cálcio para as plantas.',
    warn: erros([
      ['1 e 3, caráter ácido:', 'acertou os talhões, mas um material ácido deixaria o solo ainda mais ácido.'],
      ['2, caráter básico:', 'inverteu a leitura: o talhão 2 é o único que já está acima de 5,5.'],
      ['2, caráter ácido:', 'inverteu a leitura e o caráter do calcário.'],
      ['todos:', 'o talhão 2 já tem pH adequado; calagem ali elevaria o pH sem necessidade.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Acidificação dos oceanos a partir de gráfico de pH (valores aproximados de séries de medição). H17 e H24 e H30.',
    text: `Parte do gás carbônico lançado na atmosfera pela queima de combustíveis é absorvida pelos oceanos. O gráfico mostra valores aproximados do pH médio da superfície de um oceano ao longo de 30 anos.
      ${FIG_OCEANO}
      De acordo com o gráfico, nesse período a água do oceano`,
    opts: ['ficou mais ácida, pois o pH diminuiu.', 'ficou mais básica, pois o pH diminuiu.', 'tornou-se ácida, pois o pH ficou abaixo de 7.', 'ficou neutra, pois o pH se aproximou de 8.', 'não mudou, pois a variação de pH é pequena.'],
    ans: 0,
    hint: 'Quando o pH diminui, a quantidade de ' + qf('H^+') + ' aumenta ou diminui? E os valores do gráfico estão acima ou abaixo de 7?',
    steps: [
      ['Leitura', 'O pH caiu de cerca de 8,11 para 8,05. Todos os valores continuam acima de 7: a água do mar ainda é levemente básica.'],
      ['Interpretação', `Diminuir o pH é aumentar a acidez. O ${qf('CO2')} é óxido ácido:<div class="eq">${qf('CO2 + H2O <=> H2CO3 <=> H^+ + HCO3^-')}</div>`],
      ['Resposta', '<span class="hl">ficou mais ácida, pois o pH diminuiu</span>. É a chamada acidificação dos oceanos.']
    ],
    alt: 'A queda parece pequena, mas o pH é uma escala de potências de 10: cair 0,06 já é cerca de 15% mais ' + qf('H^+') + '. Corais e moluscos sentem esse efeito na formação de suas estruturas de carbonato.',
    warn: erros([
      ['ficou mais básica:', 'inverteu a escala: pH menor significa mais ' + qf('H^+') + ', mais ácido.'],
      ['tornou-se ácida, abaixo de 7:', 'os valores do gráfico continuam acima de 8; o oceano está menos básico, mas não ficou ácido.'],
      ['ficou neutra:', 'neutro é pH 7; os valores estão perto de 8 e continuam básicos.'],
      ['não mudou:', 'a escala de pH é logarítmica: pequenas mudanças de pH representam mudanças grandes de ' + qf('H^+') + '.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Base forte × base fraca (antiácido de Mg(OH)2 × soda cáustica). H24 e H18.',
    text: `O leite de magnésia, uma suspensão de hidróxido de magnésio, ${qf('Mg(OH)2')}, é usado como antiácido. Já o hidróxido de sódio, ${qf('NaOH')}, que também neutraliza ácidos, jamais pode ser ingerido.
      O hidróxido de sódio não pode ser usado como antiácido porque`,
    opts: ['é um ácido forte, que aumentaria a acidez do estômago.', 'é um sal neutro, que não reage com o ácido do estômago.', 'é uma base fraca, que não neutralizaria o ácido estomacal.', 'é um óxido básico, que reagiria com a água do estômago.', 'é uma base forte e solúvel, corrosiva para os tecidos.'],
    ans: 4,
    hint: 'As duas substâncias são bases. O que muda entre elas: a função ou a força e a solubilidade?',
    steps: [
      ['As duas são bases', 'Ambas têm o grupo OH. A diferença está na força e na solubilidade.'],
      ['NaOH', 'Muito solúvel e totalmente dissociado: libera muito ' + qf('OH^-') + ' de uma vez. É corrosivo e destrói tecidos (por isso desentope canos).'],
      [qf('Mg(OH)2'), 'Pouco solúvel em água: libera ' + qf('OH^-') + ' aos poucos, neutralizando o excesso de ácido sem agredir o organismo.<div class="eq"><span class="hl">base forte e solúvel, corrosiva</span></div>']
    ],
    alt: 'O "leite" do leite de magnésia é o próprio ' + qf('Mg(OH)2') + ' que não se dissolveu, em suspensão. Ele vai se dissolvendo conforme o ácido do estômago o consome.',
    warn: erros([
      ['ácido forte:', 'o NaOH é base (tem OH), não ácido.'],
      ['sal neutro:', 'o NaOH não é sal e reage, sim, com ácidos.'],
      ['base fraca:', 'trocou: a base fraca é o ' + qf('Mg(OH)2') + '; o NaOH é base forte.'],
      ['óxido básico:', 'óxido tem só dois elementos (ex.: CaO); o NaOH é base.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Caráter de sais e neutralização no cotidiano (picada de formiga, ácido fórmico). H24 e H18.',
    text: `A picada de algumas formigas arde porque elas injetam ácido fórmico na pele. Para aliviar o ardor, recomenda-se lavar o local com água e sabão ou aplicar uma substância que neutralize o ácido.
      Para neutralizar o ácido da picada, a melhor escolha é`,
    opts: ['vinagre diluído, de caráter ácido.', 'suco de limão, de caráter ácido.', 'solução de bicarbonato, de caráter básico.', 'solução de sal de cozinha, de caráter neutro.', 'água com açúcar, de caráter básico.'],
    ans: 2,
    hint: 'Para neutralizar um ácido, é preciso uma substância de caráter oposto. Qual dos produtos é básico de verdade?',
    steps: [
      ['Neutralização', 'Ácido + substância básica → sal + água. Precisa de algo com caráter básico.'],
      ['Bicarbonato', `${qf('NaHCO3')} é sal de ácido fraco (carbônico) com base forte (NaOH): em água, tem caráter básico.`],
      ['Resposta', '<span class="hl">solução de bicarbonato, de caráter básico</span>']
    ],
    alt: 'O bicarbonato reage com ácidos liberando ' + qf('CO2') + ' (as bolhinhas). É a mesma reação que faz o fermento crescer o bolo e que alivia a azia.',
    warn: erros([
      ['vinagre:', 'é ácido: somaria acidez em vez de neutralizar.'],
      ['suco de limão:', 'é ácido, como o vinagre.'],
      ['sal de cozinha:', 'NaCl é sal neutro (ácido forte + base forte): não neutraliza ácido.'],
      ['água com açúcar:', 'açúcar não é base; a solução é neutra e não reage com o ácido.']
    ])
  }
];

/* ===================== Lista 2 · intermediária ===================== */
const Q_INO2 = [
  {
    nivel: 'intermediário',
    mod: 'Inédita. Classificar ácido, base, sal e óxido pela fórmula, com fórmulas mais longas. H24.',
    text: `Uma indústria de alimentos e materiais usa, em diferentes processos, ácido fosfórico (acidulante de refrigerantes), cal hidratada (tratamento de água), carbonato de sódio (fabricação de vidro) e óxido de alumínio (abrasivos).
      A sequência que apresenta, nesta ordem, um ácido, uma base, um sal e um óxido é`,
    opts: [qf('HNO3') + ', ' + qf('NaCl') + ', ' + qf('KOH') + ' e ' + qf('CO2') + '.', qf('Al(OH)3') + ', ' + qf('H3PO4') + ', ' + qf('Na2CO3') + ' e ' + qf('Al2O3') + '.', qf('H3PO4') + ', ' + qf('Ca(OH)2') + ', ' + qf('Na2CO3') + ' e ' + qf('Al2O3') + '.', qf('H2SO4') + ', ' + qf('Mg(OH)2') + ', ' + qf('CaO') + ' e ' + qf('KCl') + '.', qf('Na2SO4') + ', ' + qf('KOH') + ', ' + qf('HCl') + ' e ' + qf('MgO') + '.'],
    ans: 2,
    hint: 'Confira as quatro posições de cada alternativa: ácido começa com H; base tem OH; sal é cátion + ânion de ácido; óxido é elemento + O.',
    steps: [
      ['Ácido', qf('H3PO4') + ': começa com H ionizável.'],
      ['Base e sal', qf('Ca(OH)2') + ': metal + OH. ' + qf('Na2CO3') + ': ' + qf('Na^+') + ' com o ânion ' + qf('CO3^2-') + '.'],
      ['Óxido', `${qf('Al2O3')}: alumínio + oxigênio.<div class="eq"><span class="hl">${qf('H3PO4')}, ${qf('Ca(OH)2')}, ${qf('Na2CO3')} e ${qf('Al2O3')}</span></div>`]
    ],
    alt: 'Uma estratégia de prova: verifique só a primeira posição. Ácido precisa começar com H: isso já elimina as alternativas que começam com Al(OH)₃ e com Na₂SO₄.',
    warn: erros([
      [qf('HNO3') + ', ' + qf('NaCl') + '...:', 'a ordem está trocada: NaCl é sal e KOH é base.'],
      [qf('Al(OH)3') + ', ' + qf('H3PO4') + '...:', 'sal e óxido certos, mas trocou as duas primeiras posições: começa com uma base e depois um ácido.'],
      [qf('H2SO4') + ', ' + qf('Mg(OH)2') + '...:', 'ácido e base certos, mas CaO é óxido e KCl é sal (ordem trocada).'],
      [qf('Na2SO4') + ', ' + qf('KOH') + '...:', 'Na₂SO₄ é sal e HCl é ácido: a ordem não confere.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Força de ácidos pelo grau de ionização (gráfico de barras, valores aproximados para soluções 0,1 mol/L). H17 e H24.',
    text: `O grau de ionização (α) indica a porcentagem das moléculas de um ácido que se ionizam em água. O gráfico mostra valores aproximados de α para soluções de quatro ácidos, todas com a mesma concentração.
      ${FIG_ALFA}
      A ordem decrescente de força desses ácidos é:`,
    opts: ['HCl > HF > ácido acético > HCN.', 'HCN > ácido acético > HF > HCl.', 'HF > HCl > ácido acético > HCN.', 'HCl > ácido acético > HF > HCN.', 'ácido acético > HCl > HF > HCN.'],
    ans: 0,
    hint: 'Quanto maior a porcentagem de moléculas ionizadas, mais ' + qf('H^+') + ' em solução. Ordene as barras da maior para a menor.',
    steps: [
      ['Critério', 'Mesma concentração: o ácido mais forte é o de maior α.'],
      ['Ordem', '92% > 8% > 1,3% > 0,01%.<div class="eq"><span class="hl">HCl > HF > ácido acético > HCN</span></div>']
    ],
    alt: 'Classificação usual: α > 50% forte (HCl); 5% a 50% moderado (HF); α < 5% fraco (ácido acético, HCN). O HF é moderado mesmo tendo flúor, o elemento mais eletronegativo.',
    warn: erros([
      ['HCN > ... > HCl:', 'inverteu a ordem: barra maior é ácido mais forte.'],
      ['HF > HCl > ...:', 'achou que o flúor, por ser mais eletronegativo, torna o HF mais forte que o HCl; o gráfico mostra o contrário.'],
      ['HCl > ácido acético > HF > HCN:', 'trocou o HF (8%) com o ácido acético (1,3%).'],
      ['ácido acético > HCl > ...:', 'achou que o ácido do vinagre é forte por ser conhecido; ele é fraco.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Força de oxiácidos pela regra prática (nº O − nº H), dada no enunciado. H24.',
    text: `Uma regra prática para estimar a força de um oxiácido é calcular a diferença entre o número de átomos de oxigênio e o número de hidrogênios ionizáveis da fórmula: quanto maior a diferença, mais forte o ácido. Considere que todos os hidrogênios das fórmulas abaixo são ionizáveis.
      Entre os ácidos abaixo, o mais forte é`,
    opts: [qf('H3BO3') + '.', qf('HClO') + '.', qf('H3PO4') + '.', qf('HNO2') + '.', qf('HClO4') + '.'],
    ans: 4,
    hint: 'Faça a conta O − H para cada fórmula e compare.',
    steps: [
      ['Diferenças', `${qf('H3BO3')}: 3 − 3 = 0 · ${qf('HClO')}: 1 − 1 = 0 · ${qf('H3PO4')}: 4 − 3 = 1 · ${qf('HNO2')}: 2 − 1 = 1 · ${qf('HClO4')}: 4 − 1 = 3`],
      ['Resposta', `A maior diferença é a do <span class="hl">${qf('HClO4')}</span> (ácido perclórico, muito forte).`]
    ],
    alt: 'Escala da regra: 0 fraco, 1 moderado, 2 forte, 3 muito forte. O ácido sulfúrico, ' + qf('H2SO4') + ', dá 4 − 2 = 2: forte.',
    warn: erros([
      [qf('H3BO3') + ':', 'diferença 0: é o mais fraco da lista (ácido bórico, usado até em água boricada).'],
      [qf('HClO') + ':', 'tem cloro, como o mais forte, mas a diferença é 0; a regra olha O e H, não o cloro.'],
      [qf('H3PO4') + ':', 'tem 4 oxigênios, como o mais forte, mas também 3 H: diferença 1.'],
      [qf('HNO2') + ':', 'diferença 1: moderado.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Chuva ácida e significado da escala de pH (fator 10 por unidade), com gráfico de barras. H17 e H24.',
    text: `A chuva natural, não poluída, tem pH próximo de 5,6. O gráfico mostra o pH médio da chuva em três cidades.
      ${FIG_CHUVA}
      A concentração de íons ${qf('H^+')} na chuva da cidade 1 é quantas vezes maior que na chuva da cidade 3?`,
    opts: ['1,5.', '2.', '10.', '100.', '1 000.'],
    ans: 3,
    hint: 'Cada unidade a menos na escala de pH multiplica a concentração de ' + qf('H^+') + ' por quanto?',
    steps: [
      ['Diferença de pH', '6,0 − 4,0 = 2 unidades.'],
      ['Escala de potências de 10', `pH 6 → [${qf('H^+')}] = 10⁻⁶ mol/L · pH 4 → 10⁻⁴ mol/L.<div class="eq">${f('10⁻⁴', '10⁻⁶')} = 10² = <span class="hl">100</span></div>`]
    ],
    alt: 'Regra prática: 1 unidade de pH = 10 vezes; 2 unidades = 10 × 10 = 100 vezes; 3 unidades = 1 000 vezes.',
    warn: erros([
      ['1,5:', 'dividiu os valores de pH (6 ÷ 4); o pH é uma escala de potências de 10.'],
      ['2:', 'deu a diferença de pH, não a razão entre as concentrações.'],
      ['10:', 'considerou só uma unidade de pH; a diferença é de duas.'],
      ['1 000:', 'contou três unidades, como se comparasse com a água pura (pH 7).']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Acidificação dos oceanos: CO2 como óxido ácido e consumo de carbonato. H24 e H30.',
    text: `Corais e moluscos usam íons carbonato, ${qf('CO3^2-')}, dissolvidos na água do mar para construir esqueletos e conchas de ${qf('CaCO3')}. O aumento do gás carbônico na atmosfera afeta esses organismos por causa das reações:
      <div class="eq">${qf('CO2 + H2O <=> H2CO3 <=> H^+ + HCO3^-')}</div>
      <div class="eq">${qf('H^+ + CO3^2- -> HCO3^-')}</div>
      O aumento de ${qf('CO2')} prejudica esses organismos porque`,
    opts: ['o CO₂ é um óxido básico, que aumenta o pH e dissolve as conchas dos animais.', 'o CO₂ é um óxido ácido, que libera H⁺ e reduz o carbonato disponível.', 'o CO₂ é um óxido neutro, que não altera o pH, mas aquece a água.', 'o CO₂ forma uma base forte, que consome o carbonato das conchas.', 'o CO₂ é um óxido ácido, que aumenta o pH e o carbonato disponível.'],
    ans: 1,
    hint: 'Siga as equações: o que o ' + qf('CO2') + ' produz ao reagir com a água? E o que esse produto faz com o carbonato?',
    steps: [
      ['Óxido ácido', 'O ' + qf('CO2') + ' forma ácido carbônico, que libera ' + qf('H^+') + ': o pH diminui.'],
      ['Carbonato', 'Os ' + qf('H^+') + ' reagem com ' + qf('CO3^2-') + ' e o transformam em ' + qf('HCO3^-') + '. Sobra menos carbonato para formar ' + qf('CaCO3') + '.'],
      ['Resposta', '<span class="hl">óxido ácido, que libera H⁺ e reduz o carbonato disponível</span>']
    ],
    alt: 'O mesmo raciocínio explica por que o vinagre "come" o calcário: ácido + carbonato → gás carbônico. Num oceano mais ácido, conchas finas podem até começar a se dissolver.',
    warn: erros([
      ['óxido básico, aumenta o pH:', 'o CO₂ é óxido de não metal (ácido); o pH do mar diminui.'],
      ['óxido neutro, aquece a água:', 'o aquecimento global existe, mas aqui a pergunta é sobre a química: o CO₂ altera, sim, o pH.'],
      ['forma uma base forte:', 'com a água o CO₂ forma ácido carbônico, não base.'],
      ['óxido ácido, aumenta o pH:', 'acertou a função, mas ácido diminui o pH e consome carbonato.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Caráter ácido de sal de ácido forte e base fraca (fertilizantes amoniacais acidificam o solo). H24 e H30.',
    text: `Fertilizantes com íon amônio, como o cloreto de amônio, tendem a acidificar o solo com o uso contínuo. Isso acontece porque o caráter de um sal em água depende da força do ácido e da base que o originam: um sal de ácido forte com base fraca tem caráter ácido.
      Entre os sais abaixo, o que, dissolvido em água, forma uma solução de caráter ácido é`,
    opts: [qf('NaCl') + '.', qf('Na2CO3') + '.', qf('KNO3') + '.', qf('CaCO3') + '.', qf('NH4Cl') + '.'],
    ans: 4,
    hint: 'Para cada sal, pense de qual ácido e de qual base ele vem. Qual deles vem de ácido forte e base fraca?',
    steps: [
      ['Origem dos sais', `${qf('NaCl')}: HCl (forte) + NaOH (forte) → neutro · ${qf('KNO3')}: HNO₃ (forte) + KOH (forte) → neutro · ${qf('Na2CO3')} e ${qf('CaCO3')}: H₂CO₃ (fraco) + base forte → básico.`],
      [qf('NH4Cl'), 'HCl (forte) + NH₃ (base fraca) → <span class="hl">caráter ácido</span>.']
    ],
    alt: 'Quem "manda" no caráter do sal é o mais forte da dupla: ácido forte + base fraca → ácido; base forte + ácido fraco → básico. Empate de fortes → neutro.',
    warn: erros([
      [qf('NaCl') + ':', 'ácido forte com base forte: neutro.'],
      [qf('Na2CO3') + ':', 'ácido fraco com base forte: básico (é a barrilha, usada para elevar o pH de piscinas).'],
      [qf('KNO3') + ':', 'ácido forte com base forte: neutro, apesar de vir do ácido nítrico.'],
      [qf('CaCO3') + ':', 'é o calcário, de caráter básico: é usado justamente para corrigir solos ácidos.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Óxido neutro (CO) × óxidos ácidos e o conversor catalítico. H24 e H30.',
    text: `O conversor catalítico dos automóveis transforma o monóxido de carbono, ${qf('CO')}, um gás muito tóxico, em gás carbônico, ${qf('CO2')}. Apesar de ser perigoso para a saúde, o ${qf('CO')} não contribui diretamente para a chuva ácida.
      Isso acontece porque o monóxido de carbono`,
    opts: ['é um óxido básico, que neutraliza a chuva.', 'é um óxido ácido, mas muito pouco solúvel em água.', 'é um óxido neutro, que não reage com a água.', 'é um gás nobre, que não forma ligações.', 'é um óxido anfótero, que reage com ácidos.'],
    ans: 2,
    hint: 'Nem todo óxido de não metal é ácido. Alguns não reagem com água, ácidos ou bases. Como eles se chamam?',
    steps: [
      ['Óxidos neutros', `${qf('CO')}, ${qf('NO')} e ${qf('N2O')} são óxidos neutros (ou indiferentes): não reagem com a água, nem com ácidos ou bases.`],
      ['Resposta', '<span class="hl">é um óxido neutro, que não reage com a água</span>.']
    ],
    alt: 'Curiosidade: ao transformar CO em CO₂, o conversor troca um gás tóxico por um óxido ácido fraco (o mesmo da chuva natural, pH ≈ 5,6), muito menos perigoso que o CO.',
    warn: erros([
      ['óxido básico:', 'óxidos básicos são de metais (CaO, Na₂O); o carbono é não metal.'],
      ['óxido ácido pouco solúvel:', 'o CO não forma ácido com a água; quem forma é o CO₂.'],
      ['gás nobre:', 'gases nobres são elementos do grupo 18 (He, Ne...); o CO é uma substância composta.'],
      ['óxido anfótero:', 'anfóteros são óxidos como ZnO e Al₂O₃, que reagem com ácidos e com bases; o CO não reage.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Força de bases: NaOH (forte) × amônia (fraca) e pH. H24.',
    text: `Produtos de limpeza pesada usam hidróxido de sódio, ${qf('NaOH')}, e limpadores de vidros costumam usar amônia, ${qf('NH3')}. Considere duas soluções aquosas de mesma concentração, uma de cada substância.
      A solução de maior pH e a justificativa correta são:`,
    opts: ['NaOH, pois é uma base forte, quase totalmente dissociada.', 'NH₃, pois é uma base forte, quase totalmente ionizada.', 'NaOH, pois é uma base fraca, pouco dissociada em água.', 'NH₃, pois é uma base fraca, pouco ionizada em água.', 'as duas, pois soluções de mesma concentração têm o mesmo pH.'],
    ans: 0,
    hint: 'Maior pH = mais ' + qf('OH^-') + ' na solução. Qual das duas bases libera mais ' + qf('OH^-') + ' para a mesma concentração?',
    steps: [
      ['NaOH', 'Base forte: em água, praticamente todas as unidades se dissociam em ' + qf('Na^+') + ' e ' + qf('OH^-') + '.'],
      [qf('NH3'), `Base fraca: só uma pequena parte reage com a água.<div class="eq">${qf('NH3 + H2O <=> NH4^+ + OH^-')}</div>`],
      ['Resposta', '<span class="hl">NaOH, pois é uma base forte, quase totalmente dissociada</span>.']
    ],
    alt: 'Por isso o limpa-vidros pode ser usado com mais segurança e o NaOH exige luvas: mais ' + qf('OH^-') + ', mais corrosivo. Nunca misture produtos de limpeza: amônia com água sanitária libera gases tóxicos.',
    warn: erros([
      ['NH₃, base forte:', 'a amônia é base fraca: reage pouco com a água.'],
      ['NaOH, base fraca:', 'acertou a solução, mas o NaOH é base forte.'],
      ['NH₃, base fraca:', 'acertou a classificação da amônia, mas base fraca dá MENOR pH.'],
      ['as duas:', 'mesma concentração não significa mesmo pH: depende de quanto a base se dissocia.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Condutividade elétrica × força de ácidos e substância molecular (teste com lâmpada). H17 e H24.',
    text: `Em uma aula, três soluções aquosas de mesma concentração foram testadas em montagens com lâmpada: uma de ácido clorídrico (HCl), uma de ácido acético (do vinagre) e uma de sacarose (açúcar). O resultado está na figura.
      ${FIG_LAMP}
      As soluções 1, 2 e 3 são, respectivamente, de`,
    opts: ['ácido acético, HCl e sacarose.', 'sacarose, ácido acético e HCl.', 'HCl, sacarose e ácido acético.', 'HCl, ácido acético e sacarose.', 'ácido acético, sacarose e HCl.'],
    ans: 3,
    hint: 'A lâmpada acende quando há íons livres na solução. Qual substância forma muitos íons, qual forma poucos e qual não forma nenhum?',
    steps: [
      ['Íons e brilho', 'Brilho forte = muitos íons; fraco = poucos; apagada = nenhum íon.'],
      ['Cada solução', 'HCl é ácido forte (ioniza quase todo) → solução 1. Ácido acético é fraco (ioniza pouco) → solução 2. Sacarose é molecular e não ioniza → solução 3.'],
      ['Resposta', '<span class="hl">HCl, ácido acético e sacarose</span>']
    ],
    alt: 'O açúcar se dissolve na água, mas suas moléculas continuam inteiras. Dissolver não é o mesmo que ionizar.',
    warn: erros([
      ['ácido acético, HCl e sacarose:', 'trocou o ácido forte com o fraco.'],
      ['sacarose, ácido acético e HCl:', 'inverteu tudo: a sacarose não forma íons e não acende a lâmpada.'],
      ['HCl, sacarose e ácido acético:', 'achou que o açúcar conduz um pouco por estar dissolvido; quem conduz pouco é o ácido fraco.'],
      ['ácido acético, sacarose e HCl:', 'pôs o ácido forte na lâmpada apagada; ele é o que mais conduz.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Indicador natural (repolho roxo) e caráter de óxidos e sais em água. Faixas de cor aproximadas. H17 e H24.',
    text: `O extrato de repolho roxo muda de cor conforme o pH, como mostra a figura (faixas aproximadas).
      ${FIG_REPOLHO}
      Um estudante adicionou o extrato a três amostras: água com cal virgem (${qf('CaO')}) dissolvida, água com gás (com ${qf('CO2')} dissolvido, pH próximo de 4) e água com sal de cozinha (${qf('NaCl')}). As cores observadas foram, respectivamente,`,
    opts: ['rosa, verde e roxo.', 'verde, rosa e roxo.', 'verde, roxo e rosa.', 'vermelho, verde e roxo.', 'roxo, rosa e verde.'],
    ans: 1,
    hint: 'Classifique cada amostra como ácida, neutra ou básica: um óxido de metal, um óxido de não metal e um sal de ácido forte com base forte.',
    steps: [
      ['Cal virgem', `${qf('CaO')} é óxido básico: ${qf('CaO + H2O -> Ca(OH)2')}. Solução bem básica (pH ≈ 12) → verde.`],
      ['Água com gás', qf('CO2') + ' é óxido ácido; com pH ≈ 4 → rosa.'],
      ['Sal de cozinha', `${qf('NaCl')} é sal neutro (pH ≈ 7) → roxo.<div class="eq"><span class="hl">verde, rosa e roxo</span></div>`]
    ],
    alt: 'O roxo do repolho é a cor do próprio extrato em meio neutro: se a cor não muda, a amostra é neutra.',
    warn: erros([
      ['rosa, verde e roxo:', 'trocou o caráter dos dois óxidos: o de metal (CaO) é básico e o de não metal (CO₂) é ácido.'],
      ['verde, roxo e rosa:', 'acertou a cal, mas trocou a água com gás (ácida) com o sal (neutro).'],
      ['vermelho, verde e roxo:', 'achou que a cal é ácida e a água com gás, básica.'],
      ['roxo, rosa e verde:', 'achou que a cal não muda o pH e que o sal de cozinha é básico.']
    ])
  }
];
