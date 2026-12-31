// Versão da IA. Sem este arquivo, a versão original continua funcionando.
{
const raiz = document.documentElement;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calmo = matchMedia('(prefers-reduced-motion: reduce)');
const ligada = () => raiz.classList.contains('ia');
// celular e tablet: menos pixels e menos quadros por segundo, com a mesma cara
const leve = matchMedia('(max-width: 760px), (pointer: coarse)').matches, toque = matchMedia('(pointer: coarse)');
const nitidez = teto => Math.min(devicePixelRatio || 1, leve ? teto : 2);
const limite = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

// peças que só existem na versão da IA
$('.home-img').insertAdjacentHTML('beforeend', '<div class="luz" aria-hidden="true"></div>');
$('.idiomas').insertAdjacentHTML('beforebegin', '<button id="voltar">Versão original</button>');
const [infancia, formado] = $$('.sobre p').map(p => p.textContent);
const camadas = [
  { nome: 'Interface', stacks: ['React', 'TypeScript'], fala: 'O que a pessoa vê, clica e espera que responda.' },
  { nome: 'APIs e serviços', stacks: ['C#', '.NET Core', 'Python'], fala: 'As regras, as integrações e um gateway de IA em Python.' },
  { nome: 'Dados', stacks: ['SQL Server', 'PostgreSQL', 'MySQL'], extras: ['Data Lake', 'Azure Storage'], fala: 'E Data Lake, Azure Storage e um pouco de MongoDB.' },
  { nome: 'Nuvem', stacks: ['AWS', 'Azure', 'GCP'], fala: 'A base que mantém o resto de pé.' }];
$('.sobre').insertAdjacentHTML('beforeend', `<div class="cenas"><i class="parada"></i><div class="palco">
  <div class="quadro"></div><h2 class="oculto">Eu sou o Victor</h2>
  <p>O da foto sou eu, criança, na capa de um dos meus álbuns favoritos: Hotel Diablo, do Machine Gun Kelly.</p><p>${formado}</p>
</div></div>
<div class="origem"><div class="palco">
  <canvas id="mundo" aria-hidden="true"></canvas>
  <div class="conto"><h3>Antes do primeiro emprego</h3><p>Tudo começou no Minecraft.</p><div class="detalhe">${infancia}</div>
    <button class="botao claro" id="servidor">Subir o servidor</button><div class="console" role="log" aria-label="Console do servidor"></div><small>Clique no mundo para colocar blocos.</small></div>
</div></div>
<div class="servicos"><div class="palco">
  <canvas id="rede" aria-hidden="true"></canvas>
  <div class="fala"><h3>Com o que eu trabalho</h3><p>Da tela ao banco de dados, passando por muitos microsserviços.</p>
    <div class="camadas">${camadas.map(c => `<button aria-pressed="false"><b>${c.nome}</b><span>${c.stacks.join(', ')}</span></button>`).join('')}</div>
    <div class="explica"></div><div class="outras">Antes: Blazor e rotinas em Python na Sentinela, NTSL e Delphi na Nelogica.</div>
    <button class="botao claro" id="derrubar">Derrubar um serviço</button><small id="estado" aria-live="polite">Clique em qualquer ponto da rede e ele cai.</small></div>
</div></div>`);
// o nome passa entre a cortina e o Victor: foto, letras e, por cima, a mesma foto recortada
$('.home-img').insertAdjacentHTML('beforeend', '<div class="letreiro" aria-hidden="true">' +
  [['Eu sou o', 'VIC', 'TOR', 16], ['Trabalho como', 'FULL', 'STACK', 9.5]].map(([antes, a, b, t]) =>
    `<div class="par" style="--t:${t}"><div><span><small>${antes}</small>${a}</span></div><div><span>${b}</span></div></div>`).join('') +
  '</div><div class="sombra"></div>');
// a foto vira duas camadas que se movem separadas: o fundo e, por cima, o Victor com a mesa
for (const t of [$('.home-img'), $('.quadro')]) {
  t.insertAdjacentHTML(t.matches('.quadro') ? 'afterbegin' : 'beforeend', '<img class="camada fundo" src="img/fundo.jpg" alt=""><img class="camada recorte" src="img/recorte.webp" alt="">');
}
$('.home-img').append($('.luz'));
$('.vestai').insertAdjacentHTML('beforeend', '<div class="arte"><canvas id="camisa" role="img" aria-label="Camiseta em 3D: arraste para girar, clique para trocar a estampa"></canvas></div>');
$('.vestai').insertAdjacentHTML('beforeend', '<div class="arte dica">Arraste a camiseta. Clique para trocar a estampa.</div>');
$('#formacao').insertAdjacentHTML('afterend', `<div class="folga">
  <canvas id="pista" aria-hidden="true"></canvas><input class="oculto" type="range" id="eixo" min="-100" max="100" value="0" step="10" aria-label="Volante: use as setas para dirigir">
  <div class="conto"><h3>Fora do código</h3><p>Jogo de tudo, e corrida é no volante.</p>
    <div class="detalhe">Também toco guitarra e violão, uso impressora 3D e mexo com hardware.</div><small>Passe o mouse ou o dedo de lado para dirigir. <b id="marcha"></b></small></div>
</div>`);
$('.contato .lista').insertAdjacentHTML('beforebegin', `<div class="conversa">
  <p>Oi, Victor! Sou <button data-i="0"></button> e queria falar sobre <button data-i="1"></button>. Podemos conversar <button data-i="2"></button>?</p>
  <div class="acoes"><a class="botao" id="enviar">Abrir no e-mail</a><button class="botao" id="copiar">Copiar mensagem</button><small id="aviso" aria-live="polite">Clique nas palavras em roxo para montar a sua.</small></div>
</div>`);
$('footer').insertAdjacentHTML('afterbegin', `<div class="fim"><img src="img/eu.jpg" alt="" loading="lazy">
  <strong>Foi isso!</strong><span>A base é do primeiro site que eu fiz, em 2022, inspirado no site do baterista Travis Barker. A versão original foi feita antes da IA, e esta, com IA. As ideias e as escolhas são minhas nas duas.</span>
  <button class="botao" id="fechar">Ver versão original</button></div>`);

/* ---------- a mensagem que se escreve clicando ---------- */
const opcoes = [
  ['do RH', 'dev também', 'da liderança técnica', 'só uma pessoa curiosa'],
  ['uma vaga', 'um projeto', 'o VestAI', 'Hotel Diablo'],
  ['esta semana', 'hoje', 'na semana que vem', 'quando der']];
const escolha = [0, 0, 0], palavras = $$('.conversa p button');
const palavra = i => T(opcoes[i][escolha[i]]);
const mensagem = () => `${T('Oi, Victor! Sou')} ${palavra(0)} ${T('e queria falar sobre')} ${palavra(1)}${T('. Podemos conversar')} ${palavra(2)}?`;
function escrever() {
  palavras.forEach((b, i) => { b.textContent = palavra(i); b.setAttribute('aria-label', b.textContent + T(', clique para trocar')); });
  $('#enviar').href = 'mailto:victorfiuza@icloud.com?subject=' + encodeURIComponent(T('Vi seu portfólio')) + '&body=' + encodeURIComponent(mensagem());
}
palavras.forEach((b, i) => b.addEventListener('click', () => {
  escolha[i] = (escolha[i] + 1) % 4; escrever();
  if (!calmo.matches) b.animate([{ transform: 'translateY(.3em) rotate(-3deg)' }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,1.8,.4,1)' });
}));
$('#copiar').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(mensagem()); $('#aviso').textContent = T('Copiada! É só colar no e-mail ou no LinkedIn.'); }
  catch { $('#aviso').textContent = T('Não deu para copiar daqui. Meu e-mail: victorfiuza@icloud.com'); }
});
escrever();

/* ---------- troca de versão ---------- */
const h1 = $('h1'), nome = h1.textContent;
function preparar(ia) {
  h1.textContent = nome;
  $('#trocar').textContent = T(ia ? 'Ver versão original' : 'Ver versão com IA');
  // na versão com IA o GitHub vem primeiro e a original fica como segunda opção
  const github = $('.versao a');
  $('#trocar')[ia ? 'before' : 'after'](github);
  github.classList.toggle('claro', !ia); $('#trocar').classList.toggle('claro', ia);
  if (!ia) return;
  h1.setAttribute('aria-label', nome);
  h1.innerHTML = nome.split(' ').map(w => `<span aria-hidden="true">${[...w].map(c => `<span>${c}</span>`).join('')}</span>`).join('');
  if (!calmo.matches) h1.querySelectorAll('span span').forEach((l, i) => l.animate(
    [{ transform: 'translateY(.9em) rotate(16deg)' }, { transform: 'none' }],
    { duration: 900, delay: 200 + i * 45, easing: 'cubic-bezier(.2,1.4,.4,1)', fill: 'backwards' }));
}
let trocando = false;
async function trocar(e) {
  if (trocando) return;
  trocando = true;
  const ia = !ligada(), b = e.currentTarget.getBoundingClientRect();
  const x = b.left + b.width / 2, y = b.top + b.height / 2;
  const muda = () => {
    // continua na mesma seção depois da troca
    const s = $$('section').filter(s => s.getBoundingClientRect().top < innerHeight * .4).pop() || $('section');
    raiz.classList.toggle('ia', ia);
    try { localStorage.setItem('versao', ia ? '2' : '1'); } catch {} // da próxima vez abre na que a pessoa escolheu
    preparar(ia);
    if (ia) medir();
    scrollTo({ top: s.id === 'home' ? 0 : s.getBoundingClientRect().top + scrollY - 70, behavior: 'instant' });
    ia ? ligar() : desligar();
    rolar();
  };
  if (document.startViewTransition && !calmo.matches) {
    try {
      const t = document.startViewTransition(muda);
      await t.ready;
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      raiz.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 1200, easing: 'cubic-bezier(.65,0,.25,1)', pseudoElement: '::view-transition-new(root)' });
      await t.finished;
    } catch {}
  } else muda();
  trocando = false;
}
$('#trocar').addEventListener('click', trocar);
$('#voltar').addEventListener('click', trocar);
$('#fechar').addEventListener('click', trocar);

/* ---------- formação: um brinquedo por linha ---------- */
const brinquedos = [
  [`<p>O TCC foi o VestAI, aquele da camiseta. Clique no capelo, ele já esperou bastante por isso.</p>
    <svg class="capelo" viewBox="0 0 330 220" role="button" tabindex="0" aria-label="Jogar o capelo para cima"><path d="M88 108v52c0 22 154 22 154 0v-52" fill="#3a3a3d"/><path d="M165 40 310 98 165 156 20 98Z" fill="#fff"/><path d="M165 98 268 112v58" fill="none" stroke="#ffb02e" stroke-width="5"/><path d="M258 168h20l5 34h-30Z" fill="#ffb02e"/><circle cx="165" cy="98" r="7" fill="#ffb02e"/></svg>`,
   d => { const c = d.querySelector('svg'); let n = 0; const joga = () => { n++; if (!calmo.matches) c.animate([{ transform: 'none', easing: 'cubic-bezier(.1,.7,.4,1)' }, { transform: `translateY(-210px) rotate(${n % 2 ? 200 : -200}deg)`, easing: 'cubic-bezier(.6,0,.9,.4)' }, { transform: `rotate(${n % 2 ? 360 : -360}deg)` }], 1150); };
     c.style.cursor = 'pointer'; c.addEventListener('click', joga); c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); joga(); } }); }],
  [`<div><p>Um modelo pode decorar em vez de aprender. Aumente a complexidade e olhe o erro com dados que ele nunca viu.</p>
    <label class="ajuste">Complexidade do modelo<input type="range" min="1" max="8" value="1"></label><button aria-pressed="false">Treinar com mais dados</button></div>
    <div class="modelo"><strong aria-live="polite"></strong><svg viewBox="0 0 480 190" role="img" aria-label="Curva do modelo passando pelos pontos de treino e pelos dados novos"><g class="novos"></g><g class="treino"></g><path fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>
    <div class="erros"><span><i class="cheio"></i>Erro no treino<b><u></u></b></span><span><i></i>Erro com dados novos<b><u></u></b></span></div></div>`,
   d => { // ajuste de curva de verdade: mínimos quadrados com polinômios de grau 1 a 8
     let semente = 11; const ruido = () => ((semente = semente * 16807 % 2147483647) / 2147483647 - .5) * .62;
     const real = x => Math.sin(x * 2.7) * .62 + x * .12, amostra = (n, desvio) => Array.from({ length: n }, (_, i) => { const x = -1 + 2 * (i + desvio) / (n - 1 + desvio * 2); return [x, real(x) + ruido()]; });
     const poucos = amostra(10, 0), muitos = amostra(70, 0), novos = amostra(14, .35);
     const base = (x, g) => { const t = [1, x]; for (let k = 2; k <= g; k++) t.push(2 * x * t[k - 1] - t[k - 2]); return t.slice(0, g + 1); };
     const treinar = (dados, g) => { const n = g + 1, M = Array.from({ length: n }, () => Array(n + 1).fill(0));
       for (const [x, y] of dados) { const b = base(x, g); for (let r = 0; r < n; r++) { for (let c = 0; c < n; c++) M[r][c] += b[r] * b[c]; M[r][n] += b[r] * y; } }
       for (let r = 0; r < n; r++) { let p = r; for (let k = r; k < n; k++) if (Math.abs(M[k][r]) > Math.abs(M[p][r])) p = k; [M[r], M[p]] = [M[p], M[r]];
         for (let k = 0; k < n; k++) if (k !== r) { const m = M[k][r] / M[r][r]; for (let c = r; c <= n; c++) M[k][c] -= m * M[r][c]; } }
       const w = M.map((l, r) => l[n] / l[r]); return x => base(x, g).reduce((s, b, k) => s + b * w[k], 0); };
     const erro = (f, dados) => Math.sqrt(dados.reduce((s, [x, y]) => s + (f(x) - y) ** 2, 0) / dados.length);
     const px = x => 240 + x * 226, py = y => 95 - y * 82, cadeia = d.querySelector('path'), alca = d.querySelector('input'), mais = d.querySelector('button'), us = d.querySelectorAll('.erros u');
     const bolinhas = (dados, r) => dados.map(([x, y]) => `<circle cx="${px(x).toFixed(1)}" cy="${py(y).toFixed(1)}" r="${r}"/>`).join('');
     d.querySelector('.novos').innerHTML = bolinhas(novos, 6);
     let ys = null, anda = 0;
     const desenhar = v => cadeia.setAttribute('d', 'M' + v.map((y, i) => px(-1 + i / 60).toFixed(1) + ' ' + Math.max(-20, Math.min(210, py(y))).toFixed(1)).join('L'));
     function mostrar() {
       const g = +alca.value, cheio = mais.getAttribute('aria-pressed') === 'true', dados = cheio ? muitos : poucos, f = treinar(dados, g), eT = erro(f, dados), eN = erro(f, novos);
       d.querySelector('.treino').innerHTML = bolinhas(dados, cheio ? 3.5 : 6);
       us[0].style.width = Math.min(100, eT / .55 * 100) + '%'; us[1].style.width = Math.min(100, eN / .55 * 100) + '%';
       d.querySelector('strong').textContent = T(g < 3 ? 'Underfitting: nem aprendeu.' : g < 5 ? 'No ponto: aprendeu o padrão.' : cheio ? 'Com mais dados, decorar ficou difícil.' : 'Overfitting: decorou o treino.');
       d.querySelector('.modelo').dataset.caso = g < 3 ? 'pouco' : g < 5 || cheio ? 'bom' : 'demais';
       const novo = Array.from({ length: 121 }, (_, i) => f(-1 + i / 60)), de = ys, t0 = performance.now(); cancelAnimationFrame(anda);
       if (!de || calmo.matches) return desenhar(ys = novo);
       const passo = t => { const k = Math.min(1, Math.max(0, (t - t0) / 420)), e = 1 - (1 - k) ** 3; desenhar(ys = de.map((y, i) => y + (novo[i] - y) * e)); if (k < 1) anda = requestAnimationFrame(passo); }; anda = requestAnimationFrame(passo);
     }
     alca.addEventListener('input', mostrar);
     mais.addEventListener('click', () => { const on = mais.getAttribute('aria-pressed') !== 'true'; mais.setAttribute('aria-pressed', on); mais.textContent = T(on ? 'Voltar a poucos dados' : 'Treinar com mais dados'); mostrar(); });
     mostrar(); }],
  [`<p>Classe, objeto e método, com um exemplo que se comporta como o original. Dica: ele não programa sem café.</p>
    <div class="codigo">var victor = new Dev();<div aria-live="polite"></div><div class="botoes" style="min-height:0"><button>victor.TomarCafe()</button><button>victor.Codar()</button><button>victor.AbrirOPc()</button></div></div>`,
   d => { const o = d.querySelector('[aria-live]'), b = d.querySelectorAll('button'), linhas = []; let cafe = 0, pc = false;
     const diz = t => { linhas.push(t); o.replaceChildren(...linhas.slice(-3).map(l => { const p = document.createElement('div'); p.style.cssText = 'min-height:0;margin:0'; p.textContent = l; return p; })); };
     diz(T('// clique em um método'));
     b[0].addEventListener('click', () => diz(T('cafés: ') + ++cafe + (cafe > 4 ? T(' // tremendo') : '')));
     b[1].addEventListener('click', () => diz(T(cafe ? (cafe--, 'compilou de primeira. suspeito.') : 'throw new SemCafeException();')));
     b[2].addEventListener('click', () => { pc = !pc; diz(T(pc ? 'aberto, sem necessidade' : 'fechado. sobrou um parafuso.')); }); }],
  [`<p>Esta é a cifra de César: bonita, antiga e fácil de quebrar. Mude a chave e veja. Só não use na sua senha.</p>
    <div class="cifra"><output id="cifrado"></output><label>Mensagem<input type="text" id="recado" maxlength="26" value="hotel diablo" autocomplete="off" spellcheck="false"></label><label>Chave<input type="range" id="chave" min="0" max="25" value="13"></label></div>`,
   d => { const t = d.querySelector('#recado'), k = d.querySelector('#chave'), o = d.querySelector('output');
     const faz = () => o.textContent = t.value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[a-z]/g, l => String.fromCharCode((l.charCodeAt(0) - 97 + +k.value) % 26 + 97)) || '…';
     t.addEventListener('input', faz); k.addEventListener('input', faz); faz(); }],
  [`<p>Todo mundo começa piscando um LED. Aperte o botão da placa: o meu pisca VICTOR em código Morse.</p>
    <svg class="placa" viewBox="0 0 480 300" role="button" tabindex="0" aria-pressed="false" aria-label="Ligar o LED da placa"><rect x="30" y="20" width="430" height="262" rx="16" fill="#12808c"/><rect x="8" y="52" width="92" height="66" rx="4" fill="#c9ccd1"/><rect x="14" y="206" width="78" height="50" rx="5" fill="#161617"/><g fill="#161617"><rect x="150" y="32" width="286" height="22" rx="3"/><rect x="190" y="248" width="246" height="22" rx="3"/><rect x="236" y="164" width="196" height="50" rx="4"/></g><g stroke="#c9ccd1" stroke-width="5" stroke-dasharray="5 9"><path d="M246 160h178M246 218h178"/></g><g stroke="#5e5e63" stroke-width="7" stroke-dasharray="7 9"><path d="M158 43h270M198 259h230"/></g><circle class="brilho" cx="196" cy="100" r="46" fill="#ff6a4d55"/><rect class="luz" x="184" y="92" width="24" height="16" rx="3"/><text x="220" y="107" font-size="17" fill="#fff" font-family="monospace">13</text><rect x="352" y="80" width="56" height="56" rx="8" fill="#c9ccd1"/><circle cx="380" cy="108" r="18" fill="#d8352a"/></svg>`,
   d => { const p = d.querySelector('svg'), morse = '...- .. -.-. - --- .-.'; let liga = 0;
     const espera = ms => new Promise(r => setTimeout(r, ms));
     async function aperta() { const eu = ++liga, on = p.getAttribute('aria-pressed') !== 'true'; p.setAttribute('aria-pressed', on); p.classList.toggle('acesa', on && calmo.matches);
       while (on && eu === liga && !calmo.matches) { for (const s of morse) { if (eu !== liga) return; if (s === ' ') { await espera(420); continue; } p.classList.add('acesa'); await espera(s === '-' ? 560 : 200); if (eu !== liga) return; p.classList.remove('acesa'); await espera(200); } await espera(1300); } }
     p.style.cursor = 'pointer'; p.addEventListener('click', aperta); p.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); aperta(); } }); }]];
$$('.certificacoes .lista li').forEach((li, i) => {
  if (!brinquedos[i]) return;
  const nome = li.querySelector('b').textContent;
  li.insertAdjacentHTML('beforeend', `<button class="abrir" aria-expanded="false" aria-label="${nome}"></button><div class="brinquedo"><div><div class="dentro">${brinquedos[i][0]}</div></div></div>`);
  brinquedos[i][1](li.querySelector('.dentro'));
  li.querySelector('.abrir').addEventListener('click', () => abrirLinha(li.classList.contains('aberta') ? null : li));
});
function abrirLinha(qual) {
  $$('.certificacoes .lista li').forEach(li => { li.classList.toggle('aberta', li === qual); li.querySelector('.abrir')?.setAttribute('aria-expanded', li === qual); });
}
abrirLinha($('.certificacoes .lista li'));
function medir() {
  raiz.style.setProperty('--sobre', innerWidth > 760 ? $('.sobre').offsetHeight + 'px' : '0px');
  $$('.certificacoes .lista li').forEach(li => { const b = li.querySelector('b'), s = li.querySelector('span'); li.style.setProperty('--linha-alta', Math.max(b.offsetTop + b.offsetHeight, s.offsetTop + s.offsetHeight) + 'px'); });
}
new ResizeObserver(() => { if (ligada()) { medir(); rolar(); } }).observe($('.sobre'));

/* ---------- o que acompanha a rolagem ---------- */
const foto = $('.home-img'), cenario = $('.quadro'), pares = $$('.par'), legendas = $$('.cenas p');
const suave = x => { x = limite(x); return x * x * (3 - 2 * x); };
// cada palavra sai de trás da cabeça e vai embora pelos lados quando a próxima chega
const horas = [.35, 1.05, 1.6];
let montada = 0;
// a rolagem só diz aonde chegar; quem anda até lá, devagar e sempre, é o moverFoto
const alvo = { abre: 0, zoom: 0, escuro: 0, x: [1, 1] }, vivo = { abre: 0, zoom: 0, escuro: 0, x: [1, 1], mx: 0, my: 0 };
let mouseX = 0, mouseY = 0;
function moverFoto(t, dt) {
  const v = innerHeight, largo = innerWidth > 760, tela = largo ? foto : cenario;
  if ($('.origem').getBoundingClientRect().top < -v * .9) return;
  const perto = (a, b, ritmo) => calmo.matches || Math.abs(b - a) < .0004 ? b : a + (b - a) * (1 - Math.exp(-dt * ritmo));
  vivo.abre = perto(vivo.abre, alvo.abre, 7); vivo.zoom = perto(vivo.zoom, alvo.zoom, 3.5); vivo.escuro = perto(vivo.escuro, alvo.escuro, 7);
  vivo.mx = perto(vivo.mx, mouseX, 3); vivo.my = perto(vivo.my, mouseY, 3);
  // balanço: o fundo vai para um lado e o Victor para o outro, com mais força na tela inicial
  const forca = calmo.matches ? 0 : 1 - vivo.abre * .6, px = Math.sin(t / 1.9), py = Math.sin(t / 2.7 + 1), ar = (Math.sin(t / 2.3) + 1) / 2;
  const por = (caixa, L, x, y) => {
    const e = L / 900 * forca, poe = (img, z, dx, dy) => {
      const l = L * z;
      img.style.transform = `translate3d(${x - (l - L) * .53 + dx * e}px, ${y - (l - L) * .45 + dy * e}px, 0) scale(${l / 1254})`;
    };
    const cena = 1 + .07 * vivo.zoom;
    poe(caixa.querySelector('.fundo'), cena * 1.075, -px * 15 - vivo.mx * 14, -py * 7 - vivo.my * 8);
    poe(caixa.querySelector('.recorte'), cena * (1.035 + ar * .03 * forca), px * 8 + vivo.mx * 5, py * 4 + vivo.my * 3);
  };
  const mistura = (a, b) => a + (b - a) * vivo.abre;
  if (largo) { // da metade direita até a tela toda, sem mudar o tamanho de nada na página
    const w = foto.clientWidth, meia = Math.max(w / 2, v), cheia = Math.max(w, v);
    por(foto, mistura(meia, cheia), mistura(w / 2 + (w / 2 - meia) / 2, (w - cheia) / 2), mistura((v - meia) * .22, (v - cheia) * .22));
    foto.style.setProperty('--abre', vivo.abre);
  } else {
    const w = foto.clientWidth, h = foto.clientHeight, L = Math.max(w, h);
    if (scrollY < h) por(foto, L, (w - L) / 2, (h - L) * .22);
    const H = Math.max(w, v);
    if (naTela(cenario)) por(cenario, H, (w - H) * .55, v * .08);
  }
  tela.style.setProperty('--escuro', vivo.escuro);
  pares.forEach((p, i) => {
    // o nome espera a foto terminar de abrir para sair de trás da cabeça
    const espera = i || !largo ? 0 : 1 - suave((vivo.abre - .8) / .18);
    let destino = espera ? Math.max(alvo.x[i], espera) : alvo.x[i];
    // e cada palavra só entra quando a anterior já abriu espaço
    if (!calmo.matches && Math.abs(destino) < .5 && Math.abs(vivo.x[i]) >= .5 && vivo.x.some((o, k) => k !== i && Math.abs(o) < .5)) destino = vivo.x[i];
    const x = vivo.x[i] = perto(vivo.x[i], destino, Math.abs(destino) < .5 ? 4.5 : 6), some = Math.abs(x) > .985, [a, b] = p.querySelectorAll('span');
    p.style.visibility = some ? 'hidden' : 'visible';
    if (some) return;
    a.style.transform = `translate3d(${x * 53}vw, 0, 0)`; b.style.transform = `translate3d(${x * -47}vw, 0, 0)`;
    p.style.opacity = 1 - Math.max(0, Math.abs(x) - .45) / .55;
  });
}
function cenas(v) {
  const c = $('.cenas').getBoundingClientRect(), q = (v - c.top) / v;
  const cena = +(q >= horas[1] + .12);
  const tela = innerWidth > 760 ? foto : cenario;
  if (!tela.contains(pares[0]) || !tela.querySelector('.fundo + .letreiro')) { // no celular a cena tem a própria foto
    tela.querySelector('.fundo').after($('.letreiro'));
    tela.querySelector('.recorte').after($('.sombra'));
  }
  tela.classList.toggle('em-cena', q > .05);
  // com a tela em pé as palavras ocupam o mesmo lugar: uma sai antes de a outra entrar
  const emPe = innerWidth <= innerHeight, dura = emPe ? .2 : .36;
  legendas.forEach((p, i) => p.classList.toggle('vez', i === cena));
  pares.forEach((p, i) => {
    let x = 1 - suave((q - horas[i] - (emPe ? .2 : 0)) / dura) - suave((q - horas[i + 1]) / dura);
    alvo.x[i] = calmo.matches ? (i === cena ? 0 : 1) : x;
  });
  alvo.zoom = calmo.matches ? 0 : limite(q / 2.05);
  alvo.escuro = suave((v * 1.3 - c.bottom) / (v * .65));
  const s = $('.servicos').getBoundingClientRect();
  montada = calmo.matches ? 1 : limite((v * .85 - s.top) / (v * .8));
}
let ultimoY = 0, descendo = false;
function rolar() {
  if (!ligada()) return $$('.navlist a').forEach(a => a.removeAttribute('aria-current'));
  const v = innerHeight, k = limite(scrollY / (v * .55));
  alvo.abre = calmo.matches ? +(k === 1) : k * k * (3 - 2 * k);
  cenas(v);
  const fim = $('.fim').getBoundingClientRect();
  // o menu sai da frente na descida e volta assim que a pessoa sobe
  if (Math.abs(scrollY - ultimoY) > 6) { descendo = scrollY > ultimoY; ultimoY = scrollY; }
  const menu = $('header');
  menu.classList.toggle('some', descendo && scrollY > v * .3 && !menu.classList.contains('aberto'));
  $('#voltar').classList.toggle('visivel', scrollY > v * .3);
  if (fim.top < v) $('.fim').style.setProperty('--sem-cor', limite((v * .55 - fim.top) / (v * .5)));

  const atual = $$('section').filter(s => s.getBoundingClientRect().top < v * .45).pop();
  $$('.navlist a').forEach(a => a.hash === '#' + atual.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
}
addEventListener('scroll', rolar, { passive: true });
/* ---------- a página completa o caminho até a próxima cena ---------- */
// Só na descida, e só se o trecho atual já coube na tela ou já foi lido até o fim.
// Cada parada: [quanto falta até ela, a partir de quanto ela puxa], em pixels.
function paradas() {
  const v = innerHeight, largo = innerWidth > 760, R = s => (s.at ? $(s) : s).getBoundingClientRect();
  const cena = R('.cenas').top, exp = R('#experiencia').top, itens = $$('.empregos > li'), cabe = itens.map(li => R(li).height <= v * 1.02), visto = y => y <= v * 1.03;
  // mostra o fim do conteúdo sem passar do título
  const encaixe = (secao, fim) => limite(fim - v + 30, R(secao).top, Math.max(R(secao).top, R(secao + ' .heading').top - 24));
  const lista = [
    [cena - v * .03, v * (largo ? 1.6 : .6)],
    [cena + v * .5, v * .6],
    [R('.origem').top, v * 1.2],
    [R('.servicos').top, v * 1.2],
    [cabe[0] ? limite(R(cenasEmprego[0].el).bottom - v + 30, exp, R(itens[0]).top) : exp, v * 1.3]];
  itens.forEach((li, i) => { if (i && cabe[i] && cabe[i - 1]) lista.push([R(li).top - (v - R(li).height) / 2, v * 1.25]); });
  lista.push([R('.vestai').top, visto(R(itens[2]).bottom - 20) ? v * 1.8 : v * .6]);
  lista.push([encaixe('#formacao', R('.certificacoes .lista').bottom), v * 1.3]);
  lista.push([R('.folga').top, visto(R('.certificacoes .lista').bottom) ? v * 1.8 : 0]);
  lista.push([encaixe('#contato', R('.contato .lista').bottom), v * 1.3]);
  lista.push([raiz.scrollHeight - v - scrollY, visto(R('.contato .lista').bottom) ? v * 1.3 : 0]);
  return lista;
}
let puxando = 0, gesto = false;
function puxar() {
  if (!ligada() || calmo.matches || trocando || puxando || toque.matches) return false; // no toque, o encaixe é do CSS
  const [falta, limiar] = paradas().find(p => p[0] > 2) || [];
  if (!(falta < limiar)) return false;
  const de = scrollY, inicio = performance.now(), dura = 750 + 450 * falta / innerHeight;
  const passo = agora => {
    const k = limite((agora - inicio) / dura);
    scrollTo({ top: de + falta * (.35 * (1 - (1 - k) ** 3) + .65 * suave(k)), behavior: 'instant' }); // sai na hora, sem arrancada, e chega devagar
    puxando = k < 1 ? requestAnimationFrame(passo) : 0;
    if (k === 1) { gesto = false; chegou = agora; }
  };
  puxando = requestAnimationFrame(passo);
  return true;
}
const soltar = () => { cancelAnimationFrame(puxando); puxando = 0; gesto = false; };

// roda e trackpad: responde no primeiro giro
let soma = 0, ultimaRoda = 0, forca = 0, chegou = -1e4, sobra = false;
addEventListener('wheel', e => {
  if (!ligada() || calmo.matches || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
  const d = e.deltaY * (e.deltaMode ? 33 : 1), agora = e.timeStamp, pausa = agora - ultimaRoda;
  ultimaRoda = agora;
  if (d <= 0) { soma = 0; sobra = false; return soltar(); }
  if (puxando) { sobra = true; forca = d; return e.preventDefault(); }
  // a inércia do trackpad continua depois da chegada: ela não conta como um novo pedido
  if (sobra && pausa < 180 && d <= Math.max(forca * 1.3, 12) && agora - chegou < 1000) { forca = d; return e.preventDefault(); }
  sobra = false; forca = d;
  soma = pausa < 200 ? soma + d : d;
  if (soma >= 30 && puxar()) { soma = 0; e.preventDefault(); }
}, { passive: false });

// dedo: responde assim que solta a tela
let dedoY = 0;
addEventListener('touchstart', e => { soltar(); dedoY = e.touches[0].clientY; }, { passive: true });
addEventListener('touchend', e => { if (dedoY - e.changedTouches[0].clientY > 30) { gesto = true; puxar(); } }, { passive: true });

// teclado e o resto da inércia do dedo: responde quando a rolagem para. Clique no menu e Tab não puxam
addEventListener('keydown', e => { soltar(); gesto = ['ArrowDown', 'PageDown', ' '].includes(e.key) && !e.target.closest('button, input'); });
for (const e of ['pointerdown', 'click']) addEventListener(e, soltar, { passive: true });
document.addEventListener('scrollend', () => { if (gesto && descendo) puxar(); });

/* ---------- o que acompanha o mouse ---------- */
$('.home').addEventListener('pointermove', e => {
  if (!ligada() || calmo.matches || e.pointerType !== 'mouse') return;
  mouseX = (.5 - e.clientX / innerWidth) * 2; mouseY = (.5 - e.clientY / innerHeight) * 2;
});
/* ---------- Minecraft: um mundinho de blocos e o servidor subindo ---------- */
const mundo = $('#mundo'), mc = mundo.getContext('2d'), consola = $('.console'), ligaServidor = $('#servidor');
const N = 9, blocos = new Map(), chave = (x, y, z) => x + ',' + y + ',' + z;
// cada tipo tem as cores de cima e dos lados, em pixels de 4x4
const tipos = {
  grama: [['#6fae4e', '#7dbd59', '#629d45'], ['#7a5637', '#6b4a2f', '#855f3e'], '#6fae4e'], terra: [['#7a5637'], ['#7a5637', '#6b4a2f', '#5f4129']],
  pedra: [['#77777d'], ['#6b6b71', '#5e5e64', '#77777d']], agua: [['#4a86d8', '#5a95e4', '#4a86d8'], ['#3a6fb8', '#3767ab']],
  tronco: [['#8a6a42'], ['#5b432a', '#6a4f32', '#4f3a24']], folha: [['#3f8a45', '#4a9a50', '#367a3c'], ['#357539', '#2d6731', '#3f8a45']],
  tabua: [['#c39a63'], ['#b88f58', '#aa824e', '#c39a63']], telha: [['#5f1d80', '#6d2791', '#5f1d80'], ['#521870', '#46125f']],
  janela: [['#ffd37a'], ['#ffd37a', '#ffe09c', '#ffc95c']], seu: [['#c48ce8', '#d6abf0', '#b474dc'], ['#8a47b8', '#9552c4', '#7c3aa9']] };
let selos = {}, lado = 0, fila = [], inicioMundo = 0, inicioServidor = 0, linhasDadas = 0, gente = [], miraMundo = null, geo = null;
const altura = (x, y) => { let z = 6; while (z >= 0 && !blocos.has(chave(x, y, z))) z--; return z + 1; };
function por(x, y, z, t, nasce) { blocos.set(chave(x, y, z), { x, y, z, t, nasce }); fila = null; }
function terreno() {
  blocos.clear();
  for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) {
    const r = Math.hypot(x - 4, y - 4), quando = r * .11, lago = x >= 6 && y >= 3 && y <= 5 && x + y < 12;
    por(x, y, 0, lago ? 'agua' : 'grama', quando);
    if (r < 4.8) por(x, y, -1, 'terra', quando + .1);
    if (r < 3.4) por(x, y, -2, 'pedra', quando + .2);
    if (r < 1.8) por(x, y, -3, 'pedra', quando + .3);
  }
}
function casaEArvores(t) {
  const arvore = (x, y, h, q) => {
    for (let z = 1; z <= h; z++) por(x, y, z, 'tronco', q + z * .07);
    for (const [a, b] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) if (x + a >= 0 && y + b >= 0 && x + a < N && y + b < N) { if (a || b) por(x + a, y + b, h, 'folha', q + .35); por(x + a, y + b, h + 1, 'folha', q + .45); }
    por(x, y, h + 2, 'folha', q + .55);
  };
  arvore(7, 1, 3, t); arvore(1, 7, 2, t + .25);
  let k = 0;
  for (let z = 1; z <= 2; z++) for (let x = 1; x <= 4; x++) for (let y = 1; y <= 3; y++) {
    if (x > 1 && x < 4 && y === 2 || x === 2 && y === 3 && z === 1) continue; // por dentro é oco, e aqui fica a porta
    por(x, y, z, z === 2 && (x === 3 && y === 3 || x === 4 && y === 2) ? 'janela' : 'tabua', t + 1 + k++ * .035);
  }
  for (let x = 1; x <= 4; x++) for (let y = 1; y <= 3; y++) por(x, y, 3, 'telha', t + 1.9 + k++ * .012);
}
// [segundos depois de ligar, o que o console escreve, quem entra]
const roteiro = [[0, 'Iniciando o servidor...'], [.7, 'Carregando os mods... ok'], [1.7, 'Preparando o mundo...'], [3.3, 'Porta 25565 aberta'],
  [4, 'victor ' + T('entrou no jogo'), 'victor', '#c48ce8', 5, 6], [4.7, T('amigo_1') + ' ' + T('entrou no jogo'), T('amigo_1'), '#ffb02e', 3, 7], [5.4, T('amigo_2') + ' ' + T('entrou no jogo'), T('amigo_2'), '#e5e5ea', 6, 7]];
function subirServidor(agora) {
  terreno(); gente = []; consola.innerHTML = ''; linhasDadas = 0; inicioServidor = agora;
  for (const b of blocos.values()) b.nasce = -9;
  casaEArvores(calmo.matches ? -9 : .7);
  ligaServidor.textContent = T('Reiniciar o servidor');
}
ligaServidor.addEventListener('click', () => { inicioMundo ||= .01; subirServidor(performance.now() / 1000); });
function selo(t, a, b, d) {
  const c = document.createElement('canvas'), g = c.getContext('2d'), [cima, lados, faixa] = tipos[t];
  c.width = Math.ceil((2 * a + 2) * d); c.height = Math.ceil((a + b + 2) * d);
  const face = (m, cores, escuro, borda) => { for (let i = 0; i < 16; i++) { const x = i % 4, y = i >> 2; g.setTransform(...m.map(v => v * d)); g.fillStyle = borda && y < [1, 2, 1, 2][x] ? borda : cores[(x * 7 + y * 5 + x * y * 3) % 4 % cores.length]; g.fillRect(x, y, 1.06, 1.06); if (escuro) { g.fillStyle = `rgba(0,0,0,${escuro})`; g.fillRect(x, y, 1.06, 1.06); } } };
  face([a / 4, a / 8, -a / 4, a / 8, a, 0], cima, 0);
  face([a / 4, a / 8, 0, b / 4, 0, a / 2], lados, t === 'janela' ? 0 : .12, faixa);
  face([a / 4, -a / 8, 0, b / 4, a, a], lados, t === 'janela' ? .06 : .34, faixa);
  return c;
}
// de qual bloco, e de qual lado dele, é este ponto da tela
function acharBloco(p) {
  if (!geo || !fila) return;
  const { a, b, ox, oy } = geo;
  for (let i = fila.length - 1; i >= 0; i--) {
    const f = fila[i], dx = p.x - (ox + (f.x - f.y) * a), dy = p.y - (oy + (f.x + f.y) * a / 2 - f.z * b), u = Math.abs(dx);
    if (u > a || dy < u / 2 || dy > a + b - u / 2) continue;
    let alvo = dy < a - u / 2 ? [f.x, f.y, f.z + 1] : dx < 0 ? [f.x, f.y + 1, f.z] : [f.x + 1, f.y, f.z];
    if (alvo[0] >= N || alvo[1] >= N || alvo[2] < 1) alvo = [f.x, f.y, altura(f.x, f.y)];
    return alvo[2] > 6 || blocos.has(chave(...alvo)) ? undefined : alvo;
  }
}
const pontoEm = (tela, e) => { const r = tela.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
mundo.addEventListener('pointermove', e => { miraMundo = e.pointerType === 'mouse' ? pontoEm(mundo, e) : null; });
mundo.addEventListener('pointerleave', () => miraMundo = null);
mundo.addEventListener('click', e => { const alvo = acharBloco(pontoEm(mundo, e)); if (alvo) por(...alvo, 'seu', performance.now() / 1000 - (inicioServidor || inicioMundo)); });
function ajustarTela(tela, c, teto = leve ? 1.5 : 2) {
  const w = tela.clientWidth, h = tela.clientHeight, d = Math.min(nitidez(teto), teto);
  if (tela.width !== Math.round(w * d) || tela.height !== Math.round(h * d)) { tela.width = Math.round(w * d); tela.height = Math.round(h * d); }
  c.setTransform(d, 0, 0, d, 0, 0);
  return [w, h, d];
}
function desenharMundo(agora, dt) {
  const [w, h, d] = ajustarTela(mundo, mc), topoTela = mundo.getBoundingClientRect().top;
  mc.clearRect(0, 0, w, h);
  if (!inicioMundo) { if (Math.abs(topoTela) > h * .45) return; inicioMundo = agora; terreno(); }
  if (!inicioServidor && (calmo.matches || agora - inicioMundo > 1.8)) subirServidor(agora);
  const t = agora - (inicioServidor || inicioMundo), parado = calmo.matches;
  while (inicioServidor && linhasDadas < roteiro.length && (parado || t >= roteiro[linhasDadas][0])) {
    const [, texto, nome, cor, x, y] = roteiro[linhasDadas++], linha = document.createElement('div');
    linha.textContent = T(texto); if (nome) linha.className = 'entrou'; consola.append(linha);
    while (consola.children.length > (w > 760 ? 5 : 3)) consola.firstChild.remove();
    if (nome) gente.push({ nome, cor, x, y, deX: x, deY: y, paraX: x, paraY: y, k: 1, espera: .8 + gente.length * .5, nasce: parado ? -9 : t });
  }
  const largo = w > 760, texto = $('.conto'), baixo = texto.offsetTop + texto.offsetHeight + 10;
  const cx = largo ? w * .47 : 8, cw = largo ? w * .5 : w - 16, cy = largo ? h * .07 : baixo, ch = largo ? h * .86 : h - baixo - 16;
  const a = Math.min(cw / 18, ch / 17.2), b = a * 1.1, ox = cx + cw / 2, oy = cy + ch / 2 - a * 1.7 + (parado ? 0 : Math.sin(agora * .9) * a * .12);
  geo = { a, b, ox, oy };
  if (Math.abs(a - lado) > .01) { lado = a; selos = {}; }
  if (!parado && t < 7 && Math.floor(t * 4) !== Math.floor((t - dt) * 4)) fila = null; // enquanto chove bloco, refaz a lista do que aparece
  if (!fila) fila = [...blocos.values()].filter(f => ![[1, 0, 0], [0, 1, 0], [0, 0, 1]].every(([i, j, k]) => { const v = blocos.get(chave(f.x + i, f.y + j, f.z + k)); return v && v.nasce < t - .5; })).sort((p, q) => p.x + p.y + p.z - q.x - q.y - q.z || p.z - q.z);
  // cada pessoa anda para uma casa vizinha, sobe degrau de um bloco e não entra na água
  for (const g of gente) {
    if (parado) break;
    if (g.k < 1) { g.k = Math.min(1, g.k + dt * 1.7); g.x = g.deX + (g.paraX - g.deX) * g.k; g.y = g.deY + (g.paraY - g.deY) * g.k; }
    else if ((g.espera -= dt) < 0) {
      const z = altura(g.paraX, g.paraY), livres = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([i, j]) => [g.paraX + i, g.paraY + j]).filter(([x, y]) => x >= 0 && y >= 0 && x < N && y < N && Math.abs(altura(x, y) - z) < 2 && blocos.get(chave(x, y, altura(x, y) - 1))?.t !== 'agua' && !gente.some(o => o.paraX === x && o.paraY === y));
      g.espera = .3 + Math.random() * 1.6;
      if (livres.length) { [g.deX, g.deY] = [g.paraX, g.paraY]; [g.paraX, g.paraY] = livres[Math.floor(Math.random() * livres.length)]; g.k = 0; }
    }
  }
  const caixa = (x, y, z, l, p, alt, cor) => { // caixa pequena, para as pessoas
    const X = ox + (x - y) * a, Y = oy + (x + y) * a / 2 - (z + alt - 1) * b, f = (pts, s) => { mc.fillStyle = cor; mc.beginPath(); pts.forEach(q => mc.lineTo(...q)); mc.closePath(); mc.fill(); if (s) { mc.fillStyle = `rgba(0,0,0,${s})`; mc.fill(); } };
    const A = [X, Y], B = [X + l * a, Y + l * a / 2], C = [X + (l - p) * a, Y + (l + p) * a / 2], D = [X - p * a, Y + p * a / 2], desce = q => [q[0], q[1] + alt * b];
    f([D, C, desce(C), desce(D)], .14); f([C, B, desce(B), desce(C)], .34); f([A, B, C, D], 0);
  };
  const pessoas = gente.map(g => { const zd = altura(g.deX, g.deY), zp = altura(g.paraX, g.paraY), pulo = zd !== zp || g.k < 1 ? Math.sin(g.k * Math.PI) * (zd === zp ? .12 : .5) : 0; return { g, z: (g.k < .5 ? zd : zp) + pulo, ordem: Math.max(g.deX + g.deY, g.paraX + g.paraY) + Math.max(zd, zp) + .5 }; }).sort((p, q) => p.ordem - q.ordem);
  const pessoa = ({ g, z }) => {
    const k = suave((t - g.nasce) / .4); if (!k) return;
    mc.globalAlpha = k; z += (1 - k) * 2;
    caixa(g.x + .33, g.y + .33, z, .34, .34, .5, '#34406b'); caixa(g.x + .27, g.y + .27, z + .5, .46, .46, .55, g.cor); caixa(g.x + .25, g.y + .25, z + 1.05, .5, .5, .5, '#e9b594'); caixa(g.x + .25, g.y + .25, z + 1.42, .5, .5, .17, '#3b2219');
    mc.globalAlpha = 1;
  };
  let i = 0;
  for (const f of fila) {
    while (i < pessoas.length && pessoas[i].ordem < f.x + f.y + f.z) pessoa(pessoas[i++]);
    const k = parado ? 1 : limite((t - f.nasce) / .45); if (!k) continue;
    const cai = (1 - k) ** 2 * b * (f.t === 'seu' ? 1.5 : 5);
    mc.globalAlpha = k; mc.drawImage(selos[f.t] ||= selo(f.t, a, b, d), ox + (f.x - f.y) * a - a, oy + (f.x + f.y) * a / 2 - f.z * b - cai, Math.ceil((2 * a + 2) * d) / d, Math.ceil((a + b + 2) * d) / d);
  }
  mc.globalAlpha = 1;
  while (i < pessoas.length) pessoa(pessoas[i++]);
  if (largo) { mc.font = `600 14px ${getComputedStyle(document.body).fontFamily}`; mc.textAlign = 'center'; mc.textBaseline = 'middle'; for (const { g, z } of pessoas) if (t - g.nasce > .4) { const x = ox + (g.x - g.y) * a, y = oy + (g.x + g.y + 1) * a / 2 - (z + 1.1) * b, l = mc.measureText(g.nome).width + 14; mc.fillStyle = '#0c0c0dcc'; mc.fillRect(x - l / 2, y - 11, l, 22); mc.fillStyle = '#fff'; mc.fillText(g.nome, x, y + 1); } }
  const alvo = miraMundo && acharBloco(miraMundo);
  mundo.style.cursor = alvo ? 'pointer' : '';
  if (alvo) { const X = ox + (alvo[0] - alvo[1]) * a, Y = oy + (alvo[0] + alvo[1]) * a / 2 - (alvo[2] - 1) * b; mc.strokeStyle = '#fff'; mc.lineWidth = 2; mc.beginPath(); mc.moveTo(X, Y); mc.lineTo(X + a, Y + a / 2); mc.lineTo(X, Y + a); mc.lineTo(X - a, Y + a / 2); mc.closePath(); mc.stroke(); }
}

/* ---------- fora do código: uma volta com o volante ---------- */
const pista = $('#pista'), pc = pista.getContext('2d'), eixo = $('#eixo');
let placar = 0, tetoPista = leve ? 1.5 : 2, mediaPista = 16, esperaPista = 0;
const carro = { x: 0, giro: 0, alvo: 0, vel: 0, dist: 0, mao: false, solto: 0 };
// retas de verdade entre uma curva e outra: ondas fracas viram reta
const curvaEm = d => { const c = Math.sin(d * .0008) * .75 + Math.sin(d * .0019 + 1.3) * .45; return Math.sign(c) * Math.max(0, Math.abs(c) - .45) * 1.5; };
// cada trecho da pista tem a sua curva: soma as que vêm pela frente, e a próxima aparece primeiro lá longe
const PERTO = 180, TRECHO = 75, desvios = new Float32Array(64);
function olharAdiante() {
  let soma = 0, peso = 0;
  for (let i = 1; i < 64; i++) { const z = i * TRECHO, c = curvaEm(carro.dist + z - TRECHO / 2) * TRECHO; soma += c; peso += c * (z - TRECHO / 2); desvios[i] = (soma - peso / z) / 5000; }
}
const desvioEm = z => { const i = Math.min(62.99, z / TRECHO), k = Math.floor(i); return desvios[k] + (desvios[k + 1] - desvios[k]) * (i - k); };
// perto do centro o volante fica reto, e no começo do giro ele é mais leve
const dirigir = v => { const f = limite((Math.abs(v) - .1) / .9); carro.alvo = Math.sign(v) * f ** 1.4; carro.mao = true; carro.solto = 0; };
$('.folga').addEventListener('pointermove', e => { const r = pista.getBoundingClientRect(); dirigir((e.clientX - r.left - r.width / 2) / (r.width * .38)); });
$('.folga').addEventListener('pointerleave', () => carro.mao = false);
eixo.addEventListener('input', () => dirigir(eixo.value / 100));
function desenharPista(agora, dt) {
  const [w, h] = ajustarTela(pista, pc, tetoPista), largo = w > 760, texto = $('.folga .conto'), parado = calmo.matches;
  const curva = curvaEm(carro.dist + PERTO), fora = Math.abs(carro.x) > 1.02;
  // com o mouse fora da cena, ou sem tecla por um tempo, ele segue a pista sozinho
  if (carro.mao && document.activeElement === eixo && (carro.solto += dt) > 5) carro.mao = false;
  const destino = carro.mao ? carro.alvo : limite(curva * .3 - carro.x * .9, -1, 1);
  carro.giro = parado ? destino : carro.giro + (destino - carro.giro) * (1 - Math.exp(-dt * 7));
  if (!parado) {
    carro.vel += ((fora ? 70 : 210) - carro.vel) * (1 - Math.exp(-dt * (fora ? 2.2 : .7)));
    carro.dist += carro.vel * dt * 3;
    carro.x = limite(carro.x + (carro.giro * 1.5 - curva * .45 * (curva * carro.x < 0 ? limite((.85 - Math.abs(carro.x)) / .4) : 1)) * dt * carro.vel / 210, -1.35, 1.35);
  }
  const marcha = parado ? '' : Math.round(carro.vel) + ' km/h' + (fora ? T(', na grama') : '');
  if (agora - placar > .2) { placar = agora; $('#marcha').textContent = marcha; } // trocar o texto a cada quadro refaz o layout
  const tremor = fora && !parado ? Math.sin(agora * 60) * 2.5 : 0;
  const hz = Math.round(Math.max(h * (largo ? .5 : .52), texto.offsetTop + texto.offsetHeight + (largo ? 24 : 80))), chao = h - hz;
  // céu, sol e serra
  const ceu = pc.createLinearGradient(0, 0, 0, hz); ceu.addColorStop(0, '#0c0c0d'); ceu.addColorStop(.55, '#2a1038'); ceu.addColorStop(1, '#7a2f8f'); pc.fillStyle = ceu; pc.fillRect(0, 0, w, hz + 2);
  const giroCeu = -curva * w * .05, raio = largo ? Math.min(w, h) * .19 : 46, solX = w * (largo ? .74 : .7) + giroCeu;
  const sol = pc.createLinearGradient(0, hz - raio * 1.5, 0, hz); sol.addColorStop(0, '#ffcf8a'); sol.addColorStop(1, '#ff5f7e'); pc.save(); pc.beginPath(); pc.rect(0, 0, w, hz); pc.clip(); pc.fillStyle = sol; pc.beginPath(); pc.arc(solX, hz - raio * .45, raio, 0, 7); pc.fill(); pc.restore();
  for (const [cor, alt, f, p] of [['#3a1650', .15, .006, 2.4], ['#1d0b2a', .085, .011, 5]]) { pc.fillStyle = cor; pc.beginPath(); pc.moveTo(0, hz + 1); for (let x = 0; x <= w + 12; x += 12) { const q = (x - giroCeu * p) * f; pc.lineTo(x, hz - h * alt * (largo ? 1 : .5) * (.45 + .3 * Math.sin(q) + .25 * Math.sin(q * 2.3 + 1))); } pc.lineTo(w, hz + 1); pc.fill(); }
  // a pista, faixa por faixa, do horizonte até o painel
  olharAdiante();
  const centro = p => w / 2 + desvioEm(PERTO / p) * w - carro.x * p * w * .5 + tremor * p, meia = p => (largo ? w * .46 : w * .8) * p + 2;
  // um trecho da pista entre duas alturas; as faixas da mesma cor entram juntas em um desenho só
  const trecho = (p1, p2, e, d) => {
    const n = Math.max(1, Math.ceil((p2 - p1) * chao / 6)), pe = [], pd = [];
    for (let i = 0; i <= n; i++) { const p = p1 + (p2 - p1) * i / n, c = centro(p), m = meia(p), y = hz + p * chao; pe.push([c + m * e, y]); pd.unshift([c + m * d, y]); }
    [...pe, ...pd].forEach((q, i) => i ? pc.lineTo(...q) : pc.moveTo(...q)); pc.closePath();
  };
  const faixasPista = [];
  for (let k = Math.floor((carro.dist + PERTO) / 110); ; k++) {
    const p2 = Math.min(1, PERTO / Math.max(1, k * 110 - carro.dist)), p1 = PERTO / ((k + 1) * 110 - carro.dist);
    if ((p2 - p1) * chao < 1) break;
    if (k % 2) faixasPista.push([p1, p2]);
  }
  const pintar = (cor, desenha) => { pc.fillStyle = cor; pc.beginPath(); desenha(); pc.fill(); }, emFaixas = (e, d) => () => faixasPista.forEach(([a, b]) => trecho(a, b, e, d));
  pc.fillStyle = '#211030'; pc.fillRect(0, hz, w, chao);
  pintar('#1a0d24', () => faixasPista.forEach(([a, b]) => pc.rect(0, hz + a * chao, w, (b - a) * chao)));
  pintar('#fff', () => trecho(0.002, 1, -1.07, 1.07));
  pintar('#c48ce8', emFaixas(-1.07, 1.07));
  pintar('#2e2e33', () => trecho(0.002, 1, -1, 1));
  pintar('#29292d', emFaixas(-1, 1));
  pintar('#ffffffb0', () => { emFaixas(-.345, -.32)(); emFaixas(.32, .345)(); });
  for (let k = 9; k >= 0; k--) { // postes dos dois lados dão a sensação de velocidade
    const z = k * 420 + 420 - carro.dist % 420 + 120, p = PERTO / z; if (p > 1.25) continue;
    for (const s of [-1, 1]) { const x = centro(p) + s * meia(p) * 1.3, y = hz + chao * p, alto = chao * p * 1.25, g = Math.max(1, 9 * p); pc.fillStyle = '#4b2a5e'; pc.fillRect(x - g / 2, y - alto, g, alto); pc.fillStyle = '#ffd37a'; pc.fillRect(x - (s > 0 ? g * 4 : 0), y - alto, g * 4, g * 1.1); }
  }
  // painel e volante
  const R = largo ? Math.min(h * .25, w * .17) : Math.min(w * .3, chao * .5), vx = w / 2, vy = h - R * (largo ? .42 : .6) + Math.abs(tremor);
  pc.fillStyle = '#0c0c0d'; pc.beginPath(); pc.moveTo(0, h); pc.lineTo(0, h - R * .3); pc.quadraticCurveTo(w / 2, h - R * 1.15, w, h - R * .3); pc.lineTo(w, h); pc.fill();
  pc.save(); pc.translate(vx, vy); pc.rotate(carro.giro * 1.7); pc.lineCap = 'round';
  pc.strokeStyle = '#8e8e93'; pc.lineWidth = R * .15; for (const g of [0, Math.PI, Math.PI / 2]) { pc.beginPath(); pc.moveTo(Math.cos(g) * R * .25, Math.sin(g) * R * .25); pc.lineTo(Math.cos(g) * R * .88, Math.sin(g) * R * .88); pc.stroke(); }
  pc.strokeStyle = '#3a3a3d'; pc.lineWidth = R * .22; pc.beginPath(); pc.arc(0, 0, R * .93, 0, 7); pc.stroke();
  pc.strokeStyle = '#1b1b1d'; pc.lineWidth = R * .16; pc.beginPath(); pc.arc(0, 0, R * .93, 0, 7); pc.stroke();
  pc.lineCap = 'butt'; pc.strokeStyle = '#3f8cff'; pc.beginPath(); pc.arc(0, 0, R * .93, -Math.PI / 2 - .07, -Math.PI / 2 + .07); pc.stroke();
  pc.fillStyle = '#1b1b1d'; pc.beginPath(); pc.arc(0, 0, R * .36, 0, 7); pc.fill(); pc.strokeStyle = '#48484c'; pc.lineWidth = 2; pc.stroke();
  [['#ff6a4d', .5, -.09], ['#3f8cff', .61, 0], ['#7ee0a1', .5, .09], ['#e58bd0', .39, 0]].forEach(([c, x, y]) => { pc.fillStyle = c; pc.beginPath(); pc.arc(R * (x + .06), R * y, R * .036, 0, 7); pc.fill(); });
  pc.fillStyle = '#1b1b1d'; pc.fillRect(-R * .62, -R * .035, R * .2, R * .07); pc.fillRect(-R * .555, -R * .1, R * .07, R * .2);
  pc.fillStyle = '#fff'; pc.font = `700 ${R * .3}px ${getComputedStyle(document.body).fontFamily}`; pc.textAlign = 'center'; pc.textBaseline = 'middle'; pc.fillText('.v', 0, 0);
  pc.restore();
}

/* ---------- as camadas de um sistema, com muitos microsserviços no meio ---------- */
const rede = $('#rede'), rc = rede.getContext('2d');
let sorte = 7; const acaso = () => (sorte = sorte * 16807 % 2147483647) / 2147483647;
// faixas de cima para baixo: interface, serviços, dados e nuvem. As stacks são os pontos com nome
const faixas = [[.05, 1, 9], [.2, 4, 11], [.71, 2, 9], [.97, 1, 9]];
const lugar = [[[.3, .05], [.7, .05]], [[.25, .315], [.73, .43], [.36, .535]], [[.17, .71], [.52, .71], [.84, .71], [.33, .822], [.7, .822]], [[.17, .97], [.5, .97], [.83, .97]]];
const nos = faixas.flatMap(([y, linhas, col], cam) => Array.from({ length: linhas * col }, (_, i) => ({
  cam, x: (i % col + .5 + (acaso() - .5) * .7) / col, y: y + (Math.floor(i / col) + (acaso() - .5) * .6) * .112 }))
  .concat([...camadas[cam].stacks, ...camadas[cam].extras || []].map((nome, i) => ({ cam, nome, x: lugar[cam][i][0], y: lugar[cam][i][1] }))))
  .filter((n, _, todos) => n.nome || !todos.some(o => o.nome && o.cam === n.cam && Math.abs(o.x - n.x) < .14 && Math.abs(o.y - n.y) < .06))
  .map(n => ({ ...n, sx: acaso() * 2.4 - 1.2, sy: acaso() * 2.4 - 1.2, atraso: acaso() * .5, f: acaso() * 6.28, r: 3 + acaso() * 4, caiu: 0, luz: 0, foco: 0 }));
let fios = [], vizinhos = [], agoraRede = 0, relogio = 0, pontos = [], mira = null;
// cada ponto se liga aos dois mais próximos da camada e a um da camada de baixo: se um cai, o caminho muda
function ligarFios() {
  const antigos = new Map(fios.map(f => [f.a + '-' + f.b, f])), novos = new Map();
  vizinhos = nos.map(() => []);
  const perto = (i, cam, n) => nos.map((b, k) => [b.cam !== cam || b.caiu || k === i ? 9 : Math.hypot((nos[i].x - b.x) * 1.4, nos[i].y - b.y), k]).filter(p => p[0] < 9).sort((p, q) => p[0] - q[0]).slice(0, n);
  nos.forEach((a, i) => a.caiu || [...perto(i, a.cam, 2), ...(a.cam < 3 && (a.cam !== 1 || a.y > .47) ? perto(i, a.cam + 1, 1) : [])].forEach(([, k]) => {
    const x = Math.min(i, k), y = Math.max(i, k), id = x + '-' + y;
    if (novos.has(id)) return;
    novos.set(id, antigos.get(id) || { a: x, b: y, nasceu: agoraRede });
    vizinhos[x].push(y); vizinhos[y].push(x);
  }));
  fios = [...novos.values()];
}
ligarFios();
// um pedido desce da interface até a nuvem pelo menor caminho que estiver de pé
function rota() {
  const inicio = nos.map((n, i) => i).filter(i => nos[i].cam === 0 && !nos[i].caiu), a = inicio[Math.floor(Math.random() * inicio.length)], de = new Map([[a, -1]]), fila = [a];
  while (fila.length) {
    const i = fila.shift();
    if (nos[i].cam === 3) { const c = []; for (let k = i; k >= 0; k = de.get(k)) c.unshift(k); return c; }
    for (const k of vizinhos[i].slice().sort(() => Math.random() - .5)) if (!de.has(k)) { de.set(k, i); fila.push(k); }
  }
}
const pedidosNaRede = [0, 1, 2].map(i => ({ caminho: null, t: -i * 1.1 }));

/* a camada em destaque: passa sozinha por todas uma vez, até alguém escolher */
const botoesCamada = $$('.camadas button');
let camadaAtual = -1, camadaTempo = 0, camadaSozinha = !calmo.matches;
function focar(i) {
  if (i === camadaAtual) return;
  camadaAtual = i; camadaTempo = 0;
  botoesCamada.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  $('.explica').textContent = T(camadas[i].fala);
  if (!calmo.matches) $('.explica').animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 350, easing: 'ease-out' });
}
focar(0);
const escolherCamada = i => { camadaSozinha = false; focar(i); };
botoesCamada.forEach((b, i) => { b.addEventListener('click', () => escolherCamada(i)); b.addEventListener('pointerenter', e => e.pointerType === 'mouse' && escolherCamada(i)); });

function derrubar(i) {
  const n = nos[i];
  if (!n || n.caiu || n.nome) return;
  n.caiu = agoraRede || .01; ligarFios();
  pedidosNaRede.forEach(p => { if (p.caminho?.includes(i)) p.caminho = null; });
  $('#estado').textContent = T('Caiu um. Os vizinhos já acharam outro caminho.');
  clearTimeout(relogio);
  setTimeout(() => { n.caiu = 0; n.luz = 1; ligarFios(); }, 4200);
  relogio = setTimeout(() => $('#estado').textContent = T('Voltou. Ninguém nem percebeu.'), 4200);
}
const maisPerto = (x, y, raio) => pontos.map((p, i) => [Math.hypot((p.x - x) / (nos[i].nome ? 1.6 : 1), p.y - y), i]).filter(p => p[0] < raio && !nos[p[1]].caiu).sort((a, b) => a[0] - b[0])[0]?.[1];
const ondeNaRede = e => { const r = rede.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
rede.addEventListener('pointermove', e => { mira = e.pointerType === 'mouse' ? ondeNaRede(e) : null; rede.style.cursor = mira && maisPerto(mira.x, mira.y, 36) !== undefined ? 'pointer' : ''; });
rede.addEventListener('pointerleave', () => mira = null);
rede.addEventListener('click', e => { const p = ondeNaRede(e), i = maisPerto(p.x, p.y, 36); if (i === undefined) return; nos[i].nome ? escolherCamada(nos[i].cam) : derrubar(i); });
$('#derrubar').addEventListener('click', () => { const vivos = nos.map((n, i) => i).filter(i => nos[i].cam === 1 && !nos[i].nome && !nos[i].caiu); if (vivos.length > 22) derrubar(vivos[Math.floor(Math.random() * vivos.length)]); });
function desenharRede(t, dt) {
  agoraRede = t;
  const w = rede.clientWidth, h = rede.clientHeight, d = nitidez(2);
  if (rede.width !== Math.round(w * d) || rede.height !== Math.round(h * d)) { rede.width = Math.round(w * d); rede.height = Math.round(h * d); }
  rc.setTransform(d, 0, 0, d, 0, 0); rc.clearRect(0, 0, w, h);
  if (camadaSozinha && montada > .9 && camadaAtual < 3 && (camadaTempo += dt) > 3) focar(camadaAtual + 1);
  // no computador a rede fica à direita do texto; no celular, embaixo dele
  const largo = w > 760, fala = $('.fala'), baixo = fala.offsetTop + fala.offsetHeight + 30;
  const cx = largo ? w * .47 : 10, cw = largo ? w * .49 : w - 20, cy = largo ? h * .09 : baixo, ch = largo ? h * .82 : h - baixo - 34, balanco = calmo.matches ? 0 : largo ? 5 : 3;
  pontos = nos.map(n => {
    const g = suave((montada - n.atraso) / .5), k = n.nome ? .4 : 1;
    let x = cx + n.x * cw + Math.sin(t * .7 + n.f) * balanco * k, y = cy + n.y * ch + Math.cos(t * .6 + n.f) * balanco * k, q = 0;
    x += n.sx * w * (1 - g); y += n.sy * h * (1 - g);
    if (mira && g > .9) q = limite(1 - Math.hypot(x - mira.x, y - mira.y) / 110);
    const destino = n.cam === camadaAtual ? 1 : 0;
    n.foco = calmo.matches ? destino : n.foco + (destino - n.foco) * (1 - Math.exp(-dt * 6));
    return { x, y, q, g, r: n.r * (largo ? 1 : .7) };
  });
  for (const f of fios) {
    const a = pontos[f.a], b = pontos[f.b], novo = t && f.nasceu ? limite((t - f.nasceu) / .7) : 1, forca = Math.max(0, Math.min(a.g, b.g) * 2 - 1) * novo;
    if (forca <= 0) continue;
    const foco = Math.min(nos[f.a].foco, nos[f.b].foco), recente = f.nasceu && t - f.nasceu < 2.5;
    rc.lineWidth = 1 + foco * .6;
    rc.strokeStyle = recente || foco > .05 ? `rgba(196,140,232,${(recente ? .9 : .16 + foco * .55) * forca})` : `rgba(255,255,255,${(.16 + Math.max(a.q, b.q) * .5) * forca})`;
    rc.beginPath(); rc.moveTo(a.x, a.y); rc.lineTo(a.x + (b.x - a.x) * novo, a.y + (b.y - a.y) * novo); rc.stroke();
  }
  // pedidos atravessando as camadas, com um rastro
  if (!calmo.matches && montada > .95) for (const p of pedidosNaRede) {
    p.t += dt * 3.2;
    if (!p.caminho || p.t >= p.caminho.length + 1) { if (p.caminho || p.t >= 0) { p.caminho = rota(); p.t = 0; } if (!p.caminho) continue; }
    const em = u => { u = limite(u, 0, p.caminho.length - 1.001); const i = Math.floor(u), a = pontos[p.caminho[i]], b = pontos[p.caminho[i + 1]]; return [a.x + (b.x - a.x) * (u - i), a.y + (b.y - a.y) * (u - i)]; };
    for (let k = 14; k >= 0; k--) { const u = p.t - k * .07; if (u < 0 || u > p.caminho.length - 1) continue; const [x, y] = em(u); rc.fillStyle = `rgba(255,176,46,${(1 - k / 15) ** 1.6})`; rc.beginPath(); rc.arc(x, y, k ? 3.2 : 5, 0, 7); rc.fill(); }
  }
  rc.textAlign = 'center'; rc.textBaseline = 'middle'; const miudo = !largo && ch < 330;
  rc.font = `600 ${largo ? w > 1100 ? 18 : 15 : miudo ? 12 : 14}px ${getComputedStyle(document.body).fontFamily}`;
  pontos.forEach((p, i) => {
    const n = nos[i];
    if (n.nome) { // as stacks aparecem escritas
      const lw = rc.measureText(n.nome).width + (largo ? w > 1100 ? 34 : 22 : miudo ? 14 : 18), lh = largo ? w > 1100 ? 42 : 34 : miudo ? 21 : 30, claro = n.foco > .5;
      rc.beginPath(); rc.roundRect(p.x - lw / 2, p.y - lh / 2, lw, lh, lh / 2);
      rc.fillStyle = '#232326'; rc.fill(); rc.globalAlpha = n.foco; rc.fillStyle = '#c48ce8'; rc.fill(); rc.globalAlpha = 1;
      rc.fillStyle = claro ? '#0c0c0d' : '#fff'; rc.fillText(n.nome, p.x, p.y + 1);
      return;
    }
    if (n.caiu) { // fora do ar: só o contorno e um pulso
      const k = limite((t - n.caiu) / .8);
      rc.strokeStyle = '#ff6a4d'; rc.lineWidth = 2; rc.beginPath(); rc.arc(p.x, p.y, p.r + 2, 0, 7); rc.stroke();
      if (k < 1 && !calmo.matches) { rc.strokeStyle = `rgba(255,106,77,${1 - k})`; rc.beginPath(); rc.arc(p.x, p.y, p.r + k * 70, 0, 7); rc.stroke(); }
      return;
    }
    n.luz = Math.max(0, n.luz - dt);
    rc.fillStyle = n.luz || n.foco > .5 ? '#c48ce8' : `rgba(255,255,255,${.62 + p.q * .38})`;
    rc.beginPath(); rc.arc(p.x, p.y, p.r + p.q * 4 + n.luz * 8 + n.foco * 1.5, 0, 7); rc.fill();
  });
}

/* ---------- uma história de quatro passos por emprego: anda sozinha quando aparece, sem pedir rolagem ---------- */
const ROXO = '#c48ce8';
const pedidos = { 40: ['Davi', 'Fone de ouvido', 'R$ 180'], 41: ['Você', 'Teclado mecânico', 'R$ 320'], 42: ['Carla', 'Placa de vídeo', 'R$ 2.400'], 43: ['Bruno', 'Controle de PS5', 'R$ 400'] };
const precos = [52.1, 52.8, 52.4, 53.6, 54.1, 53.7, 54.6, 55.2, 54.9, 56], ERRADO = 6;
const reais = n => idioma === 'en' ? n.toFixed(2) : n.toFixed(2).replace('.', ',');
const historias = [{
  titulo: 'Exemplo: trocar de plataforma sem parar',
  passos: ['Todas as mensagens usam a plataforma antiga.', 'A nova entra ao lado e começa com pouco.', 'O tráfego muda aos poucos, com tudo no ar.', 'Pronto: a antiga já pode ser desligada.'],
  visual: '<canvas role="img" aria-label="Mensagens saindo de três aplicações e chegando à plataforma antiga ou à nova"></canvas>',
  controle: '<label class="fatia">Tráfego na nova <input type="range" min="0" max="100" value="0"><output>0%</output></label>'
}, {
  titulo: 'Exemplo: testar antes que alguém ataque',
  passos: ['Você abre o seu pedido. Tudo normal.', 'O teste troca só o número do endereço.', 'Apareceu o pedido da Carla. É uma falha.', 'Agora a API confere quem está pedindo.'],
  visual: '<div class="janela"><div class="endereco"><i></i><i></i><i></i><span>loja.exemplo/pedidos/<b></b></span></div><div class="pagina" aria-live="polite"><small></small><strong></strong><span></span><em></em></div></div>',
  controle: '<div class="numero"><span>Pedido</span><button aria-label="Pedido anterior">−</button><output></output><button aria-label="Próximo pedido">+</button></div><label class="chave"><input type="checkbox"> Conferir o dono</label>'
}, {
  titulo: 'Exemplo: do aviso até a causa',
  passos: ['Chega o aviso: tem um preço estranho.', 'Cada preço deixou um rastro nos logs.', 'Às 10:07, dois dígitos chegaram trocados.', 'Com a causa em mãos, dá para corrigir.'],
  visual: '<div class="investiga"><div class="grafico" aria-hidden="true"></div><div class="logs"></div></div>',
  controle: '<span aria-live="polite"></span>'
}];
const cenasEmprego = historias.map((h, i) => {
  const li = $$('.empregos > li')[i], ano = li.querySelector('.ano').textContent;
  li.insertAdjacentHTML('beforeend', `<div class="cena-emprego">
    <div class="ano-grande" aria-hidden="true">${ano.slice(0, 4)}</div><div class="manchete"><small>${h.titulo}</small><strong aria-hidden="true"></strong></div>
    <div class="passos">${h.passos.map((p, k) => `<button aria-label="${T('Passo')} ${k + 1}: ${T(p)}"></button>`).join('')}</div>
    <div class="visual">${h.visual}</div><div class="controle">${h.controle}</div></div>`);
  li.querySelector('div').dataset.ano = ano;
  const el = li.querySelector('.cena-emprego'), q = s => el.querySelector(s), qq = s => [...el.querySelectorAll(s)];
  const cena = { el, q, qq, passo: -1, tempo: 0, sozinha: !calmo.matches, ir(passo) {
    if (passo === cena.passo) return;
    cena.passo = passo; cena.tempo = 0; el.dataset.passo = passo + 1;
    const m = q('.manchete strong');
    m.textContent = T(h.passos[passo]);
    if (!calmo.matches) m.animate([{ transform: 'translateY(16px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' });
    qq('.passos button').forEach((b, k) => { b.style.setProperty('--t', k < passo || !cena.sozinha && k === passo || passo === 3 ? 1 : 0); k === passo ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); });
    cena.mudar(passo);
  } };
  // quem mexe assume o controle: a história para de andar
  const assumir = () => { if (!cena.sozinha) return; cena.sozinha = false; qq('.passos button')[cena.passo]?.style.setProperty('--t', 1); };
  for (const e of ['pointerdown', 'input', 'keydown']) el.addEventListener(e, assumir);
  qq('.passos button').forEach((b, k) => b.addEventListener('click', () => { assumir(); cena.ir(k); }));
  return cena;
});
const PAUSA = 3.4;
function andar(cena, s) {
  const r = cena.el.getBoundingClientRect();
  if (!cena.sozinha || cena.passo > 2 || Math.min(r.bottom, innerHeight) - Math.max(r.top, 0) < Math.min(r.height, innerHeight) * .6) return;
  cena.tempo += s;
  if (cena.tempo >= PAUSA) return cena.ir(cena.passo + 1);
  cena.qq('.passos button')[cena.passo].style.setProperty('--t', cena.tempo / PAUSA);
}

// Processor: a integração escolhe o destino de cada mensagem, e ela segue até o fim por ali
{
  const s = cenasEmprego[0], tela = s.q('canvas'), c = tela.getContext('2d'), fatia = s.q('input');
  const msgs = Array.from({ length: 27 }, (_, i) => ({ f: i / 27, app: i % 3, novo: false, u: 0 }));
  let alvo = 0, parte = 0, conta = 0;
  const mostrar = () => { fatia.value = Math.round(alvo * 100); s.q('output').textContent = fatia.value + '%'; };
  fatia.addEventListener('input', () => { alvo = fatia.value / 100; mostrar(); });
  s.mudar = p => { alvo = [0, .1, .6, 1][p]; mostrar(); };
  const caixa = (x, y, w, h, cor, r = 16) => { c.fillStyle = cor; c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, r); c.fill(); };
  s.desenhar = (t, dt) => {
    const w = tela.clientWidth, h = tela.clientHeight, d = nitidez(2), fonte = getComputedStyle(document.body).fontFamily;
    if (tela.width !== Math.round(w * d) || tela.height !== Math.round(h * d)) { tela.width = Math.round(w * d); tela.height = Math.round(h * d); }
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h); c.textAlign = 'center'; c.textBaseline = 'middle';
    parte = calmo.matches ? alvo : parte + Math.sign(alvo - parte) * Math.min(Math.abs(alvo - parte), dt * .7);
    const largo = w > 520, aw = largo ? 96 : 58, pw = largo ? 176 : 104, ph = Math.min(largo ? 120 : 96, h * .4), mw = largo ? 136 : 92;
    const apps = [.17, .5, .83].map(y => [aw / 2, h * y]), meio = [w * .43, h * .5], destinos = [[w - pw / 2, h * .25], [w - pw / 2, h * .75]];
    const curva = (a, b, k) => { const e = k * k * (3 - 2 * k); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * e]; };
    const trilha = (a, b, cor, l) => { c.strokeStyle = cor; c.lineWidth = l; c.beginPath(); for (let k = 0; k <= 20; k++) c.lineTo(...curva(a, b, k / 20)); c.stroke(); };
    apps.forEach(a => trilha(a, meio, '#3a3a3d', 2));
    trilha(meio, destinos[0], `rgba(255,255,255,${.08 + (1 - parte) * .3})`, 2 + (1 - parte) * 5);
    trilha(meio, destinos[1], `rgba(196,140,232,${.08 + parte * .45})`, 2 + parte * 5);
    for (const m of msgs) {
      const u = ((calmo.matches ? 0 : t * .24) + m.f) % 1;
      if ((m.u < .5 && u >= .5) || calmo.matches) { conta = (conta + .618034) % 1; m.novo = conta < parte; }
      m.u = u;
      const [x, y] = u < .5 ? curva(apps[m.app], meio, u * 2) : curva(meio, destinos[+m.novo], u * 2 - 1);
      caixa(x, y, 20, 14, u >= .5 && m.novo ? ROXO : '#fff', 4);
    }
    c.font = `600 ${largo ? 18 : 15}px ${fonte}`;
    ['Site', 'App', 'API'].forEach((n, i) => { caixa(...apps[i], aw, largo ? 52 : 44, '#2c2c30', 12); c.fillStyle = '#fff'; c.fillText(T(n), ...apps[i]); });
    caixa(...meio, mw, largo ? 64 : 52, '#fff'); c.fillStyle = '#0c0c0d'; c.fillText(T('Integração'), ...meio);
    destinos.forEach(([x, y], i) => {
      const forca = i ? parte : 1 - parte, viva = forca > .005;
      caixa(x, y, pw, ph, i ? (viva ? '#5f1d80' : '#1b1b1d') : (viva ? '#3a3a3d' : '#1b1b1d'));
      c.strokeStyle = viva ? (i ? ROXO : '#d2d2d7') : '#6e6e73'; c.lineWidth = 2; c.setLineDash(viva ? [] : [7, 6]); c.stroke(); c.setLineDash([]);
      c.fillStyle = viva ? '#fff' : '#a1a1a6';
      c.font = `700 ${largo ? 38 : 26}px ${fonte}`; c.fillText(Math.round(forca * 100) + '%', x, y + ph * .14);
      c.font = `600 ${largo ? 18 : 15}px ${fonte}`; c.fillText(T(i ? 'Nova' : 'Antiga'), x, y - ph * .26);
    });
  };
}

// Sentinela: trocar o número na URL não pode mostrar o pedido de outra pessoa
{
  const s = cenasEmprego[1], confere = s.q('input'), [menos, mais] = s.qq('.numero button');
  let id = 41, testando = false;
  const mostrar = () => {
    const [dono, item, valor] = pedidos[id].map(T), meu = id === 41, negado = !meu && confere.checked;
    s.el.dataset.estado = testando ? 'testando' : meu ? 'normal' : negado ? 'negado' : 'vazou';
    s.q('.endereco b').textContent = id; s.q('.numero output').textContent = id;
    const [status, titulo, detalhe, selo] = [s.q('.pagina small'), s.q('.pagina strong'), s.q('.pagina span'), s.q('.pagina em')];
    status.textContent = T('Pedido') + ' ' + id;
    titulo.textContent = negado ? T('Acesso negado') : item;
    detalhe.textContent = negado ? T('Este pedido não é seu.') : `${meu ? T('Seu pedido') : T('Pedido de {}').replace('{}', dono)}, ${valor}`;
    selo.textContent = T(negado ? '403: a API barrou' : meu ? '200: é o dono' : '200: vazou dado de outra pessoa');
    if (testando) { titulo.textContent = T('E se eu trocar?'); detalhe.textContent = T('O 41 virou 42. O que a API responde?'); selo.textContent = T('Testando'); }
    menos.disabled = id === 40; mais.disabled = id === 43;
  };
  menos.addEventListener('click', () => { testando = false; id = Math.max(40, id - 1); mostrar(); });
  mais.addEventListener('click', () => { testando = false; id = Math.min(43, id + 1); mostrar(); });
  confere.addEventListener('change', () => { testando = false; mostrar(); });
  s.mudar = p => { testando = p === 1; id = p ? 42 : 41; confere.checked = p === 3; mostrar(); };
}

// Nelogica: o candle estranho e a linha do log são o mesmo evento
{
  const s = cenasEmprego[2], MIN = 44, MAX = 58, alt = v => (v - MIN) / (MAX - MIN) * 100;
  s.q('.grafico').innerHTML = [56, 52, 48].map(v => `<u style="bottom:${alt(v)}%">${v}</u>`).join('') + precos.map((f, i) => {
    const a = i ? precos[i - 1] : 51.4, barra = (x, y) => `--b:${alt(Math.min(x, y))}%;--h:${Math.max(1.5, Math.abs(alt(x) - alt(y)))}%`;
    return `<div class="vela ${f >= a ? 'sobe' : ''} ${i === ERRADO ? 'errada' : ''}" data-i="${i}"><b style="${barra(a, f)}"></b>${i === ERRADO ? `<b class="troca" style="${barra(a, 45.6)}"></b>` : ''}</div>`;
  }).join('');
  s.q('.logs').innerHTML = precos.map((f, i) => `<button data-i="${i}" class="${i === ERRADO ? 'errada' : ''}" style="--i:${i}"><span>10:${String(i + 1).padStart(2, '0')}</span><span>${i === ERRADO ? `<s>${reais(45.6)}</s><ins>${reais(54.6)}</ins>` : reais(f)}</span></button>`).join('');
  const marcar = e => { const i = e.target.closest('[data-i]')?.dataset.i; s.qq('[data-i]').forEach(x => x.classList.toggle('marcada', x.dataset.i === i)); };
  s.q('.investiga').addEventListener('pointerover', marcar);
  s.q('.investiga').addEventListener('click', marcar);
  s.q('.investiga').addEventListener('focusin', marcar);
  s.q('.investiga').addEventListener('pointerleave', marcar);
  // no primeiro passo ainda não há logs: o que dá para fazer é achar o preço errado
  const dica = s.q('.controle span');
  s.q('.grafico').addEventListener('click', e => {
    const i = e.target.closest('.vela')?.dataset.i;
    if (s.passo || i === undefined) return;
    +i === ERRADO ? s.ir(1) : dica.textContent = T('Esse está normal. Procure o que destoa.');
  });
  s.mudar = p => dica.textContent = T(p ? 'Cada candle tem a sua linha no log. Toque em um para ver o par.' : 'Ache o preço estranho e toque nele.');
}

cenasEmprego.forEach(s => s.ir(0));

/* ---------- camiseta 3D do VestAI (GLSL) ---------- */
const SHADER = `precision highp float;
#define PASSOS ${leve ? 60 : 110}
#define SOMBRA ${leve ? 10 : 22}
uniform float F0,F1,FM,H;uniform vec2 rot,C;uniform vec3 bg;
mat2 r2(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float seg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));}
float box2(vec2 p,vec2 b){vec2 d=abs(p)-b;return length(max(d,0.))+min(max(d.x,d.y),0.);}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float ext(float d,float z,float h,float r){vec2 w=vec2(d+r,abs(z)-h+r);return min(max(w.x,w.y),0.)+length(max(w,0.))-r;}
float pil(float d,float z,float r){return length(vec2(max(d+r,0.),z))-r;}
float sShirt(vec3 p){
  vec2 q=vec2(abs(p.x),p.y);
  float body=box2(q-vec2(0.,-.3),vec2(.5-.03*sin(q.y*2.),1.02));
  vec2 s=q-vec2(.66,.36);s=r2(-.62)*s;
  float sl=box2(s,vec2(.42,.19));
  float d2=smin(body,sl,.12);
  d2=max(d2,dot(q-vec2(.2,.77),normalize(vec2(.3,1.))));
  float f=.011*sin(p.x*7.+p.y*5.+2.*sin(p.y*3.+p.z*4.))+.007*sin(p.y*13.-p.x*11.+p.z*6.);
  float d=pil(d2,p.z,.27)+f*smoothstep(.75,.1,p.y);
  d=abs(d+.016)-.016;
  d=max(d,-(p.y+.86+.02*sin(p.x*6.)));
  d=max(d,min(s.x-.36,q.y+.2));
  float nk=length((p-vec3(0.,.86,.07))*vec3(1.,1.15,.8))-.29;
  d=max(d,-nk);
  return d;
}
vec3 loc(vec3 p){p.yz=r2(rot.y)*p.yz;p.xz=r2(rot.x)*p.xz;return p;}
float map(vec3 w){return sShirt(loc(w));}
vec3 nor(vec3 p){vec2 e=vec2(.0015,-.0015);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
vec3 fab(float f,vec3 p){
  if(f<.5)return vec3(.93,.90,.84);
  if(f<1.5)return mix(vec3(.02,.06,.30),vec3(.92),smoothstep(-.1,.1,sin(p.y*34.)));
  if(f<2.5){float a=step(0.,sin(p.x*26.)),b=step(0.,sin(p.y*26.));return mix(vec3(.75,.03,.03),vec3(.05,.01,.02),(a+b)*.5);}
  vec2 g=fract(p.xy*6.+vec2(floor(p.y*6.)*.5,0.))-.5;return mix(vec3(1.,.55,.02),vec3(.98),smoothstep(.24,.2,length(g)));
}
vec4 mat(vec3 p){vec3 c=mix(fab(F0,p),fab(F1,p),smoothstep(-.1,.1,FM*2.4-1.2-p.y));
  if(length((p-vec3(0.,.86,.07))*vec3(1.,1.15,.8))<.335&&p.y>.45)c*=.72;return vec4(c,.12);}
vec3 env(vec3 d,vec3 bg){
  float a=smoothstep(.62,.72,dot(d,normalize(vec3(-.55,.72,.55))));
  float b=smoothstep(.12,.0,abs(d.x-.78))*smoothstep(-.5,.1,d.y);
  float c=smoothstep(.1,.0,abs(d.y-.93));
  return bg*.9*(.6+d.y*.5)+vec3(2.6)*a+vec3(1.7)*b+vec3(.7)*c;
}
float shad(vec3 o,vec3 l){float r=1.,t=.04;for(int i=0;i<SOMBRA;i++){float h=map(o+l*t);r=min(r,7.*h/t);t+=clamp(h,.04,.2);if(r<.01||t>3.2)break;}return clamp(r,0.,1.);}
vec3 lit(vec3 p,vec3 rd,vec3 bg,bool full){
  vec3 n=nor(p),q=loc(p);
  vec4 m=mat(q);
  vec3 L=normalize(vec3(-.55,.75,.6));
  float df=max(dot(n,L),0.);if(full&&df>0.)df*=shad(p+n*.01,L);
  float ao=clamp(map(p+n*.12)/.12,0.,1.)*.6+.4;
  float fr=pow(1.-max(dot(n,-rd),0.),4.);
  vec3 rim=bg*7.*pow(max(dot(n,normalize(vec3(.7,.25,-.65))),0.),1.5);
  vec3 e=env(reflect(rd,n),bg);
  if(m.w>1.)return m.rgb*(e*.75+df*.55+.10)*ao+rim*.4;
  vec3 c=m.rgb*(df*1.65+(.16+.12*n.y)*ao+bg*1.6*ao);
  return c+e*m.w*(.035+.55*fr)*ao+rim*.32;
}
void main(){
  vec2 u=(gl_FragCoord.xy-C)/H;
  vec3 ro=vec3(0.,.5,5.2),rd=normalize(vec3(u.x,u.y-.298,-3.1));
  float b=dot(ro,rd),h=b*b-dot(ro,ro)+3.06;
  if(h<0.){gl_FragColor=vec4(0.);return;}
  h=sqrt(h);float t=-b-h,e=-b+h,near=1e3,tn=t;bool hit=false;
  for(int i=0;i<PASSOS;i++){
    float s=map(ro+rd*t);
    if(s/t<near){near=s/t;tn=t;}
    if(s<.0012){hit=true;tn=t;break;}
    t+=s*.72;if(t>e)break;
  }
  float al=hit?1.:1.-clamp(near*3.1*H/1.2,0.,1.);
  if(al<=0.){gl_FragColor=vec4(0.);return;}
  vec3 col=lit(ro+rd*tn,rd,bg,true);
  col=col/(col*.55+.75);col=pow(col,vec3(.4545));
  gl_FragColor=vec4(col*al,al);
}
`;
const cv = $('#camisa');
let gl, U = {}, falhou = false, programa = null, pronto = false, paralelo = null, escala = Math.min(devicePixelRatio || 1, leve ? 1.1 : 1.6), media = 16, espera = 0;
let rx = -.35, ry = .08, vx = 0, pega = null, f0 = 1, f1 = 1, fm = 1;
// a compilação começa antes de a camiseta aparecer e corre em paralelo, para a rolagem não travar
function compilar() {
  if (gl || falhou) return;
  gl = cv.getContext('webgl', { alpha: true, antialias: false });
  if (!gl) return void (falhou = true);
  paralelo = gl.getExtension('KHR_parallel_shader_compile');
  const p = programa = gl.createProgram();
  for (const [tipo, codigo] of [[gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'], [gl.FRAGMENT_SHADER, SHADER]]) {
    const s = gl.createShader(tipo); gl.shaderSource(s, codigo); gl.compileShader(s); gl.attachShader(p, s);
  }
  gl.linkProgram(p);
}
function iniciar() {
  if (pronto || falhou) return pronto;
  compilar();
  const p = programa;
  if (falhou || paralelo && !gl.getProgramParameter(p, paralelo.COMPLETION_STATUS_KHR)) return false;
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(p)); return !(falhou = true); }
  gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  for (const n of ['F0', 'F1', 'FM', 'H', 'rot', 'C', 'bg']) U[n] = gl.getUniformLocation(p, n);
  return pronto = true;
}
function desenharCamisa(t, dt) {
  if (!iniciar()) return;
  if (!pega) {
    rx += vx * dt; vx *= Math.exp(-dt * 2.2); ry += (.08 - ry) * Math.min(1, dt * 1.5);
    if (Math.abs(vx) < .3) {
      let e = (-.1 + (calmo.matches ? 0 : .55 * Math.sin(t / 1.7)) - rx) % 6.28318;
      if (e > 3.14159) e -= 6.28318; if (e < -3.14159) e += 6.28318;
      rx += e * Math.min(1, dt * 1.3);
    }
  }
  fm = calmo.matches ? 1 : Math.min(1, fm + dt / .7);
  const W = Math.round(cv.clientWidth * escala), H = Math.round(cv.clientHeight * escala);
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  gl.viewport(0, 0, W, H);
  gl.uniform1f(U.F0, f0); gl.uniform1f(U.F1, f1); gl.uniform1f(U.FM, fm); 
  // em telas estreitas a camiseta fica entre a dica e o texto, sem cobrir nenhum dos dois
  const topo = 150, livre = $('.vestai p').offsetTop - topo - 16, estreita = innerWidth <= 1180, meio = estreita ? topo + livre / 2 : cv.clientHeight / 2;
  // o nome sobe um pouco quando a tela é baixa, para não encostar no texto
  $('.vestai').style.setProperty('--meio', Math.min(meio, estreita ? meio : topo + livre - Math.min(innerWidth * .3, innerHeight * .5) * .37) + 'px');
  gl.uniform1f(U.H, estreita ? Math.min(W * .72, livre * escala) : Math.min(W * .84, H * .8));
  gl.uniform2f(U.rot, rx, ry); gl.uniform2f(U.C, W / 2, H - meio * escala); gl.uniform3f(U.bg, .035, .035, .038);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}
cv.addEventListener('pointerdown', e => { pega = { x: e.clientX, y: e.clientY, d: 0 }; vx = 0; cv.setPointerCapture(e.pointerId); });
cv.addEventListener('pointermove', e => {
  if (!pega) return;
  const dx = e.clientX - pega.x, dy = e.clientY - pega.y;
  pega.x = e.clientX; pega.y = e.clientY; pega.d += Math.abs(dx) + Math.abs(dy);
  rx -= dx * .009; ry = limite(ry - dy * .005, -.5, .7); vx = -dx * .4;
});
cv.addEventListener('pointerup', () => { if (pega && pega.d < 6) { f0 = f1; f1 = (f1 + 1) % 4; fm = 0; vx = 6; $('.vestai').style.setProperty('--cena', ['#3a3a3d', '#14286b', '#5c0f14', '#8a4b00'][f1]); } pega = null; });
cv.addEventListener('pointercancel', () => pega = null);
cv.addEventListener('click', e => e.preventDefault()); // não abre o GitHub ao mexer na camiseta
cv.addEventListener('dragstart', e => e.preventDefault());
$('.vestai').draggable = false;

/* ---------- um relógio só, e só para o que está na tela ---------- */
let raf = 0, antes = 0, antesCena = 0;
const visiveis = new Set(), naTela = e => visiveis.has(e);
const olheiro = new IntersectionObserver(l => l.forEach(e => visiveis[e.isIntersecting ? 'add' : 'delete'](e.target)));
[rede, mundo, pista, cv, foto, cenario, cenasEmprego[0].q('canvas'), ...cenasEmprego.map(s => s.el)].forEach(e => olheiro.observe(e));
new IntersectionObserver((l, o) => l.some(e => e.isIntersecting) && ligada() && (compilar(), o.disconnect()), { rootMargin: '200% 0px' }).observe(cv);
function quadro(agora) {
  raf = requestAnimationFrame(quadro);
  // tela de 120 Hz não precisa do dobro do trabalho no celular
  if (leve && agora - antes < 12) return;
  const ms = agora - antes, dtFoto = Math.min(ms, 50) / 1000; antes = agora;
  if (naTela(foto) || naTela(cenario)) moverFoto(agora / 1000, dtFoto);
  if (naTela(pista)) {
    if (ms < 900) mediaPista += (ms - mediaPista) * .1;
    if (++esperaPista > 20 && mediaPista > 24 && tetoPista > .8) { tetoPista *= .75; esperaPista = 0; mediaPista = 16; }
    desenharPista(agora / 1000, dtFoto);
  }
  if (naTela(cv) && pronto && ms < 900) { // se a camiseta pesar, ela perde nitidez, não fluidez
    media += (ms - media) * .1;
    if (++espera > 20 && media > 24 && escala > .45) { escala *= .75; espera = 0; media = 16; }
  }
  // o resto se move devagar: no celular, 30 quadros por segundo bastam
  if (leve && agora - antesCena < 30) return;
  const dt = Math.min(agora - antesCena, 50) / 1000, passou = Math.min(agora - antesCena, 250) / 1000; antesCena = agora;
  if (naTela(rede)) desenharRede(agora / 1000, dt);
  if (naTela(mundo)) desenharMundo(agora / 1000, dt);
  cenasEmprego.forEach(s => naTela(s.el) && andar(s, passou));
  if (naTela(cenasEmprego[0].q('canvas'))) cenasEmprego[0].desenhar(agora / 1000, dt);
  if (naTela(cv)) desenharCamisa(agora / 1000, dt);
}
function ligar() { antes = performance.now(); if (!raf) quadro(antes); }
function desligar() { cancelAnimationFrame(raf); raf = 0; }
document.addEventListener('visibilitychange', () => document.hidden ? desligar() : ligada() && ligar());

traduzir(document.body);

// a página já abre na versão com IA
if (ligada()) {
  preparar(true); medir(); ligar(); rolar();
  if (location.hash) try { $(location.hash)?.scrollIntoView({ behavior: 'instant' }); } catch {}
}
}
