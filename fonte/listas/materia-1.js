/* ---------- Propriedades da matéria · Lista 1 (só questões básicas, padrão ENEM) ---------- */
const Q_MAT1 = [
  {
    nivel: 'básico',
    mod: 'Inédita. Modelo de partículas dos estados físicos (aula 01, estados físicos). H17: relacionar informações em diferentes linguagens.',
    text: `Em um material didático, um professor representou a mesma substância em três estados físicos diferentes usando bolinhas para as partículas, sempre com a mesma quantidade de partículas, como mostram os modelos abaixo.
      ${FIG_PARTICULAS}
      Os modelos que representam a substância nos estados sólido, líquido e gasoso são, respectivamente,`,
    opts: ['2, 3 e 1.', '1, 2 e 3.', '2, 1 e 3.', '3, 2 e 1.', '3, 1 e 2.'],
    ans: 0,
    hint: 'Em qual estado as partículas ficam presas em posições fixas? E em qual elas ocupam todo o espaço disponível?',
    steps: [
      ['Sólido', 'Partículas muito próximas, organizadas e com posições fixas: é o <b>modelo 2</b>. Por isso o sólido tem forma e volume próprios.'],
      ['Líquido', 'Partículas próximas, mas desordenadas e livres para escorregar umas sobre as outras, no fundo do recipiente: <b>modelo 3</b>. Volume próprio, forma do recipiente.'],
      ['Gasoso e resposta', 'Partículas afastadas, espalhadas por todo o espaço: <b>modelo 1</b>.<div class="eq"><span class="hl">2, 3 e 1</span></div>']
    ],
    alt: 'Pense na energia: do sólido para o gás, as partículas ganham energia, se agitam mais e se afastam. Basta ordenar os quadros do mais "arrumado" para o mais "espalhado". Repare que os três quadros têm 12 partículas: mudar de estado não cria nem destrói partículas, só muda a distância e a organização entre elas.',
    warn: erros([
      ['1, 2 e 3:', 'seguiu só a numeração dos quadros, sem olhar como as partículas estão distribuídas.'],
      ['2, 1 e 3:', 'acertou o sólido, mas trocou líquido e gás: no líquido as partículas continuam próximas.'],
      ['3, 2 e 1:', 'achou que o líquido é o estado mais compacto e o sólido, o intermediário; no sólido as partículas são organizadas em fileiras.'],
      ['3, 1 e 2:', 'confundiu os três: as partículas espalhadas pelo quadro inteiro são do gás, não do líquido.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Inspirada em itens do ENEM que pedem o nome da mudança de estado num fenômeno do cotidiano. H17/H18.',
    text: `Depois de um banho quente, é comum o espelho do banheiro ficar embaçado, coberto por pequenas gotas de água, mesmo que nenhuma água tenha sido jogada nele.
      O embaçamento do espelho é causado pela`,
    opts: ['evaporação da água do espelho.', 'fusão do vapor de água no espelho.', 'condensação do vapor de água do ar.', 'sublimação da água sobre o espelho.', 'solidificação do vapor no espelho frio.'],
    ans: 2,
    hint: 'De onde vem a água que aparece no espelho, e em que estado ela estava antes de chegar lá?',
    steps: [
      ['De onde vem a água', 'O banho quente lança muito vapor de água no ar do banheiro.'],
      ['O que acontece no espelho', 'O espelho está mais frio que o vapor. Ao tocar nele, o vapor perde energia e passa para o estado líquido, formando gotículas.'],
      ['Resposta', 'Gás → líquido é a <span class="hl">condensação do vapor de água do ar</span>.']
    ],
    alt: 'O mesmo acontece na parte de fora de um copo com água gelada: as gotas não "atravessam" o vidro, vêm do vapor de água do ar que condensa na superfície fria.',
    warn: erros([
      ['evaporação:', 'é o caminho contrário (líquido → gás); ela acontece depois, quando o espelho desembaça.'],
      ['fusão:', 'fusão é sólido → líquido; não há sólido nessa situação.'],
      ['sublimação:', 'é a passagem direta entre sólido e gás, que não ocorre aqui: as gotas são líquidas.'],
      ['solidificação:', 'formaria gelo (líquido → sólido); no espelho aparecem gotas de água líquida.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Massa × volume e suas unidades (aula 01, massa e volume). H24: códigos da química para caracterizar materiais.',
    text: `Em uma aula sobre medidas, os estudantes anotaram a quantidade indicada na embalagem de cinco produtos.
      ${tabela(['Produto', 'Quantidade na embalagem'], [['creme dental', '90 g'], ['xampu', '350 mL'], ['arroz', '5 kg'], ['óleo de soja', '900 mL'], ['gás de cozinha', '13 kg']])}
      Os produtos cuja quantidade está expressa em unidade de volume são`,
    opts: ['arroz e gás de cozinha.', 'creme dental e xampu.', 'óleo de soja e arroz.', 'creme dental e gás de cozinha.', 'xampu e óleo de soja.'],
    ans: 4,
    hint: 'Quais unidades da tabela medem o espaço ocupado, e quais medem a quantidade de matéria?',
    steps: [
      ['Unidades de massa', 'g (grama) e kg (quilograma) medem a <b>massa</b>, a quantidade de matéria: creme dental, arroz e gás de cozinha.'],
      ['Unidades de volume', 'mL (mililitro) e L (litro) medem o <b>volume</b>, o espaço ocupado: xampu e óleo de soja.'],
      ['Resposta', '<span class="hl">xampu e óleo de soja</span>']
    ],
    alt: 'Produtos líquidos costumam vir em volume, porque são medidos em recipientes graduados. O gás de cozinha é exceção: dentro do botijão ele está comprimido e é vendido pela massa, conferida na balança.',
    warn: erros([
      ['arroz e gás de cozinha:', 'escolheu os produtos com as maiores quantidades; kg é unidade de massa.'],
      ['creme dental e xampu:', 'acertou o xampu, mas o creme dental vem em gramas, que é massa.'],
      ['óleo de soja e arroz:', 'acertou o óleo, mas o arroz vem em quilogramas, que é massa.'],
      ['creme dental e gás de cozinha:', 'trocou as grandezas: esses dois estão em unidades de massa (g e kg).']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Exemplo da aula 01 (Coca original afunda, Coca zero flutua): densidade como conceito, sem cálculo. H18.',
    text: `Em uma feira de ciências, duas latas fechadas de refrigerante, do mesmo tamanho e da mesma marca, foram colocadas em um tanque com água. Uma delas é da versão comum, com açúcar; a outra, da versão zero, sem açúcar. A figura mostra o resultado.
      ${FIG_LATAS}
      A lata 2, da versão comum, afundou porque, em comparação com a água, ela tem`,
    opts: ['maior volume, o que a torna mais pesada que a água.', 'menos gás dissolvido, que é o que faria a lata boiar.', 'menor massa e, por isso, maior volume.', 'maior massa no mesmo volume, sendo mais densa.', 'mais líquido dentro, sendo menos densa.'],
    ans: 3,
    hint: 'As duas latas têm o mesmo tamanho. O que o açúcar dissolvido muda: o volume da lata ou a massa dela?',
    steps: [
      ['O que muda entre as latas', 'As latas têm o mesmo volume. O açúcar dissolvido acrescenta massa à versão comum sem mudar o tamanho da lata.'],
      ['Densidade', 'Densidade relaciona massa e volume. Mesmo volume com mais massa significa <b>maior densidade</b>.'],
      ['Afunda ou flutua', 'O que é mais denso que a água afunda; o que é menos denso flutua.A lata comum tem <span class="hl">maior massa no mesmo volume</span>, sendo mais densa que a água.']
    ],
    alt: 'Não é o "peso" sozinho que decide: um navio de aço muito pesado flutua. O que conta é quanta massa há em cada pedaço de volume, comparada com a água.',
    warn: erros([
      ['maior volume:', 'as latas têm o mesmo tamanho; e volume maior, sozinho, não faz nada afundar.'],
      ['menos gás dissolvido:', 'as duas versões são gaseificadas; a diferença entre elas é o açúcar, que aumenta a massa.'],
      ['menor massa e maior volume:', 'isso deixaria a lata menos densa, e ela flutuaria.'],
      ['menos densa:', 'o que é menos denso que a água flutua; a lata 2 afundou, então é mais densa.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Decantação de água e óleo (aula 01: óleo menos denso em cima). H19: avaliar procedimentos das ciências.',
    text: `Em uma cozinha industrial, a água com óleo de soja usada para lavar panelas é colocada em um funil de decantação antes do descarte. Depois de alguns minutos em repouso, a mistura se separa em duas camadas, X e Y, como na figura.
      ${FIG_FUNIL}
      A camada X é formada por`,
    opts: ['óleo, que é menos denso que a água.', 'água, que é menos densa que o óleo.', 'óleo, que tem maior massa que a água.', 'água, que tem menor volume que o óleo.', 'óleo, que é mais denso que a água.'],
    ans: 0,
    hint: 'Num sistema em repouso, qual líquido sobe e fica por cima: o mais denso ou o menos denso?',
    steps: [
      ['Os dois líquidos', 'Água e óleo de soja não se misturam e, em repouso, se separam por densidade.'],
      ['Densidades da aula', 'óleo de soja: 0,91 g/mL · água: 1,00 g/mL. O menos denso fica em cima.'],
      ['Resposta', 'A camada X, em cima, é o <span class="hl">óleo, que é menos denso que a água</span>.']
    ],
    alt: 'Com a camada de cima já identificada, abrir a torneira escoa primeiro a água, que está embaixo. Fechando a torneira quando chega o óleo, as duas camadas ficam separadas.',
    warn: erros([
      ['água, menos densa que o óleo:', 'inverteu as densidades: a água (1,00 g/mL) é mais densa que o óleo (0,91 g/mL).'],
      ['óleo, com maior massa:', 'o que define a posição é a densidade, não a massa de cada camada.'],
      ['água, com menor volume:', 'o volume de cada camada depende de quanto líquido foi colocado; não explica quem fica em cima.'],
      ['óleo, mais denso:', 'acertou que o óleo está em cima, mas o líquido de cima é o menos denso.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. PF e PE da água e do etanol, valores da aula 01. H17: leitura de esquema.',
    text: `Um laboratório guarda, dentro de um congelador mantido a −18 °C, um frasco com água e outro com álcool etílico (etanol). As faixas de temperatura em que cada substância é sólida, líquida ou gasosa, à pressão de 1 atm, estão no esquema.
      ${FIG_FAIXAS}
      Dentro do congelador, a água e o etanol estão, respectivamente, nos estados`,
    opts: ['líquido e sólido.', 'sólido e sólido.', 'líquido e líquido.', 'gasoso e líquido.', 'sólido e líquido.'],
    ans: 4,
    hint: 'Marque −18 °C no esquema. Essa temperatura fica abaixo ou acima do ponto de fusão de cada substância?',
    steps: [
      ['Água', 'PF da água = 0 °C. Como −18 °C está abaixo de 0 °C, a água está <b>sólida</b> (gelo).'],
      ['Etanol', 'PF do etanol = −115 °C e PE = 78 °C. −18 °C está entre os dois: o etanol está <b>líquido</b>.'],
      ['Resposta', '<span class="hl">sólido e líquido</span>']
    ],
    alt: 'É por isso que uma garrafa de bebida alcoólica forte não congela no freezer de casa, enquanto a água vira gelo: o etanol só solidifica muito abaixo das temperaturas de um freezer.',
    warn: erros([
      ['líquido e sólido:', 'trocou as substâncias: quem congela a −18 °C é a água.'],
      ['sólido e sólido:', 'usou o PF da água (0 °C) também para o etanol, que só solidifica a −115 °C.'],
      ['líquido e líquido:', 'esqueceu que −18 °C está abaixo do PF da água.'],
      ['gasoso e líquido:', 'confundiu PF com PE: a água só ferve a 100 °C.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Tipos de vaporização (aula 01: evaporação lenta, ebulição rápida, calefação muito rápida). H17.',
    text: `Ao pingar algumas gotas de água em uma chapa de ferro muito quente, as gotas não espalham: ficam "dançando" sobre a chapa e desaparecem em poucos segundos, porque passam para o estado gasoso quase instantaneamente.
      O nome dessa forma de vaporização é`,
    opts: ['evaporação.', 'condensação.', 'calefação.', 'sublimação.', 'ebulição.'],
    ans: 2,
    hint: 'Existem três formas de vaporização, que se diferenciam pela rapidez. Qual delas acontece quando o líquido encontra uma superfície muito acima do seu ponto de ebulição?',
    steps: [
      ['É vaporização', 'A água passa do líquido para o gás: é uma vaporização.'],
      ['Qual tipo', 'Evaporação é lenta, na superfície, em qualquer temperatura. Ebulição é rápida, no líquido todo, no PE. Quando o líquido toca uma superfície muito mais quente que o PE, a vaporização é <b>muito rápida</b>.'],
      ['Resposta', '<span class="hl">calefação</span>']
    ],
    alt: 'A gota "dança" porque a parte de baixo vira vapor na hora e forma uma camada de gás que segura a gota por alguns instantes, longe do contato direto com a chapa.',
    warn: erros([
      ['evaporação:', 'é a vaporização lenta, como a da roupa no varal; aqui a água some em segundos.'],
      ['condensação:', 'é o caminho contrário, do gás para o líquido.'],
      ['sublimação:', 'é a passagem direta entre sólido e gás; a água estava líquida.'],
      ['ebulição:', 'é rápida, mas acontece no líquido todo, aquecido até o PE; numa chapa muito acima dele a vaporização é ainda mais brusca.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Escalas Celsius e Kelvin (aula 01: 0 °C = 273 K).',
    text: `O nitrogênio líquido é usado na conservação de células, de sêmen e de embriões em clínicas de reprodução assistida. À pressão de 1 atm, ele ferve a 77 K. Considere 0 °C = 273 K.
      Na escala Celsius, a temperatura de ebulição do nitrogênio é`,
    opts: ['−350 °C.', '−196 °C.', '−77 °C.', '196 °C.', '350 °C.'],
    ans: 1,
    hint: 'Uma variação de 1 K é igual a uma variação de 1 °C. Quantos kelvins 77 K está abaixo de 273 K?',
    steps: [
      ['Relação entre as escalas', 'As duas escalas têm o mesmo "tamanho" de grau; só o zero muda.<div class="eq">T(°C) = T(K) − 273</div>'],
      ['Conta', '<div class="eq">77 − 273 = −196</div>'],
      ['Resposta', '<span class="hl">−196 °C</span>']
    ],
    alt: 'Estimativa: 77 K é bem menos que 273 K (que é 0 °C), então o valor em Celsius tem de ser negativo, e bem abaixo de zero. Isso já descarta as positivas.',
    warn: erros([
      ['−350 °C:', 'somou 77 + 273 e pôs o sinal negativo; para passar de K para °C, subtrai-se 273.'],
      ['−77 °C:', 'só trocou o sinal do valor em kelvin, sem usar a relação entre as escalas.'],
      ['196 °C:', 'fez a conta ao contrário (273 − 77) e perdeu o sinal negativo.'],
      ['350 °C:', 'somou 273 em vez de subtrair; isso seria converter °C em K.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Ponto de ebulição × altitude (aula 01). H21: leis físicas e químicas para interpretar processos.',
    text: `Turistas que visitam La Paz, na Bolívia, a cerca de 3 600 m de altitude, costumam estranhar que o arroz e o feijão demorem bem mais para cozinhar em panela comum do que nas cidades litorâneas, mesmo com a água fervendo.
      Isso acontece porque, em grandes altitudes,`,
    opts: ['a água ferve acima de 100 °C, porque o ar é mais frio.', 'a água demora mais para ferver, porque há menos oxigênio.', 'a chama do fogão fica mais quente, pela pressão mais baixa.', 'a água ferve abaixo de 100 °C, pela menor pressão do ar.', 'a água ferve a 100 °C, mas evapora pela menor umidade.'],
    ans: 3,
    hint: 'Nas montanhas, a camada de ar acima de nós é menor. O que isso faz com a pressão atmosférica, e o que a pressão faz com o ponto de ebulição?',
    steps: [
      ['Altitude e pressão', 'Quanto maior a altitude, menor a pressão atmosférica.'],
      ['Pressão e PE', 'Com menos pressão "empurrando" a superfície do líquido, ele ferve a uma temperatura menor.'],
      ['Consequência', 'A água ferve a menos de 100 °C, então o alimento cozinha numa temperatura mais baixa e demora mais.<div class="eq"><span class="hl">ferve abaixo de 100 °C</span></div>']
    ],
    alt: 'Ferver não quer dizer "estar a 100 °C". A água ferve na temperatura em que consegue vencer a pressão do ambiente; ao nível do mar isso dá 100 °C, em La Paz dá perto de 88 °C.',
    warn: erros([
      ['ferve acima de 100 °C:', 'inverteu a relação: pressão menor faz o PE diminuir, e a temperatura do ar não muda o PE.'],
      ['demora mais para ferver:', 'o problema não é o tempo até ferver: a água fervendo está mais fria; e o oxigênio não entra no PE.'],
      ['a chama fica mais quente:', 'a chama não esquenta mais; e, se esquentasse, o cozimento seria mais rápido.'],
      ['ferve a 100 °C, mas evapora:', 'o PE muda com a pressão; a evaporação não explica o cozimento lento.']
    ])
  },
  {
    nivel: 'básico',
    mod: 'Inédita. Gelo × água líquida (aula 01: gelo 0,92 g/mL). Massa se conserva na mudança de estado. H18.',
    text: `Um cubo de gelo de 10 g foi colocado em um saquinho plástico bem fechado e deixado sobre a mesa até derreter totalmente. Sabe-se que o gelo flutua na água líquida, porque é menos denso que ela.
      Depois de derretido, a água líquida dentro do saquinho tem`,
    opts: ['massa menor que 10 g e volume menor que o do gelo.', '10 g de massa e volume menor que o do gelo.', '10 g de massa e volume igual ao do gelo.', '10 g de massa e volume maior que o do gelo.', 'massa maior que 10 g e volume igual ao do gelo.'],
    ans: 1,
    hint: 'O saquinho está fechado: alguma matéria entrou ou saiu? E, se o gelo é menos denso, a mesma massa ocupa mais ou menos espaço quando está sólida?',
    steps: [
      ['Massa', 'Nada entrou nem saiu do saquinho: a massa continua <b>10 g</b>. Mudança de estado não cria nem destrói matéria.'],
      ['Volume', 'O gelo é menos denso que a água líquida: a mesma massa ocupa <b>mais</b> volume como gelo. Ao derreter, o volume diminui.'],
      ['Resposta', '<span class="hl">10 g de massa e volume menor que o do gelo</span>']
    ],
    alt: 'É o motivo de uma garrafa cheia de água estourar no congelador: ao virar gelo, a água aumenta de volume. Ao derreter, acontece o contrário.',
    warn: erros([
      ['massa menor que 10 g:', 'achou que parte da matéria "some" ao derreter; num saquinho fechado, a massa se conserva.'],
      ['volume igual ao do gelo:', 'esqueceu que gelo e água líquida têm densidades diferentes.'],
      ['volume maior que o do gelo:', 'inverteu: a água se expande ao congelar, então diminui de volume ao derreter.'],
      ['massa maior que 10 g:', 'confundiu "mais denso" com "mais massa"; a massa não muda, o que muda é o volume.']
    ])
  }
];
