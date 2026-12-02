// Celda galvánica (pila de Daniell) · actividad para identificar sus partes
(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SVGNS = 'http://www.w3.org/2000/svg';
  const VB = { w: 1200, h: 850 }, ALTO = 44;

  // g: 0 partes · 1 electrodos y procesos · 2 reacciones
  const ETIQ = [
    { id: 'flujo', txt: 'Flujo de electrones', g: 0 },
    { id: 'volt', txt: 'Voltímetro', g: 0 },
    { id: 'puente', txt: 'Puente salino', g: 0 },
    { id: 'zn', txt: 'Zn (zinc)', g: 0 },
    { id: 'cu', txt: 'Cu (cobre)', g: 0 },
    { id: 'znso4', txt: 'ZnSO₄ (aq)', g: 0 },
    { id: 'cuso4', txt: 'CuSO₄ (aq)', g: 0 },
    { id: 'anodo', txt: 'Ánodo (−)', g: 1 },
    { id: 'catodo', txt: 'Cátodo (+)', g: 1 },
    { id: 'oxidacion', txt: 'Oxidación', g: 1 },
    { id: 'reduccion', txt: 'Reducción', g: 1 },
    { id: 'semi-ox', txt: 'Zn → Zn²⁺ + 2e⁻', g: 2 },
    { id: 'semi-red', txt: 'Cu²⁺ + 2e⁻ → Cu', g: 2 },
    { id: 'global', txt: 'Zn + Cu²⁺ → Zn²⁺ + Cu', g: 2 },
    { id: 'falsa1', txt: 'Cu → Cu²⁺ + 2e⁻', g: 2 },
    { id: 'falsa2', txt: 'Zn²⁺ + 2e⁻ → Zn', g: 2 },
  ];
  const GRUPOS = ['Partes de la pila', 'Electrodos y procesos', 'Reacciones'];

  // sx, sy: centro del recuadro · tx, ty: punto de la ilustración al que apunta
  const HUECOS = [
    { id: 'flujo', n: 1, resp: 'flujo', sx: 190, sy: 40, w: 230, tx: 400, ty: 75, pista: 'Flecha sobre el cable', ayuda: 'es lo que viaja por el cable de un electrodo al otro.' },
    { id: 'sentido', n: 2, tipo: 'dir', sx: 1010, sy: 40, w: 230, tx: 800, ty: 75, pista: 'Sentido del flujo de electrones', ayuda: 'los electrones salen del metal que se oxida (el que pierde electrones) y van hacia el otro.' },
    { id: 'volt', n: 3, resp: 'volt', sx: 600, sy: 26, w: 180, tx: 600, ty: 76, pista: 'Aparato en medio del cable', ayuda: 'mide la diferencia de potencial, en volts, entre los dos electrodos.' },
    { id: 'puente', n: 4, resp: 'puente', sx: 600, sy: 300, w: 180, tx: 600, ty: 243, pista: 'Tubo que une los dos vasos', ayuda: 'contiene una sal que cierra el circuito y mantiene equilibradas las cargas.' },
    { id: 'zn', n: 5, resp: 'zn', sx: 115, sy: 250, w: 190, tx: 310, ty: 250, pista: 'Barra del vaso izquierdo (gris)', ayuda: 'cada metal está sumergido en una sal de su propio ion; el gris plateado es el zinc.' },
    { id: 'cu', n: 6, resp: 'cu', sx: 1085, sy: 250, w: 190, tx: 890, ty: 250, pista: 'Barra del vaso derecho (rojiza)', ayuda: 'el metal de color rojizo es el cobre.' },
    { id: 'znso4', n: 7, resp: 'znso4', sx: 115, sy: 520, w: 190, tx: 268, ty: 520, pista: 'Disolución del vaso izquierdo (incolora)', ayuda: 'la barra de zinc está en una disolución de una sal de zinc.' },
    { id: 'cuso4', n: 8, resp: 'cuso4', sx: 1085, sy: 520, w: 190, tx: 935, ty: 520, pista: 'Disolución del vaso derecho (azul)', ayuda: 'las sales de cobre(II) son de color azul.' },
    { id: 'anodo', n: 9, resp: 'anodo', sx: 365, sy: 668, w: 220, tx: 365, ty: 621, pista: 'Nombre del electrodo izquierdo', ayuda: 'el ánodo es el electrodo donde ocurre la oxidación (polo negativo).' },
    { id: 'catodo', n: 10, resp: 'catodo', sx: 835, sy: 668, w: 220, tx: 835, ty: 621, pista: 'Nombre del electrodo derecho', ayuda: 'el cátodo es el electrodo donde ocurre la reducción (polo positivo).' },
    { id: 'proc-a', n: 11, resp: 'oxidacion', sx: 365, sy: 718, w: 220, pista: 'Proceso en el electrodo izquierdo', ayuda: 'el zinc pierde electrones: eso es una oxidación.' },
    { id: 'proc-c', n: 12, resp: 'reduccion', sx: 835, sy: 718, w: 220, pista: 'Proceso en el electrodo derecho', ayuda: 'los iones de cobre ganan electrones: eso es una reducción.' },
    { id: 'semi-a', n: 13, resp: 'semi-ox', sx: 365, sy: 768, w: 260, pista: 'Semirreacción del electrodo izquierdo', ayuda: 'en la oxidación el metal pierde electrones, así que los electrones quedan a la derecha de la flecha.' },
    { id: 'semi-c', n: 14, resp: 'semi-red', sx: 835, sy: 768, w: 260, pista: 'Semirreacción del electrodo derecho', ayuda: 'en la reducción el ion gana electrones, así que los electrones quedan a la izquierda de la flecha.' },
    { id: 'global', n: 15, resp: 'global', sx: 600, sy: 818, w: 340, pista: 'Reacción global de la pila', ayuda: 'es la suma de las dos semirreacciones: los electrones se cancelan.' },
  ];

  const asig = new Map(); // hueco → etiqueta
  let dir = 0;            // 0 sin elegir · 1 del Zn al Cu · -1 del Cu al Zn
  let armado = null;      // etiqueta elegida para tocar y colocar
  let desbloqueado = false, animando = false;

  // ---------------------------------------------------------------------------
  // Aviso
  // ---------------------------------------------------------------------------
  let avisoT = 0;
  function aviso(msg) {
    const t = $('cg-toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(avisoT);
    avisoT = setTimeout(() => t.classList.remove('show'), 3600);
  }

  // ---------------------------------------------------------------------------
  // Recuadros sobre la ilustración
  // ---------------------------------------------------------------------------
  const pct = (v, total) => `${(v / total) * 100}%`;
  const contHuecos = $('cg-huecos');
  for (const h of HUECOS) {
    const el = document.createElement(h.tipo === 'dir' ? 'div' : 'button');
    el.className = 'hueco' + (h.tipo === 'dir' ? ' dir' : '');
    el.dataset.id = h.id;
    el.style.setProperty('--x', pct(h.sx - h.w / 2, VB.w));
    el.style.setProperty('--y', pct(h.sy - ALTO / 2, VB.h));
    el.style.setProperty('--w', pct(h.w, VB.w));
    el.style.setProperty('--h', pct(ALTO, VB.h));
    if (h.tipo === 'dir') {
      el.setAttribute('role', 'group');
      el.setAttribute('aria-label', `${h.n}. ${h.pista}`);
      el.innerHTML = `<span class="num">${h.n}</span><span class="pista">${h.pista}</span>
        <span class="dir-btns">
          <button type="button" data-d="-1" aria-pressed="false" aria-label="Hacia la izquierda: del cobre al zinc">←</button>
          <button type="button" data-d="1" aria-pressed="false" aria-label="Hacia la derecha: del zinc al cobre">→</button>
        </span>`;
      el.addEventListener('click', (ev) => {
        const b = ev.target.closest('button');
        if (!b) return;
        dir = dir === +b.dataset.d ? 0 : +b.dataset.d;
        el.classList.remove('ok', 'bad');
        pintar();
      });
    } else {
      el.type = 'button';
      el.innerHTML = `<span class="num">${h.n}</span><span class="pista">${h.pista}</span><span class="valor"></span>`;
      el.addEventListener('click', () => {
        if (armado) colocar(h.id, armado);
        else if (asig.has(h.id)) { asig.delete(h.id); el.classList.remove('ok', 'bad'); pintar(); }
        else aviso('Primero elige una etiqueta y luego toca este recuadro.');
      });
    }
    h.el = el;
    contHuecos.append(el);
  }

  // líneas guía y números de la ilustración
  const guias = $('cg-guias'), marcas = $('cg-marcas');
  for (const h of HUECOS) {
    if (h.tx === undefined) continue;
    const x0 = Math.min(Math.max(h.tx, h.sx - h.w / 2), h.sx + h.w / 2);
    const y0 = Math.min(Math.max(h.ty, h.sy - ALTO / 2), h.sy + ALTO / 2);
    guias.insertAdjacentHTML('beforeend', `<line x1="${x0}" y1="${y0}" x2="${h.tx}" y2="${h.ty}"/><circle cx="${h.tx}" cy="${h.ty}" r="5"/>`);
    marcas.insertAdjacentHTML('beforeend', `<g><circle cx="${h.tx}" cy="${h.ty}" r="27"/><text x="${h.tx}" y="${h.ty}">${h.n}</text></g>`);
  }

  // En pantallas angostas los recuadros van en lista: la ilustración se recorta a la pila sola
  // (sin los márgenes que ocupan los recuadros) para que se vea más grande.
  const svg = $('cg-svg');
  new ResizeObserver(([e]) => {
    const lista = e.contentRect.width <= 640;
    svg.setAttribute('viewBox', lista ? '200 45 800 615' : `0 0 ${VB.w} ${VB.h}`);
    svg.style.aspectRatio = lista ? '800 / 615' : '';
  }).observe(document.querySelector('.diagrama-wrap'));

  // ---------------------------------------------------------------------------
  // Etiquetas
  // ---------------------------------------------------------------------------
  const banco = $('cg-banco');
  GRUPOS.forEach((nombre, g) => {
    const fichas = ETIQ.filter((e) => e.g === g).sort(() => Math.random() - 0.5);
    banco.insertAdjacentHTML('beforeend', `<div class="grupo"><h3>${nombre}</h3><div class="fichas">${
      fichas.map((e) => `<button type="button" class="ficha${g === 2 ? ' ecuacion' : ''}" data-id="${e.id}" aria-pressed="false">${e.txt}</button>`).join('')
    }</div></div>`);
  });
  const fichas = [...banco.querySelectorAll('.ficha')];

  function armar(id) {
    armado = armado === id ? null : id;
    fichas.forEach((f) => f.setAttribute('aria-pressed', String(f.dataset.id === armado)));
    $('cg-diagrama').classList.toggle('armando', armado !== null);
  }

  function colocar(hueco, etiqueta) {
    for (const [k, v] of asig) if (v === etiqueta) { asig.delete(k); HUECOS.find((h) => h.id === k).el.classList.remove('ok', 'bad'); }
    asig.set(hueco, etiqueta);
    HUECOS.find((h) => h.id === hueco).el.classList.remove('ok', 'bad');
    armar(null);
    pintar();
  }

  function pintar() {
    const usadas = new Set(asig.values());
    for (const h of HUECOS) {
      if (h.tipo === 'dir') {
        h.el.querySelectorAll('[data-d]').forEach((b) => {
          const on = +b.dataset.d === dir;
          b.classList.toggle('active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        continue;
      }
      const e = ETIQ.find((x) => x.id === asig.get(h.id));
      h.el.querySelector('.valor').textContent = e ? e.txt : '';
      h.el.classList.toggle('lleno', !!e);
      h.el.setAttribute('aria-label', `${h.n}. ${h.pista}: ${e ? e.txt : 'vacío'}`);
    }
    fichas.forEach((f) => f.classList.toggle('usada', usadas.has(f.dataset.id)));
    // flechas del cable
    const lineas = $('cg-flechas').querySelectorAll('line');
    $('cg-flechas').classList.toggle('elegido', dir !== 0);
    lineas.forEach((l) => {
      l.removeAttribute('marker-start');
      l.removeAttribute('marker-end');
      if (dir === 1) l.setAttribute('marker-end', 'url(#punta)');
      if (dir === -1) l.setAttribute('marker-start', 'url(#punta)');
    });
  }

  // arrastrar fichas
  for (const f of fichas) {
    f.addEventListener('click', () => {
      if (f.dataset.arrastrada) { delete f.dataset.arrastrada; return; }
      armar(f.dataset.id);
      if (armado) aviso('Ahora toca el recuadro donde va esta etiqueta.');
    });
    f.addEventListener('pointerdown', (ev) => {
      if (ev.button !== 0) return;
      const x0 = ev.clientX, y0 = ev.clientY;
      let g = null, sobre = null;
      f.setPointerCapture(ev.pointerId);
      const mover = (m) => {
        if (!g) {
          if (Math.hypot(m.clientX - x0, m.clientY - y0) < 6) return;
          g = f.cloneNode(true);
          g.classList.add('fantasma');
          g.setAttribute('aria-hidden', 'true');
          document.body.append(g);
          $('cg-diagrama').classList.add('armando');
        }
        g.style.left = m.clientX - g.offsetWidth / 2 + 'px';
        g.style.top = m.clientY - g.offsetHeight / 2 + 'px';
        const el = document.elementFromPoint(m.clientX, m.clientY);
        const s = el && el.closest('.hueco:not(.dir)');
        if (s !== sobre) { if (sobre) sobre.classList.remove('sobre'); sobre = s; if (sobre) sobre.classList.add('sobre'); }
      };
      const fin = (e2) => {
        f.removeEventListener('pointermove', mover);
        f.removeEventListener('pointerup', fin);
        f.removeEventListener('pointercancel', fin);
        if (!g) return;
        g.remove();
        $('cg-diagrama').classList.toggle('armando', armado !== null);
        if (sobre) sobre.classList.remove('sobre');
        if (e2.type === 'pointerup') {
          f.dataset.arrastrada = '1';
          if (sobre) colocar(sobre.dataset.id, f.dataset.id);
        }
      };
      f.addEventListener('pointermove', mover);
      f.addEventListener('pointerup', fin);
      f.addEventListener('pointercancel', fin);
    });
  }

  // ---------------------------------------------------------------------------
  // Comprobar, solución y empezar de nuevo
  // ---------------------------------------------------------------------------
  function comprobar() {
    const errores = [];
    let bien = 0;
    for (const h of HUECOS) {
      const ok = h.tipo === 'dir' ? dir === 1 : asig.get(h.id) === h.resp;
      h.el.classList.toggle('ok', ok);
      h.el.classList.toggle('bad', !ok);
      if (ok) bien++;
      else errores.push(h);
    }
    const total = HUECOS.length;
    $('cg-pct').textContent = `${bien}/${total}`;
    const res = $('cg-resultado');
    res.hidden = false;
    res.classList.toggle('bien', bien === total);
    if (bien === total) {
      $('cg-veredicto').textContent = '¡Excelente! Identificaste todas las partes de la pila, sus reacciones y el sentido de los electrones.';
      $('cg-revision').innerHTML = '';
      desbloquear(true);
      aviso('¡Completo! Mira cómo funciona la pila.');
    } else {
      $('cg-veredicto').textContent = `Tienes ${bien} de ${total} correctas. Revisa los recuadros en rojo:`;
      $('cg-revision').innerHTML = errores.map((h) => {
        const vacio = h.tipo === 'dir' ? dir === 0 : !asig.has(h.id);
        return `<li><b>${h.n}. ${h.pista}</b>${vacio ? ' (vacío)' : ''}: ${h.ayuda}</li>`;
      }).join('');
    }
    res.scrollIntoView({ behavior: reducir ? 'auto' : 'smooth', block: 'start' });
  }

  function verSolucion() {
    asig.clear();
    for (const h of HUECOS) if (h.resp) asig.set(h.id, h.resp);
    dir = 1;
    armar(null);
    pintar();
    HUECOS.forEach((h) => { h.el.classList.add('ok'); h.el.classList.remove('bad'); });
    $('cg-resultado').hidden = true;
    desbloquear(true);
  }

  function reiniciar() {
    asig.clear();
    dir = 0;
    armar(null);
    HUECOS.forEach((h) => h.el.classList.remove('ok', 'bad'));
    $('cg-resultado').hidden = true;
    detener();
    pintar();
  }

  function desbloquear(iniciar) {
    desbloqueado = true;
    const b = $('cg-animar');
    b.disabled = false;
    $('cg-fun-nota').hidden = true;
    $('cg-explicacion').hidden = false;
    if (iniciar && !animando) alternar();
  }

  $('cg-comprobar').addEventListener('click', comprobar);
  $('cg-solucion').addEventListener('click', verSolucion);
  $('cg-reiniciar').addEventListener('click', reiniciar);

  // ---------------------------------------------------------------------------
  // Animación de la pila
  // ---------------------------------------------------------------------------
  const cable = $('cg-cable'), puente = $('cg-puente');
  const capaE = $('cg-electrones'), capaI = $('cg-iones'), capaP = $('cg-iones-puente');
  const nuevo = (tag, attrs, padre) => {
    const el = document.createElementNS(SVGNS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    padre.append(el);
    return el;
  };
  function ion(padre, clase, signo) {
    const g = nuevo('g', { class: 'ion ' + clase }, padre);
    nuevo('circle', { r: 9 }, g);
    nuevo('text', { y: 0.5 }, g).textContent = signo;
    return g;
  }

  let t = 0, antes = 0, raf = 0;
  let electrones = [], znIones = [], cuIones = [], puenteIones = [], depositado = 0;
  const rand = (a, b) => a + Math.random() * (b - a);

  function prepararAnimacion() {
    capaE.innerHTML = '';
    capaI.innerHTML = '';
    capaP.innerHTML = '';
    electrones = Array.from({ length: 10 }, (_, k) => ({ k, el: (() => { const g = nuevo('g', { class: 'electron' }, capaE); nuevo('circle', { r: 7 }, g); nuevo('text', { y: 0.5 }, g).textContent = '−'; return g; })() }));
    znIones = [];
    cuIones = Array.from({ length: 9 }, () => nuevoCu(true));
    const Lp = puente.getTotalLength();
    puenteIones = Array.from({ length: 8 }, (_, k) => ({
      neg: k % 2 === 0, s: (k / 8) * Lp, el: ion(capaP, k % 2 === 0 ? 'an' : 'cat', k % 2 === 0 ? '−' : '+'),
    }));
    depositado = 0;
    t = 0;
  }

  function nuevoCu(inicio) {
    // aparecen lejos de la barra de cobre (la mayoría del lado del puente)
    return { x: Math.random() < 0.75 ? rand(718, 820) : rand(925, 955), y: rand(395, 600), a: inicio ? 1 : 0, el: ion(capaI, 'cu', '2+') };
  }

  function cuadro(ahora) {
    const dt = Math.min(0.05, (ahora - antes) / 1000 || 0) * (reducir ? 0.4 : 1);
    antes = ahora;
    t += dt;
    if (t > 45) { prepararAnimacion(); }

    // aguja del voltímetro
    const ang = Math.min(1, t / 1.2) * 28 - 60 * (1 - Math.min(1, t / 1.2));
    $('cg-aguja').setAttribute('transform', `rotate(${ang.toFixed(1)} 600 132)`);
    $('cg-lectura').textContent = `${(1.1 * Math.min(1, t / 1.2)).toFixed(2)} V`;

    // electrones por el cable: del zinc al cobre
    const L = cable.getTotalLength();
    for (const e of electrones) {
      const s = ((e.k / electrones.length) * L + t * 70) % L;
      const p = cable.getPointAtLength(s);
      e.el.setAttribute('transform', `translate(${p.x} ${p.y})`);
    }

    // el zinc se gasta y suelta iones Zn²⁺
    const wZn = 40 - Math.min(10, t * 0.25);
    $('cg-zn').setAttribute('x', 330 - wZn / 2);
    $('cg-zn').setAttribute('width', wZn);
    if (Math.random() < dt * 1.6) {
      const lado = Math.random() < 0.6 ? 1 : -1;
      znIones.push({ x: 330 + lado * (wZn / 2 + 8), y: rand(395, 590), vx: lado * rand(14, 26), vy: rand(-6, 6), vida: 0, el: ion(capaI, 'zn', '2+') });
    }
    znIones = znIones.filter((z) => {
      z.vida += dt;
      z.x = Math.min(484, Math.max(246, z.x + z.vx * dt));
      z.y = Math.min(600, Math.max(392, z.y + (z.vy + rand(-20, 20)) * dt));
      z.vx *= 0.995;
      const op = Math.min(1, z.vida * 3) * Math.max(0, 1 - (z.vida - 4) / 1.5);
      z.el.setAttribute('transform', `translate(${z.x.toFixed(1)} ${z.y.toFixed(1)})`);
      z.el.setAttribute('opacity', op.toFixed(2));
      if (z.vida > 5.5) { z.el.remove(); return false; }
      return true;
    });

    // iones Cu²⁺ van hacia la barra de cobre y se depositan
    const wCu = 40 + Math.min(10, depositado * 0.35);
    $('cg-cu').setAttribute('x', 870 - wCu / 2);
    $('cg-cu').setAttribute('width', wCu);
    cuIones = cuIones.map((c) => {
      const lado = c.x < 870 ? -1 : 1, meta = 870 + lado * (wCu / 2 + 8);
      c.x += Math.sign(meta - c.x) * Math.min(Math.abs(meta - c.x), 26 * dt) + rand(-8, 8) * dt;
      c.y = Math.min(600, Math.max(392, c.y + rand(-25, 25) * dt));
      c.a = Math.min(1, c.a + dt * 2);
      c.el.setAttribute('transform', `translate(${c.x.toFixed(1)} ${c.y.toFixed(1)})`);
      c.el.setAttribute('opacity', c.a.toFixed(2));
      if (Math.abs(c.x - meta) < 1.5) { c.el.remove(); depositado++; return nuevoCu(false); }
      return c;
    });
    $('cg-velo-cu').style.opacity = String(Math.max(0.55, 1 - t * 0.008));
    $('cg-liq-cu').style.opacity = String(Math.max(0.55, 1 - t * 0.008));

    // puente salino: negativos hacia el ánodo (izquierda), positivos hacia el cátodo (derecha)
    const Lp = puente.getTotalLength();
    for (const p of puenteIones) {
      p.s = (p.s + (p.neg ? -1 : 1) * 40 * dt + Lp) % Lp;
      const q = puente.getPointAtLength(p.s);
      p.el.setAttribute('transform', `translate(${q.x} ${q.y})`);
    }

    raf = requestAnimationFrame(cuadro);
  }

  function alternar() {
    if (!desbloqueado) return;
    animando = !animando;
    const b = $('cg-animar');
    b.textContent = animando ? 'Detener' : 'Ver cómo funciona';
    b.setAttribute('aria-pressed', String(animando));
    if (animando) {
      prepararAnimacion();
      antes = performance.now();
      raf = requestAnimationFrame(cuadro);
    } else {
      cancelAnimationFrame(raf);
      limpiarAnimacion();
    }
  }

  function limpiarAnimacion() {
    capaE.innerHTML = '';
    capaI.innerHTML = '';
    capaP.innerHTML = '';
    $('cg-aguja').removeAttribute('transform');
    $('cg-lectura').textContent = 'V';
    $('cg-zn').setAttribute('x', 310);
    $('cg-zn').setAttribute('width', 40);
    $('cg-cu').setAttribute('x', 850);
    $('cg-cu').setAttribute('width', 40);
    $('cg-velo-cu').style.opacity = '';
    $('cg-liq-cu').style.opacity = '';
  }

  function detener() {
    if (animando) alternar();
  }

  $('cg-animar').addEventListener('click', alternar);

  pintar();
})();
