/* ---------- Química Orgânica · Lista 3: nomenclatura das funções orgânicas (intermediária) ---------- */
const TOOLS_NOM2 = [
  ['Prefixo e infixo', 'met 1 · et 2 · prop 3 · but 4 · pent 5 · hex 6 · an: só simples · en: dupla · in: tripla'],
  ['Sufixos das funções', 'álcool: ol · aldeído: al · cetona: ona · ácido carboxílico: ácido ...oico · amina: amina'],
  ['Éster e éter', 'éster R–COO–R′: (parte do ácido)oato de (parte do álcool)ila · éter R–O–R′: (menor)óxi(maior)ano'],
  ['Numeração', 'a cadeia principal contém o grupo funcional, e ele recebe o menor número possível; depois, as ramificações'],
  ['Contando H no anel', 'anel benzênico: 6 C; cada carbono do anel ligado a um grupo perde 1 H']
];

const Q_NOM2 = [
  {
    nivel: 'básico',
    mod: 'Inédita. Formato ENEM enxuto. Contexto: acetona em removedores de esmalte.',
    text: `A acetona, presente em muitos removedores de esmalte, é um solvente que evapora rápido. Sua fórmula em bastão está abaixo.
      ${FIG_ACETONA}
      O nome oficial (IUPAC) da acetona é`,
    opts: ['propanal.', 'propan-2-ol.', 'ácido propanoico.', 'propanona.', 'propano.'],
    ans: 3,
    hint: 'Onde está o C=O: na ponta da cadeia ou entre dois carbonos? Cada caso tem um sufixo diferente.',
    steps: [
      ['Carbonos', '2 pontas + 1 vértice = 3 carbonos: prop. Só ligações simples entre carbonos: an.'],
      ['Grupo funcional', 'O C=O está no carbono do meio, entre dois carbonos: <b>cetona</b>, sufixo "ona".'],
      ['Resposta', '<span class="hl">propanona</span> (não precisa de número: em 3 carbonos, a cetona só pode estar no carbono 2).']
    ],
    alt: 'Regra de bolso para o C=O: na ponta, com um H, é aldeído (-al); no meio, entre carbonos, é cetona (-ona); na ponta, com um OH junto, é ácido carboxílico (-oico).',
    warn: erros([
      ['Propanal:', 'aldeído tem o C=O na ponta da cadeia; aqui ele está no carbono do meio.'],
      ['Propan-2-ol:', 'o oxigênio está ligado por dupla, sem H: não é um grupo OH de álcool.'],
      ['Ácido propanoico:', 'ácido carboxílico teria um C=O e um OH no mesmo carbono da ponta.'],
      ['Propano:', 'esqueceu o oxigênio: propano é só carbono e hidrogênio.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Formato ENEM enxuto. Contexto: ácido acético no vinagre (nome → fórmula).',
    text: `O vinagre é uma solução aquosa de ácido acético, cujo nome oficial é ácido etanoico. Ele é obtido pela fermentação do vinho ou de outras bebidas.
      Qual é a fórmula estrutural condensada do ácido etanoico?`,
    opts: [qf('CH3–CH2–OH'), qf('CH3–COOH'), qf('CH3–CHO'), qf('H–COO–CH3'), qf('H–COOH')],
    ans: 1,
    hint: 'Quantos carbonos o prefixo "et" indica? E qual grupo a palavra "ácido" com o final "oico" pede na ponta da cadeia?',
    steps: [
      ['Prefixo', 'et = 2 carbonos.'],
      ['Função', '"ácido ...oico" = ácido carboxílico: grupo COOH na ponta da cadeia, e o carbono do COOH conta na cadeia.'],
      ['Resposta', '2 carbonos, sendo um deles o do COOH: <span class="hl">' + qf('CH3–COOH') + '</span>']
    ],
    alt: 'O sabor azedo do vinagre vem do H do grupo COOH, que se ioniza em água e libera ' + qf('H^+') + '. É por isso que essa função se chama ácido.',
    warn: erros([
      [qf('CH3–CH2–OH') + ':', 'é o etanol, um álcool. É dele que vem o ácido acético na fermentação, mas não é o ácido.'],
      [qf('CH3–CHO') + ':', 'é o etanal, um aldeído: tem o C=O na ponta, mas sem o OH.'],
      [qf('H–COO–CH3') + ':', 'é o metanoato de metila, um éster: o O do meio está entre dois carbonos.'],
      [qf('H–COOH') + ':', 'é o ácido metanoico, com 1 carbono; "et" indica 2.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Formato ENEM enxuto. Contexto: álcool isopropílico na limpeza de eletrônicos.',
    text: `O álcool isopropílico é usado na limpeza de placas eletrônicas, porque evapora rápido e não deixa resíduos. Seu nome oficial é propan-2-ol, e sua fórmula em bastão está abaixo.
      ${FIG_IPA}
      No nome propan-2-ol, o número 2 indica que`,
    opts: ['o grupo OH está ligado ao carbono 2 da cadeia.', 'a molécula tem dois grupos OH, um em cada ponta da cadeia.', 'a cadeia principal tem dois carbonos.', 'há uma ramificação no carbono 2.', 'há uma ligação dupla no carbono 2.'],
    ans: 0,
    hint: 'O número fica logo antes do sufixo "ol". A que parte do nome ele se refere?',
    steps: [
      ['As partes do nome', '<div class="eq">prop: 3 carbonos</div><div class="eq">an: só ligações simples</div><div class="eq">2-ol: OH no carbono 2</div>'],
      ['Conferindo na figura', 'Numerando a cadeia de 3 carbonos por qualquer ponta, o OH está no carbono do meio, o 2.'],
      ['Resposta', '<span class="hl">O OH está ligado ao carbono 2.</span>']
    ],
    alt: 'O propan-1-ol tem o OH na ponta da cadeia. Os dois têm a mesma fórmula, ' + qf('C3H8O') + ', mas são substâncias diferentes: isômeros de posição.',
    warn: erros([
      ['Dois grupos OH:', 'dois OH seriam indicados por "diol" (propano-1,3-diol, por exemplo).'],
      ['Dois carbonos:', 'quem indica o número de carbonos é o prefixo "prop" (3).'],
      ['Ramificação:', 'o OH é o grupo funcional, não uma ramificação; ramificação seria um grupo de carbonos, como metil.'],
      ['Ligação dupla:', 'dupla seria o infixo "en"; "an" mostra que só há ligações simples.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Formato ENEM. Contexto: ésteres como aromatizantes (aroma de abacaxi).',
    text: `Muitos sucos em pó e balas usam ésteres como aromatizantes artificiais. O aroma de abacaxi, por exemplo, vem principalmente do éster representado abaixo.
      ${FIG_BUTANOATO}
      O nome oficial (IUPAC) desse éster é`,
    opts: ['etanoato de butila.', 'propanoato de etila.', 'etoxibutano.', 'ácido butanoico.', 'butanoato de etila.'],
    ans: 4,
    hint: 'Separe o éster no O do meio. O lado que tem o C=O vem do ácido e dá a primeira parte do nome (-oato); o outro lado vem do álcool e dá a segunda (-ila). Conte os carbonos de cada lado.',
    steps: [
      ['Lado do ácido', 'Do lado do C=O há 4 carbonos, contando o próprio carbono do C=O: but → <b>butanoato</b>.'],
      ['Lado do álcool', 'Do outro lado do O há 2 carbonos: et → <b>etila</b>.'],
      ['Resposta', '<span class="hl">butanoato de etila</span>']
    ],
    alt: 'O éster é "filho" de um ácido e de um álcool: ácido butanoico + etanol → butanoato de etila + água. O nome guarda as duas origens.',
    warn: erros([
      ['Etanoato de butila:', 'inverteu as partes: a primeira palavra vem do lado do C=O (4 carbonos), e não do lado de 2 carbonos.'],
      ['Propanoato de etila:', 'não contou o carbono do C=O; ele faz parte da cadeia do ácido.'],
      ['Etoxibutano:', 'ignorou o C=O e tratou a molécula como éter; com o C=O vizinho ao O, a função é éster.'],
      ['Ácido butanoico:', 'o ácido teria um OH no lugar do grupo etila; aqui o O está ligado a outro carbono.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Formato ENEM enxuto. Contexto: trimetilamina no cheiro de peixe.',
    text: `O cheiro característico de peixe vem principalmente de uma amina, cuja fórmula em bastão está abaixo. Por ser uma base, ela é neutralizada pelo suco de limão, o que ajuda a reduzir o odor.
      ${FIG_TMA}
      O nome dessa amina é`,
    opts: ['metilamina.', 'dimetilamina.', 'trimetilamina.', 'trimetilamida.', 'propan-1-amina.'],
    ans: 2,
    hint: 'Quantos grupos de carbono estão ligados ao N? E de que tamanho é cada um?',
    steps: [
      ['Grupos ligados ao N', 'Três pontas, cada uma com 1 carbono: três grupos metil, todos ligados diretamente ao N.'],
      ['Função', 'N ligado só a carbonos, sem C=O vizinho: <b>amina</b>.'],
      ['Resposta', 'Três metis + amina: <span class="hl">trimetilamina</span>']
    ],
    alt: 'O limão funciona porque é uma reação ácido-base: o ácido cítrico transforma a amina num sal, que não evapora e por isso não chega ao nariz.',
    warn: erros([
      ['Metilamina:', 'contou só um dos grupos metil; o N está ligado a três.'],
      ['Dimetilamina:', 'contou dois metis; são três pontas ligadas ao N.'],
      ['Trimetilamida:', 'amida exige um C=O ligado ao N, e aqui não há oxigênio.'],
      ['Propan-1-amina:', 'juntou os três carbonos numa cadeia só; na figura, cada carbono está ligado direto ao N, e não um ao outro.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Formato ENEM. Leitura de tabela: reconhecer a função pelo nome (aldeído).',
    text: `Uma indústria química usa várias substâncias de 4 carbonos, listadas na tabela.
      ${tabela(['Substância', 'Uso'], [
        ['butan-1-ol', 'solvente de tintas'],
        ['butanal', 'matéria-prima de plásticos'],
        ['butanona', 'solvente de colas'],
        ['ácido butanoico', 'responsável pelo cheiro de manteiga rançosa'],
        ['butanoato de metila', 'aroma de maçã']], true)}
      Para uma síntese, o técnico precisa de uma substância que tenha um grupo C=O na ponta da cadeia, ligado a um átomo de hidrogênio. Qual delas ele deve escolher?`,
    opts: ['butan-1-ol', 'butanal', 'butanona', 'ácido butanoico', 'butanoato de metila'],
    ans: 1,
    hint: 'C=O na ponta, ligado a H, é uma função com um sufixo de duas letras. Qual nome da tabela termina assim?',
    steps: [
      ['Qual função é essa', 'C=O na ponta da cadeia, ligado a H: grupo CHO, função <b>aldeído</b>.'],
      ['Sufixo', 'O sufixo dos aldeídos é "al".'],
      ['Resposta', '<span class="hl">butanal</span>']
    ],
    alt: 'Os cinco nomes têm o mesmo começo, "but", porque todos têm 4 carbonos. O que muda de uma substância para outra é o final, que indica a função.',
    warn: erros([
      ['Butan-1-ol:', 'é um álcool (sufixo "ol"): tem um OH na ponta, e não um C=O.'],
      ['Butanona:', 'é uma cetona: o C=O está no meio da cadeia, entre dois carbonos.'],
      ['Ácido butanoico:', 'tem C=O na ponta, mas ligado a um OH, e não a um H.'],
      ['Butanoato de metila:', 'é um éster: o C=O está ligado a um O que se liga a outro carbono.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Formato ENEM enxuto. Contexto: metil-isobutilcetona (MIBK), solvente industrial.',
    text: `Um solvente usado em tintas e na extração de metais é conhecido comercialmente pela sigla MIBK. Sua fórmula em bastão está abaixo.
      ${FIG_MIBK}
      O nome oficial (IUPAC) desse solvente é`,
    opts: ['2-metilpentan-4-ona.', '4-metilpentan-2-ol.', 'hexan-2-ona.', '4-metilpentan-2-ona.', '4-metilpentanal.'],
    ans: 3,
    hint: 'Primeiro identifique a função pelo C=O. Depois numere a cadeia principal pela ponta que dá o menor número ao carbono do grupo funcional, mesmo que a ramificação fique com número maior.',
    steps: [
      ['Função e cadeia', 'C=O no meio da cadeia: cetona (-ona). A cadeia mais longa com o C=O tem 5 carbonos: pentan-...-ona.'],
      ['Numeração', 'O grupo funcional tem prioridade: numerando pela ponta mais próxima do C=O, ele fica no carbono 2.<div class="eq">metil no carbono 4</div>'],
      ['Resposta', '<span class="hl">4-metilpentan-2-ona</span>']
    ],
    alt: 'Nos hidrocarbonetos, a ramificação decide a numeração. Quando há grupo funcional, ele vem antes: primeiro o menor número para ele, depois para as ramificações.',
    warn: erros([
      ['2-metilpentan-4-ona:', 'numerou para dar o menor número à ramificação; o grupo funcional (C=O) tem prioridade.'],
      ['4-metilpentan-2-ol:', 'trocou a cetona por álcool; o O está ligado por dupla, sem H.'],
      ['Hexan-2-ona:', 'contou o carbono da ramificação na cadeia principal, como se a cadeia fosse reta; essa é outra substância.'],
      ['4-metilpentanal:', 'aldeído teria o C=O na ponta da cadeia; aqui ele está no carbono 2.']
    ])
  },
  {
    nivel: 'avançado',
    mod: 'Inédita. Formato ENEM. Contexto: ácido salicílico em produtos para acne (nome → fórmula molecular).',
    text: `O ácido salicílico, presente em sabonetes e loções para acne, ajuda a remover a camada de células mortas da pele. Seu nome oficial é ácido 2-hidroxibenzoico: um anel benzênico ligado a um grupo COOH e, no carbono vizinho, a um grupo OH.
      Qual é a fórmula molecular do ácido salicílico?`,
    opts: [qf('C7H6O3'), qf('C6H6O3'), qf('C7H6O2'), qf('C7H8O3'), qf('C7H12O3')],
    ans: 0,
    hint: 'Monte por partes: quantos C tem o anel, e o grupo COOH acrescenta um carbono? Quantos carbonos do anel ficam com H depois de receber os dois grupos?',
    steps: [
      ['Carbonos', '<div class="eq">anel benzênico: 6 C</div><div class="eq">grupo COOH: 1 C · total: 7 C</div>'],
      ['Hidrogênios', 'Dos 6 carbonos do anel, 2 estão ligados aos grupos; sobram 4 com H.<div class="eq">anel: 4 H</div><div class="eq">OH e COOH: 1 + 1 = 2 H</div><div class="eq">total: 6 H</div>'],
      ['Oxigênios e resposta', '<div class="eq">O: 1 (OH) + 2 (COOH) = 3</div><span class="hl">' + qf('C7H6O3') + '</span>']
    ],
    alt: 'O "benzoico" já inclui o carbono do COOH: o ácido benzoico é ' + qf('C6H5–COOH') + ' (' + qf('C7H6O2') + '). O ácido salicílico é o mesmo com um OH a mais no anel: troca-se um H por OH e entra um O.',
    warn: erros([
      [qf('C6H6O3') + ':', 'não contou o carbono do grupo COOH, que também faz parte da molécula.'],
      [qf('C7H6O2') + ':', 'esqueceu o grupo OH (hidróxi): essa é a fórmula do ácido benzoico.'],
      [qf('C7H8O3') + ':', 'deixou 6 H no anel, sem descontar os 2 carbonos que estão ligados aos grupos.'],
      [qf('C7H12O3') + ':', 'tratou o anel como se só tivesse ligações simples (como no ciclo-hexano), com mais H em cada carbono.']
    ])
  },
  {
    nivel: 'avançado',
    mod: 'Inédita. Formato ENEM. Isomeria de função identificada pelos nomes.',
    text: `Ao organizar o estoque, um técnico de laboratório separou os frascos de reagentes que têm a mesma fórmula molecular, mas pertencem a funções orgânicas diferentes, os chamados isômeros de função. Ele dispunha de frascos com os seguintes rótulos: propan-1-ol, propan-2-ol, propanal, propanona e ácido propanoico.
      Qual par de rótulos corresponde a isômeros de função?`,
    opts: ['propan-1-ol e propan-2-ol', 'propan-1-ol e propanal', 'propanona e propan-2-ol', 'ácido propanoico e propanal', 'propanal e propanona'],
    ans: 4,
    hint: 'Escreva a fórmula molecular de cada substância a partir do nome. Para ser isômero de função, precisa da mesma fórmula e de funções diferentes.',
    steps: [
      ['Fórmulas', '<ul><li>propan-1-ol e propan-2-ol: ' + qf('C3H8O') + '</li><li>propanal e propanona: ' + qf('C3H6O') + '</li><li>ácido propanoico: ' + qf('C3H6O2') + '</li></ul>'],
      ['Mesma fórmula e função diferente', 'Propanal (aldeído) e propanona (cetona) têm a mesma fórmula, ' + qf('C3H6O') + ', e funções diferentes.'],
      ['Resposta', '<span class="hl">propanal e propanona</span>']
    ],
    alt: 'Aldeído e cetona com o mesmo número de carbonos são sempre isômeros de função: os dois têm um C=O, que só muda de posição (na ponta ou no meio). O mesmo vale para álcool e éter.',
    warn: erros([
      ['Propan-1-ol e propan-2-ol:', 'têm a mesma fórmula, mas a mesma função (álcool): são isômeros de posição.'],
      ['Propan-1-ol e propanal:', 'o álcool tem 2 H a mais (' + qf('C3H8O') + ' contra ' + qf('C3H6O') + '): não são isômeros.'],
      ['Propanona e propan-2-ol:', 'também diferem em 2 H; reduzir a cetona dá o álcool, mas não são isômeros.'],
      ['Ácido propanoico e propanal:', 'o ácido tem um O a mais (' + qf('C3H6O2') + '): não são isômeros.']
    ])
  },
  {
    nivel: 'avançado',
    mod: 'Inédita. Formato ENEM. Contexto: acetato de isoamila (aroma de banana e feromônio de alarme das abelhas).',
    text: `O aroma artificial de banana é feito com o acetato de isoamila, um éster que também é liberado pelas abelhas quando picam, como sinal de alarme para a colmeia. Sua fórmula em bastão está abaixo.
      ${FIG_ISOAMILA}
      O nome oficial (IUPAC) desse éster é`,
    opts: ['3-metilbutanoato de etila.', 'etanoato de 2-metilbutila.', 'etanoato de 3-metilbutila.', 'etanoato de pentila.', 'metanoato de 3-metilbutila.'],
    ans: 2,
    hint: 'Separe no O do meio. No lado do álcool, a numeração começa no carbono ligado ao O. Em que carbono fica a ramificação?',
    steps: [
      ['Lado do ácido', 'Do lado do C=O há 2 carbonos (o do C=O e a ponta): <b>etanoato</b>.'],
      ['Lado do álcool', 'A cadeia ligada ao O tem 4 carbonos, numerados a partir do carbono preso ao O.<div class="eq">ramificação metil no carbono 3</div><b>3-metilbutila</b>.'],
      ['Resposta', '<span class="hl">etanoato de 3-metilbutila</span>']
    ],
    alt: '"Acetato" é o nome usual de "etanoato" (vem de ácido acético) e "isoamila" é o nome usual do grupo 3-metilbutila. Por isso os dois nomes falam da mesma substância.',
    warn: erros([
      ['3-metilbutanoato de etila:', 'inverteu as partes: a parte ramificada está do lado do álcool, ligada ao O, e não do lado do C=O.'],
      ['Etanoato de 2-metilbutila:', 'numerou a cadeia do álcool a partir da ponta livre; a numeração começa no carbono ligado ao O.'],
      ['Etanoato de pentila:', 'contou os 5 carbonos do lado do álcool como cadeia reta e ignorou a ramificação.'],
      ['Metanoato de 3-metilbutila:', 'esqueceu a ponta do lado do ácido; são 2 carbonos (etanoato), e não 1.']
    ])
  }
];
listaSemQuebra(Q_NOM2);
