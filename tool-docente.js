/* ============================================================
   HERRAMIENTAS PARA EL DOCENTE
   Panel contextual por módulo: objetivos, preguntas de pizarra,
   actividad, errores plantados, rúbrica, temporizador, votación,
   generador de grupos y sorteo.
   ============================================================ */
(function () {
  'use strict';
  var E = T.esc;

  function panel(mod) {
    var d = (mod && mod.docente) || {};
    var h = '<div class="tabs">' +
      '<button class="tab on" data-dtab="sesion">Sesión</button>' +
      '<button class="tab" data-dtab="pizarra">Preguntas de pizarra</button>' +
      '<button class="tab" data-dtab="actividad">Actividad</button>' +
      '<button class="tab" data-dtab="errores">Errores plantados</button>' +
      '<button class="tab" data-dtab="rubrica">Rúbrica</button>' +
      '<button class="tab" data-dtab="aula">Instrumentos de aula</button>' +
      '</div>';

    /* --- sesión --- */
    h += '<div data-dpane="sesion">';
    h += '<p class="small"><b>' + E(mod ? mod.titulo.replace(/<[^>]+>/g, '') : '') + '</b></p>';
    if (d.resumen) h += '<div class="box concept"><h4>Plan de la sesión</h4><p>' + E(d.resumen) + '</p></div>';
    if (d.objetivos) {
      h += '<h4 class="sub2">Objetivos de aprendizaje</h4><div class="read" style="font-size:15px"><ol>' +
        d.objetivos.map(function (o) { return '<li>' + E(o) + '</li>'; }).join('') + '</ol></div>';
    }
    h += '<div class="box note"><h4>Secuencia sugerida de 90 minutos</h4>' +
      '<p>10 min · pregunta de apertura de la pizarra, sin dar la respuesta.<br>' +
      '25 min · lectura guiada del módulo con la herramienta proyectada.<br>' +
      '20 min · caso real: el docente recorre un estudio publicado aplicando lo del módulo.<br>' +
      '25 min · actividad en grupos con el generador de texto abierto.<br>' +
      '10 min · cierre con los errores plantados y la rúbrica a la vista.</p></div>';
    if (!d.resumen) h += '<div class="box note"><p>Este módulo todavía no tiene plan de sesión propio. ' +
      'Las herramientas de aula de la última pestaña funcionan igual.</p></div>';
    h += '</div>';

    /* --- pizarra --- */
    h += '<div data-dpane="pizarra" hidden>';
    if (d.pizarra && d.pizarra.length) {
      var resp = (window.RESP && mod && window.RESP[mod.id]) || [];
      h += '<p class="small">Elija el formato con el que quiere lanzar cada pregunta. Todo se opera desde su ' +
        'pantalla: la clase ve el escenario proyectado y usted conduce desde la franja de control del pie, ' +
        'con el ratón o con el teclado. La respuesta solo aparece cuando usted la revela.</p>' +
        '<button class="btn pri sm" id="dProj">▣ Proyectar todas, una por una</button>' +
        '<div style="margin-top:14px">' + d.pizarra.map(function (p, i) {
          var r = p.r || resp[i] || '';
          return '<div class="card qcard" style="margin-bottom:12px">' +
            '<p class="qc-t">' + (i + 1) + '. ' + E(p.t) + '</p>' +
            (p.sm ? '<p class="qc-n">' + E(p.sm) + '</p>' : '') +
            (r ? '<details class="qc-r"><summary>Ver la respuesta</summary><div>' + E(r) + '</div></details>'
               : '<p class="qc-n" style="opacity:.6">Sin respuesta redactada todavía.</p>') +
            '<div class="qc-f">' + (window.ACT_FORMATOS || []).map(function (f) {
              return '<button class="qc-b" data-act="' + f.id + '" data-qi="' + i + '" title="' + E(f.d) + '">' +
                f.ic + ' ' + E(f.n) + '</button>';
            }).join('') + '</div></div>';
        }).join('') + '</div>' +
        '<div class="box note"><h4>Qué hace cada formato</h4><p>' +
        (window.ACT_FORMATOS || []).map(function (f) {
          return '<b>' + f.ic + ' ' + E(f.n) + '.</b> ' + E(f.d);
        }).join('<br>') + '</p></div>';
    } else {
      h += '<div class="box note"><p>Sin preguntas de pizarra registradas para este módulo.</p></div>';
    }
    h += '</div>';

    /* --- actividad --- */
    h += '<div data-dpane="actividad" hidden>';
    if (d.actividad) {
      h += '<div class="box concept"><h4>' + E(d.actividad.titulo) + ' · ' + (d.actividad.minutos || 20) +
        ' minutos</h4><p>' + E(d.actividad.consigna) + '</p></div>' +
        '<button class="btn pri sm" id="dTimerSet" data-min="' + (d.actividad.minutos || 20) +
        '">Iniciar temporizador de ' + (d.actividad.minutos || 20) + ' minutos</button>';
    } else {
      h += '<div class="box note"><p>Sin actividad registrada para este módulo.</p></div>';
    }
    h += '</div>';

    /* --- errores plantados --- */
    h += '<div data-dpane="errores" hidden>';
    if (d.errores) {
      h += '<div class="box concept"><h4>' + E(d.errores.titulo) + '</h4>' +
        '<p>Proyecte el texto y pida a la clase que encuentre las fallas antes de revelarlas. ' +
        'Dé un tiempo fijo y pida que las numeren.</p></div>' +
        '<div class="card"><p style="font-family:var(--serif);font-size:17px;line-height:1.7">' +
        E(d.errores.texto) + '</p>' +
        '<button class="btn sm" id="dErrCopy">⧉ Copiar el texto</button> ' +
        '<button class="btn pri sm" id="dErrShow">Revelar las ' + d.errores.fallas.length + ' fallas</button></div>' +
        '<div id="dErrList" hidden><div class="box warn"><h4>Fallas</h4><ol style="margin:0;padding-left:20px">' +
        d.errores.fallas.map(function (f) { return '<li style="margin-bottom:6px">' + E(f) + '</li>'; }).join('') +
        '</ol></div></div>';
    } else {
      h += '<div class="box note"><p>Sin ejercicio de errores plantados para este módulo.</p></div>';
    }
    h += '</div>';

    /* --- rúbrica --- */
    h += '<div data-dpane="rubrica" hidden>';
    if (d.rubrica && d.rubrica.length) {
      var tot = d.rubrica.reduce(function (s, r) { return s + r[1]; }, 0);
      h += '<p class="small">Rúbrica del entregable de esta sesión. Puntaje total: ' + tot + ' puntos.</p>' +
        '<div class="tw"><table><thead><tr><th>Criterio</th><th class="num">Máximo</th>' +
        '<th class="num">Logrado</th><th>Observación</th></tr></thead><tbody>' +
        d.rubrica.map(function (r) {
          return '<tr><td>' + E(r[0]) + '</td><td class="num">' + r[1] +
            '</td><td class="num" style="min-width:70px"></td><td style="min-width:150px"></td></tr>';
        }).join('') +
        '<tr><td><b>Total</b></td><td class="num"><b>' + tot + '</b></td><td></td><td></td></tr>' +
        '</tbody></table></div>' +
        '<button class="btn sm" id="dRubCopy">⧉ Copiar la rúbrica</button>';
    } else {
      h += '<div class="box note"><p>Sin rúbrica registrada para este módulo.</p></div>';
    }
    h += '</div>';

    /* --- instrumentos de aula --- */
    h += '<div data-dpane="aula" hidden>';
    h += '<div class="grid g2">';

    h += '<div class="card"><h4 class="sub2">Temporizador</h4>' +
      '<div class="timer" id="dTimer">00:00</div>' +
      '<div class="toolbar" style="justify-content:center;margin-top:10px">' +
      [5, 10, 15, 20, 30].map(function (m) {
        return '<button class="btn sm" data-min="' + m + '">' + m + ' min</button>';
      }).join('') + '</div>' +
      '<div class="toolbar" style="justify-content:center">' +
      '<button class="btn pri sm" id="dTStart">Iniciar</button>' +
      '<button class="btn sm" id="dTPause">Pausar</button>' +
      '<button class="btn sm" id="dTReset">Poner a cero</button></div></div>';

    h += '<div class="card"><h4 class="sub2">Votación rápida</h4>' +
      '<p class="tiny">Lance una pregunta con cuatro opciones y cuente a mano levantando el contador.</p>' +
      '<div id="dVote">' + ['A', 'B', 'C', 'D'].map(function (k) {
        return '<div class="vote-row"><b>' + k + '</b>' +
          '<div class="vote-bar" data-bar="' + k + '" style="width:2px"></div>' +
          '<span data-cnt="' + k + '">0</span>' +
          '<span><button class="btn sm" data-vote="' + k + '">+1</button></span></div>';
      }).join('') + '</div>' +
      '<button class="btn sm" id="dVReset">Reiniciar conteo</button></div>';

    h += '<div class="card"><h4 class="sub2">Generador de grupos</h4>' +
      '<div class="fld"><label class="lb">Participantes <span class="hint">uno por línea o separados por coma</span></label>' +
      '<textarea id="dNames" rows="4" placeholder="Ana Pérez&#10;Luis Gómez&#10;…"></textarea></div>' +
      '<div class="frow"><div class="fld"><label class="lb">Número de grupos</label>' +
      '<input type="number" id="dNG" value="4" min="2" step="1"></div></div>' +
      '<button class="btn pri sm" id="dMake">Formar grupos</button> ' +
      '<button class="btn sm" id="dPick">Sortear un participante</button>' +
      '<div id="dGroups" style="margin-top:12px"></div></div>';

    h += '<div class="card"><h4 class="sub2">Modo proyección de cualquier texto</h4>' +
      '<p class="tiny">Pegue las líneas que quiera mostrar una por una, en pantalla grande.</p>' +
      '<div class="fld"><textarea id="dProjTx" rows="4" placeholder="Una línea por diapositiva"></textarea></div>' +
      '<button class="btn pri sm" id="dProjGo">▣ Proyectar</button></div>';

    h += '</div></div>';
    return h;
  }

  /* ---------- enlace de eventos ---------- */
  function bind(root, mod) {
    var d = (mod && mod.docente) || {};

    root.addEventListener('click', function (e) {
      var tb = e.target.closest('[data-dtab]');
      if (tb) {
        var k = tb.getAttribute('data-dtab');
        T.els('[data-dtab]', root).forEach(function (b) { b.classList.toggle('on', b === tb); });
        T.els('[data-dpane]', root).forEach(function (p) { p.hidden = p.getAttribute('data-dpane') !== k; });
        return;
      }
      if (e.target.id === 'dProj' && d.pizarra) {
        T.closeModal('mTeach');
        window.projector(d.pizarra, (mod.k || '') + ' · ' + mod.navTitulo.replace(/<[^>]+>/g, ''));
        return;
      }
      var ab = e.target.closest && e.target.closest('[data-act]');
      if (ab && d.pizarra) {
        var qi = parseInt(ab.getAttribute('data-qi'), 10);
        var q = d.pizarra[qi];
        if (q) {
          var rr = (window.RESP && window.RESP[mod.id] && window.RESP[mod.id][qi]) || '';
          var qq = { t: q.t, sm: q.sm, r: q.r || rr, pasos: q.pasos };
          T.closeModal('mTeach');
          window.ACTlanzar(ab.getAttribute('data-act'), qq,
            (mod.k || '') + ' · ' + mod.navTitulo.replace(/<[^>]+>/g, ''));
        }
        return;
      }
      if (e.target.id === 'dErrShow') { T.el('#dErrList', root).hidden = false; e.target.disabled = true; return; }
      if (e.target.id === 'dErrCopy') { T.copy(d.errores.texto, 'Texto copiado'); return; }
      if (e.target.id === 'dRubCopy') {
        var tx = 'Rúbrica — ' + mod.navTitulo.replace(/<[^>]+>/g, '') + '\n\n' +
          d.rubrica.map(function (r) { return r[0] + '\t' + r[1] + '\t\t'; }).join('\n') +
          '\nTotal\t' + d.rubrica.reduce(function (s, r) { return s + r[1]; }, 0);
        T.copy(tx, 'Rúbrica copiada');
        return;
      }
      if (e.target.id === 'dProjGo') {
        var lines = (T.el('#dProjTx', root).value || '').split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
        if (!lines.length) { T.toast('Escriba al menos una línea'); return; }
        T.closeModal('mTeach');
        window.projector(lines.map(function (x) { return { t: x }; }), 'Proyección');
        return;
      }
      /* votación */
      if (e.target.matches('[data-vote]')) {
        var kk = e.target.getAttribute('data-vote');
        VOTE[kk] = (VOTE[kk] || 0) + 1; paintVote(root); return;
      }
      if (e.target.id === 'dVReset') { VOTE = {}; paintVote(root); return; }
      /* temporizador */
      if (e.target.matches('[data-min]')) { setTimer(parseInt(e.target.getAttribute('data-min'), 10) * 60, root);
        if (e.target.id === 'dTimerSet') { startTimer(root); }
        return; }
      if (e.target.id === 'dTStart') { startTimer(root); return; }
      if (e.target.id === 'dTPause') { stopTimer(); return; }
      if (e.target.id === 'dTReset') { stopTimer(); setTimer(0, root); return; }
      /* grupos */
      if (e.target.id === 'dMake') { makeGroups(root); return; }
      if (e.target.id === 'dPick') { pickOne(root); return; }
    });
    paintVote(root);
    setTimer(TLEFT, root);
  }

  /* ---------- votación ---------- */
  var VOTE = {};
  function paintVote(root) {
    var max = Math.max(1, Math.max.apply(null, ['A', 'B', 'C', 'D'].map(function (k) { return VOTE[k] || 0; })));
    ['A', 'B', 'C', 'D'].forEach(function (k) {
      var b = T.el('[data-bar="' + k + '"]', root), c = T.el('[data-cnt="' + k + '"]', root);
      if (b) b.style.width = Math.max(2, (VOTE[k] || 0) / max * 100) + '%';
      if (c) c.textContent = VOTE[k] || 0;
    });
  }

  /* ---------- temporizador ---------- */
  var TLEFT = 0, TID = null;
  function fmtT(s) {
    var m = Math.floor(Math.abs(s) / 60), ss = Math.abs(s) % 60;
    return (s < 0 ? '-' : '') + String(m).padStart(2, '0') + ':' + String(ss).padStart(2, '0');
  }
  function setTimer(s, root) {
    TLEFT = s;
    var n = T.el('#dTimer', root || document);
    if (n) { n.textContent = fmtT(TLEFT); n.classList.toggle('low', TLEFT <= 60); }
  }
  function startTimer(root) {
    if (TID) return;
    if (TLEFT <= 0) TLEFT = 600;
    TID = setInterval(function () {
      TLEFT--;
      var n = T.el('#dTimer');
      if (n) { n.textContent = fmtT(TLEFT); n.classList.toggle('low', TLEFT <= 60); }
      if (TLEFT === 0) T.toast('Tiempo cumplido');
      if (TLEFT <= -60) stopTimer();
    }, 1000);
  }
  function stopTimer() { if (TID) { clearInterval(TID); TID = null; } }

  /* ---------- grupos y sorteo ---------- */
  function names(root) {
    return (T.el('#dNames', root).value || '')
      .split(/[\n,;]+/).map(function (x) { return x.trim(); }).filter(Boolean);
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function makeGroups(root) {
    var ns = shuffle(names(root));
    if (!ns.length) { T.toast('Pegue la lista de participantes'); return; }
    var g = Math.max(2, parseInt(T.el('#dNG', root).value, 10) || 2);
    var out = [];
    for (var i = 0; i < g; i++) out.push([]);
    ns.forEach(function (n, i) { out[i % g].push(n); });
    T.el('#dGroups', root).innerHTML = '<div class="grid g3">' + out.map(function (grp, i) {
      return '<div class="card" style="margin:0"><h4 class="sub2">Grupo ' + (i + 1) + ' · ' + grp.length +
        '</h4><div class="read" style="font-size:14px"><ul style="padding-left:16px;margin:0">' +
        grp.map(function (x) { return '<li>' + E(x) + '</li>'; }).join('') + '</ul></div></div>';
    }).join('') + '</div>';
  }
  function pickOne(root) {
    var ns = names(root);
    if (!ns.length) { T.toast('Pegue la lista de participantes'); return; }
    var pick = ns[Math.floor(Math.random() * ns.length)];
    T.el('#dGroups', root).innerHTML = '<div class="out"><div class="lbl">Participante sorteado</div>' +
      '<div class="big" style="font-size:28px">' + E(pick) + '</div></div>';
  }

  window.DOCENTE = { panel: panel, bind: bind };
})();
