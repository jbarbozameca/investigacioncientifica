/* ============================================================
   CALCULADORAS DE TAMAÑO DE MUESTRA — motor y registro
   Cada calculadora declara: fundamento, hipótesis dimensionada,
   fórmula, parámetros explicados, cálculo, cita exacta y el
   texto redactado para la sección de Métodos.
   ============================================================ */

Object.assign(window.REFS, {
  bonett: { id: 'bonett',
    cita: 'Bonett DG. Sample size requirements for estimating intraclass correlations with desired precision. Stat Med. 2002;21(9):1331-1335.',
    corto: 'Bonett, Stat Med 2002',
    usos: 'Tamaño de muestra para estimar un coeficiente de correlación intraclase con una amplitud de intervalo de confianza prefijada.' },
  fleissCuzick: { id: 'fleissCuzick',
    cita: 'Fleiss JL, Cuzick J. The reliability of dichotomous judgments: unequal numbers of judges per subject. Appl Psychol Meas. 1979;3(4):537-542.',
    corto: 'Fleiss y Cuzick, Appl Psychol Meas 1979',
    usos: 'Equivalencia entre el kappa de dos observadores con calificación dicotómica y el coeficiente de correlación intraclase.' },
  connor: { id: 'connor',
    cita: 'Connor RJ. Sample size for testing differences in proportions for the paired-sample design. Biometrics. 1987;43(1):207-211.',
    corto: 'Connor, Biometrics 1987',
    usos: 'Tamaño de muestra para datos pareados y para estudios de casos y controles apareados, basado en los pares discordantes.' },
  dupont: { id: 'dupont',
    cita: 'Dupont WD. Power calculations for matched case-control studies. Biometrics. 1988;44(4):1157-1168.',
    corto: 'Dupont, Biometrics 1988',
    usos: 'Potencia y tamaño de muestra en estudios de casos y controles con apareamiento y correlación de la exposición entre miembros del par.' },
  comrey: { id: 'comrey',
    cita: 'Comrey AL, Lee HB. A First Course in Factor Analysis. 2.ª ed. Hillsdale: Lawrence Erlbaum; 1992.',
    corto: 'Comrey y Lee, 2.ª ed., 1992',
    usos: 'Criterios clásicos de tamaño de muestra para análisis factorial según el número de ítems.' }
});

(function () {
  'use strict';
  var E = T.esc;

  /* ---------- notación de fórmulas ---------- */
  function fr(a, b) { return '<span class="frac"><span>' + a + '</span><span>' + b + '</span></span>'; }
  function sq(x) { return '<span class="sqr"></span><span class="sq">' + x + '</span>'; }
  function z(a) { return '<i>Z</i><sub>' + a + '</sub>'; }

  window.SSFX = { fr: fr, sq: sq, z: z };

  /* ---------- registro ---------- */
  var SS = window.SS = [];
  window.addSS = function (c) { SS.push(c); return c; };

  /* ---------- parámetros comunes ---------- */
  var P_ALFA = { id: 'alfa', lb: 'Nivel de significación α', def: 0.05, step: 0.005,
    hint: 'habitualmente 0,05; 0,01 si hay contrastes múltiples' };
  var P_POT = { id: 'pot', lb: 'Potencia (1 − β)', def: 0.80, step: 0.05,
    hint: '0,80 es el mínimo convencional; 0,90 en ensayos de registro' };
  var P_COLAS = { id: 'colas', lb: 'Colas del contraste', def: 2, t: 'select',
    ops: [[2, 'Dos colas'], [1, 'Una cola']], hint: 'dos colas salvo justificación explícita' };

  window.SSP = { P_ALFA: P_ALFA, P_POT: P_POT, P_COLAS: P_COLAS };

  /* ---------- lectura de parámetros ---------- */
  function readParams(c, root) {
    var v = {};
    (c.params || []).forEach(function (p) {
      var n = T.el('#ssp-' + c.id + '-' + p.id, root);
      var raw = n ? n.value : p.def;
      var num = parseFloat(raw);
      v[p.id] = (p.t === 'text') ? raw : (isFinite(num) ? num : p.def);
    });
    return v;
  }

  /* ---------- render de una calculadora ---------- */
  function renderCalc(c) {
    var h = '<div class="card" data-ss="' + c.id + '">';
    h += '<div class="anchor-list" style="margin-bottom:10px">' +
      '<span class="pill g">' + E(c.cod) + '</span>' +
      '<span class="pill t">' + E(c.familia) + '</span>' +
      (c.disenos ? '<span class="pill">' + E(c.disenos) + '</span>' : '') + '</div>';
    h += '<h3 class="sub" style="margin-top:0">' + c.nombre + '</h3>';

    h += '<div class="box concept"><h4>Fundamento: qué se está dimensionando</h4>' +
      (Array.isArray(c.fundamento) ? c.fundamento : [c.fundamento]).map(function (p) {
        return '<p>' + p + '</p>'; }).join('') + '</div>';

    if (c.hipotesis) {
      h += '<div class="box mean"><h4>Hipótesis que la fórmula contrasta</h4><p>' + c.hipotesis + '</p></div>';
    }

    h += '<h4 class="sub2">Fórmula</h4><div class="math">' + c.formula + '</div>';
    if (c.formulaNota) h += '<p class="small">' + c.formulaNota + '</p>';

    if (c.terminos) {
      h += '<div class="tw"><table class="key"><thead><tr><th>Término</th><th>Qué es y de dónde se obtiene</th></tr></thead><tbody>' +
        c.terminos.map(function (t) { return '<tr><th>' + t[0] + '</th><td>' + t[1] + '</td></tr>'; }).join('') +
        '</tbody></table></div>';
    }

    h += '<h4 class="sub2">Parámetros del cálculo</h4><div class="frow">';
    (c.params || []).forEach(function (p) {
      var pid = 'ssp-' + c.id + '-' + p.id;
      h += '<div class="fld"' + (p.ancho === 2 ? ' style="grid-column:1/-1"' : '') + '>' +
        '<label class="lb" for="' + pid + '">' + p.lb +
        (p.hint ? ' <span class="hint">' + p.hint + '</span>' : '') + '</label>';
      if (p.t === 'select') {
        h += '<select id="' + pid + '" data-sscalc="' + c.id + '">' + (p.ops || []).map(function (o) {
          return '<option value="' + o[0] + '"' + (String(o[0]) === String(p.def) ? ' selected' : '') + '>' +
            E(o[1]) + '</option>';
        }).join('') + '</select>';
      } else {
        h += '<input type="number" id="' + pid + '" data-sscalc="' + c.id + '" value="' + p.def +
          '" step="' + (p.step || 'any') + '"' + (p.min != null ? ' min="' + p.min + '"' : '') + '>';
      }
      h += '</div>';
    });
    h += '</div>';

    h += '<div class="toolbar"><button class="btn pri sm" data-ssrun="' + c.id + '">Calcular</button>' +
      '<button class="btn sm" data-sstext="' + c.id + '">⧉ Copiar texto para Métodos</button></div>';
    h += '<div id="ssout-' + c.id + '"></div>';

    if (c.notas) {
      h += '<div class="box warn"><h4>Advertencias de uso</h4><ul style="margin:0;padding-left:20px">' +
        c.notas.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul></div>';
    }
    h += window.ref(c.cita, c.citaNota);
    h += '</div>';
    return h;
  }

  /* ---------- ejecución ---------- */
  function run(id, root) {
    var c = SS.filter(function (x) { return x.id === id; })[0];
    if (!c) return;
    var v = readParams(c, root);
    var r;
    try { r = c.calc(v); } catch (e) {
      T.el('#ssout-' + id).innerHTML = '<div class="box warn"><h4>Revise los parámetros</h4><p>' + E(e.message) + '</p></div>';
      return;
    }
    if (!r || r.error) {
      T.el('#ssout-' + id).innerHTML = '<div class="box warn"><h4>Revise los parámetros</h4><p>' +
        E((r && r.error) || 'No se pudo calcular con los valores dados.') + '</p></div>';
      return;
    }
    var h = '<div class="out"><div class="outgrid">';
    h += '<div><div class="lbl">' + E(r.lbl || 'Tamaño de muestra') + '</div><div class="big">' +
      T.num(r.n) + '</div></div>';
    (r.extra || []).forEach(function (x) {
      h += '<div><div class="lbl">' + E(x[0]) + '</div><div class="big" style="font-size:24px">' + x[1] + '</div></div>';
    });
    h += '</div>';
    if (r.sub) h += '<div class="sub">' + r.sub + '</div>';
    if (r.tabla) {
      h += '<div style="margin-top:14px"><table><thead><tr>' +
        r.tabla.head.map(function (x) { return '<th>' + E(x) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        r.tabla.rows.map(function (row) {
          return '<tr>' + row.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>';
        }).join('') + '</tbody></table></div>';
    }
    h += '</div>';

    var tx = c.texto ? c.texto(v, r) : '';
    if (tx) {
      h += '<div class="box write"><h4>Texto para la sección de Métodos</h4>' +
        tx.split('\n\n').map(function (p) {
          return '<p style="font-family:var(--serif);font-size:16.2px;line-height:1.7">' + E(p) + '</p>';
        }).join('') +
        '<button class="btn sm" data-sstext="' + c.id + '" style="margin-top:8px">⧉ Copiar este texto</button></div>';
      T.set('sstext:' + c.id, tx);
    }
    if (r.interp) h += '<div class="box mean"><h4>Cómo se interpreta este resultado</h4><p>' + r.interp + '</p></div>';
    T.el('#ssout-' + id).innerHTML = h;
  }

  /* ---------- montaje de la herramienta ---------- */
  window.TOOLS['muestra'] = function (node, arg) {
    var fams = [];
    SS.forEach(function (c) { if (fams.indexOf(c.familia) < 0) fams.push(c.familia); });
    var h = '<div class="card"><h3 class="sub" style="margin-top:0">Seleccione el escenario de su estudio</h3>' +
      '<p class="small">Las calculadoras están agrupadas por el tipo de hipótesis que dimensionan. ' +
      'Si no sabe cuál le corresponde, revise primero la tabla de correspondencia entre diseño y fórmula ' +
      'que aparece arriba de esta herramienta.</p>' +
      '<div class="fld"><label class="lb" for="ssPick">Escenario</label><select id="ssPick">';
    fams.forEach(function (f) {
      h += '<optgroup label="' + E(f) + '">';
      SS.filter(function (c) { return c.familia === f; }).forEach(function (c) {
        h += '<option value="' + c.id + '">' + E(c.cod + ' · ' + c.nombre.replace(/<[^>]+>/g, '')) + '</option>';
      });
      h += '</optgroup>';
    });
    h += '</select></div></div><div id="ssHolder"></div>';
    node.innerHTML = h;

    var sel = T.el('#ssPick', node);
    function paint() {
      var c = SS.filter(function (x) { return x.id === sel.value; })[0];
      T.el('#ssHolder', node).innerHTML = c ? renderCalc(c) : '';
    }
    if (arg) { sel.value = arg; }
    sel.addEventListener('change', paint);
    paint();

    node.addEventListener('click', function (e) {
      if (e.target.matches('[data-ssrun]')) { run(e.target.getAttribute('data-ssrun'), node); }
      if (e.target.matches('[data-sstext]')) {
        var id = e.target.getAttribute('data-sstext');
        var tx = T.get('sstext:' + id, '');
        if (!tx) { run(id, node); tx = T.get('sstext:' + id, ''); }
        if (tx) T.copy(tx, 'Texto de tamaño de muestra copiado'); else T.toast('Pulse Calcular primero');
      }
    });
    node.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target.matches('[data-sscalc]')) {
        e.preventDefault(); run(e.target.getAttribute('data-sscalc'), node);
      }
    });
  };
})();
