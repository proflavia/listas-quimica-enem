/* ===== Tabela periódica simples (símbolo, número atômico, massa), flutuante, só nas telas das listas =====
   Massas: pesos atômicos padrão da IUPAC (CIAAW 2021), arredondados a 1 casa como nas provas.
   Entre parênteses: elemento sem isótopo estável (número de massa do isótopo mais estável).
   Cada linha: [Z, símbolo, nome, massa, tipo (m metal, a ametal; gases nobres entram como ametais, sem semimetais: Ge, Sb, Po metais; B, Si, As, Te ametais), linha, coluna] */
(function(){
  const EL = [[1,"H","Hidrogênio","1,0","a",1,1],[2,"He","Hélio","4,0","a",1,18],[3,"Li","Lítio","6,9","m",2,1],[4,"Be","Berílio","9,0","m",2,2],[5,"B","Boro","10,8","a",2,13],[6,"C","Carbono","12,0","a",2,14],[7,"N","Nitrogênio","14,0","a",2,15],[8,"O","Oxigênio","16,0","a",2,16],[9,"F","Flúor","19,0","a",2,17],[10,"Ne","Neônio","20,2","a",2,18],[11,"Na","Sódio","23,0","m",3,1],[12,"Mg","Magnésio","24,3","m",3,2],[13,"Al","Alumínio","27,0","m",3,13],[14,"Si","Silício","28,1","a",3,14],[15,"P","Fósforo","31,0","a",3,15],[16,"S","Enxofre","32,1","a",3,16],[17,"Cl","Cloro","35,5","a",3,17],[18,"Ar","Argônio","40,0","a",3,18],[19,"K","Potássio","39,1","m",4,1],[20,"Ca","Cálcio","40,1","m",4,2],[21,"Sc","Escândio","45,0","m",4,3],[22,"Ti","Titânio","47,9","m",4,4],[23,"V","Vanádio","50,9","m",4,5],[24,"Cr","Crômio","52,0","m",4,6],[25,"Mn","Manganês","54,9","m",4,7],[26,"Fe","Ferro","55,8","m",4,8],[27,"Co","Cobalto","58,9","m",4,9],[28,"Ni","Níquel","58,7","m",4,10],[29,"Cu","Cobre","63,5","m",4,11],[30,"Zn","Zinco","65,4","m",4,12],[31,"Ga","Gálio","69,7","m",4,13],[32,"Ge","Germânio","72,6","m",4,14],[33,"As","Arsênio","74,9","a",4,15],[34,"Se","Selênio","79,0","a",4,16],[35,"Br","Bromo","79,9","a",4,17],[36,"Kr","Criptônio","83,8","a",4,18],[37,"Rb","Rubídio","85,5","m",5,1],[38,"Sr","Estrôncio","87,6","m",5,2],[39,"Y","Ítrio","88,9","m",5,3],[40,"Zr","Zircônio","91,2","m",5,4],[41,"Nb","Nióbio","92,9","m",5,5],[42,"Mo","Molibdênio","96,0","m",5,6],[43,"Tc","Tecnécio","(98)","m",5,7],[44,"Ru","Rutênio","101,1","m",5,8],[45,"Rh","Ródio","102,9","m",5,9],[46,"Pd","Paládio","106,4","m",5,10],[47,"Ag","Prata","107,9","m",5,11],[48,"Cd","Cádmio","112,4","m",5,12],[49,"In","Índio","114,8","m",5,13],[50,"Sn","Estanho","118,7","m",5,14],[51,"Sb","Antimônio","121,8","m",5,15],[52,"Te","Telúrio","127,6","a",5,16],[53,"I","Iodo","126,9","a",5,17],[54,"Xe","Xenônio","131,3","a",5,18],[55,"Cs","Césio","132,9","m",6,1],[56,"Ba","Bário","137,3","m",6,2],[57,"La","Lantânio","138,9","m",9,3],[58,"Ce","Cério","140,1","m",9,4],[59,"Pr","Praseodímio","140,9","m",9,5],[60,"Nd","Neodímio","144,2","m",9,6],[61,"Pm","Promécio","(145)","m",9,7],[62,"Sm","Samário","150,4","m",9,8],[63,"Eu","Európio","152,0","m",9,9],[64,"Gd","Gadolínio","157,3","m",9,10],[65,"Tb","Térbio","158,9","m",9,11],[66,"Dy","Disprósio","162,5","m",9,12],[67,"Ho","Hólmio","164,9","m",9,13],[68,"Er","Érbio","167,3","m",9,14],[69,"Tm","Túlio","168,9","m",9,15],[70,"Yb","Itérbio","173,0","m",9,16],[71,"Lu","Lutécio","175,0","m",9,17],[72,"Hf","Háfnio","178,5","m",6,4],[73,"Ta","Tântalo","180,9","m",6,5],[74,"W","Tungstênio","183,8","m",6,6],[75,"Re","Rênio","186,2","m",6,7],[76,"Os","Ósmio","190,2","m",6,8],[77,"Ir","Irídio","192,2","m",6,9],[78,"Pt","Platina","195,1","m",6,10],[79,"Au","Ouro","197,0","m",6,11],[80,"Hg","Mercúrio","200,6","m",6,12],[81,"Tl","Tálio","204,4","m",6,13],[82,"Pb","Chumbo","207,2","m",6,14],[83,"Bi","Bismuto","209,0","m",6,15],[84,"Po","Polônio","(209)","m",6,16],[85,"At","Astato","(210)","a",6,17],[86,"Rn","Radônio","(222)","a",6,18],[87,"Fr","Frâncio","(223)","m",7,1],[88,"Ra","Rádio","(226)","m",7,2],[89,"Ac","Actínio","(227)","m",10,3],[90,"Th","Tório","232,0","m",10,4],[91,"Pa","Protactínio","231,0","m",10,5],[92,"U","Urânio","238,0","m",10,6],[93,"Np","Netúnio","(237)","m",10,7],[94,"Pu","Plutônio","(244)","m",10,8],[95,"Am","Amerício","(243)","m",10,9],[96,"Cm","Cúrio","(247)","m",10,10],[97,"Bk","Berquélio","(247)","m",10,11],[98,"Cf","Califórnio","(251)","m",10,12],[99,"Es","Einstênio","(252)","m",10,13],[100,"Fm","Férmio","(257)","m",10,14],[101,"Md","Mendelévio","(258)","m",10,15],[102,"No","Nobélio","(259)","m",10,16],[103,"Lr","Laurêncio","(262)","m",10,17],[104,"Rf","Rutherfórdio","(267)","m",7,4],[105,"Db","Dúbnio","(268)","m",7,5],[106,"Sg","Seabórgio","(269)","m",7,6],[107,"Bh","Bóhrio","(270)","m",7,7],[108,"Hs","Hássio","(269)","m",7,8],[109,"Mt","Meitnério","(278)","m",7,9],[110,"Ds","Darmstádio","(281)","m",7,10],[111,"Rg","Roentgênio","(282)","m",7,11],[112,"Cn","Copernício","(285)","m",7,12],[113,"Nh","Nihônio","(286)","m",7,13],[114,"Fl","Fleróvio","(289)","m",7,14],[115,"Mc","Moscóvio","(290)","m",7,15],[116,"Lv","Livermório","(293)","m",7,16],[117,"Ts","Tenesso","(294)","a",7,17],[118,"Og","Oganessônio","(294)","a",7,18]];
  const TIPO = { m: 'metal', a: 'ametal' };

  const fab = document.createElement('button');
  fab.className = 'calc-fab pt-fab'; fab.type = 'button'; fab.hidden = true;
  fab.setAttribute('aria-label', 'Abrir a tabela periódica'); fab.setAttribute('aria-expanded', 'false');
  fab.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="6" y="9.2" font-size="5.5" font-weight="700" fill="currentColor" font-family="Montserrat,sans-serif">1</text><text x="12.6" y="18" font-size="10.5" font-weight="800" text-anchor="middle" fill="currentColor" font-family="Archivo,Arial Black,sans-serif">H</text></svg>';

  /* Linha em escada entre metais e ametais: borda grossa à esquerda e/ou embaixo do ametal que encosta num metal */
  const em = {}; EL.forEach(e => em[e[5] + ',' + e[6]] = e);
  const borda = e => {
    if (e[4] !== 'a' || e[0] === 1) return '';
    const esq = em[e[5] + ',' + (e[6] - 1)], baixo = em[(e[5] + 1) + ',' + e[6]];
    return ((esq && esq[4] === 'm') || e[0] === 5 ? ' pt-bl' : '') + (baixo && baixo[4] === 'm' && e[5] < 7 ? ' pt-bb' : '');
  };
  /* Linhas da grade: 1 = números dos grupos; períodos 1–7 nas linhas 2–8; séries dos lantanídios e actinídios embaixo, cada uma com seu título */
  const LIN = r => r <= 7 ? r + 1 : r === 9 ? 11 : 13;
  const GRUPO = (g, lin) => '<div class="pt-g" style="grid-row:' + lin + ';grid-column:' + g + '">' + g + '</div>';
  const cel = e => '<button type="button" class="pt-el pt-' + e[4] + borda(e) + '" data-z="' + e[0] + '" style="grid-row:' + LIN(e[5]) + ';grid-column:' + e[6] + '" aria-label="' + e[2] + ', ' + e[1] + ', número atômico ' + e[0] + ', massa ' + e[3] + '">'
    + '<span class="pt-z">' + e[0] + '</span><b>' + e[1] + '</b><span class="pt-ma">' + e[3] + '</span></button>';
  const pn = document.createElement('div');
  pn.className = 'pt'; pn.hidden = true;
  pn.setAttribute('role', 'dialog'); pn.setAttribute('aria-label', 'Tabela periódica');
  pn.innerHTML = '<div class="calc-top"><span class="calc-tit">Tabela periódica</span><button type="button" class="calc-x" aria-label="Fechar a tabela periódica">×</button></div>'
    + '<div class="pt-info" aria-live="polite"></div>'
    + '<div class="pt-rolo"><div class="pt-grade">'
    + EL.map(cel).join('')
    + GRUPO(1, 1) + GRUPO(18, 1) + GRUPO(2, 2) + [13, 14, 15, 16, 17].map(g => GRUPO(g, 2)).join('') + [3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(g => GRUPO(g, 4)).join('')
    + '<div class="pt-vazio" style="grid-row:7;grid-column:3"><span>57-71</span>Série dos Lantanídios</div><div class="pt-vazio" style="grid-row:8;grid-column:3"><span>89-103</span>Série dos Actinídios</div>'
    + '<div class="pt-sep" style="grid-row:9;grid-column:1/-1"></div>'
    + '<div class="pt-serie" style="grid-row:10;grid-column:3/18">Série dos Lantanídios</div><div class="pt-serie" style="grid-row:12;grid-column:3/18">Série dos Actinídios</div>'
    + '<div class="pt-chave" style="grid-row:10/14;grid-column:1/3"><span class="pt-z">Número Atômico</span><b>Símbolo</b><span class="pt-ma">Massa Atômica</span><small>( ) Nº de massa do isótopo mais estável</small></div>'
    + '</div></div>'
    + '<div class="pt-leg"><span><i class="pt-esc"></i>À esquerda da linha grossa, metais; à direita, ametais. O hidrogênio (H) é ametal.</span></div>'
    + '<p class="pt-nota">Massas atômicas em u, referidas ao carbono-12, arredondadas (IUPAC). <span class="pt-gire">Arraste para o lado ou gire o celular para ver tudo.</span></p>';
  document.body.append(pn, fab);
  const $info = pn.querySelector('.pt-info');
  const dica = '<span class="pt-dica">Toque num elemento para ver o nome.</span>';

  function info(z){
    pn.querySelectorAll('.pt-el.sel').forEach(b => b.classList.remove('sel'));
    const e = EL[z - 1];
    if (!e){ $info.innerHTML = dica; return; }
    pn.querySelector('[data-z="' + z + '"]').classList.add('sel');
    $info.innerHTML = '<b class="pt-' + e[4] + '">' + e[1] + '</b><span><strong>' + e[2] + '</strong> · Z = ' + e[0] + ' · massa ' + e[3] + (e[3][0] === '(' ? ' (isótopo mais estável)' : ' u') + ' · ' + TIPO[e[4]] + '</span>';
  }
  pn.querySelector('.pt-grade').addEventListener('click', ev => { const b = ev.target.closest('[data-z]'); if (b) info(+b.dataset.z); });

  function abrir(sim){
    pn.hidden = !sim; fab.setAttribute('aria-expanded', String(sim));
    fab.classList.toggle('on', sim);
    fab.setAttribute('aria-label', sim ? 'Fechar a tabela periódica' : 'Abrir a tabela periódica');
    if (sim){ info(0); document.dispatchEvent(new CustomEvent('ferramenta', { detail: 'pt' })); }
  }
  document.addEventListener('ferramenta', ev => { if (ev.detail !== 'pt' && !pn.hidden) abrir(false); });
  fab.onclick = () => abrir(pn.hidden);
  pn.querySelector('.calc-x').onclick = () => { abrir(false); fab.focus(); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !pn.hidden){ abrir(false); fab.focus(); } });

  function naLista(){
    const p = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    const t = SITE.temas.find(x => x.id === p[0]);
    return !!(t && p[1] && t.listas.some(l => l.id === p[1])) && !precisaLogin();
  }
  function atualizar(){ const ok = naLista(); fab.hidden = !ok; if (!ok) abrir(false); }
  window.addEventListener('hashchange', atualizar);
  document.addEventListener('click', () => setTimeout(atualizar, 0));
  atualizar();
})();
