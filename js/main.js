(() => {
const C = window.WOODDUST || {}, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
document.documentElement.classList.toggle('parado', calmo);

/* ---------- links ---------- */
const zap = m => `https://wa.me/${C.whatsapp || ''}?text=${encodeURIComponent(m)}`;
const abre = (a, url) => { a.href = url; a.target = '_blank'; a.rel = 'noopener'; };
$$('[data-zap]').forEach(a => abre(a, zap(a.dataset.zap)));
$$('[data-mapa]').forEach(a => abre(a, C.mapa));
$$('[data-rede]').forEach(a => C[a.dataset.rede] ? abre(a, C[a.dataset.rede]) : a.hidden = true);

/* ---------- pedido ---------- */
const form = $('.contato form'), previa = $('.previa');
const recado = () => {
  const d = form.detalhe.value.trim();
  return `Olá, Guilherme! Quero um orçamento para ${form.peca.value}.${d ? ' Detalhes: ' + d : ''}`;
};
const enviar = $('.enviar');
const mostra = () => { previa.textContent = `“${recado()}”`; abre(enviar, zap(recado())); };
form.addEventListener('input', mostra); mostra();
form.addEventListener('submit', e => { e.preventDefault(); enviar.click(); });

/* ---------- borda orgânica ---------- */
const sorteio = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
$$('[data-borda],.carregando .abertura').forEach(sec => {
  const r = sorteio((+sec.dataset.borda || 77) * 7919), W = 1800, H = 110, f = [];
  for (let i = 0; i < 9; i++) f.push([(i + 1) * (1.1 + r()), r() * 6.28, 15 / (i * .75 + 1)]);
  const nos = [0, 1, 2].map(() => [r() * W, 40 + r() * 70, 14 + r() * 16]);
  const y = x => 34 + f.reduce((s, [a, b, c]) => s + Math.sin(x / W * 6.28 * a + b) * c, 0) + nos.reduce((s, [c, l, h]) => s + h * Math.exp(-(((x - c) / l) ** 2)), 0);
  const linha = (extra, rug) => {
    let d = `M0 0`;
    for (let x = 0; x <= W; x += rug ? 5 : 9) d += `L${x} ${clamp(y(x) + extra(x) + (rug ? (r() - .5) * rug : 0), 1, H).toFixed(1)}`;
    return d + `L${W} 0Z`;
  };
  const cor = getComputedStyle(sec).backgroundColor, escuro = sec.matches('.escuro,.abertura');
  const casca = x => 11 + 6 * Math.sin(x / 47) + 4 * Math.sin(x / 13);
  sec.insertAdjacentHTML('beforeend', `<svg class="borda" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
    <path fill="${escuro ? '#6B4326' : '#4A2C19'}" d="${linha(casca, 5)}"/><path fill="${escuro ? '#8A5A33' : '#7A4C2A'}" d="${linha(x => casca(x) * .55, 4)}"/>
    <path fill="${escuro ? '#A9713F' : '#D9A867'}" d="${linha(x => 3.2 + 1.6 * Math.sin(x / 90), 0)}"/><path fill="${cor}" d="${linha(() => 0, 0)}"/></svg>`);
});

/* ---------- tinta do manifesto ---------- */
const tinta = $('.tinta'); let palavras = [];
if (!calmo) {
  const t = tinta.textContent; tinta.setAttribute('aria-label', t); tinta.setAttribute('role', 'text');
  tinta.innerHTML = t.split(' ').map(p => `<span aria-hidden="true">${p}</span>`).join(' ');
  palavras = $$('span', tinta);
}

/* ---------- pó de serra ---------- */
const po = $('.po'), hero = $('.hero'), rato = { x: -999, y: -999, vx: 0, vy: 0 };
let graos = [], pw, ph; const px = po.getContext('2d');
const novo = () => ({ x: Math.random() * pw, y: Math.random() * ph, z: .25 + Math.random() ** 2, a: Math.random() * 6.3, vx: 0, vy: 0 });
const medePo = () => {
  const d = Math.min(devicePixelRatio, innerWidth > 820 ? 2 : 1.5); pw = hero.clientWidth; ph = hero.clientHeight;
  po.width = pw * d; po.height = ph * d; px.setTransform(d, 0, 0, d, 0, 0);
  graos = Array.from({ length: Math.min(150, pw / 9) }, novo);
};
hero.addEventListener('pointermove', e => { const b = hero.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; rato.vx = x - rato.x; rato.vy = y - rato.y; rato.x = x; rato.y = y; });
const pintaPo = t => {
  px.clearRect(0, 0, pw, ph); px.fillStyle = '#F0C98C';
  for (const g of graos) {
    const dx = g.x - rato.x, dy = g.y - rato.y, q = dx * dx + dy * dy;
    if (q < 16000) { const f = (1 - q / 16000) * .06; g.vx += clamp(rato.vx, -30, 30) * f; g.vy += clamp(rato.vy, -30, 30) * f; }
    g.vx *= .955; g.vy *= .955;
    g.x += g.vx + Math.sin(t / 2600 + g.a) * .22 * g.z + .12; g.y += g.vy + .26 * g.z;
    if (g.y > ph + 5) { g.y = -5; g.x = Math.random() * pw; } if (g.x > pw + 5) g.x = -5; if (g.x < -5) g.x = pw + 5;
    px.globalAlpha = (.2 + .5 * (.5 + .5 * Math.sin(t / 1300 + g.a))) * Math.min(1, g.z + .2);
    px.beginPath(); px.ellipse(g.x, g.y, 1.7 * g.z + .3, .9 * g.z + .3, g.a + t / 3000, 0, 6.3); px.fill();
  }
  rato.vx *= .8; rato.vy *= .8;
};

/* ---------- anéis da madeira (WebGL) ---------- */
const FRAG = `#version 300 es
precision highp float; out vec4 o; uniform vec2 R,C; uniform float S,G; uniform vec2 L;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
void main(){
  vec2 p=(gl_FragCoord.xy-C)/S; float r=length(p); vec2 d=p/max(r,1e-4); float a=atan(p.y,p.x);
  float q=r*(1.+.26*(fb(d*1.3+3.)-.5)+.10*(fb(p*3.2+9.)-.5)*smoothstep(0.,.3,r));
  float casca=.05+.02*fb(d*9.); float borda=G-casca+.012*(fb(d*26.)-.5);
  float fim=G+.03*(fb(d*34.)-.5);
  float w=1.6/S; float alfa=1.-smoothstep(fim-w,fim+w,q);
  float x=q*30.+1.5*n(vec2(q*9.,4.)); float f=fract(x), id=floor(x);
  float aa=clamp(fwidth(x)*1.2,.02,.5);
  float tarde=smoothstep(.25,.92,f)*(1.-smoothstep(1.-aa,1.,f)); tarde*=.55+.6*h(vec2(id,2.));
  float raio=pow(n(vec2(a*70.,q*5.)),3.); float poro=n(p*S*.55); float fibra=fb(p*vec2(60.,60.)+fb(p*8.)*4.);
  vec3 alb=vec3(.80,.60,.37), cer=vec3(.50,.27,.125);
  float k=smoothstep(G*.80,G*.55,q+.05*(fb(d*3.)-.5));
  vec3 c=mix(alb,cer,k*.85); c*=1.-.50*tarde; c*=.86+.26*fibra; c+=raio*.10*vec3(1.,.8,.5); c*=1.-.22*step(.78,poro)*(1.-tarde);
  // trincas de secagem
  for(int i=0;i<4;i++){float fi=float(i);float a0=-2.5+fi*1.63+.3*h(vec2(fi,1.));float da=abs(sin((a-a0)*.5+.02*(fb(vec2(q*14.,fi))-.5)))*2.;
    float dentro=cos(a-a0)>0.?1.:0.; float tam=smoothstep(.0,.07,q)*(1.-smoothstep(G*(.35+.12*fi),G*(.55+.12*fi),q));
    c*=1.-.85*dentro*tam*(1.-smoothstep(.002,.006+.004*tam,da*q));}
  // luz rasante segue o cursor
  float alt=tarde*.5+fibra*.35; vec2 g=vec2(dFdx(alt),dFdy(alt)); vec3 N=normalize(vec3(-g*1.6,1.));
  vec3 l=normalize(vec3((L-gl_FragCoord.xy)/S,.55)); float dif=max(dot(N,l),0.); float esp=pow(max(dot(N,normalize(l+vec3(0,0,1))),0.),34.);
  c*=.42+.82*dif; c+=esp*.17*vec3(1.,.85,.62);
  // casca
  float cb=fb(vec2(a*16.,q*46.)); vec3 bark=mix(vec3(.12,.065,.04),vec3(.42,.26,.155),cb)*(.55+.7*dif);
  float eb=smoothstep(borda-w,borda+w,q); c=mix(c,bark,eb); c*=1.-.45*smoothstep(borda-.012,borda,q)*(1.-eb);
  // anéis das etapas
  for(int i=0;i<4;i++){float ri=.25+.22*float(i); float on=smoothstep(ri+.03,ri+.10,G); c+=on*(1.-smoothstep(.0014,.0034,abs(q-ri)))*vec3(.95,.70,.38)*.85;}
  o=vec4(c*alfa,alfa);
}`;
const tela = $('.aneis'), proc = $('.processo'), itens = $$('ol li', proc); let gl, U = {}, luz = [0, 0], alvo = null;
const preparaGL = () => {
  gl = tela.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false }); if (!gl) return;
  const pr = gl.createProgram();
  for (const [t, s] of [[gl.VERTEX_SHADER, '#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(p,0,1);}'], [gl.FRAGMENT_SHADER, FRAG]]) {
    const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); gl.attachShader(pr, x);
    if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x));
  }
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { gl = null; return; }
  gl.useProgram(pr); for (const k of 'RCSGL') U[k] = gl.getUniformLocation(pr, k);
};
let ultimo = '', nitidez = 1, lentos = 0, quadros = 0;
/* se o aparelho não acompanhar, baixa a resolução do tronco em vez de travar */
const regula = dt => {
  if (dt > 250) return; quadros++; if (dt > 24) lentos++;
  if (quadros === 20) { if (lentos > 9 && nitidez > .45) { nitidez *= .75; ultimo = ''; } quadros = lentos = 0; }
};
const pintaAneis = g => {
  if (!gl) return;
  const d = Math.min(devicePixelRatio, innerWidth > 820 ? 1.5 : 1.25) * nitidez, w = Math.round(tela.clientWidth * d), hh = Math.round(tela.clientHeight * d), cel = innerWidth <= 820;
  const S = cel ? Math.min(w * .56, hh * .33) : Math.min(hh * .56, w * .33);
  const cx = cel ? w * .5 : w * .7, cy = cel ? hh * .64 : hh * .5;
  const lx = alvo ? alvo[0] * d : cx - S * .5, ly = alvo ? hh - alvo[1] * d : cy + S * .7;
  luz[0] += (lx - luz[0]) * .09; luz[1] += (ly - luz[1]) * .09;
  const chave = [w, hh, g.toFixed(4), luz[0] | 0, luz[1] | 0].join(); if (chave === ultimo) return; ultimo = chave;
  if (tela.width !== w || tela.height !== hh) { tela.width = w; tela.height = hh; }
  gl.viewport(0, 0, w, hh); gl.clearColor(0, 0, 0, 0); gl.disable(gl.SCISSOR_TEST); gl.clear(gl.COLOR_BUFFER_BIT);
  const raio = Math.ceil(S * (g + .06) * 1.24); gl.enable(gl.SCISSOR_TEST); gl.scissor(Math.floor(cx - raio), Math.floor(cy - raio), raio * 2, raio * 2);
  gl.uniform2f(U.R, w, hh); gl.uniform2f(U.C, cx, cy); gl.uniform1f(U.S, S); gl.uniform1f(U.G, g); gl.uniform2f(U.L, luz[0], luz[1]);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
};
proc.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const b = tela.getBoundingClientRect(); alvo = [e.clientX - b.left, e.clientY - b.top]; });

/* ---------- rolagem ---------- */
const topo = $('.topo'), fotoHero = $('.hero-foto img'), pan = $('.panorama'), panImg = $('img', pan), pecas = $('.pecas'), trilho = $('.trilho'), fixo = $('.zap-fixo'), contato = $('.contato');
let percurso = 0, lateral = false, antes = 0; const suave = {};
const mede = () => {
  medePo(); lateral = !calmo && innerWidth > 820;
  if (lateral) { percurso = Math.max(0, trilho.scrollWidth - innerWidth); pecas.style.height = `calc(100svh + ${percurso}px)`; }
  else { pecas.style.height = ''; trilho.style.transform = ''; }
};
const lerp = (k, v, t = .12) => suave[k] = Math.abs(v - (suave[k] ?? v)) < .0002 ? v : (suave[k] ?? v) + (v - (suave[k] ?? v)) * t;
const topoEstado = () => {
  const y = scrollY; topo.classList.toggle('rolou', y > innerHeight * .75);
  if (Math.abs(y - antes) > 6) { topo.classList.toggle('some', y > antes && y > innerHeight * .75); antes = y; }
  fixo.classList.toggle('mostra', y > innerHeight * .8 && contato.getBoundingClientRect().top > innerHeight * .7);
};
addEventListener('scroll', topoEstado, { passive: true });

/* teclado: traz a peça focada para a tela */
trilho.addEventListener('focusin', e => {
  const p = e.target.closest('.peca'); if (!p || !lateral || !p.matches(':focus-visible')) return;
  trilho.parentElement.scrollLeft = 0;
  scrollTo({ top: pecas.offsetTop + clamp(p.offsetLeft - innerWidth * .25, 0, percurso), behavior: 'instant' });
});

/* o laço só roda enquanto alguma seção animada está na tela */
const naTela = new Set(); let rodando = false, tAntes = 0;
const quadro = t => {
  const H = innerHeight, dt = t - tAntes; tAntes = t;
  if (naTela.has(hero)) { const bh = hero.getBoundingClientRect(); pintaPo(t); const p = lerp('h', clamp(-bh.top / H)); fotoHero.style.transform = `translateY(${p * 14}%) scale(${1 + p * .08})`; }
  if (naTela.has(tinta)) {
    const bt = tinta.getBoundingClientRect(), p = lerp('t', clamp((H * .88 - bt.top) / (bt.height + H * .38))) * (palavras.length + 6);
    palavras.forEach((s, i) => { const o = clamp(.2 + (p - i) / 6 * .8, .2, 1).toFixed(2); if (s._o !== o) s.style.opacity = s._o = o; });
  }
  if (naTela.has(pan)) { const b = pan.getBoundingClientRect(); panImg.style.transform = `translateY(${-19 * lerp('p', clamp((H - b.top) / (H + b.height)))}%)`; }
  if (lateral && naTela.has(pecas)) trilho.style.transform = `translate3d(${-percurso * lerp('g', clamp(-pecas.getBoundingClientRect().top / percurso), .14)}px,0,0)`;
  if (naTela.has(proc)) {
    const b = proc.getBoundingClientRect(), p = clamp(-b.top / (b.height - H)), e = Math.min(3, Math.floor(p * 4));
    if (e !== etapa) { itens.forEach((li, i) => li.classList.toggle('ativo', i === e)); etapa = e; }
    pintaAneis(.31 + .66 * lerp('a', clamp(p * 1.12), .08)); regula(dt);
  }
  if (rodando = naTela.size > 0) requestAnimationFrame(quadro);
};
let etapa = -1;
if (!calmo) {
  const olho = new IntersectionObserver(es => {
    es.forEach(e => naTela[e.isIntersecting ? 'add' : 'delete'](e.target));
    if (naTela.size && !rodando) { rodando = true; requestAnimationFrame(quadro); }
  }, { rootMargin: '10%' });
  [hero, tinta, pan, pecas, proc].forEach(s => olho.observe(s));
}
/* prepara com antecedência o que pesa: fotos da galeria e o tronco */
const cedo = (alvo, faz) => new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); faz(); } }, { rootMargin: '150% 0px' }).observe(alvo);
cedo(pecas, () => $$('img', trilho).forEach(i => i.loading = 'eager'));
cedo(proc, () => { preparaGL(); if (calmo) pintaAneis(.97); });

mede(); topoEstado();
let espera, larg = innerWidth, alt = innerHeight;
addEventListener('resize', () => {
  /* no celular a barra do navegador some e volta: isso não é uma mudança de tela */
  if (innerWidth === larg && innerWidth <= 820 && Math.abs(innerHeight - alt) < 160) return;
  larg = innerWidth; alt = innerHeight; clearTimeout(espera);
  espera = setTimeout(() => { mede(); ultimo = ''; if (calmo) pintaAneis(.97); }, 150);
});
const remede = () => { if (lateral) mede(); };
addEventListener('load', remede); document.fonts?.ready.then(remede);

/* ---------- abertura ---------- */
const raiz = document.documentElement, abertura = $('.abertura');
if (raiz.classList.contains('carregando')) {
  const voltas = $$('path', abertura), partes = [document.fonts?.ready, fotoHero.decode?.().catch(() => {}), $('img', abertura).decode?.().catch(() => {})];
  let prontas = 0; const avanca = () => voltas.forEach((v, i) => v.style.strokeDashoffset = 1 - clamp((prontas + 1) - i));
  const espere = ms => new Promise(ok => setTimeout(ok, ms));
  requestAnimationFrame(() => requestAnimationFrame(avanca));
  /* uma volta por vez, no mínimo 1,1 s e no máximo 3 s */
  const passos = partes.reduce((p, x) => p.then(() => Promise.all([x, espere(230)])).then(() => { prontas++; avanca(); }), espere(180));
  Promise.race([passos.then(() => espere(420)), espere(3000)]).then(() => {
    prontas = 4; avanca(); abertura.classList.add('sai'); raiz.classList.add('abrindo');
    setTimeout(() => raiz.classList.remove('carregando', 'abrindo'), 1000);
  });
}
})();
