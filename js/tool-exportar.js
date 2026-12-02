/* ============================================================
   EXPORTACIÓN DE FIGURAS
   Convierte un SVG de la página en PNG de alta resolución, en el
   propio SVG vectorial, o en un PDF de una página que lo incrusta.
   Sin bibliotecas externas: el PDF se escribe byte a byte.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- utilidades ---------- */
  function descargar(blob, nombre) {
    try {
      var u = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = u; a.download = nombre;
      document.body.appendChild(a); a.click();
      setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(u); }, 2000);
      return true;
    } catch (e) {
      try { window.open(URL.createObjectURL(blob), '_blank'); return true; } catch (e2) { return false; }
    }
  }

  /* Copia el SVG con los estilos ya resueltos, para que se vea igual fuera de la página */
  function svgAutonomo(svg, fondo) {
    var c = svg.cloneNode(true);
    var r = svg.getBoundingClientRect();
    var w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
    c.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    c.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink');
    c.setAttribute('width', w); c.setAttribute('height', h);
    if (!c.getAttribute('viewBox')) c.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    c.style.background = 'none';   /* el fondo lo pone el rectángulo blanco de abajo */

    /* traslada los estilos calculados de cada nodo: el SVG exportado no tiene la hoja de estilos */
    var orig = svg.querySelectorAll('*'), copia = c.querySelectorAll('*');
    var PROPS = ['fill', 'fill-opacity', 'stroke', 'stroke-width', 'stroke-dasharray', 'stroke-opacity',
      'stroke-linecap', 'opacity', 'font-family', 'font-size', 'font-weight', 'font-style',
      'text-anchor', 'dominant-baseline'];
    for (var i = 0; i < orig.length && i < copia.length; i++) {
      var cs = window.getComputedStyle(orig[i]), d = '';
      for (var p = 0; p < PROPS.length; p++) {
        var v = cs.getPropertyValue(PROPS[p]);
        if (v && v !== 'none' || PROPS[p] === 'fill') d += PROPS[p] + ':' + v + ';';
      }
      copia[i].setAttribute('style', d);
    }
    var fuera = document.createElement('div');
    fuera.appendChild(c);
    var txt = '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" ' +
      'viewBox="' + (c.getAttribute('viewBox')) + '">' +
      '<rect width="100%" height="100%" fill="' + (fondo || '#ffffff') + '"/>' +
      fuera.innerHTML.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '') +
      '</svg>';
    return { texto: txt, w: w, h: h };
  }

  function aLienzo(svg, escala, fondo) {
    return new Promise(function (ok, mal) {
      var s = svgAutonomo(svg, fondo);
      var img = new Image();
      img.onload = function () {
        var cv = document.createElement('canvas');
        cv.width = Math.round(s.w * escala); cv.height = Math.round(s.h * escala);
        var cx = cv.getContext('2d');
        cx.fillStyle = fondo || '#ffffff';
        cx.fillRect(0, 0, cv.width, cv.height);
        cx.drawImage(img, 0, 0, cv.width, cv.height);
        ok(cv);
      };
      img.onerror = function () { mal(new Error('no se pudo dibujar el SVG')); };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s.texto);
    });
  }

  /* ---------- PDF de una página con la imagen incrustada ---------- */
  function b64aBytes(b64) {
    var bin = atob(b64), n = bin.length, u = new Uint8Array(n);
    for (var i = 0; i < n; i++) u[i] = bin.charCodeAt(i);
    return u;
  }
  function pdfDeLienzo(cv, titulo) {
    var jpg = cv.toDataURL('image/jpeg', 0.94).split(',')[1];
    var bytes = b64aBytes(jpg);
    /* página A4 apaisada o vertical según la figura, con 36 pt de margen */
    var apais = cv.width >= cv.height;
    var PW = apais ? 842 : 595, PH = apais ? 595 : 842, M = 36;
    var dispW = PW - 2 * M, dispH = PH - 2 * M - 26;
    var esc = Math.min(dispW / cv.width, dispH / cv.height);
    var iw = cv.width * esc, ih = cv.height * esc;
    var ix = (PW - iw) / 2, iy = (PH - ih) / 2 - 8;

    var tit = String(titulo || '').replace(/[\\()]/g, ' ').slice(0, 110);
    var contenido = 'q\n' + iw.toFixed(2) + ' 0 0 ' + ih.toFixed(2) + ' ' +
      ix.toFixed(2) + ' ' + iy.toFixed(2) + ' cm\n/Im0 Do\nQ\n' +
      'BT /F1 10 Tf 0.35 0.35 0.35 rg ' + M + ' ' + (PH - M + 6).toFixed(2) + ' Td (' + tit + ') Tj ET\n';

    var objs = [];
    objs[1] = '<< /Type /Catalog /Pages 2 0 R >>';
    objs[2] = '<< /Type /Pages /Kids [3 0 R] /Count 1 >>';
    objs[3] = '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + PW + ' ' + PH + '] ' +
      '/Resources << /XObject << /Im0 5 0 R >> /Font << /F1 6 0 R >> >> /Contents 4 0 R >>';
    objs[6] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';

    /* ensamblado binario */
    var partes = [], pos = 0, offsets = [];
    function push(txt) {
      var u = new TextEncoder().encode(txt);
      partes.push(u); pos += u.length;
    }
    function pushBin(u) { partes.push(u); pos += u.length; }

    push('%PDF-1.4\n%âãÏÓ\n');
    function objSimple(n, cuerpo) {
      offsets[n] = pos;
      push(n + ' 0 obj\n' + cuerpo + '\nendobj\n');
    }
    objSimple(1, objs[1]);
    objSimple(2, objs[2]);
    objSimple(3, objs[3]);

    offsets[4] = pos;
    push('4 0 obj\n<< /Length ' + new TextEncoder().encode(contenido).length + ' >>\nstream\n');
    push(contenido);
    push('endstream\nendobj\n');

    offsets[5] = pos;
    push('5 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + cv.width + ' /Height ' + cv.height +
      ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + bytes.length + ' >>\nstream\n');
    pushBin(bytes);
    push('\nendstream\nendobj\n');

    objSimple(6, objs[6]);

    var xref = pos;
    var t = 'xref\n0 7\n0000000000 65535 f \n';
    for (var n = 1; n <= 6; n++) {
      t += ('0000000000' + offsets[n]).slice(-10) + ' 00000 n \n';
    }
    t += 'trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n';
    push(t);

    return new Blob(partes, { type: 'application/pdf' });
  }

  /* ---------- interfaz pública ---------- */
  function limpio(s) {
    return String(s || 'figura').toLowerCase()
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'figura';
  }

  window.EXPORTAR = {
    png: function (svg, nombre, escala) {
      if (!svg) { T.toast('No hay figura que exportar'); return; }
      aLienzo(svg, escala || 2, '#ffffff').then(function (cv) {
        cv.toBlob(function (b) {
          if (b && descargar(b, limpio(nombre) + '.png')) T.toast('PNG descargado');
          else T.toast('El navegador bloqueó la descarga');
        }, 'image/png');
      }).catch(function () { T.toast('No se pudo generar el PNG'); });
    },
    svg: function (svg, nombre) {
      if (!svg) { T.toast('No hay figura que exportar'); return; }
      var s = svgAutonomo(svg, '#ffffff');
      var b = new Blob([s.texto], { type: 'image/svg+xml;charset=utf-8' });
      if (descargar(b, limpio(nombre) + '.svg')) T.toast('SVG descargado');
      else T.toast('El navegador bloqueó la descarga');
    },
    pdf: function (svg, nombre, titulo) {
      if (!svg) { T.toast('No hay figura que exportar'); return; }
      aLienzo(svg, 2.6, '#ffffff').then(function (cv) {
        var b = pdfDeLienzo(cv, titulo || nombre);
        if (descargar(b, limpio(nombre) + '.pdf')) T.toast('PDF descargado');
        else T.toast('El navegador bloqueó la descarga');
      }).catch(function () { T.toast('No se pudo generar el PDF'); });
    }
  };
})();
