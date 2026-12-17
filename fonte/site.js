/* ===== Configuração do app: turma, temas e listas =====
   É o único arquivo que muda a cada lista nova (além do arquivo da lista em fonte/listas/).
   Para incluir uma lista: crie fonte/listas/<tema>-<n>.js com TOOLS_... e Q_... e acrescente um item em "listas" do tema.
   A planilha de registros se atualiza sozinha a partir daqui (via listas.json, gerado pelo montar.py). */
const SITE = {
  disciplina: 'Química',
  escola: 'Fórmula Química do ENEM',            // aparece no cabeçalho
  turma: 'Fórmula Química 2027',
  apelido: 'listas de química',          // título grande da tela inicial
  turmas: '',
  prof: 'Prof.ª Flávia',                  // aparece no cabeçalho e no aviso de privacidade ("... recebe o seu e-mail")
  prefixo: 'fqenem',                      // curto, sem espaço: separa o progresso deste app de outros apps no mesmo celular
  decoHome: 'vidraria',                 // desenho do cabeçalho da tela inicial: vidraria, molecula, tabela, capelo
  textoHome: 'Aqui ficam as listas de Química do grupo. Escolha um tema e depois a lista. Cada lista mostra uma questão por vez, do nível básico ao avançado, com dica e resolução detalhada logo depois de responder.',
  notaHome: 'Novas listas entram aqui ao longo do ano.',
  temas: [
    {
      id: 'materia', ico: 'M', nome: 'Propriedades da matéria', curto: 'Matéria',
      cls: 'th-lab', estilo: 'onda', deco: 'vidraria',
      resumo: 'Massa, volume, densidade, estados físicos, mudanças de estado, ponto de fusão e de ebulição.',
      listas: [
        { id: 'lista-1', key: 'fqenem-materia-1-v1', num: 1,
          titulo: 'matéria: nível básico',
          resumo: 'Modelos de partículas, nomes das mudanças de estado, massa × volume, afunda ou flutua, PF e PE.',
          intro: 'Dez questões básicas, para firmar a base. Na caixa de ferramentas estão as densidades e os PF e PE que você vai usar.',
          tools: TOOLS_MAT, Q: Q_MAT1 },
        { id: 'lista-2', key: 'fqenem-materia-2-v1', num: 2,
          titulo: 'matéria: nível intermediário',
          resumo: 'Curvas de aquecimento, comparação de densidades, separação por flutuação, pressão e ebulição.',
          intro: 'Dez questões intermediárias, com mais gráficos e comparações. Faça depois da lista básica.',
          tools: TOOLS_MAT, Q: Q_MAT2 },
        { id: 'lista-3', key: 'fqenem-materia-3-v1', num: 3,
          titulo: 'matéria: nível avançado',
          resumo: 'Escolha de materiais por PF e PE, testes de densidade, misturas azeotrópicas e controle de qualidade.',
          intro: 'Dez questões avançadas, que juntam duas ou mais ideias. Leia os dados com calma: quase sempre há duas condições ao mesmo tempo.',
          tools: TOOLS_MAT, Q: Q_MAT3 }
      ]
    }
  ]
};

/* ===== Registro dos alunos (preencher ao publicar) ===== */
const CONFIG = {
  dominio: '*',                        // '*' = qualquer e-mail; ou só a parte depois do @ (ex.: aluno.escola.com.br); '' = sem identificação
  registro: 'https://script.google.com/macros/s/AKfycbyG8OD_kfnBbOA53s_pmpX_cJyFUtByTY5CiykB2eQNPd4BWclH1di5TVir4fO4c-na/exec',                     // URL /exec do Apps Script da planilha (fica vazia até a planilha existir)
  turmas: ['Fórmula Química 2027']
};
