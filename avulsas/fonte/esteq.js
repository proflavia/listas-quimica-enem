/* ---------- Estequiometria · listas avulsas 1 (básica) e 2 (intermediária), padrão ENEM ---------- */
const TOOLS_EST = [
  ['Massas atômicas (arredondadas)', 'H = 1 · C = 12 · N = 14 · O = 16 · Na = 23 · Mg = 24 · Al = 27 · S = 32 · Cl = 35,5 · Ca = 40 · Fe = 56 · Cu = 64'],
  ['Massa molar', 'Soma das massas atômicas de todos os átomos da fórmula, em g/mol. O índice multiplica só o átomo à sua esquerda; o índice fora do parêntese multiplica tudo o que está dentro dele. Ex.: Ca(OH)₂ = 40 + 2 × (16 + 1) = 74 g/mol.'],
  ['Quantidade de matéria', 'n = m / M (mol = g ÷ g/mol). 1 mol de qualquer substância tem 6,0 × 10²³ partículas.'],
  ['Balanceamento', 'O número de átomos de cada elemento tem de ser igual nos dois lados. Só se mexe nos coeficientes (números da frente), nunca nos índices. Dica: comece pelo elemento que aparece em menos substâncias e deixe H e O para o fim.'],
  ['Lei de Lavoisier', 'Em sistema fechado, massa dos reagentes = massa dos produtos.'],
  ['Regra de três', 'Os coeficientes da equação balanceada dão a proporção em mol. Monte a regra de três com as grandezas na mesma linha: "1 mol ― 44 g" e "x mol ― 88 g".']
];

/* L1 Q1: modelo da molécula de CO2 */
const FIG_CO2 = fig('0 0 300 120', 'Modelo de bolinhas de uma molécula de gás carbônico: uma bolinha escura de carbono no meio, ligada a duas bolinhas vermelhas de oxigênio, uma de cada lado, em linha reta. Abaixo, a legenda: bolinha escura, carbono; bolinha vermelha, oxigênio.',
  `<line x1="96" y1="44" x2="204" y2="44" stroke="var(--ink)" stroke-width="5"/>` +
  `<circle cx="96" cy="44" r="22" fill="${AT.O[0]}" stroke="var(--ink)" stroke-width="1.6"/><circle cx="150" cy="44" r="20" fill="${AT.C[0]}" stroke="var(--ink)" stroke-width="1.6"/><circle cx="204" cy="44" r="22" fill="${AT.O[0]}" stroke="var(--ink)" stroke-width="1.6"/>` +
  legendaAt(84, 100, [['C', 'carbono'], ['O', 'oxigênio']]), 300);

/* L1 Q5: síntese da amônia em bolinhas */
const _n2 = (x, y) => at(x, y, 'N') + at(x + 16, y, 'N');
const _h2 = (x, y) => at(x, y, 'H') + at(x + 11, y, 'H');
const _nh3 = (x, y) => at(x + 11, y + 12, 'H') + at(x - 11, y + 12, 'H') + at(x, y - 13, 'H') + at(x, y, 'N');
const FIG_NH3 = fig('0 0 340 150', 'Representação de uma reação com bolinhas. Antes da reação, à esquerda da seta: uma molécula formada por duas bolinhas azuis de nitrogênio e três moléculas formadas, cada uma, por duas bolinhas brancas de hidrogênio. Depois da reação, à direita da seta: duas moléculas iguais, cada uma com uma bolinha azul de nitrogênio ligada a três bolinhas brancas de hidrogênio. Legenda: azul, nitrogênio; branca, hidrogênio.',
  `<rect x="6" y="8" width="140" height="102" rx="10" fill="none" stroke="var(--line)" stroke-width="1.6"/><rect x="194" y="8" width="140" height="102" rx="10" fill="none" stroke="var(--line)" stroke-width="1.6"/>` +
  _n2(30, 36) + _h2(86, 30) + _h2(44, 80) + _h2(98, 74) +
  setaReacao(152, 188, 59) +
  _nh3(232, 56) + _nh3(296, 66) +
  tx(76, 104, 'antes', 'pt') + tx(264, 104, 'depois', 'pt') +
  legendaAt(84, 136, [['N', 'nitrogênio'], ['H', 'hidrogênio']]), 340);

/* L1 Q6: esquema de massas na queima do metano */
const _caixa = (x, y, w, l1, l2) => `<rect x="${x}" y="${y}" width="${w}" height="46" rx="8" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.8"/>` + tx(x + w / 2, y + 19, l1) + tx(x + w / 2, y + 37, l2, 'pt');
const FIG_METANO = fig('0 0 340 120', 'Esquema da queima completa do metano em um recipiente fechado. Reagentes: 16 g de metano e 64 g de gás oxigênio. Produtos: 44 g de gás carbônico e uma massa desconhecida de água, indicada por ponto de interrogação.',
  `<rect x="4" y="4" width="332" height="112" rx="12" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-dasharray="6 4"/>` +
  tx(170, 22, 'recipiente fechado', 'pt') +
  _caixa(14, 36, 70, '16 g', 'metano') + tx(92, 64, '+') + _caixa(100, 36, 64, '64 g', 'oxigênio') +
  setaReacao(168, 194, 59) +
  _caixa(198, 36, 64, '44 g', 'gás carb.') + tx(268, 64, '+') + _caixa(274, 36, 56, '?', 'água'), 340);

/* L1 Q9: rótulo de fermento/antiácido de bicarbonato */
const FIG_BIC = rotulo('Rótulo de um envelope: bicarbonato de sódio, fórmula NaHCO3. Conteúdo do envelope: 4,2 gramas. Uso: fermento químico e antiácido.',
  'BICARBONATO DE SÓDIO', ['Fórmula: NaHCO<tspan dy="4" style="font-size:10px">3</tspan><tspan dy="-4"> </tspan>', 'Conteúdo do envelope: 4,2 g', 'Uso culinário e antiácido'], 280);

/* L2 Q3: decomposição da água oxigenada em bolinhas */
const _h2o2 = (x, y) => at(x - 22, y - 8, 'H') + at(x + 22, y + 8, 'H') + at(x - 9, y, 'O') + at(x + 9, y, 'O');
const _h2o = (x, y) => at(x - 12, y + 9, 'H') + at(x + 12, y + 9, 'H') + at(x, y, 'O');
const _o2 = (x, y) => at(x - 9, y, 'O') + at(x + 9, y, 'O');
const FIG_H2O2 = fig('0 0 340 150', 'Representação com bolinhas da decomposição da água oxigenada. Antes, à esquerda da seta: duas moléculas iguais, cada uma com duas bolinhas vermelhas de oxigênio ligadas entre si e uma bolinha branca de hidrogênio em cada ponta. Depois, à direita da seta: duas moléculas iguais com uma bolinha vermelha de oxigênio e duas brancas de hidrogênio, e uma molécula com duas bolinhas vermelhas de oxigênio. Legenda: vermelha, oxigênio; branca, hidrogênio.',
  `<rect x="6" y="8" width="140" height="102" rx="10" fill="none" stroke="var(--line)" stroke-width="1.6"/><rect x="194" y="8" width="140" height="102" rx="10" fill="none" stroke="var(--line)" stroke-width="1.6"/>` +
  _h2o2(62, 36) + _h2o2(86, 74) +
  setaReacao(152, 188, 59) +
  _h2o(228, 34) + _h2o(296, 34) + _o2(262, 78) +
  tx(76, 104, 'antes', 'pt') + tx(264, 104, 'depois', 'pt') +
  legendaAt(84, 136, [['O', 'oxigênio'], ['H', 'hidrogênio']]), 340);

/* L2 Q5: massa de MgO × massa de Mg */
const FIG_MGO = plot({ aria: 'Gráfico da massa de óxido de magnésio formada, em gramas, no eixo vertical, em função da massa de magnésio queimada, em gramas, no eixo horizontal. Os pontos experimentais estão em 12 gramas de magnésio e 20 gramas de óxido, 24 gramas de magnésio e 40 gramas de óxido, e 36 gramas de magnésio e 60 gramas de óxido, sobre uma reta que passa pela origem.',
  xmin: 0, xmax: 40, ymin: 0, ymax: 70, xt: [0, 12, 24, 36], yt: [0, 20, 40, 60], xl: 'massa de Mg (g)', yl: 'MgO (g)',
  L: [{ p: [[0, 0], [40, 66.67]], c: 'var(--sign)' }], pts: [[12, 20], [24, 40], [36, 60]] });

/* L2 Q8: rótulo de ureia */
const FIG_UREIA = rotulo('Rótulo de um saco de fertilizante: ureia agrícola, fórmula CO(NH2)2. Conteúdo: 30 quilogramas. Fonte de nitrogênio para as plantas.',
  'UREIA AGRÍCOLA', ['Fórmula: CO(NH<tspan dy="4" style="font-size:10px">2</tspan><tspan dy="-4">)</tspan><tspan dy="4" style="font-size:10px">2</tspan>', 'Conteúdo: 30 kg', 'Fonte de nitrogênio (N)'], 280);

/* L2 Q9: rótulo de antiácido */
const FIG_ANTI = rotulo('Rótulo de um antiácido mastigável. Cada comprimido contém 580 miligramas de hidróxido de magnésio, Mg(OH)2. Indicação: alívio da azia.',
  'ANTIÁCIDO MASTIGÁVEL', ['Cada comprimido contém:', 'hidróxido de magnésio, Mg(OH)<tspan dy="4" style="font-size:10px">2</tspan><tspan dy="-4"> </tspan>... 580 mg', 'Indicação: alívio da azia'], 300);

/* ===================== Lista 1 · básica ===================== */
const Q_EST1 = [
  {
    nivel: 'básico',
    mod: 'Inédita. Massa molar a partir de modelo molecular. H24 (códigos e nomenclatura da química para caracterizar materiais) e H17 (informações em diferentes linguagens).',
    text: `O gás carbônico é o gás que forma as bolhas dos refrigerantes. A figura mostra o modelo de uma molécula dessa substância.
      ${FIG_CO2}
      Considere as massas molares: C = 12 g/mol e O = 16 g/mol.
      A massa molar do gás carbônico é igual a`,
    opts: ['28 g/mol.', '30 g/mol.', '44 g/mol.', '56 g/mol.', '88 g/mol.'],
    ans: 2,
    hint: 'Quantas bolinhas de cada cor há na molécula? Cada bolinha entra uma vez na soma.',
    steps: [
      ['Fórmula', 'O modelo tem 1 carbono e 2 oxigênios: a fórmula é ' + qf('CO2') + '.'],
      ['Soma', `<div class="eq">M = 1 × 12 + 2 × 16</div><div class="eq">M = 12 + 32 = <span class="hl">44 g/mol</span></div>`]
    ],
    alt: 'Massa molar é "quanto pesa 1 mol". É só contar átomos e somar as massas de cada um, como somar o preço de itens numa compra: 1 item de 12 e 2 itens de 16.',
    warn: erros([
      ['28 g/mol:', 'contou um só oxigênio (12 + 16); isso é a massa molar do CO, o monóxido de carbono.'],
      ['30 g/mol:', 'somou o índice 2 como se fosse massa (12 + 16 + 2), em vez de multiplicar.'],
      ['56 g/mol:', 'aplicou o índice 2 também ao carbono (2 × 12 + 2 × 16); o índice vale só para o O.'],
      ['88 g/mol:', 'calculou a massa de duas moléculas (2 × 44).']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Massa molar com índices (glicose do soro). H24.',
    text: `O soro glicosado, usado em hospitais para hidratação e reposição de energia, contém glicose dissolvida em água. A fórmula da glicose é ${qf('C6H12O6')}.
      Considere as massas molares: H = 1 g/mol, C = 12 g/mol e O = 16 g/mol.
      A massa molar da glicose é igual a`,
    opts: ['29 g/mol.', '100 g/mol.', '168 g/mol.', '174 g/mol.', '180 g/mol.'],
    ans: 4,
    hint: 'Cada índice diz quantos átomos daquele elemento existem. Multiplique antes de somar.',
    steps: [
      ['Átomos', '6 C, 12 H e 6 O.'],
      ['Cálculo', `<div class="eq">C: 6 × 12 = 72</div><div class="eq">H: 12 × 1 = 12</div><div class="eq">O: 6 × 16 = 96</div><div class="eq">M = 72 + 12 + 96 = <span class="hl">180 g/mol</span></div>`]
    ],
    alt: 'Uma forma de conferir: a glicose pode ser escrita como 6 "pedaços" de CH₂O (12 + 2 + 16 = 30). 6 × 30 = 180.',
    warn: erros([
      ['29 g/mol:', 'ignorou todos os índices (12 + 1 + 16).'],
      ['100 g/mol:', 'multiplicou o carbono, mas esqueceu os índices do H e do O (72 + 12 + 16).'],
      ['168 g/mol:', 'esqueceu o hidrogênio (72 + 96).'],
      ['174 g/mol:', 'contou 6 hidrogênios em vez de 12 (72 + 6 + 96).']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Massa molar com parênteses (cal hidratada usada na construção e na correção de solos). H24.',
    text: `A cal hidratada, vendida em lojas de material de construção, é formada principalmente por hidróxido de cálcio, ${qf('Ca(OH)2')}.
      Considere as massas molares: H = 1 g/mol, O = 16 g/mol e Ca = 40 g/mol.
      A massa molar do hidróxido de cálcio é igual a`,
    opts: ['57 g/mol.', '58 g/mol.', '73 g/mol.', '74 g/mol.', '114 g/mol.'],
    ans: 3,
    hint: 'O índice 2 está fora do parêntese. Quais átomos ele multiplica?',
    steps: [
      ['O parêntese', 'O índice 2 multiplica tudo o que está dentro do parêntese: são 2 grupos OH, ou seja, 2 O e 2 H. O Ca não é multiplicado.'],
      ['Cálculo', `<div class="eq">Ca: 1 × 40 = 40</div><div class="eq">O: 2 × 16 = 32</div><div class="eq">H: 2 × 1 = 2</div><div class="eq">M = 40 + 32 + 2 = <span class="hl">74 g/mol</span></div>`]
    ],
    alt: 'Calcule primeiro o grupo: OH = 17. Depois, 40 + 2 × 17 = 74. É mais rápido e evita esquecer o H.',
    warn: erros([
      ['57 g/mol:', 'ignorou o índice fora do parêntese (40 + 16 + 1).'],
      ['58 g/mol:', 'aplicou o 2 só ao hidrogênio (40 + 16 + 2).'],
      ['73 g/mol:', 'aplicou o 2 só ao oxigênio (40 + 32 + 1).'],
      ['114 g/mol:', 'multiplicou também o cálcio, como se fossem 2 Ca (2 × 57).']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Balanceamento da combustão do metano (gás natural veicular). H24 e H25 (características de processos de obtenção e uso de combustíveis).',
    text: `O gás natural, usado em ônibus e táxis, é formado principalmente por metano. Na queima completa desse gás, ocorre a reação representada pela equação não balanceada:
      <div class="eq">${qf('CH4 + O2 -> CO2 + H2O')}</div>
      Para que a equação fique balanceada, com os menores números inteiros, os coeficientes de ${qf('CH4')}, ${qf('O2')}, ${qf('CO2')} e ${qf('H2O')} devem ser, respectivamente,`,
    opts: ['1, 2, 1 e 2.', '1, 1, 1 e 1.', '1, 2, 1 e 1.', '2, 1, 2 e 1.', '1, 3, 1 e 2.'],
    ans: 0,
    hint: 'Comece pelo carbono, depois acerte o hidrogênio. Deixe o oxigênio, que aparece em dois produtos, para o fim.',
    steps: [
      ['Carbono', '1 C de cada lado: coeficiente 1 para ' + qf('CH4') + ' e para ' + qf('CO2') + '.'],
      ['Hidrogênio', '4 H no metano. Cada água tem 2 H, então são 2 águas: 2 ' + qf('H2O') + '.'],
      ['Oxigênio', `Nos produtos: 2 (do ${qf('CO2')}) + 2 (das 2 águas) = 4 O. Cada ${qf('O2')} tem 2 O, então 2 ${qf('O2')}.<div class="eq">${qf('CH4 + 2 O2 -> CO2 + 2 H2O')}</div><div class="eq"><span class="hl">1, 2, 1 e 2</span></div>`]
    ],
    alt: 'Confira contando os átomos de cada lado no fim: C 1 = 1; H 4 = 4; O 4 = 4. Se uma contagem não fechar, o balanceamento não terminou.',
    warn: erros([
      ['1, 1, 1 e 1:', 'deixou a equação como estava; sobram H e O desiguais (4 H de um lado e 2 do outro).'],
      ['1, 2, 1 e 1:', 'acertou o oxigênio do reagente, mas não acertou a água: ficam 4 H na esquerda e só 2 na direita.'],
      ['2, 1, 2 e 1:', 'colocou o 2 nas substâncias erradas: o carbono fecha, mas H e O não.'],
      ['1, 3, 1 e 2:', 'contou o oxigênio a mais: com 3 ' + qf('O2') + ' são 6 O na esquerda e 4 na direita.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Equação balanceada a partir de modelo de partículas (síntese da amônia, base de fertilizantes). H17 e H24.',
    text: `A amônia, matéria-prima de fertilizantes, é produzida a partir dos gases nitrogênio e hidrogênio. A figura representa essa reação com bolinhas, mostrando as moléculas antes e depois.
      ${FIG_NH3}
      A equação química balanceada que corresponde à figura é:`,
    opts: [qf('N2 + H2 -> NH3'), qf('N2 + 3 H2 -> 2 NH3'), qf('N2 + 3 H2 -> NH3'), qf('2 N + 6 H -> 2 NH3'), qf('N2 + H2 -> 2 NH3')],
    ans: 1,
    hint: 'Conte as moléculas de cada tipo antes e depois. Cada molécula igual vira o coeficiente da fórmula.',
    steps: [
      ['Antes', '1 molécula com 2 N (' + qf('N2') + ') e 3 moléculas com 2 H (' + qf('H2') + ').'],
      ['Depois', '2 moléculas com 1 N e 3 H (' + qf('NH3') + ').'],
      ['Conferência', `N: 2 = 2 · H: 6 = 6.<div class="eq"><span class="hl">${qf('N2 + 3 H2 -> 2 NH3')}</span></div>`]
    ],
    alt: 'A figura é a própria equação: coeficiente = número de moléculas iguais; índice = número de átomos dentro de cada molécula.',
    warn: erros([
      [qf('N2 + H2 -> NH3') + ':', 'escreveu só as fórmulas, sem contar as moléculas; os átomos não fecham.'],
      [qf('N2 + 3 H2 -> NH3') + ':', 'contou os reagentes, mas esqueceu que se formaram 2 moléculas de amônia.'],
      [qf('2 N + 6 H -> 2 NH3') + ':', 'contou átomos soltos; na figura o nitrogênio e o hidrogênio estão em pares (moléculas ' + qf('N2') + ' e ' + qf('H2') + ').'],
      [qf('N2 + H2 -> 2 NH3') + ':', 'acertou o produto, mas esqueceu as 3 moléculas de hidrogênio.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Lei de Lavoisier na queima do metano (sistema fechado). H21 (leis químicas para interpretar processos) e H17.',
    text: `Em um experimento, a queima completa de metano foi feita dentro de um recipiente fechado. As massas de reagentes e de um dos produtos estão no esquema.
      ${FIG_METANO}
      De acordo com a conservação da massa, a massa de água formada é igual a`,
    opts: ['16 g.', '18 g.', '20 g.', '28 g.', '36 g.'],
    ans: 4,
    hint: 'Em sistema fechado, o total que entra é igual ao total que sai. Qual é o total dos reagentes?',
    steps: [
      ['Reagentes', '<div class="eq">16 g + 64 g = 80 g</div>'],
      ['Produtos', 'A massa total dos produtos também é 80 g.<div class="eq">44 g + m(água) = 80 g</div><div class="eq">m(água) = <span class="hl">36 g</span></div>']
    ],
    alt: 'Confira com a equação 1 ' + qf('CH4') + ' + 2 ' + qf('O2') + ' → 1 ' + qf('CO2') + ' + 2 ' + qf('H2O') + ': 1 mol de metano (16 g) forma 2 mol de água, 2 × 18 g = 36 g.',
    warn: erros([
      ['16 g:', 'achou que a massa de água é igual à do metano.'],
      ['18 g:', 'deu a massa molar da água (1 mol); aqui se formam 2 mol.'],
      ['20 g:', 'subtraiu 44 de 64 e esqueceu os 16 g de metano.'],
      ['28 g:', 'subtraiu 16 de 44, misturando um reagente com um produto.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Regra de três simples com proporção em massa (carvão na churrasqueira). H21.',
    text: `Em uma churrasqueira, o carvão queima reagindo com o oxigênio do ar. Considere o carvão como carbono puro: cada 12 g de carbono reagem com 32 g de gás oxigênio.
      Para queimar completamente 36 g de carvão, a massa de gás oxigênio necessária é`,
    opts: ['13,5 g.', '32 g.', '68 g.', '96 g.', '132 g.'],
    ans: 3,
    hint: 'Monte a regra de três: se 12 g de carbono pedem 32 g de oxigênio, 36 g pedem quanto?',
    steps: [
      ['Montagem', `<div class="eq">12 g de C ― 32 g de ${qf('O2')}</div><div class="eq">36 g de C ― x</div>`],
      ['Cálculo', `<div class="eq">x = ${f('36 × 32', '12')} = <span class="hl">96 g</span></div>`]
    ],
    alt: 'Sem regra de três: 36 g é o triplo de 12 g, então o oxigênio também triplica: 3 × 32 = 96 g.',
    warn: erros([
      ['13,5 g:', 'inverteu a proporção (36 × 12 ÷ 32).'],
      ['32 g:', 'usou o valor da proporção sem multiplicar pela quantidade de carvão.'],
      ['68 g:', 'somou 36 + 32 em vez de fazer a proporção.'],
      ['132 g:', 'calculou a massa de gás carbônico formada (3 × 44), não a de oxigênio.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Regra de três entre massa e mol (água ingerida por um atleta). H21 e H24.',
    text: `Durante um treino, um atleta bebeu 90 mL de água. Considere que a densidade da água é 1 g/mL e que a massa molar da água é 18 g/mol.
      A quantidade de água ingerida, em mol, foi igual a`,
    opts: ['0,2.', '5.', '72.', '108.', '1 620.'],
    ans: 1,
    hint: 'Primeiro descubra a massa de água. Depois pense: quantas vezes 18 g cabem nessa massa?',
    steps: [
      ['Massa', 'Com densidade 1 g/mL, 90 mL de água têm 90 g.'],
      ['Regra de três', `<div class="eq">1 mol ― 18 g</div><div class="eq">x ― 90 g</div><div class="eq">x = ${f('90', '18')} = <span class="hl">5 mol</span></div>`]
    ],
    alt: 'É a fórmula n = m / M: 90 g ÷ 18 g/mol = 5 mol. A unidade confirma: g ÷ (g/mol) = mol.',
    warn: erros([
      ['0,2:', 'inverteu a divisão (18 ÷ 90).'],
      ['72:', 'subtraiu 90 − 18 em vez de dividir.'],
      ['108:', 'somou 90 + 18.'],
      ['1 620:', 'multiplicou 90 × 18 em vez de dividir.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Massa molar e quantidade em mol a partir de rótulo (bicarbonato de sódio). H24.',
    text: `O bicarbonato de sódio é vendido em envelopes para uso culinário e como antiácido. A figura mostra o rótulo de um envelope.
      ${FIG_BIC}
      Considere as massas molares: H = 1 g/mol, C = 12 g/mol, O = 16 g/mol e Na = 23 g/mol.
      A quantidade de bicarbonato de sódio em um envelope, em mol, é igual a`,
    opts: ['0,05.', '0,08.', '20.', '84.', '353.'],
    ans: 0,
    hint: 'São dois passos: calcule a massa molar do ' + qf('NaHCO3') + ' e depois divida a massa do envelope por ela.',
    steps: [
      ['Massa molar', `<div class="eq">${qf('NaHCO3')}: 23 + 1 + 12 + 3 × 16 = 84 g/mol</div>`],
      ['Quantidade', `<div class="eq">n = ${f('4,2 g', '84 g/mol')} = <span class="hl">0,05 mol</span></div>`]
    ],
    alt: 'Estimativa: 84 g seriam 1 mol; 4,2 g é a vigésima parte de 84 (84 ÷ 20 = 4,2), então 1 ÷ 20 = 0,05 mol.',
    warn: erros([
      ['0,08:', 'esqueceu o índice 3 do oxigênio (massa molar 52 g/mol) e dividiu 4,2 por 52.'],
      ['20:', 'inverteu a divisão (84 ÷ 4,2).'],
      ['84:', 'parou na massa molar, que é outra grandeza (g/mol), não a quantidade em mol.'],
      ['353:', 'multiplicou 4,2 × 84 em vez de dividir.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Balanceamento: coeficiente do O2 na formação da ferrugem. H24 e H21.',
    text: `A ferrugem se forma quando o ferro reage com o oxigênio do ar, produzindo óxido de ferro(III). Uma forma simplificada dessa reação é:
      <div class="eq">${qf('4 Fe + x O2 -> 2 Fe2O3')}</div>
      Para que a equação fique balanceada, o coeficiente x do gás oxigênio deve ser`,
    opts: ['1.', '2.', '3.', '4.', '6.'],
    ans: 2,
    hint: 'Quantos átomos de oxigênio há do lado dos produtos? Cada molécula de ' + qf('O2') + ' traz quantos?',
    steps: [
      ['Oxigênio nos produtos', `2 ${qf('Fe2O3')} têm 2 × 3 = 6 átomos de O.`],
      ['Coeficiente', `Cada ${qf('O2')} tem 2 átomos: 6 ÷ 2 = 3.<div class="eq">${qf('4 Fe + 3 O2 -> 2 Fe2O3')}</div><div class="eq">x = <span class="hl">3</span></div>`]
    ],
    alt: 'Confira o ferro também: 4 Fe na esquerda e 2 × 2 = 4 Fe na direita. Equação balanceada é aquela em que todos os elementos fecham.',
    warn: erros([
      ['1:', 'não balanceou o oxigênio: com 1 ' + qf('O2') + ' são só 2 átomos de O.'],
      ['2:', 'copiou o coeficiente do ' + qf('Fe2O3') + '.'],
      ['4:', 'copiou o coeficiente do ferro.'],
      ['6:', 'deu o número de átomos de oxigênio, e não o número de moléculas de ' + qf('O2') + '.']
    ])
  }
];

/* ===================== Lista 2 · intermediária ===================== */
const Q_EST2 = [
  {
    nivel: 'intermediário',
    mod: 'Inédita. Inspirada no uso de sulfato de alumínio no tratamento de água (tema recorrente no ENEM). Massa molar com parênteses. H24.',
    text: `Nas estações de tratamento de água, o sulfato de alumínio, ${qf('Al2(SO4)3')}, é adicionado para formar flocos que arrastam a sujeira para o fundo dos tanques.
      Considere as massas molares: O = 16 g/mol, Al = 27 g/mol e S = 32 g/mol.
      A massa molar do sulfato de alumínio é igual a`,
    opts: ['123 g/mol.', '150 g/mol.', '214 g/mol.', '278 g/mol.', '342 g/mol.'],
    ans: 4,
    hint: 'O índice 3 fora do parêntese multiplica o grupo ' + qf('SO4') + ' inteiro. Quanto vale um grupo?',
    steps: [
      ['Grupo sulfato', `<div class="eq">${qf('SO4')} = 32 + 4 × 16 = 96</div>`],
      ['Fórmula inteira', `<div class="eq">2 × 27 + 3 × 96</div><div class="eq">54 + 288 = <span class="hl">342 g/mol</span></div>`]
    ],
    alt: 'Conte os átomos: 2 Al, 3 S e 12 O. 54 + 96 + 192 = 342.',
    warn: erros([
      ['123 g/mol:', 'ignorou o índice do alumínio e o índice fora do parêntese (27 + 96).'],
      ['150 g/mol:', 'ignorou o índice 3 do parêntese (54 + 96).'],
      ['214 g/mol:', 'multiplicou só o enxofre por 3 (54 + 96 + 64).'],
      ['278 g/mol:', 'multiplicou só o oxigênio por 3 (54 + 32 + 192).']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Balanceamento da combustão do etanol (carro flex), com O no combustível. H24 e H25.',
    text: `Nos carros flex, o etanol queima no motor. A reação de combustão completa é representada pela equação não balanceada:
      <div class="eq">${qf('C2H5OH + O2 -> CO2 + H2O')}</div>
      Ao balancear a equação com os menores números inteiros, o coeficiente do gás oxigênio é`,
    opts: ['2.', '3.', '3,5.', '6.', '7.'],
    ans: 1,
    hint: 'Acerte C e H primeiro. Na hora do oxigênio, lembre que o próprio etanol já traz um átomo de O.',
    steps: [
      ['C e H', `2 C → 2 ${qf('CO2')}. 6 H (5 + 1) → 3 ${qf('H2O')}.`],
      ['O nos produtos', '2 × 2 + 3 × 1 = 7 átomos de O.'],
      ['O nos reagentes', `O etanol já traz 1 O; faltam 6, que vêm de 3 ${qf('O2')}.<div class="eq">${qf('C2H5OH + 3 O2 -> 2 CO2 + 3 H2O')}</div><div class="eq">coeficiente = <span class="hl">3</span></div>`]
    ],
    alt: 'Conferência rápida: C 2 = 2; H 6 = 6; O 1 + 6 = 7 e 4 + 3 = 7. Tudo fecha.',
    warn: erros([
      ['2:', 'copiou o coeficiente do ' + qf('CO2') + '.'],
      ['3,5:', 'esqueceu o oxigênio do próprio etanol e dividiu os 7 O dos produtos por 2.'],
      ['6:', 'deu o número de átomos de O que vêm do ' + qf('O2') + ', e não o número de moléculas.'],
      ['7:', 'deu o total de átomos de oxigênio nos produtos.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Equação balanceada a partir de modelo de partículas (decomposição da água oxigenada). H17 e H24.',
    text: `A água oxigenada usada em curativos se decompõe lentamente, liberando gás oxigênio. A figura representa essa transformação com bolinhas.
      ${FIG_H2O2}
      A equação química balanceada que representa a figura é:`,
    opts: [qf('2 H2O2 -> 2 H2O + O2'), qf('H2O2 -> H2O + O2'), qf('2 H2O2 -> 2 H2 + 2 O2'), qf('2 H2O2 -> H2O + O2'), qf('H2O2 -> H2O + O')],
    ans: 0,
    hint: 'Conte as moléculas iguais antes e depois. Quais átomos estão juntos em cada molécula formada?',
    steps: [
      ['Antes', '2 moléculas com 2 H e 2 O: 2 ' + qf('H2O2') + '.'],
      ['Depois', '2 moléculas com 2 H e 1 O (2 ' + qf('H2O') + ') e 1 molécula com 2 O (' + qf('O2') + ').'],
      ['Conferência', `H: 4 = 4 · O: 4 = 2 + 2.<div class="eq"><span class="hl">${qf('2 H2O2 -> 2 H2O + O2')}</span></div>`]
    ],
    alt: 'É por isso que a água oxigenada "borbulha" no machucado: uma enzima do sangue acelera essa decomposição e o gás liberado é o ' + qf('O2') + '.',
    warn: erros([
      [qf('H2O2 -> H2O + O2') + ':', 'escreveu as substâncias certas sem coeficientes; ficam 2 O na esquerda e 3 na direita.'],
      [qf('2 H2O2 -> 2 H2 + 2 O2') + ':', 'os átomos até fecham, mas trocou a água por gás hidrogênio; a figura mostra moléculas com 2 H e 1 O.'],
      [qf('2 H2O2 -> H2O + O2') + ':', 'contou os reagentes, mas só uma molécula de água; a figura mostra duas.'],
      [qf('H2O2 -> H2O + O') + ':', 'escreveu o oxigênio como átomo solto; na figura ele sai em pares (' + qf('O2') + ').']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Estequiometria massa → mol → massa (CO2 emitido pelo etanol). Inspirada nos itens do ENEM sobre emissão de CO2 por combustíveis. H21 e H25.',
    text: `Um carro flex consome etanol, ${qf('C2H5OH')}, cuja combustão completa é representada pela equação balanceada:
      <div class="eq">${qf('C2H5OH + 3 O2 -> 2 CO2 + 3 H2O')}</div>
      Considere as massas molares: etanol = 46 g/mol e ${qf('CO2')} = 44 g/mol.
      A massa de gás carbônico liberada na queima completa de 92 g de etanol é`,
    opts: ['44 g.', '88 g.', '92 g.', '132 g.', '176 g.'],
    ans: 4,
    hint: 'Passe a massa de etanol para mol. Depois use os coeficientes: 1 mol de etanol forma quantos mol de ' + qf('CO2') + '?',
    steps: [
      ['Etanol em mol', `<div class="eq">n = ${f('92', '46')} = 2 mol</div>`],
      ['Proporção', `1 ${qf('C2H5OH')} : 2 ${qf('CO2')}, então 2 mol de etanol formam 4 mol de ${qf('CO2')}.`],
      ['Massa', '<div class="eq">4 × 44 = <span class="hl">176 g</span></div>']
    ],
    alt: 'Direto em massa: 46 g de etanol ― 2 × 44 = 88 g de ' + qf('CO2') + '. Como 92 g é o dobro de 46 g, a massa de ' + qf('CO2') + ' é o dobro de 88 g.',
    warn: erros([
      ['44 g:', 'usou 1 mol de etanol e proporção 1 : 1.'],
      ['88 g:', 'achou os 2 mol de etanol, mas esqueceu o coeficiente 2 do ' + qf('CO2') + ' (proporção 1 : 1).'],
      ['92 g:', 'achou que a massa de produto é igual à de reagente.'],
      ['132 g:', 'usou o coeficiente 3 da água no lugar do coeficiente do ' + qf('CO2') + '.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Lei de Proust a partir de gráfico (massa de MgO × massa de Mg) e regra de três fora da faixa do gráfico. H17 e H21.',
    text: `Em uma aula prática, fitas de magnésio de massas diferentes foram queimadas, formando óxido de magnésio, um pó branco. O gráfico mostra a massa de óxido obtida em cada queima.
      ${FIG_MGO}
      Mantida a mesma proporção, a massa de óxido de magnésio obtida na queima completa de 60 g de magnésio seria`,
    opts: ['36 g.', '60 g.', '100 g.', '120 g.', '160 g.'],
    ans: 2,
    hint: 'Leia um ponto do gráfico para achar a proporção entre a massa de Mg e a de óxido. Ela vale também para 60 g.',
    steps: [
      ['Proporção do gráfico', 'No ponto (24 g; 40 g): 24 g de Mg formam 40 g de MgO. Os outros pontos dão a mesma razão (12 → 20; 36 → 60).'],
      ['Regra de três', `<div class="eq">24 g ― 40 g</div><div class="eq">60 g ― x</div><div class="eq">x = ${f('60 × 40', '24')} = <span class="hl">100 g</span></div>`]
    ],
    alt: 'Pelo ponto (12; 20): a cada 12 g de Mg, 20 g de óxido. 60 g são 5 vezes 12 g, então 5 × 20 = 100 g. A reta que passa pela origem mostra que a proporção é sempre a mesma (lei de Proust).',
    warn: erros([
      ['36 g:', 'inverteu a proporção (60 × 24 ÷ 40).'],
      ['60 g:', 'achou que a massa de óxido é igual à de magnésio; ela é maior, porque o oxigênio do ar se junta ao metal.'],
      ['120 g:', 'achou que a massa sempre dobra (60 × 2); a razão do gráfico é 40/24, não 2.'],
      ['160 g:', 'somou a massa de magnésio com a de óxido (60 + 100).']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Massa molar de sal hidratado (sulfato de cobre pentaidratado, usado na calda bordalesa e em piscinas). H24.',
    text: `O sulfato de cobre pentaidratado, ${qf('CuSO4')}·5 ${qf('H2O')}, forma cristais azuis e é usado no preparo da calda bordalesa, que protege plantações contra fungos. Na fórmula, "·5 ${qf('H2O')}" indica cinco moléculas de água presas no cristal para cada ${qf('CuSO4')}.
      Considere as massas molares: H = 1 g/mol, O = 16 g/mol, S = 32 g/mol e Cu = 64 g/mol.
      A massa molar do sulfato de cobre pentaidratado é`,
    opts: ['90 g/mol.', '160 g/mol.', '178 g/mol.', '250 g/mol.', '890 g/mol.'],
    ans: 3,
    hint: 'Calcule separadamente o ' + qf('CuSO4') + ' e as cinco águas, e depois some.',
    steps: [
      [qf('CuSO4'), '<div class="eq">64 + 32 + 4 × 16 = 160</div>'],
      ['Água do cristal', `<div class="eq">5 × ${qf('H2O')} = 5 × 18 = 90</div>`],
      ['Total', '<div class="eq">160 + 90 = <span class="hl">250 g/mol</span></div>']
    ],
    alt: 'Um uso prático: em 250 g do sal azul, 90 g são água. Ao aquecer, os cristais perdem essa água e ficam brancos (sal anidro), o que se vê em várias aulas práticas.',
    warn: erros([
      ['90 g/mol:', 'calculou só a massa das cinco moléculas de água.'],
      ['160 g/mol:', 'calculou só o ' + qf('CuSO4') + ', sem a água do cristal (sal anidro).'],
      ['178 g/mol:', 'somou só uma água (160 + 18), ignorando o coeficiente 5.'],
      ['890 g/mol:', 'multiplicou o 5 também pelo ' + qf('CuSO4') + ': 5 × (160 + 18).']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Composição em massa e regra de três (ferro na hematita, siderurgia). H24 e H25 (processos de obtenção de materiais).',
    text: `A hematita é um minério de ferro formado principalmente por óxido de ferro(III), ${qf('Fe2O3')}. Nas siderúrgicas, o ferro é separado do oxigênio desse óxido.
      Considere as massas molares: O = 16 g/mol e Fe = 56 g/mol, e que o minério é formado apenas por ${qf('Fe2O3')}.
      A massa máxima de ferro que pode ser obtida a partir de 1 000 kg desse minério é`,
    opts: ['300 kg.', '350 kg.', '700 kg.', '875 kg.', '1 000 kg.'],
    ans: 2,
    hint: 'Em 1 mol de ' + qf('Fe2O3') + ', qual é a massa total e qual é a massa só do ferro?',
    steps: [
      ['Massa molar', `<div class="eq">${qf('Fe2O3')} = 2 × 56 + 3 × 16 = 160 g/mol</div>Desses 160 g, 112 g são de ferro.`],
      ['Regra de três', `<div class="eq">160 kg de óxido ― 112 kg de Fe</div><div class="eq">1 000 kg ― x</div><div class="eq">x = ${f('1 000 × 112', '160')} = <span class="hl">700 kg</span></div>`]
    ],
    alt: 'Em porcentagem: 112 ÷ 160 = 0,70, ou seja, 70% da massa do óxido é ferro. 70% de 1 000 kg = 700 kg.',
    warn: erros([
      ['300 kg:', 'calculou a massa de oxigênio no minério (48/160), a outra parte.'],
      ['350 kg:', 'contou um só átomo de ferro (56/160).'],
      ['875 kg:', 'esqueceu o índice 3 do oxigênio (112/128).'],
      ['1 000 kg:', 'achou que todo o minério vira ferro, esquecendo o oxigênio que sai.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Teor de nitrogênio em fertilizante a partir de rótulo (ureia). H24 e H17.',
    text: `A ureia é um dos fertilizantes nitrogenados mais usados no Brasil. A figura mostra o rótulo de um saco desse produto.
      ${FIG_UREIA}
      Considere as massas molares: H = 1 g/mol, C = 12 g/mol, N = 14 g/mol e O = 16 g/mol.
      A massa de nitrogênio contida no saco de fertilizante é`,
    opts: ['7,0 kg.', '14 kg.', '16 kg.', '28 kg.', '47 kg.'],
    ans: 1,
    hint: 'Quantos átomos de N há na fórmula? Compare a massa desses átomos com a massa molar da ureia.',
    steps: [
      ['Massa molar', `<div class="eq">${qf('CO(NH2)2')}: 12 + 16 + 2 × (14 + 2) = 60 g/mol</div>Dos 60 g, 2 × 14 = 28 g são de nitrogênio.`],
      ['Regra de três', `<div class="eq">60 kg de ureia ― 28 kg de N</div><div class="eq">30 kg ― x</div><div class="eq">x = ${f('30 × 28', '60')} = <span class="hl">14 kg</span></div>`]
    ],
    alt: '30 kg é a metade de 60 kg; então a massa de N é a metade de 28 kg: 14 kg. A ureia tem cerca de 47% de nitrogênio, um dos teores mais altos entre os fertilizantes.',
    warn: erros([
      ['7,0 kg:', 'contou um só átomo de nitrogênio; o índice fora do parêntese dá 2 grupos ' + qf('NH2') + '.'],
      ['16 kg:', 'calculou a massa do restante do saco (30 − 14), não a do nitrogênio.'],
      ['28 kg:', 'usou a massa de N em 1 mol (28 g) como se fosse a resposta, sem a proporção.'],
      ['47 kg:', 'deu a porcentagem de nitrogênio (≈ 47%) como se fosse a massa, maior até que o saco inteiro.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Estequiometria com proporção 1 : 2 a partir de rótulo (antiácido de hidróxido de magnésio). H21 e H24.',
    text: `A azia acontece quando o ácido clorídrico do estômago causa desconforto. A figura mostra o rótulo de um antiácido que neutraliza esse ácido pela reação:
      <div class="eq">${qf('Mg(OH)2 + 2 HCl -> MgCl2 + 2 H2O')}</div>
      ${FIG_ANTI}
      Considere as massas molares: ${qf('Mg(OH)2')} = 58 g/mol, ${qf('HCl')} = 36,5 g/mol e ${qf('MgCl2')} = 95 g/mol.
      A massa máxima de ácido clorídrico neutralizada por um comprimido é`,
    opts: ['365 mg.', '580 mg.', '710 mg.', '730 mg.', '950 mg.'],
    ans: 3,
    hint: 'Calcule quantos mol de ' + qf('Mg(OH)2') + ' há no comprimido. Pelos coeficientes, cada um neutraliza quantos ' + qf('HCl') + '?',
    steps: [
      ['Base em mol', `<div class="eq">580 mg = 0,58 g</div><div class="eq">n = ${f('0,58', '58')} = 0,01 mol de ${qf('Mg(OH)2')}</div>`],
      ['Proporção 1 : 2', `0,01 mol de base neutraliza 0,02 mol de ${qf('HCl')}.`],
      ['Massa', '<div class="eq">0,02 × 36,5 = 0,73 g = <span class="hl">730 mg</span></div>']
    ],
    alt: 'Em massa direto: 58 g de base ― 2 × 36,5 = 73 g de ácido. 580 mg é a centésima parte de 58 g, então 73 g ÷ 100 = 0,73 g.',
    warn: erros([
      ['365 mg:', 'usou proporção 1 : 1, esquecendo o coeficiente 2 do ' + qf('HCl') + '.'],
      ['580 mg:', 'achou que a massa de ácido neutralizada é igual à massa de base.'],
      ['710 mg:', 'usou a massa do cloro (2 × 35,5) e esqueceu o hidrogênio do ' + qf('HCl') + '.'],
      ['950 mg:', 'calculou a massa de ' + qf('MgCl2') + ' formada, que é outra substância.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Balanceamento da reação do airbag (decomposição da azida de sódio). H24 e H21.',
    text: `Em uma colisão, o airbag de um carro infla em fração de segundo porque a azida de sódio, ${qf('NaN3')}, se decompõe e libera gás nitrogênio. A reação, não balanceada, é:
      <div class="eq">${qf('NaN3 -> Na + N2')}</div>
      Ao balancear a equação com os menores números inteiros, os coeficientes de ${qf('NaN3')}, ${qf('Na')} e ${qf('N2')} são, respectivamente,`,
    opts: ['2, 2 e 3.', '1, 1 e 1.', '1, 1 e 3.', '2, 1 e 3.', '3, 3 e 2.'],
    ans: 0,
    hint: 'Cada ' + qf('NaN3') + ' tem 3 átomos de N e cada ' + qf('N2') + ', 2. Qual é o menor número de N que dá para dividir em grupos de 3 e de 2?',
    steps: [
      ['Nitrogênio', `O menor múltiplo comum de 3 e 2 é 6: 2 ${qf('NaN3')} (6 N) → 3 ${qf('N2')} (6 N).`],
      ['Sódio', `2 ${qf('NaN3')} têm 2 Na → 2 Na.<div class="eq">${qf('2 NaN3 -> 2 Na + 3 N2')}</div><div class="eq"><span class="hl">2, 2 e 3</span></div>`]
    ],
    alt: 'Uma forma de pensar: começar com 1 ' + qf('NaN3') + ' daria 1,5 ' + qf('N2') + '. Para tirar a fração, multiplique tudo por 2.',
    warn: erros([
      ['1, 1 e 1:', 'não balanceou: ficam 3 N na esquerda e só 2 na direita.'],
      ['1, 1 e 3:', 'pôs 3 no ' + qf('N2') + ' copiando o índice da azida; assim ficam 6 N na direita e 3 na esquerda.'],
      ['2, 1 e 3:', 'acertou o nitrogênio, mas esqueceu o sódio: 2 Na na esquerda e 1 na direita.'],
      ['3, 3 e 2:', 'trocou os coeficientes: 9 N na esquerda e 4 na direita.']
    ])
  }
];
