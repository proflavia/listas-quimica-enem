/* ===== Configuração do app: turma, temas e listas =====
   É o único arquivo que muda a cada lista nova (além do arquivo da lista em fonte/listas/).
   Para incluir uma lista: crie fonte/listas/<tema>-<n>.js com TOOLS_... e Q_... e acrescente um item em "listas" do tema.
   A planilha de registros se atualiza sozinha a partir daqui (via listas.json, gerado pelo montar.py). */
const SITE = {
  disciplina: 'Química',
  escola: 'Fórmula Química do ENEM',            // aparece no cabeçalho
  turma: 'Grupo de estudos',
  apelido: 'listas de química',          // título grande da tela inicial
  turmas: '',
  prof: 'Prof.ª Flávia',                  // aparece no cabeçalho e no aviso de privacidade ("... recebe o seu e-mail")
  prefixo: 'fqenem',                      // curto, sem espaço: separa o progresso deste app de outros apps no mesmo celular
  decoHome: 'vidraria',                 // desenho do cabeçalho da tela inicial: vidraria, molecula, tabela, capelo
  textoHome: 'Aqui ficam as listas de Química do grupo. Escolha um tema e depois a lista. Cada lista mostra uma questão por vez, do nível básico ao avançado, com dica e resolução detalhada logo depois de responder.',
  notaHome: 'Novas listas entram aqui ao longo do ano.',
  temas: [
    {
      id: 'organica', ico: 'C', nome: 'Química Orgânica', curto: 'Orgânica',
      cls: 'th-org', estilo: 'cadeia', deco: 'molecula',
      resumo: 'Funções, fórmulas, propriedades, isomeria e reações, do jeito que o ENEM cobra.',
      listas: [
        { id: 'lista-1', key: 'fqenem-organica-1-v1', num: 1,
          titulo: 'orgânica no enem',
          resumo: 'Fórmula em bastão, funções orgânicas, ponto de ebulição, isomeria, sabão, biodiesel e estequiometria.',
          intro: 'Do básico ao avançado, com estruturas, tabela e gráfico. Leia a figura com calma: em orgânica, a resposta quase sempre está nos detalhes da estrutura.',
          tools: TOOLS_ORG1, Q: Q_ORG1 },
        { id: 'lista-2', key: 'fqenem-organica-2-v1', num: 2,
          titulo: 'nomenclatura: hidrocarbonetos',
          resumo: 'Prefixo, infixo e sufixo; cadeias fechadas, aromáticas e ramificadas; regras de numeração.',
          intro: 'A lista mais tranquila de nomenclatura: comece por aqui. Na caixa de ferramentas estão os prefixos, os infixos e as regras de numeração.',
          tools: TOOLS_NOM1, Q: Q_NOM1 },
        { id: 'lista-3', key: 'fqenem-organica-3-v1', num: 3,
          titulo: 'nomenclatura: funções orgânicas',
          resumo: 'Álcool, aldeído, cetona, ácido, éster e amina: dar nome, montar a fórmula e comparar isômeros.',
          intro: 'Nomenclatura das funções, com numeração pelo grupo funcional e ésteres. Vale fazer depois da lista de hidrocarbonetos.',
          tools: TOOLS_NOM2, Q: Q_NOM2 }
      ]
    }
  ]
};

/* ===== Registro dos alunos (preencher ao publicar) ===== */
const CONFIG = {
  dominio: '*',                        // '*' = qualquer e-mail; ou só a parte depois do @ (ex.: aluno.escola.com.br); '' = sem identificação
  registro: '',                     // URL /exec do Apps Script da planilha (fica vazia até a planilha existir)
  turmas: ['Grupo de estudos']
};
