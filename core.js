/* ============================================================
   NÚCLEO — Metodología de Investigación Clínica y Redacción Científica
   Tau Clinical Research · Dr. Joshuan J. Barboza Meca
   ============================================================ */
(function (w) {
  'use strict';

  var VER = '1.0 · diciembre 2026';
  var KEY = 'tau_mici_v1';

  /* ---------- utilidades DOM ---------- */
  function el(sel, root) { return (root || document).querySelector(sel); }
  function els(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function mk(tag, attrs, html) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === 'class') n.className = attrs[k];
      else if (k === 'text') n.textContent = attrs[k];
      else n.setAttribute(k, attrs[k]);
    }
    if (html != null) n.innerHTML = html;
    return n;
  }

  /* ---------- almacenamiento tolerante a fallos ---------- */
  var mem = {};
  function load() {
    try {
      var raw = w.localStorage.getItem(KEY);
      mem = raw ? JSON.parse(raw) : {};
    } catch (e) { mem = {}; }
    if (!mem || typeof mem !== 'object') mem = {};
    return mem;
  }
  var saveT = null;
  function save() {
    if (saveT) clearTimeout(saveT);
    saveT = setTimeout(function () {
      try { w.localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) { /* cuota o modo privado */ }
    }, 220);
  }
  function get(k, d) { return (mem && Object.prototype.hasOwnProperty.call(mem, k)) ? mem[k] : d; }
  function set(k, v) { mem[k] = v; save(); }
  function del(k) { delete mem[k]; save(); }
  function all() { return mem; }
  function wipe() { mem = {}; try { w.localStorage.removeItem(KEY); } catch (e) {} }

  /* ---------- avisos ---------- */
  var toastT = null;
  function toast(msg) {
    var t = el('#toast'); if (!t) return;
    t.textContent = msg; t.hidden = false;
    if (toastT) clearTimeout(toastT);
    toastT = setTimeout(function () { t.hidden = true; }, 2300);
  }

  function copy(text, okMsg) {
    var done = function () { toast(okMsg || 'Copiado al portapapeles'); };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { fallback(); });
        return;
      }
    } catch (e) { /* sigue al respaldo */ }
    fallback();
    function fallback() {
      var ta = mk('textarea'); ta.value = text;
      ta.style.cssText = 'position:fixed;top:-2000px;left:0';
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
      document.body.removeChild(ta);
      toast(ok ? (okMsg || 'Copiado al portapapeles') : 'Seleccione el texto y cópielo con Ctrl/Cmd+C');
    }
  }

  /* ---------- matemáticas ---------- */
  // Función de distribución normal acumulada (Abramowitz & Stegun 26.2.17)
  function pnorm(z) {
    var t = 1 / (1 + 0.2316419 * Math.abs(z));
    var d = 0.3989422804014327 * Math.exp(-z * z / 2);
    var p = d * t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 +
            t * (-1.821255978 + t * 1.330274429))));
    return z > 0 ? 1 - p : p;
  }
  // Cuantil normal (Acklam, error relativo < 1.15e-9)
  function qnorm(p) {
    if (p <= 0) return -Infinity; if (p >= 1) return Infinity;
    var a = [-3.969683028665376e+01, 2.209460984245205e+02, -2.759285104469687e+02,
             1.383577518672690e+02, -3.066479806614716e+01, 2.506628277459239e+00];
    var b = [-5.447609879822406e+01, 1.615858368580409e+02, -1.556989798598866e+02,
             6.680131188771972e+01, -1.328068155288572e+01];
    var c = [-7.784894002430293e-03, -3.223964580411365e-01, -2.400758277161838e+00,
             -2.549732539343734e+00, 4.374664141464968e+00, 2.938163982698783e+00];
    var d = [7.784695709041462e-03, 3.224671290700398e-01, 2.445134137142996e+00,
             3.754408661907416e+00];
    var pl = 0.02425, q, r, x;
    if (p < pl) {
      q = Math.sqrt(-2 * Math.log(p));
      x = (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
          ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
    } else if (p <= 1 - pl) {
      q = p - 0.5; r = q * q;
      x = (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q /
          (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
    } else {
      q = Math.sqrt(-2 * Math.log(1 - p));
      x = -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
           ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
    }
    return x;
  }
  function zA(alpha, dosColas) { return qnorm(1 - alpha / (dosColas === false ? 1 : 2)); }
  function zB(power) { return qnorm(power); }
  function up(x) { return Math.ceil(x - 1e-9); }
  function fmt(x, d) {
    if (x == null || !isFinite(x)) return '—';
    d = d == null ? 2 : d;
    return Number(x).toFixed(d).replace(/\.?0+$/, function (m) { return d === 0 ? m : ''; });
  }
  function num(x, d) {
    if (x == null || !isFinite(x)) return '—';
    var s = Number(x).toFixed(d == null ? 0 : d);
    var pz = s.split('.');
    pz[0] = pz[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return pz.join('.');
  }
  function val(id, def) {
    var n = el('#' + id); if (!n) return def;
    if (n.type === 'checkbox') return n.checked;
    var v = n.value;
    if (n.type === 'number') { var f = parseFloat(v); return isFinite(f) ? f : def; }
    return v === '' ? def : v;
  }

  /* ---------- modales ---------- */
  function openModal(id) {
    var m = el('#' + id); if (!m) return;
    m.hidden = false; document.body.style.overflow = 'hidden';
  }
  function closeModal(id) {
    var m = el('#' + id); if (!m) return;
    m.hidden = true; document.body.style.overflow = '';
  }
  document.addEventListener('click', function (e) {
    if (e.target.matches('[data-close]')) {
      var m = e.target.closest('.modal'); if (m) closeModal(m.id);
    }
    if (e.target.classList && e.target.classList.contains('modal')) closeModal(e.target.id);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      els('.modal').forEach(function (m) { if (!m.hidden) closeModal(m.id); });
      var p = el('#projector'); if (p && !p.hidden) { p.hidden = true; document.body.style.overflow = ''; }
    }
  });

  /* ---------- plantillas con huecos ---------- */
  // "El estudio evaluó {{exposicion}} en {{poblacion}}" + respuestas → prosa
  function fill(tpl, answers, markMissing) {
    return String(tpl).replace(/\{\{(\w+)\}\}/g, function (m, k) {
      var v = answers && answers[k];
      if (v && String(v).trim()) return String(v).trim();
      return markMissing === false ? '' : '[' + k + ']';
    });
  }
  // Plantilla con [huecos] → HTML con resaltado
  function slots(tpl) {
    return esc(tpl).replace(/\[([^\]]+)\]/g, '<span class="slot">$1</span>');
  }

  w.T = {
    VER: VER, el: el, els: els, esc: esc, mk: mk,
    load: load, get: get, set: set, del: del, all: all, wipe: wipe, save: save,
    toast: toast, copy: copy,
    pnorm: pnorm, qnorm: qnorm, zA: zA, zB: zB, up: up, fmt: fmt, num: num, val: val,
    openModal: openModal, closeModal: closeModal,
    fill: fill, slots: slots
  };
  load();
})(window);
