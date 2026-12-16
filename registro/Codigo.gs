/**
 * Registro das listas interativas (planilha da professora)
 *
 * NOVIDADE: as colunas das listas são AUTOMÁTICAS. A planilha lê o arquivo listas.json do app publicado
 * e cria/atualiza sozinha as colunas de cada lista (de hora em hora, e também quando você roda "configurar").
 * Lista nova no app = coluna nova na planilha, sem copiar nem colar nada.
 *
 * Como usar (uma única vez):
 *  1. Cole este código no editor do Apps Script da planilha (Extensões → Apps Script) e salve.
 *  2. Preencha URL_APP abaixo com o endereço do app (ex.: https://usuario.github.io/quimica-2serie/).
 *  3. No menu de funções, escolha "configurar" e clique em Executar (autorize quando pedir:
 *     "app não verificado" → Avançado → Acessar). Isso cria as abas e liga a atualização automática.
 *  4. Implantar → Nova implantação → Tipo: App da Web
 *       Executar como: Eu  ·  Quem pode acessar: Qualquer pessoa
 *     Copie a URL do App da Web (termina em /exec) e mande para o Claude.
 *
 * Abas criadas (a professora NÃO precisa digitar nada):
 *  - Resumo: por turma, quantos entraram no app, quantos concluíram cada lista e a média.
 *  - Turma XXX (uma por turma): se preenchem sozinhas com os alunos que entraram no app.
 *  - Chamada (opcional): colando os e-mails de cada turma, mostra quem ainda NÃO entrou.
 *  - Registros: uma linha por acesso diário e por lista concluída (preenchida pelo app).
 *
 * Domínio do e-mail, turmas e listas vêm do app (listas.json): não é preciso editar nada aqui depois do passo 2.
 * Pode rodar "configurar" de novo quando quiser: os registros e a chamada colada são mantidos.
 */

const URL_APP = 'https://proflavia.github.io/listas-quimica-enem/'; // endereço público do app, com a barra no fim

// Preenchidos sozinhos a partir do listas.json do app (não editar):
let DOMINIO = '', TURMAS = [], LISTAS = [], ROTULOS = {};
const rotulo = l => (ROTULOS[l[0]] || l[0]) + ' ' + l[1];
const PROPS = PropertiesService.getScriptProperties();

// Lê o catálogo guardado (o último que veio do app)
function carregarCatalogo() {
  const c = JSON.parse(PROPS.getProperty('catalogo') || 'null');
  if (!c) return false;
  DOMINIO = c.dominio; TURMAS = c.turmas;
  LISTAS = c.listas.map(l => [l.tema, l.lista]);
  ROTULOS = {}; c.listas.forEach(l => { ROTULOS[l.tema] = l.curto || l.tema; });
  return true;
}

// Busca o listas.json do app publicado. Devolve true se mudou desde a última vez.
function buscarCatalogo() {
  const url = URL_APP.replace(/\/?$/, '/') + 'listas.json?t=' + Date.now();
  const r = UrlFetchApp.fetch(url, { muteHttpExceptions: true, followRedirects: true });
  if (r.getResponseCode() !== 200) throw new Error('Não consegui ler ' + url + ' (código ' + r.getResponseCode() + '). Confira URL_APP e se o app já está publicado.');
  const c = JSON.parse(r.getContentText());
  if (!c.dominio || !Array.isArray(c.turmas) || !c.turmas.length || !Array.isArray(c.listas)) throw new Error('listas.json incompleto: falta domínio, turmas ou listas no app.');
  const novo = JSON.stringify({ dominio: c.dominio, turmas: c.turmas.map(String), listas: c.listas.map(l => ({ tema: l.tema, curto: l.curto, lista: l.lista })) });
  const mudou = novo !== PROPS.getProperty('catalogo');
  if (mudou) PROPS.setProperty('catalogo', novo);
  return mudou;
}

// Roda sozinha de hora em hora: se o app ganhou, perdeu ou renomeou lista, refaz as colunas.
function sincronizar() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) return;
  try {
    if (buscarCatalogo()) { carregarCatalogo(); montarAbas(); Logger.log('Colunas atualizadas: ' + LISTAS.length + ' listas.'); }
    else Logger.log('Nada mudou no app.');
  } finally { lock.releaseLock(); }
}

function ligarAtualizacaoAutomatica() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'sincronizar').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('sincronizar').timeBased().everyHours(1).create();
}

// Menu na planilha, para atualizar na hora sem abrir o editor
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Listas do app')
    .addItem('Atualizar colunas agora', 'sincronizar')
    .addItem('Refazer tudo (configurar)', 'configurar')
    .addToUi();
}

// Trava a coluna dos e-mails (abas de turma e Resumo) e as colunas de data e e-mail (Registros)
function travarColunas() {
  SpreadsheetApp.getActive().getSheets().forEach(sh => {
    const n = sh.getName();
    if (n.indexOf('Turma') === 0 || n === 'Resumo') sh.setFrozenColumns(1);
    if (n === 'Registros') sh.setFrozenColumns(2);
  });
}

const LINHAS = 80; // linhas preparadas por turma

const CABECALHO = ['Data e hora', 'E-mail', 'Turma', 'Evento', 'Tema', 'Lista', 'Acertos', 'Total',
  'Básico', 'Intermediário', 'Avançado', 'Questões erradas', 'Dicas usadas', 'Tempo ativo (min)', 'Dispositivo'];

const AZUL = '#492638', BRANCO = '#FFFFFF'; // cor do cabeçalho das abas (pode trocar pela cor do colégio)

// Separador de argumentos das fórmulas: ',' (planilha em inglês) ou ';' (planilha em português).
// O script descobre sozinho testando uma fórmula numa célula vazia.
let SEP = ',';
function descobrirSeparador(sh) {
  const c = sh.getRange('Z1');
  c.setFormula('=SUM(1,2)');
  SpreadsheetApp.flush();
  const ok = c.getValue() === 3;
  c.clearContent();
  SEP = ok ? ',' : ';';
}
// Troca as vírgulas das fórmulas por ';' só fora dos textos entre aspas (nome de tema pode ter vírgula: "Ácidos, bases e sais")
function F(f) {
  if (SEP === ',' || typeof f !== 'string' || f[0] !== '=') return f;
  let dentro = false, s = '';
  for (const ch of f) { if (ch === '"') dentro = !dentro; s += (!dentro && ch === ',') ? ';' : ch; }
  return s;
}

function configurar() {
  buscarCatalogo();
  carregarCatalogo();
  montarAbas();
  ligarAtualizacaoAutomatica();
  try { SpreadsheetApp.getUi().alert('Pronto: ' + TURMAS.length + ' turma(s) e ' + LISTAS.length + ' lista(s). As colunas se atualizam sozinhas de hora em hora.'); } catch (e) {}
}

function montarAbas() {
  const ss = SpreadsheetApp.getActive();

  // Registros (o app preenche; não mexer)
  const reg = ss.getSheetByName('Registros') || ss.insertSheet('Registros');
  reg.getRange(1, 1, 1, CABECALHO.length).setValues([CABECALHO])
    .setFontWeight('bold').setBackground(AZUL).setFontColor(BRANCO);
  reg.setFrozenRows(1);
  reg.getRange('A:A').setNumberFormat('dd/MM/yyyy HH:mm');
  descobrirSeparador(reg);

  TURMAS.forEach((t, i) => criarAbaTurma(ss, t, i + 1));
  criarChamada(ss, TURMAS.length + 1);
  criarResumo(ss);
  travarColunas();

  // Remove abas vazias que sobraram (planilha nova)
  ['Página1', 'Sheet1'].forEach(n => {
    const sh = ss.getSheetByName(n);
    if (sh && ss.getSheets().length > 1 && sh.getLastRow() === 0) ss.deleteSheet(sh);
  });
}

function nomeAba(t) { return 'Turma ' + t; }

function letra(n) { let s = ''; while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; }

function cabecalho(sh, titulos) {
  sh.getRange(1, 1, 1, titulos.length).setValues([titulos])
    .setFontWeight('bold').setBackground(AZUL).setFontColor(BRANCO).setWrap(true).setVerticalAlignment('middle');
  sh.setFrozenRows(1);
  sh.setRowHeight(1, 48);
}

// Colunas da aba de turma: A e-mail · B último acesso · C dias · D.. listas · depois tempo total
const COL_LISTA1 = 4;

function criarAbaTurma(ss, t, pos) {
  const nome = nomeAba(t);
  const tur = ss.getSheetByName(nome) || ss.insertSheet(nome, pos);
  tur.clear();
  tur.clearConditionalFormatRules();
  const titulos = ['E-mail do aluno (preenche sozinho)', 'Último acesso', 'Dias de acesso']
    .concat(LISTAS.map(l => rotulo(l) + ' (melhor resultado)'), ['Tempo ativo total (min)']);
  cabecalho(tur, titulos);

  tur.getRange('A2').setFormula(F(
    '=IFERROR(SORT(UNIQUE(FILTER(Registros!B2:B,TO_TEXT(Registros!C2:C)="' + t + '"))),"")'));

  const formulas = [];
  for (let r = 2; r <= LINHAS + 1; r++) {
    const a = 'A' + r;
    const linha = [
      '=IF(' + a + '="","",MAXIFS(Registros!A:A,Registros!B:B,' + a + '))',
      '=IF(' + a + '="","",COUNTIFS(Registros!B:B,' + a + ',Registros!D:D,"acesso"))'
    ];
    LISTAS.forEach(l => {
      const cond = 'Registros!B:B,' + a + ',Registros!E:E,"' + l[0] + '",Registros!F:F,"' + l[1] + '",Registros!D:D,"lista concluída"';
      linha.push('=IF(' + a + '="","",IF(COUNTIFS(' + cond + ')=0,"—",MAXIFS(Registros!G:G,' + cond + ')))');
    });
    linha.push('=IF(' + a + '="","",SUMIFS(Registros!N:N,Registros!B:B,' + a + '))');
    formulas.push(linha);
  }
  tur.getRange(2, 2, LINHAS, formulas[0].length).setFormulas(formulas.map(r => r.map(F)));
  tur.getRange(2, 2, LINHAS, 1).setNumberFormat('dd/MM/yyyy HH:mm');
  if (LISTAS.length) tur.getRange(2, COL_LISTA1, LINHAS, LISTAS.length).setNumberFormat('0"/10"'); // app sem listas ainda: pula
  tur.getRange(2, 2, LINHAS, formulas[0].length).setHorizontalAlignment('center');

  tur.setColumnWidth(1, 280); tur.setColumnWidths(2, formulas[0].length, 130);
  tur.getRange('A1').setNote('Esta aba se preenche sozinha com quem entrou no app escolhendo a turma ' + t + '. Não precisa digitar nada.');
}

// Chamada opcional: o professor cola de uma vez a coluna de e-mails de cada turma
function criarChamada(ss, pos) {
  const ch = ss.getSheetByName('Chamada') || ss.insertSheet('Chamada', pos);
  const titulos = [];
  TURMAS.forEach((t, i) => {
    titulos.push('Turma ' + t + ': cole os e-mails (opcional)', 'Situação');
    if (i < TURMAS.length - 1) titulos.push('');
  });
  cabecalho(ch, titulos);
  const regras = [];
  TURMAS.forEach((t, i) => {
    const colE = 1 + 3 * i, colS = colE + 1, le = letra(colE);
    const f = [];
    for (let r = 2; r <= LINHAS + 1; r++) {
      const a = le + r;
      f.push(['=IF(' + a + '="","",IF(COUNTIF(Registros!B:B,LOWER(TRIM(' + a + ')))=0,"Não entrou","Entrou"))']);
    }
    ch.getRange(2, colS, LINHAS, 1).setFormulas(f.map(r => r.map(F))).setHorizontalAlignment('center');
    ch.setColumnWidth(colE, 260); ch.setColumnWidth(colS, 110);
    if (i < TURMAS.length - 1) { ch.setColumnWidth(colS + 1, 24); ch.getRange(1, colS + 1).setBackground(BRANCO); }
    const faixa = ch.getRange(2, colS, LINHAS, 1);
    regras.push(
      SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('Não entrou')
        .setBackground('#FAE8E3').setFontColor('#B23A25').setBold(true).setRanges([faixa]).build(),
      SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('Entrou')
        .setBackground('#E2F2E8').setFontColor('#1B7A45').setRanges([faixa]).build());
  });
  ch.setConditionalFormatRules(regras);
  ch.getRange('A1').setNote('Opcional. Se tiver a lista de e-mails da turma (de outra planilha, do Classroom etc.), selecione a coluna inteira lá, copie e cole aqui de uma vez. A coluna Situação mostra quem ainda não entrou no app.');
}

function criarResumo(ss) {
  const res = ss.getSheetByName('Resumo') || ss.insertSheet('Resumo', 0);
  res.clear();
  const cab = ['Turma', 'Entraram no app', 'Na chamada', 'Ainda não entraram'];
  LISTAS.forEach(l => cab.push(rotulo(l) + ' · concluíram', rotulo(l) + ' · média'));
  cabecalho(res, cab);

  const linhas = TURMAS.map((t, i) => {
    const ab = "'" + nomeAba(t) + "'!";
    const le = letra(1 + 3 * i), ls = letra(2 + 3 * i);
    const l = [t, '=COUNTIF(' + ab + 'A2:A,"*@*")',
      '=COUNTIF(Chamada!' + le + '2:' + le + ',"*@*")',
      '=IF(COUNTIF(Chamada!' + le + '2:' + le + ',"*@*")=0,"cole a chamada",COUNTIF(Chamada!' + ls + '2:' + ls + ',"Não entrou"))'];
    LISTAS.forEach((_, k) => {
      const c = letra(COL_LISTA1 + k);
      l.push('=COUNT(' + ab + c + '2:' + c + ')', '=IFERROR(AVERAGE(' + ab + c + '2:' + c + '),"—")');
    });
    return l;
  });
  res.getRange(2, 1, linhas.length, cab.length).setValues(linhas.map(r => r.map(F))).setHorizontalAlignment('center');
  LISTAS.forEach((_, k) => res.getRange(2, 6 + 2 * k, linhas.length, 1).setNumberFormat('0.0"/10"'));
  res.setColumnWidths(1, cab.length, 130);
  const r0 = TURMAS.length + 3;
  res.getRange(r0, 1).setValue('Os nomes de quem entrou estão nas abas de cada turma. "Ainda não entraram" só aparece se você colar os e-mails na aba Chamada (opcional).')
    .setFontStyle('italic').setFontColor('#5B6670');
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(10000);
  try {
    if (!carregarCatalogo()) return saida({ ok: false, erro: 'planilha sem configurar' });
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const email = String(d.email || '').trim().toLowerCase();
    // dominio '*' = aceita qualquer e-mail (grupo de estudos); senão, só o domínio do app
    const padrao = DOMINIO === '*' ? /^[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/
      : new RegExp('^[a-z0-9._%+-]+@' + DOMINIO.toLowerCase().replace(/\./g, '\\.') + '$');
    if (!padrao.test(email)) return saida({ ok: false, erro: 'e-mail inválido' });

    const evento = ['acesso', 'lista concluída'].indexOf(d.evento) >= 0 ? d.evento : null;
    if (!evento) return saida({ ok: false, erro: 'evento inválido' });

    const turma = String(d.turma || '').trim();
    if (TURMAS.indexOf(turma) < 0) return saida({ ok: false, erro: 'turma inválida' });

    let quando = d.quando ? new Date(d.quando) : new Date();
    if (isNaN(quando.getTime()) || quando > new Date(Date.now() + 5 * 60000)) quando = new Date();

    const txt = v => { let s = String(v == null ? '' : v).slice(0, 120); return /^[=+\-@]/.test(s) ? "'" + s : s; };
    const num = v => (typeof v === 'number' && isFinite(v)) ? v : '';
    // Sempre texto: sem isso a planilha transforma "3/4" em data (3 de abril) e "5, 9" em número
    const sempreTexto = v => { const s = txt(v); return s === '' || s[0] === "'" ? s : "'" + s; };

    const reg = SpreadsheetApp.getActive().getSheetByName('Registros');
    reg.appendRow([
      quando, email, turma, evento,
      txt(d.tema), txt(d.lista), num(d.acertos), num(d.total),
      sempreTexto(d.basico), sempreTexto(d.intermediario), sempreTexto(d.avancado), sempreTexto(d.erradas),
      num(d.dicas), num(d.tempoMin), txt(d.dispositivo)
    ]);
    return saida({ ok: true });
  } catch (err) {
    return saida({ ok: false, erro: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Conserta, na aba Registros, as células de Básico/Intermediário/Avançado (colunas I, J e K)
// que a planilha transformou em data (ex.: "3/4" virou 03/04). Só mexe em células que estão como data;
// todo o resto fica como está. Pode rodar mais de uma vez sem problema.
function corrigirNiveis() {
  const ss = SpreadsheetApp.getActive(), reg = ss.getSheetByName('Registros');
  const n = reg.getLastRow() - 1; if (n < 1) return;
  const faixa = reg.getRange(2, 9, n, 3), v = faixa.getValues();
  const mesPrimeiro = /^en_US/.test(ss.getSpreadsheetLocale());
  let trocas = 0;
  const novos = v.map(linha => linha.map(c => {
    if (Object.prototype.toString.call(c) !== '[object Date]' || isNaN(c)) return c;
    const dia = Number(Utilities.formatDate(c, ss.getSpreadsheetTimeZone(), 'd')), mes = Number(Utilities.formatDate(c, ss.getSpreadsheetTimeZone(), 'M'));
    trocas++;
    return "'" + (mesPrimeiro ? mes + '/' + dia : dia + '/' + mes);
  }));
  if (trocas) faixa.setValues(novos);
  const msg = trocas ? trocas + ' célula(s) corrigida(s) nas colunas I, J e K.' : 'Nada a corrigir: nenhuma célula estava como data.';
  Logger.log(msg);
  try { SpreadsheetApp.getUi().alert(msg); } catch (e) {}
}

function doGet() {
  return saida({ ok: true, app: 'Registro das listas', listas: carregarCatalogo() ? LISTAS.length : 0 });
}

function saida(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
