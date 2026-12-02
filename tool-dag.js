/* ============================================================
   EDITOR DE GRAFOS ACÍCLICOS DIRIGIDOS
   Construcción del grafo, clasificación de roles causales,
   identificación de rutas de puerta trasera y conjuntos mínimos
   suficientes de ajuste por el criterio de puerta trasera.
   ============================================================ */
(function () {
  'use strict';
  var E = T.esc;
  var W = 760, H = 440, R = 26;

  var ST = { nodes: [], edges: [], mode: 'mover', sel: null, adj: {} };

  function save() { T.set('dag', { nodes: ST.nodes, edges: ST.edges }); }
  function load() {
    var d = T.get('dag', null);
    if (d && d.nodes && d.nodes.length) { ST.nodes = d.nodes; ST.edges = d.edges || []; return true; }
    return false;
  }

  function ejemplo() {
    ST.nodes = [
      { id: 'X', nombre: 'Uso de SGLT2i', x: 150, y: 230, rol: 'X', medida: true },
      { id: 'Y', nombre: 'Hospitalización por IC', x: 620, y: 230, rol: 'Y', medida: true },
      { id: 'A', nombre: 'Edad', x: 330, y: 70, rol: 'Z', medida: true },
      { id: 'B', nombre: 'Severidad renal basal', x: 560, y: 80, rol: 'Z', medida: true },
      { id: 'C', nombre: 'Control glucémico', x: 390, y: 230, rol: 'Z', medida: true },
      { id: 'D', nombre: 'Acceso a especialista', x: 200, y: 390, rol: 'Z', medida: false },
      { id: 'F', nombre: 'Adherencia', x: 420, y: 370, rol: 'Z', medida: true }
    ];
    ST.edges = [
      { f: 'A', t: 'X' }, { f: 'A', t: 'Y' },
      { f: 'B', t: 'X' }, { f: 'B', t: 'Y' },
      { f: 'X', t: 'C' }, { f: 'C', t: 'Y' },
      { f: 'D', t: 'X' }, { f: 'D', t: 'Y' },
      { f: 'X', t: 'F' }, { f: 'Y', t: 'F' }
    ];
    save();
  }

  /* ---------- utilidades de grafo ---------- */
  function hijos(id) { return ST.edges.filter(function (e) { return e.f === id; }).map(function (e) { return e.t; }); }
  function padres(id) { return ST.edges.filter(function (e) { return e.t === id; }).map(function (e) { return e.f; }); }
  function descendientes(id) {
    var out = {}, st = hijos(id).slice();
    while (st.length) { var n = st.pop(); if (out[n]) continue; out[n] = 1; hijos(n).forEach(function (c) { st.push(c); }); }
    return out;
  }
  function ancestros(id) {
    var out = {}, st = padres(id).slice();
    while (st.length) { var n = st.pop(); if (out[n]) continue; out[n] = 1; padres(n).forEach(function (c) { st.push(c); }); }
    return out;
  }
  function vecinos(id) {
    var v = [];
    ST.edges.forEach(function (e) {
      if (e.f === id) v.push({ n: e.t, dir: 'out' });
      if (e.t === id) v.push({ n: e.f, dir: 'in' });
    });
    return v;
  }
  function idX() { var n = ST.nodes.filter(function (x) { return x.rol === 'X'; })[0]; return n && n.id; }
  function idY() { var n = ST.nodes.filter(function (x) { return x.rol === 'Y'; })[0]; return n && n.id; }
  function nombre(id) { var n = ST.nodes.filter(function (x) { return x.id === id; })[0]; return n ? n.nombre : id; }

  /* Enumera rutas simples (no dirigidas) entre a y b, con la dirección de cada tramo */
  function rutas(a, b, max) {
    max = max || 4000;
    var out = [];
    (function walk(cur, visit, path) {
      if (out.length > max) return;
      if (cur === b) { out.push(path.slice()); return; }
      vecinos(cur).forEach(function (v) {
        if (visit[v.n]) return;
        visit[v.n] = 1;
        path.push({ de: cur, a: v.n, dir: v.dir });
        walk(v.n, visit, path);
        path.pop();
        visit[v.n] = 0;
      });
    })(a, (function () { var o = {}; o[a] = 1; return o; })(), []);
    return out;
  }

  /* ¿Es colisionador el nodo i de la ruta? Ambas flechas entran en él */
  function colisionadores(path) {
    var col = {};
    for (var i = 0; i < path.length - 1; i++) {
      var tramo1 = path[i], tramo2 = path[i + 1];
      var nodo = tramo1.a;
      /* tramo1 apunta hacia el nodo si dir === 'out' (de → a) */
      var entra1 = tramo1.dir === 'out';
      /* tramo2 sale del nodo si dir === 'out'; entra si dir === 'in' */
      var entra2 = tramo2.dir === 'in';
      if (entra1 && entra2) col[nodo] = 1;
    }
    return col;
  }
  function nodosIntermedios(path) {
    var out = [];
    for (var i = 0; i < path.length - 1; i++) out.push(path[i].a);
    return out;
  }
  function esPuertaTrasera(path) {
    /* el primer tramo entra en X: dir 'in' significa que el vecino apunta a X */
    return path.length > 0 && path[0].dir === 'in';
  }
  function bloqueada(path, Z) {
    var col = colisionadores(path);
    var inter = nodosIntermedios(path);
    for (var i = 0; i < inter.length; i++) {
      var n = inter[i];
      if (col[n]) {
        /* colisionador: bloquea salvo que él o un descendiente estén en Z */
        var d = descendientes(n);
        var abierto = Z[n] || Object.keys(d).some(function (k) { return Z[k]; });
        if (!abierto) return true;
      } else {
        if (Z[n]) return true;
      }
    }
    return false;
  }

  function suficiente(Z) {
    var X = idX(), Y = idY();
    if (!X || !Y) return false;
    var desX = descendientes(X);
    /* no se admite ajustar por descendientes de X */
    for (var k in Z) if (Z[k] && (desX[k] || k === X || k === Y)) return false;
    var ps = rutas(X, Y);
    for (var i = 0; i < ps.length; i++) {
      if (esPuertaTrasera(ps[i]) && !bloqueada(ps[i], Z)) return false;
    }
    return true;
  }

  function conjuntosMinimos() {
    var X = idX(), Y = idY();
    if (!X || !Y) return { sets: [], err: 'Debe marcar una variable como exposición y otra como desenlace.' };
    var desX = descendientes(X);
    var cand = ST.nodes.filter(function (n) {
      return n.id !== X && n.id !== Y && !desX[n.id] && n.medida !== false;
    }).map(function (n) { return n.id; });
    if (cand.length > 14) return { sets: [], err: 'Demasiadas variables candidatas para el cálculo exhaustivo (máximo 14).' };
    var total = 1 << cand.length, found = [];
    for (var m = 0; m < total; m++) {
      var Z = {}, list = [];
      for (var i = 0; i < cand.length; i++) if (m & (1 << i)) { Z[cand[i]] = 1; list.push(cand[i]); }
      if (!suficiente(Z)) continue;
      /* minimalidad: ningún subconjunto propio es suficiente */
      var minimal = true;
      for (var j = 0; j < list.length; j++) {
        var Z2 = {};
        list.forEach(function (x, idx) { if (idx !== j) Z2[x] = 1; });
        if (suficiente(Z2)) { minimal = false; break; }
      }
      if (minimal) found.push(list);
    }
    found.sort(function (a, b) { return a.length - b.length; });
    var noAjustables = ST.nodes.filter(function (n) {
      return n.medida === false && n.id !== X && n.id !== Y;
    }).map(function (n) { return n.id; });
    return { sets: found.slice(0, 12), noMedidas: noAjustables };
  }

  function clasifica() {
    var X = idX(), Y = idY(), out = {};
    if (!X || !Y) return out;
    var ancX = ancestros(X), ancY = ancestros(Y), desX = descendientes(X);
    ST.nodes.forEach(function (n) {
      if (n.id === X) { out[n.id] = 'exposición'; return; }
      if (n.id === Y) { out[n.id] = 'desenlace'; return; }
      var tags = [];
      if (ancX[n.id] && ancY[n.id]) tags.push('confusor potencial');
      if (desX[n.id] && ancY[n.id]) tags.push('mediador');
      if (desX[n.id] && !ancY[n.id] && hijos(n.id).length === 0 &&
          padres(n.id).indexOf(X) >= 0 && padres(n.id).indexOf(Y) >= 0) tags.push('colisionador de X e Y');
      if (!tags.length) {
        if (desX[n.id]) tags.push('descendiente de la exposición');
        else if (ancY[n.id]) tags.push('predictor del desenlace');
        else tags.push('sin ruta con X ni Y');
      }
      out[n.id] = tags.join(' y ');
    });
    return out;
  }

  /* ---------- dibujo ---------- */
  function color(n) {
    if (n.rol === 'X') return '#0e6b77';
    if (n.rol === 'Y') return '#a4302a';
    if (n.medida === false) return '#8c97a4';
    return '#b4862a';
  }
  function dibuja(svg) {
    var h = '<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">' +
      '<path d="M0,0 L10,5 L0,10 z" fill="#3b4858"/></marker></defs>';
    ST.edges.forEach(function (e, i) {
      var a = ST.nodes.filter(function (n) { return n.id === e.f; })[0];
      var b = ST.nodes.filter(function (n) { return n.id === e.t; })[0];
      if (!a || !b) return;
      var dx = b.x - a.x, dy = b.y - a.y, L = Math.sqrt(dx * dx + dy * dy) || 1;
      var x1 = a.x + dx / L * R, y1 = a.y + dy / L * R;
      var x2 = b.x - dx / L * (R + 6), y2 = b.y - dy / L * (R + 6);
      h += '<line data-edge="' + i + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 +
        '" stroke="#3b4858" stroke-width="1.9" marker-end="url(#ar)" style="cursor:pointer"/>';
    });
    ST.nodes.forEach(function (n) {
      var c = color(n);
      var sel = ST.sel === n.id;
      h += '<g class="dag-node" data-node="' + E(n.id) + '">' +
        '<circle cx="' + n.x + '" cy="' + n.y + '" r="' + R + '" fill="' + c +
        '" fill-opacity="' + (n.medida === false ? '0.25' : '0.92') + '" stroke="' + (sel ? '#121a26' : c) +
        '" stroke-width="' + (sel ? 4 : 2) + '" stroke-dasharray="' + (n.medida === false ? '4 3' : '0') + '"/>' +
        '<text x="' + n.x + '" y="' + (n.y + 4) + '" fill="' + (n.medida === false ? '#3b4858' : '#fff') + '">' +
        E(n.id) + '</text>' +
        '<text x="' + n.x + '" y="' + (n.y + R + 15) + '" fill="#3b4858" style="font-size:11px;font-weight:500">' +
        E(n.nombre.length > 22 ? n.nombre.slice(0, 21) + '…' : n.nombre) + '</text></g>';
    });
    svg.innerHTML = h;
  }

  /* ---------- análisis en pantalla ---------- */
  function analiza(root) {
    var X = idX(), Y = idY();
    var box = T.el('#dagOut', root);
    if (!X || !Y) {
      box.innerHTML = '<div class="box warn"><h4>Falta definir X e Y</h4><p>Marque una variable como ' +
        'exposición y otra como desenlace para que el grafo pueda analizarse.</p></div>';
      return;
    }
    var cls = clasifica();
    var Z = {};
    Object.keys(ST.adj).forEach(function (k) { if (ST.adj[k]) Z[k] = 1; });
    var ps = rutas(X, Y);
    var back = ps.filter(esPuertaTrasera);
    var abiertas = back.filter(function (p) { return !bloqueada(p, Z); });
    var min = conjuntosMinimos();

    var h = '';

    h += '<h4 class="sub2">Rol causal de cada variable</h4><div class="tw"><table><thead><tr>' +
      '<th>Variable</th><th>Rol en el grafo</th><th>¿Se ajusta?</th></tr></thead><tbody>';
    ST.nodes.forEach(function (n) {
      var rol = cls[n.id] || '—';
      var dec;
      if (n.id === X || n.id === Y) dec = '<span class="pill">no aplica</span>';
      else if (/mediador/.test(rol)) dec = '<span class="pill r">No: bloquea parte del efecto</span>';
      else if (/colisionador/.test(rol)) dec = '<span class="pill r">No: abre sesgo de colisionador</span>';
      else if (/descendiente/.test(rol)) dec = '<span class="pill r">No: posterior a la exposición</span>';
      else if (/confusor/.test(rol)) dec = n.medida === false
        ? '<span class="pill g">Debería, pero no está medida</span>'
        : '<span class="pill v">Sí: confusor</span>';
      else dec = '<span class="pill">Opcional: mejora precisión</span>';
      h += '<tr><td><b>' + E(n.id) + '</b> · ' + E(n.nombre) + (n.medida === false ? ' <span class="pill g">no medida</span>' : '') +
        '</td><td>' + E(rol) + '</td><td>' + dec + '</td></tr>';
    });
    h += '</tbody></table></div>';

    h += '<h4 class="sub2">Rutas de puerta trasera entre ' + E(X) + ' y ' + E(Y) + '</h4>';
    if (!back.length) {
      h += '<div class="box case"><h4>Sin confusión estructural</h4><p>No existe ninguna ruta de puerta trasera ' +
        'en este grafo, de modo que el efecto es identificable sin ajuste. Verifique que no haya omitido ' +
        'variables no medidas que generen esas rutas.</p></div>';
    } else {
      h += '<div class="pathlist">' + back.map(function (p) {
        var bl = bloqueada(p, Z);
        var col = colisionadores(p);
        var txt = X;
        p.forEach(function (tr) {
          txt += (tr.dir === 'out' ? ' → ' : ' ← ') + tr.a + (col[tr.a] ? '*' : '');
        });
        return '<div class="' + (bl ? 'blocked' : 'open') + '">' + (bl ? '✓ bloqueada' : '✗ ABIERTA') +
          ' &nbsp; ' + E(txt) + '</div>';
      }).join('') + '</div>' +
      '<p class="tiny">El asterisco marca los colisionadores de la ruta. ' +
        back.length + ' ruta(s) de puerta trasera, de las cuales ' + abiertas.length +
        ' permanece(n) abierta(s) con el conjunto de ajuste seleccionado.</p>';
    }

    h += '<h4 class="sub2">Conjuntos mínimos suficientes de ajuste</h4>';
    if (min.err) {
      h += '<div class="box warn"><p>' + E(min.err) + '</p></div>';
    } else if (!min.sets.length) {
      h += '<div class="box warn"><h4>El efecto no es identificable con las variables medidas</h4>' +
        '<p>Ninguna combinación de las variables disponibles cierra todas las rutas de puerta trasera. ' +
        'Esto ocurre cuando un confusor está marcado como no medido' +
        (min.noMedidas && min.noMedidas.length ? ' (' + min.noMedidas.map(nombre).join(', ') + ')' : '') +
        '. La consecuencia metodológica es concreta: el estudio tendrá confusión residual por esa vía, hay que ' +
        'declararlo en limitaciones indicando la dirección esperada del sesgo, y conviene un análisis de ' +
        'sensibilidad al confusor no medido, por ejemplo con el valor E.</p></div>';
    } else {
      h += '<div class="grid g2">' + min.sets.map(function (s, i) {
        return '<div class="card" style="margin:0"><h4 class="sub2">Conjunto ' + (i + 1) +
          (i === 0 ? ' · el más pequeño' : '') + '</h4><p style="margin:0 0 8px">' +
          (s.length ? s.map(function (id) { return '<span class="pill v">' + E(id) + ' · ' + E(nombre(id)) + '</span>'; }).join(' ')
                    : '<span class="pill">conjunto vacío: no requiere ajuste</span>') + '</p>' +
          '<button class="btn sm" data-dagpick="' + s.join(',') + '">Usar este conjunto</button></div>';
      }).join('') + '</div>';
    }

    h += '<h4 class="sub2">Conjunto de ajuste seleccionado</h4><div class="inline">' +
      ST.nodes.filter(function (n) { return n.rol === 'Z'; }).map(function (n) {
        return '<label class="chk" style="margin:0 10px 6px 0"><input type="checkbox" data-dagadj="' + E(n.id) +
          '"' + (ST.adj[n.id] ? ' checked' : '') + (n.medida === false ? ' disabled' : '') + '><span>' +
          E(n.id) + (n.medida === false ? ' (no medida)' : '') + '</span></label>';
      }).join('') + '</div>';

    var sel = Object.keys(ST.adj).filter(function (k) { return ST.adj[k]; });
    var ok = suficiente(Z);
    h += '<div class="box ' + (ok ? 'case' : 'warn') + '"><h4>' +
      (ok ? 'El conjunto seleccionado es suficiente' : 'El conjunto seleccionado no es suficiente') + '</h4><p>' +
      (ok ? 'Todas las rutas de puerta trasera quedan bloqueadas y no se incluye ningún descendiente de la ' +
            'exposición. El efecto es identificable condicionando en este conjunto, bajo el supuesto de que el ' +
            'grafo está correctamente especificado.'
          : 'Quedan ' + abiertas.length + ' ruta(s) de puerta trasera abierta(s), o el conjunto incluye una ' +
            'variable posterior a la exposición. Revise la tabla de roles.') + '</p></div>';

    /* texto para Métodos */
    var tx = 'Identificación de las variables de ajuste. Las relaciones entre la exposición, el desenlace y las ' +
      'covariables se representaron en un grafo acíclico dirigido construido a partir del conocimiento ' +
      'sustantivo del tema y de la evidencia previa, y no a partir de la significación estadística de las ' +
      'asociaciones observadas en los datos. En el grafo, ' + nombre(X) + ' corresponde a la exposición y ' +
      nombre(Y) + ' al desenlace.\n\n';
    if (back.length) {
      tx += 'Se identificaron ' + back.length + ' ruta(s) de puerta trasera entre la exposición y el desenlace. ';
    } else {
      tx += 'No se identificaron rutas de puerta trasera entre la exposición y el desenlace en el grafo especificado. ';
    }
    if (sel.length) {
      tx += 'La aplicación del criterio de puerta trasera determinó que el conjunto formado por ' +
        sel.map(nombre).join(', ') + ' constituye un conjunto suficiente de ajuste, de modo que el modelo ' +
        'multivariado incluyó exclusivamente esas covariables.\n\n';
    } else {
      tx += 'Conforme al criterio de puerta trasera, el efecto resulta identificable sin condicionar en covariables.\n\n';
    }
    var meds = ST.nodes.filter(function (n) { return /mediador/.test(cls[n.id] || ''); });
    var cols = ST.nodes.filter(function (n) { return /colisionador/.test(cls[n.id] || ''); });
    if (meds.length) {
      tx += 'No se ajustó por ' + meds.map(function (n) { return n.nombre; }).join(' ni por ') +
        ', dado que en el grafo ocupa(n) la posición de mediador(es) de la relación entre exposición y ' +
        'desenlace: condicionar en esa(s) variable(s) bloquearía parte del efecto que se pretende estimar. ';
    }
    if (cols.length) {
      tx += 'Tampoco se ajustó por ' + cols.map(function (n) { return n.nombre; }).join(' ni por ') +
        ', por tratarse de efecto(s) común(es) de la exposición y del desenlace: condicionar en esa(s) ' +
        'variable(s) introduciría sesgo de colisionador. ';
    }
    if (min.noMedidas && min.noMedidas.length) {
      tx += '\n\nEl grafo incluye ' + min.noMedidas.map(nombre).join(' y ') +
        ' como variable(s) no medida(s) en la fuente de datos disponible. En consecuencia, persiste confusión ' +
        'residual por esa vía, limitación que se declara explícitamente y cuya magnitud se exploró mediante ' +
        'análisis de sensibilidad [valor E o escenarios de confusión no medida].';
    }
    T.set('dagtext', tx);
    h += '<div class="box write"><h4>Texto para la sección de Métodos</h4>' +
      tx.split('\n\n').map(function (p) {
        return '<p style="font-family:var(--serif);font-size:16.2px;line-height:1.7">' + E(p) + '</p>';
      }).join('') + '<button class="btn sm" id="dagCopy">⧉ Copiar este texto</button></div>';

    box.innerHTML = h;
    var cp = T.el('#dagCopy', root);
    if (cp) cp.onclick = function () { T.copy(T.get('dagtext', ''), 'Texto del grafo copiado'); };
  }

  /* ---------- montaje ---------- */
  window.TOOLS['dag'] = function (node) {
    if (!load()) ejemplo();
    ST.adj = {};

    node.innerHTML =
      '<div class="card"><h3 class="sub" style="margin-top:0">Editor de grafo causal</h3>' +
      '<div class="toolbar">' +
        '<input type="text" id="dagName" placeholder="Nombre de la variable" style="max-width:240px">' +
        '<input type="text" id="dagId" placeholder="Sigla" style="max-width:90px" maxlength="3">' +
        '<select id="dagRol" style="max-width:190px">' +
          '<option value="Z">Covariable</option>' +
          '<option value="X">Exposición</option>' +
          '<option value="Y">Desenlace</option></select>' +
        '<label class="chk" style="margin:0"><input type="checkbox" id="dagNoMed"><span>No medida</span></label>' +
        '<button class="btn pri sm" id="dagAdd">+ Agregar variable</button>' +
      '</div>' +
      '<div class="toolbar">' +
        '<span class="tiny">Modo:</span>' +
        '<button class="btn sm" data-dagmode="mover">Mover</button>' +
        '<button class="btn sm" data-dagmode="conectar">Conectar</button>' +
        '<button class="btn sm" data-dagmode="borrar">Borrar</button>' +
        '<span class="tiny" id="dagHint"></span>' +
        '<button class="btn sm" id="dagEj" style="margin-left:auto">Cargar ejemplo</button>' +
        '<button class="btn sm" id="dagClr">Vaciar</button>' +
      '</div>' +
      '<div class="toolbar">' +
        '<span class="tiny">Exportar la figura:</span>' +
        '<button class="btn sm" id="dagPng">↓ PNG</button>' +
        '<button class="btn sm" id="dagPdf">↓ PDF</button>' +
        '<button class="btn sm" id="dagSvgX">↓ SVG</button>' +
        '<span class="tiny">PNG para pegar en el manuscrito, PDF para la tesis impresa, ' +
        'SVG si va a retocarlo en un editor vectorial.</span>' +
      '</div>' +
      '<div class="dagwrap"><svg id="dagSvg" viewBox="0 0 ' + W + ' ' + H + '"></svg>' +
      '<div class="dag-legend">' +
        '<span><i style="background:#0e6b77"></i>Exposición</span>' +
        '<span><i style="background:#a4302a"></i>Desenlace</span>' +
        '<span><i style="background:#b4862a"></i>Covariable medida</span>' +
        '<span><i style="background:#8c97a4"></i>Covariable no medida</span>' +
        '<span>En modo conectar: clic en el origen y luego en el destino.</span>' +
      '</div></div></div>' +
      '<div id="dagOut"></div>';

    var svg = T.el('#dagSvg', node);
    function paint() { dibuja(svg); analiza(node); }

    function mode(m) {
      ST.mode = m; ST.sel = null;
      T.els('[data-dagmode]', node).forEach(function (b) {
        b.classList.toggle('pri', b.getAttribute('data-dagmode') === m);
      });
      T.el('#dagHint', node).textContent = m === 'mover'
        ? 'Arrastre los nodos para reubicarlos.'
        : (m === 'conectar' ? 'Clic en el nodo de origen y después en el de destino.'
                            : 'Clic en un nodo o en una flecha para eliminarla.');
      dibuja(svg);
    }

    T.el('#dagAdd', node).onclick = function () {
      var nm = T.el('#dagName', node).value.trim();
      var id = T.el('#dagId', node).value.trim().toUpperCase();
      var rol = T.el('#dagRol', node).value;
      var noMed = T.el('#dagNoMed', node).checked;
      if (!nm) { T.toast('Escriba el nombre de la variable'); return; }
      if (!id) id = nm.replace(/[^A-Za-zÁÉÍÓÚÑ]/g, '').slice(0, 2).toUpperCase() || ('V' + ST.nodes.length);
      if (ST.nodes.some(function (n) { return n.id === id; })) { T.toast('Esa sigla ya existe'); return; }
      if (rol === 'X') ST.nodes.forEach(function (n) { if (n.rol === 'X') n.rol = 'Z'; });
      if (rol === 'Y') ST.nodes.forEach(function (n) { if (n.rol === 'Y') n.rol = 'Z'; });
      var k = ST.nodes.length;
      ST.nodes.push({ id: id, nombre: nm, rol: rol, medida: !noMed,
        x: 110 + (k % 4) * 180, y: 90 + Math.floor(k / 4) * 110 });
      T.el('#dagName', node).value = ''; T.el('#dagId', node).value = '';
      T.el('#dagNoMed', node).checked = false;
      save(); paint();
    };
    T.el('#dagEj', node).onclick = function () { ejemplo(); ST.adj = {}; paint(); };
    T.el('#dagClr', node).onclick = function () { ST.nodes = []; ST.edges = []; ST.adj = {}; save(); paint(); };

    var svgEl = T.el('#dagSvg', node);
    var rotulo = 'Grafo acíclico dirigido del estudio';
    T.el('#dagPng', node).onclick = function () { window.EXPORTAR.png(svgEl, 'dag', 2.5); };
    T.el('#dagPdf', node).onclick = function () { window.EXPORTAR.pdf(svgEl, 'dag', rotulo); };
    T.el('#dagSvgX', node).onclick = function () { window.EXPORTAR.svg(svgEl, 'dag'); };

    node.addEventListener('click', function (e) {
      var mb = e.target.closest('[data-dagmode]');
      if (mb) { mode(mb.getAttribute('data-dagmode')); return; }
      var pick = e.target.closest('[data-dagpick]');
      if (pick) {
        ST.adj = {};
        pick.getAttribute('data-dagpick').split(',').filter(Boolean).forEach(function (k) { ST.adj[k] = 1; });
        analiza(node); return;
      }
      if (e.target.matches('[data-dagadj]')) {
        ST.adj[e.target.getAttribute('data-dagadj')] = e.target.checked;
        analiza(node); return;
      }
    });

    /* interacción en el lienzo */
    var drag = null;
    function pt(ev) {
      var r = svg.getBoundingClientRect();
      var cx = (ev.touches ? ev.touches[0].clientX : ev.clientX) - r.left;
      var cy = (ev.touches ? ev.touches[0].clientY : ev.clientY) - r.top;
      return { x: cx * W / r.width, y: cy * H / r.height };
    }
    svg.addEventListener('pointerdown', function (ev) {
      var g = ev.target.closest('[data-node]');
      var ln = ev.target.closest('[data-edge]');
      if (ST.mode === 'borrar') {
        if (g) {
          var id = g.getAttribute('data-node');
          ST.nodes = ST.nodes.filter(function (n) { return n.id !== id; });
          ST.edges = ST.edges.filter(function (x) { return x.f !== id && x.t !== id; });
          delete ST.adj[id]; save(); paint();
        } else if (ln) {
          ST.edges.splice(parseInt(ln.getAttribute('data-edge'), 10), 1); save(); paint();
        }
        return;
      }
      if (ST.mode === 'conectar') {
        if (!g) return;
        var nid = g.getAttribute('data-node');
        if (!ST.sel) { ST.sel = nid; dibuja(svg); return; }
        if (ST.sel === nid) { ST.sel = null; dibuja(svg); return; }
        var f = ST.sel, t = nid;
        if (descendientes(t)[f] || t === f) { T.toast('Esa flecha crearía un ciclo: un grafo causal debe ser acíclico'); ST.sel = null; dibuja(svg); return; }
        if (!ST.edges.some(function (x) { return x.f === f && x.t === t; })) ST.edges.push({ f: f, t: t });
        ST.sel = null; save(); paint(); return;
      }
      if (g) {
        var id2 = g.getAttribute('data-node');
        var n = ST.nodes.filter(function (x) { return x.id === id2; })[0];
        drag = { n: n }; svg.setPointerCapture(ev.pointerId);
      }
    });
    svg.addEventListener('pointermove', function (ev) {
      if (!drag) return;
      var p = pt(ev);
      drag.n.x = Math.max(R + 4, Math.min(W - R - 4, p.x));
      drag.n.y = Math.max(R + 4, Math.min(H - R - 18, p.y));
      dibuja(svg);
    });
    svg.addEventListener('pointerup', function () { if (drag) { drag = null; save(); analiza(node); } });

    mode('mover');
    paint();
  };
})();
