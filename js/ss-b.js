/* ============================================================
   CALCULADORAS SS-6 a SS-9 · Diseños observacionales analíticos
   ============================================================ */
(function () {
  'use strict';
  var fr = SSFX.fr, sq = SSFX.sq, z = SSFX.z;
  var P_ALFA = SSP.P_ALFA, P_POT = SSP.P_POT;

  function p2 (p0, or_) { return (p0 * or_) / (1 + p0 * (or_ - 1)); }

  /* ---------------- SS-6 ---------------- */
  addSS({
    id: 'cc', cod: 'SS-6', familia: 'Observacional analítico',
    nombre: 'Casos y controles no apareados, con razón de controles por caso',
    disenos: 'Casos y controles poblacional, hospitalario o anidado',
    fundamento: [
      'En un estudio de casos y controles la hipótesis se formula sobre la razón de momios, pero la fórmula ' +
      'opera sobre proporciones de exposición. El puente entre ambas es algebraico: si se conoce la prevalencia ' +
      'de exposición entre los controles y la razón de momios que se desea detectar, queda determinada la ' +
      'prevalencia de exposición esperada entre los casos.',
      'Esa conversión es el paso que más se omite y el que el revisor verifica. Si usted declara que espera una ' +
      'razón de momios de 2,5 con una exposición del 20 % en los controles, entonces la exposición esperada entre ' +
      'los casos es del 38,5 %, y esa es la diferencia de proporciones que la fórmula va a dimensionar.',
      'La razón de controles por caso <i>k</i> es la palanca propia de este diseño. Cuando los casos son escasos ' +
      'y los controles abundantes, aumentar <i>k</i> recupera potencia sin necesidad de más casos. El rendimiento ' +
      'se agota rápido: pasar de uno a dos controles por caso recorta sensiblemente el número de casos ' +
      'necesarios, y más allá de cuatro la ganancia es marginal.'
    ],
    hipotesis: 'H<sub>0</sub>: razón de momios = 1 frente a H<sub>1</sub>: razón de momios ≠ 1, con la magnitud ' +
      'declarada como mínimo de interés.',
    formula: '<i>p</i><sub>1</sub> = ' + fr('<i>p</i><sub>0</sub> · OR', '1 + <i>p</i><sub>0</sub>(OR − 1)') +
      '<br><br><i>n</i><sub>casos</sub> = ' + fr(
      '[ ' + z('1−α/2') + ' ' + sq('<i>p̄q̄</i>(1 + 1/<i>k</i>)') + ' + ' + z('1−β') + ' ' +
      sq('<i>p</i><sub>1</sub><i>q</i><sub>1</sub> + <i>p</i><sub>0</sub><i>q</i><sub>0</sub>/<i>k</i>') + ' ]<sup>2</sup>',
      '(<i>p</i><sub>1</sub> − <i>p</i><sub>0</sub>)<sup>2</sup>'),
    terminos: [
      ['<i>p</i><sub>0</sub>', 'Prevalencia de la exposición entre los controles. Es el dato que debe buscarse en la literatura o en la población base de la que saldrán los controles. No es la prevalencia del desenlace.'],
      ['OR', 'Razón de momios que se desea detectar. Debe justificarse clínicamente, no elegirse para que el número resulte cómodo.'],
      ['<i>p</i><sub>1</sub>', 'Prevalencia de exposición esperada entre los casos, derivada de p₀ y OR mediante la primera ecuación.'],
      ['<i>k</i>', 'Número de controles por caso. El número total de participantes es n<sub>casos</sub> · (1 + k).'],
      ['<i>p̄</i>', 'Prevalencia de exposición promedio ponderada: (p₁ + k·p₀)/(1 + k).']
    ],
    params: [
      P_ALFA, P_POT,
      { id: 'p0', lb: 'Exposición en controles p₀', def: 0.20, step: 0.01, min: 0.001,
        hint: 'prevalencia de la exposición en la población base' },
      { id: 'or', lb: 'Razón de momios a detectar', def: 2.5, step: 0.1, min: 0.01 },
      { id: 'k', lb: 'Controles por caso k', def: 1, step: 1, min: 0.25 },
      { id: 'L', lb: 'No participación o datos faltantes', def: 0.10, step: 0.05, min: 0 }
    ],
    calc: function (v) {
      if (v.p0 <= 0 || v.p0 >= 1) return { error: 'La exposición en controles debe estar entre 0 y 1.' };
      if (v.or <= 0 || Math.abs(v.or - 1) < 1e-6) return { error: 'La razón de momios debe ser positiva y distinta de 1.' };
      var p1 = p2(v.p0, v.or);
      if (p1 <= 0 || p1 >= 1) return { error: 'La combinación de p₀ y razón de momios produce una proporción fuera de rango.' };
      var za = T.qnorm(1 - v.alfa / 2), zb = T.qnorm(v.pot), k = v.k;
      var pb = (p1 + k * v.p0) / (1 + k);
      var dif = Math.abs(p1 - v.p0);
      var A = za * Math.sqrt(pb * (1 - pb) * (1 + 1 / k));
      var B = zb * Math.sqrt(p1 * (1 - p1) + v.p0 * (1 - v.p0) / k);
      var nc = Math.pow(A + B, 2) / (dif * dif);
      var L = Math.min(Math.max(v.L, 0), 0.9);
      var casos = T.up(nc / (1 - L)), ctrl = T.up(k * nc / (1 - L));
      var sens = [1, 2, 3, 4, 5].map(function (kk) {
        var pbb = (p1 + kk * v.p0) / (1 + kk);
        var nn = Math.pow(za * Math.sqrt(pbb * (1 - pbb) * (1 + 1 / kk)) +
          zb * Math.sqrt(p1 * (1 - p1) + v.p0 * (1 - v.p0) / kk), 2) / (dif * dif);
        return [kk + ':1', T.num(T.up(nn)), T.num(T.up(kk * nn)), T.num(T.up(nn * (1 + kk)))];
      });
      return {
        n: casos + ctrl, lbl: 'Total de participantes',
        extra: [['Casos', T.num(casos)], ['Controles', T.num(ctrl)],
                ['Exposición esperada en casos', (p1 * 100).toFixed(1) + ' %']],
        sub: 'Con una exposición del ' + (v.p0 * 100).toFixed(1) + ' % entre los controles y una razón de momios ' +
          'de ' + v.or + ', la exposición esperada entre los casos es del ' + (p1 * 100).toFixed(1) +
          ' %: una diferencia de ' + (dif * 100).toFixed(1) + ' puntos porcentuales.',
        tabla: { head: ['Controles por caso', 'Casos', 'Controles', 'Total'], rows: sens },
        interp: 'Lea la tabla de izquierda a derecha para decidir la razón de controles. Si su limitación son los ' +
          'casos disponibles, aumentar <i>k</i> es la forma de alcanzar la potencia sin esperar más casos. Si la ' +
          'limitación es el costo de medir la exposición, conviene <i>k</i> = 1 porque minimiza el total.'
      };
    },
    texto: function (v, r) {
      var p1 = p2(v.p0, v.or);
      var za = T.qnorm(1 - v.alfa / 2), zb = T.qnorm(v.pot);
      return 'Tamaño de muestra. El tamaño de muestra se calculó según la fórmula para estudios de casos y ' +
        'controles no apareados propuesta por Schlesselman, con una razón de ' + v.k + ' control(es) por caso. Se ' +
        'asumió una prevalencia de exposición a [exposición] del ' + (v.p0 * 100).toFixed(1) +
        ' % entre los controles, valor tomado de [referencia], y se estableció como magnitud mínima de interés una ' +
        'razón de momios de ' + v.or + ', lo que implica una prevalencia de exposición esperada del ' +
        (p1 * 100).toFixed(1) + ' % entre los casos. Con un nivel de significación bilateral de ' + v.alfa +
        ' (Z = ' + za.toFixed(2) + ') y una potencia del ' + (v.pot * 100).toFixed(0) + ' % (Z = ' + zb.toFixed(2) +
        '), se requirieron ' + T.num(parseInt(r.extra[0][1].replace(/\s/g, ''), 10)) + ' casos y ' +
        T.num(parseInt(r.extra[1][1].replace(/\s/g, ''), 10)) + ' controles' +
        (v.L > 0 ? ', cifras que incluyen una previsión del ' + (v.L * 100).toFixed(0) +
        ' % por no participación o información incompleta' : '') + ', para un total de ' + T.num(r.n) + ' participantes.' +
        '\n\nLa razón de ' + v.k + ' control(es) por caso se adoptó porque [justificación: los casos disponibles en ' +
        'el periodo son limitados y el incremento de controles permite alcanzar la potencia requerida sin extender ' +
        'el reclutamiento / el costo de medir la exposición hace preferible la asignación equilibrada].';
    },
    notas: [
      'La prevalencia que entra en la fórmula es la de la <b>exposición</b>, no la del desenlace. Confundirlas es el error más frecuente en este cálculo.',
      'Si el estudio es apareado, esta fórmula no corresponde: use SS-6b, que opera sobre los pares discordantes.',
      'Si va a examinar varias exposiciones, dimensione para la de menor prevalencia, que es la que más participantes exige.',
      'Con exposiciones muy raras (menos del 5 % en controles), el número de casos crece de forma abrupta y conviene replantear el diseño hacia un caso-control anidado en una cohorte grande.'
    ],
    cita: ['schlesselman', 'lwanga', 'woodward'],
    citaNota: 'Schlesselman, capítulo 6, páginas 144 a 170; Lwanga y Lemeshow, sección 7.'
  });

  /* ---------------- SS-6b ---------------- */
  addSS({
    id: 'ccpar', cod: 'SS-6b', familia: 'Observacional analítico',
    nombre: 'Casos y controles apareados, o datos pareados en general',
    disenos: 'Casos y controles con apareamiento 1:1 · Mediciones antes y después en el mismo sujeto',
    fundamento: [
      'Cuando cada caso tiene su propio control apareado, los pares en que ambos miembros comparten la misma ' +
      'condición de exposición no aportan información sobre la asociación. Toda la información está en los ' +
      '<b>pares discordantes</b>, aquellos en que uno estuvo expuesto y el otro no.',
      'De ahí que el cálculo no se haga sobre el número de personas sino sobre el número de pares, y que exija un ' +
      'parámetro adicional: la proporción esperada de pares discordantes. Bajo la hipótesis alterna, entre los ' +
      'pares discordantes la probabilidad de que el expuesto sea el caso es OR/(1 + OR).',
      'La misma lógica gobierna el contraste de dos proporciones en el mismo grupo antes y después, que se analiza ' +
      'con la prueba de McNemar. El cálculo es el mismo.'
    ],
    hipotesis: 'H<sub>0</sub>: la probabilidad de que el expuesto sea el caso entre los pares discordantes es 0,5 ' +
      '(OR = 1), frente a H<sub>1</sub>: esa probabilidad es π = OR/(1 + OR).',
    formula: '<i>π</i> = ' + fr('OR', '1 + OR') + '&nbsp;&nbsp;&nbsp;&nbsp;' +
      '<i>m</i> = ' + fr('[ ' + z('1−α/2') + '/2 + ' + z('1−β') + ' ' + sq('<i>π</i>(1 − <i>π</i>)') + ' ]<sup>2</sup>',
      '(<i>π</i> − 0,5)<sup>2</sup>') +
      '<br><br><i>n</i><sub>pares</sub> = ' + fr('<i>m</i>', '<i>p</i><sub>disc</sub>'),
    terminos: [
      ['<i>m</i>', 'Número de pares discordantes necesarios.'],
      ['<i>p</i><sub>disc</sub>', 'Proporción esperada de pares discordantes sobre el total de pares. Se estima a partir de la prevalencia de exposición y de la correlación de la exposición dentro del par. Con apareamiento por variables fuertemente asociadas a la exposición, la discordancia baja y el número de pares sube.'],
      ['<i>π</i>', 'Probabilidad de que, en un par discordante, el expuesto sea el caso. Es la traducción de la razón de momios al lenguaje de los pares.'],
      ['<i>n</i><sub>pares</sub>', 'Número de pares a reclutar. El número de personas es el doble en un apareamiento 1:1.']
    ],
    params: [
      P_ALFA, P_POT,
      { id: 'or', lb: 'Razón de momios a detectar', def: 2.5, step: 0.1, min: 0.01 },
      { id: 'pd', lb: 'Proporción de pares discordantes', def: 0.30, step: 0.05, min: 0.01,
        hint: 'de un piloto o de estudios similares; a menor discordancia, más pares' },
      { id: 'L', lb: 'Pares perdidos o incompletos', def: 0.10, step: 0.05, min: 0 }
    ],
    calc: function (v) {
      if (v.or <= 0 || Math.abs(v.or - 1) < 1e-6) return { error: 'La razón de momios debe ser positiva y distinta de 1.' };
      if (v.pd <= 0 || v.pd > 1) return { error: 'La proporción de pares discordantes debe estar entre 0 y 1.' };
      var za = T.qnorm(1 - v.alfa / 2), zb = T.qnorm(v.pot);
      var pi = v.or / (1 + v.or);
      var m = Math.pow(za / 2 + zb * Math.sqrt(pi * (1 - pi)), 2) / Math.pow(pi - 0.5, 2);
      var np = m / v.pd;
      var L = Math.min(Math.max(v.L, 0), 0.9);
      var npr = T.up(np / (1 - L));
      var sens = [0.15, 0.25, 0.35, 0.5].map(function (pd) {
        return [(pd * 100).toFixed(0) + ' %', T.num(T.up(m / pd)), T.num(T.up(2 * m / pd))];
      });
      return {
        n: npr, lbl: 'Pares a reclutar',
        extra: [['Pares discordantes requeridos', T.num(T.up(m))],
                ['Personas (apareamiento 1:1)', T.num(2 * npr)],
                ['π', pi.toFixed(3)]],
        sub: 'El análisis previsto es regresión logística condicional o prueba de McNemar, que utilizan únicamente ' +
          'los pares discordantes.',
        tabla: { head: ['Discordancia esperada', 'Pares', 'Personas'], rows: sens },
        interp: 'Observe en la tabla cómo el número de pares depende críticamente de la discordancia. Aparear por ' +
          'variables muy asociadas a la exposición reduce la discordancia y encarece el estudio: ese es el costo ' +
          'estadístico del sobreapareamiento, además de que la variable de apareamiento deja de ser estimable.'
      };
    },
    texto: function (v, r) {
      var pi = v.or / (1 + v.or);
      return 'Tamaño de muestra. Por tratarse de un diseño apareado, el tamaño de muestra se calculó sobre los ' +
        'pares discordantes, según la aproximación para datos pareados de Connor y los procedimientos para ' +
        'casos y controles apareados de Schlesselman y de Dupont. Se estableció como magnitud mínima de interés ' +
        'una razón de momios de ' + v.or + ', lo que corresponde a una probabilidad de ' + pi.toFixed(2) +
        ' de que el miembro expuesto del par discordante sea el caso. Se asumió una proporción de pares ' +
        'discordantes del ' + (v.pd * 100).toFixed(0) + ' %, estimada a partir de [piloto o referencia]. Con un ' +
        'nivel de significación bilateral de ' + v.alfa + ' y una potencia del ' + (v.pot * 100).toFixed(0) +
        ' %, se requirieron ' + T.num(r.n) + ' pares' +
        (v.L > 0 ? ', previendo un ' + (v.L * 100).toFixed(0) + ' % de pares incompletos' : '') +
        ', equivalentes a ' + T.num(2 * r.n) + ' participantes. El análisis se realizará mediante regresión ' +
        'logística condicional, que preserva la estructura de apareamiento.';
    },
    notas: [
      'Las variables usadas para aparear no pueden evaluarse como factores de riesgo en el análisis: quedan controladas por diseño y su efecto ya no es estimable.',
      'No se aparea por variables que puedan ser mediadoras de la relación entre exposición y desenlace: eso bloquea parte del efecto que se quiere estimar.',
      'Si el apareamiento es de varios controles por caso, la fórmula cambia y conviene usar el procedimiento de Dupont, que incorpora la correlación de la exposición dentro del conjunto apareado.'
    ],
    cita: ['connor', 'dupont', 'schlesselman'],
    citaNota: 'Connor, Biometrics 1987; Dupont, Biometrics 1988; Schlesselman, capítulo 6.'
  });

  /* ---------------- SS-7 ---------------- */
  addSS({
    id: 'cohorte', cod: 'SS-7', familia: 'Observacional analítico',
    nombre: 'Cohortes con riesgo relativo esperado',
    disenos: 'Cohorte prospectiva o retrospectiva con seguimiento completo',
    fundamento: [
      'En una cohorte la hipótesis se formula sobre el riesgo relativo. La fórmula es la de dos proporciones, ' +
      'pero el puente aquí es más simple que en casos y controles: la incidencia esperada entre los expuestos es ' +
      'el producto de la incidencia entre los no expuestos por el riesgo relativo.',
      'El parámetro que suele ser difícil de obtener es la incidencia en los no expuestos durante el periodo de ' +
      'seguimiento previsto. Conviene buscarla en registros de la propia institución, porque la incidencia de un ' +
      'desenlace depende mucho del escenario, y una cifra tomada de otro país puede producir un tamaño de muestra ' +
      'desviado por un factor de dos o tres.',
      'La razón de expuestos a no expuestos no la fija el investigador en una cohorte observacional: la fija la ' +
      'realidad. Si la exposición es poco frecuente, el grupo expuesto será pequeño y el tamaño total deberá ' +
      'crecer para que ese grupo alcance el número necesario.'
    ],
    hipotesis: 'H<sub>0</sub>: riesgo relativo = 1 frente a H<sub>1</sub>: riesgo relativo ≠ 1.',
    formula: '<i>p</i><sub>1</sub> = RR · <i>p</i><sub>0</sub> &nbsp;&nbsp;&nbsp; <i>n</i><sub>expuestos</sub> = ' + fr(
      '[ ' + z('1−α/2') + ' ' + sq('<i>p̄q̄</i>(1 + 1/<i>k</i>)') + ' + ' + z('1−β') + ' ' +
      sq('<i>p</i><sub>1</sub><i>q</i><sub>1</sub> + <i>p</i><sub>0</sub><i>q</i><sub>0</sub>/<i>k</i>') + ' ]<sup>2</sup>',
      '(<i>p</i><sub>1</sub> − <i>p</i><sub>0</sub>)<sup>2</sup>'),
    terminos: [
      ['<i>p</i><sub>0</sub>', 'Incidencia acumulada del desenlace entre los no expuestos durante el periodo de seguimiento previsto. Depende del plazo: no es lo mismo la incidencia a 1 año que a 5.'],
      ['RR', 'Riesgo relativo que se desea detectar, declarado como magnitud mínima de interés.'],
      ['<i>k</i>', 'Número de no expuestos por cada expuesto, determinado por la prevalencia de la exposición en la población disponible.'],
      ['Restricción', 'El producto RR · p₀ debe ser menor que 1. Si lo excede, la combinación de incidencia basal y riesgo relativo es imposible y hay que revisar los supuestos.']
    ],
    params: [
      P_ALFA, P_POT,
      { id: 'p0', lb: 'Incidencia en no expuestos p₀', def: 0.10, step: 0.01, min: 0.0001,
        hint: 'durante el periodo de seguimiento completo' },
      { id: 'rr', lb: 'Riesgo relativo a detectar', def: 2.0, step: 0.1, min: 0.01 },
      { id: 'k', lb: 'No expuestos por expuesto k', def: 1, step: 0.5, min: 0.1 },
      { id: 'L', lb: 'Pérdidas de seguimiento', def: 0.15, step: 0.05, min: 0 }
    ],
    calc: function (v) {
      if (v.p0 <= 0 || v.p0 >= 1) return { error: 'La incidencia en no expuestos debe estar entre 0 y 1.' };
      var p1 = v.rr * v.p0;
      if (p1 >= 1) return { error: 'RR · p₀ es mayor o igual a 1: la combinación no es posible. Revise la incidencia basal o el riesgo relativo.' };
      if (Math.abs(p1 - v.p0) < 1e-9) return { error: 'El riesgo relativo no puede ser 1.' };
      var za = T.qnorm(1 - v.alfa / 2), zb = T.qnorm(v.pot), k = v.k;
      var pb = (p1 + k * v.p0) / (1 + k), dif = Math.abs(p1 - v.p0);
      var n1 = Math.pow(za * Math.sqrt(pb * (1 - pb) * (1 + 1 / k)) +
        zb * Math.sqrt(p1 * (1 - p1) + v.p0 * (1 - v.p0) / k), 2) / (dif * dif);
      var L = Math.min(Math.max(v.L, 0), 0.9);
      var e = T.up(n1 / (1 - L)), ne = T.up(k * n1 / (1 - L));
      var ev = Math.round(n1 * p1 + k * n1 * v.p0);
      var sens = [1.5, 2.0, 2.5, 3.0].map(function (rr) {
        var pp1 = Math.min(rr * v.p0, 0.999);
        var pbb = (pp1 + k * v.p0) / (1 + k);
        var nn = Math.pow(za * Math.sqrt(pbb * (1 - pbb) * (1 + 1 / k)) +
          zb * Math.sqrt(pp1 * (1 - pp1) + v.p0 * (1 - v.p0) / k), 2) / Math.pow(pp1 - v.p0, 2);
        return [rr.toFixed(1), T.num(T.up(nn)), T.num(T.up(nn * (1 + k)))];
      });
      return {
        n: e + ne, lbl: 'Total de la cohorte',
        extra: [['Expuestos', T.num(e)], ['No expuestos', T.num(ne)],
                ['Incidencia esperada en expuestos', (p1 * 100).toFixed(1) + ' %'],
                ['Eventos esperados', T.num(ev)]],
        sub: 'Incidencia de ' + (v.p0 * 100).toFixed(1) + ' % en no expuestos y ' + (p1 * 100).toFixed(1) +
          ' % en expuestos, para un riesgo relativo de ' + v.rr + '.',
        tabla: { head: ['Riesgo relativo', 'Expuestos', 'Total'], rows: sens },
        interp: 'Verifique el número de eventos esperados: <b>' + T.num(ev) + '</b>. Si más adelante va a ajustar ' +
          'por confusores en un modelo multivariado, necesita al menos diez eventos por cada variable del modelo ' +
          '(SS-14). Un estudio con suficiente tamaño pero pocos eventos no puede sostener el ajuste que su ' +
          'protocolo promete.'
      };
    },
    texto: function (v, r) {
      var p1 = v.rr * v.p0;
      return 'Tamaño de muestra. El tamaño de muestra se calculó para contrastar la hipótesis de un riesgo ' +
        'relativo distinto de la unidad, según la fórmula para estudios de cohortes de Lwanga y Lemeshow. Se ' +
        'asumió una incidencia acumulada de [desenlace] del ' + (v.p0 * 100).toFixed(1) +
        ' % entre los no expuestos durante [periodo de seguimiento], valor obtenido de [referencia o registros ' +
        'institucionales], y se estableció como magnitud mínima de interés un riesgo relativo de ' + v.rr +
        ', lo que corresponde a una incidencia esperada del ' + (p1 * 100).toFixed(1) + ' % entre los expuestos. ' +
        'Con un nivel de significación bilateral de ' + v.alfa + ', una potencia del ' + (v.pot * 100).toFixed(0) +
        ' % y una razón de ' + v.k + ' no expuesto(s) por expuesto, se requirieron ' +
        T.num(parseInt(r.extra[0][1].replace(/\s/g, ''), 10)) + ' expuestos y ' +
        T.num(parseInt(r.extra[1][1].replace(/\s/g, ''), 10)) + ' no expuestos' +
        (v.L > 0 ? ', con previsión de pérdidas de seguimiento del ' + (v.L * 100).toFixed(0) + ' %' : '') +
        ', para una cohorte total de ' + T.num(r.n) + ' participantes y aproximadamente ' +
        r.extra[3][1] + ' eventos esperados.';
    },
    notas: [
      'Si el seguimiento es de duración variable entre participantes, o hay censura, el escenario correcto es el de tasas de incidencia (SS-8) o el de supervivencia (SS-12), no este.',
      'La incidencia basal debe corresponder al mismo plazo que su seguimiento. Usar una incidencia a 5 años para un seguimiento de 1 año multiplica el tamaño requerido sin razón.',
      'Verifique siempre que el número de eventos esperados sostenga el modelo multivariado que planea.'
    ],
    cita: ['lwanga', 'woodward', 'rothman'],
    citaNota: 'Lwanga y Lemeshow, sección 8; Woodward, sección 8.5.'
  });

  /* ---------------- SS-8 ---------------- */
  addSS({
    id: 'tasas', cod: 'SS-8', familia: 'Observacional analítico',
    nombre: 'Comparación de dos tasas de incidencia (personas-tiempo)',
    disenos: 'Cohorte con seguimiento variable · Estudios de incidencia · Desenlaces recurrentes',
    fundamento: [
      'Cuando los participantes aportan tiempos de observación distintos, la medida natural no es la proporción ' +
      'sino la tasa: eventos por persona-tiempo. Una cohorte en la que algunos se siguen cinco años y otros seis ' +
      'meses no puede dimensionarse con incidencias acumuladas, porque la incidencia acumulada supone el mismo ' +
      'plazo para todos.',
      'El modelo subyacente es de Poisson: el número de eventos se distribuye como un conteo cuya media es el ' +
      'producto de la tasa por el tiempo de observación. La fórmula dimensiona el número de participantes dado el ' +
      'tiempo medio de observación previsto por participante.'
    ],
    hipotesis: 'H<sub>0</sub>: λ<sub>1</sub> = λ<sub>2</sub> frente a H<sub>1</sub>: λ<sub>1</sub> ≠ λ<sub>2</sub>, ' +
      'donde λ es la tasa de incidencia por persona-tiempo.',
    formula: '<i>n</i><sub>por grupo</sub> = ' + fr(
      '(' + z('1−α/2') + ' ' + sq('2<i>λ̄</i>') + ' + ' + z('1−β') + ' ' +
      sq('<i>λ</i><sub>1</sub> + <i>λ</i><sub>2</sub>') + ')<sup>2</sup>',
      '(<i>λ</i><sub>1</sub> − <i>λ</i><sub>2</sub>)<sup>2</sup> · <i>T</i>'),
    terminos: [
      ['<i>λ</i><sub>1</sub>, <i>λ</i><sub>2</sub>', 'Tasas de incidencia esperadas en cada grupo, expresadas en eventos por persona-año (o por 100 personas-año, manteniendo coherencia de unidades con T).'],
      ['<i>λ̄</i>', 'Promedio de las dos tasas.'],
      ['<i>T</i>', 'Tiempo medio de observación por participante, en las mismas unidades de tiempo de las tasas. Si el seguimiento previsto es de 3 años en promedio, T = 3.'],
      ['Personas-tiempo total', 'n · T por grupo. Es la cantidad que realmente determina la potencia: puede alcanzarse con muchos participantes seguidos poco tiempo o con pocos seguidos mucho tiempo.']
    ],
    params: [
      P_ALFA, P_POT,
      { id: 'l1', lb: 'Tasa en el grupo de referencia λ₁', def: 0.05, step: 0.005, min: 0.00001,
        hint: 'eventos por persona-año' },
      { id: 'l2', lb: 'Tasa esperada en el otro grupo λ₂', def: 0.025, step: 0.005, min: 0.00001 },
      { id: 'tt', lb: 'Tiempo medio de observación T', def: 3, step: 0.5, min: 0.01, hint: 'en años' },
      { id: 'L', lb: 'Pérdidas', def: 0.10, step: 0.05, min: 0 }
    ],
    calc: function (v) {
      if (v.l1 <= 0 || v.l2 <= 0) return { error: 'Las tasas deben ser mayores que 0.' };
      if (Math.abs(v.l1 - v.l2) < 1e-12) return { error: 'Las tasas no pueden ser iguales.' };
      if (v.tt <= 0) return { error: 'El tiempo de observación debe ser mayor que 0.' };
      var za = T.qnorm(1 - v.alfa / 2), zb = T.qnorm(v.pot);
      var lb = (v.l1 + v.l2) / 2;
      var n = Math.pow(za * Math.sqrt(2 * lb) + zb * Math.sqrt(v.l1 + v.l2), 2) /
        (Math.pow(v.l1 - v.l2, 2) * v.tt);
      var L = Math.min(Math.max(v.L, 0), 0.9);
      var ng = T.up(n / (1 - L));
      var pt = n * v.tt;
      var ev = Math.round(n * v.tt * v.l1 + n * v.tt * v.l2);
      var sens = [1, 2, 3, 5].map(function (tt) {
        var nn = Math.pow(za * Math.sqrt(2 * lb) + zb * Math.sqrt(v.l1 + v.l2), 2) /
          (Math.pow(v.l1 - v.l2, 2) * tt);
        return [tt + ' año(s)', T.num(T.up(nn)), T.num(T.up(2 * nn)), T.num(Math.round(nn * tt))];
      });
      return {
        n: 2 * ng, lbl: 'Total a reclutar',
        extra: [['Por grupo', T.num(ng)],
                ['Personas-año por grupo', T.num(Math.round(pt))],
                ['Razón de tasas', (v.l2 / v.l1).toFixed(2)],
                ['Eventos esperados', T.num(ev)]],
        sub: 'Se requieren alrededor de ' + T.num(Math.round(pt)) + ' personas-año por grupo. ' +
          'Ese total puede conseguirse con más participantes y menos tiempo, o al contrario.',
        tabla: { head: ['Seguimiento medio', 'Por grupo', 'Total', 'Personas-año por grupo'], rows: sens },
        interp: 'La tabla muestra el intercambio entre número de participantes y duración del seguimiento. En un ' +
          'estudio con registros ya acumulados, extender la ventana temporal hacia atrás suele ser más barato que ' +
          'ampliar el número de participantes.'
      };
    },
    texto: function (v, r) {
      return 'Tamaño de muestra. Dado que el seguimiento fue de duración variable entre participantes, el tamaño ' +
        'de muestra se calculó sobre tasas de incidencia por persona-tiempo bajo un modelo de Poisson. Se ' +
        'asumieron tasas de ' + v.l1 + ' y ' + v.l2 + ' eventos por persona-año en los grupos de [referencia] y ' +
        '[comparación] respectivamente, lo que corresponde a una razón de tasas de ' + (v.l2 / v.l1).toFixed(2) +
        ', con un tiempo medio de observación previsto de ' + v.tt + ' años por participante. Con un nivel de ' +
        'significación bilateral de ' + v.alfa + ' y una potencia del ' + (v.pot * 100).toFixed(0) +
        ' %, se requirieron ' + r.extra[0][1] + ' participantes por grupo, equivalentes a aproximadamente ' +
        r.extra[1][1] + ' personas-año por grupo y a ' + r.extra[3][1] + ' eventos en total.';
    },
    notas: [
      'Mantenga la coherencia de unidades: si las tasas están por 1000 personas-año, el tiempo también debe expresarse en esa escala.',
      'Si los eventos pueden repetirse en el mismo participante, el modelo debe contemplar la sobredispersión y el tamaño requerido aumenta.',
      'Para desenlaces de tiempo al evento con censura y análisis por modelo de Cox, el escenario correcto es SS-12.'
    ],
    cita: ['machin', 'rothman', 'woodward'],
    citaNota: 'Machin y colaboradores; Rothman para la definición de tasas y personas-tiempo.'
  });

  /* ---------------- SS-9 ---------------- */
  addSS({
    id: 'corr', cod: 'SS-9', familia: 'Observacional analítico',
    nombre: 'Coeficiente de correlación',
    disenos: 'Transversal correlacional · Estudios de validez concurrente · Estudios ecológicos',
    fundamento: [
      'La distribución del coeficiente de correlación muestral no es normal, sobre todo cuando el valor ' +
      'poblacional se acerca a 1. La transformación de Fisher convierte <i>r</i> en una cantidad cuya ' +
      'distribución sí es aproximadamente normal, con error estándar que depende solo del tamaño de muestra. ' +
      'Sobre esa transformación se construye la fórmula.',
      'El uso correcto de este escenario es limitado y conviene saberlo antes de aplicarlo. Si la pregunta es ' +
      'de asociación entre una exposición y un desenlace, la correlación no es la medida adecuada, y el ' +
      'dimensionamiento debe hacerse sobre la medida de efecto que corresponde al diseño. La correlación es ' +
      'apropiada cuando ambas variables son numéricas, ninguna tiene el papel de desenlace y lo que interesa es ' +
      'el grado de covariación lineal, o cuando se evalúa validez concurrente entre dos instrumentos.'
    ],
    hipotesis: 'H<sub>0</sub>: ρ = 0 frente a H<sub>1</sub>: ρ = valor declarado.',
    formula: '<i>C</i> = 0,5 · ln ' + fr('1 + <i>r</i>', '1 − <i>r</i>') + '&nbsp;&nbsp;&nbsp;&nbsp;' +
      '<i>n</i> = ' + fr('(' + z('1−α/2') + ' + ' + z('1−β') + ')<sup>2</sup>', '<i>C</i><sup>2</sup>') + ' + 3',
    terminos: [
      ['<i>r</i>', 'Coeficiente de correlación que se espera encontrar, o el mínimo que se considera relevante. Conviene recordar que r² es la proporción de varianza compartida: una correlación de 0,30 explica el 9 % de la varianza.'],
      ['<i>C</i>', 'Transformación z de Fisher del coeficiente esperado.'],
      ['El término +3', 'Corrección por el sesgo de la transformación en muestras finitas.']
    ],
    params: [
      P_ALFA, P_POT,
      { id: 'r', lb: 'Correlación esperada r', def: 0.30, step: 0.05, min: 0.001,
        hint: 'referencias de Cohen: 0,10 pequeña; 0,30 mediana; 0,50 grande' },
      { id: 'L', lb: 'Datos incompletos previstos', def: 0.10, step: 0.05, min: 0 }
    ],
    calc: function (v) {
      var r = Math.abs(v.r);
      if (r <= 0 || r >= 1) return { error: 'La correlación esperada debe estar entre 0 y 1.' };
      var za = T.qnorm(1 - v.alfa / 2), zb = T.qnorm(v.pot);
      var C = 0.5 * Math.log((1 + r) / (1 - r));
      var n = Math.pow(za + zb, 2) / (C * C) + 3;
      var L = Math.min(Math.max(v.L, 0), 0.9);
      var sens = [0.10, 0.20, 0.30, 0.40, 0.50].map(function (rr) {
        var cc = 0.5 * Math.log((1 + rr) / (1 - rr));
        return [rr.toFixed(2), (rr * rr * 100).toFixed(1) + ' %', T.num(T.up(Math.pow(za + zb, 2) / (cc * cc) + 3))];
      });
      return {
        n: T.up(n / (1 - L)), lbl: 'Participantes a reclutar',
        extra: [['Sin ajuste por datos faltantes', T.num(T.up(n))],
                ['Varianza compartida r²', (r * r * 100).toFixed(1) + ' %']],
        sub: 'Dimensionado para detectar una correlación de ' + r.toFixed(2) + ' como distinta de cero.',
        tabla: { head: ['r esperada', 'Varianza compartida', 'n requerido'], rows: sens },
        interp: 'Observe la segunda columna de la tabla antes de decidir. Una correlación de 0,20 es detectable ' +
          'con unos 190 participantes, pero explica el 4 % de la varianza. Dimensionar para detectar correlaciones ' +
          'triviales produce hallazgos estadísticamente significativos y clínicamente irrelevantes, que es ' +
          'exactamente el patrón que los revisores señalan en los estudios correlacionales.'
      };
    },
    texto: function (v, r) {
      return 'Tamaño de muestra. El tamaño de muestra se calculó para detectar un coeficiente de correlación de ' +
        Math.abs(v.r).toFixed(2) + ' como significativamente distinto de cero, mediante la transformación z de ' +
        'Fisher. La magnitud esperada se tomó de [referencia] y corresponde a una varianza compartida del ' +
        (v.r * v.r * 100).toFixed(1) + ' % entre ambas variables. Con un nivel de significación bilateral de ' +
        v.alfa + ' y una potencia del ' + (v.pot * 100).toFixed(0) + ' %, se requirieron ' + T.num(r.n) +
        ' participantes' + (v.L > 0 ? ', cifra que incorpora una previsión del ' + (v.L * 100).toFixed(0) +
        ' % de registros incompletos' : '') + '.';
    },
    notas: [
      'Si una de las variables es el desenlace y la otra la exposición, la pregunta es de asociación y no de correlación: dimensione con la medida de efecto del diseño y no con r.',
      'Para correlación de Spearman, añada aproximadamente un 10 % al tamaño obtenido.',
      'Si el objetivo es estimar r con precisión y no contrastarlo contra cero, dimensione por amplitud del intervalo de confianza, que exige más participantes que el contraste.'
    ],
    cita: ['hulley', 'cohen', 'mukaka'],
    citaNota: 'Hulley y colaboradores, capítulo 6; Mukaka para la interpretación y el abuso del coeficiente.'
  });
})();
