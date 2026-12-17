# Monta o app a partir dos arquivos desta pasta. Uso (na raiz do repositório):  python3 fonte/montar.py
# Gera: index.html (o app), manifest.webmanifest (nome e cores do app instalado), listas.json (catálogo que a
# planilha lê sozinha para criar as colunas) e atualiza a VERSAO do sw.js (os celulares baixam a versão nova).
# Ordem do JavaScript: data.js → listas/*.js (ordem alfabética) → consulta.js (se existir) → site.js → engine_app.js → calc.js → ptab.js
import os, json, glob, hashlib, re, subprocess, sys
B = os.path.dirname(os.path.abspath(__file__)) + '/'
R = B + '../'
app = json.load(open(B + 'app.json', encoding='utf-8'))
ler = lambda n: open(n, encoding='utf-8').read()

listas = sorted(glob.glob(B + 'listas/*.js'))
ordem = [B + 'data.js'] + listas + ([B + 'consulta.js'] if os.path.exists(B + 'consulta.js') else []) + [B + 'site.js', B + 'engine_app.js', B + 'calc.js', B + 'ptab.js']
js = '\n'.join(ler(n) for n in ordem)

head = ler(B + 'head.html').replace('<title>Lista de Cinemática 9º Ano</title>', f'''<title>{app['titulo']}</title>
<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="{app['cor_principal']}">
<meta name="description" content="{app['descricao']}">
<link rel="icon" type="image/png" href="icons/favicon.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="{app['nome_curto']}">
<meta name="apple-mobile-web-app-status-bar-style" content="default">''')
# Cor principal do app (tela inicial e temas sem cor própria)
head = head.replace('--sign:#1D4E89;', f"--sign:{app['cor_principal']};").replace('--sign:#2C63A8;', f"--sign:{app['cor_principal_escuro']};")
head = head.replace('--lane:#F2B705;', f"--lane:{app['cor_destaque']};")
extra = ler(B + 'extra.css') + '''
.install{border-color:var(--sign)}
.install p{margin:0}
@media (display-mode: standalone){.wrap{padding-top:max(20px,env(safe-area-inset-top,0px))}}
'''
body = '''<div class="wrap">
<header class="plate"><div class="plate-deco" id="deco" aria-hidden="true"></div><div class="plate-inner"><img class="plate-logo" src="icons/logo-fq.png" alt="fórmula química" width="96" height="34"><div class="eyebrow" id="eyebrow"></div><h1 id="ptitle"></h1><p id="psub"></p></div></header>
<nav class="crumbs" id="crumbs" aria-label="Você está em" hidden></nav>
<main id="view" style="display:flex;flex-direction:column;gap:18px"></main>
</div>
'''
doc = head + extra + '\n</style>\n</head>\n<body>\n' + body + '<script>\n' + js + '\n</script>\n</body>\n</html>\n'
open(R + 'index.html', 'w', encoding='utf-8').write(doc)

# Catálogo para a planilha (avalia só dados e site.js, sem o motor)
cat_js = '\n'.join(ler(n) for n in [B + 'data.js'] + listas + [B + 'site.js']) + '''
const out = { disciplina: SITE.disciplina, escola: SITE.escola, turma: SITE.turma, dominio: CONFIG.dominio, turmas: CONFIG.turmas,
  listas: [] };
const ids = new Set(), keys = new Set();
SITE.temas.forEach(t => t.listas.forEach(l => {
  if (!Array.isArray(l.Q)) throw new Error('Lista sem questões (Q): ' + t.nome + ' / ' + l.titulo);
  const rota = t.id + '/' + l.id;
  if (ids.has(rota)) throw new Error('Endereço repetido: #/' + rota);
  if (keys.has(l.key)) throw new Error('key repetida: ' + l.key);
  if (/"/.test(t.nome + (t.curto || ''))) throw new Error('Nome de tema não pode ter aspas duplas: ' + t.nome);
  ids.add(rota); keys.add(l.key);
  out.listas.push({ tema: t.nome, curto: t.curto || t.nome, lista: 'Lista ' + l.num, titulo: l.titulo, rota: '#/' + rota, questoes: l.Q.length });
}));
process.stdout.write(JSON.stringify(out, null, 1));
'''
try:
    r = subprocess.run(['node', '-e', cat_js], capture_output=True, text=True, encoding='utf-8')
except FileNotFoundError:
    sys.exit('ERRO: precisa do Node.js para gerar o listas.json.')
if r.returncode:
    sys.exit('ERRO ao ler site.js e as listas:\n' + r.stderr[-1500:])
catalogo = json.loads(r.stdout)
open(R + 'listas.json', 'w', encoding='utf-8').write(json.dumps(catalogo, ensure_ascii=False, indent=1))

manifest = {
  "name": app['titulo'], "short_name": app['nome_curto'], "description": app['descricao'], "lang": "pt-BR",
  "start_url": "./", "scope": "./", "display": "standalone", "orientation": "any",
  "background_color": app['cor_fundo'], "theme_color": app['cor_principal'],
  "icons": [
    {"src": "icons/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any"},
    {"src": "icons/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any"},
    {"src": "icons/maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}]}
open(R + 'manifest.webmanifest', 'w', encoding='utf-8').write(json.dumps(manifest, ensure_ascii=False, indent=2))

# Versão do app offline: muda sozinha quando o conteúdo muda
sw = ler(R + 'sw.js')
h = hashlib.sha1((doc + json.dumps(manifest)).encode('utf-8')).hexdigest()[:8]
sw = re.sub(r"const VERSAO = '[^']*';", f"const VERSAO = 'app-{h}';", sw)
open(R + 'sw.js', 'w', encoding='utf-8').write(sw)

print(f"index.html: {len(doc)} caracteres · {len(catalogo['listas'])} lista(s) no listas.json · VERSAO app-{h}")
for l in catalogo['listas']:
    print(f"  {l['tema']} · {l['lista']} · {l['titulo']} ({l['questoes']} questões) {l['rota']}")
