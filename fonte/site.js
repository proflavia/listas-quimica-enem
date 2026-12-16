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
  temas: []
};

/* ===== Registro dos alunos (preencher ao publicar) ===== */
const CONFIG = {
  dominio: '*',                        // '*' = qualquer e-mail; ou só a parte depois do @ (ex.: aluno.escola.com.br); '' = sem identificação
  registro: 'https://script.google.com/macros/s/AKfycbyG8OD_kfnBbOA53s_pmpX_cJyFUtByTY5CiykB2eQNPd4BWclH1di5TVir4fO4c-na/exec',                     // URL /exec do Apps Script da planilha (fica vazia até a planilha existir)
  turmas: ['Fórmula Química 2027']
};
