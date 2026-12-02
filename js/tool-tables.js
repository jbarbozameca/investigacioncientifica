/* ============================================================
   CONSTRUCTORES DE TABLAS
   Tabla de operacionalización de variables y plantilla de Tabla 1
   ============================================================ */
(function () {
  'use strict';
  var E = T.esc;

  var COLS = [
    ['var', 'Variable', 'Control glucémico'],
    ['conc', 'Definición conceptual', 'Grado de mantenimiento de la glucemia en rango objetivo'],
    ['oper', 'Definición operacional', 'Último valor de HbA1c en los 90 días previos a la fecha índice'],
    ['nat', 'Naturaleza', 'Cuantitativa continua'],
    ['esc', 'Escala', 'Razón'],
    ['ind', 'Indicador o dimensión', 'Porcentaje de HbA1c'],
    ['inst', 'Instrumento o fuente', 'Laboratorio institucional, cromatografía líquida'],
    ['rango', 'Categorías o rango', '4,0 a 18,0 %; < 7 % y ≥ 7 % (ADA 2025)'],
    ['mom', 'Momento de medición', '90 días previos a la fecha índice'],
    ['rol', 'Rol en el análisis', 'Confusor (grafo causal)']
  ];

  var ROLES = ['Exposición', 'Desenlace principal', 'Desenlace secundario', 'Confusor',
               'Mediador (no se ajusta)', 'Modificador de efecto', 'Descriptiva', 'Variable de control de calidad'];

  function filas() { return T.get('oper_rows', null) || ejemplo(); }
  function ejemplo() {
    return [
      { var: 'Uso de inhibidores de SGLT2', conc: 'Exposición farmacológica a fármacos de la clase inhibidores del cotransportador de sodio y glucosa tipo 2',
        oper: 'Al menos una prescripción activa registrada en la farmacia institucional en los 90 días previos a la fecha índice',
        nat: 'Cualitativa dicotómica', esc: 'Nominal', ind: 'Prescripción registrada',
        inst: 'Sistema de dispensación de farmacia', rango: 'Sí / No',
        mom: 'Hasta la fecha índice', rol: 'Exposición' },
      { var: 'Hospitalización por insuficiencia cardíaca', conc: 'Ingreso hospitalario no programado cuya causa principal es la descompensación de insuficiencia cardíaca',
        oper: 'Egreso con diagnóstico principal I50 según CIE-10, verificado en el sistema de egresos por dos revisores independientes',
        nat: 'Cualitativa dicotómica', esc: 'Nominal', ind: 'Código de egreso',
        inst: 'Sistema de egresos hospitalarios', rango: 'Sí / No',
        mom: 'Durante los 36 meses de seguimiento', rol: 'Desenlace principal' },
      { var: 'Edad', conc: 'Tiempo transcurrido desde el nacimiento',
        oper: 'Años cumplidos a la fecha índice, calculados a partir de la fecha de nacimiento registrada',
        nat: 'Cuantitativa continua', esc: 'Razón', ind: 'Años',
        inst: 'Historia clínica electrónica', rango: '18 a 79 años',
        mom: 'Fecha índice', rol: 'Confusor' }
    ];
  }
  function guarda(f) { T.set('oper_rows', f); }

  function render(node) {
    var f = filas();
    var h = '<div class="card"><h3 class="sub" style="margin-top:0">Constructor de la tabla de operacionalización</h3>' +
      '<p class="small">Cada fila es una variable. Complete las diez columnas y exporte la tabla ' +
      'en el formato que necesite para su protocolo o su tesis.</p>' +
      '<div class="toolbar">' +
        '<button class="btn pri sm" id="opAdd">+ Agregar variable</button>' +
        '<button class="btn sm" id="opDocx">↓ Word (.docx)</button>' +
        '<button class="btn sm" id="opXlsx">↓ Excel (.xlsx)</button>' +
        '<button class="btn sm" id="opMd">⧉ Copiar como Markdown</button>' +
        '<button class="btn sm" id="opTsv">⧉ Copiar y pegar</button>' +
        '<button class="btn sm" id="opEj">Cargar ejemplo</button>' +
        '<button class="btn sm" id="opClr">Vaciar</button>' +
        '<span class="tiny">' + f.length + ' variable(s)</span>' +
      '</div>' +
      '<p class="tiny" style="margin:-4px 0 10px">El Word sale en A4 apaisado, con la cabecera repetida en ' +
      'cada página, listo para pegar en el protocolo. El Excel sale con filtros y la primera fila fija.</p>';

    h += f.map(function (r, i) {
      return '<details class="step"><summary><span class="n">' + (i + 1) + '</span><span>' +
        (E(r.var) || 'Variable sin nombre') +
        (r.rol ? ' <span class="pill t">' + E(r.rol) + '</span>' : '') + '</span></summary>' +
        '<div class="step-body"><div class="frow">' +
        COLS.map(function (c) {
          var wide = (c[0] === 'conc' || c[0] === 'oper');
          var id = 'op-' + i + '-' + c[0];
          if (c[0] === 'rol') {
            return '<div class="fld" style="grid-column:1/-1"><label class="lb" for="' + id + '">' + c[1] +
              '</label><select id="' + id + '" data-oprow="' + i + '" data-opcol="rol">' +
              '<option value="">— elegir —</option>' +
              ROLES.map(function (x) {
                return '<option value="' + E(x) + '"' + (r.rol === x ? ' selected' : '') + '>' + E(x) + '</option>';
              }).join('') + '</select></div>';
          }
          if (wide) {
            return '<div class="fld" style="grid-column:1/-1"><label class="lb" for="' + id + '">' + c[1] +
              '</label><textarea id="' + id + '" rows="2" data-oprow="' + i + '" data-opcol="' + c[0] +
              '" placeholder="' + E(c[2]) + '">' + E(r[c[0]] || '') + '</textarea></div>';
          }
          return '<div class="fld"><label class="lb" for="' + id + '">' + c[1] + '</label>' +
            '<input type="text" id="' + id + '" data-oprow="' + i + '" data-opcol="' + c[0] +
            '" value="' + E(r[c[0]] || '') + '" placeholder="' + E(c[2]) + '"></div>';
        }).join('') +
        '</div><button class="btn sm" data-opdel="' + i + '">Eliminar esta variable</button></div></details>';
    }).join('');

    h += '</div>';

    /* vista previa */
    h += '<div class="card"><h4 class="sub2">Vista previa de la tabla</h4><div class="tw"><table>' +
      '<thead><tr>' + COLS.map(function (c) { return '<th>' + c[1] + '</th>'; }).join('') + '</tr></thead><tbody>' +
      f.map(function (r) {
        return '<tr>' + COLS.map(function (c) { return '<td>' + E(r[c[0]] || '—') + '</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody></table></div>' +
      '<p class="tiny">Para el documento final, considere dividir la tabla en dos partes o usar orientación ' +
      'horizontal: diez columnas no caben con comodidad en vertical.</p></div>';

    node.innerHTML = h;
  }

  function md(f) {
    var head = '| ' + COLS.map(function (c) { return c[1]; }).join(' | ') + ' |';
    var sep = '| ' + COLS.map(function () { return '---'; }).join(' | ') + ' |';
    var rows = f.map(function (r) {
      return '| ' + COLS.map(function (c) { return String(r[c[0]] || '').replace(/\|/g, '/'); }).join(' | ') + ' |';
    });
    return [head, sep].concat(rows).join('\n');
  }
  function tsv(f) {
    var head = COLS.map(function (c) { return c[1]; }).join('\t');
    var rows = f.map(function (r) {
      return COLS.map(function (c) { return String(r[c[0]] || '').replace(/\t/g, ' '); }).join('\t');
    });
    return [head].concat(rows).join('\n');
  }

  window.TOOLS['operacion'] = function (node) {
    render(node);
    node.addEventListener('click', function (e) {
      if (e.target.id === 'opAdd') {
        var f = filas(); f.push({}); guarda(f); render(node); return;
      }
      if (e.target.id === 'opEj') { guarda(ejemplo()); render(node); return; }
      if (e.target.id === 'opClr') { guarda([{}]); render(node); return; }
      if (e.target.id === 'opMd') { T.copy(md(filas()), 'Tabla copiada en formato Markdown'); return; }
      if (e.target.id === 'opTsv') { T.copy(tsv(filas()), 'Tabla copiada: péguela en Word o Excel'); return; }
      if (e.target.id === 'opDocx' || e.target.id === 'opXlsx') {
        var fe = filas();
        var t = {
          titulo: 'Tabla de operacionalización de variables',
          hoja: 'Operacionalizacion',
          nota: 'Elaborada con la herramienta de Metodología de Investigación Clínica y Redacción ' +
                'Científica · Tau Clinical Research · Dr. Joshuan J. Barboza',
          headers: COLS.map(function (c) { return c[1]; }),
          rows: fe.map(function (r) {
            return COLS.map(function (c) { return String(r[c[0]] || ''); });
          })
        };
        if (e.target.id === 'opDocx') window.EXPORTAR.docx(t, 'operacionalizacion-de-variables');
        else window.EXPORTAR.xlsx(t, 'operacionalizacion-de-variables');
        return;
      }
      if (e.target.matches('[data-opdel]')) {
        var f2 = filas(); f2.splice(parseInt(e.target.getAttribute('data-opdel'), 10), 1);
        if (!f2.length) f2.push({});
        guarda(f2); render(node); return;
      }
    });
    function upd(e) {
      if (!e.target.matches('[data-oprow]')) return;
      var i = parseInt(e.target.getAttribute('data-oprow'), 10);
      var c = e.target.getAttribute('data-opcol');
      var f = filas(); if (!f[i]) f[i] = {};
      f[i][c] = e.target.value; guarda(f);
    }
    node.addEventListener('input', upd);
    node.addEventListener('change', upd);
  };

  /* ============================================================
     PLANTILLA DE TABLA 1
     ============================================================ */
  window.TOOLS['tabla1'] = function (node) {
    var key = 't1';
    function st() { return T.get(key, { grupos: ['Expuestos', 'No expuestos'], vars: [
      { n: 'Edad, años', t: 'media' }, { n: 'Sexo femenino', t: 'prop' },
      { n: 'Tiempo de enfermedad, años', t: 'mediana' }, { n: 'Estadio de ERC', t: 'cat' }
    ], p: false }); }
    function save(s) { T.set(key, s); }

    function paint() {
      var s = st();
      var h = '<div class="card"><h3 class="sub" style="margin-top:0">Plantilla de la Tabla 1</h3>' +
        '<p class="small">La Tabla 1 describe la muestra por grupo de comparación. Elija el tipo de resumen de ' +
        'cada variable y la herramienta genera el encabezado, el formato de cada celda y la nota al pie.</p>' +
        '<div class="frow">' +
        '<div class="fld"><label class="lb">Columnas de comparación <span class="hint">separadas por punto y coma</span></label>' +
        '<input type="text" id="t1g" value="' + E(s.grupos.join('; ')) + '"></div>' +
        '<div class="fld"><label class="lb">¿Incluir columna de valor p?</label>' +
        '<select id="t1p"><option value="0"' + (!s.p ? ' selected' : '') + '>No (recomendado)</option>' +
        '<option value="1"' + (s.p ? ' selected' : '') + '>Sí</option></select></div></div>';

      h += '<h4 class="sub2">Variables</h4>';
      h += s.vars.map(function (v, i) {
        return '<div class="frow" style="align-items:end;margin-bottom:8px">' +
          '<div class="fld" style="margin:0"><label class="lb">Variable ' + (i + 1) + '</label>' +
          '<input type="text" data-t1v="' + i + '" value="' + E(v.n) + '"></div>' +
          '<div class="fld" style="margin:0"><label class="lb">Resumen</label>' +
          '<select data-t1t="' + i + '">' +
          [['media', 'Media (desviación estándar)'], ['mediana', 'Mediana [rango interquartílico]'],
           ['prop', 'n (%)'], ['cat', 'Categórica con varias filas: n (%)'],
           ['tasa', 'Eventos / personas-tiempo']].map(function (o) {
            return '<option value="' + o[0] + '"' + (v.t === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
          }).join('') + '</select></div>' +
          '<div class="fld" style="margin:0"><button class="btn sm" data-t1del="' + i + '">Quitar</button></div></div>';
      }).join('');
      h += '<div class="toolbar"><button class="btn pri sm" id="t1add">+ Agregar variable</button>' +
        '<button class="btn sm" id="t1docx">↓ Word (.docx)</button>' +
        '<button class="btn sm" id="t1xlsx">↓ Excel (.xlsx)</button>' +
        '<button class="btn sm" id="t1copy">⧉ Copiar plantilla</button></div></div>';

      /* vista previa */
      var gs = s.grupos;
      h += '<div class="card"><h4 class="sub2">Vista previa</h4><div class="tw"><table><thead><tr>' +
        '<th>Característica</th><th>Total<br><span class="tiny">n = [N]</span></th>' +
        gs.map(function (g) { return '<th>' + E(g) + '<br><span class="tiny">n = [n]</span></th>'; }).join('') +
        (s.p ? '<th>p</th>' : '') + '</tr></thead><tbody>';
      s.vars.forEach(function (v) {
        var cell = v.t === 'media' ? '[media] ([DE])'
          : v.t === 'mediana' ? '[mediana] [[P25]–[P75]]'
          : v.t === 'prop' ? '[n] ([%])'
          : v.t === 'tasa' ? '[eventos] / [personas-año]'
          : '[n] ([%])';
        h += '<tr><td>' + E(v.n) + (v.t === 'media' ? ', media (DE)' : v.t === 'mediana' ? ', mediana [RIQ]' : '') +
          '</td><td>' + cell + '</td>' + gs.map(function () { return '<td>' + cell + '</td>'; }).join('') +
          (s.p ? '<td>[p]</td>' : '') + '</tr>';
        if (v.t === 'cat') {
          ['[categoría 1]', '[categoría 2]', '[categoría 3]'].forEach(function (c) {
            h += '<tr><td style="padding-left:28px">' + c + '</td><td>[n] ([%])</td>' +
              gs.map(function () { return '<td>[n] ([%])</td>'; }).join('') + (s.p ? '<td></td>' : '') + '</tr>';
          });
        }
      });
      h += '</tbody></table></div>';
      h += '<div class="box note"><h4>Nota al pie de la tabla</h4><p>DE: desviación estándar; RIQ: rango ' +
        'interquartílico. Los valores se presentan como media (DE) para variables con distribución simétrica, ' +
        'mediana [RIQ] para variables con distribución asimétrica y n (%) para variables categóricas. Los ' +
        'porcentajes se calculan sobre el total de observaciones con dato disponible en cada variable, y el ' +
        'número de datos faltantes se indica entre paréntesis en la primera columna cuando corresponde.</p></div>';
      if (s.p) {
        h += '<div class="box warn"><h4>Sobre la columna de valor p en la Tabla 1</h4><p>En un ensayo ' +
          'aleatorizado, contrastar las diferencias basales entre grupos no tiene sentido inferencial: si la ' +
          'aleatorización se hizo bien, cualquier diferencia es por azar, y eso es precisamente lo que el ' +
          'contraste evalúa. CONSORT recomienda no incluirla. En estudios observacionales la columna informa, ' +
          'pero no debe usarse para decidir qué variables entran al modelo de ajuste: esa decisión se toma con ' +
          'el grafo causal. Si decide incluirla, declare qué prueba usó para cada tipo de variable.</p></div>';
      }
      h += '</div>';
      node.innerHTML = h;
    }

    function plantilla() {
      var s = st();
      var tx = 'Tabla 1. Características de la población de estudio según ' + s.grupos.join(' y ') + '.\n\n';
      tx += 'Característica\tTotal (n = N)\t' + s.grupos.map(function (g) { return g + ' (n = )'; }).join('\t') +
        (s.p ? '\tp' : '') + '\n';
      s.vars.forEach(function (v) {
        var cell = v.t === 'media' ? 'media (DE)' : v.t === 'mediana' ? 'mediana [RIQ]'
          : v.t === 'tasa' ? 'eventos / personas-año' : 'n (%)';
        tx += v.n + '\t' + cell + '\t' + s.grupos.map(function () { return cell; }).join('\t') +
          (s.p ? '\t' : '') + '\n';
      });
      tx += '\nDE: desviación estándar; RIQ: rango interquartílico.';
      return tx;
    }

    paint();
    node.addEventListener('click', function (e) {
      var s = st();
      if (e.target.id === 't1add') { s.vars.push({ n: '', t: 'media' }); save(s); paint(); return; }
      if (e.target.matches('[data-t1del]')) {
        s.vars.splice(parseInt(e.target.getAttribute('data-t1del'), 10), 1); save(s); paint(); return;
      }
      if (e.target.id === 't1copy') { T.copy(plantilla(), 'Plantilla de la Tabla 1 copiada'); return; }
      if (e.target.id === 't1docx' || e.target.id === 't1xlsx') {
        var s1 = st(), gs1 = s1.grupos;
        var heads = ['Característica', 'Total (n = [N])']
          .concat(gs1.map(function (g) { return g + ' (n = [n])'; }))
          .concat(s1.p ? ['p'] : []);
        var rows = [];
        s1.vars.forEach(function (v) {
          var cell = v.t === 'media' ? '[media] ([DE])'
            : v.t === 'mediana' ? '[mediana] [[P25]–[P75]]'
            : v.t === 'prop' ? '[n] ([%])'
            : v.t === 'tasa' ? '[eventos] / [personas-año]'
            : '[n] ([%])';
          var etiqueta = v.n + (v.t === 'media' ? ', media (DE)' : v.t === 'mediana' ? ', mediana [RIQ]' : '');
          rows.push([etiqueta, cell].concat(gs1.map(function () { return cell; }))
            .concat(s1.p ? ['[p]'] : []));
          if (v.t === 'cat') {
            ['    [categoría 1]', '    [categoría 2]', '    [categoría 3]'].forEach(function (c) {
              rows.push([c, '[n] ([%])'].concat(gs1.map(function () { return '[n] ([%])'; }))
                .concat(s1.p ? [''] : []));
            });
          }
        });
        var t1 = {
          titulo: 'Tabla 1. Características basales de la población de estudio',
          hoja: 'Tabla 1',
          nota: 'DE: desviación estándar; RIQ: rango interquartílico. Los valores se presentan como media (DE) ' +
                'para variables con distribución simétrica, mediana [RIQ] para variables con distribución ' +
                'asimétrica y n (%) para variables categóricas. Sustituya los marcadores entre corchetes por ' +
                'sus propios resultados.',
          headers: heads, rows: rows
        };
        if (e.target.id === 't1docx') window.EXPORTAR.docx(t1, 'tabla-1-caracteristicas-basales');
        else window.EXPORTAR.xlsx(t1, 'tabla-1-caracteristicas-basales');
        return;
      }
    });
    node.addEventListener('change', function (e) {
      var s = st();
      if (e.target.id === 't1g') { s.grupos = e.target.value.split(';').map(function (x) { return x.trim(); }).filter(Boolean); save(s); paint(); }
      if (e.target.id === 't1p') { s.p = e.target.value === '1'; save(s); paint(); }
      if (e.target.matches('[data-t1t]')) { s.vars[parseInt(e.target.getAttribute('data-t1t'), 10)].t = e.target.value; save(s); paint(); }
    });
    node.addEventListener('input', function (e) {
      var s = st();
      if (e.target.matches('[data-t1v]')) { s.vars[parseInt(e.target.getAttribute('data-t1v'), 10)].n = e.target.value; save(s); }
    });
  };
})();
