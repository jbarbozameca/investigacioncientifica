/* ============================================================
   APLICACIÓN — navegación, eventos, buscador, modo docente
   ============================================================ */
(function () {
  'use strict';
  var E = T.esc;
  var cur = null;

  /* ---------------- tema ---------------- */
  function theme(t) {
    document.documentElement.setAttribute('data-theme', t);
    T.set('theme', t);
  }
  theme(T.get('theme', 'light'));
  T.el('#btnTheme').onclick = function () {
    theme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  };
  T.el('#verTag').textContent = 'Versión ' + T.VER;

  /* ---------------- navegación lateral ---------------- */
  function buildNav() {
    var groups = [], map = {};
    MODULES.forEach(function (m) {
      var g = m.grupo || 'General';
      if (!map[g]) { map[g] = []; groups.push(g); }
      map[g].push(m);
    });
    var h = '';
    groups.forEach(function (g) {
      h += '<div class="nav-g"><h4>' + E(g) + '</h4>';
      map[g].forEach(function (m) {
        h += '<a class="nav-i" href="#' + m.id + '" data-nav="' + m.id + '">' +
          '<span class="k">' + E(m.k || '') + '</span><span>' + (m.navTitulo || m.titulo) +
          '</span><span class="dot"></span></a>';
      });
      h += '</div>';
    });
    T.el('#side').innerHTML = h;
  }

  function markNav() {
    T.els('.nav-i').forEach(function (a) {
      var id = a.getAttribute('data-nav');
      a.classList.toggle('on', id === cur);
      a.classList.toggle('done', !!T.get('visit:' + id, false));
    });
  }

  function progress() {
    var done = MODULES.filter(function (m) { return T.get('visit:' + m.id, false); }).length;
    var pct = MODULES.length ? Math.round(done * 100 / MODULES.length) : 0;
    var fg = T.el('#ringFg');
    if (fg) fg.style.strokeDashoffset = String(100 - pct);
    T.el('#ringTx').textContent = pct + '%';
  }

  /* ---------------- enrutado ---------------- */
  function go(id, scrollTo) {
    var mod = MODULES.filter(function (m) { return m.id === id; })[0] || MODULES[0];
    cur = mod.id;
    document.title = mod.titulo.replace(/<[^>]+>/g, '') + ' — Tau Clinical Research';
    var main = T.el('#main');
    main.innerHTML = RENDER.module(mod);
    T.set('visit:' + mod.id, true);
    markNav(); progress();
    mountTools(main);
    restoreGens(main);
    /* las calculadoras citan al montarse: se recompone la lista de referencias */
    var amaOl = main.querySelector('#amaList');
    if (amaOl) amaOl.innerHTML = window.refListHTML();
    navPair(main, mod);
    T.el('#side').classList.remove('open');
    if (scrollTo) {
      var n = document.getElementById(scrollTo);
      if (n) { n.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    }
    w_scrollTop();
  }
  function w_scrollTop() { window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' }); }

  function navPair(main, mod) {
    var i = MODULES.indexOf(mod);
    var p = MODULES[i - 1], n = MODULES[i + 1];
    var h = '<div class="navpair">';
    h += p ? '<a class="btn" href="#' + p.id + '">← ' + E(strip(p.navTitulo || p.titulo)) + '</a>' : '<span></span>';
    h += n ? '<a class="btn pri" href="#' + n.id + '">' + E(strip(n.navTitulo || n.titulo)) + ' →</a>' : '<span></span>';
    h += '</div>';
    main.insertAdjacentHTML('beforeend', h);
  }
  function strip(s) { return String(s).replace(/<[^>]+>/g, ''); }

  function mountTools(root) {
    T.els('.tool-mount', root).forEach(function (n) {
      var id = n.getAttribute('data-tool');
      var fn = window.TOOLS[id];
      if (fn) { try { fn(n, n.getAttribute('data-arg')); } catch (e) {
        n.innerHTML = '<div class="box warn"><h4>Herramienta</h4><p>No se pudo iniciar: ' + E(e.message) + '</p></div>';
      } } else {
        n.innerHTML = '<div class="box note"><h4>Herramienta</h4><p>Módulo «' + E(id) + '» no disponible.</p></div>';
      }
    });
  }

  function restoreGens(root) {
    T.els('.gen', root).forEach(function (g) {
      var id = g.getAttribute('data-gen');
      if (T.get('genout:' + id, '')) RENDER.genRender(id);
      else {
        var box = T.el('#genout-' + id);
        if (box) box.innerHTML = '<p class="small">Complete los campos y pulse «Generar texto».</p>';
      }
    });
    T.els('.chklist', root).forEach(countChk);
  }

  function countChk(c) {
    var tot = T.els('input[type=checkbox]', c).length;
    var on = T.els('input[type=checkbox]:checked', c).length;
    var n = T.el('.chkn', c);
    if (n) n.textContent = on + ' de ' + tot + ' puntos marcados' + (on === tot && tot ? ' — completo' : '');
  }

  window.addEventListener('hashchange', function () {
    var h = location.hash.replace(/^#/, '');
    if (h && h !== cur) go(h);
  });

  /* ---------------- delegación de eventos ---------------- */
  document.addEventListener('click', function (e) {
    var t = e.target;

    var nav = t.closest && t.closest('[data-nav]');
    if (nav) { e.preventDefault(); location.hash = nav.getAttribute('data-nav'); if (nav.getAttribute('data-nav') === cur) go(cur); return; }

    var ct = t.closest && t.closest('[data-cite]');
    if (ct) {
      e.preventDefault();
      var li = document.getElementById('ama-' + ct.getAttribute('data-cite'));
      if (li) {
        li.scrollIntoView({ behavior: 'smooth', block: 'center' });
        li.classList.add('flash');
        setTimeout(function () { li.classList.remove('flash'); }, 1600);
      }
      return;
    }

    var sc = t.closest && t.closest('[data-scroll]');
    if (sc) {
      e.preventDefault();
      var n = document.getElementById(sc.getAttribute('data-scroll'));
      if (n) n.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    /* pestañas de fichas */
    if (t.matches('[data-fcat]')) {
      var wrap = t.closest('.fichas');
      T.els('[data-fcat]', wrap).forEach(function (b) { b.classList.toggle('on', b === t); });
      var c = t.getAttribute('data-fcat');
      T.els('.ficha', wrap).forEach(function (f) {
        f.style.display = (c === '*' || f.getAttribute('data-cat') === c) ? '' : 'none';
      });
      return;
    }

    /* generadores */
    if (t.matches('[data-genrun]')) { RENDER.genRender(t.getAttribute('data-genrun')); return; }
    if (t.matches('[data-gencopy]')) {
      var tx = RENDER.genText(t.getAttribute('data-gencopy'));
      if (tx) T.copy(tx, 'Texto copiado: péguelo en su manuscrito'); else T.toast('Primero complete los campos');
      return;
    }
    if (t.matches('[data-genclear]')) {
      var gid = t.getAttribute('data-genclear'), g = GENS[gid];
      (g.campos || []).forEach(function (c) {
        T.del('gen:' + gid + ':' + c.id);
        var n2 = document.getElementById('gen:' + gid + ':' + c.id);
        if (n2) n2.value = '';
      });
      T.del('genout:' + gid);
      T.el('#genout-' + gid).innerHTML = '<p class="small">Complete los campos y pulse «Generar texto».</p>';
      return;
    }

    /* autoevaluación */
    if (t.matches('[data-quizcheck]')) {
      var q = t.closest('.quiz'), ok = 0, tot = 0;
      T.els('.qitem', q).forEach(function (it) {
        tot++;
        var fb = T.el('.qfb', it);
        var sel = T.el('input:checked', it);
        var good = String(fb.getAttribute('data-ok'));
        if (!sel) { fb.innerHTML = '<div class="box note" style="margin:8px 0 0"><p>Sin responder.</p></div>'; return; }
        var bien = sel.value === good;
        if (bien) ok++;
        fb.innerHTML = '<div class="box ' + (bien ? 'case' : 'warn') + '" style="margin:8px 0 0"><h4>' +
          (bien ? 'Correcto' : 'Revise') + '</h4><p>' + fb.getAttribute('data-fb') + '</p></div>';
      });
      T.el('.qscore', q).textContent = ok + ' de ' + tot + ' correctas';
      return;
    }

    /* modo docente contextual */
    if (t.matches('[data-teach]')) { openTeach(t.getAttribute('data-teach')); return; }

    /* copiar genérico */
    if (t.matches('[data-copy]')) {
      var src = t.getAttribute('data-copy');
      var node = document.getElementById(src);
      T.copy(node ? (node.innerText || node.textContent) : src);
      return;
    }
  });

  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t.matches('[data-gf]')) {
      var g = t.closest('.gen');
      T.set(t.id, t.value);
      if (T.get('genout:' + g.getAttribute('data-gen'), '')) RENDER.genRender(g.getAttribute('data-gen'));
      return;
    }
    if (t.matches('.ffilter')) {
      var wrap = t.closest('.fichas'), q = t.value.toLowerCase().trim();
      T.els('.ficha', wrap).forEach(function (f) {
        var hit = !q || f.getAttribute('data-tx').indexOf(q) >= 0;
        f.style.display = hit ? '' : 'none';
      });
      return;
    }
  });

  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t.matches('[data-ck]')) {
      T.set(t.getAttribute('data-ck'), t.checked);
      t.closest('.chk').classList.toggle('done', t.checked);
      countChk(t.closest('.chklist'));
    }
    if (t.matches('[data-gf]')) {
      T.set(t.id, t.value);
      var g = t.closest('.gen');
      if (T.get('genout:' + g.getAttribute('data-gen'), '')) RENDER.genRender(g.getAttribute('data-gen'));
    }
  });

  T.el('#burger').onclick = function () { T.el('#side').classList.toggle('open'); };

  /* ---------------- buscador ---------------- */
  var INDEX = null;
  function buildIndex() {
    INDEX = [];
    MODULES.forEach(function (m) {
      var tmp = document.createElement('div');
      tmp.innerHTML = RENDER.module(m);
      T.els('h2.sec, h3.sub, .ficha > summary', tmp).forEach(function (n) {
        INDEX.push({ mod: m.id, modT: strip(m.navTitulo || m.titulo), id: n.id || '', t: n.innerText.trim().slice(0, 110) });
      });
      var txt = tmp.innerText.replace(/\s+/g, ' ');
      INDEX.push({ mod: m.id, modT: strip(m.navTitulo || m.titulo), id: '', t: strip(m.titulo), full: txt });
    });
  }
  function search(q) {
    if (!INDEX) buildIndex();
    q = q.toLowerCase().trim();
    if (q.length < 2) return [];
    var out = [], seen = {};
    INDEX.forEach(function (r) {
      var inT = r.t.toLowerCase().indexOf(q) >= 0;
      var inF = r.full && r.full.toLowerCase().indexOf(q) >= 0;
      if (!inT && !inF) return;
      var key = r.mod + '|' + r.t;
      if (seen[key]) return; seen[key] = 1;
      var ctx = '';
      if (inF) {
        var i = r.full.toLowerCase().indexOf(q);
        ctx = r.full.slice(Math.max(0, i - 70), i + 110);
      }
      out.push({ mod: r.mod, modT: r.modT, id: r.id, t: r.t, ctx: ctx, score: inT ? 0 : 1 });
    });
    out.sort(function (a, b) { return a.score - b.score; });
    return out.slice(0, 40);
  }
  T.el('#btnSearch').onclick = function () { T.openModal('mSearch'); setTimeout(function () { T.el('#qSearch').focus(); }, 60); };
  T.el('#qSearch').addEventListener('input', function () {
    var q = this.value, res = search(q);
    var box = T.el('#qRes');
    if (!res.length) { box.innerHTML = q.length > 1 ? '<p class="small">Sin resultados.</p>' : ''; return; }
    box.innerHTML = res.map(function (r) {
      var hl = function (s) {
        return E(s).replace(new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>');
      };
      return '<a href="#' + r.mod + '" data-nav="' + r.mod + '"' + (r.id ? ' data-jump="' + r.id + '"' : '') + '>' +
        '<span class="t">' + hl(r.t) + '</span><span class="c">' + E(r.modT) +
        (r.ctx ? ' — ' + hl(r.ctx.replace(/^\S*\s/, '')) : '') + '</span></a>';
    }).join('');
  });
  T.el('#qRes').addEventListener('click', function (e) {
    var a = e.target.closest('a[data-nav]'); if (!a) return;
    e.preventDefault();
    T.closeModal('mSearch');
    go(a.getAttribute('data-nav'), a.getAttribute('data-jump'));
    location.hash = a.getAttribute('data-nav');
  });

  /* ---------------- modo docente ---------------- */
  function openTeach(modId) {
    var mod = MODULES.filter(function (m) { return m.id === (modId || cur); })[0];
    T.el('#teachBody').innerHTML = window.DOCENTE.panel(mod);
    T.openModal('mTeach');
    window.DOCENTE.bind(T.el('#teachBody'), mod);
  }
  T.el('#btnTeach').onclick = function () { openTeach(cur); };

  /* ---------------- Mi manuscrito ---------------- */
  T.el('#btnDossier').onclick = function () {
    var items = [];
    MODULES.forEach(function (m) {
      (function walk(list) {
        (list || []).forEach(function (b) {
          if (!b || typeof b !== 'object') return;
          if (b.t === 'gen') {
            var g = b.gen || b.x;
            var tx = T.get('genout:' + g.id, '');
            if (tx) items.push({ mod: strip(m.navTitulo || m.titulo), modId: m.id, tit: g.titulo, tx: tx });
          }
          if (b.x && Array.isArray(b.x)) walk(b.x);
          if (b.t === 'pasos') (b.x || []).forEach(function (s) { walk(s.x); });
          if (b.t === 'grid') (b.x || []).forEach(function (c) { walk(c); });
        });
      })(m.bloques);
    });
    var h;
    if (!items.length) {
      h = '<div class="box note"><h4>Aún no hay texto</h4><p>Cada módulo tiene generadores de redacción. ' +
        'Complete sus campos, pulse «Generar texto» y el resultado se acumula aquí para armar el borrador completo ' +
        'de su protocolo o manuscrito.</p></div>';
    } else {
      h = '<div class="toolbar"><button class="btn pri sm" id="dossCopy">⧉ Copiar todo</button>' +
        '<button class="btn sm" id="dossPrint">Imprimir / PDF</button>' +
        '<span class="tiny">' + items.length + ' bloque(s) redactado(s)</span></div>';
      h += '<div id="dossTx">' + items.map(function (i) {
        return '<div class="card"><h4 class="sub2">' + E(i.mod) + ' · ' + E(i.tit) + '</h4>' +
          i.tx.split('\n\n').map(function (p) {
            return '<p style="font-family:var(--serif);font-size:16px;line-height:1.7">' + E(p) + '</p>';
          }).join('') + '</div>';
      }).join('') + '</div>';
    }
    h += '<hr class="hr-g"><p class="tiny">Todo lo que escribe queda solo en este navegador. ' +
      'Si cambia de computadora, copie el texto antes.</p>' +
      '<button class="btn sm" id="dossWipe">Borrar todo lo guardado</button>';
    T.el('#dossierBody').innerHTML = h;
    T.openModal('mDossier');
    var c = T.el('#dossCopy');
    if (c) c.onclick = function () {
      T.copy(items.map(function (i) { return '## ' + i.tit + ' (' + i.mod + ')\n\n' + i.tx; }).join('\n\n'),
        'Borrador completo copiado');
    };
    var pr = T.el('#dossPrint');
    if (pr) pr.onclick = function () { T.toast('Use Archivo → Imprimir en su navegador'); };
    T.el('#dossWipe').onclick = function () {
      T.wipe(); T.toast('Datos borrados'); T.closeModal('mDossier'); go(cur);
    };
  };

  /* ---------------- proyección ---------------- */
  var PR = { list: [], i: 0 };
  window.projector = function (list, titulo) {
    PR.list = list; PR.i = 0; PR.titulo = titulo || '';
    T.el('#projector').hidden = false;
    document.body.style.overflow = 'hidden';
    paint();
  };
  function paint() {
    var it = PR.list[PR.i] || {};
    T.el('#projIn').innerHTML = '<span class="k">' + E(PR.titulo) + '</span>' +
      (it.t || it) + (it.sm ? '<span class="sm">' + it.sm + '</span>' : '');
    T.el('#projCount').textContent = (PR.i + 1) + ' / ' + PR.list.length;
  }
  T.el('#projPrev').onclick = function () { if (PR.i > 0) { PR.i--; paint(); } };
  T.el('#projNext').onclick = function () { if (PR.i < PR.list.length - 1) { PR.i++; paint(); } };
  T.el('#projClose').onclick = function () { T.el('#projector').hidden = true; document.body.style.overflow = ''; };
  document.addEventListener('keydown', function (e) {
    if (T.el('#projector').hidden) return;
    if (e.key === 'ArrowRight' || e.key === ' ') T.el('#projNext').click();
    if (e.key === 'ArrowLeft') T.el('#projPrev').click();
  });

  /* ---------------- arranque ---------------- */
  buildNav();
  var h0 = location.hash.replace(/^#/, '');
  go(MODULES.filter(function (m) { return m.id === h0; })[0] ? h0 : MODULES[0].id);
})();
