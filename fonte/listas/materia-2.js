/* ---------- Propriedades da matéria · Lista 2 (só questões intermediárias, padrão ENEM) ---------- */
const Q_MAT2 = [
  {
    nivel: 'intermediário',
    mod: 'Inédita. Leitura de curva de aquecimento (aula 01: PF e PE). Substância X hipotética. H17.',
    text: `Uma amostra de uma substância pura X, inicialmente sólida, foi aquecida em um laboratório, à pressão de 1 atm, e a temperatura foi medida a cada minuto. Os dados são fictícios e estão no gráfico.
      ${FIG_CURVA_X}
      Os estados físicos da substância X a 25 °C e a 80 °C são, respectivamente,`,
    opts: ['sólido e líquido.', 'líquido e líquido.', 'líquido e gasoso.', 'gasoso e gasoso.', 'sólido e gasoso.'],
    ans: 2,
    hint: 'Os dois trechos horizontais são as mudanças de estado. Em que temperatura fica cada um deles? Compare 25 °C e 80 °C com essas temperaturas.',
    steps: [
      ['Lendo os patamares', 'Primeiro patamar, a −20 °C: fusão (PF). Segundo patamar, a 60 °C: ebulição (PE).'],
      ['25 °C', 'Está entre o PF (−20 °C) e o PE (60 °C): a substância está <b>líquida</b>.'],
      ['80 °C e resposta', 'Está acima do PE: a substância está <b>gasosa</b>.<div class="eq"><span class="hl">líquido e gasoso</span></div>']
    ],
    alt: 'Regra rápida: abaixo do PF, sólido; entre PF e PE, líquido; acima do PE, gás. Exatamente no PF ou no PE, as duas fases convivem.',
    warn: erros([
      ['sólido e líquido:', 'tomou o patamar de 60 °C como fusão; o primeiro patamar (−20 °C) é que é a fusão.'],
      ['líquido e líquido:', 'usou o PE da água (100 °C) em vez de ler o patamar do gráfico.'],
      ['gasoso e gasoso:', 'tomou o patamar de −20 °C como ebulição, como se X já fosse gás acima dele.'],
      ['sólido e gasoso:', 'achou que a fusão dura todo o trecho inclinado entre os patamares; ela acontece só no patamar de −20 °C.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Densidades da aula 01 (gelo 0,92; etanol 0,79; água 1,00). Comparar três densidades sem cálculo. H18.',
    text: `Um professor mostrou aos alunos dois copos com líquidos incolores, um com água e outro com etanol (álcool comum), e colocou um cubo de gelo em cada um. As densidades aproximadas são: etanol, 0,79 g/mL; gelo, 0,92 g/mL; água, 1,00 g/mL.
      ${FIG_COPOS}
      O copo que contém o etanol e a justificativa correta são:`,
    opts: ['copo 1, pois o etanol é mais denso que o gelo.', 'copo 2, pois o etanol é mais denso que o gelo.', 'copo 1, pois o etanol é menos denso que a água.', 'copo 2, pois o gelo é menos denso que o etanol.', 'copo 2, pois o etanol é menos denso que o gelo.'],
    ans: 4,
    hint: 'Para um sólido afundar num líquido, ele tem de ser mais ou menos denso que o líquido? Compare o gelo com cada um dos dois líquidos.',
    steps: [
      ['Gelo na água', 'Gelo (0,92) é menos denso que a água (1,00): flutua. O copo 1 tem água.'],
      ['Gelo no etanol', 'Gelo (0,92) é mais denso que o etanol (0,79): afunda. O copo 2 tem etanol.'],
      ['Resposta', '<span class="hl">copo 2, pois o etanol é menos denso que o gelo</span>']
    ],
    alt: 'O mesmo cubo de gelo serve como "detector" de densidade: ele flutua em qualquer líquido mais denso que 0,92 g/mL e afunda nos menos densos. Um teste simples para distinguir dois líquidos incolores, sem cheirar nem provar.',
    warn: erros([
      ['copo 1, etanol mais denso que o gelo:', 'inverteu as densidades e, com isso, trocou os copos.'],
      ['copo 2, etanol mais denso que o gelo:', 'acertou o copo, mas pela razão errada: se o etanol fosse mais denso, o gelo flutuaria nele.'],
      ['copo 1, etanol menos denso que a água:', 'a frase é verdadeira, mas não decide nada: no copo 1 o gelo flutua, o que só acontece em líquido mais denso que o gelo.'],
      ['copo 2, gelo menos denso que o etanol:', 'acertou o copo, mas inverteu a comparação: o gelo afunda porque é mais denso que o etanol.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Inspirada no ENEM 2020 (ovos de parasitos separados por flutuação). Separação de plásticos em duas etapas, só comparação de densidades. H18/H8.',
    text: `Em uma cooperativa de reciclagem, flocos de cinco plásticos misturados são separados por flutuação. Na primeira etapa, eles são jogados em um tanque com água (1,00 g/mL), e o que flutua é retirado. Na segunda etapa, os flocos que afundaram vão para um tanque com uma solução salina de densidade 1,20 g/mL.
      ${tabela(['Plástico', 'Densidade aproximada (g/mL)'], [['PP (polipropileno)', '0,90'], ['PEAD (polietileno)', '0,95'], ['PS (poliestireno)', '1,05'], ['PVC', '1,38'], ['PET', '1,39']])}
      O plástico que flutua na segunda etapa é o`,
    opts: ['PP.', 'PEAD.', 'PVC.', 'PS.', 'PET.'],
    ans: 3,
    hint: 'Quais flocos chegam à segunda etapa? Entre eles, qual é menos denso que a solução salina?',
    steps: [
      ['Primeira etapa', 'Na água (1,00), flutuam os menos densos que ela: PP (0,90) e PEAD (0,95). Eles são retirados.'],
      ['Quem afundou', 'PS (1,05), PVC (1,38) e PET (1,39) vão para a solução salina.'],
      ['Segunda etapa e resposta', 'Na solução de 1,20 g/mL, flutua só o que tem densidade menor que 1,20: o <span class="hl">PS</span>. PVC e PET continuam no fundo.']
    ],
    alt: 'Cada tanque funciona como uma "peneira de densidade": o líquido separa o que está acima do que está abaixo do valor dele. Com dois líquidos, a mistura é separada em três grupos.',
    warn: erros([
      ['PP:', 'é o menos denso de todos, mas flutuou na água e saiu já na primeira etapa.'],
      ['PEAD:', 'também flutua na água (0,95 < 1,00); não chega à solução salina.'],
      ['PVC:', 'achou que o mais denso é o que flutua; 1,38 é maior que 1,20, então o PVC afunda.'],
      ['PET:', 'escolheu o de maior densidade, invertendo a regra: o mais denso que o líquido vai para o fundo.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Aula 01: "para mesmas massas, a que ocupar o menor volume será a mais densa". Sem cálculo. H17.',
    text: `Uma empresa de joias testou três ligas metálicas para fabricar pingentes. Para comparar as ligas, foram feitos três cubos maciços, A, B e C, todos com a mesma massa, de 100 g, mas com tamanhos diferentes, como na figura.
      ${FIG_CUBOS}
      Colocando as ligas em ordem crescente de densidade, obtém-se:`,
    opts: ['C, B e A.', 'A, B e C.', 'B, A e C.', 'A, C e B.', 'B, C e A.'],
    ans: 0,
    hint: 'Se a massa é a mesma, o que muda de um cubo para o outro é o volume. Quanto mais espaço uma mesma massa ocupa, mais ou menos densa ela é?',
    steps: [
      ['O que é igual e o que muda', 'Massa: igual (100 g). Volume: A é o menor, C é o maior.'],
      ['Densidade com mesma massa', 'Densidade relaciona massa e volume. Com a mesma massa, quanto <b>maior</b> o volume, <b>menor</b> a densidade.'],
      ['Ordem crescente', 'C (maior volume) é o menos denso; A (menor volume) é o mais denso.<div class="eq"><span class="hl">C, B e A</span></div>']
    ],
    alt: 'Pense em 1 kg de algodão e 1 kg de chumbo: mesma massa, mas o algodão ocupa um saco enorme e o chumbo cabe na mão. O chumbo é muito mais denso.',
    warn: erros([
      ['A, B e C:', 'achou que o maior cubo é o mais denso; com massas iguais, é o contrário.'],
      ['B, A e C:', 'acertou que o tamanho decide, mas não seguiu a ordem dos volumes do desenho.'],
      ['A, C e B:', 'misturou a ordem de tamanho; e o cubo menor é o mais denso, não o menos.'],
      ['B, C e A:', 'acertou o mais denso (A), mas trocou B e C: C é o maior cubo, portanto o menos denso.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Pressão × ponto de ebulição (aula 01). H21: leis físicas e químicas.',
    text: `A panela de pressão tem uma tampa com borracha de vedação e uma válvula que só deixa o vapor sair quando a pressão interna fica bem maior que a do ambiente. Com ela, um feijão que levaria cerca de 2 horas para cozinhar em panela comum fica pronto em uns 30 minutos.
      A panela de pressão cozinha mais rápido porque`,
    opts: ['diminui a pressão interna, o que eleva o PE da água.', 'aumenta a pressão interna, o que reduz o PE da água.', 'mantém o PE em 100 °C, mas a água ferve mais depressa.', 'aumenta a temperatura da chama, por estar vedada.', 'aumenta a pressão interna, o que eleva o PE da água.'],
    ans: 4,
    hint: 'O que acontece com a pressão dentro de uma panela fechada cheia de vapor? E como a pressão sobre o líquido muda a temperatura em que ele ferve?',
    steps: [
      ['Pressão dentro da panela', 'O vapor fica preso pela tampa vedada: a pressão interna fica maior que a atmosférica.'],
      ['Pressão e PE', 'Mais pressão sobre o líquido = maior ponto de ebulição. A água só ferve acima de 100 °C (perto de 120 °C).'],
      ['Resposta', 'O alimento cozinha numa água mais quente, por isso mais rápido: <span class="hl">aumenta a pressão interna, o que eleva o PE da água</span>.']
    ],
    alt: 'É o contrário do que acontece no alto das montanhas: lá a pressão é menor e a água ferve abaixo de 100 °C. A panela de pressão "leva o fogão para baixo do nível do mar".',
    warn: erros([
      ['diminui a pressão interna:', 'a vedação prende o vapor e faz a pressão subir; pressão menor ainda reduziria o PE.'],
      ['reduz o PE da água:', 'acertou que a pressão aumenta, mas inverteu o efeito: mais pressão, PE maior.'],
      ['mantém o PE em 100 °C:', 'o PE de 100 °C só vale para 1 atm; na panela a pressão é maior.'],
      ['aumenta a temperatura da chama:', 'a chama é a mesma das duas panelas; a diferença está dentro da panela.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Leitura de gráfico de PE × altitude (valores aproximados da literatura). H17/H21.',
    text: `O gráfico mostra, de forma aproximada, a temperatura em que a água ferve em panela aberta conforme a altitude do local.
      ${FIG_ALTITUDE}
      Um alpinista acampado a 3 000 m de altitude coloca água para ferver em uma panela aberta. Quando a água estiver fervendo, sua temperatura será de, aproximadamente,`,
    opts: ['87 °C.', '90 °C.', '97 °C.', '100 °C.', '110 °C.'],
    ans: 1,
    hint: 'Localize 3 000 m no eixo horizontal, suba até a curva e leia o valor no eixo vertical.',
    steps: [
      ['Leitura', 'No eixo da altitude, 3 000 m. Subindo até a curva, ela cruza a linha de <b>90 °C</b>.'],
      ['Interpretação', 'Em altitude maior, a pressão do ar é menor e o PE da água diminui.'],
      ['Resposta', '<span class="hl">90 °C</span>']
    ],
    alt: 'Pelo gráfico, o PE cai cerca de 3 °C a cada 1 000 m. Isso já permite estimar: 3 000 m dá uns 9 a 10 °C a menos que ao nível do mar.',
    warn: erros([
      ['87 °C:', 'leu o valor de 4 000 m, uma linha da grade à direita.'],
      ['97 °C:', 'leu o valor de 1 000 m, perto do começo da curva.'],
      ['100 °C:', 'ignorou o gráfico e usou o PE ao nível do mar.'],
      ['110 °C:', 'achou que, quanto mais alto, maior o PE; a curva é decrescente.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Aula 01 (gráficos de misturas, ENEM 2020): substância pura × mistura comum. H17/H24.',
    text: `Um técnico aqueceu, desde o estado sólido, duas amostras incolores: uma de água destilada e outra de água do mar. Os esboços das curvas de aquecimento obtidas estão abaixo.
      ${FIG_AMOSTRA1}${FIG_AMOSTRA2}
      Com base nas curvas, a água destilada é a amostra`,
    opts: ['2, porque sua temperatura continua subindo nas mudanças.', '1, porque ferve a uma temperatura mais alta.', '2, porque muda de estado mais devagar.', '1, porque muda de estado a temperatura constante.', '1, porque demora mais para começar a ferver.'],
    ans: 3,
    hint: 'Uma substância pura e uma mistura se comportam de forma diferente durante a fusão e a ebulição. Em qual curva a temperatura para de subir nesses trechos?',
    steps: [
      ['Substância pura', 'A água destilada é uma substância pura: funde e ferve a temperatura constante. Isso aparece como <b>patamares horizontais</b>.'],
      ['Mistura comum', 'A água do mar é água com sais dissolvidos: durante as mudanças de estado, a temperatura continua subindo.'],
      ['Resposta', 'Patamares horizontais aparecem na amostra 1: <span class="hl">1, porque muda de estado a temperatura constante</span>.']
    ],
    alt: 'Os patamares servem como teste de pureza: se a temperatura não fica parada durante a fusão ou a ebulição, há outra substância misturada.',
    warn: erros([
      ['2, temperatura continua subindo:', 'esse é justamente o comportamento de uma mistura, como a água do mar.'],
      ['1, ferve mais alto:', 'acertou a amostra, mas os esboços não têm escala de temperatura para comparar; o critério é o patamar.'],
      ['2, muda de estado mais devagar:', 'a rapidez não define pureza; o que define é a temperatura ficar ou não constante.'],
      ['1, demora mais para ferver:', 'acertou a amostra, mas o tempo depende da quantidade e da fonte de calor, não da pureza.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Sublimação do gelo seco e condensação do vapor de água do ar (aula 01: mudanças de estado). H3: senso comum × ciência.',
    text: `Em shows e festas, a "fumaça" branca que cobre o palco costuma ser produzida colocando gelo seco em água morna. O gelo seco é gás carbônico (${qf('CO2')}) sólido, que passa diretamente para o estado gasoso a −78 °C, à pressão ambiente. O gás carbônico é incolor.
      A névoa branca que se vê é formada por`,
    opts: ['gotículas de água do ar, condensadas pelo frio.', 'gás carbônico, que fica visível ao sair do gelo.', 'vapor do gelo seco que volta a ficar sólido.', 'fumaça liberada pela queima do gelo seco.', 'água do gelo seco evaporando da superfície.'],
    ans: 0,
    hint: 'O texto diz que o gás carbônico é incolor. Então, o que pode ficar visível? O que acontece com o vapor de água de um ambiente quando ele é muito resfriado?',
    steps: [
      ['O gelo seco', 'O gelo seco sublima (sólido → gás) e libera gás carbônico muito frio, que é incolor.'],
      ['O vapor de água', 'Esse gás gelado resfria o ar e o vapor de água que sobe da água morna. O vapor perde energia e <b>condensa</b> em gotículas minúsculas.'],
      ['Resposta', 'O que se vê são <span class="hl">gotículas de água do ar, condensadas pelo frio</span>.']
    ],
    alt: 'Gás não é visível; nuvem também não é gás: é água líquida em gotinhas. O mesmo vale para a "fumacinha" da chaleira e para o hálito num dia frio.',
    warn: erros([
      ['gás carbônico visível:', 'o texto diz que o gás carbônico é incolor; gás, em geral, não se vê.'],
      ['vapor que volta a ficar sólido:', 'isso seria ressublimação; se acontecesse, formaria gelo seco de novo, não uma névoa.'],
      ['queima do gelo seco:', 'não há combustão: o gelo seco só muda de estado.'],
      ['água do gelo seco evaporando:', 'gelo seco não é água congelada: é gás carbônico sólido.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Mudanças de estado com absorção de energia (aula 01). H21.',
    text: `Antes de uma injeção, a enfermeira passa um algodão com álcool na pele do paciente, que logo sente o local mais frio, mesmo estando o álcool à temperatura ambiente. Em poucos segundos, a pele fica seca.
      A sensação de frio acontece porque o álcool`,
    opts: ['condensa sobre a pele, liberando energia.', 'evapora e libera energia para o ambiente.', 'evapora, absorvendo energia da pele.', 'está mais frio que a pele desde o início.', 'sublima, absorvendo energia da pele.'],
    ans: 2,
    hint: 'O álcool some da pele: que mudança de estado é essa? Para acontecer, ela precisa receber ou liberar energia, e de onde vem essa energia?',
    steps: [
      ['A mudança de estado', 'O álcool passa de líquido para gás na superfície da pele: é uma <b>evaporação</b>.'],
      ['Energia', 'Vaporizar exige energia: o álcool <b>absorve</b> calor. Ele retira essa energia da pele.'],
      ['Resposta', 'A pele perde energia e esfria: <span class="hl">evapora, absorvendo energia da pele</span>.']
    ],
    alt: 'O suor funciona do mesmo jeito: a evaporação da água da pele retira calor do corpo. O álcool parece "mais gelado" porque evapora mais depressa que a água.',
    warn: erros([
      ['condensa:', 'condensar é gás → líquido; o álcool está fazendo o contrário, sumindo da pele.'],
      ['evapora e libera energia:', 'acertou a mudança, mas vaporizar absorve energia; liberar aqueceria a pele.'],
      ['está mais frio desde o início:', 'o texto diz que o álcool está à temperatura ambiente.'],
      ['sublima:', 'sublimação é sólido → gás; o álcool está líquido.']
    ])
  },
  {
    nivel: 'intermediário',
    mod: 'Inédita. Aula 01 (estado físico × medidas: no gás, o volume depende da pressão). Densidade como conceito. H17/H21.',
    text: `Um estudante tampou a ponta de uma seringa cheia de ar e empurrou o êmbolo até a metade, sem deixar nenhum ar sair. O modelo de partículas da figura representa o ar antes e depois.
      ${FIG_SERINGA}
      Em relação ao ar de antes, o ar de depois tem`,
    opts: ['massa maior, volume menor e densidade maior.', 'massa igual, volume menor e densidade maior.', 'massa menor, volume igual e densidade menor.', 'massa igual, volume maior e densidade menor.', 'massa menor, volume menor e densidade igual.'],
    ans: 1,
    hint: 'Conte as partículas nos dois desenhos. Se nada saiu, o que muda é só o espaço que elas ocupam. O que isso faz com a densidade?',
    steps: [
      ['Massa', 'A ponta está tampada e as partículas são as mesmas 8: a massa <b>não muda</b>.'],
      ['Volume', 'O êmbolo foi empurrado: o gás ocupa <b>menos espaço</b>. Gases podem ser comprimidos porque as partículas estão afastadas.'],
      ['Densidade e resposta', 'Mesma massa em volume menor: densidade <b>maior</b>. Resposta: <span class="hl">massa igual, volume menor e densidade maior</span>.']
    ],
    alt: 'É o que acontece num cilindro de mergulho ou num botijão: muito gás comprimido num espaço pequeno, com densidade bem maior que a do ar livre.',
    warn: erros([
      ['massa maior:', 'nenhum ar entrou na seringa; o número de partículas é o mesmo.'],
      ['massa menor, volume igual:', 'nada saiu e o volume diminuiu, como mostra o êmbolo.'],
      ['volume maior:', 'empurrar o êmbolo diminui o espaço do gás.'],
      ['densidade igual:', 'com a mesma massa num volume menor, a densidade aumenta; e a massa não diminuiu.']
    ])
  }
];
