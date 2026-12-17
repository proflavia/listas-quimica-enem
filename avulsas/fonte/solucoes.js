/* ---------- Soluções · listas avulsas 1 (básica) e 2 (intermediária), padrão ENEM ---------- */
const TOOLS_SOL = [
  ['Densidade', 'd = m / V (massa ÷ volume). Unidades: g/mL = g/cm³. Água ≈ 1,00 g/mL. Na proveta, leia o volume na parte de baixo da curva do líquido, na altura dos olhos.'],
  ['Concentração comum', 'C = m(soluto) / V(solução), em g/L. Use o volume da SOLUÇÃO, em litros.'],
  ['Concentração em mol/L', 'M = n(soluto) / V(solução), em mol/L, com n = m / M(massa molar).'],
  ['Ligando as duas', 'C (g/L) = concentração em mol/L × massa molar (g/mol).'],
  ['Conversões', '1 L = 1 000 mL · 1 mL = 1 cm³ · 1 g = 1 000 mg · 1 kg = 1 000 g.'],
  ['Não confunda', 'Densidade é massa da SOLUÇÃO por volume de solução. Concentração é massa do SOLUTO por volume de solução.']
];

/* proveta sobre balança (balança tarada: mostra só a massa do líquido) */
const provetaBalanca = (aria, max, passo, rot, vol, leitura, cor) => fig('0 0 240 270', aria,
  provetaSVG({ x: 97, y: 34, h: 170, w: 46, max, passo, rotulo: rot, vol, cor }) +
  balanca(60, 222, leitura, 120), 240);

/* L1 Q1 */
const FIG_P1 = provetaBalanca('Proveta graduada de 0 a 100 mililitros, com marcas a cada 5 mL e números a cada 10 mL, contendo um líquido até a marca de 50 mL. A proveta está sobre uma balança digital zerada com a proveta vazia, que mostra 40,0 gramas.',
  100, 5, 10, 50, '40,0 g');
/* L1 Q2 */
const FIG_P2 = provetaBalanca('Proveta graduada de 0 a 100 mililitros, com marcas a cada 5 mL e números a cada 10 mL, contendo o líquido desconhecido até a marca de 80 mL. A proveta está sobre uma balança digital zerada com a proveta vazia, que mostra 72,8 gramas.',
  100, 5, 10, 80, '72,8 g', '#C9A227');
/* L1 Q3: deslocamento de água */
const _pedra = (x, y) => `<path d="M${x} ${y} l10 -9 l14 2 l8 10 l-4 10 l-16 3 l-12 -6 z" fill="var(--muted)" stroke="var(--ink)" stroke-width="1.6"/>`;
const FIG_P3 = fig('0 0 300 250', 'Duas provetas iguais, graduadas de 0 a 50 mililitros, com marcas a cada 1 mL e números a cada 10 mL. Na proveta 1, antes, há água até a marca de 30 mL. Na proveta 2, depois de colocar a pedra, que está no fundo, a água chega à marca de 45 mL.',
  provetaSVG({ x: 50, y: 34, h: 170, w: 46, max: 50, passo: 1, rotulo: 10, vol: 30 }) +
  provetaSVG({ x: 200, y: 34, h: 170, w: 46, max: 50, passo: 1, rotulo: 10, vol: 45, objeto: _pedra(207, 190) }) +
  tx(73, 240, 'proveta 1 (antes)', 'pt') + tx(223, 240, 'proveta 2 (depois)', 'pt'), 300);
/* L1 Q8 */
const FIG_P8 = fig('0 0 200 250', 'Proveta graduada de 0 a 250 mililitros, com marcas a cada 10 mL e números a cada 50 mL, contendo leite até a marca de 200 mL.',
  provetaSVG({ x: 77, y: 34, h: 180, w: 46, max: 250, passo: 10, rotulo: 50, vol: 200, cor: '#BFB6A8' }), 200);
/* L1 Q5: rótulo de soro */
const FIG_SORO = rotulo('Rótulo de um frasco de soro fisiológico: solução de cloreto de sódio, NaCl. Volume: 500 mililitros. Cada frasco contém 4,5 gramas de cloreto de sódio. Uso intravenoso e para limpeza.',
  'SORO FISIOLÓGICO', ['Cloreto de sódio (NaCl)', 'Volume do frasco: 500 mL', 'Cada frasco contém 4,5 g de NaCl', 'Estéril · uso hospitalar'], 280);

/* L2 Q1: proveta e duas pesagens */
const FIG_Q1B = fig('0 0 330 270', 'À esquerda, uma proveta vazia sobre uma balança digital que mostra 60,00 gramas. À direita, a mesma proveta, graduada de 0 a 100 mililitros, com marcas a cada 5 mL e números a cada 10 mL, contendo a amostra de etanol até a marca de 50 mL, sobre a balança, que agora mostra 100,50 gramas.',
  provetaSVG({ x: 57, y: 34, h: 170, w: 46, max: 100, passo: 5, rotulo: 10, vol: 0.001 }) + balanca(20, 222, '60,00 g', 120) +
  provetaSVG({ x: 227, y: 34, h: 170, w: 46, max: 100, passo: 5, rotulo: 10, vol: 50 }) + balanca(190, 222, '100,50 g', 120), 330);
/* L2 Q2: deslocamento com peça metálica */
const _peca = (x, y) => `<rect x="${x}" y="${y}" width="22" height="13" rx="2" fill="#C0793F" stroke="var(--ink)" stroke-width="1.6"/>`;
const FIG_Q2B = fig('0 0 300 250', 'Duas provetas iguais, graduadas de 0 a 50 mililitros, com marcas a cada 1 mL e números a cada 10 mL. Na proveta 1, antes, há água até a marca de 20 mL. Na proveta 2, depois de colocar a peça metálica, que está no fundo, a água chega à marca de 30 mL.',
  provetaSVG({ x: 50, y: 34, h: 170, w: 46, max: 50, passo: 1, rotulo: 10, vol: 20 }) +
  provetaSVG({ x: 200, y: 34, h: 170, w: 46, max: 50, passo: 1, rotulo: 10, vol: 30, objeto: _peca(212, 189) }) +
  tx(73, 240, 'proveta 1 (antes)', 'pt') + tx(223, 240, 'proveta 2 (depois)', 'pt'), 300);
/* L2 Q4: rótulo de água mineral */
const FIG_AGUA = rotulo('Rótulo de uma garrafa de água mineral de 1,5 litro. Composição química em miligramas por litro: cálcio, 40; magnésio, 12; sódio, 6.',
  'ÁGUA MINERAL NATURAL · 1,5 L', ['Composição química (mg/L):', 'cálcio ......... 40', 'magnésio ...... 12', 'sódio ............ 6'], 280);
/* L2 Q6: densidade × concentração de salmouras */
const FIG_SALM = plot({ aria: 'Gráfico da densidade da solução de cloreto de sódio, em gramas por mililitro, no eixo vertical, em função da concentração, em gramas por litro, no eixo horizontal. É uma reta crescente que passa pelos pontos: 0 gramas por litro e densidade 1,000; 50 e 1,035; 100 e 1,070; 150 e 1,105.',
  xmin: 0, xmax: 160, ymin: 1, ymax: 1.12, xt: [0, 50, 100, 150], yt: [1, 1.035, 1.07, 1.105], l: 54, xl: 'C (g/L)', yl: 'd (g/mL)',
  L: [{ p: [[0, 1], [160, 1.112]], c: 'var(--sign)' }], pts: [[0, 1], [50, 1.035], [100, 1.07], [150, 1.105]] });
/* L2 Q8: rótulo de vinagre */
const FIG_VINAGRE = rotulo('Rótulo de uma garrafa de vinagre de álcool de 750 mililitros. Acidez: 4 por cento, o que significa 4 gramas de ácido acético em cada 100 mililitros de vinagre.',
  'VINAGRE DE ÁLCOOL · 750 mL', ['Acidez: 4%', '(4 g de ácido acético', 'em cada 100 mL de vinagre)'], 280);

/* ===================== Lista 1 · básica ===================== */
const Q_SOL1 = [
  {
    nivel: 'básico',
    mod: 'Inédita. Densidade com leitura de proveta e balança tarada. H17 (informações em diferentes linguagens) e H24.',
    text: `Para medir a densidade de um produto de limpeza, um técnico colocou uma proveta vazia sobre uma balança, zerou a balança e despejou o líquido na proveta, como mostra a figura.
      ${FIG_P1}
      A densidade do produto de limpeza é`,
    opts: ['0,40 g/mL.', '0,80 g/mL.', '1,25 g/mL.', '10 g/mL.', '90 g/mL.'],
    ans: 1,
    hint: 'Leia o volume na proveta, no nível do líquido, e não a capacidade total. A massa é a da balança.',
    steps: [
      ['Dados', 'Volume lido na proveta: 50 mL. Massa na balança (zerada com a proveta vazia): 40,0 g.'],
      ['Densidade', `<div class="eq">d = ${f('m', 'V')} = ${f('40,0 g', '50 mL')} = <span class="hl">0,80 g/mL</span></div>`]
    ],
    alt: 'Compare com a água (1,0 g/mL): 50 mL de água teriam 50 g. Como o produto tem só 40 g no mesmo volume, ele é menos denso que a água.',
    warn: erros([
      ['0,40 g/mL:', 'dividiu pela capacidade da proveta (100 mL), e não pelo volume de líquido.'],
      ['1,25 g/mL:', 'inverteu a fórmula (volume ÷ massa).'],
      ['10 g/mL:', 'subtraiu 50 − 40.'],
      ['90 g/mL:', 'somou a massa e o volume.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Inspirada no ENEM 2020 (identificação de materiais pela densidade). Identificar líquido pela densidade calculada com proveta. H17 e H24.',
    text: `Um frasco perdeu o rótulo e o técnico de laboratório sabe apenas que ele contém um dos líquidos da tabela. Para descobrir qual, ele mediu uma amostra numa proveta sobre uma balança zerada.
      ${FIG_P2}
      ${tabela(['Líquido', 'Densidade (g/mL)'], [['gasolina', '0,74'], ['álcool etílico', '0,79'], ['óleo de soja', '0,91'], ['água', '1,00'], ['glicerina', '1,26']])}
      O líquido do frasco é`,
    opts: ['gasolina.', 'álcool etílico.', 'óleo de soja.', 'água.', 'glicerina.'],
    ans: 2,
    hint: 'Calcule a densidade da amostra com o volume que você lê na proveta. Depois procure o valor na tabela.',
    steps: [
      ['Dados', 'Volume: 80 mL. Massa: 72,8 g.'],
      ['Densidade', `<div class="eq">d = ${f('72,8 g', '80 mL')} = 0,91 g/mL</div>`],
      ['Comparação', 'Na tabela, 0,91 g/mL é a densidade do <span class="hl">óleo de soja</span>.']
    ],
    alt: 'A densidade é uma propriedade específica: não depende da quantidade de amostra. Com 40 mL do mesmo óleo, a balança mostraria 36,4 g, e a conta daria de novo 0,91 g/mL.',
    warn: erros([
      ['gasolina:', 'dividiu pela capacidade da proveta (72,8 ÷ 100 ≈ 0,73), e não pelo volume lido.'],
      ['álcool etílico:', 'achou que um líquido menos denso que a água só pode ser álcool; a conta dá 0,91, não 0,79.'],
      ['água:', 'achou que 1 mL de qualquer líquido tem 1 g; isso vale só para a água.'],
      ['glicerina:', 'inverteu a divisão (80 ÷ 72,8 ≈ 1,10) e escolheu o líquido mais denso que a água.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Densidade de sólido por deslocamento de água em proveta. H17 e H24.',
    text: `Para descobrir a densidade de uma pedra de 39 g, uma estudante usou o método do deslocamento de água: mergulhou a pedra numa proveta com água e observou a subida do nível.
      ${FIG_P3}
      A densidade da pedra é`,
    opts: ['0,38 g/mL.', '0,87 g/mL.', '1,3 g/mL.', '2,6 g/mL.', '585 g/mL.'],
    ans: 3,
    hint: 'O volume da pedra não é nenhuma das leituras sozinha. Quanto o nível da água subiu?',
    steps: [
      ['Volume da pedra', 'A pedra ocupa o espaço que a água "cedeu": <div class="eq">V = 45 mL − 30 mL = 15 mL</div>'],
      ['Densidade', `<div class="eq">d = ${f('39 g', '15 mL')} = <span class="hl">2,6 g/mL</span></div>`]
    ],
    alt: 'Como 2,6 g/mL é maior que 1,0 g/mL, a pedra afunda na água, como se vê na figura. Esse método serve para qualquer sólido que afunde e não se dissolva na água.',
    warn: erros([
      ['0,38 g/mL:', 'inverteu a divisão (15 ÷ 39).'],
      ['0,87 g/mL:', 'usou a leitura final (45 mL) como volume da pedra; ali está também a água.'],
      ['1,3 g/mL:', 'usou a leitura inicial (30 mL), que é o volume da água.'],
      ['585 g/mL:', 'multiplicou massa por volume (39 × 15).']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Concentração comum com conversão de mL para L (calda de açúcar). H24.',
    text: `Para preparar uma calda, uma confeiteira dissolveu 20 g de açúcar em água, completando o volume até 500 mL de solução.
      A concentração de açúcar nessa calda é`,
    opts: ['0,025 g/L.', '0,04 g/L.', '10 g/L.', '20 g/L.', '40 g/L.'],
    ans: 4,
    hint: 'Concentração comum é em gramas por LITRO. Quanto vale 500 mL em litros?',
    steps: [
      ['Volume em litros', '<div class="eq">500 mL = 0,5 L</div>'],
      ['Concentração', `<div class="eq">C = ${f('20 g', '0,5 L')} = <span class="hl">40 g/L</span></div>`]
    ],
    alt: 'Raciocínio rápido: em 0,5 L há 20 g; em 1 L (o dobro de volume) haveria o dobro: 40 g. É isso que "g/L" quer dizer.',
    warn: erros([
      ['0,025 g/L:', 'inverteu a divisão (0,5 ÷ 20).'],
      ['0,04 g/L:', 'dividiu 20 g por 500 sem converter mL para L.'],
      ['10 g/L:', 'multiplicou 20 × 0,5 em vez de dividir.'],
      ['20 g/L:', 'ignorou o volume: deu só a massa de açúcar.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Concentração comum a partir de rótulo (soro fisiológico). H17 e H24.',
    text: `O soro fisiológico é usado em hospitais e na limpeza de ferimentos. A figura mostra o rótulo de um frasco.
      ${FIG_SORO}
      A concentração de cloreto de sódio nesse soro é`,
    opts: ['0,009 g/L.', '2,25 g/L.', '4,5 g/L.', '9,0 g/L.', '111 g/L.'],
    ans: 3,
    hint: 'Quais dois dados do rótulo entram na conta? Não esqueça de passar o volume para litro.',
    steps: [
      ['Dados', 'Massa de NaCl: 4,5 g. Volume de solução: 500 mL = 0,5 L.'],
      ['Concentração', `<div class="eq">C = ${f('4,5 g', '0,5 L')} = <span class="hl">9,0 g/L</span></div>`]
    ],
    alt: 'O soro é chamado de "soro 0,9%": 0,9 g em 100 mL, que é o mesmo que 9 g em 1 000 mL.',
    warn: erros([
      ['0,009 g/L:', 'dividiu 4,5 por 500, sem converter mL para L.'],
      ['2,25 g/L:', 'multiplicou 4,5 × 0,5 em vez de dividir.'],
      ['4,5 g/L:', 'deu a massa de soluto do frasco, sem dividir pelo volume.'],
      ['111 g/L:', 'inverteu a divisão (500 ÷ 4,5).']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Concentração em mol/L com massa molar e conversão de volume (NaOH em aula prática). H24.',
    text: `Em uma aula prática, o professor dissolveu 4,0 g de hidróxido de sódio, ${qf('NaOH')}, em água, obtendo 250 mL de solução. Considere a massa molar do ${qf('NaOH')} igual a 40 g/mol.
      A concentração dessa solução, em quantidade de matéria, é`,
    opts: ['0,0004 mol/L.', '0,1 mol/L.', '0,4 mol/L.', '2,5 mol/L.', '16 mol/L.'],
    ans: 2,
    hint: 'São dois passos: passe a massa para mol e o volume para litro. Só então divida.',
    steps: [
      ['Quantidade de matéria', `<div class="eq">n = ${f('4,0 g', '40 g/mol')} = 0,1 mol</div>`],
      ['Volume', '<div class="eq">250 mL = 0,25 L</div>'],
      ['Concentração', `<div class="eq">${f('0,1 mol', '0,25 L')} = <span class="hl">0,4 mol/L</span></div>`]
    ],
    alt: '250 mL é um quarto de litro. Se em 1/4 de litro há 0,1 mol, em 1 L haveria 4 × 0,1 = 0,4 mol.',
    warn: erros([
      ['0,0004 mol/L:', 'dividiu 0,1 mol por 250 sem converter mL para L.'],
      ['0,1 mol/L:', 'parou na quantidade em mol e não dividiu pelo volume.'],
      ['2,5 mol/L:', 'inverteu a divisão (0,25 ÷ 0,1).'],
      ['16 mol/L:', 'calculou a concentração em g/L (4,0 ÷ 0,25) e chamou de mol/L.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Conversão de g/L para mol/L (salmoura de conserva). H24.',
    text: `A salmoura usada em conservas de legumes de uma pequena fábrica tem 5,85 g de cloreto de sódio, ${qf('NaCl')}, em cada litro de solução. Considere a massa molar do ${qf('NaCl')} igual a 58,5 g/mol.
      A concentração dessa salmoura, em mol/L, é`,
    opts: ['0,1.', '5,85.', '10.', '64,35.', '342.'],
    ans: 0,
    hint: 'Em 1 L há 5,85 g. Quantos mol são 5,85 g de ' + qf('NaCl') + '?',
    steps: [
      ['Em 1 litro', `<div class="eq">n = ${f('5,85 g', '58,5 g/mol')} = 0,1 mol</div>`],
      ['Concentração', 'Como esse 0,1 mol está em 1 L: <span class="hl">0,1 mol/L</span>.']
    ],
    alt: 'Atalho: concentração em mol/L = C (g/L) ÷ massa molar. 5,85 ÷ 58,5 = 0,1.',
    warn: erros([
      ['5,85:', 'deu a concentração em g/L, sem converter para mol.'],
      ['10:', 'inverteu a divisão (58,5 ÷ 5,85).'],
      ['64,35:', 'somou a massa e a massa molar.'],
      ['342:', 'multiplicou a massa pela massa molar em vez de dividir.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Massa a partir de densidade e volume lido em proveta (leite). H17 e H24.',
    text: `Uma nutricionista mediu um copo de leite numa proveta, como mostra a figura. Considere que a densidade desse leite é 1,03 g/mL.
      ${FIG_P8}
      A massa de leite medida é`,
    opts: ['0,206 g.', '194 g.', '200 g.', '201 g.', '206 g.'],
    ans: 4,
    hint: 'Se cada mililitro de leite tem 1,03 g, quanto têm os mililitros que você lê na proveta?',
    steps: [
      ['Volume', 'Leitura da proveta: 200 mL.'],
      ['Massa', `<div class="eq">m = d × V</div><div class="eq">m = 1,03 g/mL × 200 mL = <span class="hl">206 g</span></div>`]
    ],
    alt: 'O leite é um pouco mais denso que a água: 200 mL de água teriam 200 g; o leite tem 3% a mais, 6 g a mais.',
    warn: erros([
      ['0,206 g:', 'passou o volume para litro (0,2 L), mas a densidade está em g/mL.'],
      ['194 g:', 'dividiu o volume pela densidade em vez de multiplicar.'],
      ['200 g:', 'achou que 1 mL de leite tem 1 g, como a água, e ignorou a densidade dada.'],
      ['201 g:', 'somou 200 + 1,03 em vez de multiplicar.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Massa de soluto para preparar solução de concentração comum dada (fertilizante para horta). H24.',
    text: `Um agricultor precisa preparar 250 mL de uma solução de fertilizante com concentração de 20 g/L para regar mudas.
      A massa de fertilizante que ele deve dissolver é`,
    opts: ['0,0125 g.', '5 g.', '12,5 g.', '80 g.', '5 000 g.'],
    ans: 1,
    hint: 'A concentração diz quantos gramas há em 1 L. Que fração de 1 L é 250 mL?',
    steps: [
      ['Volume', '<div class="eq">250 mL = 0,25 L</div>'],
      ['Massa', `<div class="eq">m = C × V = 20 g/L × 0,25 L = <span class="hl">5 g</span></div>`]
    ],
    alt: '250 mL é 1/4 de litro; então a massa é 1/4 de 20 g: 5 g.',
    warn: erros([
      ['0,0125 g:', 'dividiu 0,25 por 20.'],
      ['12,5 g:', 'dividiu 250 por 20, misturando mL com g/L.'],
      ['80 g:', 'dividiu 20 por 0,25 em vez de multiplicar.'],
      ['5 000 g:', 'multiplicou 20 por 250 sem converter mL para L.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Quantidade em mol a partir de concentração em mol/L e volume (ácido acético em análise de vinagre). H24.',
    text: `Em uma análise de controle de qualidade, um laboratório usou 500 mL de uma solução de ácido acético de concentração 0,8 mol/L.
      A quantidade de ácido acético nesse volume de solução é`,
    opts: ['0,4 mol.', '0,625 mol.', '0,8 mol.', '1,6 mol.', '400 mol.'],
    ans: 0,
    hint: 'Em 1 L há 0,8 mol. Há mais ou menos que isso em meio litro?',
    steps: [
      ['Volume', '<div class="eq">500 mL = 0,5 L</div>'],
      ['Quantidade', `<div class="eq">n = M × V = 0,8 mol/L × 0,5 L = <span class="hl">0,4 mol</span></div>`]
    ],
    alt: 'Meio litro tem metade do soluto de um litro: metade de 0,8 = 0,4 mol.',
    warn: erros([
      ['0,625 mol:', 'dividiu 0,5 por 0,8.'],
      ['0,8 mol:', 'ignorou o volume, como se fosse 1 L.'],
      ['1,6 mol:', 'dividiu 0,8 por 0,5 em vez de multiplicar.'],
      ['400 mol:', 'multiplicou 0,8 por 500 sem converter mL para L.']
    ])
  }
];

/* ===================== Lista 2 · intermediária ===================== */
const Q_SOL2 = [
  {
    nivel: 'intermediário',
    mod: 'Inédita. Densidade com duas pesagens (tara) e proveta, controle de qualidade de etanol combustível. H17, H24 e H25.',
    text: `Para verificar a qualidade do etanol de um posto, um fiscal pesou uma proveta vazia e, depois, a mesma proveta com uma amostra do combustível, como mostra a figura.
      ${FIG_Q1B}
      A densidade da amostra de etanol é`,
    opts: ['0,405 g/mL.', '0,81 g/mL.', '1,20 g/mL.', '1,23 g/mL.', '2,01 g/mL.'],
    ans: 1,
    hint: 'A segunda pesagem inclui a proveta. Qual é a massa só do etanol? E qual volume você lê?',
    steps: [
      ['Massa do etanol', '<div class="eq">100,50 g − 60,00 g = 40,50 g</div>'],
      ['Volume', 'Leitura da proveta: 50 mL.'],
      ['Densidade', `<div class="eq">d = ${f('40,50 g', '50 mL')} = <span class="hl">0,81 g/mL</span></div>`]
    ],
    alt: 'A densidade é usada na fiscalização porque etanol misturado com água fica mais denso. Uma amostra com densidade bem acima de 0,81 g/mL pode indicar excesso de água.',
    warn: erros([
      ['0,405 g/mL:', 'dividiu pela capacidade da proveta (100 mL), e não pelo volume de amostra.'],
      ['1,20 g/mL:', 'usou a massa da proveta vazia (60,00 ÷ 50).'],
      ['1,23 g/mL:', 'inverteu a divisão (50 ÷ 40,50).'],
      ['2,01 g/mL:', 'usou a massa da proveta cheia sem descontar a proveta (100,50 ÷ 50).']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Inspirada no ENEM 2020 (teste de densidade de moedas). Identificação de metal por deslocamento de água. H17, H24 e H7 (testes de controle).',
    text: `Um ourives recebeu uma peça metálica de 89 g e quis saber de que metal ela é feita. Ele mergulhou a peça em uma proveta com água, como mostra a figura.
      ${FIG_Q2B}
      ${tabela(['Metal', 'Densidade (g/mL)'], [['alumínio', '2,7'], ['zinco', '7,1'], ['ferro', '7,9'], ['cobre', '8,9'], ['chumbo', '11,3']])}
      De acordo com os dados, a peça é feita de`,
    opts: ['alumínio.', 'zinco.', 'ferro.', 'chumbo.', 'cobre.'],
    ans: 4,
    hint: 'O volume da peça é a diferença entre as duas leituras. Depois divida a massa por esse volume.',
    steps: [
      ['Volume da peça', '<div class="eq">30 mL − 20 mL = 10 mL</div>'],
      ['Densidade', `<div class="eq">d = ${f('89 g', '10 mL')} = 8,9 g/mL</div>`],
      ['Comparação', 'Na tabela, 8,9 g/mL corresponde ao <span class="hl">cobre</span>.']
    ],
    alt: 'O método é o do "eureca" de Arquimedes: o volume de um objeto irregular é o volume de água que ele desloca.',
    warn: erros([
      ['alumínio:', 'usou a leitura final, 30 mL, como volume da peça (89 ÷ 30 ≈ 3,0), mais perto do alumínio.'],
      ['zinco:', 'escolheu um metal sem fazer a conta, só porque a densidade é menor que a do ferro.'],
      ['ferro:', 'achou que a peça devia ser do metal mais comum; 7,9 g/mL não é o valor calculado.'],
      ['chumbo:', 'achou que uma peça que afunda rápido tem de ser do metal mais denso da tabela.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Conversão g/L → mol/L com resultado decimal (soro fisiológico). H24.',
    text: `O soro fisiológico tem 9,0 g de cloreto de sódio, ${qf('NaCl')}, por litro de solução. Considere a massa molar do ${qf('NaCl')} igual a 58,5 g/mol.
      A concentração de ${qf('NaCl')} no soro fisiológico, em mol/L, é aproximadamente`,
    opts: ['0,15.', '6,5.', '9,0.', '67,5.', '527.'],
    ans: 0,
    hint: 'Em 1 L há 9,0 g. Transforme essa massa em mol.',
    steps: [
      ['Em 1 L', `<div class="eq">n = ${f('9,0 g', '58,5 g/mol')} ≈ 0,154 mol</div>`],
      ['Concentração', 'Como está em 1 L: <span class="hl">≈ 0,15 mol/L</span>.']
    ],
    alt: 'Estimativa: 58,5 g seria 1 mol. 9 g é bem menos que 58,5 g, então a resposta tem de ser menor que 1 mol/L. Só uma alternativa cumpre isso.',
    warn: erros([
      ['6,5:', 'inverteu a divisão (58,5 ÷ 9,0).'],
      ['9,0:', 'deu a concentração em g/L, sem converter para mol/L.'],
      ['67,5:', 'somou a massa e a massa molar.'],
      ['527:', 'multiplicou 9,0 × 58,5 em vez de dividir.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Leitura de rótulo de água mineral (mg/L) e massa ingerida. H17 e H24.',
    text: `O rótulo de uma garrafa de água mineral informa a composição química da água, como mostra a figura.
      ${FIG_AGUA}
      Uma pessoa que beber a garrafa inteira vai ingerir uma massa de cálcio igual a`,
    opts: ['26,7 mg.', '40 mg.', '41,5 mg.', '60 mg.', '87 mg.'],
    ans: 3,
    hint: 'O rótulo dá a massa de cálcio em cada litro. Quantos litros tem a garrafa?',
    steps: [
      ['Dados', 'Cálcio: 40 mg/L. Volume da garrafa: 1,5 L.'],
      ['Massa', '<div class="eq">m = C × V = 40 mg/L × 1,5 L = <span class="hl">60 mg</span></div>']
    ],
    alt: 'Se em 1 L há 40 mg, em meio litro há 20 mg. 1,5 L = 1 L + 0,5 L: 40 + 20 = 60 mg.',
    warn: erros([
      ['26,7 mg:', 'dividiu 40 por 1,5 em vez de multiplicar.'],
      ['40 mg:', 'usou a concentração como se fosse a massa da garrafa inteira.'],
      ['41,5 mg:', 'somou 40 + 1,5.'],
      ['87 mg:', 'somou cálcio, magnésio e sódio (58 mg/L) antes de multiplicar; a pergunta é só sobre o cálcio.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Massa de soluto a partir de mol/L e volume em mL (preparo de solução de NaOH). H24.',
    text: `Um técnico precisa preparar 500 mL de uma solução de hidróxido de sódio, ${qf('NaOH')}, de concentração 0,2 mol/L, para uma análise de acidez de alimentos. Considere a massa molar do ${qf('NaOH')} igual a 40 g/mol.
      A massa de ${qf('NaOH')} que ele deve pesar é`,
    opts: ['4,0 g.', '8,0 g.', '20 g.', '100 g.', '4 000 g.'],
    ans: 0,
    hint: 'Primeiro descubra quantos mol de ' + qf('NaOH') + ' cabem em 500 mL dessa solução. Depois passe para gramas.',
    steps: [
      ['Quantidade', `<div class="eq">n = 0,2 mol/L × 0,5 L = 0,1 mol</div>`],
      ['Massa', '<div class="eq">m = 0,1 mol × 40 g/mol = <span class="hl">4,0 g</span></div>']
    ],
    alt: 'Em uma linha só: m = M × V × massa molar = 0,2 × 0,5 × 40 = 4,0 g. Confira as unidades: (mol/L) × L × (g/mol) = g.',
    warn: erros([
      ['8,0 g:', 'esqueceu o volume: calculou a massa para 1 L (0,2 × 40).'],
      ['20 g:', 'esqueceu a concentração: multiplicou só 0,5 × 40.'],
      ['100 g:', 'multiplicou 0,2 por 500 sem converter mL para L e parou aí.'],
      ['4 000 g:', 'usou 500 mL sem converter para litro (0,2 × 500 × 40).']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Inspirada no ENEM 2020 (solução de densidade 1,15 g/mL para separar ovos de parasitos). Densidade com proveta + leitura de gráfico d × C. Valores do gráfico aproximados. H17 e H24.',
    text: `Em uma fábrica de queijos, os queijos são mergulhados em salmoura, uma solução de cloreto de sódio. Para conferir a concentração, o técnico mediu 100 mL da salmoura numa proveta e encontrou a massa de 107 g. O gráfico relaciona a densidade e a concentração dessas soluções (valores aproximados).
      ${FIG_SALM}
      A concentração da salmoura analisada é`,
    opts: ['7,0 g/L.', '70 g/L.', '100 g/L.', '107 g/L.', '150 g/L.'],
    ans: 2,
    hint: 'Primeiro calcule a densidade da salmoura. Depois procure esse valor no eixo vertical do gráfico.',
    steps: [
      ['Densidade', `<div class="eq">d = ${f('107 g', '100 mL')} = 1,07 g/mL</div>`],
      ['Gráfico', 'A densidade 1,07 g/mL corresponde, na reta, à concentração de <span class="hl">100 g/L</span>.']
    ],
    alt: 'Por que não dá para fazer 107 − 100 = 7 g de sal? Porque, ao dissolver o sal, o volume da solução não é igual ao volume de água usado. Por isso a indústria usa tabelas e gráficos de densidade.',
    warn: erros([
      ['7,0 g/L:', 'achou que a massa "a mais" que a água (7 g) é a massa de sal, e não converteu para 1 L.'],
      ['70 g/L:', 'achou que os 7 g "a mais" são o sal e converteu para 1 L; ao dissolver o sal o volume muda, por isso se usa o gráfico.'],
      ['107 g/L:', 'confundiu densidade com concentração: 107 g é a massa da solução inteira, não do sal.'],
      ['150 g/L:', 'leu a reta uma marca acima, na densidade 1,105 g/mL.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Concentração comum de sais na água do mar por evaporação. H24 e H17.',
    text: `Para estimar a quantidade de sais dissolvidos na água do mar, estudantes evaporaram completamente 50 mL de uma amostra. No fundo do recipiente sobraram 1,75 g de sais.
      A concentração de sais nessa amostra de água do mar é`,
    opts: ['0,035 g/L.', '1,75 g/L.', '28,6 g/L.', '35 g/L.', '87,5 g/L.'],
    ans: 3,
    hint: 'A massa de sal é a que sobrou. O volume tem de estar em litros.',
    steps: [
      ['Dados', 'Massa de sais: 1,75 g. Volume: 50 mL = 0,05 L.'],
      ['Concentração', `<div class="eq">C = ${f('1,75 g', '0,05 L')} = <span class="hl">35 g/L</span></div>`]
    ],
    alt: 'Proporção: 50 mL cabem 20 vezes em 1 L. 1,75 g × 20 = 35 g por litro, valor típico da água dos oceanos.',
    warn: erros([
      ['0,035 g/L:', 'dividiu 1,75 por 50 sem converter mL para L.'],
      ['1,75 g/L:', 'deu a massa que sobrou, sem dividir pelo volume.'],
      ['28,6 g/L:', 'inverteu a divisão (50 ÷ 1,75).'],
      ['87,5 g/L:', 'multiplicou 1,75 × 50.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Rótulo de vinagre (acidez %) → g/L → mol/L. H17 e H24.',
    text: `O rótulo de um vinagre informa a sua acidez, como mostra a figura.
      ${FIG_VINAGRE}
      Considere a massa molar do ácido acético igual a 60 g/mol.
      A concentração de ácido acético nesse vinagre, em mol/L, é aproximadamente`,
    opts: ['0,04.', '0,067.', '0,67.', '4,0.', '40.'],
    ans: 2,
    hint: 'Quantos gramas de ácido haveria em 1 L (1 000 mL) desse vinagre? Depois passe para mol.',
    steps: [
      ['Em 1 litro', '4 g em 100 mL → 40 g em 1 000 mL: C = 40 g/L.'],
      ['Em mol', `<div class="eq">${f('40 g/L', '60 g/mol')} ≈ <span class="hl">0,67 mol/L</span></div>`]
    ],
    alt: 'O tamanho da garrafa (750 mL) não entra na conta: a concentração é a mesma em qualquer porção do vinagre.',
    warn: erros([
      ['0,04:', 'dividiu 4 g por 100 mL e parou, sem passar para litro nem para mol.'],
      ['0,067:', 'usou 4 g por litro, esquecendo que os 4 g estão em só 100 mL.'],
      ['4,0:', 'leu a porcentagem do rótulo como se fosse a concentração em mol/L.'],
      ['40:', 'parou na concentração em g/L, sem dividir pela massa molar.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Massa de soluto a partir de mol/L e volume (sulfato de cobre em aula prática). H24.',
    text: `Em uma aula de cristalização, cada grupo recebeu 200 mL de uma solução de sulfato de cobre, ${qf('CuSO4')}, de concentração 0,5 mol/L. Considere a massa molar do ${qf('CuSO4')} igual a 160 g/mol.
      A massa de ${qf('CuSO4')} dissolvida na solução de cada grupo é`,
    opts: ['0,1 g.', '16 g.', '32 g.', '80 g.', '16 000 g.'],
    ans: 1,
    hint: 'Calcule primeiro a quantidade em mol que existe em 200 mL; depois transforme em gramas.',
    steps: [
      ['Quantidade', '<div class="eq">n = 0,5 mol/L × 0,2 L = 0,1 mol</div>'],
      ['Massa', '<div class="eq">m = 0,1 mol × 160 g/mol = <span class="hl">16 g</span></div>']
    ],
    alt: 'Outro caminho: 0,5 mol/L × 160 g/mol = 80 g/L. Em 0,2 L: 80 × 0,2 = 16 g.',
    warn: erros([
      ['0,1 g:', 'parou na quantidade em mol (0,1 mol) e trocou a unidade para grama.'],
      ['32 g:', 'esqueceu a concentração: multiplicou só 0,2 × 160.'],
      ['80 g:', 'calculou a massa em 1 L (80 g/L), sem usar os 200 mL.'],
      ['16 000 g:', 'usou 200 mL sem converter para litro.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Diferença entre densidade da solução e concentração do soluto (xarope). H24.',
    text: `Um xarope de farmácia tem concentração de açúcar igual a 100 g/L e densidade igual a 1,08 g/mL. Um frasco contém 500 mL desse xarope.
      A massa de xarope contida no frasco é`,
    opts: ['50 g.', '463 g.', '490 g.', '500 g.', '540 g.'],
    ans: 4,
    hint: 'A pergunta é sobre a massa da solução inteira ou só do açúcar? Qual dado do enunciado relaciona massa e volume da solução?',
    steps: [
      ['Grandeza certa', 'A massa da solução (açúcar + água + outros) vem da <b>densidade</b>, não da concentração.'],
      ['Cálculo', '<div class="eq">m = d × V = 1,08 g/mL × 500 mL = <span class="hl">540 g</span></div>']
    ],
    alt: 'A concentração serve para outra pergunta: a massa de açúcar no frasco, 100 g/L × 0,5 L = 50 g. Os outros 490 g são água e demais componentes.',
    warn: erros([
      ['50 g:', 'calculou a massa de açúcar (pela concentração), e não a do xarope inteiro.'],
      ['463 g:', 'dividiu o volume pela densidade em vez de multiplicar.'],
      ['490 g:', 'descontou o açúcar (540 − 50): essa é a massa do restante, não do xarope.'],
      ['500 g:', 'achou que 1 mL de xarope tem 1 g, como a água.']
    ])
  }
];
