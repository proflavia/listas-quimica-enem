# Gera os ícones do app (pasta icons/) com a cor principal do app.json: fundo colorido e um erlenmeyer branco.
# Uso (na raiz do repositório):  python3 fonte/icones.py   [precisa do Pillow: pip install pillow]
# Para outro desenho, troque a função desenho() mantendo tudo dentro do círculo central (área segura do Android).
import os, json
from PIL import Image, ImageDraw
B = os.path.dirname(os.path.abspath(__file__)) + '/'
app = json.load(open(B + 'app.json', encoding='utf-8'))
cor = app['cor_principal']; destaque = app['cor_destaque']
os.makedirs(B + '../icons', exist_ok=True)

def desenho(d, S, escala):
    # coordenadas em uma grade 100x100, centradas; escala < 1 encolhe para a área segura
    c = S / 2
    P = lambda x, y: (c + (x - 50) * S / 100 * escala, c + (y - 50) * S / 100 * escala)
    w = max(2, int(S * 0.045 * escala))
    frasco = [P(40, 18), P(40, 42), P(20, 80), P(22, 85), P(78, 85), P(80, 80), P(60, 42), P(60, 18)]
    liquido = [P(28.5, 64), P(71.5, 64), P(80, 80), P(78, 85), P(22, 85), P(20, 80)]
    d.polygon(liquido, fill=destaque)
    d.line(frasco, fill='white', width=w, joint='curve')
    d.line([P(34, 18), P(66, 18)], fill='white', width=w)
    for (x, y, r) in [(45, 55, 3.2), (55, 47, 2.4), (50, 34, 1.8)]:
        x0, y0 = P(x - r, y - r); x1, y1 = P(x + r, y + r)
        d.ellipse([x0, y0, x1, y1], outline='white', width=max(1, w // 2))

def icone(n, tam, escala, cantos):
    S = tam * 4
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    if cantos: d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=cor)
    else: d.rectangle([0, 0, S, S], fill=cor)
    desenho(d, S, escala)
    im.resize((tam, tam), Image.LANCZOS).save(B + '../icons/' + n)

icone('icon-192.png', 192, 0.86, True)
icone('icon-512.png', 512, 0.86, True)
icone('maskable-512.png', 512, 0.62, False)
icone('apple-touch-icon.png', 180, 0.80, False)
icone('favicon.png', 64, 0.95, True)
print('ícones gerados em icons/')
