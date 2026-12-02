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

/* ============================================================
   EXPORTACIÓN DE TABLAS A WORD Y EXCEL
   Un .docx y un .xlsx son archivos ZIP con XML dentro. Aquí se
   escriben a mano, sin bibliotecas: el entorno del artefacto no
   permite cargar ninguna desde fuera.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- CRC32 y escritor de ZIP (método almacenado) ---------- */
  var TABLA_CRC = (function () {
    var t = new Uint32Array(256);
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      t[n] = c >>> 0;
    }
    return t;
  })();
  function crc32(u8) {
    var c = 0xFFFFFFFF;
    for (var i = 0; i < u8.length; i++) c = TABLA_CRC[(c ^ u8[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }
  function u8de(txt) { return new TextEncoder().encode(txt); }

  function zip(archivos) {
    var d = new Date();
    var hora = ((d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() / 2)) & 0xFFFF;
    var fecha = (((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate()) & 0xFFFF;

    var locales = [], central = [], off = 0;
    archivos.forEach(function (a) {
      var nombre = u8de(a.name), datos = a.data, c = crc32(datos);
      var lh = new Uint8Array(30 + nombre.length);
      var v = new DataView(lh.buffer);
      v.setUint32(0, 0x04034b50, true);
      v.setUint16(4, 20, true); v.setUint16(6, 0, true); v.setUint16(8, 0, true);
      v.setUint16(10, hora, true); v.setUint16(12, fecha, true);
      v.setUint32(14, c, true);
      v.setUint32(18, datos.length, true); v.setUint32(22, datos.length, true);
      v.setUint16(26, nombre.length, true); v.setUint16(28, 0, true);
      lh.set(nombre, 30);
      locales.push(lh, datos);

      var cd = new Uint8Array(46 + nombre.length);
      var w = new DataView(cd.buffer);
      w.setUint32(0, 0x02014b50, true);
      w.setUint16(4, 20, true); w.setUint16(6, 20, true);
      w.setUint16(8, 0, true); w.setUint16(10, 0, true);
      w.setUint16(12, hora, true); w.setUint16(14, fecha, true);
      w.setUint32(16, c, true);
      w.setUint32(20, datos.length, true); w.setUint32(24, datos.length, true);
      w.setUint16(28, nombre.length, true);
      w.setUint32(42, off, true);
      cd.set(nombre, 46);
      central.push(cd);
      off += lh.length + datos.length;
    });

    var tamCentral = central.reduce(function (s, x) { return s + x.length; }, 0);
    var fin = new Uint8Array(22);
    var f = new DataView(fin.buffer);
    f.setUint32(0, 0x06054b50, true);
    f.setUint16(8, archivos.length, true); f.setUint16(10, archivos.length, true);
    f.setUint32(12, tamCentral, true); f.setUint32(16, off, true);

    return new Blob(locales.concat(central, [fin]), { type: 'application/octet-stream' });
  }

  function X(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/\u0000-\u0008|\u000B|\u000C|\u000E-\u001F/g, '');
  }
  var DECL = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';

  /* ---------- XLSX ---------- */
  function col(n) {  /* 0 -> A, 26 -> AA */
    var s = '';
    n++;
    while (n > 0) { var r = (n - 1) % 26; s = String.fromCharCode(65 + r) + s; n = (n - r - 1) / 26; }
    return s;
  }
  function xlsx(t) {
    var cab = t.headers || [], fil = t.rows || [];
    var anchos = cab.map(function (h, i) {
      var max = String(h).length;
      fil.forEach(function (r) { max = Math.max(max, String(r[i] == null ? '' : r[i]).length); });
      return Math.min(46, Math.max(12, Math.round(max * 0.85) + 2));
    });

    var filas = [];
    filas.push('<row r="1" ht="30" customHeight="1">' + cab.map(function (h, i) {
      return '<c r="' + col(i) + '1" s="1" t="inlineStr"><is><t xml:space="preserve">' + X(h) + '</t></is></c>';
    }).join('') + '</row>');
    fil.forEach(function (r, j) {
      var n = j + 2;
      filas.push('<row r="' + n + '">' + cab.map(function (_, i) {
        var v = r[i] == null ? '' : String(r[i]);
        return '<c r="' + col(i) + n + '" s="0" t="inlineStr"><is><t xml:space="preserve">' + X(v) + '</t></is></c>';
      }).join('') + '</row>');
    });

    var hoja = DECL +
      '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      '<sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>' +
      '<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>' +
      '<cols>' + anchos.map(function (a, i) {
        return '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + a + '" customWidth="1"/>';
      }).join('') + '</cols>' +
      '<sheetData>' + filas.join('') + '</sheetData>' +
      '<autoFilter ref="A1:' + col(cab.length - 1) + (fil.length + 1) + '"/>' +
      '</worksheet>';

    var estilos = DECL +
      '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      '<fonts count="2">' +
      '<font><sz val="10"/><color rgb="FF1A1A1A"/><name val="Calibri"/></font>' +
      '<font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>' +
      '</fonts>' +
      '<fills count="3"><fill><patternFill patternType="none"/></fill>' +
      '<fill><patternFill patternType="gray125"/></fill>' +
      '<fill><patternFill patternType="solid"><fgColor rgb="FF123A5E"/><bgColor indexed="64"/></patternFill></fill></fills>' +
      '<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border>' +
      '<border><left style="thin"><color rgb="FFD9D9D9"/></left><right style="thin"><color rgb="FFD9D9D9"/></right>' +
      '<top style="thin"><color rgb="FFD9D9D9"/></top><bottom style="thin"><color rgb="FFD9D9D9"/></bottom><diagonal/></border></borders>' +
      '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
      '<cellXfs count="2">' +
      '<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1">' +
      '<alignment vertical="top" wrapText="1"/></xf>' +
      '<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1">' +
      '<alignment vertical="center" wrapText="1"/></xf>' +
      '</cellXfs>' +
      '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>' +
      '</styleSheet>';

    var nombreHoja = X(String(t.hoja || 'Tabla').replace(/[\\\/\?\*\[\]:]/g, ' ').slice(0, 31));

    return zip([
      { name: '[Content_Types].xml', data: u8de(DECL +
        '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
        '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
        '<Default Extension="xml" ContentType="application/xml"/>' +
        '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
        '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' +
        '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' +
        '</Types>') },
      { name: '_rels/.rels', data: u8de(DECL +
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
        '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
        '</Relationships>') },
      { name: 'xl/workbook.xml', data: u8de(DECL +
        '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" ' +
        'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
        '<sheets><sheet name="' + nombreHoja + '" sheetId="1" r:id="rId1"/></sheets></workbook>') },
      { name: 'xl/_rels/workbook.xml.rels', data: u8de(DECL +
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
        '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>' +
        '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' +
        '</Relationships>') },
      { name: 'xl/styles.xml', data: u8de(estilos) },
      { name: 'xl/worksheets/sheet1.xml', data: u8de(hoja) }
    ]);
  }

  /* ---------- DOCX ---------- */
  function docx(t) {
    var cab = t.headers || [], fil = t.rows || [];
    var nc = Math.max(1, cab.length);
    var anchoUtil = 14400;                 /* A4 apaisado menos márgenes, en twips */
    var w = Math.floor(anchoUtil / nc);

    function run(txt, neg, blanco) {
      return String(txt == null ? '' : txt).split('\n').map(function (linea, i) {
        return '<w:r><w:rPr>' +
          (neg ? '<w:b/>' : '') +
          '<w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:sz w:val="18"/>' +
          (blanco ? '<w:color w:val="FFFFFF"/>' : '') +
          '</w:rPr>' + (i ? '<w:br/>' : '') +
          '<w:t xml:space="preserve">' + X(linea) + '</w:t></w:r>';
      }).join('');
    }
    function celda(txt, encab) {
      return '<w:tc><w:tcPr><w:tcW w:w="' + w + '" w:type="dxa"/>' +
        (encab ? '<w:shd w:val="clear" w:color="auto" w:fill="123A5E"/>' : '') +
        '<w:vAlign w:val="' + (encab ? 'center' : 'top') + '"/></w:tcPr>' +
        '<w:p><w:pPr><w:spacing w:before="40" w:after="40" w:line="240" w:lineRule="auto"/></w:pPr>' +
        run(txt, encab, encab) + '</w:p></w:tc>';
    }

    var tabla = '<w:tbl><w:tblPr><w:tblW w:w="' + anchoUtil + '" w:type="dxa"/>' +
      '<w:tblBorders>' + ['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(function (b) {
        return '<w:' + b + ' w:val="single" w:sz="4" w:space="0" w:color="BFBFBF"/>';
      }).join('') + '</w:tblBorders>' +
      '<w:tblLayout w:type="fixed"/><w:tblCellMar>' +
      '<w:top w:w="60" w:type="dxa"/><w:left w:w="90" w:type="dxa"/>' +
      '<w:bottom w:w="60" w:type="dxa"/><w:right w:w="90" w:type="dxa"/></w:tblCellMar></w:tblPr>' +
      '<w:tr><w:trPr><w:tblHeader/></w:trPr>' + cab.map(function (h) { return celda(h, true); }).join('') + '</w:tr>' +
      fil.map(function (r) {
        return '<w:tr>' + cab.map(function (_, i) { return celda(r[i], false); }).join('') + '</w:tr>';
      }).join('') +
      '</w:tbl>';

    var titulo = t.titulo ? '<w:p><w:pPr><w:spacing w:after="160"/></w:pPr>' +
      '<w:r><w:rPr><w:b/><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:sz w:val="26"/></w:rPr>' +
      '<w:t xml:space="preserve">' + X(t.titulo) + '</w:t></w:r></w:p>' : '';
    var nota = t.nota ? '<w:p><w:pPr><w:spacing w:before="160"/></w:pPr>' +
      '<w:r><w:rPr><w:i/><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:sz w:val="16"/>' +
      '<w:color w:val="595959"/></w:rPr><w:t xml:space="preserve">' + X(t.nota) + '</w:t></w:r></w:p>' : '';

    var doc = DECL +
      '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' +
      titulo + tabla + nota +
      '<w:sectPr><w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/>' +
      '<w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="709" w:footer="709" w:gutter="0"/>' +
      '</w:sectPr></w:body></w:document>';

    return zip([
      { name: '[Content_Types].xml', data: u8de(DECL +
        '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
        '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
        '<Default Extension="xml" ContentType="application/xml"/>' +
        '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>' +
        '</Types>') },
      { name: '_rels/.rels', data: u8de(DECL +
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
        '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>' +
        '</Relationships>') },
      { name: 'word/document.xml', data: u8de(doc) }
    ]);
  }

  /* ---------- interfaz pública ---------- */
  function baja(blob, nombre, tipo) {
    var b = new Blob([blob], { type: tipo });
    try {
      var u = URL.createObjectURL(b), a = document.createElement('a');
      a.href = u; a.download = nombre;
      document.body.appendChild(a); a.click();
      setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(u); }, 2000);
      return true;
    } catch (e) { return false; }
  }
  function limpio(s) {
    return String(s || 'tabla').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'tabla';
  }

  window.EXPORTAR.xlsx = function (t, nombre) {
    try {
      var b = xlsx(t);
      if (baja(b, limpio(nombre) + '.xlsx',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')) T.toast('Excel descargado');
      else T.toast('El navegador bloqueó la descarga');
    } catch (e) { T.toast('No se pudo generar el Excel'); }
  };
  window.EXPORTAR.docx = function (t, nombre) {
    try {
      var b = docx(t);
      if (baja(b, limpio(nombre) + '.docx',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document')) T.toast('Word descargado');
      else T.toast('El navegador bloqueó la descarga');
    } catch (e) { T.toast('No se pudo generar el Word'); }
  };
})();
