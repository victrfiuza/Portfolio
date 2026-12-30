// Versão da IA. Sem este arquivo, o site feito à mão continua funcionando.
{
const raiz = document.documentElement;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calmo = matchMedia('(prefers-reduced-motion: reduce)');
const ligada = () => raiz.classList.contains('ia');
const limite = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

// peças que só existem na versão da IA
document.body.insertAdjacentHTML('beforeend', '<button id="voltar">Voltar pra versão do Victor</button>');
$('.sobre').insertAdjacentHTML('beforeend', '<canvas id="rede" role="img" aria-label="Rede animada com 60 pontos, um para cada microsserviço"></canvas>');
$('.vestai').insertAdjacentHTML('beforeend', '<div class="arte"><canvas id="camisa" role="img" aria-label="Camiseta em 3D: arraste para girar, clique para trocar a estampa"></canvas></div>');
$('.portfolio').insertAdjacentHTML('beforeend', '<div class="arte" role="img" aria-label="Foto dividida: metade em preto e branco, metade colorida"></div>');

$('.vestai').insertAdjacentHTML('beforeend', '<div class="arte dica">Arraste a camiseta. Clique para trocar a estampa.</div>');
$('.empregos').insertAdjacentHTML('beforebegin', '<div class="rolo" aria-hidden="true">202<div><i>5<br>4<br>3</i></div></div>');
$('.contato .lista').insertAdjacentHTML('beforebegin', `<div class="conversa">
  <p>Oi, Victor! Sou <button data-i="0"></button> e queria falar sobre <button data-i="1"></button>. Podemos conversar <button data-i="2"></button>?</p>
  <div class="acoes"><a class="botao" id="enviar">Abrir no e-mail</a><button class="botao" id="copiar">Copiar mensagem</button><small id="aviso" aria-live="polite">Clique nas palavras em preto para montar a sua.</small></div>
</div>`);
$('footer').insertAdjacentHTML('afterbegin', `<div class="fim"><img src="img/eu.jpg" alt="">
  <strong>Foi isso!</strong><span>A IA caprichou, mas quem escolheu a foto, as ideias e o que ficou de fora fui eu.</span>
  <button class="botao" id="fechar">Voltar pra versão do Victor</button></div>`);

/* ---------- a mensagem que se escreve clicando ---------- */
const opcoes = [
  ['do RH', 'dev também', 'da liderança técnica', 'só uma pessoa curiosa'],
  ['uma vaga', 'um projeto', 'o VestAI', 'Hotel Diablo'],
  ['esta semana', 'hoje', 'na semana que vem', 'quando der']];
const escolha = [0, 0, 0], palavras = $$('.conversa p button');
const mensagem = () => `Oi, Victor! Sou ${opcoes[0][escolha[0]]} e queria falar sobre ${opcoes[1][escolha[1]]}. Podemos conversar ${opcoes[2][escolha[2]]}?`;
function escrever() {
  palavras.forEach((b, i) => { b.textContent = opcoes[i][escolha[i]]; b.setAttribute('aria-label', b.textContent + ', clique para trocar'); });
  $('#enviar').href = 'mailto:victorfiuza@icloud.com?subject=' + encodeURIComponent('Vi seu portfólio') + '&body=' + encodeURIComponent(mensagem());
}
palavras.forEach((b, i) => b.addEventListener('click', () => {
  escolha[i] = (escolha[i] + 1) % 4; escrever();
  if (!calmo.matches) b.animate([{ transform: 'translateY(.3em) rotate(-3deg)' }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,1.8,.4,1)' });
}));
$('#copiar').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(mensagem()); $('#aviso').textContent = 'Copiada! É só colar no e-mail ou no LinkedIn.'; }
  catch { $('#aviso').textContent = 'Não deu para copiar daqui. Meu e-mail: victorfiuza@icloud.com'; }
});
escrever();

/* ---------- troca de versão ---------- */
const h1 = $('h1'), nome = h1.textContent, textos = $$('.sobre p').map(p => [p, p.textContent]);
function preparar(ia) {
  h1.textContent = nome;
  textos.forEach(([p, t]) => p.textContent = t);
  $('#trocar').textContent = ia ? 'Voltar pra versão do Victor' : 'Ver a versão da IA';
  if (!ia) return;
  textos.forEach(([p, t]) => p.innerHTML = t.split(' ').map(w => `<span>${w}</span>`).join(' '));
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
    const s = $$('section').find(s => s.getBoundingClientRect().bottom > innerHeight * .4) || $('section');
    raiz.classList.toggle('ia', ia);
    preparar(ia);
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

/* ---------- o que acompanha a rolagem ---------- */
const foto = $('.home-img');
function rolar() {
  if (!ligada()) return $$('.navlist a').forEach(a => a.removeAttribute('aria-current'));
  const v = innerHeight, k = limite(scrollY / (v * .9));
  foto.style.setProperty('--abre', calmo.matches ? 0 : k * k * (3 - 2 * k));
  const fim = $('.fim').getBoundingClientRect();
  $('#voltar').classList.toggle('visivel', scrollY > v * .6 && fim.top > v * .7);
  $('.fim').style.setProperty('--sem-cor', limite((v * .55 - fim.top) / (v * .5)));

  // o contador acompanha o emprego que está no meio da tela
  const C = $$('.empregos li').map(l => { const r = l.getBoundingClientRect(); return r.top + r.height / 2; });
  let n = 0;
  for (let i = 0; i < C.length - 1; i++) { const m = limite(((v * .5 - C[i]) / (C[i + 1] - C[i]) - .3) / .4); n += m * m * (3 - 2 * m); }
  $('.rolo').style.setProperty('--n', n);
  const w = $$('.sobre p span'), r = w[0].getBoundingClientRect(), u = w[w.length - 1].getBoundingClientRect();
  const lidas = limite((v * .78 - r.top) / (u.bottom - r.top + v * .12)) * w.length;
  w.forEach((s, i) => s.classList.toggle('lida', i < lidas));
  const atual = $$('section').filter(s => s.getBoundingClientRect().top < v * .45).pop();
  $$('.navlist a').forEach(a => a.hash === '#' + atual.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
}
addEventListener('scroll', rolar, { passive: true });
addEventListener('resize', rolar);

/* ---------- o que acompanha o mouse ---------- */
$('.home').addEventListener('pointermove', e => {
  if (!ligada() || calmo.matches || e.pointerType !== 'mouse') return;
  foto.style.setProperty('--mx', (.5 - e.clientX / innerWidth) * 24 + 'px');
  foto.style.setProperty('--my', (.5 - e.clientY / innerHeight) * 18 + 'px');
});
$$('.portfolio .arte').forEach(c => {
  c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width;
    c.style.setProperty('--corte', limite(x, .02, .98) * 100 + '%');
  });
});

/* ---------- 60 microsserviços conversando ---------- */
const rede = $('#rede'), rc = rede.getContext('2d');
let sorte = 7; const acaso = () => (sorte = sorte * 16807 % 2147483647) / 2147483647;
const nos = Array.from({ length: 60 }, (_, i) => ({ x: (i % 12 + .5 + (acaso() - .5) * .8) / 12, y: (Math.floor(i / 12) + .5 + (acaso() - .5) * .8) / 5, f: acaso() * 6.28, r: 3 + acaso() * 4 }));
const fios = [];
nos.forEach((a, i) => nos.map((b, j) => [Math.hypot((a.x - b.x) * 3, a.y - b.y), j]).sort((p, q) => p[0] - q[0]).slice(1, 4).forEach(([, j]) => {
  if (!fios.some(f => f.a === j && f.b === i)) fios.push({ a: i, b: j, t: acaso() * 5 });
}));
let mira = null;
rede.addEventListener('pointermove', e => { const r = rede.getBoundingClientRect(); mira = { x: e.clientX - r.left, y: e.clientY - r.top }; });
rede.addEventListener('pointerleave', () => mira = null);
function desenharRede(t) {
  const w = rede.clientWidth, h = rede.clientHeight, d = Math.min(devicePixelRatio || 1, 2);
  if (rede.width !== Math.round(w * d) || rede.height !== Math.round(h * d)) { rede.width = Math.round(w * d); rede.height = Math.round(h * d); }
  rc.setTransform(d, 0, 0, d, 0, 0); rc.clearRect(0, 0, w, h);
  const p = nos.map(n => {
    let x = n.x * w + Math.sin(t * .7 + n.f) * 7, y = 12 + n.y * (h - 24) + Math.cos(t * .6 + n.f) * 7, q = 0;
    if (mira) { const dx = x - mira.x, dy = y - mira.y, l = Math.hypot(dx, dy) || 1; q = limite(1 - l / 150); x += dx / l * q * 26; y += dy / l * q * 26; }
    return { x, y, q, r: n.r };
  });
  rc.lineWidth = 1;
  for (const f of fios) {
    const a = p[f.a], b = p[f.b];
    rc.strokeStyle = `rgba(22,22,23,${.16 + Math.max(a.q, b.q) * .6})`;
    rc.beginPath(); rc.moveTo(a.x, a.y); rc.lineTo(b.x, b.y); rc.stroke();
    const k = (t * .8 + f.t) % 5;
    if (k < 1) { rc.fillStyle = '#161617'; rc.beginPath(); rc.arc(a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k, 2.4, 0, 7); rc.fill(); }
  }
  rc.fillStyle = '#161617';
  for (const n of p) { rc.beginPath(); rc.arc(n.x, n.y, n.r + n.q * 5, 0, 7); rc.fill(); }
}

/* ---------- camiseta 3D do VestAI (GLSL) ---------- */
const SHADER = `precision highp float;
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
float shad(vec3 o,vec3 l){float r=1.,t=.04;for(int i=0;i<22;i++){float h=map(o+l*t);r=min(r,7.*h/t);t+=clamp(h,.04,.2);if(r<.01||t>3.2)break;}return clamp(r,0.,1.);}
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
  for(int i=0;i<110;i++){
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
let gl, U = {}, falhou = false, escala = Math.min(devicePixelRatio || 1, 1.6), lento = 0;
let rx = -.35, ry = .08, vx = 0, pega = null, f0 = 1, f1 = 1, fm = 1;
function iniciar() {
  if (gl || falhou) return !falhou;
  gl = cv.getContext('webgl', { alpha: true, antialias: false });
  if (!gl) return !(falhou = true);
  const p = gl.createProgram();
  for (const [tipo, codigo] of [[gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'], [gl.FRAGMENT_SHADER, SHADER]]) {
    const s = gl.createShader(tipo); gl.shaderSource(s, codigo); gl.compileShader(s); gl.attachShader(p, s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return !(falhou = true);
  gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  for (const n of ['F0', 'F1', 'FM', 'H', 'rot', 'C', 'bg']) U[n] = gl.getUniformLocation(p, n);
  return true;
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
  gl.uniform1f(U.F0, f0); gl.uniform1f(U.F1, f1); gl.uniform1f(U.FM, fm); gl.uniform1f(U.H, Math.min(W * .84, H * .8));
  gl.uniform2f(U.rot, rx, ry); gl.uniform2f(U.C, W / 2, H / 2); gl.uniform3f(U.bg, .035, .035, .038);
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
let raf = 0, antes = 0;
const naTela = e => { const r = e.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
function quadro(agora) {
  raf = requestAnimationFrame(quadro);
  const ms = agora - antes, dt = Math.min(ms, 50) / 1000; antes = agora;
  if (naTela(rede)) desenharRede(calmo.matches ? 0 : agora / 1000);
  if (naTela(cv)) {
    lento = ms > 30 && ms < 900 ? lento + 1 : Math.max(0, lento - 1);
    if (lento > 14 && escala > .5) { escala *= .8; lento = 0; }
    desenharCamisa(agora / 1000, dt);
  }
}
function ligar() { antes = performance.now(); if (!raf) quadro(antes); }
function desligar() { cancelAnimationFrame(raf); raf = 0; }
document.addEventListener('visibilitychange', () => document.hidden ? desligar() : ligada() && ligar());
}
