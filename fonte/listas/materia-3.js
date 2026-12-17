/* ---------- Propriedades da matéria · Lista 3 (só questões avançadas, padrão ENEM) ---------- */
const Q_MAT3 = [
  {
    nivel: 'avançado',
    mod: 'Inédita. Escolha de líquido termométrico por PF e PE (aula 01). Valores de PF/PE da literatura, arredondados; etanol com o valor da aula. H18.',
    text: `Uma estação de pesquisa precisa de termômetros de líquido em vidro capazes de medir temperaturas de −60 °C a 70 °C. Para funcionar, o líquido do termômetro deve permanecer líquido em toda essa faixa. A tabela traz o ponto de fusão (PF) e o ponto de ebulição (PE) de cinco substâncias a 1 atm.
      ${tabela(['Substância', 'PF (°C)', 'PE (°C)'], [['mercúrio', '−39', '357'], ['etanol', '−115', '78'], ['acetona', '−95', '56'], ['água', '0', '100'], ['glicerina', '18', '290']])}
      A substância adequada para esses termômetros é o(a)`,
    opts: ['mercúrio.', 'etanol.', 'acetona.', 'água.', 'glicerina.'],
    ans: 1,
    hint: 'São duas condições ao mesmo tempo: não pode solidificar no frio mais intenso da faixa nem ferver no calor máximo. Qual temperatura você compara com o PF, e qual com o PE?',
    steps: [
      ['As duas condições', 'Não solidificar a −60 °C: PF abaixo de −60 °C. Não ferver a 70 °C: PE acima de 70 °C.'],
      ['Testando o PF', 'PF abaixo de −60 °C: só etanol (−115 °C) e acetona (−95 °C). Mercúrio, água e glicerina solidificariam.'],
      ['Testando o PE e resposta', 'Acetona ferve a 56 °C, antes de 70 °C. Etanol só ferve a 78 °C.<div class="eq"><span class="hl">etanol</span></div>']
    ],
    alt: 'Desenhe a faixa de −60 °C a 70 °C e, para cada substância, a faixa entre PF e PE. A substância serve se a faixa dela "cobrir" a do termômetro inteira. É por isso que termômetros de regiões muito frias usam álcool colorido, e não mercúrio.',
    warn: erros([
      ['mercúrio:', 'é o líquido de termômetro mais conhecido, mas solidifica a −39 °C, antes de chegar a −60 °C.'],
      ['acetona:', 'testou só o PF; a acetona ferveria a 56 °C, antes do máximo da faixa.'],
      ['água:', 'congelaria já a 0 °C, bem dentro da faixa de medida.'],
      ['glicerina:', 'testou só o PE (290 °C); ela é sólida abaixo de 18 °C.']
    ])
  },
  {
    nivel: 'avançado',
    mod: 'Inédita. Propriedade específica (PF) × quantidade de amostra, a partir de duas curvas de aquecimento. Dados fictícios. H17/H24.',
    text: `Em um laboratório, duas amostras de um mesmo sólido puro, uma de 100 g e outra de 200 g, foram aquecidas separadamente pela mesma fonte de calor, à pressão de 1 atm. As curvas obtidas, com dados fictícios, estão no gráfico: linha contínua para 100 g e linha tracejada para 200 g.
      ${FIG_DUAS_MASSAS}
      A comparação entre as curvas permite concluir que`,
    opts: ['a temperatura de fusão depende da massa, pois o patamar de 200 g dura mais.', 'as amostras são de substâncias diferentes, pois os patamares têm durações diferentes.', 'a amostra de 200 g funde a uma temperatura maior, pois precisa de mais energia.', 'o PF não depende da massa da amostra, mas o tempo de fusão depende.', 'nem o PF nem o tempo de fusão dependem da massa da amostra aquecida.'],
    ans: 3,
    hint: 'Olhe separadamente para a altura dos patamares (temperatura) e para o comprimento deles (tempo). Qual dessas duas coisas mudou de uma amostra para a outra?',
    steps: [
      ['Altura do patamar', 'Os dois patamares estão na mesma temperatura, 80 °C: o PF é o mesmo para 100 g e para 200 g.'],
      ['Comprimento do patamar', 'O patamar de 100 g vai de 2 a 5 min (3 min); o de 200 g, de 4 a 10 min (6 min). Mais massa exige mais energia para fundir tudo, e a mesma fonte demora mais.'],
      ['Resposta', '<span class="hl">o PF não depende da massa da amostra, mas o tempo de fusão depende</span>']
    ],
    alt: 'O PF é uma <b>propriedade específica</b>: identifica a substância, não importa a quantidade. Massa, volume e tempo de aquecimento são <b>propriedades gerais</b> ou dependem da quantidade. Por isso o PF serve para reconhecer uma substância e a massa não.',
    warn: erros([
      ['a temperatura de fusão depende da massa:', 'confundiu a duração do patamar com a temperatura dele; a altura é a mesma.'],
      ['substâncias diferentes:', 'substâncias diferentes teriam patamares em temperaturas diferentes; aqui a diferença é só no tempo.'],
      ['funde a uma temperatura maior:', 'precisar de mais energia aumenta o tempo, não a temperatura do patamar.'],
      ['nem o PF nem o tempo dependem:', 'acertou o PF, mas o gráfico mostra o patamar de 200 g com o dobro da duração.']
    ])
  },
  {
    nivel: 'avançado',
    mod: 'Inédita. Inspirada no ENEM 2020 (teste de densidade de moedas). Teste do âmbar em água salgada, com intervalo de densidade e sem cálculo. H7/H18.',
    text: `O âmbar é uma resina fóssil usada em joias, e tem densidade entre 1,05 e 1,10 g/mL. Para identificar imitações, um joalheiro coloca cada peça em água pura (1,00 g/mL) e depois em água saturada com sal de cozinha (cerca de 1,20 g/mL). Os resultados para três peças estão no quadro.
      ${FIG_AMBAR}
      Pode ser de âmbar verdadeiro a amostra`,
    opts: ['2, pois sua densidade fica entre 1,00 e 1,20 g/mL.', '1, pois flutua nos dois líquidos, como o âmbar leve.', '3, pois afunda nos dois, sendo a mais densa e pura.', '2, pois sua densidade é maior que a da água com sal.', '1, pois sua densidade é menor que a da água pura.'],
    ans: 0,
    hint: 'Cada resultado diz se a peça é mais ou menos densa que um líquido. Juntando os dois testes, entre quais valores fica a densidade de cada amostra?',
    steps: [
      ['Amostra 1', 'Flutua na água pura: densidade menor que 1,00 g/mL. Fora da faixa do âmbar.'],
      ['Amostra 3', 'Afunda até na água com sal: densidade maior que 1,20 g/mL (vidro, por exemplo). Fora da faixa.'],
      ['Amostra 2 e resposta', 'Afunda na água pura (> 1,00) e flutua na água com sal (< 1,20): densidade entre 1,00 e 1,20 g/mL, onde está o âmbar (1,05 a 1,10).<div class="eq"><span class="hl">amostra 2</span></div>']
    ],
    alt: 'O teste não prova que a peça é âmbar: só mostra que a densidade é compatível. Alguns plásticos também ficam nessa faixa. Por isso o texto pergunta qual "pode ser" âmbar; para ter certeza, outros testes são necessários.',
    warn: erros([
      ['1, flutua nos dois:', 'flutuar na água pura significa densidade menor que 1,00 g/mL, abaixo da faixa do âmbar.'],
      ['3, a mais densa e pura:', 'afundar nos dois mostra densidade acima de 1,20 g/mL; densidade alta não indica pureza.'],
      ['2, maior que a da água com sal:', 'acertou a amostra, mas inverteu: ela flutua na água com sal, então é menos densa que ela.'],
      ['1, menor que a da água pura:', 'a frase vale para a amostra 1, mas o âmbar é mais denso que a água pura.']
    ])
  },
  {
    nivel: 'avançado',
    mod: 'Inédita. Combina dois efeitos sobre o PE: altitude e panela de pressão (aula 01). H21.',
    text: `Uma rede de restaurantes quer padronizar o tempo de cozimento do feijão em suas unidades. Foram comparadas três situações, sempre com a água já fervendo: na situação 1, panela aberta em Santos, no litoral; na situação 2, panela de pressão em Santos; na situação 3, panela aberta em La Paz, a cerca de 3 600 m de altitude.
      Colocando as situações em ordem decrescente de temperatura da água fervente, obtém-se:`,
    opts: ['1, 2 e 3.', '3, 1 e 2.', '2, 3 e 1.', '1, 3 e 2.', '2, 1 e 3.'],
    ans: 4,
    hint: 'Para cada situação, pergunte: a pressão sobre a água é maior, igual ou menor que 1 atm? Depois lembre como a pressão muda o ponto de ebulição.',
    steps: [
      ['Situação 1', 'Panela aberta ao nível do mar: pressão de cerca de 1 atm, água fervendo a cerca de 100 °C.'],
      ['Situações 2 e 3', 'Panela de pressão: pressão interna maior que 1 atm, PE acima de 100 °C. La Paz: pressão atmosférica menor que 1 atm, PE abaixo de 100 °C.'],
      ['Resposta', 'Maior pressão, maior PE:<div class="eq"><span class="hl">2, 1 e 3</span></div>']
    ],
    alt: 'O tempo de cozimento segue a ordem contrária: quanto mais quente a água fervente, mais rápido o feijão cozinha. A unidade de La Paz é a que mais ganha usando panela de pressão.',
    warn: erros([
      ['1, 2 e 3:', 'achou que a panela de pressão só acelera o aquecimento, sem mudar o PE; ela aumenta o PE.'],
      ['3, 1 e 2:', 'inverteu tudo: em La Paz a pressão é menor, e por isso a água ferve mais fria.'],
      ['2, 3 e 1:', 'acertou a panela de pressão, mas achou que a altitude aumenta o PE.'],
      ['1, 3 e 2:', 'achou que a pressão maior da panela de pressão diminui o PE.']
    ])
  },
  {
    nivel: 'avançado',
    mod: 'Inédita. Aula 01 (gráficos de misturas: eutética × azeotrópica, ENEM 2020). Mistura Y com dados fictícios. H17/H24.',
    text: `O álcool 96 °GL, vendido em farmácias, é uma mistura de etanol e água que não pode ser purificada por destilação comum. Uma mistura Y, com comportamento semelhante, foi aquecida desde o estado sólido. O gráfico mostra a curva obtida, com dados fictícios.
      ${FIG_MISTURA_Y}
      A mistura Y é classificada como`,
    opts: ['substância pura, pois tem patamar na ebulição.', 'mistura comum, pois a fusão ocorre com variação de temperatura.', 'mistura azeotrópica, pois só ferve a temperatura constante.', 'mistura eutética, pois só ferve a temperatura constante.', 'mistura eutética, pois funde com variação de temperatura.'],
    ans: 2,
    hint: 'Analise as duas mudanças de estado separadamente. Em qual delas a temperatura fica constante? Que nome recebe a mistura que tem esse comportamento?',
    steps: [
      ['Fusão', 'Entre 2 e 4 min, a temperatura sobe de −20 °C para −12 °C durante a fusão: não há patamar.'],
      ['Ebulição', 'Entre 8 e 11 min, a temperatura fica constante em 78 °C: há patamar.'],
      ['Classificação', 'Fusão com variação e ebulição constante caracterizam a <span class="hl">mistura azeotrópica</span>. Na eutética é o contrário: fusão constante e ebulição com variação.']
    ],
    alt: 'Como o azeótropo ferve a temperatura constante, o vapor sai com a mesma composição do líquido: destilar não separa os componentes. É o motivo de o álcool 96 °GL não chegar a 100% por destilação simples.',
    warn: erros([
      ['substância pura:', 'uma substância pura teria patamar também na fusão; aqui a fusão acontece com a temperatura subindo.'],
      ['mistura comum:', 'acertou a fusão, mas uma mistura comum também teria a ebulição com variação; aqui ela é constante.'],
      ['eutética, ferve a temperatura constante:', 'trocou os nomes: a eutética tem a fusão constante, não a ebulição.'],
      ['eutética, funde com variação:', 'na mistura eutética a fusão é que fica constante.']
    ])
  },
  {
    nivel: 'avançado',
    mod: 'Inédita. Evaporação × ebulição e fator de superfície, a partir de gráfico com duas curvas. Dados fictícios. H17/H19.',
    text: `Para testar o que acelera a secagem de materiais, um estudante colocou 100 g de água em um prato raso e largo (recipiente 1) e 100 g de água em um copo estreito (recipiente 2), deixando os dois na mesma sala, a 25 °C. A massa de água em cada recipiente foi medida ao longo de 6 horas, com dados fictícios: linha contínua para o recipiente 1 e linha tracejada para o recipiente 2.
      ${FIG_EVAP}
      Os dados indicam que a água passou para o estado gasoso por`,
    opts: ['ebulição, favorecida pela maior área de contato com o ar.', 'evaporação, favorecida pela maior área de contato com o ar.', 'ebulição, favorecida pela temperatura mais alta do recipiente 1.', 'evaporação, favorecida pela temperatura mais alta do recipiente 1.', 'ebulição, favorecida pela menor pressão sobre o recipiente 1.'],
    ans: 1,
    hint: 'A 25 °C, a água está fervendo? E, se os dois recipientes estão na mesma sala, com a mesma massa de água, o que é diferente entre eles?',
    steps: [
      ['Qual vaporização', 'A 25 °C, muito abaixo do PE da água, não há ebulição. A água sai aos poucos, pela superfície: é <b>evaporação</b>.'],
      ['Lendo as curvas', 'Em 6 h, o recipiente 1 perdeu 60 g e o recipiente 2, só 10 g.'],
      ['O que explica', 'Temperatura, pressão e massa inicial são iguais. A diferença é a <b>área exposta ao ar</b>, maior no prato.<div class="eq"><span class="hl">evaporação, pela maior área</span></div>']
    ],
    alt: 'A evaporação acontece só na superfície do líquido: mais área, mais partículas conseguem escapar ao mesmo tempo. Por isso estender a roupa aberta seca mais rápido do que deixá-la embolada.',
    warn: erros([
      ['ebulição, pela maior área:', 'acertou o fator, mas a 25 °C a água não ferve; ela evapora.'],
      ['ebulição, temperatura mais alta:', 'a água não ferve a 25 °C, e os dois recipientes estão na mesma sala.'],
      ['evaporação, temperatura mais alta:', 'acertou o processo, mas a temperatura é a mesma nos dois recipientes.'],
      ['ebulição, menor pressão:', 'os dois estão sob a mesma pressão atmosférica, e não há ebulição a 25 °C.']
    ])
  },
  {
    nivel: 'avançado',
    mod: 'Inédita. Gelo menos denso que a água líquida (aula 01: gelo 0,92 g/mL) e o congelamento de lagos. H18/H21.',
    text: `Em regiões de inverno rigoroso, a superfície de lagos chega a congelar, mas peixes e outros organismos continuam vivos na água abaixo do gelo durante meses. O gelo tem densidade de cerca de 0,92 g/mL, e a água líquida, de cerca de 1,00 g/mL. Além disso, o gelo conduz mal o calor.
      A sobrevivência desses organismos é possível porque`,
    opts: ['o gelo, mais denso, afunda e protege o fundo do lago.', 'a água do fundo congela primeiro, por estar mais fria.', 'o gelo forma uma camada no fundo, isolando a água acima.', 'a água congela por inteiro, mas os peixes resistem ao gelo.', 'o gelo, menos denso, flutua e isola a água abaixo dele.'],
    ans: 4,
    hint: 'Compare as duas densidades do texto: onde o gelo fica, em cima ou embaixo? E qual é o efeito de uma camada que conduz mal o calor?',
    steps: [
      ['Onde fica o gelo', 'Gelo (0,92) é menos denso que a água líquida (1,00): ele flutua e forma uma camada na superfície.'],
      ['Isolamento', 'O gelo conduz mal o calor: a camada de cima dificulta a perda de energia da água de baixo, que continua líquida.'],
      ['Resposta', '<span class="hl">o gelo, menos denso, flutua e isola a água abaixo dele</span>']
    ],
    alt: 'Se o gelo fosse mais denso que a água, como acontece com a maioria dos sólidos em relação aos seus líquidos, ele afundaria, e o lago iria congelando de baixo para cima até ficar todo sólido. A água é uma exceção importante para a vida.',
    warn: erros([
      ['gelo mais denso:', 'inverteu as densidades do texto: 0,92 é menor que 1,00, então o gelo flutua.'],
      ['a água do fundo congela primeiro:', 'o gelo que se forma sobe; o congelamento fica na superfície.'],
      ['camada no fundo:', 'gelo menos denso não fica no fundo; e a água acima dele estaria exposta ao frio.'],
      ['congela por inteiro:', 'o lago não congela todo justamente porque o gelo de cima isola a água de baixo.']
    ])
  },
  {
    nivel: 'avançado',
    mod: 'Inédita. Inspirada no ENEM 2020 (derramamento de petróleo, aula 01). Óleo pesado com densidade hipotética entre a da água doce e a da água do mar (aula: 1,00 e 1,03). H18/H27.',
    text: `Barreiras flutuantes, que cercam a mancha, e equipamentos que recolhem o óleo da superfície são as técnicas mais usadas em derramamentos. Considere um tipo hipotético de óleo combustível pesado com densidade de 1,01 g/mL, que não se mistura com a água. A água doce de um rio tem densidade de cerca de 1,00 g/mL, e a água do mar, de cerca de 1,03 g/mL.
      Em um derramamento desse óleo, essas técnicas de contenção funcionam`,
    opts: ['no mar, mas falham no rio, onde o óleo afunda.', 'no rio, mas falham no mar, onde o óleo afunda.', 'nos dois ambientes, pois todo óleo flutua na água.', 'nos dois, pois o óleo não se mistura com a água.', 'em nenhum dos dois, pois o óleo afunda em ambos.'],
    ans: 0,
    hint: 'As técnicas só funcionam se o óleo ficar na superfície. Compare 1,01 g/mL com a densidade de cada tipo de água.',
    steps: [
      ['No mar', 'Óleo (1,01) menos denso que a água do mar (1,03): flutua. Barreiras e recolhimento na superfície funcionam.'],
      ['No rio', 'Óleo (1,01) mais denso que a água doce (1,00): afunda. A mancha vai para o fundo e as técnicas de superfície não alcançam o óleo.'],
      ['Resposta', '<span class="hl">no mar, mas falham no rio, onde o óleo afunda</span>']
    ],
    alt: 'Os sais dissolvidos aumentam a densidade da água do mar. Por isso é mais fácil boiar no mar que na piscina, e por isso um material com densidade intermediária pode boiar num e afundar no outro.',
    warn: erros([
      ['no rio, mas falham no mar:', 'inverteu as densidades das águas: a do mar, com sais, é a mais densa.'],
      ['todo óleo flutua:', 'generalizou "óleo é menos denso que a água"; este óleo pesado é mais denso que a água doce.'],
      ['o óleo não se mistura:', 'não se misturar não garante ficar em cima: no rio o óleo forma uma camada no fundo.'],
      ['afunda em ambos:', 'no mar, 1,01 é menor que 1,03: o óleo flutua.']
    ])
  },
  {
    nivel: 'avançado',
    mod: 'Inédita. Gráfico de PE da água × pressão (valores aproximados da literatura), combinando pressão externa e panela de pressão. H17/H21.',
    text: `Em um acampamento de pesquisa a cerca de 5 500 m de altitude, a pressão atmosférica é de aproximadamente 0,5 atm. Os pesquisadores usam uma panela de pressão cuja válvula mantém a pressão interna 1,0 atm acima da pressão do ambiente. O gráfico mostra, de forma aproximada, o ponto de ebulição da água em função da pressão.
      ${FIG_PRESSAO}
      No acampamento, a água fervendo dentro dessa panela de pressão está a cerca de`,
    opts: ['81 °C.', '100 °C.', '111 °C.', '120 °C.', '243 °C.'],
    ans: 2,
    hint: 'Primeiro descubra a pressão dentro da panela, somando o que a válvula acrescenta à pressão do lugar. Depois leia no gráfico.',
    steps: [
      ['Pressão dentro da panela', '<div class="eq">0,5 atm + 1,0 atm = 1,5 atm</div>'],
      ['Leitura no gráfico', 'Em 1,5 atm, a curva está em 111 °C.'],
      ['Resposta', '<span class="hl">111 °C</span>, acima até da água fervendo em panela aberta ao nível do mar.']
    ],
    alt: 'Note que a curva não é uma reta: dobrar a pressão de 1 para 2 atm não dobra o PE, só leva de 100 °C a 120 °C. Por isso não dá para usar proporção direta entre pressão e PE.',
    warn: erros([
      ['81 °C:', 'leu o PE na pressão do ambiente (0,5 atm), como se a panela estivesse aberta.'],
      ['100 °C:', 'usou só o acréscimo da válvula (1,0 atm) como se fosse a pressão total.'],
      ['120 °C:', 'somou o 1,0 atm da válvula à pressão do nível do mar (1 atm), e não à do acampamento.'],
      ['243 °C:', 'supôs proporção direta: pressão 3 vezes maior que a do lugar, temperatura 3 vezes maior (3 × 81).']
    ])
  },
  {
    nivel: 'avançado',
    mod: 'Inédita. PF como critério de pureza e identidade em controle de qualidade (aula 01: substância pura × mistura). PF do ácido acetilsalicílico ≈ 135 °C (literatura). H7/H24.',
    text: `Em uma indústria farmacêutica, cada lote de ácido acetilsalicílico (AAS) só é aprovado se o material for AAS puro. Sabe-se que o AAS puro funde a cerca de 135 °C, a temperatura constante, e que impurezas fazem a fusão começar abaixo desse valor e acontecer com a temperatura variando. Quatro lotes foram analisados.
      ${tabela(['Lote', 'Como ocorreu a fusão'], [['1', 'a 135 °C, temperatura constante'], ['2', 'entre 128 °C e 133 °C'], ['3', 'a 135 °C, temperatura constante'], ['4', 'a 131 °C, temperatura constante']], true)}
      Devem ser aprovados`,
    opts: ['os lotes 2 e 4.', 'os lotes 1, 2 e 3.', 'os lotes 1, 2, 3 e 4.', 'os lotes 1 e 3.', 'os lotes 1, 3 e 4.'],
    ans: 3,
    hint: 'São dois critérios juntos: a temperatura fica constante durante a fusão? E o valor é o do AAS?',
    steps: [
      ['Lote 2', 'Funde com a temperatura variando e abaixo de 135 °C: tem impurezas. Reprovado.'],
      ['Lote 4', 'Funde a temperatura constante, então parece puro, mas a 131 °C: é outra substância, não AAS. Reprovado.'],
      ['Lotes 1 e 3 e resposta', 'Fusão constante a 135 °C: AAS puro.<div class="eq"><span class="hl">os lotes 1 e 3</span></div>']
    ],
    alt: 'O PF responde a duas perguntas de uma vez: "é puro?" (patamar constante) e "é a substância certa?" (o valor do patamar). Um lote pode passar na primeira e falhar na segunda, como o lote 4.',
    warn: erros([
      ['2 e 4:', 'inverteu o critério, como se fundir abaixo de 135 °C indicasse maior pureza.'],
      ['1, 2 e 3:', 'aceitou o lote 2 por fundir perto de 135 °C, sem ver que a temperatura variou.'],
      ['1, 2, 3 e 4:', 'aprovou tudo, sem usar o PF como critério de pureza nem de identidade.'],
      ['1, 3 e 4:', 'olhou só se a temperatura ficou constante e esqueceu de conferir o valor de 135 °C.']
    ])
  }
];
