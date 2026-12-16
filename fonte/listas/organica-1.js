/* ---------- Química Orgânica · Lista 1 (estilo ENEM: funções, fórmulas, propriedades, isomeria e reações) ---------- */
const TOOLS_ORG1 = [
  ['Fórmula em bastão', 'Cada vértice ou ponta de traço é um carbono. Complete com H até o carbono ter 4 ligações.'],
  ['Funções oxigenadas', 'álcool: OH em C saturado · fenol: OH no anel aromático · aldeído: C=O na ponta · cetona: C=O no meio · ácido carboxílico: COOH · éster: COO entre carbonos · éter: O entre carbonos'],
  ['Funções nitrogenadas', 'amina: N ligado a carbonos (sem C=O vizinho) · amida: N ligado a um C=O'],
  ['Isomeria', 'plana: cadeia, posição, função · geométrica: cis/trans na dupla · óptica: carbono quiral (4 ligantes diferentes), 2<sup>n</sup> isômeros ópticos'],
  ['Interações', 'ligação de hidrogênio (H ligado a O, N ou F) > dipolo-dipolo > dispersão de London (cresce com a cadeia)'],
  ['Massas molares', 'H = 1 · C = 12 · O = 16 (g/mol)']
];

/* Anel aromático: vértices do hexágono e desenho com 3 duplas internas */
const _hex = (cx, cy, r, a0) => [0, 1, 2, 3, 4, 5].map(k => { const t = (a0 + 60 * k) * Math.PI / 180; return [+(cx + r * Math.cos(t)).toFixed(1), +(cy + r * Math.sin(t)).toFixed(1)]; });
const _anel = (P, cx, cy) => `<polygon points="${P.map(p => p.join(',')).join(' ')}" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/>` +
  [0, 2, 4].map(k => { const a = P[k], b = P[(k + 1) % 6], s = .74; const q = p => [(cx + (p[0] - cx) * s).toFixed(1), (cy + (p[1] - cy) * s).toFixed(1)];
    const [x1, y1] = q([a[0] + (b[0] - a[0]) * .15, a[1] + (b[1] - a[1]) * .15]), [x2, y2] = q([a[0] + (b[0] - a[0]) * .85, a[1] + (b[1] - a[1]) * .85]);
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--ink)" stroke-width="2.2"/>`; }).join('');
const _ln = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/>`;
const _tx = (x, y, t, a) => `<text x="${x}" y="${y}" text-anchor="${a || 'middle'}" class="pt pt-lab" style="fill:var(--ink)">${t}</text>`;

/* Q1: vanilina em bastão */
const _PV = _hex(120, 100, 34, -90);
const FIG_VANILINA = fig('0 0 260 190', 'Fórmula estrutural em bastão da vanilina: um anel aromático com três substituintes. No vértice de cima, um traço leva a um carbono ligado por dupla a um oxigênio, na ponta. No vértice de baixo à direita, um traço leva a um oxigênio, que se liga a um traço terminando numa ponta livre. No vértice de baixo, um grupo OH.',
  _anel(_PV, 120, 100) + _ln(120, 66, 120, 42) + _ln(120, 42, 141, 30) + _ln(122, 46, 143, 34) + _tx(150, 33, 'O') +
  _ln(149.4, 117, 168, 128) + _tx(177, 135, 'O') + _ln(186, 128, 206, 116) + _ln(120, 134, 120, 154) + _tx(120, 171, 'OH'), 260);

/* Q2: paracetamol em bastão */
const _PP = _hex(95, 80, 32, 0);
const FIG_PARACETAMOL = fig('0 0 260 150', 'Fórmula estrutural em bastão do paracetamol: um anel aromático. À esquerda do anel, um grupo HO. À direita, o anel se liga a um N, que tem um H embaixo; o N se liga a um carbono que tem dupla com um oxigênio, para cima, e um traço que termina numa ponta livre.',
  _anel(_PP, 95, 80) + _ln(63, 80, 46, 80) + _tx(42, 85, 'HO', 'end') + _ln(127, 80, 145, 80) + _tx(152, 85, 'N') + _ln(152, 90, 152, 100) + _tx(152, 116, 'H') +
  _ln(159, 76, 180, 64) + _ln(180, 64, 180, 40) + _ln(185, 62, 185, 40) + _tx(183, 33, 'O') + _ln(180, 64, 201, 76), 260);

/* Q4: trechos de cadeia com dupla ligação, estrutura 1 e estrutura 2 */
const _cadeia = (dx, h2baixo, lab) => {
  const X = v => v + dx;
  return _ln(X(50), 60, X(90), 60) + _ln(X(54), 66, X(86), 66) +
    _ln(X(50), 60, X(40), 40) + `<text x="${X(36)}" y="34" text-anchor="middle" class="pt pt-strong">H</text>` +
    _ln(X(50), 60, X(30), 85) + _ln(X(30), 85, X(10), 70) + `<text x="${X(6)}" y="66" text-anchor="end" class="pt">…</text>` +
    (h2baixo
      ? _ln(X(90), 60, X(100), 82) + `<text x="${X(104)}" y="98" text-anchor="middle" class="pt pt-strong">H</text>` + _ln(X(90), 60, X(110), 35) + _ln(X(110), 35, X(130), 50) + `<text x="${X(134)}" y="54" class="pt">…</text>`
      : _ln(X(90), 60, X(100), 40) + `<text x="${X(104)}" y="34" text-anchor="middle" class="pt pt-strong">H</text>` + _ln(X(90), 60, X(110), 85) + _ln(X(110), 85, X(130), 70) + `<text x="${X(134)}" y="74" class="pt">…</text>`) +
    `<text x="${X(70)}" y="122" text-anchor="middle" class="pt pt-strong">${lab}</text>`;
};
const FIG_CISTRANS = fig('0 0 320 130', 'Dois trechos de cadeia carbônica, cada um com uma dupla ligação entre dois carbonos. Na estrutura 1, os dois átomos de hidrogênio da dupla estão do mesmo lado, para cima, e as duas continuações da cadeia ficam para baixo. Na estrutura 2, um hidrogênio está para cima e o outro para baixo, e as continuações da cadeia ficam em lados opostos.',
  _cadeia(0, false, 'estrutura 1') + `<line x1="160" y1="20" x2="160" y2="110" stroke="var(--line)" stroke-width="1.5"/>` + _cadeia(170, true, 'estrutura 2'), 320);

/* Q6: transesterificação (biodiesel) */
const FIG_BIODIESEL = fig('0 0 300 190', 'Esquema da produção de biodiesel. Em cima: um triglicerídeo, com três linhas CH2, CH e CH2 ligadas entre si, cada uma presa a um grupo O–CO–R, mais 3 CH3OH. Uma seta para baixo, com a indicação catalisador, leva aos produtos: 3 R–COO–CH3, o biodiesel, mais uma substância X.',
  `<text x="44" y="30" text-anchor="end" class="pt pt-lab" style="fill:var(--ink)">H₂C</text><text x="46" y="30" class="pt pt-lab" style="fill:var(--ink)">–O–CO–R</text>` +
  `<line x1="34" y1="36" x2="34" y2="48" stroke="var(--ink)" stroke-width="1.8"/>` +
  `<text x="44" y="64" text-anchor="end" class="pt pt-lab" style="fill:var(--ink)">HC</text><text x="46" y="64" class="pt pt-lab" style="fill:var(--ink)">–O–CO–R</text>` +
  `<line x1="34" y1="70" x2="34" y2="82" stroke="var(--ink)" stroke-width="1.8"/>` +
  `<text x="44" y="98" text-anchor="end" class="pt pt-lab" style="fill:var(--ink)">H₂C</text><text x="46" y="98" class="pt pt-lab" style="fill:var(--ink)">–O–CO–R</text>` +
  `<text x="200" y="64" text-anchor="middle" class="pt pt-lab" style="fill:var(--ink)">+ 3 CH₃OH</text>` +
  `<path d="M150 112 V136" stroke="var(--ink)" stroke-width="2"/><path d="M144 130 L150 139 L156 130" fill="none" stroke="var(--ink)" stroke-width="2"/>` +
  `<text x="160" y="128" class="pt">catalisador</text>` +
  `<text x="150" y="162" text-anchor="middle" class="pt pt-lab" style="fill:var(--ink)">3 R–COO–CH₃  +  X</text>` +
  `<text x="122" y="180" text-anchor="middle" class="pt">(biodiesel)</text>`, 300);

/* Q7: treonina */
const FIG_TREONINA = fig('0 0 260 100', 'Fórmula estrutural da treonina: uma cadeia H3C, CH, CH, COOH, ligados em sequência. O primeiro CH tem um grupo OH para cima; o segundo CH tem um grupo NH2 para cima.',
  _tx(48, 80, 'H₃C', 'end') + _ln(52, 75, 70, 75) + _tx(84, 80, 'CH') + _ln(98, 75, 116, 75) + _tx(130, 80, 'CH') + _ln(144, 75, 160, 75) + _tx(162, 80, 'COOH', 'start') +
  _ln(80, 63, 80, 44) + _tx(82, 36, 'OH') + _ln(126, 63, 126, 44) + _tx(128, 36, 'NH₂'), 260);

const Q_ORG1 = [
  {
    nivel: 'básico',
    mod: 'Inédita. Inspirada nas questões do ENEM que pedem a fórmula molecular a partir de uma estrutura em bastão (aromatizantes e fármacos).',
    text: `A vanilina é a principal substância responsável pelo aroma da baunilha e é muito usada como aromatizante em doces e sorvetes. Sua fórmula estrutural em bastão está representada abaixo.
      ${FIG_VANILINA}
      Qual é a fórmula molecular da vanilina?`,
    opts: [qf('C7H5O3'), qf('C8H8O3'), qf('C8H5O3'), qf('C8H7O3'), qf('C8H11O3')],
    ans: 1,
    hint: 'Na fórmula em bastão, os H ligados a carbono não aparecem. Quantas ligações cada vértice do anel já faz, e quantas faltam para chegar a 4?',
    steps: [
      ['Carbonos', 'Anel: 6 vértices = 6 C.<div class="eq">grupo de cima (C=O): 1 C</div><div class="eq">ponta ligada ao O: 1 C</div><div class="eq">total: 8 C</div>'],
      ['Hidrogênios', 'Três carbonos do anel estão sem substituinte: 1 H cada.<div class="eq">anel: 3 H</div><div class="eq">C do grupo C=O: 1 H</div><div class="eq">ponta (CH<sub>3</sub>): 3 H</div><div class="eq">OH: 1 H · total: 8 H</div>'],
      ['Oxigênios e resposta', 'Um O no C=O, um entre o anel e o CH<sub>3</sub>, um no OH: 3 O.<div class="eq"><span class="hl">' + qf('C8H8O3') + '</span></div>']
    ],
    alt: 'Conferência rápida: um carbono "de ponta" de traço é sempre CH<sub>3</sub>; o carbono do C=O na ponta da cadeia (grupo aldeído) é sempre CHO, com 1 H escondido.',
    warn: erros([
      [qf('C7H5O3') + ':', 'não contou a ponta do traço ligado ao O como carbono, e por isso perdeu o C e os 3 H do CH<sub>3</sub>.'],
      [qf('C8H5O3') + ':', 'esqueceu os 3 H dos carbonos do anel que não aparecem no desenho.'],
      [qf('C8H7O3') + ':', 'esqueceu o H escondido no carbono do C=O da ponta (o grupo é CHO).'],
      [qf('C8H11O3') + ':', 'colocou 6 H no anel, como no benzeno, sem descontar os 3 carbonos que já estão ligados a outros grupos.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Inspirada em itens do ENEM sobre identificação de funções orgânicas em medicamentos.',
    text: `O paracetamol é um dos analgésicos e antitérmicos mais vendidos no Brasil. Sua fórmula estrutural está representada abaixo.
      ${FIG_PARACETAMOL}
      As funções orgânicas presentes na molécula de paracetamol são`,
    opts: ['álcool e amina.', 'álcool e amida.', 'fenol e amina.', 'fenol e cetona.', 'fenol e amida.'],
    ans: 4,
    hint: 'Olhe para os vizinhos: o OH está ligado a que tipo de carbono? E o N está ao lado de que grupo?',
    steps: [
      ['O grupo OH', 'O OH está preso diretamente a um carbono do anel aromático. Isso define <b>fenol</b>, não álcool (álcool tem OH em carbono saturado).'],
      ['O grupo com N', 'O N está ligado a um carbono que tem C=O. O conjunto N–C=O define <b>amida</b> (N sozinho entre carbonos seria amina).'],
      ['Resposta', '<span class="hl">fenol e amida</span>']
    ],
    alt: 'Regra de bolso: antes de dar nome a um grupo, olhe o átomo vizinho. OH + anel = fenol; N + C=O = amida; C=O entre dois carbonos, sem O nem N do lado = cetona.',
    warn: erros([
      ['álcool e amina:', 'confundiu os dois grupos: o OH está no anel (fenol) e o N está ao lado de um C=O (amida).'],
      ['álcool e amida:', 'acertou a amida, mas chamou de álcool um OH que está no anel aromático.'],
      ['fenol e amina:', 'acertou o fenol, mas olhou só para o N, sem perceber o C=O vizinho que transforma o grupo em amida.'],
      ['fenol e cetona:', 'viu o C=O e chamou de cetona, mas ele está ligado a um N: o conjunto é uma amida.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Inspirada no ENEM sobre interações intermoleculares e temperatura de ebulição (combustíveis e solventes). Pontos de ebulição reais, a 1 atm, arredondados.',
    text: `O gás de cozinha contém propano, e o éter dimetílico já foi testado como combustível alternativo. O etanol, por sua vez, é líquido à temperatura ambiente. A tabela compara as três substâncias.
      ${tabela(['Substância', 'Fórmula', 'Massa molar', 'Ebulição (1 atm)'], [
        ['propano', qf('CH3CH2CH3'), '44 g/mol', '−42 °C'],
        ['éter dimetílico', qf('CH3OCH3'), '46 g/mol', '−24 °C'],
        ['etanol', qf('CH3CH2OH'), '46 g/mol', '78 °C']])}
      A temperatura de ebulição muito maior do etanol se deve principalmente ao fato de suas moléculas`,
    opts: ['formarem ligações de hidrogênio entre si.', 'terem massa molar maior que a das demais substâncias.', 'terem ligações covalentes mais fortes.', 'terem cadeia carbônica mais longa.', 'serem apolares e se atraírem mais.'],
    ans: 0,
    hint: 'Etanol e éter dimetílico têm a mesma massa molar e os mesmos átomos. O que muda é onde está o O: a que átomo está ligado o H do etanol?',
    steps: [
      ['O que a tabela descarta', 'Etanol e éter têm a mesma massa molar (46 g/mol) e o mesmo número de carbonos. Então nem massa nem tamanho de cadeia explicam a diferença de 102 °C entre eles.'],
      ['A diferença de estrutura', 'No etanol há um H ligado diretamente ao O (grupo OH), e H ligado a O faz <b>ligação de hidrogênio</b>. No éter, os H estão todos em carbono.'],
      ['Resposta', 'Para ferver, é preciso separar as moléculas umas das outras; as ligações de hidrogênio do etanol seguram mais. <span class="hl">Ligações de hidrogênio entre as moléculas.</span>']
    ],
    alt: 'Na ebulição nenhuma molécula se quebra: o etanol continua sendo etanol no vapor. Só as atrações entre moléculas são vencidas. Por isso a explicação está sempre nas interações intermoleculares.',
    warn: erros([
      ['Massa molar maior:', 'a tabela mostra que o éter tem a mesma massa molar do etanol e ferve a −24 °C.'],
      ['Ligações covalentes mais fortes:', 'na ebulição as ligações dentro da molécula não se rompem; quem é vencida é a atração entre moléculas.'],
      ['Cadeia mais longa:', 'o etanol tem 2 carbonos, como o éter, e o propano tem 3. A cadeia não é maior.'],
      ['Apolares:', 'o etanol é polar por causa do OH; moléculas apolares, como o propano, se atraem menos.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Inspirada no ENEM sobre gordura trans (hidrogenação parcial de óleos) e isomeria geométrica.',
    text: `Na hidrogenação parcial de óleos vegetais, usada para produzir algumas margarinas e recheios, parte das duplas ligações das cadeias dos ácidos graxos muda de arranjo espacial, formando a chamada gordura trans, cujo consumo está associado ao aumento do colesterol ruim (LDL). A figura mostra o trecho em torno da dupla ligação em duas cadeias com a mesma fórmula molecular.
      ${FIG_CISTRANS}
      Sobre as estruturas 1 e 2, é correto afirmar que são`,
    opts: ['isômeros geométricos, e a estrutura 1 é a forma trans.', 'isômeros ópticos, e a estrutura 1 é a forma trans.', 'isômeros de posição da dupla, e a estrutura 1 é a forma trans.', 'isômeros geométricos, e a estrutura 2 é a forma trans.', 'isômeros de função, e a estrutura 2 é a forma trans.'],
    ans: 3,
    hint: 'Nas duas, a dupla está no mesmo lugar e os grupos são os mesmos. Muda só o lado em que cada H ficou. "Trans" quer dizer "do outro lado".',
    steps: [
      ['Tipo de isomeria', 'Mesma fórmula, mesma sequência de átomos e dupla no mesmo lugar; só muda a posição no espaço dos grupos presos à dupla, que não gira. Isso é <b>isomeria geométrica</b> (cis/trans).'],
      ['Qual é a trans', 'Na estrutura 1, os dois H ficam do mesmo lado da dupla: forma <b>cis</b>.<div class="eq">estrutura 2: um H de cada lado</div>Na estrutura 2, cada H fica de um lado: forma <b>trans</b>.'],
      ['Resposta', '<span class="hl">Isômeros geométricos; a estrutura 2 é a trans.</span>']
    ],
    alt: 'Olhe para as cadeias em vez dos H: na forma cis a cadeia "dobra" (as duas continuações saem do mesmo lado); na trans ela segue quase reta. Cadeias retas se empacotam melhor, e por isso a gordura trans é mais sólida à temperatura ambiente.',
    warn: erros([
      ['Geométricos, com a 1 como trans:', 'acertou o tipo, mas trocou os nomes: na estrutura 1 os H estão do mesmo lado, e isso é cis.'],
      ['Ópticos:', 'isomeria óptica depende de carbono quiral, e o que diferencia as estruturas é o arranjo em torno da dupla.'],
      ['De posição:', 'a dupla ligação está no mesmo lugar nas duas; isômeros de posição teriam a dupla (ou o grupo) em outro carbono.'],
      ['De função:', 'as duas estruturas têm os mesmos grupos; isômeros de função pertencem a funções orgânicas diferentes.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Formato ENEM. Inspirada em itens do ENEM sobre a ação de limpeza do sabão (estrutura anfifílica e micelas).',
    text: `Em projetos de reciclagem, o óleo de cozinha usado é aquecido com soda cáustica (hidróxido de sódio) e se transforma em sabão. Um dos principais componentes desse sabão é o estearato de sódio, ${qf('CH3(CH2)16COO^-')} ${qf('Na^+')}, formado por uma longa cadeia de carbonos e hidrogênios e uma extremidade com carga elétrica. Ao lavar uma panela engordurada, a água sozinha não remove a gordura, mas a água com sabão remove.
      A ação de limpeza do sabão se explica porque suas moléculas`,
    opts: ['reagem com a gordura e a transformam em gás carbônico e água.', 'têm uma extremidade iônica que se liga à gordura e uma longa cadeia apolar que se liga à água.', 'têm uma cadeia apolar que se liga à gordura e uma extremidade iônica que se liga à água.', 'são totalmente apolares e dissolvem a gordura, que depois sai com a água.', 'são totalmente iônicas e se dissolvem na água junto com a gordura.'],
    ans: 2,
    hint: 'A gordura é apolar, e a água é polar. Que parte da molécula do sabão se parece com a gordura, e que parte se parece com o que se dissolve bem em água?',
    steps: [
      ['As duas partes do sabão', 'A cadeia ' + qf('CH3(CH2)16') + ' é apolar, como a gordura. A extremidade ' + qf('COO^-') + ' ' + qf('Na^+') + ' é iônica e interage bem com a água, que é polar.'],
      ['Semelhante dissolve semelhante', 'As cadeias apolares de várias moléculas de sabão se misturam à gordura e a envolvem; as extremidades iônicas ficam viradas para fora, em contato com a água. Esse aglomerado é a <b>micela</b>.'],
      ['Resposta', 'No enxágue, a água arrasta as micelas com a gordura dentro. <span class="hl">Cadeia apolar na gordura, extremidade iônica na água.</span>']
    ],
    alt: 'Cuidado com a soda cáustica: ela é muito corrosiva para a pele e os olhos. Na fabricação de sabão, usar luvas e óculos e nunca fazer sem a orientação de um adulto responsável.',
    warn: erros([
      ['Reagem e transformam em gás carbônico e água:', 'isso seria uma combustão. O sabão não destrói a gordura: só a envolve e a leva com a água.'],
      ['Extremidade iônica na gordura e cadeia na água:', 'acertou que há duas partes, mas trocou os papéis. A parte apolar é a que combina com a gordura.'],
      ['Totalmente apolares:', 'se fossem, dissolveriam a gordura mas não sairiam com a água. É a extremidade iônica que garante o enxágue.'],
      ['Totalmente iônicas:', 'uma substância só iônica se dissolveria na água, mas não teria afinidade com a gordura, que é apolar.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Inspirada no ENEM sobre biodiesel (transesterificação de óleos com metanol).',
    text: `O biodiesel brasileiro é produzido principalmente a partir do óleo de soja. Na reação, chamada de transesterificação, o óleo (um triglicerídeo) reage com metanol na presença de um catalisador, como mostra o esquema, em que R representa as longas cadeias dos ácidos graxos.
      ${FIG_BIODIESEL}
      O coproduto X, que sai junto com o biodiesel e é aproveitado na indústria de cosméticos, é o`,
    opts: ['metanol, um monoálcool.', 'etanol, um monoálcool.', 'ácido graxo, um ácido carboxílico.', 'sabão, um sal orgânico.', 'glicerol, um triálcool.'],
    ans: 4,
    hint: 'Os três grupos R–CO saem do triglicerídeo e vão para o biodiesel. O que sobra do "esqueleto" da esquerda, com os três O?',
    steps: [
      ['O que muda de lugar', 'Cada grupo R–CO– deixa o triglicerídeo e se une ao CH<sub>3</sub>O– do metanol, formando o éster metílico R–COO–CH<sub>3</sub> (o biodiesel).'],
      ['O que sobra', 'Fica o esqueleto de 3 carbonos, cada um com um O, que recebe o H do metanol:<div class="eq">' + qf('CH2OH') + ' – ' + qf('CHOH') + ' – ' + qf('CH2OH') + '</div>'],
      ['Resposta', 'Três grupos OH em três carbonos: o propano-1,2,3-triol. <span class="hl">Glicerol (glicerina), um triálcool.</span>']
    ],
    alt: 'É a mesma "troca de pares" da saponificação: lá, a base leva os grupos R–CO e forma sabão; aqui, o metanol leva os grupos R–CO e forma éster. Nos dois casos o glicerol sobra.',
    warn: erros([
      ['Metanol:', 'o metanol é um reagente (entra à esquerda), não o produto que sobra.'],
      ['Etanol:', 'associou "biocombustível" a etanol, mas o álcool que reage aqui é o metanol, e o que sobra tem 3 OH.'],
      ['Ácido graxo:', 'pensou numa hidrólise com água; aqui os grupos R–CO viram éster metílico, não ácido livre.'],
      ['Sabão:', 'confundiu com a saponificação, que usa uma base forte; aqui o reagente é o metanol.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Inspirada no ENEM e vestibulares sobre isomeria óptica em aminoácidos e fármacos (carbono quiral e 2^n).',
    text: `A treonina é um aminoácido essencial, presente em suplementos alimentares; só uma de suas formas espaciais é usada pelo organismo na produção de proteínas. Sua fórmula estrutural está abaixo.
      ${FIG_TREONINA}
      Quantos carbonos quirais tem a treonina, e quantos isômeros ópticos são possíveis para essa fórmula?`,
    opts: ['2 carbonos quirais e 4 isômeros ópticos', '1 carbono quiral e 2 isômeros ópticos', '2 carbonos quirais e 2 isômeros ópticos', '3 carbonos quirais e 8 isômeros ópticos', '4 carbonos quirais e 16 isômeros ópticos'],
    ans: 0,
    hint: 'Teste carbono por carbono: ele faz 4 ligações simples com 4 grupos diferentes? Um carbono com dupla ligação ou com dois H iguais pode ser quiral?',
    steps: [
      ['Carbono a carbono', '<ul><li>' + qf('H3C') + ': 3 H iguais, não é quiral.</li><li>CH do OH: H, OH, ' + qf('CH3') + ' e o resto da cadeia, quiral.</li><li>CH do ' + qf('NH2') + ': H, ' + qf('NH2') + ', COOH e o resto da cadeia, quiral.</li><li>COOH: tem dupla C=O, não é quiral.</li></ul>'],
      ['Número de isômeros', `Com n carbonos quirais diferentes, o número máximo de isômeros ópticos é 2<sup>n</sup>.<div class="eq">2<sup>2</sup> = 4</div>`],
      ['Resposta', '<span class="hl">2 carbonos quirais e 4 isômeros ópticos.</span>']
    ],
    alt: 'Os 4 isômeros formam 2 pares de imagens especulares (enantiômeros). Entre um par e outro, os isômeros não são imagens especulares entre si: são chamados diastereoisômeros e podem ter propriedades físicas diferentes.',
    warn: erros([
      ['1 carbono quiral e 2 isômeros:', 'não testou o carbono ligado ao OH, que também tem 4 grupos diferentes.'],
      ['2 carbonos quirais e 2 isômeros:', 'achou os 2 carbonos quirais, mas pensou que só existe um par de imagens especulares; com 2 quirais são 2<sup>2</sup>.'],
      ['3 carbonos quirais e 8 isômeros:', 'contou também o carbono do COOH, que tem uma dupla ligação e não pode ser quiral.'],
      ['4 carbonos quirais e 16 isômeros:', 'considerou quiral todo carbono da cadeia, sem verificar os 4 ligantes diferentes.']
    ])
  },
  {
    nivel: 'avançado',
    mod: 'Inédita. Formato ENEM. Inspirada em itens do ENEM de estequiometria industrial com rendimento.',
    text: `O acetato de etila é um éster usado como solvente em removedores de esmalte e como aroma artificial de frutas. Uma indústria o produz pela reação entre ácido acético e etanol, representada pela equação:
      <div class="eq">${qf('CH3COOH + C2H5OH')}</div><div class="eq">${qf('-> CH3COOC2H5 + H2O')}</div>
      Em um lote, 120 kg de ácido acético (60 g/mol) reagiram com etanol em excesso, e o processo teve rendimento de 75%. A massa molar do acetato de etila é 88 g/mol.
      A massa de acetato de etila produzida nesse lote foi mais próxima de`,
    opts: ['44 kg', '90 kg', '132 kg', '176 kg', '235 kg'],
    ans: 2,
    hint: 'Pela equação, quantos mols de éster cada mol de ácido acético forma? Calcule a massa que sairia com 100% e só depois aplique o rendimento.',
    steps: [
      ['Proporção da equação', 'A equação balanceada tem coeficientes 1 : 1: cada mol de ácido acético forma 1 mol de acetato de etila.'],
      ['Massa com 100%', `<div class="eq">n = ${f('120 000 g', '60 g/mol')} = 2 000 mol</div><div class="eq">2 000 · 88 g = 176 000 g</div><div class="eq">= 176 kg</div>`],
      ['Rendimento', '<div class="eq">176 · 0,75 = 132 kg</div><span class="hl">132 kg de acetato de etila.</span>']
    ],
    alt: 'Por proporção de massas: 60 g de ácido dão 88 g de éster; então 120 kg (2 000 vezes 60 g) dariam 176 kg. Com 75% de rendimento, três quartos disso: 132 kg.',
    warn: erros([
      ['44 kg:', 'aplicou 25%, a parte que não virou produto, em vez de 75%.'],
      ['90 kg:', 'aplicou o rendimento direto na massa de ácido (120 · 0,75), sem passar pela proporção em mol e pela massa molar do éster.'],
      ['176 kg:', 'esqueceu o rendimento: é a massa que se obteria com 100%.'],
      ['235 kg:', 'dividiu pelo rendimento em vez de multiplicar (176 ÷ 0,75), obtendo mais produto do que o máximo possível.']
    ])
  },
  {
    nivel: 'avançado',
    mod: 'Inédita. Inspirada no ENEM sobre interações intermoleculares e tamanho da cadeia (leitura de gráfico com duas séries). Pontos de ebulição reais a 1 atm, arredondados.',
    text: `Na escolha de solventes, a indústria compara pontos de ebulição. O gráfico mostra a temperatura de ebulição, a 1 atm, de alcanos de cadeia normal (curva tracejada, “alcanos”) e de álcoois com o grupo OH na ponta da cadeia (curva contínua, “álcoois”), de 1 a 6 carbonos.
      ${plot({ aria: 'Gráfico da temperatura de ebulição em graus Celsius em função do número de carbonos, de 1 a 6. Curva tracejada, alcanos: de cerca de menos 162 graus, com 1 carbono, até cerca de 69 graus, com 6 carbonos. Curva contínua, álcoois: de cerca de 65 graus, com 1 carbono, até cerca de 157 graus, com 6 carbonos. As duas curvas sobem, e a distância entre elas vai se reduzindo.',
        xmin: 1, xmax: 6, ymin: -180, ymax: 180, xt: [1, 2, 3, 4, 5, 6], yt: [-160, -80, 0, 80, 160], xl: 'nº de C', yl: 'PE (°C)', l: 50,
        L: [{ p: [[1, -162], [2, -89], [3, -42], [4, -1], [5, 36], [6, 69]], c: 'var(--plot2)', dash: '6 4', lab: 'alcanos', lp: [3.4, -95] },
            { p: [[1, 65], [2, 78], [3, 97], [4, 117], [5, 138], [6, 157]], c: 'var(--sign)', lab: 'álcoois', lp: [1.2, 120] }],
        pts: [[1, -162], [2, -89], [3, -42], [4, -1], [5, 36], [6, 69], [1, 65], [2, 78], [3, 97], [4, 117], [5, 138], [6, 157]] })}
      Comparando um álcool e um alcano com o mesmo número de carbonos, a diferença entre suas temperaturas de ebulição`,
    opts: ['aumenta com a cadeia, pois cada carbono a mais faz uma ligação de hidrogênio.', 'diminui com a cadeia, pois as forças de dispersão crescem e o OH pesa menos.', 'diminui com a cadeia, pois os álcoois maiores deixam de fazer ligações de hidrogênio.', 'fica constante, pois o grupo OH é o mesmo em todos os álcoois da série.', 'diminui com a cadeia, pois os alcanos maiores passam a fazer ligações de hidrogênio.'],
    ans: 1,
    hint: 'Leia as duas curvas em 1 carbono e em 6 carbonos e compare as distâncias. Depois pense: o que cresce com a cadeia nas duas séries, e o que é igual em todos os álcoois?',
    steps: [
      ['Leitura do gráfico', '<div class="eq">1 C: 65 − (−162) ≈ 227 °C</div><div class="eq">6 C: 157 − 69 ≈ 88 °C</div>A diferença <b>diminui</b> com o aumento da cadeia.'],
      ['O que é igual e o que cresce', 'Todo álcool da série tem um único grupo OH, que faz ligação de hidrogênio. Já as forças de dispersão de London crescem com o tamanho da cadeia, nas duas séries.'],
      ['Conclusão', 'Em moléculas pequenas, a ligação de hidrogênio é quase toda a atração; em moléculas grandes, a cadeia apolar domina e o OH faz menos diferença. <span class="hl">A diferença diminui, porque a dispersão cresce e o OH pesa cada vez menos.</span>']
    ],
    alt: 'Pense em "quanto do total é OH": no metanol, o OH é quase metade da molécula; no hexan-1-ol, é uma ponta pequena de uma cadeia de 6 carbonos. Por isso o hexan-1-ol já se parece mais com um alcano do que o metanol (e se mistura muito menos com água).',
    warn: erros([
      ['Aumenta:', 'leu o gráfico ao contrário e ainda supôs que cada carbono faz ligação de hidrogênio; só o H do OH faz.'],
      ['Diminui, porque os álcoois maiores deixam de fazer ligação de hidrogênio:', 'acertou a leitura, mas todos os álcoois continuam com o OH e continuam fazendo ligação de hidrogênio.'],
      ['Fica constante:', 'pensou só no OH, que é igual em todos, e não leu o gráfico: as distâncias mudam bastante.'],
      ['Diminui, porque os alcanos passam a fazer ligação de hidrogênio:', 'alcanos só têm H ligado a carbono e não fazem ligação de hidrogênio, de nenhum tamanho.']
    ])
  },
  {
    nivel: 'avançado',
    mod: 'Inédita. Formato ENEM. Inspirada em itens do ENEM sobre isomeria plana e identificação de compostos (análise de amostra).',
    text: `Um laboratório de controle de qualidade recebeu uma amostra de solvente cujo rótulo indicava apenas a fórmula molecular ${qf('C4H10O')}. Antes de escolher os padrões para a análise, a técnica precisou listar todas as substâncias que poderiam estar no frasco: álcoois e éteres de cadeia aberta e saturada, contando apenas isômeros planos, sem considerar isômeros espaciais.
      Quantas substâncias diferentes a técnica precisou considerar?`,
    opts: ['4', '5', '6', '7', '8'],
    ans: 3,
    hint: 'Separe em dois grupos: com o O ligado a um H (álcoois) e com o O entre dois carbonos (éteres). Em cada grupo, varie a cadeia (reta ou ramificada) e a posição do O.',
    steps: [
      ['Álcoois (4)', `<div class="eq">butan-1-ol</div><div class="eq">butan-2-ol</div><div class="eq">2-metilpropan-1-ol</div><div class="eq">2-metilpropan-2-ol</div>`],
      ['Éteres (3)', `<div class="eq">metoxipropano</div><div class="eq">2-metoxipropano</div><div class="eq">etoxietano</div>`],
      ['Total', '<div class="eq">4 + 3 = 7</div><span class="hl">7 substâncias.</span>']
    ],
    alt: 'Para não esquecer nenhuma, monte primeiro as cadeias de 4 carbonos (reta e ramificada) e "pendure" o OH em cada carbono diferente; depois coloque o O em cada ligação C–C diferente. Posições equivalentes por simetria dão a mesma substância.',
    warn: erros([
      ['4:', 'contou só os álcoois e esqueceu que os éteres têm a mesma fórmula (isomeria de função).'],
      ['5:', 'contou os 4 álcoois e só o etoxietano, sem perceber que o O pode ficar em outras posições (metoxipropano e 2-metoxipropano).'],
      ['6:', 'esqueceu o álcool terciário, 2-metilpropan-2-ol, com o OH no carbono central da cadeia ramificada.'],
      ['8:', 'contou separadamente as duas formas espaciais do butan-2-ol (que tem carbono quiral), mas o enunciado pede só isômeros planos.']
    ])
  }
];
