/* ---------- Química Orgânica · Lista 2: nomenclatura de hidrocarbonetos (mais fácil) ---------- */
const TOOLS_NOM1 = [
  ['Prefixo: nº de carbonos', 'met 1 · et 2 · prop 3 · but 4 · pent 5 · hex 6 · hept 7 · oct 8'],
  ['Infixo: ligações entre carbonos', 'an: só simples · en: uma dupla · in: uma tripla · dien: duas duplas'],
  ['Sufixo', 'o: hidrocarboneto'],
  ['Cadeia fechada', 'prefixo ciclo (ciclo-hexano) · anel aromático de 6 C: benzeno'],
  ['Ramificações', 'metil: –CH<sub>3</sub> · etil: –CH<sub>2</sub>–CH<sub>3</sub> · di, tri: dois, três grupos iguais'],
  ['Regras de numeração', '1) cadeia principal: a mais longa, com as duplas e triplas · 2) numerar pela ponta que dá o menor número à dupla ou tripla · 3) depois, os menores números às ramificações']
];

const Q_NOM1 = [
  {
    nivel: 'básico',
    mod: 'Inédita. Formato ENEM enxuto. Contexto: eteno no amadurecimento de frutas.',
    text: `Frutas como a banana liberam um gás, o eteno, que acelera o próprio amadurecimento; por isso, bananas guardadas num saco fechado amadurecem mais rápido.
      Qual é a fórmula estrutural do eteno?`,
    opts: [qf('H3C–CH3'), qf('HC≡CH'), qf('H2C=CH2'), qf('H2C=CH–CH3'), qf('H3C–CH2–OH')],
    ans: 2,
    hint: 'Separe o nome em pedaços: "et" diz quantos carbonos; "en" diz que tipo de ligação há entre eles; "o" diz a função.',
    steps: [
      ['Prefixo', 'et = 2 carbonos.'],
      ['Infixo', 'en = uma ligação dupla entre carbonos.'],
      ['Sufixo e resposta', 'o = hidrocarboneto (só C e H). Completando cada carbono com H até 4 ligações: <span class="hl">' + qf('H2C=CH2') + '</span>']
    ],
    alt: 'No dia a dia o eteno é chamado de etileno. O nome oficial e o usual descrevem a mesma substância, que também é a matéria-prima do polietileno das sacolas plásticas.',
    warn: erros([
      [qf('H3C–CH3') + ':', 'é o etano. Acertou os 2 carbonos, mas "an" seria só ligações simples; o "en" pede uma dupla.'],
      [qf('HC≡CH') + ':', 'é o etino. Confundiu "en" (dupla) com "in" (tripla).'],
      [qf('H2C=CH–CH3') + ':', 'é o propeno, com 3 carbonos. O prefixo "et" indica 2.'],
      [qf('H3C–CH2–OH') + ':', 'é o etanol. O sufixo "o" indica hidrocarboneto; álcool teria o sufixo "ol".']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Formato ENEM enxuto. Contexto: butano no gás de isqueiro.',
    text: `O gás dos isqueiros descartáveis é formado principalmente por butano, cuja fórmula em bastão está representada abaixo.
      ${FIG_BUTANO}
      No nome butano, o trecho "an" informa que`,
    opts: ['só há ligações simples entre os carbonos.', 'a cadeia principal tem quatro carbonos.', 'a cadeia de carbonos é aberta, sem anel.', 'a substância é formada só por carbono e hidrogênio.', 'há uma ligação dupla entre dois carbonos.'],
    ans: 0,
    hint: 'O nome de um hidrocarboneto tem três partes, e cada uma responde a uma pergunta diferente. Qual parte fala do tipo de ligação?',
    steps: [
      ['As três partes', '<div class="eq">but: 4 carbonos</div><div class="eq">an: só ligações simples</div><div class="eq">o: hidrocarboneto</div>'],
      ['Conferindo na figura', 'Os 3 traços do bastão ligam 4 carbonos (as pontas e os vértices) e são todos simples.'],
      ['Resposta', '<span class="hl">"an" indica só ligações simples entre os carbonos.</span>']
    ],
    alt: 'Troque só o infixo e veja a molécula mudar: butano (só simples), buteno (uma dupla), butino (uma tripla). Prefixo e sufixo continuam iguais.',
    warn: erros([
      ['Quatro carbonos:', 'essa informação está no prefixo "but", não no "an".'],
      ['Cadeia aberta:', 'o nome não tem "ciclo", e é isso que mostra que a cadeia é aberta; o "an" fala das ligações.'],
      ['Hidrocarboneto:', 'quem diz isso é o sufixo "o", no fim do nome.'],
      ['Ligação dupla:', 'dupla seria o infixo "en" (buteno).']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Formato ENEM enxuto. Contexto: ciclo-hexano como solvente e na produção do náilon.',
    text: `Uma substância obtida do petróleo, usada como solvente e na produção do náilon, tem a fórmula em bastão representada abaixo.
      ${FIG_CICLOHEXANO}
      O nome oficial da substância representada é`,
    opts: ['hexano.', 'benzeno.', 'ciclo-hexanol.', 'ciclo-hexeno.', 'ciclo-hexano.'],
    ans: 4,
    hint: 'Conte os vértices, veja se a cadeia é aberta ou fechada e olhe se há algum traço duplo.',
    steps: [
      ['Carbonos', 'O hexágono tem 6 vértices: 6 carbonos (hex).'],
      ['Cadeia e ligações', 'A cadeia é fechada (prefixo ciclo) e todas as ligações são simples (an).'],
      ['Resposta', '<span class="hl">ciclo-hexano</span>']
    ],
    alt: 'Benzeno e ciclo-hexano são desenhados como hexágonos, mas o benzeno tem três traços duplos alternados dentro do anel. Sem eles, não é benzeno.',
    warn: erros([
      ['Hexano:', 'acertou os 6 carbonos e as ligações simples, mas esqueceu o "ciclo" da cadeia fechada.'],
      ['Benzeno:', 'achou que todo hexágono é benzeno; o benzeno tem três ligações duplas no anel.'],
      ['Ciclo-hexanol:', 'o sufixo "ol" indica um grupo OH, e não há oxigênio na figura.'],
      ['Ciclo-hexeno:', '"en" indicaria uma ligação dupla, e todos os traços são simples.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Formato ENEM. Contexto: buta-1,3-dieno na borracha sintética SBR.',
    text: `A borracha sintética usada em pneus (SBR) é produzida a partir de duas substâncias: o estireno e o buta-1,3-dieno. No nome desta última, "dien" indica duas ligações duplas, e os números 1 e 3 indicam onde elas começam na cadeia.
      Qual é a fórmula estrutural do buta-1,3-dieno?`,
    opts: [qf('H2C=CH–CH2–CH3'), qf('H2C=CH–CH=CH2'), qf('H2C=C=CH–CH3'), qf('HC≡C–C≡CH'), qf('H2C=CH–CH=CH–CH3')],
    ans: 1,
    hint: 'Escreva 4 carbonos em fila e numere de 1 a 4. Uma dupla começa no carbono 1 (entre 1 e 2); a outra começa no carbono 3 (entre quais carbonos?).',
    steps: [
      ['Cadeia', '"but" = 4 carbonos: C1, C2, C3 e C4.'],
      ['Duplas', '<div class="eq">dupla 1: entre C1 e C2</div><div class="eq">dupla 3: entre C3 e C4</div>'],
      ['Completar com H', 'Cada carbono fica com 4 ligações: <span class="hl">' + qf('H2C=CH–CH=CH2') + '</span>']
    ],
    alt: 'Conferência rápida pela fórmula: 4 carbonos com duas duplas têm 6 H (' + qf('C4H6') + '). Um alcano com 4 carbonos teria 10 H; cada dupla tira 2 H.',
    warn: erros([
      [qf('H2C=CH–CH2–CH3') + ':', 'é o but-1-eno: só tem uma dupla, e "dien" pede duas.'],
      [qf('H2C=C=CH–CH3') + ':', 'colocou a segunda dupla começando no carbono 2 (buta-1,2-dieno), e não no 3.'],
      [qf('HC≡C–C≡CH') + ':', 'trocou "en" por "in": essas são duas triplas.'],
      [qf('H2C=CH–CH=CH–CH3') + ':', 'tem 5 carbonos (penta-1,3-dieno); "but" indica 4.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Formato ENEM enxuto. Contexto: isobutano (R-600a) como gás de refrigeração.',
    text: `Muitas geladeiras atuais usam, como gás de refrigeração, o isobutano (R-600a), que agride menos a camada de ozônio do que os gases antigos. Sua fórmula em bastão está abaixo.
      ${FIG_ISOBUTANO}
      O nome oficial (IUPAC) do isobutano é`,
    opts: ['butano.', '1-metilpropano.', '2-metilbutano.', '2-metilpropano.', 'dimetiletano.'],
    ans: 3,
    hint: 'Procure o maior caminho de carbonos que dá para percorrer sem voltar. Quantos carbonos tem? O que sobra é ramificação.',
    steps: [
      ['Cadeia principal', 'O maior caminho passa por 3 carbonos (de uma ponta, pelo vértice central, até outra ponta): propano.'],
      ['Ramificação', 'Sobra 1 carbono preso ao carbono central: um grupo metil. Numerando por qualquer ponta, ele fica no carbono 2.'],
      ['Resposta', '<span class="hl">2-metilpropano</span> (também escrito só metilpropano, porque o metil só pode estar no carbono 2).']
    ],
    alt: 'Isobutano e butano têm a mesma fórmula, ' + qf('C4H10') + ', mas cadeias diferentes: são isômeros de cadeia. Por isso os nomes oficiais precisam ser diferentes.',
    warn: erros([
      ['Butano:', 'a fórmula molecular é a mesma, mas o butano tem cadeia reta; aqui há uma ramificação.'],
      ['1-metilpropano:', 'um metil no carbono da ponta só aumentaria a cadeia (seria o butano). Ramificação nunca fica no carbono 1.'],
      ['2-metilbutano:', 'contou o carbono da ramificação também na cadeia principal: a molécula teria 5 carbonos.'],
      ['Dimetiletano:', 'escolheu uma cadeia de 2 carbonos; a cadeia principal deve ser a mais longa, de 3.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Formato ENEM enxuto. Contexto: hidrocarbonetos ramificados da gasolina.',
    text: `A gasolina é uma mistura de hidrocarbonetos, muitos deles ramificados. Um deles tem a fórmula em bastão representada abaixo.
      ${FIG_3MH}
      O nome oficial (IUPAC) dessa substância é`,
    opts: ['3-metil-hexano.', '4-metil-hexano.', '2-etilpentano.', '3-metilpentano.', 'heptano.'],
    ans: 0,
    hint: 'A cadeia principal é o caminho mais longo, e ele pode "virar" para dentro da ramificação. Depois numere pela ponta que deixa a ramificação com o menor número.',
    steps: [
      ['Cadeia principal', 'O caminho mais longo tem 6 carbonos (ele entra pelo traço de dois segmentos): hexano.'],
      ['Ramificação e numeração', 'Sobra 1 carbono: metil.<div class="eq">por uma ponta: carbono 3</div><div class="eq">pela outra: carbono 4</div>Vale o menor número: 3.'],
      ['Resposta', '<span class="hl">3-metil-hexano</span> (o hífen antes do "h" faz parte da grafia).']
    ],
    alt: 'Conferência pela fórmula: 6 + 1 = 7 carbonos, ' + qf('C7H16') + '. Qualquer nome certo para essa figura tem de somar 7 carbonos.',
    warn: erros([
      ['4-metil-hexano:', 'achou a cadeia certa, mas numerou pela ponta que dá o número maior à ramificação.'],
      ['2-etilpentano:', 'escolheu uma cadeia de 5 carbonos; ramificação etil no carbono 2 é sinal de que a cadeia principal podia ser mais longa.'],
      ['3-metilpentano:', 'contou 5 carbonos na cadeia principal, e o total ficaria 6, não 7.'],
      ['Heptano:', 'contou os 7 carbonos, mas o heptano tem cadeia reta, e esta é ramificada.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Formato ENEM enxuto. Contexto: tolueno em solventes, tintas e colas.',
    text: `O tolueno é um solvente presente em tintas, colas e no thinner. Por ser tóxico, seu uso exige ambiente ventilado. Sua fórmula em bastão está abaixo.
      ${FIG_TOLUENO}
      O nome oficial (IUPAC) do tolueno é`,
    opts: ['benzeno.', 'etilbenzeno.', 'metilbenzeno.', 'metilciclo-hexano.', 'metilciclo-hexeno.'],
    ans: 2,
    hint: 'O anel com três duplas alternadas tem nome próprio. Quantos carbonos tem o grupo preso a ele?',
    steps: [
      ['O anel', 'Hexágono com três duplas alternadas: anel <b>benzênico</b>. Ele é a parte principal do nome: benzeno.'],
      ['O grupo preso', 'O traço que sai do anel termina numa ponta: 1 carbono, um grupo metil.'],
      ['Resposta', '<span class="hl">metilbenzeno</span>']
    ],
    alt: 'Com um único grupo no anel não é preciso número, porque qualquer carbono do anel benzênico é equivalente. Com dois grupos, os números voltam a ser necessários.',
    warn: erros([
      ['Benzeno:', 'viu o anel, mas esqueceu o grupo metil preso a ele.'],
      ['Etilbenzeno:', 'contou o grupo como 2 carbonos; o traço tem uma ponta só: 1 carbono.'],
      ['Metilciclo-hexano:', 'não considerou as três duplas do anel; o ciclo-hexano só tem ligações simples.'],
      ['Metilciclo-hexeno:', 'viu só uma dupla; são três, alternadas, o que caracteriza o anel benzênico.']
    ])
  },
  {
    nivel: 'avançado',
    mod: 'Inédita. Formato ENEM. Contexto: isoctano e índice de octanagem da gasolina.',
    text: `O índice de octanagem da gasolina é medido em comparação com o isoctano, ao qual se atribui o valor 100. A fórmula em bastão do isoctano está abaixo.
      ${FIG_ISOOCTANO}
      Um estudante deu a essa substância o nome 2,4,4-trimetilpentano. Sobre esse nome, é correto afirmar que`,
    opts: ['está correto, porque a numeração pode começar por qualquer uma das pontas.', 'está errado, porque a molécula tem 8 carbonos e deve se chamar octano.', 'está errado, porque o certo é 2,2,4-metilpentano, sem o prefixo tri.', 'está errado, porque a cadeia principal tem 6 carbonos.', 'está errado, porque a numeração certa dá 2,2,4-trimetilpentano.'],
    ans: 4,
    hint: 'Compare os dois sentidos de numeração da cadeia de 5 carbonos. Qual dos dois conjuntos de números é menor no primeiro ponto em que eles diferem?',
    steps: [
      ['Cadeia principal', 'O maior caminho tem 5 carbonos: pentano. Os outros 3 carbonos são grupos metil.'],
      ['Os dois sentidos', '<div class="eq">de um lado: 2, 2, 4</div><div class="eq">do outro: 2, 4, 4</div>No primeiro ponto em que diferem, 2 é menor que 4. Vence 2, 2, 4.'],
      ['Resposta', 'Três metis = trimetil. <span class="hl">O nome correto é 2,2,4-trimetilpentano.</span>']
    ],
    alt: 'Conferência: 5 carbonos da cadeia + 3 metis = 8 carbonos, ' + qf('C8H18') + '. Por isso o nome comum é "isoctano": é um isômero do octano, não o octano.',
    warn: erros([
      ['Qualquer ponta:', 'a numeração não é livre: ela deve dar os menores números às ramificações.'],
      ['Octano:', 'a fórmula ' + qf('C8H18') + ' é a mesma, mas o octano tem cadeia reta; esta é ramificada.'],
      ['Sem o prefixo tri:', 'são três grupos metil iguais, e o número de grupos sempre aparece no nome (di, tri, tetra).'],
      ['Cadeia de 6 carbonos:', 'nenhum caminho desta molécula passa por 6 carbonos; o maior tem 5.']
    ])
  },
  {
    nivel: 'avançado',
    mod: 'Inédita. Formato ENEM. Contexto: isopreno, unidade da borracha natural e dos terpenos.',
    text: `A borracha natural, extraída do látex da seringueira, é formada pela união de muitas moléculas de isopreno. A mesma unidade aparece em aromas de plantas, como o do limão. A fórmula em bastão do isopreno está abaixo.
      ${FIG_ISOPRENO}
      O nome oficial (IUPAC) do isopreno é`,
    opts: ['3-metilbuta-1,3-dieno.', '2-metilbut-1-eno.', 'penta-1,3-dieno.', '2-metilbuta-1,3-dieno.', '2-metilpenta-1,3-dieno.'],
    ans: 3,
    hint: 'A cadeia principal tem de conter as duas duplas. Os números das duplas saem iguais pelos dois lados? Se saírem, o que decide a numeração?',
    steps: [
      ['Cadeia principal', 'A cadeia com as duas duplas tem 4 carbonos: buta-dieno. Sobra 1 carbono: metil.'],
      ['Numeração', '<div class="eq">duplas: 1 e 3 pelos dois lados</div>Empatou nas duplas: vale o menor número para a ramificação.<div class="eq">metil no carbono 2 (e não 3)</div>'],
      ['Resposta', '<span class="hl">2-metilbuta-1,3-dieno</span>']
    ],
    alt: 'Por que "buta" e não "but"? Quando o infixo começa com consoante (dien), acrescenta-se um "a" ao prefixo para facilitar a pronúncia: buta-1,3-dieno.',
    warn: erros([
      ['3-metilbuta-1,3-dieno:', 'numerou pelo outro lado. Com as duplas empatadas, a ramificação deve ficar com o menor número.'],
      ['2-metilbut-1-eno:', 'viu só uma das duplas; há duas, uma em cada ponta.'],
      ['Penta-1,3-dieno:', 'tratou o metil como parte de uma cadeia reta de 5 carbonos; essa é outra substância, sem ramificação.'],
      ['2-metilpenta-1,3-dieno:', 'contou o metil duas vezes: na cadeia principal e como ramificação (daria 6 carbonos).']
    ])
  },
  {
    nivel: 'avançado',
    mod: 'Inédita. Formato ENEM. Contexto: alcenos ramificados na gasolina de craqueamento.',
    text: `No refino do petróleo, o craqueamento quebra moléculas grandes em menores e produz alcenos ramificados, que entram na composição da gasolina. Um deles é o 3-metilbut-1-eno.
      Qual é a fórmula molecular dessa substância?`,
    opts: [qf('C4H8'), qf('C5H10'), qf('C5H8'), qf('C5H12'), qf('C7H14')],
    ans: 1,
    hint: 'Monte a estrutura a partir do nome: quantos carbonos na cadeia principal, onde fica a dupla e onde fica o metil? Depois complete com H.',
    steps: [
      ['Montar a cadeia', 'but = 4 carbonos; 1-eno = dupla entre C1 e C2; 3-metil = um ' + qf('CH3') + ' no carbono 3.<div class="eq">' + qf('H2C=CH–CH(CH3)–CH3') + '</div>'],
      ['Contar', '<div class="eq">C: 4 + 1 = 5</div><div class="eq">H: 2 + 1 + 1 + 3 + 3 = 10</div>'],
      ['Resposta', '<span class="hl">' + qf('C5H10') + '</span>']
    ],
    alt: 'Atalho: um alcano com 5 carbonos tem 2·5 + 2 = 12 H. Uma dupla tira 2 H: 12 − 2 = 10. O metil não muda a conta, porque ele só faz parte dos 5 carbonos.',
    warn: erros([
      [qf('C4H8') + ':', 'contou só a cadeia principal e esqueceu o carbono (e os H) do grupo metil.'],
      [qf('C5H8') + ':', 'tirou 4 H pela dupla, como se fosse uma tripla ou duas duplas; uma dupla tira só 2 H.'],
      [qf('C5H12') + ':', 'tratou como alcano e esqueceu a dupla indicada por "en".'],
      [qf('C7H14') + ':', 'leu o "3" como três grupos metil; ele só indica a posição do único metil.']
    ])
  }
];
listaSemQuebra(Q_NOM1);
