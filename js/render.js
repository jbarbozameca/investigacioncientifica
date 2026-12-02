/* ============================================================
   MOTOR DE RENDERIZADO
   Los módulos de contenido se declaran como datos y este motor
   los convierte en HTML. Así el contenido queda legible y editable
   sin tocar la lógica.
   ============================================================ */
window.MODULES = [];
window.GENS = {};      // registro de generadores de texto
window.TOOLS = {};     // registro de herramientas interactivas

/* Registrar un módulo */
window.M = function (mod) { window.MODULES.push(mod); return mod; };

/* Registrar una herramienta: TOOLS['dag'] = function(container){...} */

(function () {
  'use strict';
  var E = T.esc;

  /* ---------------- bloques ---------------- */
  function blocks(list, ctx) {
    return (list || []).map(function (b) { return block(b, ctx); }).join('');
  }

  function block(b, ctx) {
    if (!b) return '';
    if (typeof b === 'string') return '<div class="read"><p>' + b + '</p></div>';
    switch (b.t) {

      case 'h2': return '<h2 class="sec" id="' + (b.id || slug(b.x)) + '">' + b.x + '</h2>';
      case 'h3': return '<h3 class="sub" id="' + (b.id || slug(b.x)) + '">' + b.x + '</h3>';
      case 'h4': return '<h4 class="sub2">' + b.x + '</h4>';

      case 'p': return '<div class="read"><p>' + b.x + '</p></div>';
      case 'read': return '<div class="read">' +
        (Array.isArray(b.x) ? b.x : [b.x]).map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div>';

      case 'ul': return '<div class="read"><ul>' +
        b.x.map(function (li) { return '<li>' + li + '</li>'; }).join('') + '</ul></div>';
      case 'ol': return '<div class="read"><ol>' +
        b.x.map(function (li) { return '<li>' + li + '</li>'; }).join('') + '</ol></div>';

      case 'box': return '<div class="box ' + (b.k || 'note') + '">' +
        (b.h ? '<h4>' + E(b.h) + '</h4>' : '') +
        (Array.isArray(b.x) ? b.x.map(function (p) { return '<p>' + p + '</p>'; }).join('') : '<p>' + b.x + '</p>') +
        '</div>';

      case 'tmpl': return '<div class="box write"><h4>' + E(b.h || 'Cómo se redacta') + '</h4>' +
        (Array.isArray(b.x) ? b.x : [b.x]).map(function (t) {
          return '<div class="tmpl">' + T.slots(t) + '</div>';
        }).join('') + (b.nota ? '<p class="small" style="margin-top:8px">' + b.nota + '</p>' : '') + '</div>';

      case 'exmp': return '<div class="exmp">' + b.x + (b.cita ? '<cite>' + E(b.cita) + '</cite>' : '') + '</div>';

      case 'tabla': return tabla(b);

      case 'ref': return window.ref(b.ids, b.nota);

      case 'card': return '<div class="card">' +
        (b.h ? '<h3 class="sub" style="margin-top:0">' + b.h + '</h3>' : '') + blocks(b.x, ctx) + '</div>';

      case 'grid': return '<div class="grid ' + (b.cols || 'g2') + '">' +
        b.x.map(function (c) { return '<div class="card">' + blocks(c, ctx) + '</div>'; }).join('') + '</div>';

      case 'pasos': return (b.x || []).map(function (s, i) {
        return '<details class="step"' + (b.abierto === i || s.abierto ? ' open' : '') + '>' +
          '<summary><span class="n">' + (s.n || (i + 1)) + '</span><span>' + s.titulo + '</span></summary>' +
          '<div class="step-body">' + blocks(s.x, ctx) + '</div></details>';
      }).join('');

      case 'fichas': return fichas(b, ctx);

      case 'gen': return gen(b.gen || b.x, ctx);

      case 'tool': return '<div class="tool-mount" data-tool="' + E(b.id) + '"' +
        (b.arg ? ' data-arg="' + E(b.arg) + '"' : '') + '></div>';

      case 'quiz': return quiz(b, ctx);

      case 'chk': return chk(b, ctx);

      case 'anchors': return '';   /* se inyecta en app.js */

      case 'cta': return cta(b);

      case 'math': return '<div class="math">' + b.x + '</div>';

      case 'pre': return (b.h ? '<h4 class="sub2">' + E(b.h) + '</h4>' : '') + '<pre>' + E(b.x) + '</pre>';

      case 'pills': return '<div class="anchor-list" style="margin-bottom:14px">' +
        b.x.map(function (p) { return '<span class="pill ' + (p[1] || '') + '">' + E(p[0] || p) + '</span>'; }).join('') + '</div>';

      case 'sep': return '<hr class="hr-g">';

      case 'html': return b.x;

      default: return '';
    }
  }

  function slug(s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 44);
  }

  /* ---------------- tabla ---------------- */
  function tabla(b) {
    var h = '<div class="tw">';
    if (b.h) h = '<h4 class="sub2">' + b.h + '</h4>' + h;
    h += '<table class="' + (b.clase || '') + '">';
    if (b.head) h += '<thead><tr>' + b.head.map(function (c) {
      return '<th' + (/^#/.test(c) ? ' class="num"' : '') + '>' + String(c).replace(/^#/, '') + '</th>';
    }).join('') + '</tr></thead>';
    h += '<tbody>' + (b.rows || []).map(function (r) {
      return '<tr>' + r.map(function (c, i) {
        var isNum = b.head && /^#/.test(b.head[i]);
        return '<td' + (isNum ? ' class="num"' : '') + '>' + (c == null ? '' : c) + '</td>';
      }).join('') + '</tr>';
    }).join('') + '</tbody></table></div>';
    if (b.nota) h += '<p class="tiny" style="margin:-10px 0 18px">' + b.nota + '</p>';
    return h;
  }

  /* ---------------- fichas (catálogos) ---------------- */
  function fichas(b, ctx) {
    var id = b.id || ('f' + Math.random().toString(36).slice(2, 7));
    var cats = [];
    (b.x || []).forEach(function (f) { if (f.cat && cats.indexOf(f.cat) < 0) cats.push(f.cat); });

    var h = '<div class="fichas" data-fid="' + id + '">';
    if (cats.length > 1) {
      h += '<div class="tabs">' +
        '<button class="tab on" data-fcat="*">Todas <span class="tiny">(' + b.x.length + ')</span></button>' +
        cats.map(function (c) {
          var n = b.x.filter(function (f) { return f.cat === c; }).length;
          return '<button class="tab" data-fcat="' + E(c) + '">' + E(c) + ' <span class="tiny">(' + n + ')</span></button>';
        }).join('') + '</div>';
    }
    if (b.buscador !== false && (b.x || []).length > 6) {
      h += '<div class="fld"><input type="search" class="ffilter" placeholder="Filtrar en esta lista…"></div>';
    }
    h += '<div class="flist">';
    h += (b.x || []).map(function (f) {
      var body = '';
      if (f.x) body += blocks(f.x, ctx);
      if (f.campos) {
        body += '<div class="tw" style="margin-bottom:12px"><table class="key"><tbody>' +
          f.campos.filter(function (c) { return c && c[1]; }).map(function (c) {
            return '<tr><th>' + c[0] + '</th><td>' + c[1] + '</td></tr>';
          }).join('') + '</tbody></table></div>';
      }
      if (f.listas) {
        body += '<div class="grid g2">' + f.listas.map(function (L) {
          return '<div><h4 class="sub2">' + L[0] + '</h4><div class="read" style="font-size:14.6px"><ul>' +
            L[1].map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul></div></div>';
        }).join('') + '</div>';
      }
      if (f.redaccion) {
        body += '<div class="box write"><h4>Cómo se declara en el manuscrito</h4><div class="tmpl">' +
          T.slots(f.redaccion) + '</div></div>';
      }
      if (f.refs) body += window.ref(f.refs, f.refNota);
      return '<details class="step ficha" data-cat="' + E(f.cat || '') + '" data-tx="' +
        E(((f.titulo || '') + ' ' + (f.alias || '') + ' ' + (f.sub || '') + ' ' +
           (f.pills || []).join(' ')).toLowerCase()) + '">' +
        '<summary>' + (f.n ? '<span class="n">' + E(f.n) + '</span>' : '') +
        '<span><span style="display:block">' + f.titulo + '</span>' +
        (f.sub ? '<span class="tiny" style="font-weight:400">' + f.sub + '</span>' : '') + '</span>' +
        '</summary><div class="step-body">' +
        (f.pills ? '<div class="anchor-list" style="margin-bottom:12px">' + f.pills.map(function (p) {
          return '<span class="pill ' + (p[1] || 't') + '">' + E(p[0] || p) + '</span>';
        }).join('') + '</div>' : '') + body + '</div></details>';
    }).join('');
    h += '</div></div>';
    return h;
  }

  /* ---------------- generador de texto ---------------- */
  function gen(g, ctx) {
    if (!g) return '';
    window.GENS[g.id] = g;
    var h = '<div class="card gen" data-gen="' + E(g.id) + '" id="gen-' + E(g.id) + '">';
    h += '<h3 class="sub" style="margin-top:0">✎ ' + (g.titulo || 'Generador de redacción') + '</h3>';
    if (g.nota) h += '<p class="small">' + g.nota + '</p>';
    h += '<div class="frow" style="margin-bottom:6px">';
    (g.campos || []).forEach(function (c) {
      var key = 'gen:' + g.id + ':' + c.id;
      var saved = T.get(key, c.def != null ? c.def : '');
      var wide = c.ancho === 2;
      h += '<div class="fld"' + (wide ? ' style="grid-column:1/-1"' : '') + '>';
      h += '<label class="lb" for="' + key + '">' + c.lb +
        (c.hint ? ' <span class="hint">' + c.hint + '</span>' : '') + '</label>';
      if (c.t === 'select') {
        h += '<select id="' + E(key) + '" data-gf="' + E(c.id) + '">';
        h += '<option value="">— elegir —</option>';
        (c.ops || []).forEach(function (o) {
          var v = Array.isArray(o) ? o[0] : o, l = Array.isArray(o) ? (o[1] || o[0]) : o;
          h += '<option value="' + E(v) + '"' + (String(saved) === String(v) ? ' selected' : '') + '>' + E(l) + '</option>';
        });
        h += '</select>';
      } else if (c.t === 'textarea') {
        h += '<textarea id="' + E(key) + '" data-gf="' + E(c.id) + '" rows="' + (c.rows || 3) +
          '" placeholder="' + E(c.ph || '') + '">' + E(saved) + '</textarea>';
      } else {
        h += '<input type="' + (c.t === 'number' ? 'number' : 'text') + '" id="' + E(key) +
          '" data-gf="' + E(c.id) + '" value="' + E(saved) + '" placeholder="' + E(c.ph || '') + '"' +
          (c.step ? ' step="' + c.step + '"' : '') + '>';
      }
      h += '</div>';
    });
    h += '</div>';
    h += '<div class="toolbar"><button class="btn pri sm" data-genrun="' + E(g.id) + '">Generar texto</button>' +
      '<button class="btn sm" data-gencopy="' + E(g.id) + '">⧉ Copiar</button>' +
      '<button class="btn sm" data-genclear="' + E(g.id) + '">Limpiar</button>' +
      '<span class="tiny">El texto se guarda en «Mi manuscrito»</span></div>';
    h += '<div class="genout" id="genout-' + E(g.id) + '"></div>';
    h += '</div>';
    return h;
  }

  function genText(id) {
    var g = window.GENS[id]; if (!g) return '';
    var a = {};
    (g.campos || []).forEach(function (c) {
      var v = T.get('gen:' + id + ':' + c.id, '');
      a[c.id] = v;
      /* las opciones de un select pueden traer un tercer elemento con la
         justificación metodológica correspondiente, accesible como {{campo__j}} */
      if (c.t === 'select' && c.ops) {
        for (var i = 0; i < c.ops.length; i++) {
          var o = c.ops[i];
          if (Array.isArray(o) && String(o[0]) === String(v)) {
            if (o[2]) a[c.id + '__j'] = o[2];
            if (o[3]) a[c.id + '__k'] = o[3];
            break;
          }
        }
      }
    });
    var out = [];
    (g.salida || []).forEach(function (s) {
      var tpl = typeof s === 'string' ? s : s.x;
      if (typeof s === 'object' && s.si) {
        var v = String(a[s.si.campo] || '');
        if (s.si.incluye && v.toLowerCase().indexOf(String(s.si.incluye).toLowerCase()) < 0) return;
        if (s.si.vale != null && v !== s.si.vale) return;
        if (s.si.lleno && !v.trim()) return;
      }
      var p = T.fill(tpl, a, true).replace(/\s+([,.;:])/g, '$1').replace(/ {2,}/g, ' ').trim();
      if (p) out.push(p);
    });
    return out.join('\n\n');
  }
  window.genText = genText;

  function genRender(id) {
    var tx = genText(id);
    var box = T.el('#genout-' + id); if (!box) return;
    if (!tx) { box.innerHTML = '<p class="small">Complete los campos y pulse «Generar texto».</p>'; return; }
    var pend = (tx.match(/\[[a-zA-Z_]+\]/g) || []).length;
    box.innerHTML = '<div class="box ' + (pend ? 'warn' : 'case') + '" style="margin-top:4px">' +
      '<h4>' + (pend ? 'Faltan ' + pend + ' dato(s): aparecen entre corchetes' : 'Texto listo para pegar en su trabajo') + '</h4>' +
      tx.split('\n\n').map(function (p) {
        return '<p style="font-family:var(--serif);font-size:16.2px;line-height:1.7">' +
          E(p).replace(/\[([a-zA-Z_]+)\]/g, '<span class="slot">falta: $1</span>') + '</p>';
      }).join('') + '</div>';
    T.set('genout:' + id, tx);
  }
  window.genRender = genRender;

  /* ---------------- autoevaluación ---------------- */
  function quiz(b, ctx) {
    var id = b.id || ('q' + Math.random().toString(36).slice(2, 7));
    return '<div class="card quiz" data-quiz="' + E(id) + '">' +
      '<h3 class="sub" style="margin-top:0">' + (b.h || '✓ Compruebe su comprensión') + '</h3>' +
      (b.nota ? '<p class="small">' + b.nota + '</p>' : '') +
      (b.x || []).map(function (q, i) {
        return '<div class="qitem" data-qi="' + i + '" style="margin-bottom:18px">' +
          '<p style="font-weight:600;margin-bottom:8px">' + (i + 1) + '. ' + q.q + '</p>' +
          q.ops.map(function (o, j) {
            return '<label class="chk"><input type="radio" name="' + id + '_' + i + '" value="' + j + '">' +
              '<span>' + o + '</span></label>';
          }).join('') +
          '<div class="qfb" data-ok="' + q.ok + '" data-fb="' + E(q.fb || '') + '"></div></div>';
      }).join('') +
      '<button class="btn pri sm" data-quizcheck="' + E(id) + '">Corregir</button> ' +
      '<span class="qscore tiny"></span></div>';
  }

  /* ---------------- listas de verificación ---------------- */
  function chk(b, ctx) {
    var id = b.id;
    return '<div class="card chklist" data-chk="' + E(id) + '">' +
      (b.h ? '<h3 class="sub" style="margin-top:0">' + b.h + '</h3>' : '') +
      (b.nota ? '<p class="small">' + b.nota + '</p>' : '') +
      '<div>' + (b.x || []).map(function (it, i) {
        var k = 'chk:' + id + ':' + i;
        var on = T.get(k, false);
        return '<label class="chk' + (on ? ' done' : '') + '"><input type="checkbox" data-ck="' + E(k) +
          '"' + (on ? ' checked' : '') + '><span>' + it + '</span></label>';
      }).join('') + '</div>' +
      '<p class="tiny" style="margin-top:10px"><span class="chkn"></span></p></div>';
  }

  /* ---------------- llamada al diplomado ---------------- */
  function cta(b) {
    return '<div class="cta"><div class="sp"><h3>' +
      (b && b.h ? b.h : 'Lleve esto a un manuscrito publicado') + '</h3><p>' +
      (b && b.x ? b.x : 'El Diplomado de Especialización en Revisiones Sistemáticas y Meta-análisis de Tau Clinical Research ' +
        'acompaña el proceso completo, del protocolo al envío: cuatro meses, 240 horas, 32 créditos, y un manuscrito ' +
        'en ruta a una revista Scopus.') + '</p></div>' +
      '<a class="btn gold" href="https://investigaciontau.com/cursos-online/">Conocer el diplomado →</a></div>';
  }

  /* ---------------- módulo completo ---------------- */
  function renderModule(mod) {
    window.refReset();
    var h = '<div class="mod-head"><!--RECBOX-->';
    h += '<div class="mod-kicker">' + E(mod.k || '') + (mod.grupo ? ' · ' + E(mod.grupo) : '') + '</div>';
    h += '<h1>' + mod.titulo + '</h1>';
    if (mod.lede) h += '<p class="lede">' + mod.lede + '</p>';
    if (mod.pills) h += '<div class="meta">' + mod.pills.map(function (p) {
      return '<span class="pill ' + (p[1] || '') + '">' + E(p[0] || p) + '</span>';
    }).join('') + '</div>';
    h += '</div>';

    var body = blocks(mod.bloques, mod);
    h = h.replace('<!--RECBOX-->', window.refRecomendadas(mod));

    /* índice interno a partir de los h2 */
    var anchors = [];
    (mod.bloques || []).forEach(function (b) {
      if (b && b.t === 'h2') anchors.push([b.id || slug(b.x), b.x.replace(/<[^>]+>/g, '')]);
    });
    anchors.push(['referencias', 'Referencias']);
    if (anchors.length > 2) {
      h += '<div class="anchor-list">' + anchors.map(function (a) {
        return '<a href="#' + (mod.id) + '" data-scroll="' + a[0] + '">' + E(a[1]) + '</a>';
      }).join('') + '</div>';
    }

    h += body;
    if (mod.docente) {
      h += '<hr class="hr-g"><div class="card" style="border-left:4px solid var(--gold)">' +
        '<h3 class="sub" style="margin-top:0">⌁ Para el docente: esta sesión</h3>' +
        '<p class="small">' + E(mod.docente.resumen || '') + '</p>' +
        '<button class="btn pri sm" data-teach="' + E(mod.id) + '">Abrir herramientas de esta sesión</button></div>';
    }
    h += window.refSection();
    h += cta();
    return h;
  }

  window.RENDER = {
    module: renderModule, blocks: blocks, block: block, slug: slug,
    genRender: genRender, genText: genText
  };
})();
