/* ============================================================
   CALCULADORAS SS-10 a SS-17 · Pruebas diagnósticas, modelos,
   regresión, concordancia e instrumentos
   ============================================================ */
(function () {
  'use strict';
  var fr = SSFX.fr, sq = SSFX.sq, z = SSFX.z;
  var P_ALFA = SSP.P_ALFA, P_POT = SSP.P_POT;

  /* ---------------- SS-10 ---------------- */
  addSS({
    id: 'diag', cod: 'SS-10', familia: 'Pruebas diagnósticas y modelos',
    nombre: 'Sensibilidad y especificidad con prevalencia conocida',
    disenos: 'Exactitud diagnóstica con diseño de cohorte diagnóstica',
    fundamento: [
      'La sensibilidad se estima únicamente entre los enfermos y la especificidad únicamente entre los sanos. ' +
      'Por lo tanto, un estudio diagnóstico necesita suficientes enfermos para estimar la sensibilidad con ' +
      'precisión y suficientes sanos para estimar la especificidad, y el número total de participantes a reclutar ' +
      'depende de la prevalencia de la enfermedad en la población que acude.',
      'El aporte de Buderer consiste en hacer explícito ese paso. Primero se calcula cuántos enfermos se ' +
      'necesitan, con la fórmula de precisión de una proporción aplicada a la sensibilidad esperada. Después se ' +
      'divide ese número entre la prevalencia para saber a cuántos participantes hay que reclutar en total para ' +
      'que aparezcan esos enfermos. Se repite el procedimiento para la especificidad dividiendo entre la ' +
      'proporción de sanos, y se toma el mayor de los dos totales.',
      'El resultado tiene una consecuencia práctica fuerte. Cuando la enfermedad es poco frecuente, el estudio ' +
      'queda determinado por la sensibilidad: hay que reclutar a muchísimas personas para reunir suficientes ' +
      'enfermos. Cuando es muy frecuente, el estudio queda determinado por la especificidad.'
    ],
    hipotesis: 'Ninguna. Se dimensiona la precisión con la que se estimarán la sensibilidad y la especificidad.',
    formula: '<i>n</i><sub>enfermos</sub> = ' + fr(z('1−α/2') + '<sup>2</sup> · Se(1 − Se)', '<i>W</i><sup>2</sup>') +
      '&nbsp;&nbsp;&nbsp; <i>N</i><sub>Se</sub> = ' + fr('<i>n</i><sub>enfermos</sub>', 'prevalencia') +
      '<br><br><i>n</i><sub>sanos</sub> = ' + fr(z('1−α/2') + '<sup>2</sup> · Sp(1 − Sp)', '<i>W</i><sup>2</sup>') +
      '&nbsp;&nbsp;&nbsp; <i>N</i><sub>Sp</sub> = ' + fr('<i>n</i><sub>sanos</sub>', '1 − prevalencia') +
      '<br><br><i>N</i> = máx(<i>N</i><sub>Se</sub>, <i>N</i><sub>Sp</sub>)',
    terminos: [
      ['Se, Sp', 'Sensibilidad y especificidad esperadas de la prueba en estudio, tomadas de estudios previos o de la literatura del fabricante.'],
      ['<i>W</i>', 'Semiamplitud del intervalo de confianza aceptada para cada indicador. Un valor de 0,05 significa que se acepta estimar la sensibilidad con una precisión de ±5 puntos porcentuales.'],
      ['prevalencia', 'Proporción de enfermos en la población que se va a estudiar, es decir, entre quienes tienen la sospecha clínica. No es la prevalencia en la población general: es la prevalencia en la puerta de entrada del estudio.'],
      ['Por qué se toma el máximo', 'Porque el mismo grupo de participantes aporta simultáneamente enfermos y sanos. El total que satisface el requerimiento más exigente satisface también el otro.']
    ],
    params: [
      P_ALFA,
      { id: 'se', lb: 'Sensibilidad esperada', def: 0.85, step: 0.01, min: 0.01 },
      { id: 'sp', lb: 'Especificidad esperada', def: 0.90, step: 0.01, min: 0.01 },
      { id: 'w', lb: 'Precisión W', def: 0.05, step: 0.01, min: 0.001, hint: 'semiamplitud del intervalo, p. ej. 0,05' },
      { id: 'prev', lb: 'Prevalencia en la población estudiada', def: 0.25, step: 0.01, min: 0.001 },
      { id: 'ind', lb: 'Resultados indeterminados previstos', def: 0.05, step: 0.01, min: 0 }
    ],
    calc: function (v) {
      if (v.se <= 0 || v.se >= 1 || v.sp <= 0 || v.sp >= 1) return { error: 'Sensibilidad y especificidad deben estar entre 0 y 1.' };
      if (v.prev <= 0 || v.prev >= 1) return { error: 'La prevalencia debe estar entre 0 y 1.' };
      if (v.w <= 0) return { error: 'La precisión debe ser mayor que 0.' };
      var za = T.qnorm(1 - v.alfa / 2);
      var nE = za * za * v.se * (1 - v.se) / (v.w * v.w);
      var nS = za * za * v.sp * (1 - v.sp) / (v.w * v.w);
      var NSe = nE / v.prev, NSp = nS / (1 - v.prev);
      var N = Math.max(NSe, NSp);
      var ind = Math.min(Math.max(v.ind, 0), 0.5);
      var Nf = T.up(N / (1 - ind));
      var sens = [0.05, 0.10, 0.25, 0.50].map(function (pr) {
        return [(pr * 100).toFixed(0) + ' %', T.num(T.up(nE / pr)), T.num(T.up(nS / (1 - pr))),
                T.num(T.up(Math.max(nE / pr, nS / (1 - pr))))];
      });
      return {
        n: Nf, lbl: 'Participantes a reclutar',
        extra: [['Enfermos requeridos', T.num(T.up(nE))], ['Sanos requeridos', T.num(T.up(nS))],
                ['Criterio dominante', NSe >= NSp ? 'Sensibilidad' : 'Especificidad']],
        sub: 'El requerimiento lo impone la ' + (NSe >= NSp ? 'sensibilidad' : 'especificidad') +
          ', que exige un total de ' + T.num(T.up(Math.max(NSe, NSp))) + ' participantes para reunir los ' +
          T.num(T.up(NSe >= NSp ? nE : nS)) + ' ' + (NSe >= NSp ? 'enfermos' : 'sanos') + ' necesarios.',
        tabla: { head: ['Prevalencia', 'N por sensibilidad', 'N por especificidad', 'N requerido'], rows: sens },
        interp: 'Si el total resulta inviable, la alternativa metodológica aceptable es un muestreo estratificado ' +
          'por condición, reclutando enfermos y sanos por separado. Pero eso convierte el diseño en un ' +
          'caso-control diagnóstico, con el consiguiente sesgo de espectro, y obliga a renunciar a estimar ' +
          'valores predictivos. La decisión debe declararse como tal, no disimularse.'
      };
    },
    texto: function (v, r) {
      return 'Tamaño de muestra. El tamaño de muestra se calculó según el procedimiento de Buderer, que incorpora ' +
        'la prevalencia de la enfermedad al dimensionamiento de la sensibilidad y la especificidad. Se asumieron ' +
        'una sensibilidad esperada del ' + (v.se * 100).toFixed(0) + ' % y una especificidad del ' +
        (v.sp * 100).toFixed(0) + ' % para [prueba en estudio], valores obtenidos de [referencia], una prevalencia ' +
        'de [condición] del ' + (v.prev * 100).toFixed(0) + ' % entre los pacientes con sospecha clínica atendidos ' +
        'en [escenario], y una precisión absoluta de ±' + (v.w * 100).toFixed(0) +
        ' puntos porcentuales con un nivel de confianza del ' + ((1 - v.alfa) * 100).toFixed(0) + ' %. El ' +
        'requerimiento resultó determinado por la ' + (r.extra[2][1] === 'Sensibilidad' ? 'sensibilidad' : 'especificidad') +
        ', de modo que se necesitaron ' + r.extra[0][1] + ' participantes con la condición y ' + r.extra[1][1] +
        ' sin ella' + (v.ind > 0 ? ', y se previó un ' + (v.ind * 100).toFixed(0) +
        ' % de resultados indeterminados' : '') + ', para un total de ' + T.num(r.n) + ' participantes.' +
        '\n\nTodos los participantes incluidos recibieron tanto la prueba en estudio como la prueba de referencia, ' +
        'y los resultados indeterminados se reportan en una categoría propia y no se excluyen del análisis, ' +
        'conforme a la declaración STARD.';
    },
    notas: [
      'La prevalencia que entra en la fórmula es la de la población con sospecha clínica, no la de la población general. Usar la poblacional subestima gravemente el requerimiento.',
      'Si la prueba de referencia es invasiva o costosa y solo se aplicará a algunos, se produce sesgo de verificación parcial: hay que declararlo y considerar métodos de corrección.',
      'Si el objetivo es comparar dos pruebas en los mismos participantes, el escenario correcto es el de comparación de áreas bajo la curva en diseño pareado, que requiere menos participantes que dos estudios separados.'
    ],
    cita: ['buderer', 'stard', 'obuchowski'],
    citaNota: 'Buderer, Acad Emerg Med 1996; STARD 2015 para los requisitos de reporte.'
  });

  /* ---------------- SS-10b ---------------- */
  addSS({
    id: 'auc', cod: 'SS-10b', familia: 'Pruebas diagnósticas y modelos',
    nombre: 'Área bajo la curva ROC',
    disenos: 'Exactitud diagnóstica con prueba de resultado continuo · Validación de modelos',
    fundamento: [
      'Cuando la prueba produce un resultado continuo y no se quiere fijar un umbral de antemano, el indicador ' +
      'global de discriminación es el área bajo la curva ROC. Esa área equivale a la probabilidad de que, tomando ' +
      'al azar un enfermo y un sano, el enfermo obtenga un valor más alto en la prueba.',
      'La varianza del área depende del propio valor del área y de la razón entre sanos y enfermos. Hanley y ' +
      'McNeil derivaron esa varianza y Obuchowski propuso una aproximación operativa que es la que se usa en ' +
      'la práctica para dimensionar estudios.'
    ],
    hipotesis: 'H<sub>0</sub>: área = valor de referencia (habitualmente 0,5, que corresponde a una prueba sin ' +
      'capacidad discriminativa) frente a H<sub>1</sub>: área = valor esperado.',
    formula: '<i>a</i> = Φ<sup>−1</sup>(AUC) · ' + sq('2') + '<br><br>' +
      '<i>V</i> = 0,0099 · e<sup>−<i>a</i>²/2</sup> · [ (5<i>a</i>² + 8) + ' + fr('<i>a</i>² + 8', '<i>κ</i>') + ' ]' +
      '<br><br><i>n</i><sub>enfermos</sub> = ' + fr('(' + z('1−α/2') + ' + ' + z('1−β') + ')<sup>2</sup> · <i>V</i>',
      '(AUC − AUC<sub>0</sub>)<sup>2</sup>'),
    terminos: [
      ['AUC', 'Área bajo la curva esperada para la prueba o el modelo.'],
      ['AUC<sub>0</sub>', 'Valor de referencia contra el que se contrasta. Es 0,5 si se quiere demostrar que la prueba discrimina, o el área de una prueba ya existente si se quiere demostrar superioridad.'],
      ['<i>κ</i>', 'Razón de sanos por cada enfermo en la muestra.'],
      ['<i>V</i>', 'Varianza aproximada del área, según la expresión de Obuchowski derivada del trabajo de Hanley y McNeil.']
    ],
    params: [
      P_ALFA, P_POT,
      { id: 'auc', lb: 'Área esperada', def: 0.80, step: 0.01, min: 0.51 },
      { id: 'auc0', lb: 'Área de referencia', def: 0.50, step: 0.01, min: 0.01, hint: '0,5 o el área de la prueba actual' },
      { id: 'kap', lb: 'Sanos por enfermo κ', def: 1, step: 0.5, min: 0.1 },
      { id: 'L', lb: 'Datos incompletos', def: 0.05, step: 0.05, min: 0 }
    ],
    calc: function (v) {
      if (v.auc <= 0.5 || v.auc >= 1) return { error: 'El área esperada debe estar entre 0,5 y 1.' };
      if (Math.abs(v.auc - v.auc0) < 1e-6) return { error: 'El área esperada debe diferir del valor de referencia.' };
      var za = T.qnorm(1 - v.alfa / 2), zb = T.qnorm(v.pot);
      function varA(A) {
        var a = T.qnorm(A) * Math.SQRT2;
        return 0.0099 * Math.exp(-a * a / 2) * ((5 * a * a + 8) + (a * a + 8) / v.kap);
      }
      var V = varA(v.auc);
      var nE = Math.pow(za + zb, 2) * V / Math.pow(v.auc - v.auc0, 2);
      var L = Math.min(Math.max(v.L, 0), 0.9);
      var ne = T.up(nE / (1 - L)), ns = T.up(v.kap * nE / (1 - L));
      var sens = [0.65, 0.70, 0.80, 0.90].map(function (A) {
        var nn = Math.pow(za + zb, 2) * varA(A) / Math.pow(A - v.auc0, 2);
        return [A.toFixed(2), T.num(T.up(nn)), T.num(T.up(v.kap * nn)), T.num(T.up(nn * (1 + v.kap)))];
      });
      return {
        n: ne + ns, lbl: 'Total de participantes',
        extra: [['Con la condición', T.num(ne)], ['Sin la condición', T.num(ns)], ['Varianza del área', V.toFixed(4)]],
        sub: 'Dimensionado para contrastar un área de ' + v.auc + ' frente a un valor de referencia de ' + v.auc0 + '.',
        tabla: { head: ['Área esperada', 'Con la condición', 'Sin la condición', 'Total'], rows: sens },
        interp: 'Un área esperada cercana al valor de referencia exige muestras muy grandes. Si su prueba espera ' +
          'un área de 0,65 frente a 0,5, el requerimiento es alrededor de cuatro veces el de un área de 0,80, y ' +
          'conviene preguntarse si una discriminación tan modesta justifica el estudio.'
      };
    },
    texto: function (v, r) {
      return 'Tamaño de muestra. El tamaño de muestra se calculó para contrastar el área bajo la curva ROC de ' +
        '[prueba o modelo] frente a un valor de referencia de ' + v.auc0 + ', empleando la aproximación de la ' +
        'varianza del área derivada del trabajo de Hanley y McNeil en la formulación operativa de Obuchowski. Se ' +
        'asumió un área esperada de ' + v.auc + ', tomada de [referencia], una razón de ' + v.kap +
        ' participantes sin la condición por cada uno con la condición, un nivel de significación bilateral de ' +
        v.alfa + ' y una potencia del ' + (v.pot * 100).toFixed(0) + ' %. Se requirieron ' + r.extra[0][1] +
        ' participantes con la condición y ' + r.extra[1][1] + ' sin ella, para un total de ' + T.num(r.n) + '.';
    },
    notas: [
      'Si se comparan dos pruebas aplicadas a los mismos participantes, la correlación entre ambas reduce el tamaño necesario y la fórmula debe incorporarla; véase Obuchowski.',
      'El área bajo la curva resume la discriminación pero no dice nada sobre calibración. Un modelo con área alta puede estar mal calibrado y ser inútil para decidir.'
    ],
    cita: ['hanley', 'obuchowski'],
    citaNota: 'Hanley y McNeil, Radiology 1982; Obuchowski, Stat Methods Med Res 1998.'
  });

  /* ---------------- SS-14 ---------------- */
  addSS({
    id: 'epv', cod: 'SS-14', familia: 'Regresión y modelos multivariados',
    nombre: 'Regresión logística y de Cox: eventos por variable',
    disenos: 'Cualquier estudio cuyo análisis principal sea un modelo multivariado con desenlace binario o de tiempo al evento',
    fundamento: [
      'Un modelo logístico o de Cox no se sostiene con el número total de participantes sino con el número de ' +
      'eventos. Si de 1000 participantes solo 25 presentan el desenlace, el modelo dispone de la información de ' +
      '25 eventos, y ajustar por ocho variables sobre esa base produce coeficientes inestables, errores estándar ' +
      'desmedidos y una magnitud sistemáticamente exagerada.',
      'Peduzzi y colaboradores mostraron por simulación que con menos de diez eventos por variable el sesgo de ' +
      'los coeficientes y la cobertura de los intervalos se deterioran de forma apreciable. Vittinghoff y ' +
      'McCulloch mostraron después que entre cinco y nueve eventos por variable el problema es tolerable en ' +
      'ciertas condiciones, pero la regla de diez sigue siendo el criterio prudente y el que los revisores aplican.',
      'La variable que se cuenta no es la variable del estudio sino el grado de libertad. Una variable continua ' +
      'aporta uno; una categórica de cuatro niveles aporta tres; un término de interacción aporta los suyos; una ' +
      'variable modelada con splines aporta tantos como nodos tenga menos uno.'
    ],
    hipotesis: 'No corresponde. No es un contraste de hipótesis sino un criterio de estabilidad del modelo.',
    formula: 'EPV = ' + fr('número de eventos', 'grados de libertad del modelo') + ' ≥ 10' +
      '<br><br><i>n</i> = ' + fr('EPV · <i>k</i>', '<i>φ</i>'),
    terminos: [
      ['<i>k</i>', 'Grados de libertad totales del modelo, contados como se explica arriba. Incluye los grados de libertad de las variables que se evaluarán y descartarán, no solo las que queden al final.'],
      ['<i>φ</i>', 'Proporción esperada del desenlace. En Cox, proporción de participantes que presentan el evento durante el seguimiento.'],
      ['EPV', 'Eventos por variable exigidos: 10 como criterio prudente, 20 si se busca estabilidad para un modelo de predicción.'],
      ['Advertencia sobre el conteo', 'En desenlaces frecuentes el número limitante son los no eventos. Con una prevalencia del 85 %, los eventos abundan y lo escaso son los controles: el criterio se aplica entonces sobre la categoría menos frecuente.']
    ],
    params: [
      { id: 'k', lb: 'Grados de libertad del modelo', def: 8, step: 1, min: 1 },
      { id: 'phi', lb: 'Proporción esperada del desenlace', def: 0.15, step: 0.01, min: 0.001 },
      { id: 'epv', lb: 'Eventos por variable exigidos', def: 10, step: 1, min: 3 },
      { id: 'L', lb: 'Datos incompletos', def: 0.10, step: 0.05, min: 0 }
    ],
    calc: function (v) {
      if (v.phi <= 0 || v.phi >= 1) return { error: 'La proporción del desenlace debe estar entre 0 y 1.' };
      var phiMin = Math.min(v.phi, 1 - v.phi);
      var ev = v.epv * v.k;
      var n = ev / phiMin;
      var L = Math.min(Math.max(v.L, 0), 0.9);
      var sens = [5, 10, 15, 20].map(function (e) {
        return [e, T.num(T.up(e * v.k)), T.num(T.up(e * v.k / phiMin))];
      });
      return {
        n: T.up(n / (1 - L)), lbl: 'Participantes requeridos',
        extra: [['Eventos necesarios', T.num(T.up(ev))],
                ['Categoría limitante', v.phi <= 0.5 ? 'Eventos (' + (v.phi * 100).toFixed(1) + ' %)' : 'No eventos (' + ((1 - v.phi) * 100).toFixed(1) + ' %)'],
                ['EPV exigido', v.epv]],
        sub: 'Con ' + v.k + ' grados de libertad y una frecuencia del ' + (phiMin * 100).toFixed(1) +
          ' % en la categoría menos frecuente.',
        tabla: { head: ['EPV', 'Eventos necesarios', 'Participantes'], rows: sens },
        interp: 'Este criterio es un <b>piso</b> que se verifica además del cálculo de potencia, no en su lugar. ' +
          'Si el tamaño que exige su hipótesis principal es menor que este, el que manda es este; si es mayor, ' +
          'el que manda es el de la hipótesis. Ambos deben reportarse.'
      };
    },
    texto: function (v, r) {
      var phiMin = Math.min(v.phi, 1 - v.phi);
      return 'Verificación del tamaño para el modelo multivariado. Además del cálculo de potencia para la ' +
        'hipótesis principal, se verificó que la muestra sostuviera el modelo multivariado previsto. El modelo ' +
        'incluye ' + v.k + ' grados de libertad, correspondientes a [enumerar: variables continuas, categorías ' +
        'de las variables politómicas menos una, términos de interacción]. Aplicando el criterio de ' + v.epv +
        ' eventos por variable propuesto por Peduzzi y colaboradores, se requieren ' + r.extra[0][1] +
        ' eventos. Con una frecuencia esperada del desenlace del ' + (v.phi * 100).toFixed(1) +
        ' %, ello corresponde a ' + T.num(r.n) + ' participantes' +
        (v.L > 0 ? ', previendo un ' + (v.L * 100).toFixed(0) + ' % de información incompleta' : '') + '.' +
        '\n\nEn caso de que el número de eventos efectivamente observado resulte insuficiente para el modelo ' +
        'completo, el plan de análisis preespecifica reducir los grados de libertad [estrategia: conservar solo ' +
        'los confusores identificados en el grafo causal como mínimos suficientes, emplear un puntaje de ' +
        'propensión en lugar del ajuste individual, aplicar regresión penalizada].';
    },
    notas: [
      'Los grados de libertad incluyen las variables que se exploren y se descarten: el gasto de información ocurre al mirarlas, no al conservarlas.',
      'Si el número de eventos no alcanza, las salidas legítimas son reducir el modelo con criterio causal previo, usar un puntaje de propensión, o aplicar regresión penalizada. No es legítimo seleccionar variables por su significación univariada.',
      'Para modelos de predicción, la regla de diez eventos por variable ha sido superada por los criterios de Riley y colaboradores: use SS-15.'
    ],
    cita: ['peduzzi', 'vittinghoff', 'harrell'],
    citaNota: 'Peduzzi y colaboradores, J Clin Epidemiol 1996; Vittinghoff y McCulloch, Am J Epidemiol 2007; Harrell para el conteo de grados de libertad.'
  });

  /* ---------------- SS-15 ---------------- */
  addSS({
    id: 'riley', cod: 'SS-15', familia: 'Regresión y modelos multivariados',
    nombre: 'Modelos de predicción clínica: criterios de Riley',
    disenos: 'Desarrollo de modelo de predicción con desenlace binario',
    fundamento: [
      'La regla de diez eventos por variable se formuló para estimar coeficientes de una asociación, no para ' +
      'construir un modelo cuyo propósito es predecir riesgos individuales. Para eso hacen falta criterios ' +
      'distintos, porque lo que debe controlarse es el sobreajuste y la precisión del riesgo estimado.',
      'Riley y colaboradores proponen tres criterios que deben satisfacerse simultáneamente, y el tamaño ' +
      'requerido es el mayor de los tres. El primero limita el encogimiento esperado de los coeficientes a un ' +
      'valor aceptable. El segundo limita la diferencia entre el ajuste aparente y el ajuste corregido por ' +
      'optimismo. El tercero exige estimar el riesgo medio de la población con precisión suficiente.'
    ],
    hipotesis: 'No corresponde. Son criterios de estabilidad y precisión del modelo.',
    formula: 'Criterio 1: <i>n</i> = ' + fr('<i>P</i>',
      '(<i>S</i> − 1) · ln(1 − <i>R</i><sup>2</sup><sub>CS</sub> / <i>S</i>)') +
      '<br><br>Criterio 2: con <i>S*</i> = ' + fr('<i>R</i><sup>2</sup><sub>CS</sub>',
      '<i>R</i><sup>2</sup><sub>CS</sub> + <i>δ</i> · <i>R</i><sup>2</sup><sub>CS,máx</sub>') +
      '<br><br>Criterio 3: <i>n</i> = ' + fr('(1,96 / <i>δ</i><sub>φ</sub>)<sup>2</sup> · <i>φ</i>(1 − <i>φ</i>)', '1'),
    terminos: [
      ['<i>P</i>', 'Número de parámetros candidatos del modelo, contados en grados de libertad.'],
      ['<i>φ</i>', 'Prevalencia o incidencia del desenlace en la población de desarrollo.'],
      ['<i>R</i><sup>2</sup><sub>CS</sub>', 'R cuadrado de Cox y Snell esperado del modelo. Se obtiene de un modelo previo publicado, o se aproxima multiplicando el R cuadrado de Nagelkerke esperado por su valor máximo.'],
      ['<i>R</i><sup>2</sup><sub>CS,máx</sub>', 'Valor máximo alcanzable del R cuadrado de Cox y Snell dada la prevalencia: 1 − (φ<sup>φ</sup>(1 − φ)<sup>1−φ</sup>)<sup>2</sup>. Nunca llega a 1 en desenlaces binarios.'],
      ['<i>S</i>', 'Factor de encogimiento aceptado, convencionalmente 0,9: se tolera que los coeficientes se contraigan hasta un 10 %.'],
      ['<i>δ</i>, <i>δ</i><sub>φ</sub>', 'Márgenes aceptados: 0,05 para la diferencia de ajuste y 0,05 para la precisión del riesgo medio.']
    ],
    params: [
      { id: 'P', lb: 'Parámetros candidatos P', def: 12, step: 1, min: 1 },
      { id: 'phi', lb: 'Prevalencia del desenlace φ', def: 0.20, step: 0.01, min: 0.001 },
      { id: 'r2', lb: 'R² de Cox y Snell esperado', def: 0.15, step: 0.01, min: 0.001,
        hint: 'de un modelo previo; si no hay dato, use el 15 % de R²CS máximo como escenario conservador' },
      { id: 'S', lb: 'Encogimiento aceptado S', def: 0.9, step: 0.05, min: 0.5 },
      { id: 'delta', lb: 'Margen δ', def: 0.05, step: 0.01, min: 0.001 }
    ],
    calc: function (v) {
      if (v.phi <= 0 || v.phi >= 1) return { error: 'La prevalencia debe estar entre 0 y 1.' };
      if (v.S <= 0 || v.S >= 1) return { error: 'El factor de encogimiento debe estar entre 0 y 1.' };
      var r2max = 1 - Math.pow(Math.pow(v.phi, v.phi) * Math.pow(1 - v.phi, 1 - v.phi), 2);
      if (v.r2 >= r2max) return { error: 'El R² de Cox y Snell no puede ser mayor que su máximo alcanzable (' + r2max.toFixed(3) + ') para esa prevalencia.' };
      var n1 = v.P / ((v.S - 1) * Math.log(1 - v.r2 / v.S));
      var Sx = v.r2 / (v.r2 + v.delta * r2max);
      var n2 = v.P / ((Sx - 1) * Math.log(1 - v.r2 / Sx));
      var n3 = Math.pow(1.96 / v.delta, 2) * v.phi * (1 - v.phi);
      var n = Math.max(n1, n2, n3);
      var crit = n === n1 ? 'Criterio 1 (encogimiento)' : (n === n2 ? 'Criterio 2 (optimismo del ajuste)' : 'Criterio 3 (precisión del riesgo medio)');
      return {
        n: T.up(n), lbl: 'Participantes requeridos',
        extra: [['Eventos', T.num(T.up(n * v.phi))],
                ['EPV resultante', (n * v.phi / v.P).toFixed(1)],
                ['R²CS máximo', r2max.toFixed(3)]],
        sub: 'Criterio determinante: ' + crit + '. El tamaño requerido es el mayor de los tres.',
        tabla: { head: ['Criterio', 'n', 'Eventos'], rows: [
          ['1 · Encogimiento ≤ ' + ((1 - v.S) * 100).toFixed(0) + ' %', T.num(T.up(n1)), T.num(T.up(n1 * v.phi))],
          ['2 · Diferencia de ajuste ≤ ' + v.delta, T.num(T.up(n2)), T.num(T.up(n2 * v.phi))],
          ['3 · Precisión del riesgo medio ±' + v.delta, T.num(T.up(n3)), T.num(T.up(n3 * v.phi))]
        ]},
        interp: 'El EPV resultante, de ' + (n * v.phi / v.P).toFixed(1) + ', casi siempre supera la vieja regla de ' +
          'diez. Esa es justamente la conclusión del trabajo de Riley: los modelos de predicción desarrollados con ' +
          'diez eventos por variable están sistemáticamente sobreajustados y no replican en validación externa.'
      };
    },
    texto: function (v, r) {
      var r2max = 1 - Math.pow(Math.pow(v.phi, v.phi) * Math.pow(1 - v.phi, 1 - v.phi), 2);
      return 'Tamaño de muestra. El tamaño de muestra para el desarrollo del modelo se determinó según los ' +
        'criterios propuestos por Riley y colaboradores para modelos de predicción con desenlace binario, que ' +
        'exigen satisfacer simultáneamente tres condiciones: un encogimiento esperado de los coeficientes no ' +
        'mayor del ' + ((1 - v.S) * 100).toFixed(0) + ' %, una diferencia entre el ajuste aparente y el corregido ' +
        'por optimismo no mayor de ' + v.delta + ', y una estimación del riesgo medio de la población con una ' +
        'precisión de ±' + v.delta + '. Se consideraron ' + v.P + ' parámetros candidatos, una prevalencia ' +
        'esperada del desenlace del ' + (v.phi * 100).toFixed(1) + ' % y un R² de Cox y Snell esperado de ' +
        v.r2 + ', obtenido de [modelo previo publicado], frente a un valor máximo alcanzable de ' +
        r2max.toFixed(3) + ' para esa prevalencia. El criterio más exigente determinó un tamaño de ' +
        T.num(r.n) + ' participantes, con ' + r.extra[0][1] + ' eventos esperados, equivalentes a ' +
        r.extra[1][1] + ' eventos por parámetro.';
    },
    notas: [
      'Estos criterios son para el desarrollo del modelo. La validación externa tiene requerimientos propios, habitualmente al menos 100 eventos y 100 no eventos.',
      'Si no dispone de un R² de Cox y Snell de referencia, puede aproximarlo a partir del estadístico C esperado, pero esa conversión es aproximada y debe declararse como supuesto.',
      'Un modelo desarrollado con menos participantes que estos criterios no es necesariamente inútil, pero debe reportarse el riesgo de sobreajuste y aplicar penalización.'
    ],
    cita: ['riley', 'rileyRoutine', 'tripod'],
    citaNota: 'Riley y colaboradores, Stat Med 2019, parte II; versión aplicada en BMJ 2020.'
  });

  /* ---------------- SS-16 ---------------- */
  addSS({
    id: 'lineal', cod: 'SS-16', familia: 'Regresión y modelos multivariados',
    nombre: 'Regresión lineal múltiple',
    disenos: 'Estudios con desenlace numérico analizado con modelo de regresión múltiple',
    fundamento: [
      'En la regresión lineal múltiple no hay eventos que contar, de modo que el criterio no puede ser el de ' +
      'eventos por variable. Lo que gobierna la potencia es el tamaño del efecto del conjunto de predictores, ' +
      'expresado como <i>f</i>², que es el cociente entre la varianza explicada y la no explicada.',
      'Junto al enfoque de potencia existen dos reglas prácticas de uso extendido, útiles como verificación ' +
      'rápida: la de Green, que pide al menos 50 + 8<i>m</i> participantes para contrastar el modelo global y ' +
      '104 + <i>m</i> para contrastar un predictor individual, y la recomendación de dimensionar por precisión ' +
      'del coeficiente cuando el objetivo es estimar y no contrastar.'
    ],
    hipotesis: 'H<sub>0</sub>: R² = 0 para el conjunto de predictores, o β<sub>j</sub> = 0 para un predictor concreto.',
    formula: '<i>f</i>² = ' + fr('<i>R</i>²', '1 − <i>R</i>²') + '&nbsp;&nbsp;&nbsp;&nbsp;' +
      '<i>n</i> ≈ ' + fr('(' + z('1−α/2') + ' + ' + z('1−β') + ')<sup>2</sup>', '<i>f</i>²') + ' + <i>m</i> + 1' +
      '<br><br>Reglas de Green: <i>n</i> ≥ 50 + 8<i>m</i> &nbsp;·&nbsp; <i>n</i> ≥ 104 + <i>m</i>',
    terminos: [
      ['<i>R</i>²', 'Proporción de varianza del desenlace que el conjunto de predictores explica. Se obtiene de estudios previos con modelos semejantes.'],
      ['<i>f</i>²', 'Tamaño del efecto de Cohen para regresión. Referencias: 0,02 pequeño, 0,15 mediano, 0,35 grande.'],
      ['<i>m</i>', 'Número de predictores del modelo, contados en grados de libertad.'],
      ['Advertencia', 'La aproximación normal subestima ligeramente el requerimiento con muestras pequeñas; para m grande o f² pequeño conviene verificar con el cálculo exacto basado en la F no central.']
    ],
    params: [
      P_ALFA, P_POT,
      { id: 'r2', lb: 'R² esperado del modelo', def: 0.15, step: 0.01, min: 0.001 },
      { id: 'm', lb: 'Número de predictores m', def: 6, step: 1, min: 1 },
      { id: 'L', lb: 'Datos incompletos', def: 0.10, step: 0.05, min: 0 }
    ],
    calc: function (v) {
      if (v.r2 <= 0 || v.r2 >= 1) return { error: 'El R² esperado debe estar entre 0 y 1.' };
      var za = T.qnorm(1 - v.alfa / 2), zb = T.qnorm(v.pot);
      var f2 = v.r2 / (1 - v.r2);
      var n = Math.pow(za + zb, 2) / f2 + v.m + 1;
      var g1 = 50 + 8 * v.m, g2 = 104 + v.m;
      var nmax = Math.max(n, g1, g2);
      var L = Math.min(Math.max(v.L, 0), 0.9);
      return {
        n: T.up(nmax / (1 - L)), lbl: 'Participantes requeridos',
        extra: [['Por potencia', T.num(T.up(n))], ['f² de Cohen', f2.toFixed(3)],
                ['Criterio determinante', nmax === n ? 'Potencia' : (nmax === g1 ? 'Green (modelo global)' : 'Green (predictor individual)')]],
        sub: 'Un R² de ' + v.r2 + ' corresponde a un f² de ' + f2.toFixed(3) + '.',
        tabla: { head: ['Criterio', 'n'], rows: [
          ['Potencia con f² = ' + f2.toFixed(3), T.num(T.up(n))],
          ['Green: 50 + 8m', T.num(g1)],
          ['Green: 104 + m', T.num(g2)]
        ]},
        interp: 'Reporte el criterio determinante y no solo el número. Si el estudio busca estimar el coeficiente ' +
          'de un predictor con precisión, y no únicamente contrastarlo contra cero, el requerimiento es mayor que ' +
          'el de potencia: véase el enfoque de precisión de Kelley y Maxwell.'
      };
    },
    texto: function (v, r) {
      var f2 = v.r2 / (1 - v.r2);
      return 'Tamaño de muestra. El tamaño de muestra para el modelo de regresión lineal múltiple se determinó a ' +
        'partir del tamaño del efecto f² de Cohen. Se asumió un R² esperado de ' + v.r2 +
        ' para un modelo con ' + v.m + ' predictores, valor tomado de [referencia], lo que corresponde a un f² de ' +
        f2.toFixed(3) + '. Con un nivel de significación bilateral de ' + v.alfa + ' y una potencia del ' +
        (v.pot * 100).toFixed(0) + ' %, el requerimiento por potencia fue de ' + r.extra[0][1] +
        ' participantes. Se verificaron además las reglas prácticas de Green, que exigen al menos ' +
        T.num(50 + 8 * v.m) + ' participantes para el contraste del modelo global y ' + T.num(104 + v.m) +
        ' para el contraste de un predictor individual. El criterio determinante fue ' +
        r.extra[2][1].toLowerCase() + ', de modo que el tamaño final fue de ' + T.num(r.n) + ' participantes.';
    },
    notas: [
      'Si los predictores están muy correlacionados entre sí, la potencia para cada coeficiente individual cae y el requerimiento crece por encima de lo que indica esta fórmula.',
      'No cuente solo los predictores que espera conservar: cuente todos los que va a evaluar.',
      'Para modelos con interacciones, cada término de interacción consume grados de libertad y la potencia para detectarlo es mucho menor que para los efectos principales.'
    ],
    cita: ['cohen', 'green', 'kelley'],
    citaNota: 'Cohen, capítulo 9; Green, Multivariate Behav Res 1991; Kelley y Maxwell para el enfoque de precisión.'
  });

  /* ---------------- SS-17 ---------------- */
  addSS({
    id: 'icc', cod: 'SS-17', familia: 'Concordancia y fiabilidad',
    nombre: 'Coeficiente de correlación intraclase y kappa, por precisión',
    disenos: 'Estudios de fiabilidad entre observadores o test-retest · Concordancia de métodos · Validación de instrumentos',
    fundamento: [
      'En un estudio de fiabilidad lo que se reporta es un coeficiente con su intervalo de confianza, y lo que ' +
      'se dimensiona es la amplitud de ese intervalo. La fórmula de Bonett entrega directamente el número de ' +
      'sujetos necesarios para que el intervalo del coeficiente de correlación intraclase tenga la amplitud ' +
      'deseada, dado el número de observadores o mediciones por sujeto.',
      'El mismo procedimiento sirve para el kappa de dos observadores con calificación dicotómica, porque en ese ' +
      'caso el kappa coincide con el coeficiente de correlación intraclase de la variable binaria, equivalencia ' +
      'establecida por Fleiss y Cuzick. Basta usar <i>k</i> = 2 y sustituir el valor esperado de kappa en lugar ' +
      'de <i>ρ</i>.',
      'La relación entre el número de observadores y el de sujetos es un intercambio real: añadir un tercer ' +
      'observador reduce de forma apreciable el número de sujetos necesarios, y en muchos escenarios resulta más ' +
      'fácil conseguir un evaluador adicional que decenas de pacientes más.'
    ],
    hipotesis: 'Ninguna. Se dimensiona la precisión del coeficiente.',
    formula: '<i>n</i> = ' + fr('8(1 − <i>ρ</i>)<sup>2</sup>[1 + (<i>k</i> − 1)<i>ρ</i>]<sup>2</sup>',
      '<i>k</i>(<i>k</i> − 1) <i>w</i><sup>2</sup>') + ' + 1',
    terminos: [
      ['<i>ρ</i>', 'Valor esperado del coeficiente de correlación intraclase, o del kappa si se usa la equivalencia. Umbrales de interpretación de Koo y Li: menor de 0,50 pobre, 0,50 a 0,75 moderado, 0,75 a 0,90 bueno, mayor de 0,90 excelente.'],
      ['<i>k</i>', 'Número de observadores, o de mediciones repetidas por sujeto.'],
      ['<i>w</i>', 'Amplitud total deseada del intervalo de confianza del 95 %. Si se quiere un intervalo que no exceda 0,20 de ancho, w = 0,20.'],
      ['<i>n</i>', 'Número de sujetos a evaluar, no número de mediciones. El total de mediciones es n · k.']
    ],
    params: [
      { id: 'rho', lb: 'Coeficiente esperado ρ o κ', def: 0.80, step: 0.05, min: 0.01 },
      { id: 'k', lb: 'Observadores o mediciones por sujeto', def: 2, step: 1, min: 2 },
      { id: 'w', lb: 'Amplitud deseada del intervalo w', def: 0.20, step: 0.05, min: 0.01 },
      { id: 'L', lb: 'Mediciones incompletas', def: 0.10, step: 0.05, min: 0 }
    ],
    calc: function (v) {
      if (v.rho <= 0 || v.rho >= 1) return { error: 'El coeficiente esperado debe estar entre 0 y 1.' };
      if (v.k < 2) return { error: 'Se requieren al menos dos observadores o mediciones.' };
      if (v.w <= 0) return { error: 'La amplitud debe ser mayor que 0.' };
      function nf(rho, k, w) {
        return 8 * Math.pow(1 - rho, 2) * Math.pow(1 + (k - 1) * rho, 2) / (k * (k - 1) * w * w) + 1;
      }
      var n = nf(v.rho, v.k, v.w);
      var L = Math.min(Math.max(v.L, 0), 0.9);
      var sens = [2, 3, 4, 5].map(function (k) {
        return [k, T.num(T.up(nf(v.rho, k, v.w))), T.num(T.up(nf(v.rho, k, v.w)) * k)];
      });
      return {
        n: T.up(n / (1 - L)), lbl: 'Sujetos a evaluar',
        extra: [['Mediciones totales', T.num(T.up(n / (1 - L)) * v.k)],
                ['Intervalo esperado', '±' + (v.w / 2).toFixed(3)]],
        sub: 'Para estimar un coeficiente de ' + v.rho + ' con un intervalo de confianza del 95 % de amplitud ' +
          v.w + ', con ' + v.k + ' observador(es) por sujeto.',
        tabla: { head: ['Observadores', 'Sujetos', 'Mediciones totales'], rows: sens },
        interp: 'Compare las dos últimas columnas de la tabla. El número total de mediciones no siempre baja al ' +
          'añadir observadores, pero el número de <b>sujetos</b> sí, y en estudios clínicos el sujeto es el ' +
          'recurso escaso.'
      };
    },
    texto: function (v, r) {
      return 'Tamaño de muestra. Dado que el objetivo del estudio es estimar la fiabilidad con una precisión ' +
        'determinada y no contrastar una hipótesis, el tamaño de muestra se calculó según la fórmula de Bonett ' +
        'para la estimación del coeficiente de correlación intraclase con amplitud de intervalo prefijada. Se ' +
        'asumió un coeficiente esperado de ' + v.rho + ', tomado de [referencia], ' + v.k +
        ' observador(es) independiente(s) por sujeto y una amplitud deseada del intervalo de confianza del 95 % ' +
        'de ' + v.w + '. El tamaño resultante fue de ' + T.num(r.n) + ' sujetos, equivalentes a ' +
        r.extra[0][1] + ' mediciones.' +
        '\n\nEl coeficiente se reportará especificando el modelo y la forma empleados conforme a las ' +
        'recomendaciones de Koo y Li [dos vías, efectos aleatorios o mixtos; acuerdo absoluto o consistencia; ' +
        'medición única o promedio], junto con su intervalo de confianza del 95 %.';
    },
    notas: [
      'Declare siempre el modelo de coeficiente de correlación intraclase: los distintos modelos dan valores diferentes sobre los mismos datos, y reportar el número sin el modelo hace el resultado no interpretable.',
      'No use el coeficiente de correlación de Pearson para evaluar concordancia: dos métodos pueden correlacionar perfectamente y diferir de forma sistemática. Para comparar métodos de medición corresponde el análisis de Bland y Altman con los límites de concordancia.',
      'Para kappa con más de dos categorías o con pesos, la equivalencia con el coeficiente de correlación intraclase no es directa y conviene recurrir a los procedimientos de Donner y Eliasziw.'
    ],
    cita: ['bonett', 'fleissCuzick', 'koo', 'donnerEliasziw', 'bland', 'landis'],
    citaNota: 'Bonett, Stat Med 2002, para la fórmula; Fleiss y Cuzick para la equivalencia kappa-coeficiente intraclase; Koo y Li para la elección del modelo.'
  });

  /* ---------------- SS-18 ---------------- */
  addSS({
    id: 'factorial', cod: 'SS-18', familia: 'Concordancia y fiabilidad',
    nombre: 'Análisis factorial y validación de escalas',
    disenos: 'Estudio instrumental: construcción, adaptación o validación de una escala',
    fundamento: [
      'El tamaño de muestra en estudios psicométricos no se dimensiona por potencia sino por la estabilidad de ' +
      'la estructura factorial. Lo que se busca es que las cargas factoriales y las correlaciones entre ítems se ' +
      'estimen con suficiente estabilidad para que la estructura se replique.',
      'Los criterios de uso corriente son razones de participantes por ítem. Comrey y Lee propusieron una escala ' +
      'orientativa en términos absolutos: 100 es pobre, 200 regular, 300 bueno, 500 muy bueno y 1000 excelente. ' +
      'La práctica actual combina ambos criterios y exige además un mínimo absoluto, porque una razón de diez ' +
      'por ítem aplicada a una escala de ocho ítems daría 80 participantes, cifra insuficiente para un análisis ' +
      'factorial estable.',
      'Lo que de verdad determina la estabilidad son las comunalidades y el número de ítems por factor. Con ' +
      'comunalidades altas, superiores a 0,60, y al menos tres o cuatro ítems bien definidos por factor, una ' +
      'muestra moderada basta. Con comunalidades bajas hacen falta varios cientos de participantes.'
    ],
    formula: '<i>n</i> = máx( razón · número de ítems ; mínimo absoluto )',
    terminos: [
      ['Razón por ítem', 'De 5 a 10 participantes por ítem como criterio corriente; 10 o más cuando se espera baja comunalidad.'],
      ['Mínimo absoluto', '200 para análisis factorial exploratorio; 300 cuando se busca una estructura estable y replicable; 200 por grupo si se evaluará invarianza de medición.'],
      ['Submuestra para test-retest', 'Entre 30 y 50 participantes reevaluados con un intervalo que permita estabilidad del constructo pero no recuerdo del instrumento, habitualmente de 2 a 4 semanas.'],
      ['Panel de jueces', 'De 5 a 10 expertos para validez de contenido, de cuyo acuerdo se derivan el índice de validez de contenido o el coeficiente V de Aiken.']
    ],
    params: [
      { id: 'items', lb: 'Número de ítems', def: 20, step: 1, min: 2 },
      { id: 'ratio', lb: 'Participantes por ítem', def: 10, step: 1, min: 3 },
      { id: 'min', lb: 'Mínimo absoluto', def: 300, step: 50, min: 50 },
      { id: 'grupos', lb: 'Grupos para invarianza', def: 1, step: 1, min: 1,
        hint: 'número de grupos a comparar; 1 si no se evalúa invarianza' },
      { id: 'L', lb: 'Cuestionarios inválidos', def: 0.10, step: 0.05, min: 0 }
    ],
    calc: function (v) {
      var porRatio = v.items * v.ratio;
      var base = Math.max(porRatio, v.min);
      var total = v.grupos > 1 ? Math.max(base, 200 * v.grupos) : base;
      var L = Math.min(Math.max(v.L, 0), 0.9);
      return {
        n: T.up(total / (1 - L)), lbl: 'Participantes a reclutar',
        extra: [['Por razón ítem', T.num(porRatio)], ['Mínimo absoluto', T.num(v.min)],
                ['Submuestra test-retest', '30 a 50']],
        sub: v.grupos > 1 ? 'Para evaluar invarianza de medición entre ' + v.grupos +
          ' grupos se requieren al menos 200 participantes por grupo.' :
          'Criterio determinante: ' + (porRatio >= v.min ? 'razón por ítem' : 'mínimo absoluto') + '.',
        tabla: { head: ['Razón por ítem', 'n por razón', 'n requerido'], rows: [5, 10, 15, 20].map(function (rr) {
          return [rr, T.num(v.items * rr), T.num(Math.max(v.items * rr, v.min))];
        })},
        interp: 'Si va a dividir la muestra para hacer análisis factorial exploratorio en una mitad y ' +
          'confirmatorio en la otra, duplique el requerimiento. Esa división es la práctica recomendable y casi ' +
          'nunca se presupuesta.'
      };
    },
    texto: function (v, r) {
      return 'Tamaño de muestra. Por tratarse de un estudio instrumental, el tamaño de muestra se determinó según ' +
        'los criterios de estabilidad de la estructura factorial y no por potencia estadística. Para una escala de ' +
        v.items + ' ítems se aplicó una razón de ' + v.ratio + ' participantes por ítem, junto con el mínimo ' +
        'absoluto de ' + v.min + ' participantes recomendado para obtener una solución factorial estable. ' +
        (v.grupos > 1 ? 'Dado que se evaluará la invarianza de medición entre ' + v.grupos +
          ' grupos, se consideró además un mínimo de 200 participantes por grupo. ' : '') +
        'El tamaño final fue de ' + T.num(r.n) + ' participantes' +
        (v.L > 0 ? ', previendo un ' + (v.L * 100).toFixed(0) + ' % de cuestionarios inválidos' : '') + '.' +
        '\n\nPara la evaluación de la estabilidad temporal se reevaluará una submuestra de [30 a 50] ' +
        'participantes tras un intervalo de [2 a 4] semanas. La validez de contenido se establecerá con un panel ' +
        'de [5 a 10] jueces expertos mediante [índice de validez de contenido o coeficiente V de Aiken].';
    },
    notas: [
      'El alfa de Cronbach crece con el número de ítems: un alfa alto en una escala larga no demuestra que los ítems midan un solo constructo. Reporte también el omega de McDonald y las correlaciones ítem-total corregidas.',
      'El alfa no es evidencia de validez. Un instrumento puede ser muy consistente y medir algo distinto de lo que se pretende.',
      'Si va a usar modelos de ecuaciones estructurales, los requerimientos son mayores y dependen del número de parámetros a estimar: véase Kline.'
    ],
    cita: ['boateng', 'comrey', 'streiner', 'kline', 'mokkink'],
    citaNota: 'Boateng y colaboradores, Front Public Health 2018; Comrey y Lee para la escala de adecuación de la muestra.'
  });
})();
