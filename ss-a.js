/* ============================================================
   CALCULADORAS SS-1 a SS-5 · Estimación con precisión y ajustes
   ============================================================ */
(function () {
  'use strict';
  var fr = SSFX.fr, sq = SSFX.sq, z = SSFX.z;
  var P_ALFA = SSP.P_ALFA;

  /* ---------------- SS-1 ---------------- */
  addSS({
    id: 'prop1', cod: 'SS-1', familia: 'Estimación de un parámetro (precisión)',
    nombre: 'Estimación de una proporción o prevalencia',
    disenos: 'Transversal descriptivo · Serie de casos · Encuesta',
    fundamento: [
      'Cuando el objetivo es estimar cuántos tienen una condición, no hay dos grupos que comparar y por lo tanto ' +
      'no hay potencia que calcular. Lo que se dimensiona es la <b>precisión</b>: qué tan estrecho se quiere el ' +
      'intervalo de confianza alrededor de la proporción estimada.',
      'La lógica es la siguiente. El error estándar de una proporción es √(P(1−P)/n). Si se quiere que el intervalo ' +
      'de confianza del 95 % no se extienda más de <i>d</i> a cada lado de la estimación, se exige que ' +
      'Z·√(P(1−P)/n) ≤ d, y al despejar <i>n</i> aparece la fórmula. El valor de <i>d</i> es una decisión del ' +
      'investigador, no un dato de la literatura: expresa cuánta imprecisión está dispuesto a tolerar.'
    ],
    hipotesis: 'Ninguna. Este escenario no contrasta hipótesis: estima un parámetro con una precisión prefijada. ' +
      'Escribir una hipótesis en un estudio de prevalencia es un error conceptual frecuente.',
    formula: '<i>n</i> = ' + fr(z('1−α/2') + '<sup>2</sup> · <i>P</i>(1 − <i>P</i>)', '<i>d</i><sup>2</sup>'),
    terminos: [
      ['<i>n</i>', 'Tamaño de muestra requerido.'],
      [z('1−α/2'), 'Valor de la distribución normal estándar para el nivel de confianza elegido: 1,96 para 95 %, 2,576 para 99 %.'],
      ['<i>P</i>', 'Proporción esperada de la condición. Se obtiene de un estudio previo en población similar, de un informe oficial o de un piloto. Si no hay información, se usa 0,50, que maximiza el producto P(1−P) y por lo tanto el tamaño: es la opción conservadora.'],
      ['<i>d</i>', 'Precisión absoluta o margen de error aceptado, en la misma escala de la proporción. Si se acepta que la prevalencia estimada se desvíe hasta 5 puntos porcentuales, d = 0,05. Cuanto menor sea d, mayor será n, y la relación es cuadrática: reducir d a la mitad multiplica n por cuatro.']
    ],
    params: [
      P_ALFA,
      { id: 'p', lb: 'Proporción esperada P', def: 0.5, step: 0.01, min: 0.001,
        hint: 'de literatura o piloto; 0,50 si no hay información' },
      { id: 'd', lb: 'Precisión absoluta d', def: 0.05, step: 0.01, min: 0.001,
        hint: 'margen de error aceptado, p. ej. 0,05 = ±5 puntos' },
      { id: 'N', lb: 'Tamaño de la población N', def: 0, step: 1, min: 0,
        hint: 'deje 0 si la población es muy grande o desconocida' },
      { id: 'nr', lb: 'No respuesta esperada', def: 0.10, step: 0.05, min: 0,
        hint: 'proporción de rechazos o cuestionarios inválidos' }
    ],
    calc: function (v) {
      if (v.p <= 0 || v.p >= 1) return { error: 'La proporción esperada debe estar entre 0 y 1.' };
      if (v.d <= 0) return { error: 'La precisión d debe ser mayor que 0.' };
      var za = T.qnorm(1 - v.alfa / 2);
      var n0 = za * za * v.p * (1 - v.p) / (v.d * v.d);
      var nf = n0;
      if (v.N > 0) nf = n0 / (1 + (n0 - 1) / v.N);
      var nr = Math.min(Math.max(v.nr, 0), 0.9);
      var nfin = nf / (1 - nr);
      var sens = [0.03, 0.05, 0.07, 0.10].map(function (d) {
        var nn = za * za * v.p * (1 - v.p) / (d * d);
        if (v.N > 0) nn = nn / (1 + (nn - 1) / v.N);
        return [(d * 100).toFixed(0) + ' %', T.num(T.up(nn)), T.num(T.up(nn / (1 - nr)))];
      });
      return {
        n: T.up(nfin), lbl: 'Participantes a reclutar',
        extra: [['Sin ajustes', T.num(T.up(n0))], ['Con población finita', T.num(T.up(nf))]],
        sub: 'Intervalo de confianza del ' + ((1 - v.alfa) * 100).toFixed(0) + ' % con una amplitud de ±' +
          (v.d * 100).toFixed(1) + ' puntos porcentuales alrededor de una prevalencia esperada de ' +
          (v.p * 100).toFixed(1) + ' %.',
        tabla: { head: ['Precisión d', 'n antes de no respuesta', 'n a reclutar'], rows: sens },
        interp: 'El número obtenido garantiza la <b>precisión</b> del estimado, no la capacidad de detectar ' +
          'diferencias. Si más adelante usted compara subgrupos dentro de esta muestra, ese análisis secundario ' +
          'puede quedar sin potencia suficiente y debe declararse como exploratorio.'
      };
    },
    texto: function (v, r) {
      var za = T.qnorm(1 - v.alfa / 2);
      var t = 'Tamaño de muestra. El tamaño de muestra se calculó para estimar una proporción en una población, ' +
        'conforme a la fórmula para la estimación de una proporción propuesta por Lwanga y Lemeshow para estudios ' +
        'de salud. Se consideró un nivel de confianza del ' + ((1 - v.alfa) * 100).toFixed(0) + ' % (Z = ' +
        za.toFixed(2) + '), una proporción esperada de ' + (v.p * 100).toFixed(1) +
        ' % y una precisión absoluta de ' + (v.d * 100).toFixed(1) + ' puntos porcentuales.';
      if (v.N > 0) t += ' Dado que la población de referencia fue finita y conocida (N = ' + T.num(v.N) +
        '), se aplicó la corrección por población finita.';
      if (v.nr > 0) t += ' El resultado se incrementó para prever una no respuesta del ' + (v.nr * 100).toFixed(0) + ' %.';
      t += ' El tamaño de muestra final fue de ' + T.num(r.n) + ' participantes.';
      t += '\n\nLa proporción esperada se tomó de [referencia del estudio previo o informe oficial del que se obtuvo ese valor], ' +
        'y la precisión se fijó en ' + (v.d * 100).toFixed(1) + ' puntos porcentuales por considerarse el margen ' +
        'de error máximo admisible para que el estimado resulte útil en [justificación: decisión clínica, ' +
        'planificación de servicios, comparación con cifras nacionales].';
      return t;
    },
    notas: [
      'Esta fórmula no sirve para comparar dos grupos. Si su objetivo incluye comparar prevalencias entre hombres y mujeres, por ejemplo, necesita la calculadora SS-4.',
      'Si el muestreo es por conglomerados (aulas, manzanas, establecimientos), el resultado debe multiplicarse además por el efecto de diseño: véase SS-13.',
      'Con prevalencias muy bajas (menores de 0,05) la aproximación normal se deteriora; corresponde usar métodos exactos o la precisión relativa en lugar de la absoluta.'
    ],
    cita: ['lwanga', 'cochranSamp'],
    citaNota: 'Lwanga y Lemeshow, sección 1, tabla 1; Cochran, capítulo 4, para la corrección por población finita.'
  });

  /* ---------------- SS-2 ---------------- */
  addSS({
    id: 'media1', cod: 'SS-2', familia: 'Estimación de un parámetro (precisión)',
    nombre: 'Estimación de una media',
    disenos: 'Transversal descriptivo con desenlace numérico',
    fundamento: [
      'Se aplica cuando el desenlace es una variable numérica y el objetivo es estimar su promedio con una ' +
      'precisión determinada: nivel medio de hemoglobina glicosilada, puntaje medio en una escala, tiempo medio ' +
      'de espera.',
      'El razonamiento es idéntico al de la proporción, con una diferencia: la variabilidad no se deduce de la ' +
      'propia media, sino que debe aportarse como un dato externo. La desviación estándar es el parámetro que ' +
      'más suele faltar y el que más condiciona el resultado.'
    ],
    hipotesis: 'Ninguna. Se dimensiona la amplitud del intervalo de confianza de la media.',
    formula: '<i>n</i> = ' + fr(z('1−α/2') + '<sup>2</sup> · <i>σ</i><sup>2</sup>', '<i>d</i><sup>2</sup>'),
    terminos: [
      ['<i>σ</i>', 'Desviación estándar de la variable en la población. Se obtiene de un estudio previo en población comparable, de un piloto de 20 a 30 participantes, o del rango dividido entre 4 como aproximación gruesa si el único dato disponible es el rango.'],
      ['<i>d</i>', 'Semiamplitud del intervalo de confianza deseado, en las unidades de la variable. Si se quiere estimar la hemoglobina glicosilada media con una precisión de ±0,3 %, entonces d = 0,3.'],
      ['Relación entre ambos', 'Lo que gobierna el tamaño es el cociente σ/d. Si la desviación estándar duplica a la precisión deseada, n ronda los 62 participantes; si la triplica, pasa de 138.']
    ],
    params: [
      P_ALFA,
      { id: 'sd', lb: 'Desviación estándar σ', def: 1.5, step: 0.1, min: 0.0001, hint: 'en las unidades de la variable' },
      { id: 'd', lb: 'Precisión d', def: 0.3, step: 0.05, min: 0.0001, hint: 'semiamplitud del intervalo deseado' },
      { id: 'N', lb: 'Tamaño de la población N', def: 0, step: 1, min: 0, hint: '0 si es grande o desconocida' },
      { id: 'nr', lb: 'No respuesta esperada', def: 0.10, step: 0.05, min: 0 }
    ],
    calc: function (v) {
      if (v.sd <= 0 || v.d <= 0) return { error: 'La desviación estándar y la precisión deben ser mayores que 0.' };
      var za = T.qnorm(1 - v.alfa / 2);
      var n0 = za * za * v.sd * v.sd / (v.d * v.d);
      var nf = v.N > 0 ? n0 / (1 + (n0 - 1) / v.N) : n0;
      var nfin = nf / (1 - Math.min(Math.max(v.nr, 0), 0.9));
      return {
        n: T.up(nfin), lbl: 'Participantes a reclutar',
        extra: [['Sin ajustes', T.num(T.up(n0))], ['σ / d', (v.sd / v.d).toFixed(2)]],
        sub: 'Precisión de ±' + v.d + ' unidades con confianza del ' + ((1 - v.alfa) * 100).toFixed(0) + ' %.',
        interp: 'Verifique que la desviación estándar que usó proviene de una población comparable a la suya. ' +
          'Una desviación estándar tomada de un estudio en otra población, con otro instrumento o con otro rango ' +
          'de edad, produce un tamaño de muestra que no corresponde a su estudio.'
      };
    },
    texto: function (v, r) {
      return 'Tamaño de muestra. Se calculó el tamaño de muestra necesario para estimar la media de [variable] ' +
        'con una precisión determinada, según la fórmula de estimación de una media de Lwanga y Lemeshow. Se ' +
        'asumió una desviación estándar de ' + v.sd + ' [unidades], obtenida de [referencia], un nivel de ' +
        'confianza del ' + ((1 - v.alfa) * 100).toFixed(0) + ' % y una precisión absoluta de ±' + v.d +
        ' [unidades]' + (v.N > 0 ? ', con corrección por población finita para N = ' + T.num(v.N) : '') +
        (v.nr > 0 ? ', y se previó una no respuesta del ' + (v.nr * 100).toFixed(0) + ' %' : '') +
        '. El tamaño de muestra resultante fue de ' + T.num(r.n) + ' participantes.';
    },
    notas: [
      'Si la variable tiene distribución muy asimétrica, la media deja de ser un buen resumen y conviene dimensionar para la mediana o transformar la variable antes de fijar σ.',
      'Cuando la desviación estándar se estima a partir de un piloto pequeño, el tamaño calculado es inestable: conviene añadir un margen del 10 al 15 %.'
    ],
    cita: ['lwanga', 'hulley'],
    citaNota: 'Lwanga y Lemeshow, sección 2; Hulley y colaboradores, capítulo 6.'
  });

  /* ---------------- SS-3 ---------------- */
  addSS({
    id: 'ajustes', cod: 'SS-3', familia: 'Estimación de un parámetro (precisión)',
    nombre: 'Ajustes al tamaño calculado: población finita, no respuesta y pérdidas',
    disenos: 'Aplicable a cualquier diseño',
    fundamento: [
      'El número que sale de una fórmula es el número de observaciones <b>analizables</b> que se necesitan. Entre ' +
      'ese número y el número de personas a las que hay que invitar median tres correcciones, y omitirlas es la ' +
      'causa más común de estudios que terminan por debajo de su tamaño previsto.',
      'La corrección por población finita opera en sentido contrario a las otras dos: reduce el tamaño cuando la ' +
      'población es pequeña, porque al muestrear una fracción grande de ella se gana información. Las ' +
      'correcciones por no respuesta y por pérdidas de seguimiento siempre aumentan el número a reclutar.'
    ],
    formula: '<i>n</i><sub>f</sub> = ' + fr('<i>n</i>', '1 + (<i>n</i> − 1) / <i>N</i>') +
      '&nbsp;&nbsp;&nbsp;&nbsp;<i>n</i><sub>reclutar</sub> = ' +
      fr('<i>n</i><sub>f</sub>', '(1 − <i>r</i>)(1 − <i>L</i>)'),
    terminos: [
      ['<i>n</i>', 'Tamaño calculado por la fórmula correspondiente al diseño.'],
      ['<i>N</i>', 'Tamaño de la población de referencia. La corrección solo tiene efecto apreciable cuando n representa más del 5 % de N.'],
      ['<i>r</i>', 'Proporción esperada de no respuesta: rechazos, cuestionarios incompletos, historias clínicas no localizadas.'],
      ['<i>L</i>', 'Proporción esperada de pérdidas durante el seguimiento. Solo aplica a diseños longitudinales.'],
      ['Fuente de r y L', 'No se inventan. Se obtienen del propio escenario: tasa de no respuesta de estudios previos en esa institución, tasa de abandono reportada en ensayos similares, o de un piloto.']
    ],
    params: [
      { id: 'n', lb: 'Tamaño calculado n', def: 384, step: 1, min: 1 },
      { id: 'N', lb: 'Población N', def: 0, step: 1, min: 0, hint: '0 si es grande o desconocida' },
      { id: 'r', lb: 'No respuesta r', def: 0.10, step: 0.05, min: 0 },
      { id: 'L', lb: 'Pérdidas de seguimiento L', def: 0.15, step: 0.05, min: 0 }
    ],
    calc: function (v) {
      if (v.n < 1) return { error: 'Ingrese el tamaño calculado.' };
      var nf = v.N > 0 ? v.n / (1 + (v.n - 1) / v.N) : v.n;
      var den = (1 - Math.min(v.r, 0.9)) * (1 - Math.min(v.L, 0.9));
      if (den <= 0) return { error: 'La suma de no respuesta y pérdidas no puede dejar el denominador en cero.' };
      var nrec = nf / den;
      return {
        n: T.up(nrec), lbl: 'A invitar o reclutar',
        extra: [['Analizables requeridos', T.num(T.up(nf))],
                ['Incremento', ((nrec / nf - 1) * 100).toFixed(0) + ' %']],
        sub: v.N > 0 ? 'La corrección por población finita redujo el requerimiento de ' + T.num(v.n) + ' a ' +
          T.num(T.up(nf)) + ' observaciones analizables.' :
          'Sin corrección por población finita: se asumió población grande o desconocida.',
        interp: 'Reclute <b>' + T.num(T.up(nrec)) + '</b> y preséntelos así en el diagrama de flujo: invitados, ' +
          'incluidos, seguidos y analizados. El revisor compara ese diagrama con el tamaño calculado, y las ' +
          'diferencias sin explicación son uno de los hallazgos más frecuentes en revisión por pares.'
      };
    },
    texto: function (v, r) {
      var t = 'Al tamaño calculado de ' + T.num(v.n) + ' observaciones se le aplicaron los siguientes ajustes. ';
      if (v.N > 0) t += 'Dado que la población de referencia fue finita y conocida (N = ' + T.num(v.N) +
        '), se aplicó la corrección por población finita propuesta por Cochran, con lo que el requerimiento se ' +
        'redujo a ' + T.num(T.up(v.N > 0 ? v.n / (1 + (v.n - 1) / v.N) : v.n)) + ' observaciones. ';
      if (v.r > 0) t += 'Se previó una no respuesta del ' + (v.r * 100).toFixed(0) +
        ' %, estimada a partir de [fuente: estudios previos en la institución, piloto]. ';
      if (v.L > 0) t += 'Se previó una pérdida de seguimiento del ' + (v.L * 100).toFixed(0) +
        ' %, estimada a partir de [fuente]. ';
      t += 'En consecuencia, el número de participantes a reclutar fue de ' + T.num(r.n) + '.';
      return t;
    },
    notas: [
      'Inflar por pérdidas no sustituye la prevención de las pérdidas: un estudio con 30 % de abandono tiene un problema de validez que ningún incremento del tamaño resuelve.',
      'La corrección por población finita no se aplica a ensayos clínicos: en ellos la población de referencia es conceptualmente infinita.',
      'No aplique la corrección por población finita cuando la muestra no es probabilística: si eligió por conveniencia, no hay un N del que se esté muestreando al azar.'
    ],
    cita: ['cochranSamp', 'lwanga'],
    citaNota: 'Cochran, capítulo 4, páginas 72 a 78.'
  });

  /* ---------------- SS-4 ---------------- */
  addSS({
    id: 'prop2', cod: 'SS-4', familia: 'Comparación de dos grupos (superioridad)',
    nombre: 'Comparación de dos proporciones independientes',
    disenos: 'Ensayo paralelo · Cohorte · Transversal analítico · Cuasi-experimental con dos grupos',
    fundamento: [
      'Esta es la fórmula más usada en investigación clínica y la que más errores concentra. Dimensiona la ' +
      'capacidad de detectar una diferencia entre la proporción del desenlace en dos grupos independientes.',
      'La construcción de la fórmula tiene una lógica que conviene entender porque explica por qué hay dos ' +
      'términos bajo las raíces. El primer término, con ' + z('1−α/2') + ', corresponde a la variabilidad bajo la ' +
      'hipótesis nula, en la que ambos grupos comparten la proporción promedio; el segundo, con ' + z('1−β') + ', ' +
      'corresponde a la variabilidad bajo la hipótesis alterna, en la que cada grupo tiene su propia proporción. ' +
      'La fórmula exige que las dos distribuciones queden lo bastante separadas como para que el contraste las distinga.',
      'El denominador es la diferencia de proporciones elevada al cuadrado. De ahí la consecuencia práctica más ' +
      'importante: detectar una diferencia la mitad de grande requiere cuatro veces más participantes.'
    ],
    hipotesis: 'H<sub>0</sub>: p<sub>1</sub> = p<sub>2</sub> frente a H<sub>1</sub>: p<sub>1</sub> ≠ p<sub>2</sub>. ' +
      'Se dimensiona para detectar la diferencia |p<sub>1</sub> − p<sub>2</sub>| declarada como magnitud mínima de interés.',
    formula: '<i>n</i><sub>1</sub> = ' + fr(
      '[ ' + z('1−α/2') + ' ' + sq('<i>p̄q̄</i>(1 + 1/<i>k</i>)') + ' + ' + z('1−β') + ' ' +
      sq('<i>p</i><sub>1</sub><i>q</i><sub>1</sub> + <i>p</i><sub>2</sub><i>q</i><sub>2</sub>/<i>k</i>') + ' ]<sup>2</sup>',
      '(<i>p</i><sub>1</sub> − <i>p</i><sub>2</sub>)<sup>2</sup>'),
    formulaNota: 'donde <i>q</i> = 1 − <i>p</i>, <i>k</i> es el número de participantes del grupo 2 por cada uno del grupo 1, ' +
      '<i>p̄</i> = (<i>p</i><sub>1</sub> + <i>k p</i><sub>2</sub>)/(1 + <i>k</i>) y <i>n</i><sub>2</sub> = <i>k</i> · <i>n</i><sub>1</sub>. ' +
      'Con asignación equilibrada (<i>k</i> = 1) la expresión se reduce a la forma clásica con 2<i>p̄q̄</i>.',
    terminos: [
      ['<i>p</i><sub>1</sub>', 'Proporción del desenlace en el grupo de referencia: control, no expuestos, atención habitual. Se obtiene de la literatura o de los registros de la propia institución.'],
      ['<i>p</i><sub>2</sub>', 'Proporción del desenlace que se espera en el grupo de intervención o expuestos. Es la que incorpora la magnitud mínima de interés clínico.'],
      ['<i>k</i>', 'Razón de asignación. Un valor de 1 es lo más eficiente estadísticamente. Valores mayores se justifican cuando los controles son abundantes y los casos escasos, o cuando se quiere más información de seguridad en el brazo experimental. El rendimiento marginal cae rápido: pasar de k = 1 a k = 2 recorta mucho menos de lo que se gana de k = 4 a k = 5.'],
      ['Corrección por continuidad', 'La prueba de chi cuadrado es discreta y la fórmula usa una aproximación continua. La corrección de Fleiss, Tytun y Ury añade participantes para compensarlo. Es la versión conservadora y la que debe reportarse cuando el análisis previsto es chi cuadrado con corrección o la prueba exacta de Fisher.']
    ],
    params: [
      P_ALFA, SSP.P_POT,
      { id: 'p1', lb: 'Proporción en el grupo de referencia p₁', def: 0.30, step: 0.01, min: 0.001 },
      { id: 'p2', lb: 'Proporción esperada en el otro grupo p₂', def: 0.15, step: 0.01, min: 0.001 },
      { id: 'k', lb: 'Razón de asignación k', def: 1, step: 0.5, min: 0.1, hint: 'n₂ por cada n₁' },
      { id: 'cc', lb: 'Corrección por continuidad', def: 1, t: 'select',
        ops: [[1, 'Sí, aplicar (recomendado)'], [0, 'No aplicar']] },
      { id: 'L', lb: 'Pérdidas previstas', def: 0.10, step: 0.05, min: 0 }
    ],
    calc: function (v) {
      if (v.p1 <= 0 || v.p1 >= 1 || v.p2 <= 0 || v.p2 >= 1) return { error: 'Las proporciones deben estar entre 0 y 1.' };
      if (Math.abs(v.p1 - v.p2) < 1e-6) return { error: 'Las dos proporciones no pueden ser iguales: no habría diferencia que detectar.' };
      var za = T.qnorm(1 - v.alfa / 2), zb = T.qnorm(v.pot), k = v.k;
      var pb = (v.p1 + k * v.p2) / (1 + k), qb = 1 - pb;
      var dif = Math.abs(v.p1 - v.p2);
      var A = za * Math.sqrt(pb * qb * (1 + 1 / k));
      var B = zb * Math.sqrt(v.p1 * (1 - v.p1) + v.p2 * (1 - v.p2) / k);
      var n1 = Math.pow(A + B, 2) / (dif * dif);
      var n1cc = n1;
      if (v.cc === 1) {
        n1cc = (n1 / 4) * Math.pow(1 + Math.sqrt(1 + 2 * (k + 1) / (n1 * k * dif)), 2);
      }
      var n2 = k * n1cc;
      var L = Math.min(Math.max(v.L, 0), 0.9);
      var r1 = T.up(n1cc / (1 - L)), r2 = T.up(n2 / (1 - L));
      var rr = v.p2 / v.p1, or_ = (v.p2 / (1 - v.p2)) / (v.p1 / (1 - v.p1));
      var sens = [0.70, 0.80, 0.90, 0.95].map(function (po) {
        var zbb = T.qnorm(po);
        var nn = Math.pow(A + zbb * Math.sqrt(v.p1 * (1 - v.p1) + v.p2 * (1 - v.p2) / k), 2) / (dif * dif);
        if (v.cc === 1) nn = (nn / 4) * Math.pow(1 + Math.sqrt(1 + 2 * (k + 1) / (nn * k * dif)), 2);
        return [(po * 100).toFixed(0) + ' %', T.num(T.up(nn)), T.num(T.up(k * nn)), T.num(T.up(nn + k * nn))];
      });
      return {
        n: r1 + r2, lbl: 'Total a reclutar',
        extra: [['Grupo 1', T.num(r1)], ['Grupo 2', T.num(r2)],
                ['Analizables por grupo', T.num(T.up(n1cc)) + ' / ' + T.num(T.up(n2))]],
        sub: 'Diferencia absoluta a detectar: ' + (dif * 100).toFixed(1) + ' puntos porcentuales. ' +
          'Riesgo relativo implícito: ' + rr.toFixed(2) + '. Razón de momios implícita: ' + or_.toFixed(2) + '. ' +
          'Reducción relativa: ' + (Math.abs(1 - rr) * 100).toFixed(1) + ' %.',
        tabla: { head: ['Potencia', 'Grupo 1', 'Grupo 2', 'Total analizable'], rows: sens },
        interp: 'La tabla de sensibilidad muestra el precio de cada incremento de potencia. Si el total requerido ' +
          'excede lo que su escenario puede aportar en el periodo disponible, las salidas honestas son tres: ampliar ' +
          'el periodo o los centros, elegir un desenlace más frecuente, o declarar el estudio como exploratorio y ' +
          'reportar la magnitud detectable con el tamaño disponible.'
      };
    },
    texto: function (v, r) {
      var za = T.qnorm(1 - v.alfa / 2), zb = T.qnorm(v.pot);
      var g1 = Math.round(r.extra[0][1].replace(/\s/g, '')), g2 = Math.round(r.extra[1][1].replace(/\s/g, ''));
      var t = 'Tamaño de muestra. El tamaño de muestra se calculó para contrastar la diferencia entre dos ' +
        'proporciones independientes, según la fórmula para la comparación de dos proporciones de Fleiss, Levin y Paik' +
        (v.cc === 1 ? ', con la corrección por continuidad de Fleiss, Tytun y Ury' : '') + '. Se asumió una ' +
        'proporción del desenlace de ' + (v.p1 * 100).toFixed(1) + ' % en el grupo de [referencia], tomada de ' +
        '[referencia bibliográfica o registro institucional], y de ' + (v.p2 * 100).toFixed(1) + ' % en el grupo de ' +
        '[comparación], lo que corresponde a una diferencia absoluta de ' +
        (Math.abs(v.p1 - v.p2) * 100).toFixed(1) + ' puntos porcentuales y a un riesgo relativo de ' +
        (v.p2 / v.p1).toFixed(2) + ', magnitud considerada el mínimo de interés clínico por [justificación]. Se ' +
        'fijaron un nivel de significación bilateral de ' + v.alfa + ' (Z = ' + za.toFixed(2) + ') y una potencia ' +
        'del ' + (v.pot * 100).toFixed(0) + ' % (Z = ' + zb.toFixed(2) + '), con una razón de asignación de 1:' +
        v.k + '.';
      t += ' El cálculo arrojó ' + T.num(g1) + ' participantes en el primer grupo y ' + T.num(g2) +
        ' en el segundo.' + (v.L > 0 ? ' Previendo pérdidas del ' + (v.L * 100).toFixed(0) +
        ' %, el total a reclutar fue de ' + T.num(r.n) + ' participantes.' :
        ' El total fue de ' + T.num(r.n) + ' participantes.');
      t += '\n\nLa magnitud mínima de interés clínico no se definió por conveniencia estadística, sino a partir de ' +
        '[criterio: diferencia considerada relevante por guías de práctica, umbral de decisión terapéutica, ' +
        'diferencia mínima clínicamente importante reportada para el instrumento].';
      return t;
    },
    notas: [
      'El error más frecuente consiste en elegir p₂ para que el tamaño resulte alcanzable. Eso invierte la lógica: la magnitud mínima de interés se define por criterio clínico y el tamaño es su consecuencia.',
      'Si el desenlace se va a analizar con un modelo multivariado, el tamaño calculado aquí es un piso: hay que verificar además el número de eventos por variable (SS-14).',
      'Si los grupos provienen de conglomerados (aulas, servicios, establecimientos), multiplique el resultado por el efecto de diseño de SS-13.',
      'No use esta fórmula para datos pareados o para el mismo grupo antes y después: en ese caso corresponde SS-6b o un cálculo de medidas repetidas.'
    ],
    cita: ['fleiss', 'woodward', 'lwanga'],
    citaNota: 'Fleiss, Levin y Paik, capítulo 4; Woodward, sección 8.5; Lwanga y Lemeshow, sección 5.'
  });

  /* ---------------- SS-5 ---------------- */
  addSS({
    id: 'media2', cod: 'SS-5', familia: 'Comparación de dos grupos (superioridad)',
    nombre: 'Comparación de dos medias independientes',
    disenos: 'Ensayo paralelo con desenlace numérico · Cohorte · Transversal analítico · Cuasi-experimental',
    fundamento: [
      'Se usa cuando el desenlace principal es numérico: un puntaje de escala, una presión arterial, un tiempo, ' +
      'un nivel sérico. Dimensiona la capacidad de detectar una diferencia de medias entre dos grupos.',
      'La diferencia con el escenario de proporciones es que aquí la variabilidad no se deduce del desenlace ' +
      'esperado: hay que aportarla. Por eso el resultado depende de dos cantidades que el investigador debe ' +
      'buscar en la literatura o estimar en un piloto: la diferencia de medias que importa y la desviación ' +
      'estándar del desenlace.',
      'El cociente entre ambas es el tamaño del efecto estandarizado <i>d</i> de Cohen. Toda la fórmula se puede ' +
      'leer en función de él: con potencia del 80 % y α de 0,05 bilateral, se requieren unos 64 participantes por ' +
      'grupo para un efecto de 0,5, unos 26 para un efecto de 0,8 y cerca de 394 para un efecto de 0,2.'
    ],
    hipotesis: 'H<sub>0</sub>: μ<sub>1</sub> = μ<sub>2</sub> frente a H<sub>1</sub>: μ<sub>1</sub> ≠ μ<sub>2</sub>.',
    formula: '<i>n</i><sub>1</sub> = ' + fr(
      '(1 + 1/<i>k</i>)(' + z('1−α/2') + ' + ' + z('1−β') + ')<sup>2</sup> <i>σ</i><sup>2</sup>',
      '<i>Δ</i><sup>2</sup>') + '&nbsp;&nbsp;&nbsp; con &nbsp; <i>d</i> = ' + fr('<i>Δ</i>', '<i>σ</i>'),
    terminos: [
      ['<i>Δ</i>', 'Diferencia de medias que se desea detectar, en las unidades del desenlace. Es la magnitud mínima de interés clínico y debe justificarse, idealmente con la diferencia mínima clínicamente importante publicada para ese instrumento.'],
      ['<i>σ</i>', 'Desviación estándar del desenlace, supuesta común a ambos grupos. Si las desviaciones difieren, use la combinada o la mayor de las dos, que es la opción conservadora.'],
      ['<i>d</i>', 'Tamaño del efecto estandarizado. Convenciones de Cohen: 0,2 pequeño, 0,5 mediano, 0,8 grande. Son referencias de último recurso: siempre es preferible una diferencia justificada en las unidades reales del desenlace.'],
      ['<i>k</i>', 'Razón de asignación n₂/n₁.']
    ],
    params: [
      P_ALFA, SSP.P_POT,
      { id: 'delta', lb: 'Diferencia de medias Δ', def: 5, step: 0.5, hint: 'en unidades del desenlace' },
      { id: 'sd', lb: 'Desviación estándar σ', def: 12, step: 0.5, min: 0.0001 },
      { id: 'k', lb: 'Razón de asignación k', def: 1, step: 0.5, min: 0.1 },
      { id: 'L', lb: 'Pérdidas previstas', def: 0.10, step: 0.05, min: 0 }
    ],
    calc: function (v) {
      if (v.sd <= 0) return { error: 'La desviación estándar debe ser mayor que 0.' };
      if (!v.delta) return { error: 'La diferencia de medias no puede ser 0.' };
      var za = T.qnorm(1 - v.alfa / 2), zb = T.qnorm(v.pot);
      var d = Math.abs(v.delta) / v.sd;
      var n1 = (1 + 1 / v.k) * Math.pow(za + zb, 2) / (d * d);
      var n2 = v.k * n1;
      var L = Math.min(Math.max(v.L, 0), 0.9);
      var r1 = T.up(n1 / (1 - L)), r2 = T.up(n2 / (1 - L));
      var sens = [0.2, 0.35, 0.5, 0.8].map(function (dd) {
        var nn = (1 + 1 / v.k) * Math.pow(za + zb, 2) / (dd * dd);
        return [dd.toFixed(2), (dd * v.sd).toFixed(1), T.num(T.up(nn)), T.num(T.up(nn * (1 + v.k)))];
      });
      return {
        n: r1 + r2, lbl: 'Total a reclutar',
        extra: [['Grupo 1', T.num(r1)], ['Grupo 2', T.num(r2)], ['d de Cohen', d.toFixed(3)]],
        sub: 'Se dimensiona para detectar una diferencia de ' + Math.abs(v.delta) +
          ' unidades con desviación estándar de ' + v.sd + ', equivalente a un tamaño del efecto de ' +
          d.toFixed(2) + '.',
        tabla: { head: ['d de Cohen', 'Δ equivalente', 'Por grupo', 'Total'], rows: sens },
        interp: 'Si el tamaño del efecto que resultó es menor de 0,2, el estudio exigirá cientos de participantes ' +
          'por grupo. Revise entonces si el desenlace elegido es el más sensible al cambio que se espera producir: ' +
          'muchas veces el problema no es la muestra sino el instrumento.'
      };
    },
    texto: function (v, r) {
      var za = T.qnorm(1 - v.alfa / 2), zb = T.qnorm(v.pot);
      var d = Math.abs(v.delta) / v.sd;
      return 'Tamaño de muestra. El tamaño de muestra se calculó para contrastar la diferencia entre dos medias ' +
        'independientes. Se consideró una diferencia mínima de interés de ' + Math.abs(v.delta) +
        ' [unidades] en [desenlace], justificada por [diferencia mínima clínicamente importante del instrumento o ' +
        'criterio clínico], y una desviación estándar de ' + v.sd + ' [unidades], obtenida de [referencia]. Ello ' +
        'corresponde a un tamaño del efecto estandarizado de ' + d.toFixed(2) + '. Con un nivel de significación ' +
        'bilateral de ' + v.alfa + ' (Z = ' + za.toFixed(2) + '), una potencia del ' + (v.pot * 100).toFixed(0) +
        ' % (Z = ' + zb.toFixed(2) + ') y una razón de asignación de 1:' + v.k + ', se requieren ' +
        T.num(parseInt(r.extra[0][1].replace(/\s/g, ''), 10)) + ' y ' +
        T.num(parseInt(r.extra[1][1].replace(/\s/g, ''), 10)) + ' participantes por grupo' +
        (v.L > 0 ? ', incluyendo una previsión de pérdidas del ' + (v.L * 100).toFixed(0) + ' %' : '') +
        ', para un total de ' + T.num(r.n) + '.';
    },
    notas: [
      'Si el análisis previsto es un análisis de covarianza con el valor basal como covariable, el tamaño requerido disminuye en proporción a (1 − ρ²), donde ρ es la correlación entre la medición basal y la final. Declararlo permite un estudio más eficiente.',
      'Para desenlaces con distribución muy asimétrica, dimensionar sobre la media puede ser inadecuado: considere transformar la variable o dimensionar para una prueba no paramétrica, lo que exige alrededor de un 15 % más de participantes.',
      'No use el tamaño del efecto observado en un estudio piloto como Δ: los pilotos pequeños sobreestiman los efectos y el tamaño resultante queda sistemáticamente bajo.'
    ],
    cita: ['woodward', 'hulley', 'cohen', 'machin'],
    citaNota: 'Woodward, sección 8.4; Hulley y colaboradores, capítulo 6; Cohen para las convenciones de magnitud.'
  });
})();
