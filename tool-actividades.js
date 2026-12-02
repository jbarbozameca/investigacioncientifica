/* ============================================================
   ACTIVIDADES DE AULA · PANTALLA ÚNICA PROYECTADA
   Todo se opera desde la pantalla del docente. Lo que la clase
   debe ver ocupa el escenario; los controles quedan en una
   franja discreta al pie, y el teclado permite conducir la
   dinámica sin dejar de mirar al aula.
   ============================================================ */
(function () {
  'use strict';
  var E = T.esc;

  var FORMATOS = [
    { id: 'pregunta', n: 'Pregunta abierta', ic: '◎',
      d: 'La pregunta a pantalla completa. La clase responde en voz alta y usted revela cuando quiera.' },
    { id: 'nube', n: 'Nube de palabras', ic: '❂',
      d: 'La clase grita una palabra, usted la escribe y la nube crece. Las repetidas se agrandan.' },
    { id: 'votacion', n: 'Votación a cuatro', ic: '▦',
      d: 'Cuatro opciones que usted escribe. Cuente las manos con las teclas 1 a 4 y las barras crecen.' },
    { id: 'semaforo', n: 'Semáforo a mano alzada', ic: '◉',
      d: 'Tres niveles de acuerdo o de seguridad. Conteo rápido de manos con las teclas 1, 2 y 3.' },
    { id: 'vf', n: 'Verdadero o falso por equipos', ic: '⇆',
      d: 'Afirmación en pantalla, dos equipos y marcador. Suma con las teclas Q y P.' },
    { id: 'completar', n: 'Completar la frase', ic: '▭',
      d: 'La respuesta aparece con huecos. La clase los adivina y usted los va destapando con un clic.' },
    { id: 'escribir', n: 'Escribir la respuesta', ic: '✎',
      d: 'Un alumno pasa al teclado o usted transcribe lo que dicta la clase; luego se contrasta con la respuesta.' },
    { id: 'ordenar', n: 'Ordenar los pasos', ic: '⇵',
      d: 'Tarjetas desordenadas que la clase coloca en secuencia. Se marcan verde o rojo al colocarlas.' },
    { id: 'ruleta', n: 'Ruleta de participantes', ic: '◍',
      d: 'Gira entre los nombres de su lista y se detiene en uno. Tecla G para girar.' },
    { id: 'duelo', n: 'Duelo cronometrado', ic: '⧗',
      d: 'Dos equipos, reloj en cuenta regresiva y marcador. Barra espaciadora para iniciar y pausar.' }
  ];
  window.ACT_FORMATOS = FORMATOS;

  var ACTUAL = null;      /* formato en curso */
  var QA = null;          /* pregunta en curso */

  /* ---------- superficie ---------- */
  function abrir(escenario, controles, teclas, clase) {
    var ov = T.el('#actOv');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'actOv'; ov.className = 'actov';
      document.body.appendChild(ov);
    }
    ov.className = 'actov' + (clase ? ' ' + clase : '');
    ov.innerHTML =
      '<button class="actov-x" id="actX" aria-label="Cerrar">×</button>' +
      '<div class="act-stage"><div class="act-stage-in">' + escenario + '</div></div>' +
      '<div class="act-ctl"><div class="act-ctl-in">' +
      '<div class="act-ctl-b">' + controles +
      (QA && QA.r ? '<button class="btn pri sm" id="actRev">Revelar la respuesta <kbd>R</kbd></button>' : '') +
      '</div>' +
      '<div class="act-keys">' + (teclas || '') + ' <kbd>Esc</kbd> salir</div>' +
      '</div></div>';
    ov.hidden = false;
    document.body.style.overflow = 'hidden';
    return ov;
  }
  function cerrar() {
    var ov = T.el('#actOv');
    if (ov) { ov.hidden = true; ov.innerHTML = ''; }
    document.body.style.overflow = '';
    ACTUAL = null; QA = null;
    if (RULETA) { clearInterval(RULETA); RULETA = null; }
    if (RELOJ) { clearInterval(RELOJ); RELOJ = null; }
  }
  window.ACTcerrar = cerrar;

  function cabecera(ctx, rotulo) {
    return '<div class="act-kick">' + E(ctx || '') + '</div>' +
      '<div class="act-q">' + E(rotulo || '') + '</div>';
  }
  function zonaRespuesta() {
    return '<div class="act-resp" id="actRespZ" hidden><div class="act-resp-t">La respuesta</div>' +
      '<div class="act-resp-x"></div></div>';
  }
  function revelar() {
    var z = T.el('#actRespZ');
    if (!z || !QA || !QA.r) return;
    if (!z.hidden) { z.hidden = true; return; }
    z.querySelector('.act-resp-x').textContent = QA.r;
    z.hidden = false;
    z.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  /* ---------- 1 · pregunta abierta ---------- */
  function fPregunta(q, ctx) {
    abrir(cabecera(ctx, 'Pregunta') + '<div class="act-big">' + E(q.t) + '</div>' + zonaRespuesta(),
      '', '<kbd>R</kbd> respuesta ·');
  }

  /* ---------- 2 · nube de palabras ---------- */
  var NUBE = {};
  function pintarNube() {
    var c = T.el('#nubeC'); if (!c) return;
    var ks = Object.keys(NUBE);
    if (!ks.length) { c.innerHTML = '<p class="act-hint">Escriba abajo la primera palabra y pulse Enter.</p>'; return; }
    var max = Math.max.apply(null, ks.map(function (k) { return NUBE[k]; }));
    ks.sort(function (a, b) { return NUBE[b] - NUBE[a]; });
    c.innerHTML = ks.map(function (k) {
      var f = NUBE[k] / max, px = Math.round(26 + f * 62);
      return '<span class="nube-w" style="font-size:' + px + 'px;opacity:' + (0.58 + f * 0.42).toFixed(2) + '">' +
        E(k) + (NUBE[k] > 1 ? '<i>' + NUBE[k] + '</i>' : '') + '</span>';
    }).join(' ');
  }
  function fNube(q, ctx) {
    NUBE = {};
    abrir(cabecera(ctx, 'Nube de palabras') + '<div class="act-q2">' + E(q.t) + '</div>' +
      '<div class="nube" id="nubeC"></div>' + zonaRespuesta(),
      '<input id="nubeIn" class="act-in" placeholder="palabra y Enter" autocomplete="off">' +
      '<button class="btn sm" id="nubeAdd">Añadir</button>' +
      '<button class="btn sm" id="nubeDel">Vaciar</button>',
      '<kbd>Enter</kbd> añadir ·', 'wide');
    pintarNube();
    var i = T.el('#nubeIn'); if (i) i.focus();
  }
  function nubeAdd() {
    var i = T.el('#nubeIn'); if (!i) return;
    var v = (i.value || '').trim().toLowerCase();
    if (!v) return;
    NUBE[v] = (NUBE[v] || 0) + 1;
    i.value = ''; i.focus(); pintarNube();
  }

  /* ---------- 3 · votación a cuatro ---------- */
  var VOT = { A: 0, B: 0, C: 0, D: 0 }, VOTTX = { A: '', B: '', C: '', D: '' };
  function pintarVot() {
    var c = T.el('#votC'); if (!c) return;
    var ks = ['A', 'B', 'C', 'D'];
    var max = Math.max(1, Math.max.apply(null, ks.map(function (k) { return VOT[k]; })));
    var tot = ks.reduce(function (s, k) { return s + VOT[k]; }, 0);
    c.innerHTML = ks.map(function (k, i) {
      return '<div class="vt-row' + (tot && VOT[k] === max ? ' vt-top' : '') + '">' +
        '<button class="vt-k" data-vt="' + k + '"><span>' + k + '</span><i>' + (i + 1) + '</i></button>' +
        '<div class="vt-tx">' + (VOTTX[k] ? E(VOTTX[k]) : '<i>opción ' + k + '</i>') + '</div>' +
        '<div class="vt-bw"><div class="vt-b" style="width:' + Math.round(VOT[k] / max * 100) + '%"></div></div>' +
        '<div class="vt-n">' + VOT[k] + (tot ? ' · ' + Math.round(VOT[k] / tot * 100) + '%' : '') + '</div></div>';
    }).join('');
  }
  function fVotacion(q, ctx) {
    VOT = { A: 0, B: 0, C: 0, D: 0 };
    abrir(cabecera(ctx, 'Votación') + '<div class="act-q2">' + E(q.t) + '</div>' +
      '<div class="vt" id="votC"></div>' + zonaRespuesta(),
      '<button class="btn sm" id="votEdit">Escribir las opciones</button>' +
      '<button class="btn sm" id="votDel">Reiniciar conteo</button>',
      '<kbd>1</kbd><kbd>2</kbd><kbd>3</kbd><kbd>4</kbd> contar manos ·', 'wide');
    pintarVot();
  }
  function votEditar() {
    var c = T.el('#votC'); if (!c) return;
    c.innerHTML = ['A', 'B', 'C', 'D'].map(function (k) {
      return '<div class="vt-row"><span class="vt-k vt-kq">' + k + '</span>' +
        '<input class="act-in vt-in" data-vin="' + k + '" value="' + E(VOTTX[k]) +
        '" placeholder="texto de la opción ' + k + '"></div>';
    }).join('') + '<div class="act-bar"><button class="btn pri sm" id="votOk">Listo, a votar</button></div>';
    var f = c.querySelector('.vt-in'); if (f) f.focus();
  }

  /* ---------- 4 · semáforo ---------- */
  var SEM = [0, 0, 0];
  var SEMTX = ['Lo tengo claro', 'Más o menos', 'No lo tengo'];
  function pintarSem() {
    var c = T.el('#semC'); if (!c) return;
    var tot = SEM[0] + SEM[1] + SEM[2];
    var cls = ['sm-v', 'sm-a', 'sm-r'];
    c.innerHTML = SEM.map(function (n, i) {
      var pc = tot ? Math.round(n / tot * 100) : 0;
      return '<button class="sm-c ' + cls[i] + '" data-sem="' + i + '">' +
        '<div class="sm-n">' + n + '</div>' +
        '<div class="sm-p">' + (tot ? pc + '%' : '—') + '</div>' +
        '<div class="sm-t">' + E(SEMTX[i]) + '</div>' +
        '<div class="sm-k">' + (i + 1) + '</div></button>';
    }).join('');
  }
  function fSemaforo(q, ctx) {
    SEM = [0, 0, 0];
    abrir(cabecera(ctx, 'Semáforo') + '<div class="act-q2">' + E(q.t) + '</div>' +
      '<div class="sem" id="semC"></div>' + zonaRespuesta(),
      '<button class="btn sm" id="semDel">Reiniciar</button>',
      '<kbd>1</kbd><kbd>2</kbd><kbd>3</kbd> contar manos ·');
    pintarSem();
  }

  /* ---------- 5 · verdadero o falso por equipos ---------- */
  var EQ = { a: 0, b: 0 };
  function pintarEq() {
    var m = T.el('#eqM'); if (!m) return;
    m.innerHTML = ['a', 'b'].map(function (k, i) {
      return '<div class="eq' + (EQ[k] > EQ[k === 'a' ? 'b' : 'a'] ? ' eq-top' : '') + '">' +
        '<span>Equipo ' + (i + 1) + '</span><b>' + EQ[k] + '</b>' +
        '<span class="eqb"><button class="btn sm" data-eq="' + k + '1">+1</button>' +
        '<button class="btn sm" data-eq="' + k + '0">−1</button>' +
        '<kbd>' + (k === 'a' ? 'Q' : 'P') + '</kbd></span></div>';
    }).join('');
  }
  function fVF(q, ctx) {
    EQ = { a: 0, b: 0 };
    abrir(cabecera(ctx, 'Verdadero o falso') + '<div class="act-big">' + E(q.t) + '</div>' +
      '<div class="vf-b"><button class="vf-v" id="vfV">VERDADERO</button>' +
      '<button class="vf-f" id="vfF">FALSO</button></div>' +
      '<div id="vfR" class="act-hint"></div>' +
      '<div class="eqs" id="eqM"></div>' + zonaRespuesta(),
      '', '<kbd>Q</kbd><kbd>P</kbd> puntos ·');
    pintarEq();
  }

  /* ---------- 6 · completar la frase ---------- */
  var COMP = { trozos: [], visto: {} };
  var VACIAS = ('de la el los las un una y o que en con por para se su sus del al es son no ni ' +
    'como más pero si lo le les esta este estos estas sobre entre cuando porque desde hasta ' +
    'aunque también solo cada todo toda todos todas ese esa eso').split(' ');
  function prepararCompletar(txt) {
    var pal = String(txt).split(/(\s+)/);
    var cand = [];
    pal.forEach(function (p, i) {
      var limpio = p.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ-]/g, '');
      if (limpio.length >= 7 && VACIAS.indexOf(limpio.toLowerCase()) < 0) cand.push(i);
    });
    /* reparte seis huecos a lo largo del texto */
    var huecos = [], paso = Math.max(1, Math.floor(cand.length / 6));
    for (var j = 0; j < cand.length && huecos.length < 6; j += paso) huecos.push(cand[j]);
    COMP.trozos = pal.map(function (p, i) {
      return { t: p, hueco: huecos.indexOf(i) >= 0 ? huecos.indexOf(i) : -1 };
    });
    COMP.visto = {};
  }
  function pintarCompletar() {
    var c = T.el('#compC'); if (!c) return;
    c.innerHTML = COMP.trozos.map(function (z) {
      if (z.hueco < 0) return E(z.t);
      if (COMP.visto[z.hueco]) return '<span class="cp-ok">' + E(z.t) + '</span>';
      return '<button class="cp-h" data-cp="' + z.hueco + '">' +
        new Array(Math.max(4, z.t.replace(/\W/g, '').length) + 1).join('·') + '</button>';
    }).join('');
    var n = Object.keys(COMP.visto).length, tot = COMP.trozos.filter(function (z) { return z.hueco >= 0; }).length;
    var b = T.el('#compN'); if (b) b.textContent = n + ' de ' + tot + ' destapadas';
  }
  function fCompletar(q, ctx) {
    if (!q.r) { fPregunta(q, ctx); return; }
    prepararCompletar(q.r);
    abrir(cabecera(ctx, 'Completar la frase') + '<div class="act-q2">' + E(q.t) + '</div>' +
      '<div class="comp" id="compC"></div>',
      '<span class="act-cnt" id="compN"></span>' +
      '<button class="btn sm" id="compAll">Destapar todas</button>' +
      '<button class="btn sm" id="compDel">Tapar de nuevo</button>',
      '<kbd>clic</kbd> en un hueco para destaparlo ·', 'wide');
    pintarCompletar();
  }

  /* ---------- 7 · escribir la respuesta ---------- */
  function fEscribir(q, ctx) {
    abrir(cabecera(ctx, 'Escriban la respuesta') + '<div class="act-q2">' + E(q.t) + '</div>' +
      '<textarea id="escTx" class="esc" rows="6" placeholder="Un alumno pasa al teclado, o usted transcribe lo que dicta la clase…"></textarea>' +
      zonaRespuesta(),
      '<button class="btn sm" id="escDel">Borrar</button>',
      '<kbd>R</kbd> contrastar con la respuesta ·', 'wide');
    var t = T.el('#escTx'); if (t) t.focus();
  }

  /* ---------- 8 · ordenar los pasos ---------- */
  var ORD = { items: [], vista: [], puestos: [] };
  function pintarOrd() {
    var c = T.el('#ordC'); if (!c) return;
    c.innerHTML = '<div class="ord-pool">' + ORD.vista.map(function (idx) {
      var ya = ORD.puestos.indexOf(idx) >= 0;
      return '<button class="ord-card' + (ya ? ' ord-off' : '') + '" data-ord="' + idx + '"' +
        (ya ? ' disabled' : '') + '>' + E(ORD.items[idx]) + '</button>';
    }).join('') + '</div>' +
      '<div class="ord-line">' + ORD.puestos.map(function (idx, pos) {
        return '<div class="ord-slot' + (idx === pos ? ' ok' : ' no') + '"><span>' + (pos + 1) + '</span>' +
          E(ORD.items[idx]) + '</div>';
      }).join('') + '</div>' +
      (ORD.puestos.length === ORD.items.length
        ? '<p class="act-hint">' + (ORD.puestos.every(function (v, i) { return v === i; })
          ? '✓ Secuencia correcta.' : 'Los marcados en rojo están fuera de lugar.') + '</p>' : '');
  }
  function fOrdenar(q, ctx) {
    ORD.items = (q.pasos && q.pasos.length) ? q.pasos.slice() : [
      'Formular la pregunta', 'Elegir el diseño', 'Definir y operacionalizar las variables',
      'Calcular el tamaño de muestra', 'Recoger los datos', 'Analizar', 'Escribir el manuscrito'];
    ORD.puestos = [];
    var b = ORD.items.map(function (_, i) { return i; });
    for (var i = b.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = b[i]; b[i] = b[j]; b[j] = t; }
    ORD.vista = b;
    abrir(cabecera(ctx, 'Ordenar los pasos') + '<div class="act-q2">' + E(q.t) + '</div>' +
      '<div id="ordC"></div>' + zonaRespuesta(),
      '<button class="btn sm" id="ordDel">Reiniciar</button>',
      '<kbd>clic</kbd> en las tarjetas, en orden ·', 'wide');
    pintarOrd();
  }

  /* ---------- 9 · ruleta ---------- */
  var RULETA = null;
  function fRuleta(q, ctx) {
    abrir(cabecera(ctx, 'Ruleta de participantes') + '<div class="act-q2">' + E(q.t) + '</div>' +
      '<div class="rul" id="rulC">—</div>' + zonaRespuesta(),
      '<button class="btn pri sm" id="rulGo">Girar <kbd>G</kbd></button>' +
      '<button class="btn sm" id="rulEd">Lista de participantes</button>' +
      '<div id="rulEdC" hidden class="act-edit"><textarea id="rulTx" class="act-in" rows="4" ' +
      'placeholder="Un nombre por línea">' + E(T.get('dNamesTx', '')) + '</textarea>' +
      '<button class="btn pri sm" id="rulSave">Guardar lista</button></div>',
      '<kbd>G</kbd> girar ·');
  }
  function nombres() {
    return (T.get('dNamesTx', '') || '').split(/[\n,;]+/)
      .map(function (x) { return x.trim(); }).filter(Boolean);
  }
  function girar() {
    var ns = nombres(), c = T.el('#rulC'); if (!c) return;
    if (ns.length < 2) { c.textContent = 'Cargue la lista de participantes'; return; }
    if (RULETA) clearInterval(RULETA);
    var n = 0, total = 18 + Math.floor(Math.random() * 12);
    c.classList.add('spin');
    RULETA = setInterval(function () {
      c.textContent = ns[Math.floor(Math.random() * ns.length)];
      if (++n >= total) {
        clearInterval(RULETA); RULETA = null;
        c.classList.remove('spin'); c.classList.add('hit');
        setTimeout(function () { c.classList.remove('hit'); }, 1400);
      }
    }, 70);
  }

  /* ---------- 10 · duelo cronometrado ---------- */
  var RELOJ = null, SEG = 300;
  function pintarReloj() {
    var c = T.el('#duT'); if (!c) return;
    var m = Math.floor(SEG / 60), s = SEG % 60;
    c.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
    c.classList.toggle('low', SEG <= 30);
  }
  function fDuelo(q, ctx) {
    EQ = { a: 0, b: 0 }; SEG = 300;
    abrir(cabecera(ctx, 'Duelo cronometrado') + '<div class="act-q2">' + E(q.t) + '</div>' +
      '<div class="dut" id="duT">05:00</div>' +
      '<div class="eqs" id="eqM"></div>' + zonaRespuesta(),
      [3, 5, 10, 15].map(function (m) {
        return '<button class="btn sm" data-dumin="' + m + '">' + m + ' min</button>';
      }).join('') +
      '<button class="btn pri sm" id="duGo">Iniciar o pausar <kbd>␣</kbd></button>',
      '<kbd>␣</kbd> reloj · <kbd>Q</kbd><kbd>P</kbd> puntos ·');
    pintarEq(); pintarReloj();
  }

  /* ---------- despacho ---------- */
  var MAPA = { pregunta: fPregunta, nube: fNube, votacion: fVotacion, semaforo: fSemaforo,
    vf: fVF, completar: fCompletar, escribir: fEscribir, ordenar: fOrdenar,
    ruleta: fRuleta, duelo: fDuelo };

  window.ACTlanzar = function (formato, q, ctx) {
    if (!q) return;
    QA = q; ACTUAL = formato;
    (MAPA[formato] || fPregunta)(q, ctx);
  };

  function relojToggle() {
    if (RELOJ) { clearInterval(RELOJ); RELOJ = null; return; }
    RELOJ = setInterval(function () {
      if (SEG > 0) SEG--; else { clearInterval(RELOJ); RELOJ = null; }
      pintarReloj();
    }, 1000);
  }

  /* ---------- eventos ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target, b = t.closest ? t.closest('button') : null;
    if (!t) return;
    var id = (b && b.id) || t.id;
    if (id === 'actX') { cerrar(); return; }
    if (id === 'actRev') { revelar(); return; }
    if (id === 'nubeAdd') { nubeAdd(); return; }
    if (id === 'nubeDel') { NUBE = {}; pintarNube(); return; }
    if (b && b.matches('[data-vt]')) { VOT[b.getAttribute('data-vt')]++; pintarVot(); return; }
    if (id === 'votDel') { VOT = { A: 0, B: 0, C: 0, D: 0 }; pintarVot(); return; }
    if (id === 'votEdit') { votEditar(); return; }
    if (id === 'votOk') {
      T.els('[data-vin]').forEach(function (i) { VOTTX[i.getAttribute('data-vin')] = i.value || ''; });
      pintarVot(); return;
    }
    if (b && b.matches('[data-sem]')) { SEM[parseInt(b.getAttribute('data-sem'), 10)]++; pintarSem(); return; }
    if (id === 'semDel') { SEM = [0, 0, 0]; pintarSem(); return; }
    if (id === 'vfV' || id === 'vfF') {
      var r = T.el('#vfR');
      if (r) r.textContent = 'La clase respondió ' + (id === 'vfV' ? 'VERDADERO' : 'FALSO') +
        '. Dé el punto al equipo que acertó.';
      return;
    }
    if (b && b.matches('[data-eq]')) {
      var c = b.getAttribute('data-eq');
      EQ[c[0]] += (c[1] === '1' ? 1 : -1); pintarEq(); return;
    }
    if (b && b.matches('[data-cp]')) { COMP.visto[b.getAttribute('data-cp')] = 1; pintarCompletar(); return; }
    if (id === 'compAll') { COMP.trozos.forEach(function (z) { if (z.hueco >= 0) COMP.visto[z.hueco] = 1; }); pintarCompletar(); return; }
    if (id === 'compDel') { COMP.visto = {}; pintarCompletar(); return; }
    if (id === 'escDel') { var tx = T.el('#escTx'); if (tx) { tx.value = ''; tx.focus(); } return; }
    if (b && b.matches('[data-ord]')) { ORD.puestos.push(parseInt(b.getAttribute('data-ord'), 10)); pintarOrd(); return; }
    if (id === 'ordDel') { ORD.puestos = []; pintarOrd(); return; }
    if (id === 'rulGo') { girar(); return; }
    if (id === 'rulEd') { var z = T.el('#rulEdC'); if (z) z.hidden = !z.hidden; return; }
    if (id === 'rulSave') {
      var ta = T.el('#rulTx'); if (ta) { T.set('dNamesTx', ta.value || ''); T.toast('Lista guardada'); }
      var zz = T.el('#rulEdC'); if (zz) zz.hidden = true; return;
    }
    if (b && b.matches('[data-dumin]')) { SEG = parseInt(b.getAttribute('data-dumin'), 10) * 60; pintarReloj(); return; }
    if (id === 'duGo') { relojToggle(); return; }
  });

  document.addEventListener('keydown', function (e) {
    var ov = T.el('#actOv');
    if (!ov || ov.hidden) return;
    var esc = document.activeElement &&
      /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName);

    if (e.key === 'Escape') { cerrar(); return; }
    if (esc) {
      if (e.key === 'Enter' && document.activeElement.id === 'nubeIn') { e.preventDefault(); nubeAdd(); }
      return;
    }
    var k = e.key.toLowerCase();
    if (k === 'r') { e.preventDefault(); revelar(); return; }
    if (ACTUAL === 'votacion' && '1234'.indexOf(e.key) >= 0) {
      e.preventDefault(); VOT['ABCD'[parseInt(e.key, 10) - 1]]++; pintarVot(); return;
    }
    if (ACTUAL === 'semaforo' && '123'.indexOf(e.key) >= 0) {
      e.preventDefault(); SEM[parseInt(e.key, 10) - 1]++; pintarSem(); return;
    }
    if ((ACTUAL === 'vf' || ACTUAL === 'duelo') && (k === 'q' || k === 'p')) {
      e.preventDefault(); EQ[k === 'q' ? 'a' : 'b']++; pintarEq(); return;
    }
    if (ACTUAL === 'duelo' && e.key === ' ') { e.preventDefault(); relojToggle(); return; }
    if (ACTUAL === 'ruleta' && k === 'g') { e.preventDefault(); girar(); return; }
  });
})();
