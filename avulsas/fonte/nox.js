/* ---------- NOX e oxidante/redutor · listas avulsas 1 (básica) e 2 (intermediária), padrão ENEM ---------- */
const TOOLS_NOX = [
  ['Regras do NOX', 'Substância simples (Fe, O₂, Cl₂, S): 0 · íon de um átomo: a própria carga (Cu²⁺ = +2) · H: +1 · O: −2 (em peróxidos, como H₂O₂: −1) · metais alcalinos (Na, K): +1 · alcalinoterrosos (Mg, Ca): +2 · Al: +3 · halogênio no fim da fórmula (Cl em NaCl): −1.'],
  ['Soma dos NOX', 'Em uma substância, a soma de todos os NOX (cada um multiplicado pelo índice) é 0. Em um íon, a soma é igual à carga do íon.'],
  ['Oxidação e redução', 'Oxidação: perde elétrons, NOX aumenta. Redução: ganha elétrons, NOX diminui. As duas acontecem juntas.'],
  ['Agentes', 'Agente oxidante: a espécie que provoca a oxidação da outra; ela própria SOFRE REDUÇÃO. Agente redutor: a espécie que SOFRE OXIDAÇÃO. O agente é a substância inteira (ex.: CO, e não só o C).'],
  ['Elétrons transferidos', 'Por átomo: variação do NOX. Na fórmula: variação × número de átomos que mudam.']
];

/* reta numérica de NOX com espécies. esp: [[nox, rótulo, linha (0 em cima, 1 embaixo)]] */
function retaNox(aria, a, b, esp, w){
  const W = w || 340, x = v => +(24 + (v - a) / (b - a) * (W - 48)).toFixed(1);
  let s = `<line x1="16" y1="62" x2="${W - 16}" y2="62" stroke="var(--ink)" stroke-width="2"/>`;
  for (let v = a; v <= b; v++) s += `<line x1="${x(v)}" y1="56" x2="${x(v)}" y2="68" stroke="var(--ink)" stroke-width="1.4"/><text x="${x(v)}" y="86" text-anchor="middle" class="pt">${v > 0 ? '+' + v : v < 0 ? '−' + (-v) : 0}</text>`;
  esp.forEach(([v, lab, baixo]) => {
    s += `<circle cx="${x(v)}" cy="62" r="5" fill="var(--sign)"/>`;
    s += baixo ? `<line x1="${x(v)}" y1="90" x2="${x(v)}" y2="100" stroke="var(--sign)"/><text x="${x(v)}" y="116" text-anchor="middle" class="pt pt-strong" style="font-size:14px">${lab}</text>`
      : `<line x1="${x(v)}" y1="34" x2="${x(v)}" y2="54" stroke="var(--sign)"/><text x="${x(v)}" y="28" text-anchor="middle" class="pt pt-strong" style="font-size:14px">${lab}</text>`;
  });
  s += `<text x="${W - 16}" y="${esp.some(e => e[2]) ? 132 : 104}" text-anchor="end" class="pt">NOX</text>`;
  return fig(`0 0 ${W} ${esp.some(e => e[2]) ? 138 : 110}`, aria, s, W);
}
const sub = t => `<tspan dy="4" style="font-size:10px">${t}</tspan><tspan dy="-4"></tspan>`;
const sup = t => `<tspan dy="-6" style="font-size:10px">${t}</tspan><tspan dy="6"></tspan>`;

/* L1 Q6: lâmina de zinco em sulfato de cobre */
const FIG_ZNCU = fig('0 0 320 210', 'Dois béqueres com solução de sulfato de cobre. No béquer da esquerda, chamado início, a solução é azul intensa e uma lâmina de zinco cinza acaba de ser mergulhada. No béquer da direita, chamado depois de algumas horas, a solução está azul bem clara e a parte mergulhada da lâmina está coberta por um depósito avermelhado de cobre metálico.',
  [[30, 'início', '#2F6FD0', .55, false], [180, 'depois de algumas horas', '#2F6FD0', .15, true]].map(([x, lab, c, op, dep]) =>
    `<rect x="${x + 2}" y="70" width="106" height="100" fill="${c}" opacity="${op}"/>` +
    `<path d="M${x} 40 V166 Q${x} 174 ${x + 8} 174 H${x + 102} Q${x + 110} 174 ${x + 110} 166 V40" fill="none" stroke="var(--ink)" stroke-width="2"/>` +
    `<rect x="${x + 44}" y="22" width="22" height="130" fill="#A9AFB8" stroke="var(--ink)" stroke-width="1.6"/>` +
    (dep ? `<rect x="${x + 42}" y="70" width="26" height="84" fill="#B5532E" opacity=".9"/><circle cx="${x + 50}" cy="160" r="3" fill="#B5532E"/><circle cx="${x + 62}" cy="163" r="3" fill="#B5532E"/>` : '') +
    tx(x + 55, 196, lab, 'pt')).join('') +
  tx(85, 14, 'lâmina de zinco', 'pt', 'middle') + tx(235, 14, 'lâmina de zinco', 'pt', 'middle'), 320);

/* L1 Q7: rótulo de água sanitária */
const FIG_SANIT = rotulo('Rótulo de água sanitária: solução aquosa de hipoclorito de sódio, NaClO. Teor de cloro ativo: 2,0 a 2,5 por cento. Uso: limpeza e desinfecção.',
  'ÁGUA SANITÁRIA · 1 L', ['Princípio ativo: hipoclorito de sódio', 'Fórmula: NaClO', 'Teor de cloro ativo: 2,0% a 2,5%', 'Não misture com outros produtos'], 290);

/* L1 Q8: transferência de elétron entre Na e Cl */
const FIG_NACL = fig('0 0 330 150', 'Esquema da formação do cloreto de sódio. À esquerda, um átomo de sódio, Na, e um átomo de cloro, Cl, com uma seta curva indicando que um elétron, e menos, passa do sódio para o cloro. À direita da seta de reação, os íons formados: Na mais e Cl menos.',
  (() => { const [d, m] = seta('var(--sign)');
    return d + at(46, 84, 'Na').replace('r="11"', 'r="24"') + tx(46, 89, 'Na', 'pt pt-strong', 'middle', 'style="fill:#fff;font-size:15px"') +
      `<circle cx="122" cy="84" r="28" fill="${AT.Cl[0]}" stroke="var(--ink)" stroke-width="1.3"/>` + tx(122, 89, 'Cl', 'pt pt-strong', 'middle', 'style="fill:#fff;font-size:15px"') +
      `<path d="M58 58 Q84 22 110 54" fill="none" stroke="var(--sign)" stroke-width="2.2" marker-end="${m}"/>` + tx(84, 30, 'e⁻') +
      setaReacao(164, 196, 84) +
      `<circle cx="232" cy="84" r="20" fill="${AT.Na[0]}" stroke="var(--ink)" stroke-width="1.3"/>` + tx(232, 89, 'Na⁺', 'pt pt-strong', 'middle', 'style="fill:#fff;font-size:15px"') +
      `<circle cx="292" cy="84" r="30" fill="${AT.Cl[0]}" stroke="var(--ink)" stroke-width="1.3"/>` + tx(292, 89, 'Cl⁻', 'pt pt-strong', 'middle', 'style="fill:#fff;font-size:15px"') +
      tx(84, 140, 'antes', 'pt') + tx(262, 140, 'depois', 'pt'); })(), 330);

/* L1 Q9: NOX do enxofre */
const FIG_RETAS = retaNox('Reta numérica de NOX de menos 2 a mais 6, com espécies do enxofre marcadas: H2S em menos 2, S em 0, SO2 em mais 4 e H2SO4 em mais 6.',
  -2, 6, [[-2, 'H₂S'], [0, 'S'], [4, 'SO₂'], [6, 'H₂SO₄']]);

/* L2 Q2: bafômetro descartável */
const FIG_BAFO = fig('0 0 330 120', 'Esquema de um bafômetro descartável: um tubo transparente com cristais. Antes do teste, os cristais são cor de laranja e contêm o íon dicromato, Cr2O7 2 menos. Depois de o ar com álcool passar pelo tubo, os cristais ficam verdes e contêm o íon Cr 3 mais.',
  `<rect x="14" y="30" width="128" height="34" rx="17" fill="#E98A2E" opacity=".85" stroke="var(--ink)" stroke-width="2"/>` + tx(78, 53, 'Cr₂O₇²⁻', 'pt pt-strong', 'middle', 'style="fill:#fff;font-size:17px"') + tx(78, 92, 'antes: laranja', 'pt') +
  setaReacao(150, 180, 47) + tx(165, 30, 'álcool', 'pt') +
  `<rect x="188" y="30" width="128" height="34" rx="17" fill="#3FAE5A" opacity=".85" stroke="var(--ink)" stroke-width="2"/>` + tx(252, 53, 'Cr³⁺', 'pt pt-strong', 'middle', 'style="fill:#fff;font-size:17px"') + tx(252, 92, 'depois: verde', 'pt'), 330);

/* L2 Q3: nitrificação */
const FIG_NITRI = fig('0 0 330 120', 'Esquema da nitrificação no solo: o íon amônio, NH4 mais, é transformado por bactérias em íon nitrito, NO2 menos, que é transformado por outras bactérias em íon nitrato, NO3 menos, absorvido pelas plantas.',
  [[50, 'NH₄⁺', 'amônio'], [165, 'NO₂⁻', 'nitrito'], [280, 'NO₃⁻', 'nitrato']].map(([x, f, n]) =>
    `<rect x="${x - 40}" y="34" width="80" height="40" rx="10" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.8"/>` + tx(x, 60, f, 'pt pt-strong', 'middle', 'style="font-size:16px"') + tx(x, 92, n, 'pt')).join('') +
  setaReacao(92, 123, 54) + setaReacao(207, 238, 54) + tx(108, 26, 'bactérias', 'pt') + tx(222, 26, 'bactérias', 'pt') + tx(165, 114, '(solo bem arejado, com O₂)', 'pt'), 330);

/* L2 Q6: pilha de Daniell */
const FIG_PILHA = fig('0 0 330 220', 'Pilha formada por dois béqueres. No da esquerda, uma placa de zinco mergulhada em solução de sulfato de zinco, incolor. No da direita, uma placa de cobre mergulhada em solução de sulfato de cobre, azul. As placas estão ligadas por um fio com uma lâmpada acesa no meio, e as soluções estão ligadas por um tubo em U chamado ponte salina.',
  (() => {
    const bq = (x, c, op) => `<rect x="${x + 2}" y="92" width="106" height="88" fill="${c}" opacity="${op}"/><path d="M${x} 70 V176 Q${x} 184 ${x + 8} 184 H${x + 102} Q${x + 110} 184 ${x + 110} 176 V70" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
    return bq(20, 'var(--plot2)', .15) + bq(200, '#2F6FD0', .45) +
      `<rect x="44" y="50" width="18" height="118" fill="#A9AFB8" stroke="var(--ink)" stroke-width="1.6"/><rect x="268" y="50" width="18" height="118" fill="#C0793F" stroke="var(--ink)" stroke-width="1.6"/>` +
      `<path d="M53 50 V22 H277 V50" fill="none" stroke="var(--ink)" stroke-width="2"/>` +
      `<circle cx="165" cy="22" r="11" fill="#F7D86A" stroke="var(--ink)" stroke-width="1.8"/>` +
      `<path d="M100 150 V64 Q100 54 110 54 H220 Q230 54 230 64 V150" fill="none" stroke="var(--muted)" stroke-width="14" stroke-linecap="round" opacity=".55"/>` +
      tx(165, 74, 'ponte salina', 'pt') + tx(53, 204, 'Zn | ZnSO₄', 'pt pt-strong') + tx(277, 204, 'Cu | CuSO₄', 'pt pt-strong');
  })(), 330);

/* L2 Q10: NOX do carbono */
const FIG_RETAC = retaNox('Reta numérica de NOX de menos 4 a mais 4, com o NOX médio do carbono em várias substâncias: CH4 em menos 4, CH3OH, o metanol, em menos 2, HCHO, o metanal, em 0, glicose, C6H12O6, também em 0, HCOOH, o ácido fórmico, em mais 2, e CO2 em mais 4.',
  -4, 4, [[-4, 'CH₄'], [-2, 'CH₃OH'], [0, 'HCHO'], [0, 'glicose', 1], [2, 'HCOOH'], [4, 'CO₂']]);


/* ===================== Lista 1 · básica ===================== */
const Q_NOX1 = [
  {
    nivel: 'básico',
    mod: 'Inédita. NOX do enxofre no ácido sulfúrico (bateria de carro). H24.',
    text: `As baterias de chumbo dos automóveis usam uma solução de ácido sulfúrico, ${qf('H2SO4')}. Considere os números de oxidação do hidrogênio (+1) e do oxigênio (−2).
      O número de oxidação do enxofre no ácido sulfúrico é`,
    opts: ['0.', '+2.', '+6.', '+8.', '+10.'],
    ans: 2,
    hint: 'A soma de todos os NOX da molécula tem de dar zero. Quanto "valem" os 2 H e os 4 O juntos?',
    steps: [
      ['Soma igual a zero', `<div class="eq">2 × (+1) + x + 4 × (−2) = 0</div>`],
      ['Cálculo', '<div class="eq">+2 + x − 8 = 0</div><div class="eq">x = <span class="hl">+6</span></div>']
    ],
    alt: 'Pense em "cargas" a compensar: os 4 O somam −8; os 2 H dão +2. Falta +6 para zerar, e quem fornece é o enxofre.',
    warn: erros([
      ['0:', 'usou um só oxigênio (+2 + x − 2 = 0), esquecendo o índice 4.'],
      ['+2:', 'usou −1 para o oxigênio, como se fosse peróxido (+2 + x − 4 = 0).'],
      ['+8:', 'esqueceu os dois hidrogênios (x − 8 = 0).'],
      ['+10:', 'deu −1 ao hidrogênio em vez de +1 (−2 + x − 8 = 0).']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. NOX zero em substância simples. H24.',
    text: `O ar que respiramos contém gás oxigênio, e o oxigênio também aparece em muitas substâncias compostas, como a água, o gás carbônico e a ferrugem. Em uma delas, porém, o número de oxidação do oxigênio é igual a zero.
      Isso acontece em`,
    opts: [qf('H2O') + '.', qf('CO2') + '.', qf('NaOH') + '.', qf('Fe2O3') + '.', qf('O2') + '.'],
    ans: 4,
    hint: 'Em que tipo de substância os átomos são todos do mesmo elemento e não há para quem "puxar" os elétrons?',
    steps: [
      ['Substância simples', 'Em ' + qf('O2') + ' os dois átomos são iguais: nenhum atrai mais os elétrons, então o NOX é 0.'],
      ['Substâncias compostas', 'Em ' + qf('H2O') + ', ' + qf('CO2') + ', ' + qf('NaOH') + ' e ' + qf('Fe2O3') + ', o oxigênio é o mais eletronegativo e tem NOX −2.<div class="eq"><span class="hl">' + qf('O2') + '</span></div>']
    ],
    alt: 'Regra de bolso: todo elemento "sozinho" (Fe metálico, O₂, N₂, Cl₂, S) tem NOX 0. O NOX só aparece quando o elemento se liga a outro diferente.',
    warn: erros([
      [qf('H2O') + ':', 'o oxigênio está ligado ao H e tem NOX −2.'],
      [qf('CO2') + ':', 'o oxigênio tem −2 e o carbono +4; a molécula é neutra, mas cada átomo tem seu NOX.'],
      [qf('NaOH') + ':', 'confundiu a soma (0) com o NOX do oxigênio, que é −2.'],
      [qf('Fe2O3') + ':', 'na ferrugem o oxigênio tem −2 (e o ferro, +3).']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. NOX negativo do nitrogênio na amônia (fertilizantes). H24.',
    text: `A amônia, ${qf('NH3')}, é a matéria-prima da maior parte dos fertilizantes nitrogenados. Considere o número de oxidação do hidrogênio igual a +1.
      O número de oxidação do nitrogênio na amônia é`,
    opts: ['−3.', '−1.', '0.', '+1.', '+3.'],
    ans: 0,
    hint: 'Os três hidrogênios somam quanto? O nitrogênio precisa compensar isso para a soma dar zero.',
    steps: [
      ['Soma igual a zero', '<div class="eq">x + 3 × (+1) = 0</div>'],
      ['Cálculo', '<div class="eq">x = <span class="hl">−3</span></div>']
    ],
    alt: 'O nitrogênio é mais eletronegativo que o hidrogênio: puxa os elétrons das três ligações e fica com NOX negativo.',
    warn: erros([
      ['−1:', 'esqueceu o índice 3 do hidrogênio (x + 1 = 0).'],
      ['0:', 'achou que, por a molécula ser neutra, cada átomo tem NOX 0.'],
      ['+1:', 'copiou o NOX do hidrogênio.'],
      ['+3:', 'acertou o valor, mas errou o sinal: o N precisa compensar +3, então é −3.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. NOX em íon poliatômico (permanganato, antisséptico). H24.',
    text: `O permanganato de potássio é usado, bem diluído, em banhos para tratar feridas de pele. Na solução, ele forma o íon permanganato, ${qf('MnO4^-')}, de cor violeta. Considere o NOX do oxigênio igual a −2.
      O número de oxidação do manganês no íon permanganato é`,
    opts: ['−7.', '−1.', '+1.', '+7.', '+8.'],
    ans: 3,
    hint: 'Num íon, a soma dos NOX não dá zero: dá a carga do íon. Qual é a carga do permanganato?',
    steps: [
      ['Soma igual à carga', '<div class="eq">x + 4 × (−2) = −1</div>'],
      ['Cálculo', '<div class="eq">x − 8 = −1</div><div class="eq">x = <span class="hl">+7</span></div>']
    ],
    alt: 'Confira: +7 − 8 = −1, que é a carga do íon. Sempre dá para checar o NOX somando tudo de volta.',
    warn: erros([
      ['−7:', 'acertou o valor, mas trocou o sinal.'],
      ['−1:', 'deu a carga do íon inteiro, e não o NOX do manganês.'],
      ['+1:', 'usou um só oxigênio (x − 2 = −1).'],
      ['+8:', 'fez a soma dar zero, como numa molécula, esquecendo a carga −1.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Oxidação × redução pela variação do NOX (ferrugem). H24 e H21.',
    text: `Portões e grades de ferro enferrujam quando ficam expostos à umidade do ar. Nesse processo, o ferro metálico (${qf('Fe')}, NOX 0) se transforma em óxido de ferro(III), ${qf('Fe2O3')}, no qual o ferro tem NOX +3.
      Na formação da ferrugem, o ferro sofre`,
    opts: ['redução, pois perde elétrons e seu NOX aumenta.', 'oxidação, pois perde elétrons e seu NOX aumenta.', 'oxidação, pois ganha elétrons e seu NOX diminui.', 'redução, pois ganha elétrons e seu NOX diminui.', 'oxidação, pois ganha oxigênio e o NOX não muda.'],
    ans: 1,
    hint: 'O NOX foi de 0 para +3: subiu ou desceu? Para ficar mais positivo, o átomo ganha ou perde elétrons?',
    steps: [
      ['Variação', 'Fe: 0 → +3. O NOX aumentou.'],
      ['Elétrons', 'Ficar mais positivo é perder carga negativa: cada átomo de ferro perde 3 elétrons.'],
      ['Resposta', 'Perder elétrons = <span class="hl">oxidação, NOX aumenta</span>.']
    ],
    alt: 'Um jeito de lembrar: "perdeu, oxidou; ganhou, reduziu". Redução é o NOX "reduzir", ficar menor.',
    warn: erros([
      ['redução, perde elétrons:', 'a explicação está certa, mas perder elétrons é oxidação, não redução.'],
      ['oxidação, ganha elétrons:', 'ganhar elétrons deixaria o NOX menor; ele subiu de 0 para +3.'],
      ['redução, ganha elétrons:', 'inverteu tudo: quem se reduz nessa reação é o oxigênio, não o ferro.'],
      ['ganha oxigênio e o NOX não muda:', 'o NOX do ferro muda, sim, de 0 para +3.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Agente oxidante em reação metal + íon (zinco em sulfato de cobre), a partir de figura. H17 e H24.',
    text: `Em uma aula prática, uma lâmina de zinco foi mergulhada em uma solução azul de sulfato de cobre. Depois de algumas horas, a cor azul quase desapareceu e a lâmina ficou coberta de cobre metálico, como mostra a figura. A reação é:
      <div class="eq">${qf('Zn + Cu^2+ -> Zn^2+ + Cu')}</div>
      ${FIG_ZNCU}
      Nessa reação, o agente oxidante é`,
    opts: [qf('Zn') + '.', qf('Zn^2+') + '.', qf('Cu') + '.', qf('SO4^2-') + '.', qf('Cu^2+') + '.'],
    ans: 4,
    hint: 'Quem ganha elétrons nessa reação? O agente oxidante é justamente quem sofre redução.',
    steps: [
      ['Variações', 'Zn: 0 → +2 (oxidação). Cu: +2 → 0 (redução).'],
      ['Agente oxidante', 'É a espécie que se reduz: o íon <span class="hl">' + qf('Cu^2+') + '</span>, que tira elétrons do zinco.']
    ],
    alt: 'A figura confirma: o azul (íons ' + qf('Cu^2+') + ') some porque eles viram cobre metálico na lâmina. O íon sulfato só "assiste": não muda de NOX.',
    warn: erros([
      [qf('Zn') + ':', 'é o agente redutor: ele se oxida e doa os elétrons.'],
      [qf('Zn^2+') + ':', 'é o produto da oxidação do zinco, não um reagente.'],
      [qf('Cu') + ':', 'é o produto da redução; o agente é o reagente, ' + qf('Cu^2+') + '.'],
      [qf('SO4^2-') + ':', 'é íon espectador: está nos dois lados com o mesmo NOX.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. NOX do cloro no hipoclorito a partir de rótulo (água sanitária). H17 e H24.',
    text: `A água sanitária é usada na limpeza e na desinfecção de alimentos e superfícies. A figura mostra o rótulo de uma embalagem.
      ${FIG_SANIT}
      Considere os NOX do sódio (+1) e do oxigênio (−2). O número de oxidação do cloro no princípio ativo da água sanitária é`,
    opts: ['−1.', '+1.', '+2.', '+3.', '+5.'],
    ans: 1,
    hint: 'Use a fórmula do rótulo e faça a soma de todos os NOX dar zero.',
    steps: [
      ['Soma igual a zero', '<div class="eq">NaClO: (+1) + x + (−2) = 0</div>'],
      ['Cálculo', '<div class="eq">x = <span class="hl">+1</span></div>']
    ],
    alt: 'O cloro com NOX +1 tende a ganhar elétrons e voltar a −1 (cloreto): por isso o hipoclorito é um bom oxidante e destrói microrganismos. Nunca misture água sanitária com outros produtos de limpeza: podem se formar gases tóxicos.',
    warn: erros([
      ['−1:', 'usou o NOX do cloro do sal de cozinha (NaCl); aqui o cloro está ligado ao oxigênio.'],
      ['+2:', 'esqueceu o sódio (x − 2 = 0).'],
      ['+3:', 'somou os valores do Na e do O (1 + 2) em vez de compensar.'],
      ['+5:', 'confundiu com o clorato (' + qf('NaClO3') + '), que tem três oxigênios.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Oxidação e agente redutor a partir de esquema de transferência de elétron (Na + Cl). H17 e H24.',
    text: `A figura representa, de forma simplificada, a formação do cloreto de sódio a partir dos átomos de sódio e de cloro.
      ${FIG_NACL}
      A espécie que sofre oxidação e o papel que ela desempenha na reação são:`,
    opts: ['o sódio, que perde elétrons e é o agente redutor.', 'o sódio, que ganha elétrons e é o agente oxidante.', 'o cloro, que perde elétrons e é o agente redutor.', 'o cloro, que ganha elétrons e é o agente redutor.', 'o sódio, que perde elétrons e é o agente oxidante.'],
    ans: 0,
    hint: 'Siga a seta do elétron. Quem perde, oxida. E quem se oxida é chamado de agente o quê?',
    steps: [
      ['Quem perde', 'O elétron sai do sódio: Na (0) → Na⁺ (+1). O sódio sofre oxidação.'],
      ['Papel', 'Ao doar o elétron, o sódio provoca a redução do cloro: é o <span class="hl">agente redutor</span>.']
    ],
    alt: 'Parece contraditório, mas é só o nome: o redutor "reduz o outro" e, para isso, se oxida. O cloro, que ganha o elétron (0 → −1), é o agente oxidante.',
    warn: erros([
      ['sódio, ganha elétrons:', 'a seta mostra o elétron saindo do sódio, não chegando.'],
      ['cloro, perde elétrons:', 'o cloro recebe o elétron; quem perde é o sódio.'],
      ['cloro, agente redutor:', 'o cloro ganha elétron e se reduz: é o agente oxidante.'],
      ['sódio, agente oxidante:', 'acertou que o sódio perde elétrons, mas quem se oxida é o agente REDUTOR.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Leitura de reta de NOX do enxofre (chuva ácida: SO2 → H2SO4). H17 e H24.',
    text: `Na atmosfera, o dióxido de enxofre lançado por indústrias se transforma em ácido sulfúrico, um dos responsáveis pela chuva ácida. A figura mostra o número de oxidação do enxofre em algumas substâncias.
      ${FIG_RETAS}
      Na transformação de ${qf('SO2')} em ${qf('H2SO4')}, o enxofre sofre`,
    opts: ['redução, com NOX passando de +4 para +6.', 'oxidação, com NOX passando de +6 para +4.', 'oxidação, com NOX passando de +4 para +6.', 'redução, com NOX passando de +6 para +4.', 'oxidação, com NOX passando de −2 para +6.'],
    ans: 2,
    hint: 'Localize as duas substâncias na reta. O NOX do enxofre andou para a direita (aumentou) ou para a esquerda?',
    steps: [
      ['Leitura', qf('SO2') + ': +4. ' + qf('H2SO4') + ': +6.'],
      ['Classificação', 'O NOX aumentou de +4 para +6: o enxofre perdeu 2 elétrons por átomo.<div class="eq"><span class="hl">oxidação, de +4 para +6</span></div>']
    ],
    alt: 'Quem tira esses elétrons do enxofre é o oxigênio do ar, que se reduz. Por isso a reação acontece na atmosfera, onde há muito ' + qf('O2') + '.',
    warn: erros([
      ['redução, +4 para +6:', 'leu certo os valores, mas NOX que aumenta é oxidação.'],
      ['oxidação, +6 para +4:', 'inverteu o reagente e o produto.'],
      ['redução, +6 para +4:', 'inverteu o sentido da transformação.'],
      ['oxidação, −2 para +6:', 'usou o NOX do enxofre no ' + qf('H2S') + ', que não participa dessa transformação.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Agente redutor no alto-forno (Fe2O3 + CO). H24 e H25 (processos de obtenção de materiais).',
    text: `Nas siderúrgicas, o ferro é obtido do minério no alto-forno pela reação:
      <div class="eq">${qf('Fe2O3 + 3 CO -> 2 Fe + 3 CO2')}</div>
      Nessa reação, o ferro passa de NOX +3 para 0, e o carbono passa de +2 para +4.
      O agente redutor dessa reação é`,
    opts: [qf('Fe2O3') + '.', qf('Fe') + '.', qf('CO2') + '.', qf('CO') + '.', qf('O2') + '.'],
    ans: 3,
    hint: 'O agente redutor é a substância que contém o elemento que se oxida. Qual NOX aumentou?',
    steps: [
      ['Quem se oxida', 'C: +2 → +4 (aumentou). O carbono do monóxido de carbono sofre oxidação.'],
      ['Agente redutor', 'O agente é a substância reagente inteira: <span class="hl">' + qf('CO') + '</span>. Ele "reduz" o ferro de +3 para 0.']
    ],
    alt: 'O nome "redução" vem justamente da metalurgia: obter o metal a partir do minério era "reduzir o minério". O CO é quem faz esse trabalho no alto-forno.',
    warn: erros([
      [qf('Fe2O3') + ':', 'é o agente oxidante: o ferro dele se reduz (+3 → 0).'],
      [qf('Fe') + ':', 'é o produto da redução, não um reagente.'],
      [qf('CO2') + ':', 'é o produto da oxidação do CO; o agente é o reagente.'],
      [qf('O2') + ':', 'não aparece na equação dada.']
    ])
  }
];

/* ===================== Lista 2 · intermediária ===================== */
const Q_NOX2 = [
  {
    nivel: 'intermediário',
    mod: 'Inédita. NOX com dois átomos do elemento na fórmula (dicromato de potássio). H24.',
    text: `O dicromato de potássio, ${qf('K2Cr2O7')}, é um sólido laranja usado em bafômetros descartáveis. Considere os NOX do potássio (+1) e do oxigênio (−2).
      O número de oxidação do cromo no dicromato de potássio é`,
    opts: ['−6.', '+3.', '+6.', '+7.', '+12.'],
    ans: 2,
    hint: 'Há dois átomos de cromo na fórmula. Monte a soma com 2x e só depois divida.',
    steps: [
      ['Soma igual a zero', '<div class="eq">2 × (+1) + 2x + 7 × (−2) = 0</div>'],
      ['Cálculo', '<div class="eq">2 + 2x − 14 = 0 → 2x = 12</div><div class="eq">x = <span class="hl">+6</span></div>']
    ],
    alt: 'Os 2 cromos juntos valem +12, que é o "total" que falta para compensar −14 dos oxigênios menos +2 dos potássios. Cada um fica com metade.',
    warn: erros([
      ['−6:', 'acertou o valor, mas trocou o sinal.'],
      ['+3:', 'usou o NOX do cromo no produto do bafômetro (' + qf('Cr^3+') + '), e não no dicromato.'],
      ['+7:', 'esqueceu os dois potássios (2x − 14 = 0).'],
      ['+12:', 'parou na soma dos dois cromos e não dividiu por 2.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Inspirada no tema do bafômetro (recorrente em vestibulares e no ENEM). Agente oxidante e variação do NOX a partir de esquema. H17 e H24.',
    text: `No bafômetro descartável, o álcool do ar expirado reage com o íon dicromato, e os cristais mudam de cor, como mostra a figura.
      ${FIG_BAFO}
      Nessa reação, o íon dicromato é o`,
    opts: ['agente oxidante, pois o cromo passa de +6 para +3.', 'agente redutor, pois o cromo passa de +6 para +3.', 'agente oxidante, pois o cromo passa de +3 para +6.', 'agente redutor, pois o cromo passa de +3 para +6.', 'agente oxidante, pois o cromo passa de +7 para +3.'],
    ans: 0,
    hint: 'Calcule o NOX do cromo antes (no dicromato) e depois (no ' + qf('Cr^3+') + '). Ele ganhou ou perdeu elétrons?',
    steps: [
      ['NOX antes', `${qf('Cr2O7^2-')}: 2x + 7 × (−2) = −2 → 2x = 12 → x = +6.`],
      ['NOX depois', qf('Cr^3+') + ': +3. O NOX diminuiu: o cromo ganhou elétrons e sofreu redução.'],
      ['Papel', 'Quem se reduz é o agente oxidante: <span class="hl">agente oxidante, de +6 para +3</span>. O álcool é o agente redutor.']
    ],
    alt: 'A mudança de cor é a "prova visual" da redução: o laranja é do cromo +6; o verde, do cromo +3. Quanto mais álcool, mais cristais ficam verdes.',
    warn: erros([
      ['agente redutor, +6 para +3:', 'acertou a variação, mas quem se reduz é o agente oxidante.'],
      ['agente oxidante, +3 para +6:', 'inverteu o antes e o depois.'],
      ['agente redutor, +3 para +6:', 'inverteu o sentido e o papel.'],
      ['agente oxidante, +7 para +3:', 'calculou o NOX do dicromato usando a soma zero, esquecendo a carga 2−.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Variação do NOX do nitrogênio na nitrificação (ciclo do nitrogênio). H17, H24 e H21.',
    text: `No solo, bactérias transformam o íon amônio, liberado na decomposição de matéria orgânica, em nitrato, que é absorvido pelas plantas. A figura mostra as etapas dessa transformação, a nitrificação.
      ${FIG_NITRI}
      Considere os NOX do hidrogênio (+1) e do oxigênio (−2). Do amônio até o nitrato, o nitrogênio sofre`,
    opts: ['redução, com variação de 8 unidades no NOX.', 'oxidação, com variação de 2 unidades no NOX.', 'redução, com variação de 2 unidades no NOX.', 'oxidação, com variação de 5 unidades no NOX.', 'oxidação, com variação de 8 unidades no NOX.'],
    ans: 4,
    hint: 'Calcule o NOX do N no ' + qf('NH4^+') + ' e no ' + qf('NO3^-') + ', lembrando que nos íons a soma é igual à carga.',
    steps: [
      ['Amônio', `${qf('NH4^+')}: x + 4 × (+1) = +1 → x = −3.`],
      ['Nitrato', `${qf('NO3^-')}: x + 3 × (−2) = −1 → x = +5.`],
      ['Variação', 'De −3 para +5: aumento de 8 unidades.<div class="eq"><span class="hl">oxidação, variação de 8</span></div>']
    ],
    alt: 'O oxigênio do ar é o agente oxidante: por isso a nitrificação precisa de solo arejado. Em solo encharcado, sem ' + qf('O2') + ', outras bactérias fazem o caminho inverso (redução do nitrato).',
    warn: erros([
      ['redução, 8 unidades:', 'acertou a variação, mas o NOX aumentou: é oxidação.'],
      ['oxidação, 2 unidades:', 'fez +5 − 3, esquecendo que o NOX inicial é negativo (−3).'],
      ['redução, 2 unidades:', 'errou o sinal do NOX inicial e o sentido.'],
      ['oxidação, 5 unidades:', 'usou só o NOX final (+5), como se o amônio tivesse NOX 0.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. NOX em íon de carga 3− (fosfato de fertilizantes). H24.',
    text: `O fósforo chega às plantas na forma do íon fosfato, ${qf('PO4^3-')}, presente em fertilizantes e também em alguns detergentes, onde contribui para a proliferação de algas em rios. Considere o NOX do oxigênio igual a −2.
      O número de oxidação do fósforo no íon fosfato é`,
    opts: ['−5.', '−3.', '+5.', '+8.', '+11.'],
    ans: 2,
    hint: 'A soma dos NOX tem de ser igual à carga do íon, que é negativa.',
    steps: [
      ['Soma igual à carga', '<div class="eq">x + 4 × (−2) = −3</div>'],
      ['Cálculo', '<div class="eq">x − 8 = −3 → x = <span class="hl">+5</span></div>']
    ],
    alt: 'Conferência: +5 − 8 = −3. O fósforo +5 é o mesmo do ácido fosfórico, ' + qf('H3PO4') + ' (3 + 5 − 8 = 0).',
    warn: erros([
      ['−5:', 'acertou o valor, mas trocou o sinal.'],
      ['−3:', 'deu a carga do íon, e não o NOX do fósforo.'],
      ['+8:', 'fez a soma dar zero, esquecendo a carga 3−.'],
      ['+11:', 'usou a carga com sinal trocado (x − 8 = +3).']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. NOX do oxigênio em peróxido e auto-oxirredução (decomposição da água oxigenada). H24.',
    text: `A água oxigenada, ${qf('H2O2')}, se decompõe com a luz, por isso é vendida em frascos escuros:
      <div class="eq">${qf('2 H2O2 -> 2 H2O + O2')}</div>
      Nessa reação, o oxigênio do peróxido`,
    opts: ['só se oxida, passando de −2 para 0.', 'se oxida e se reduz, partindo de −1.', 'só se reduz, passando de −1 para −2.', 'não muda de NOX, que é −2 em tudo.', 'se oxida e se reduz, partindo de −2.'],
    ans: 1,
    hint: 'No peróxido o oxigênio não tem o NOX de costume. Calcule-o e compare com o NOX do oxigênio na água e no ' + qf('O2') + '.',
    steps: [
      ['No peróxido', `${qf('H2O2')}: 2 × (+1) + 2x = 0 → x = −1.`],
      ['Nos produtos', `${qf('H2O')}: −2 (diminuiu, redução). ${qf('O2')}: 0 (aumentou, oxidação).`],
      ['Resposta', 'Parte dos átomos de oxigênio se reduz e parte se oxida: <span class="hl">se oxida e se reduz, partindo de −1</span>.']
    ],
    alt: 'Esse tipo de reação, em que o mesmo elemento da mesma substância se oxida e se reduz, é chamada de auto-oxirredução (ou desproporcionamento). A água oxigenada é, ao mesmo tempo, agente oxidante e redutor.',
    warn: erros([
      ['só se oxida, de −2 para 0:', 'usou −2 para o oxigênio do peróxido e esqueceu a água formada.'],
      ['só se reduz:', 'viu a água, mas esqueceu o ' + qf('O2') + ', em que o NOX sobe para 0.'],
      ['não muda de NOX:', 'no peróxido o oxigênio tem −1, e no ' + qf('O2') + ' tem 0.'],
      ['partindo de −2:', 'acertou que há oxidação e redução, mas o NOX no peróxido é −1.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Pilha de Daniell: quem oxida e sentido dos elétrons, a partir de figura. H17, H24 e H21.',
    text: `A figura mostra uma pilha montada com placas de zinco e de cobre. Com a lâmpada acesa, observa-se que a placa de zinco vai sendo corroída e que se deposita cobre metálico sobre a placa de cobre.
      ${FIG_PILHA}
      A placa que sofre oxidação e o sentido dos elétrons no fio são:`,
    opts: ['cobre; do cobre para o zinco.', 'zinco; do cobre para o zinco.', 'cobre; do zinco para o cobre.', 'nenhuma; os elétrons passam pela ponte.', 'zinco; do zinco para o cobre.'],
    ans: 4,
    hint: 'Ser corroído é perder átomos de metal para a solução, como íons. Para virar íon positivo, o metal ganha ou perde elétrons? Para onde esses elétrons vão?',
    steps: [
      ['Zinco', `${qf('Zn -> Zn^2+ + 2 e^-')}: a placa se desgasta. Perde elétrons: oxidação.`],
      ['Cobre', `${qf('Cu^2+ + 2 e^- -> Cu')}: deposita metal. Ganha elétrons: redução.`],
      ['Sentido', 'Os elétrons saem de onde são perdidos e chegam onde são recebidos: <span class="hl">zinco; do zinco para o cobre</span>.']
    ],
    alt: 'No fio andam elétrons; na ponte salina andam íons, que mantêm as soluções eletricamente equilibradas. Por isso a pilha para de funcionar se a ponte for retirada.',
    warn: erros([
      ['cobre; do cobre para o zinco:', 'trocou as placas: o cobre recebe metal, é onde ocorre redução.'],
      ['zinco; do cobre para o zinco:', 'acertou a placa, mas os elétrons saem do zinco, não chegam nele.'],
      ['cobre; do zinco para o cobre:', 'acertou o sentido, mas quem se oxida é o zinco.'],
      ['nenhuma; pela ponte:', 'a ponte salina conduz íons, não elétrons; o zinco se oxida.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Número de elétrons transferidos por fórmula (alto-forno). H24 e H25.',
    text: `No alto-forno, o óxido de ferro(III) é transformado em ferro metálico pela reação:
      <div class="eq">${qf('Fe2O3 + 3 CO -> 2 Fe + 3 CO2')}</div>
      O número de elétrons recebidos pelo ferro, para cada fórmula de ${qf('Fe2O3')} que reage, é`,
    opts: ['1.', '2.', '3.', '6.', '12.'],
    ans: 3,
    hint: 'Quanto varia o NOX de cada átomo de ferro? E quantos átomos de ferro há em cada ' + qf('Fe2O3') + '?',
    steps: [
      ['NOX do ferro', `${qf('Fe2O3')}: 2x + 3 × (−2) = 0 → x = +3. No Fe metálico: 0.`],
      ['Por átomo', 'Cada Fe recebe 3 elétrons (+3 → 0).'],
      ['Por fórmula', '<div class="eq">2 átomos × 3 = <span class="hl">6 elétrons</span></div>']
    ],
    alt: 'Confira pelo outro lado: cada C do CO perde 2 elétrons (+2 → +4) e há 3 CO: 3 × 2 = 6. Elétrons perdidos = elétrons recebidos.',
    warn: erros([
      ['1:', 'considerou só a mudança de "ter óxido" para "não ter", sem calcular o NOX.'],
      ['2:', 'usou a variação do carbono (+2 → +4) no lugar da do ferro.'],
      ['3:', 'contou um só átomo de ferro; há 2 em cada ' + qf('Fe2O3') + '.'],
      ['12:', 'multiplicou também pelos 3 CO, contando os elétrons duas vezes.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Metal de sacrifício (proteção catódica de cascos de navio e tubulações). H24 e H30 (avaliar propostas de intervenção).',
    text: `Cascos de navios de aço e tubulações enterradas são protegidos da corrosão com blocos de magnésio presos à estrutura. Com o tempo, os blocos de magnésio se desgastam e precisam ser trocados, enquanto o ferro do aço fica preservado. O magnésio tem maior tendência a perder elétrons do que o ferro.
      O bloco de magnésio protege o ferro porque o magnésio`,
    opts: ['se oxida no lugar do ferro, agindo como agente redutor.', 'se reduz no lugar do ferro, agindo como agente oxidante.', 'impede a passagem de oxigênio, como uma tinta isolante.', 'se oxida no lugar do ferro, agindo como agente oxidante.', 'transfere seus prótons ao ferro, que se torna inerte.'],
    ans: 0,
    hint: 'Corrosão do ferro é oxidação do ferro. Se o magnésio "prefere" perder elétrons, o que acontece com ele no lugar do ferro?',
    steps: [
      ['Corrosão', 'Enferrujar é o ferro se oxidar (Fe → ' + qf('Fe^2+') + ' ou ' + qf('Fe^3+') + ').'],
      ['Sacrifício', `O magnésio perde elétrons com mais facilidade: ${qf('Mg -> Mg^2+ + 2 e^-')}. Ele se oxida primeiro e se desgasta.`],
      ['Papel', 'Quem se oxida é agente redutor: <span class="hl">se oxida no lugar do ferro, agindo como agente redutor</span>.']
    ],
    alt: 'É o mesmo princípio do aço galvanizado, coberto de zinco: o zinco se oxida antes do ferro. Daí o nome "metal de sacrifício".',
    warn: erros([
      ['se reduz:', 'o magnésio perde elétrons (vira ' + qf('Mg^2+') + '), então se oxida.'],
      ['tinta isolante:', 'o bloco fica num ponto só da estrutura; a proteção é química, não uma barreira.'],
      ['agente oxidante:', 'acertou que ele se oxida, mas quem se oxida é o agente redutor.'],
      ['transfere prótons:', 'na oxirredução o que se transfere são elétrons, não prótons.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Oxidante e redutor com o mesmo elemento em duas substâncias (processo Claus, remoção de H2S do gás natural). H24 e H25.',
    text: `Nas refinarias, o gás sulfídrico, ${qf('H2S')}, tóxico e de cheiro de ovo podre, é removido do gás natural e transformado em enxofre sólido pela reação:
      <div class="eq">${qf('2 H2S + SO2 -> 3 S + 2 H2O')}</div>
      Nessa reação, os agentes oxidante e redutor são, respectivamente,`,
    opts: [qf('H2S') + ' e ' + qf('SO2') + '.', qf('SO2') + ' e ' + qf('H2S') + '.', qf('SO2') + ' e ' + qf('H2O') + '.', qf('S') + ' e ' + qf('H2S') + '.', qf('H2S') + ' e ' + qf('S') + '.'],
    ans: 1,
    hint: 'O enxofre aparece nos dois reagentes com NOX diferentes. Calcule cada um e veja qual sobe e qual desce até o 0 do enxofre sólido.',
    steps: [
      ['No H₂S', 'S: −2 → 0. NOX aumenta: oxidação. O ' + qf('H2S') + ' é o agente redutor.'],
      ['No SO₂', 'S: +4 → 0. NOX diminui: redução. O ' + qf('SO2') + ' é o agente oxidante.'],
      ['Resposta', 'Oxidante e redutor: <span class="hl">' + qf('SO2') + ' e ' + qf('H2S') + '</span>.']
    ],
    alt: 'Os elétrons fecham: 2 H₂S perdem 2 × 2 = 4 elétrons, e 1 SO₂ recebe 4. É por isso que a proporção da equação é 2 : 1.',
    warn: erros([
      [qf('H2S') + ' e ' + qf('SO2') + ':', 'identificou as duas espécies, mas inverteu a ordem pedida.'],
      [qf('SO2') + ' e ' + qf('H2O') + ':', 'a água é produto, e o H e o O dela não mudam de NOX.'],
      [qf('S') + ' e ' + qf('H2S') + ':', 'o enxofre sólido é produto; os agentes são sempre reagentes.'],
      [qf('H2S') + ' e ' + qf('S') + ':', 'trocou o papel do H₂S e usou um produto como agente.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Redução do carbono a partir de reta de NOX médio (fotossíntese × combustão). H17, H24 e H21.',
    text: `A figura mostra o número de oxidação médio do carbono em algumas substâncias presentes em processos naturais e industriais.
      ${FIG_RETAC}
      Entre as transformações abaixo, aquela em que o carbono sofre redução é a`,
    opts: ['queima do metano (CH₄ → CO₂).', 'oxidação do metanol (CH₃OH → HCHO).', 'oxidação do metanal (HCHO → HCOOH).', 'fotossíntese (CO₂ → glicose).', 'transformação do metano em metanol.'],
    ans: 3,
    hint: 'Redução é o NOX diminuir. Em qual transformação o carbono anda para a esquerda na reta?',
    steps: [
      ['Leitura', 'CH₄ → CO₂: −4 → +4 · CH₃OH → HCHO: −2 → 0 · HCHO → HCOOH: 0 → +2 · CH₄ → CH₃OH: −4 → −2 · CO₂ → glicose: +4 → 0.'],
      ['Resposta', 'Só na fotossíntese o NOX diminui: <span class="hl">fotossíntese (CO₂ → glicose)</span>.']
    ],
    alt: 'A fotossíntese guarda energia ao reduzir o carbono; a respiração e a combustão liberam energia ao oxidá-lo de volta a CO₂. É um "vai e vem" de elétrons no ciclo do carbono.',
    warn: erros([
      ['queima do metano:', 'o NOX vai de −4 a +4: é oxidação, a maior da lista.'],
      ['metanol → metanal:', 'de −2 para 0: o NOX aumenta, oxidação.'],
      ['metanal → ácido fórmico:', 'de 0 para +2: oxidação.'],
      ['metano → metanol:', 'de −4 para −2: aumenta, oxidação; o valor ainda é negativo, mas subiu.']
    ])
  }
];
