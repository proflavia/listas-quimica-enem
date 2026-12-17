# Monta as listas AVULSAS (fora do app): uma página HTML por lista, sem login e sem registro na planilha.
# Uso, na raiz do repositório:  python3 avulsas/fonte/montar_avulsas.py [--embutido PASTA]
#   sem opção: gera avulsas/<arquivo>.html usando ../fonts e ../icons do site (para o GitHub Pages)
#   --embutido PASTA: gera também cópias com fontes e logo embutidos (funcionam sozinhas, até offline)
# Usa o motor, o estilo e os helpers do app (fonte/), mas NÃO entra no index.html nem no listas.json.
import os, sys, json, glob, base64, re
A = os.path.dirname(os.path.abspath(__file__)) + '/'
R = os.path.abspath(A + '../../') + '/'
F = R + 'fonte/'
ler = lambda n: open(n, encoding='utf-8').read()
app = json.load(open(F + 'app.json', encoding='utf-8'))

# Cada lista: arquivo de saída, tema (id, nome, cor, desenho, trilha), lista (id, título, textos), variáveis JS
LISTAS = [
  dict(arq='estequiometria-1-basica', tema=('esteq', 'Estequiometria', 'mol', 'th-tab', 'bloco', 'molecula'),
       lista=('basica', 'estequiometria: nível básico', 'Massa molar, balanceamento e regra de três simples.',
              'Dez questões básicas para firmar a base: massa molar, balanceamento de equações e regra de três. Na caixa de ferramentas estão as massas atômicas.'),
       tools='TOOLS_EST', Q='Q_EST1', key='fqavulsa-esteq-1-v1'),
  dict(num=2, arq='estequiometria-2-intermediaria', tema=('esteq', 'Estequiometria', 'mol', 'th-tab', 'bloco', 'molecula'),
       lista=('intermediaria', 'estequiometria: nível intermediário', 'Massas molares com parênteses e hidratos, balanceamentos mais longos e cálculos com a equação.',
              'Dez questões intermediárias: duas etapas, leitura de gráfico e rótulos, proporções da equação balanceada. Faça depois da lista básica.'),
       tools='TOOLS_EST', Q='Q_EST2', key='fqavulsa-esteq-2-v1'),
  dict(arq='solucoes-1-basica', tema=('solucoes', 'Soluções', 'g/L', 'th-lab', 'onda', 'vidraria'),
       lista=('basica', 'soluções: nível básico', 'Densidade com proveta, concentração comum e concentração em mol/L.',
              'Dez questões básicas: densidade lida na proveta e na balança, concentração comum (g/L) e concentração em quantidade de matéria (mol/L).'),
       tools='TOOLS_SOL', Q='Q_SOL1', key='fqavulsa-sol-1-v1'),
  dict(num=2, arq='solucoes-2-intermediaria', tema=('solucoes', 'Soluções', 'g/L', 'th-lab', 'onda', 'vidraria'),
       lista=('intermediaria', 'soluções: nível intermediário', 'Densidade com tara e deslocamento de água, conversões entre g/L e mol/L, rótulos e gráficos.',
              'Dez questões intermediárias, com conversões de unidade e duas etapas. Faça depois da lista básica.'),
       tools='TOOLS_SOL', Q='Q_SOL2', key='fqavulsa-sol-2-v1'),
  dict(arq='funcoes-inorganicas-ph-1-basica', tema=('inorganicas', 'Funções inorgânicas e pH', 'pH', 'th-org', 'espectro', 'vidraria'),
       lista=('basica', 'funções inorgânicas e pH: nível básico', 'Ácidos, bases, sais e óxidos pela fórmula, escala de pH, chuva ácida, solos e oceanos.',
              'Dez questões básicas: reconhecer a função pela fórmula, ler a escala de pH e entender chuva ácida, correção de solos e acidificação dos oceanos.'),
       tools='TOOLS_INO', Q='Q_INO1', key='fqavulsa-ino-1-v1'),
  dict(num=2, arq='funcoes-inorganicas-ph-2-intermediaria', tema=('inorganicas', 'Funções inorgânicas e pH', 'pH', 'th-org', 'espectro', 'vidraria'),
       lista=('intermediaria', 'funções inorgânicas e pH: nível intermediário', 'Força de ácidos e bases, caráter de óxidos e sais, indicadores e o significado da escala de pH.',
              'Dez questões intermediárias: força de ácidos e bases, caráter ácido ou básico de óxidos e sais e contextos ambientais. Faça depois da lista básica.'),
       tools='TOOLS_INO', Q='Q_INO2', key='fqavulsa-ino-2-v1'),
  dict(arq='nox-oxidante-redutor-1-basica', tema=('nox', 'NOX e oxirredução', 'e⁻', 'th-eletr', 'raio', 'circuito'),
       lista=('basica', 'NOX e oxirredução: nível básico', 'Cálculo de NOX em substâncias e íons, oxidação × redução, agente oxidante e agente redutor.',
              'Dez questões básicas: calcular o NOX, reconhecer quem se oxida e quem se reduz e apontar o agente oxidante e o redutor. As regras do NOX estão na caixa de ferramentas.'),
       tools='TOOLS_NOX', Q='Q_NOX1', key='fqavulsa-nox-1-v1'),
  dict(num=2, arq='nox-oxidante-redutor-2-intermediaria', tema=('nox', 'NOX e oxirredução', 'e⁻', 'th-eletr', 'raio', 'circuito'),
       lista=('intermediaria', 'NOX e oxirredução: nível intermediário', 'NOX com vários átomos e em íons, peróxidos, elétrons transferidos, pilha, bafômetro e ciclos naturais.',
              'Dez questões intermediárias, com duas etapas e contextos do cotidiano e do ambiente. Faça depois da lista básica.'),
       tools='TOOLS_NOX', Q='Q_NOX2', key='fqavulsa-nox-2-v1'),
]

def b64(caminho, mime):
    return f"data:{mime};base64," + base64.b64encode(open(caminho, 'rb').read()).decode()

def montar(L, embutido):
    tid, tnome, tico, tcls, testilo, tdeco = L['tema']
    lid, ltit, lres, lintro = L['lista']
    nossos = [A + '0-figs-comuns.js'] + sorted(p for p in glob.glob(A + '*.js') if not p.endswith('0-figs-comuns.js'))
    site = f'''
const SITE = {{
  disciplina: 'Química', escola: 'Fórmula Química do ENEM', turma: 'Lista avulsa', apelido: {json.dumps(tnome, ensure_ascii=False)},
  turmas: '', prof: 'Prof.ª Flávia', prefixo: 'fqavulsa', decoHome: 'vidraria',
  textoHome: 'Lista avulsa de Química. Uma questão por vez, com dica e resolução detalhada logo depois de responder.',
  notaHome: '',
  temas: [{{ id: '{tid}', ico: {json.dumps(tico, ensure_ascii=False)}, nome: {json.dumps(tnome, ensure_ascii=False)}, curto: {json.dumps(tnome, ensure_ascii=False)},
    cls: '{tcls}', estilo: '{testilo}', deco: '{tdeco}', resumo: {json.dumps(lres, ensure_ascii=False)},
    listas: [{{ id: '{lid}', key: '{L['key']}', num: {L.get('num',1)}, titulo: {json.dumps(ltit, ensure_ascii=False)}, resumo: {json.dumps(lres, ensure_ascii=False)},
      intro: {json.dumps(lintro, ensure_ascii=False)}, tools: {L['tools']}, Q: {L['Q']} }}] }}]
}};
const CONFIG = {{ dominio: '', registro: '', turmas: [] }};
'''
    eng = ler(F + 'engine_app.js')
    eng = re.sub(r"\nif \('serviceWorker' in navigator[^\n]*", '\n', eng)  # sem app offline nas avulsas
    js = '\n'.join([ler(F + 'data.js')] + [ler(p) for p in nossos] + [site, eng, ler(F + 'calc.js')])
    js = f"if (!location.hash) location.hash = '#/{tid}/{lid}';\n" + js
    titulo = f"{ltit[0].upper() + ltit[1:]} · Fórmula Química do ENEM"
    if embutido:
        fav = b64(R + 'icons/favicon.png', 'image/png'); logo = b64(R + 'icons/logo-fq.png', 'image/png')
    else:
        fav = '../icons/favicon.png'; logo = '../icons/logo-fq.png'
    head = ler(F + 'head.html').replace('<title>Lista de Cinemática 9º Ano</title>', f'''<title>{titulo}</title>
<meta name="theme-color" content="{app['cor_principal']}">
<meta name="description" content="{lres}">
<link rel="icon" type="image/png" href="{fav}">''')
    for fn in re.findall(r'url\(fonts/([^)]+)\)', head):
        head = head.replace(f'url(fonts/{fn})', f"url({b64(R + 'fonts/' + fn, 'font/woff2')})" if embutido else f'url(../fonts/{fn})')
    head = head.replace('--sign:#1D4E89;', f"--sign:{app['cor_principal']};").replace('--sign:#2C63A8;', f"--sign:{app['cor_principal_escuro']};")
    head = head.replace('--lane:#F2B705;', f"--lane:{app['cor_destaque']};")
    body = f'''<div class="wrap">
<header class="plate"><div class="plate-deco" id="deco" aria-hidden="true"></div><div class="plate-inner"><img class="plate-logo" src="{logo}" alt="fórmula química" width="96" height="34"><div class="eyebrow" id="eyebrow"></div><h1 id="ptitle"></h1><p id="psub"></p></div></header>
<nav class="crumbs" id="crumbs" aria-label="Você está em" hidden></nav>
<main id="view" style="display:flex;flex-direction:column;gap:18px"></main>
</div>
'''
    return head + ler(F + 'extra.css') + '\n.erros b{white-space:normal}.opt{flex-wrap:wrap}\n</style>\n</head>\n<body>\n' + body + '<script>\n' + js + '\n</script>\n</body>\n</html>\n'

emb = sys.argv[sys.argv.index('--embutido') + 1] if '--embutido' in sys.argv else None
so = sys.argv[sys.argv.index('--so') + 1] if '--so' in sys.argv else None
for L in LISTAS:
    if so and so not in L['arq']: continue
    doc = montar(L, False)
    open(R + 'avulsas/' + L['arq'] + '.html', 'w', encoding='utf-8').write(doc)
    msg = f"avulsas/{L['arq']}.html ({len(doc)//1024} KB)"
    if emb:
        os.makedirs(emb, exist_ok=True)
        d2 = montar(L, True); open(os.path.join(emb, L['arq'] + '.html'), 'w', encoding='utf-8').write(d2)
        msg += f" · embutido {len(d2)//1024} KB"
    print(msg)
