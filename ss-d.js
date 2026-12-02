/* ============================================================
   CALCULADORAS SS-11 a SS-13 y SS-19 a SS-22
   No inferioridad, equivalencia, supervivencia, conglomerados,
   diseño cruzado, contraste de una muestra y escenarios sin fórmula
   ============================================================ */
(function () {
  'use strict';
  var fr = SSFX.fr, sq = SSFX.sq, z = SSFX.z;
  var P_ALFA = SSP.P_ALFA, P_POT = SSP.P_POT;

  /* ---------------- SS-11 ---------------- */
  addSS({
    id: 'noinf', cod: 'SS-11', familia: 'No inferioridad y equivalencia',
    nombre: 'No inferioridad: proporciones o medias',
    disenos: 'Ensayo de no inferioridad',
    fundamento: [
      'En un ensayo de superioridad se busca evidencia de que los grupos difieren. En uno de no inferioridad se ' +
      'busca evidencia de que la nueva intervención no es peor que la de referencia <b>más allá de un margen ' +
      'tolerado</b>. Ese cambio de objetivo cambia la hipótesis nula, y por lo tanto la fórmula.',
      'La hipótesis nula pasa a ser que la nueva intervención es peor en una magnitud igual o mayor al margen δ, ' +
      'y lo que se intenta rechazar es eso. Como el contraste es direccional, se usa el cuantil de una cola, y ' +
      'por convención se trabaja con α de 0,025 de una cola para mantener equivalencia con el 0,05 bilateral de ' +
      'los ensayos de superioridad.',
      'En el denominador aparece la diferencia entre el margen y la diferencia verdadera que se espera. Si se ' +
      'espera que las dos intervenciones sean idénticas, el denominador es δ². Si se espera que la nueva sea ' +
      'ligeramente peor, el denominador se reduce y el tamaño crece de forma considerable. Ese es el punto donde ' +
      'se concentran los errores: asumir diferencia verdadera nula sin justificarlo.'
    ],
    hipotesis: 'H<sub>0</sub>: la nueva intervención es peor que la de referencia en al menos δ, frente a ' +
      'H<sub>1</sub>: la diferencia es menor que δ. Rechazar H<sub>0</sub> permite concluir no inferioridad.',
    formula: 'Proporciones: <i>n</i><sub>por grupo</sub> = ' + fr(
      '(' + z('1−α') + ' + ' + z('1−β') + ')<sup>2</sup> [<i>p</i><sub>R</sub><i>q</i><sub>R</sub> + <i>p</i><sub>N</sub><i>q</i><sub>N</sub>]',
      '(<i>δ</i> − |<i>Δ</i>|)<sup>2</sup>') +
      '<br><br>Medias: <i>n</i><sub>por grupo</sub> = ' + fr(
      '2(' + z('1−α') + ' + ' + z('1−β') + ')<sup>2</sup> <i>σ</i><sup>2</sup>', '(<i>δ</i> − |<i>Δ</i>|)<sup>2</sup>'),
    terminos: [
      ['<i>δ</i>', 'Margen de no inferioridad. Es la decisión central del ensayo. Debe justificarse con criterio clínico y con la magnitud del efecto del comparador activo frente a placebo en estudios previos: el margen no puede consumir toda la ventaja demostrada del tratamiento de referencia.'],
      ['<i>Δ</i>', 'Diferencia verdadera que se espera entre las intervenciones. Si se espera igualdad, es 0.'],
      ['<i>p</i><sub>R</sub>, <i>p</i><sub>N</sub>', 'Proporción del desenlace en la intervención de referencia y en la nueva.'],
      ['<i>α</i> de una cola', 'Se usa 0,025 de una cola por convención regulatoria, lo que equivale al 0,05 bilateral del contraste de superioridad.']
    ],
    params: [
      { id: 'tipo', lb: 'Tipo de desenlace', def: 'prop', t: 'select',
        ops: [['prop', 'Proporción (binario)'], ['media', 'Media (numérico)']] },
      { id: 'alfa', lb: 'α de una cola', def: 0.025, step: 0.005, hint: '0,025 por convención' },
      P_POT,
      { id: 'pr', lb: 'Proporción en la referencia (si binario)', def: 0.75, step: 0.01, min: 0.001 },
      { id: 'pn', lb: 'Proporción esperada en la nueva', def: 0.75, step: 0.01, min: 0.001 },
      { id: 'sd', lb: 'Desviación estándar (si numérico)', def: 10, step: 0.5, min: 0.0001 },
      { id: 'delta', lb: 'Margen δ', def: 0.10, step: 0.01, min: 0.0001,
        hint: 'en proporción absoluta o en unidades del desenlace' },
      { id: 'dif', lb: 'Diferencia verdadera esperada |Δ|', def: 0, step: 0.01, min: 0 },
      { id: 'L', lb: 'Pérdidas', def: 0.10, step: 0.05, min: 0 }
    ],
    calc: function (v) {
      var za = T.qnorm(1 - v.alfa), zb = T.qnorm(v.pot);
      var den = Math.pow(v.delta - Math.abs(v.dif), 2);
      if (v.delta - Math.abs(v.dif) <= 0) return { error: 'La diferencia esperada no puede ser igual ni mayor que el margen: no habría no inferioridad que demostrar.' };
      var n;
      if (v.tipo === 'media' || v.tipo === 'media') {
        n = 2 * Math.pow(za + zb, 2) * v.sd * v.sd / den;
      } else {
        if (v.pr <= 0 || v.pr >= 1 || v.pn <= 0 || v.pn >= 1) return { error: 'Las proporciones deben estar entre 0 y 1.' };
        n = Math.pow(za + zb, 2) * (v.pr * (1 - v.pr) + v.pn * (1 - v.pn)) / den;
      }
      var L = Math.min(Math.max(v.L, 0), 0.9);
      var ng = T.up(n / (1 - L));
      var mults = [0.5, 0.75, 1, 1.5, 2];
      var sens = mults.map(function (m) {
        var d = v.delta * m;
        if (d - Math.abs(v.dif) <= 0) return [(d).toFixed(3), '—', '—'];
        var nn = (v.tipo === 'media')
          ? 2 * Math.pow(za + zb, 2) * v.sd * v.sd / Math.pow(d - Math.abs(v.dif), 2)
          : Math.pow(za + zb, 2) * (v.pr * (1 - v.pr) + v.pn * (1 - v.pn)) / Math.pow(d - Math.abs(v.dif), 2);
        return [d.toFixed(3), T.num(T.up(nn)), T.num(T.up(2 * nn))];
      });
      return {
        n: 2 * ng, lbl: 'Total a reclutar',
        extra: [['Por grupo', T.num(ng)], ['Margen efectivo', (v.delta - Math.abs(v.dif)).toFixed(4)]],
        sub: 'Contraste de una cola con α = ' + v.alfa + ' y potencia del ' + (v.pot * 100).toFixed(0) +
          ' %. Margen de no inferioridad: ' + v.delta + '.',
        tabla: { head: ['Margen δ', 'Por grupo', 'Total'], rows: sens },
        interp: 'La tabla muestra por qué el margen es la decisión más vigilada de un ensayo de no inferioridad: ' +
          'duplicarlo reduce el tamaño a la cuarta parte. Un margen elegido por conveniencia logística, y no por ' +
          'criterio clínico, convierte el ensayo en un instrumento para declarar no inferioridades que no lo son.'
      };
    },
    texto: function (v, r) {
      var t = 'Tamaño de muestra. Al tratarse de un ensayo de no inferioridad, el tamaño de muestra se calculó ' +
        'con la fórmula correspondiente a esa hipótesis, con un contraste de una cola y un nivel de significación ' +
        'de ' + v.alfa + '. El margen de no inferioridad se fijó en ' + v.delta +
        ' [unidades o puntos porcentuales], establecido a partir de [justificación clínica y de la magnitud del ' +
        'efecto del comparador activo frente a placebo documentada en referencias previas], de modo que el ' +
        'margen no consume la ventaja ya demostrada del tratamiento de referencia. ';
      if (v.tipo === 'media') {
        t += 'Se asumió una desviación estándar de ' + v.sd + ' [unidades], tomada de [referencia]. ';
      } else {
        t += 'Se asumió una proporción del desenlace del ' + (v.pr * 100).toFixed(1) +
          ' % con la intervención de referencia y del ' + (v.pn * 100).toFixed(1) + ' % con la nueva intervención. ';
      }
      t += 'Se asumió una diferencia verdadera de ' + v.dif +
        ' entre las intervenciones. Con una potencia del ' + (v.pot * 100).toFixed(0) + ' %, se requirieron ' +
        r.extra[0][1] + ' participantes por grupo, para un total de ' + T.num(r.n) + '.';
      t += '\n\nSe concluirá no inferioridad si el límite del intervalo de confianza del 95 % de la diferencia ' +
        'entre grupos, en la dirección desfavorable, no excede el margen de ' + v.delta +
        '. De manera preespecificada se realizarán el análisis por intención de tratar y el análisis por ' +
        'protocolo, y la conclusión de no inferioridad requiere coherencia entre ambos, dado que en este tipo de ' +
        'diseño las desviaciones del protocolo tienden a favorecer dicha conclusión.';
      return t;
    },
    notas: [
      'El análisis por protocolo no es secundario en estos ensayos: debe preespecificarse y reportarse junto al de intención de tratar.',
      'Un ensayo de no inferioridad solo tiene sentido si el comparador activo tiene eficacia demostrada frente a placebo. Si no la tiene, concluir no inferioridad puede significar que ambos son igualmente inútiles.',
      'No se puede convertir un ensayo de superioridad fallido en uno de no inferioridad después de ver los datos: el margen debe estar en el protocolo registrado.'
    ],
    cita: ['julious', 'chow', 'consort'],
    citaNota: 'Julious, capítulo 7; Chow y colaboradores; CONSORT, extensión para no inferioridad y equivalencia.'
  });

  /* ---------------- SS-11b ---------------- */
  addSS({
    id: 'equiv', cod: 'SS-11b', familia: 'No inferioridad y equivalencia',
    nombre: 'Equivalencia terapéutica o de bioequivalencia',
    disenos: 'Ensayo de equivalencia · Estudio de bioequivalencia · Comparación de dos métodos de medición',
    fundamento: [
      'La equivalencia exige demostrar que la diferencia entre intervenciones está contenida dentro de un ' +
      'intervalo de ±δ, en ambas direcciones. Operativamente se resuelve con dos contrastes de una cola: uno ' +
      'para descartar que sea peor en más de δ y otro para descartar que sea mejor en más de δ.',
      'Por hacerse dos contrastes, el cuantil de la potencia se toma en 1 − β/2, lo que encarece el estudio ' +
      'respecto de la no inferioridad. Para el mismo margen y la misma potencia, un ensayo de equivalencia ' +
      'requiere más participantes que uno de no inferioridad.'
    ],
    hipotesis: 'H<sub>0</sub>: |diferencia| ≥ δ frente a H<sub>1</sub>: |diferencia| &lt; δ. Se resuelve con dos ' +
      'contrastes de una cola, procedimiento conocido como TOST.',
    formula: 'Medias: <i>n</i><sub>por grupo</sub> = ' + fr(
      '2(' + z('1−α') + ' + ' + z('1−β/2') + ')<sup>2</sup> <i>σ</i><sup>2</sup>',
      '(<i>δ</i> − |<i>Δ</i>|)<sup>2</sup>') +
      '<br><br>Proporciones: <i>n</i><sub>por grupo</sub> = ' + fr(
      '(' + z('1−α') + ' + ' + z('1−β/2') + ')<sup>2</sup> [<i>p</i><sub>1</sub><i>q</i><sub>1</sub> + <i>p</i><sub>2</sub><i>q</i><sub>2</sub>]',
      '(<i>δ</i> − |<i>Δ</i>|)<sup>2</sup>'),
    terminos: [
      ['<i>δ</i>', 'Margen de equivalencia, simétrico. En bioequivalencia el criterio regulatorio habitual es que el intervalo de confianza del 90 % del cociente de medias esté contenido entre 0,80 y 1,25 en escala logarítmica.'],
      ['<i>z</i><sub>1−β/2</sub>', 'Cuantil que refleja los dos contrastes simultáneos. Con potencia del 80 %, su valor es 1,282 frente a 0,842 del contraste único.']
    ],
    params: [
      { id: 'tipo', lb: 'Tipo de desenlace', def: 'media', t: 'select',
        ops: [['media', 'Media (numérico)'], ['prop', 'Proporción (binario)']] },
      { id: 'alfa', lb: 'α de una cola', def: 0.05, step: 0.005 },
      P_POT,
      { id: 'sd', lb: 'Desviación estándar σ', def: 10, step: 0.5, min: 0.0001 },
      { id: 'p1', lb: 'Proporción grupo 1', def: 0.75, step: 0.01, min: 0.001 },
      { id: 'p2', lb: 'Proporción grupo 2', def: 0.75, step: 0.01, min: 0.001 },
      { id: 'delta', lb: 'Margen de equivalencia δ', def: 5, step: 0.5, min: 0.0001 },
      { id: 'dif', lb: 'Diferencia verdadera esperada |Δ|', def: 0, step: 0.1, min: 0 },
      { id: 'L', lb: 'Pérdidas', def: 0.10, step: 0.05, min: 0 }
    ],
    calc: function (v) {
      var za = T.qnorm(1 - v.alfa), zb = T.qnorm(1 - (1 - v.pot) / 2);
      var gap = v.delta - Math.abs(v.dif);
      if (gap <= 0) return { error: 'La diferencia esperada debe ser menor que el margen de equivalencia.' };
      var n = (v.tipo === 'media')
        ? 2 * Math.pow(za + zb, 2) * v.sd * v.sd / (gap * gap)
        : Math.pow(za + zb, 2) * (v.p1 * (1 - v.p1) + v.p2 * (1 - v.p2)) / (gap * gap);
      var L = Math.min(Math.max(v.L, 0), 0.9);
      var ng = T.up(n / (1 - L));
      var zbNI = T.qnorm(v.pot);
      var nNI = (v.tipo === 'media')
        ? 2 * Math.pow(za + zbNI, 2) * v.sd * v.sd / (gap * gap)
        : Math.pow(za + zbNI, 2) * (v.p1 * (1 - v.p1) + v.p2 * (1 - v.p2)) / (gap * gap);
      return {
        n: 2 * ng, lbl: 'Total a reclutar',
        extra: [['Por grupo', T.num(ng)],
                ['Equivalente de no inferioridad', T.num(T.up(nNI)) + ' por grupo'],
                ['Sobrecosto de la equivalencia', ((n / nNI - 1) * 100).toFixed(0) + ' %']],
        sub: 'Procedimiento TOST con dos contrastes de una cola, α = ' + v.alfa + ' cada uno, margen ±' + v.delta + '.',
        interp: 'Compare el requerimiento con el de no inferioridad que aparece al lado. Si su pregunta real es ' +
          'solo «que no sea peor», el diseño de no inferioridad es más eficiente y suficiente. La equivalencia ' +
          'se justifica cuando ser mejor también sería un problema, como en bioequivalencia de un genérico.'
      };
    },
    texto: function (v, r) {
      return 'Tamaño de muestra. Por tratarse de un ensayo de equivalencia, el tamaño de muestra se calculó para ' +
        'el procedimiento de dos contrastes de una cola, con un margen de equivalencia simétrico de ±' + v.delta +
        ' [unidades], establecido conforme a [criterio clínico o regulatorio]. Se asumió una diferencia verdadera ' +
        'de ' + v.dif + ' entre las intervenciones' +
        (v.tipo === 'media' ? ' y una desviación estándar de ' + v.sd + ' [unidades]' : '') +
        ', un nivel de significación de ' + v.alfa + ' por cada contraste y una potencia global del ' +
        (v.pot * 100).toFixed(0) + ' %. Se requirieron ' + r.extra[0][1] + ' participantes por grupo, ' +
        'para un total de ' + T.num(r.n) + '. Se concluirá equivalencia si el intervalo de confianza del 90 % de ' +
        'la diferencia entre grupos queda contenido íntegramente dentro del margen establecido.';
    },
    notas: [
      'La equivalencia es más exigente que la no inferioridad: no la elija si su pregunta solo requiere descartar inferioridad.',
      'En bioequivalencia los cálculos se hacen sobre la escala logarítmica del cociente de medias y con la variabilidad intraindividual, no la total.'
    ],
    cita: ['julious', 'chow'],
    citaNota: 'Julious, capítulo 6; Chow y colaboradores, capítulos sobre equivalencia y bioequivalencia.'
  });

  /* ---------------- SS-12 ---------------- */
  addSS({
    id: 'surv', cod: 'SS-12', familia: 'Tiempo al evento',
    nombre: 'Supervivencia: número de eventos y de participantes',
    disenos: 'Ensayo o cohorte con desenlace de tiempo al evento analizado con modelo de Cox o prueba de rangos logarítmicos',
    fundamento: [
      'En los estudios de tiempo al evento la potencia no depende del número de participantes sino del número de ' +
      '<b>eventos</b>. Esa es la idea central de la fórmula de Schoenfeld y tiene una consecuencia práctica ' +
      'importante: un estudio puede alcanzar su potencia reclutando más participantes o siguiéndolos más tiempo, ' +
      'y ambas rutas son intercambiables.',
      'El cálculo se hace en dos pasos. Primero se obtiene el número de eventos necesario, que depende solo de ' +
      'la razón de riesgos instantáneos a detectar, del nivel de significación, de la potencia y de la ' +
      'proporción de asignación. Después se convierte ese número de eventos en número de participantes, ' +
      'dividiéndolo entre la probabilidad de que un participante presente el evento durante el seguimiento ' +
      'previsto.',
      'La fórmula de Freedman da un resultado algo mayor que la de Schoenfeld, especialmente con razones de ' +
      'riesgo alejadas de 1, y conviene reportar ambas cuando el margen es estrecho.'
    ],
    hipotesis: 'H<sub>0</sub>: razón de riesgos instantáneos = 1 frente a H<sub>1</sub>: razón de riesgos ' +
      'instantáneos = valor declarado, bajo el supuesto de riesgos proporcionales.',
    formula: 'Schoenfeld: <i>d</i> = ' + fr('(' + z('1−α/2') + ' + ' + z('1−β') + ')<sup>2</sup>',
      '<i>π</i>(1 − <i>π</i>) · (ln HR)<sup>2</sup>') +
      '<br><br>Freedman: <i>d</i> = (' + z('1−α/2') + ' + ' + z('1−β') + ')<sup>2</sup> · ' +
      '[ ' + fr('1 + HR', '1 − HR') + ' ]<sup>2</sup>' +
      '<br><br><i>N</i> = ' + fr('<i>d</i>', '<i>P</i><sub>evento</sub>'),
    terminos: [
      ['<i>d</i>', 'Número total de eventos requeridos, sumando ambos grupos.'],
      ['HR', 'Razón de riesgos instantáneos que se desea detectar.'],
      ['<i>π</i>', 'Proporción de participantes asignados a uno de los grupos. Con asignación 1:1, π = 0,5 y el denominador alcanza su máximo, por lo que el número de eventos requerido es mínimo.'],
      ['<i>P</i><sub>evento</sub>', 'Probabilidad de que un participante presente el evento durante el seguimiento previsto. Se estima a partir de las curvas de supervivencia esperadas en cada grupo: aproximadamente 1 − (S₁ + S₂)/2.'],
      ['Supuesto de riesgos proporcionales', 'La fórmula lo asume. Si las curvas se cruzan o el efecto cambia con el tiempo, el dimensionamiento es incorrecto y conviene un enfoque alternativo como la diferencia de supervivencia restringida.']
    ],
    params: [
      P_ALFA, P_POT,
      { id: 'hr', lb: 'Razón de riesgos instantáneos', def: 0.70, step: 0.05, min: 0.01 },
      { id: 'pi', lb: 'Proporción asignada al grupo 1', def: 0.5, step: 0.05, min: 0.05 },
      { id: 's1', lb: 'Supervivencia esperada grupo 1', def: 0.70, step: 0.05, min: 0.01,
        hint: 'al final del seguimiento' },
      { id: 's2', lb: 'Supervivencia esperada grupo 2', def: 0.55, step: 0.05, min: 0.01 },
      { id: 'L', lb: 'Pérdidas y censura administrativa', def: 0.10, step: 0.05, min: 0 }
    ],
    calc: function (v) {
      if (v.hr <= 0 || Math.abs(v.hr - 1) < 1e-6) return { error: 'La razón de riesgos debe ser positiva y distinta de 1.' };
      if (v.pi <= 0 || v.pi >= 1) return { error: 'La proporción de asignación debe estar entre 0 y 1.' };
      if (v.s1 <= 0 || v.s1 >= 1 || v.s2 <= 0 || v.s2 >= 1) return { error: 'Las supervivencias deben estar entre 0 y 1.' };
      var za = T.qnorm(1 - v.alfa / 2), zb = T.qnorm(v.pot);
      var dS = Math.pow(za + zb, 2) / (v.pi * (1 - v.pi) * Math.pow(Math.log(v.hr), 2));
      var dF = Math.pow(za + zb, 2) * Math.pow((1 + v.hr) / (1 - v.hr), 2);
      var pev = 1 - (v.s1 * v.pi + v.s2 * (1 - v.pi));
      if (pev <= 0) return { error: 'La probabilidad de evento resultó nula: revise las supervivencias esperadas.' };
      var N = dS / pev;
      var L = Math.min(Math.max(v.L, 0), 0.9);
      var Nf = T.up(N / (1 - L));
      var sens = [0.6, 0.7, 0.8, 0.9].map(function (hr) {
        var dd = Math.pow(za + zb, 2) / (v.pi * (1 - v.pi) * Math.pow(Math.log(hr), 2));
        return [hr.toFixed(2), T.num(T.up(dd)), T.num(T.up(dd / pev))];
      });
      return {
        n: Nf, lbl: 'Participantes a reclutar',
        extra: [['Eventos requeridos (Schoenfeld)', T.num(T.up(dS))],
                ['Eventos requeridos (Freedman)', T.num(T.up(dF))],
                ['Probabilidad de evento', (pev * 100).toFixed(1) + ' %']],
        sub: 'La potencia la determinan los eventos, no los participantes. Con ' + T.num(T.up(dS)) +
          ' eventos se alcanza la potencia prevista, ya sea con más participantes o con más tiempo de seguimiento.',
        tabla: { head: ['Razón de riesgos', 'Eventos', 'Participantes'], rows: sens },
        interp: 'Si el reclutamiento es el cuello de botella, extienda el seguimiento: eso aumenta la ' +
          'probabilidad de evento y reduce el número de participantes necesario. Reporte el número de eventos ' +
          'requerido además del de participantes, porque es la cifra que el comité de seguimiento vigila.'
      };
    },
    texto: function (v, r) {
      return 'Tamaño de muestra. Dado que el desenlace principal es de tiempo al evento, el tamaño de muestra se ' +
        'determinó en función del número de eventos requeridos, conforme a la fórmula de Schoenfeld para el ' +
        'modelo de riesgos proporcionales. Se estableció como magnitud mínima de interés una razón de riesgos ' +
        'instantáneos de ' + v.hr + ', justificada por [criterio clínico o referencia], con una asignación de ' +
        (v.pi * 100).toFixed(0) + ' % al grupo de [intervención], un nivel de significación bilateral de ' +
        v.alfa + ' y una potencia del ' + (v.pot * 100).toFixed(0) + ' %. Se requieren ' + r.extra[0][1] +
        ' eventos (' + r.extra[1][1] + ' según la fórmula de Freedman). Asumiendo supervivencias de ' +
        (v.s1 * 100).toFixed(0) + ' % y ' + (v.s2 * 100).toFixed(0) +
        ' % al término del seguimiento previsto, la probabilidad de evento por participante es de ' +
        r.extra[2][1] + ', por lo que se requieren ' + T.num(r.n) + ' participantes' +
        (v.L > 0 ? ', cifra que incorpora una previsión del ' + (v.L * 100).toFixed(0) +
        ' % de pérdidas y censura administrativa' : '') + '.' +
        '\n\nEl supuesto de riesgos proporcionales se verificará mediante [inspección de las curvas de ' +
        'supervivencia, residuos de Schoenfeld y contraste formal de la interacción con el tiempo]. En caso de ' +
        'incumplimiento se reportará [la diferencia de supervivencia media restringida o el análisis por ' +
        'periodos].';
    },
    notas: [
      'La probabilidad de evento depende de la duración del reclutamiento y del seguimiento: si el reclutamiento es escalonado, los últimos participantes aportan menos tiempo y la probabilidad baja.',
      'Si el supuesto de riesgos proporcionales no se cumple, este cálculo no es válido y el análisis tampoco.',
      'Para desenlaces con riesgos competitivos, el dimensionamiento debe considerar la incidencia acumulada específica y no la supervivencia global.'
    ],
    cita: ['schoenfeld', 'freedman', 'machin'],
    citaNota: 'Schoenfeld, Biometrics 1983; Freedman, Stat Med 1982.'
  });

  /* ---------------- SS-13 ---------------- */
  addSS({
    id: 'cluster', cod: 'SS-13', familia: 'Conglomerados y medidas repetidas',
    nombre: 'Aleatorización o muestreo por conglomerados: efecto de diseño',
    disenos: 'Ensayo aleatorizado por conglomerados · Encuesta con muestreo por conglomerados · Intervenciones por aula, servicio o comunidad',
    fundamento: [
      'Las personas de un mismo conglomerado se parecen entre sí más de lo que se parecen a las de otro ' +
      'conglomerado. Dos estudiantes de la misma aula comparten docente, horario y entorno; dos pacientes del ' +
      'mismo servicio comparten protocolos y personal. Esa semejanza se cuantifica con el coeficiente de ' +
      'correlación intraconglomerado.',
      'La consecuencia es que cada participante adicional dentro del mismo conglomerado aporta menos información ' +
      'nueva que un participante de un conglomerado distinto. El efecto de diseño mide cuánto hay que inflar el ' +
      'tamaño calculado para individuos independientes a fin de recuperar la información perdida.',
      'La implicación de diseño es contundente y suele sorprender: añadir conglomerados es mucho más eficiente ' +
      'que añadir participantes dentro de los conglomerados existentes. Con un coeficiente de 0,05 y ' +
      'conglomerados de 50 personas, el efecto de diseño es 3,45; pasar a conglomerados de 100 personas lo lleva ' +
      'a 5,95, es decir, duplicar el tamaño de cada conglomerado casi duplica el requerimiento total en lugar de ' +
      'reducirlo.'
    ],
    hipotesis: 'La misma que el escenario individual correspondiente. Lo que cambia es el tamaño requerido.',
    formula: 'EfD = 1 + (<i>m</i> − 1)·CCI &nbsp;&nbsp;&nbsp;&nbsp; <i>n</i><sub>cong</sub> = <i>n</i><sub>ind</sub> · EfD' +
      '<br><br><i>k</i><sub>por brazo</sub> = ' + fr('<i>n</i><sub>ind por brazo</sub> · EfD', '<i>m</i>'),
    terminos: [
      ['CCI', 'Coeficiente de correlación intraconglomerado. Debe tomarse de la literatura del mismo campo y tipo de desenlace. En educación suele estar entre 0,10 y 0,25 para rendimiento académico; en desenlaces clínicos de proceso, entre 0,01 y 0,10; en desenlaces de conducta profesional, hasta 0,15.'],
      ['<i>m</i>', 'Número promedio de participantes por conglomerado.'],
      ['EfD', 'Efecto de diseño: factor por el que se multiplica el tamaño calculado como si las observaciones fueran independientes.'],
      ['<i>k</i>', 'Número de conglomerados por brazo. Nunca menos de 4 por brazo, y preferiblemente 10 o más: con pocos conglomerados la inferencia se vuelve muy sensible al conglomerado atípico y hay que usar una corrección por grados de libertad.']
    ],
    params: [
      { id: 'nind', lb: 'n por brazo calculado para individuos', def: 120, step: 1, min: 1,
        hint: 'resultado de SS-4, SS-5 u otra calculadora individual' },
      { id: 'cci', lb: 'Coeficiente de correlación intraconglomerado', def: 0.05, step: 0.01, min: 0 },
      { id: 'm', lb: 'Participantes por conglomerado m', def: 30, step: 1, min: 2 },
      { id: 'cv', lb: 'Coeficiente de variación del tamaño de los conglomerados', def: 0, step: 0.1, min: 0,
        hint: 'si los conglomerados son de tamaño muy desigual, 0,3 a 0,7' },
      { id: 'L', lb: 'Pérdidas', def: 0.10, step: 0.05, min: 0 }
    ],
    calc: function (v) {
      if (v.cci < 0 || v.cci >= 1) return { error: 'El coeficiente intraconglomerado debe estar entre 0 y 1.' };
      if (v.m < 2) return { error: 'Cada conglomerado debe tener al menos 2 participantes.' };
      var efd = 1 + (v.m - 1) * v.cci;
      if (v.cv > 0) efd = efd * (1 + v.cv * v.cv * v.cci * v.m / efd);
      var nBrazo = v.nind * efd;
      var k = Math.ceil(nBrazo / v.m);
      var kAdj = Math.max(k, 4);
      var L = Math.min(Math.max(v.L, 0), 0.9);
      var nTot = T.up(2 * kAdj * v.m / (1 - L));
      var sens = [10, 20, 30, 50, 100].map(function (m) {
        var e = 1 + (m - 1) * v.cci;
        var nb = v.nind * e;
        return [m, e.toFixed(2), Math.ceil(nb / m), T.num(Math.ceil(nb / m) * m * 2)];
      });
      return {
        n: nTot, lbl: 'Participantes en total',
        extra: [['Efecto de diseño', efd.toFixed(2)],
                ['Conglomerados por brazo', T.num(kAdj)],
                ['Participantes por brazo', T.num(T.up(nBrazo))]],
        sub: 'El tamaño individual de ' + T.num(v.nind) + ' por brazo se multiplica por un efecto de diseño de ' +
          efd.toFixed(2) + ', lo que exige ' + kAdj + ' conglomerados de ' + v.m + ' participantes por brazo.' +
          (k < 4 ? ' El cálculo arrojó menos de 4 conglomerados por brazo, por lo que se elevó a ese mínimo.' : ''),
        tabla: { head: ['m por conglomerado', 'Efecto de diseño', 'Conglomerados por brazo', 'Total'], rows: sens },
        interp: 'Lea la tabla y observe la tercera y cuarta columnas. Conglomerados pequeños y numerosos son ' +
          'siempre más eficientes que conglomerados grandes y pocos. Si tiene libertad para decidir cuántos ' +
          'participantes reclutar por aula o por servicio, la respuesta es: menos por cada uno y más unidades.'
      };
    },
    texto: function (v, r) {
      return 'Tamaño de muestra. Dado que la unidad de [aleatorización o muestreo] fue el conglomerado y la ' +
        'unidad de análisis el individuo, al tamaño calculado para observaciones independientes se le aplicó el ' +
        'efecto de diseño correspondiente. El tamaño individual requerido fue de ' + T.num(v.nind) +
        ' participantes por brazo. Se asumió un coeficiente de correlación intraconglomerado de ' + v.cci +
        ', tomado de [referencia del mismo campo y tipo de desenlace], y un promedio de ' + v.m +
        ' participantes por conglomerado, lo que arroja un efecto de diseño de ' + r.extra[0][1] +
        '. En consecuencia se requieren ' + r.extra[1][1] + ' conglomerados por brazo, con un total de ' +
        T.num(r.n) + ' participantes' +
        (v.L > 0 ? ', previendo un ' + (v.L * 100).toFixed(0) + ' % de pérdidas' : '') + '.' +
        '\n\nEl análisis respetará la estructura jerárquica de los datos mediante [modelos mixtos con efecto ' +
        'aleatorio de conglomerado o ecuaciones de estimación generalizadas con matriz de correlación ' +
        'intercambiable], de modo que la correlación intraconglomerado quede incorporada en la estimación de los ' +
        'errores estándar.';
    },
    notas: [
      'Aleatorizar por conglomerados y analizar como observaciones independientes produce intervalos de confianza falsamente estrechos. Es uno de los errores de análisis más frecuentes en investigación educativa y en estudios de mejora de la calidad.',
      'Con menos de 10 conglomerados por brazo conviene usar una corrección por grados de libertad y reportar la sensibilidad del resultado a la exclusión de cada conglomerado.',
      'Si el coeficiente intraconglomerado no se conoce para su desenlace, reporte el cálculo con varios valores plausibles en lugar de elegir uno sin respaldo.',
      'Para diseños escalonados por conglomerados el efecto de diseño es distinto y menor, porque cada conglomerado contribuye en ambas condiciones: el cálculo exige procedimientos específicos.'
    ],
    cita: ['donnerKlar', 'hedges', 'hemming', 'consort'],
    citaNota: 'Donner y Klar, capítulo 5; Hedges y Hedberg para valores de referencia del coeficiente en educación; Hemming y colaboradores para diseños escalonados.'
  });

  /* ---------------- SS-13b ---------------- */
  addSS({
    id: 'cruzado', cod: 'SS-13b', familia: 'Conglomerados y medidas repetidas',
    nombre: 'Diseño cruzado y medidas repetidas en el mismo sujeto',
    disenos: 'Ensayo cruzado de dos periodos · Estudios con medición antes y después en el mismo sujeto',
    fundamento: [
      'Cuando el mismo sujeto recibe las dos condiciones, la comparación se hace dentro del individuo y la ' +
      'variabilidad entre personas desaparece del error. Lo que queda es la variabilidad intraindividual, que es ' +
      'bastante menor. Por eso un diseño cruzado requiere mucho menos participantes que uno paralelo para la ' +
      'misma potencia.',
      'La magnitud del ahorro depende de la correlación entre las mediciones repetidas del mismo sujeto. Con una ' +
      'correlación de 0,7, la varianza intraindividual es el 30 % de la total, y el requerimiento cae a ' +
      'aproximadamente una séptima parte del diseño paralelo.',
      'El mismo razonamiento se aplica al análisis con el valor basal como covariable en un diseño paralelo: ' +
      'cuanto mayor es la correlación entre la medición basal y la final, mayor es la reducción del tamaño ' +
      'necesario. Declararlo en el protocolo es una de las formas más limpias de hacer un estudio más eficiente.'
    ],
    hipotesis: 'H<sub>0</sub>: la diferencia media intraindividual entre condiciones es cero.',
    formula: '<i>σ</i><sub>w</sub><sup>2</sup> = 2<i>σ</i><sup>2</sup>(1 − <i>ρ</i>)' +
      '<br><br><i>n</i><sub>por secuencia</sub> = ' + fr(
      '(' + z('1−α/2') + ' + ' + z('1−β') + ')<sup>2</sup> <i>σ</i><sub>w</sub><sup>2</sup>',
      '2<i>Δ</i><sup>2</sup>') +
      '<br><br>Paralelo con basal como covariable: <i>n</i><sub>por grupo</sub> = ' +
      fr('2(' + z('1−α/2') + ' + ' + z('1−β') + ')<sup>2</sup> <i>σ</i><sup>2</sup>(1 − <i>ρ</i><sup>2</sup>)',
      '<i>Δ</i><sup>2</sup>'),
    terminos: [
      ['<i>σ</i>', 'Desviación estándar entre sujetos, la que se reporta habitualmente en la literatura.'],
      ['<i>ρ</i>', 'Correlación entre las dos mediciones del mismo sujeto. Es el parámetro que rara vez se reporta y el que más conviene buscar: en escalas psicométricas suele estar entre 0,6 y 0,8; en variables fisiológicas, entre 0,5 y 0,9.'],
      ['<i>σ</i><sub>w</sub>', 'Desviación estándar de la diferencia intraindividual, derivada de σ y ρ.'],
      ['<i>Δ</i>', 'Diferencia media intraindividual que se desea detectar.']
    ],
    params: [
      P_ALFA, P_POT,
      { id: 'delta', lb: 'Diferencia a detectar Δ', def: 5, step: 0.5 },
      { id: 'sd', lb: 'Desviación estándar entre sujetos σ', def: 12, step: 0.5, min: 0.0001 },
      { id: 'rho', lb: 'Correlación entre mediciones ρ', def: 0.6, step: 0.05, min: 0 },
      { id: 'L', lb: 'Pérdidas', def: 0.10, step: 0.05, min: 0 }
    ],
    calc: function (v) {
      if (v.sd <= 0 || !v.delta) return { error: 'Revise la desviación estándar y la diferencia a detectar.' };
      if (v.rho < 0 || v.rho >= 1) return { error: 'La correlación debe estar entre 0 y 1.' };
      var za = T.qnorm(1 - v.alfa / 2), zb = T.qnorm(v.pot);
      var sw2 = 2 * v.sd * v.sd * (1 - v.rho);
      var nSeq = Math.pow(za + zb, 2) * sw2 / (2 * v.delta * v.delta);
      var nCross = 2 * nSeq;
      var nPar = 2 * Math.pow(za + zb, 2) * v.sd * v.sd / (v.delta * v.delta);
      var nAncova = 2 * Math.pow(za + zb, 2) * v.sd * v.sd * (1 - v.rho * v.rho) / (v.delta * v.delta);
      var L = Math.min(Math.max(v.L, 0), 0.9);
      var sens = [0, 0.3, 0.5, 0.7, 0.9].map(function (rho) {
        var s2 = 2 * v.sd * v.sd * (1 - rho);
        var ns = Math.pow(za + zb, 2) * s2 / (2 * v.delta * v.delta);
        var na = 2 * Math.pow(za + zb, 2) * v.sd * v.sd * (1 - rho * rho) / (v.delta * v.delta);
        return [rho.toFixed(2), T.num(T.up(2 * ns)), T.num(T.up(na)) + ' por grupo'];
      });
      return {
        n: T.up(nCross / (1 - L)), lbl: 'Total en diseño cruzado',
        extra: [['Por secuencia', T.num(T.up(nSeq / (1 - L)))],
                ['Paralelo equivalente', T.num(T.up(nPar)) + ' por grupo'],
                ['Paralelo con basal como covariable', T.num(T.up(nAncova)) + ' por grupo']],
        sub: 'Con una correlación intraindividual de ' + v.rho + ', el diseño cruzado requiere ' +
          T.num(T.up(nCross)) + ' participantes en total frente a ' + T.num(T.up(2 * nPar)) +
          ' del diseño paralelo sin ajuste basal.',
        tabla: { head: ['Correlación ρ', 'Cruzado (total)', 'Paralelo con ajuste basal'], rows: sens },
        interp: 'Si no puede usar un diseño cruzado porque el desenlace es irreversible, al menos declare en el ' +
          'protocolo que el análisis ajustará por el valor basal: la tercera columna muestra cuánto se ahorra ' +
          'solo con esa decisión de análisis.'
      };
    },
    texto: function (v, r) {
      return 'Tamaño de muestra. Por tratarse de un diseño con comparación intraindividual, el tamaño de muestra ' +
        'se calculó sobre la variabilidad intraindividual. Se asumió una desviación estándar entre sujetos de ' +
        v.sd + ' [unidades] y una correlación entre mediciones repetidas del mismo participante de ' + v.rho +
        ', ambos valores tomados de [referencia], para detectar una diferencia media intraindividual de ' +
        v.delta + ' [unidades]. Con un nivel de significación bilateral de ' + v.alfa + ' y una potencia del ' +
        (v.pot * 100).toFixed(0) + ' %, se requirieron ' + r.extra[0][1] +
        ' participantes por secuencia, para un total de ' + T.num(r.n) + '. El diseño paralelo equivalente ' +
        'habría requerido ' + r.extra[1][1] + ', lo que justifica la elección del diseño con medición repetida.';
    },
    notas: [
      'El ahorro del diseño cruzado solo es real si no hay efecto de arrastre: el periodo de lavado debe justificarse farmacocinética o clínicamente.',
      'No use un diseño cruzado para desenlaces irreversibles ni para intervenciones educativas, porque el aprendizaje no se desaprende durante el lavado.',
      'La correlación entre mediciones es el parámetro más difícil de obtener y el que más influye: si no lo encuentra, use un valor conservador de 0,5 y declare el supuesto.'
    ],
    cita: ['julious', 'chow', 'twisk'],
    citaNota: 'Julious, capítulo 5; Twisk para medidas repetidas y modelos longitudinales.'
  });

  /* ---------------- SS-19 ---------------- */
  addSS({
    id: 'una', cod: 'SS-19', familia: 'Contraste de una muestra',
    nombre: 'Una proporción o una media frente a un valor de referencia',
    disenos: 'Estudios que comparan su población con una norma, un estándar o una cifra nacional',
    fundamento: [
      'Hay preguntas en las que no se comparan dos grupos del estudio sino el grupo del estudio contra un valor ' +
      'externo conocido: la cobertura alcanzada frente a la meta ministerial, la adherencia observada frente al ' +
      'estándar de la guía, el puntaje medio del grupo frente a la norma del instrumento.',
      'La fórmula se parece a la de dos grupos pero con una diferencia importante: el valor de referencia se ' +
      'toma como conocido y sin error, de modo que solo aparece la variabilidad de la muestra. Eso hace que el ' +
      'requerimiento sea considerablemente menor que comparar dos grupos observados.',
      'La condición para usarlo es que el valor de referencia sea realmente un estándar externo y no el resultado ' +
      'de otro estudio con su propia incertidumbre. Si lo es, corresponde una comparación de dos grupos.'
    ],
    hipotesis: 'H<sub>0</sub>: p = p<sub>0</sub> o μ = μ<sub>0</sub> frente a la alternativa con el valor esperado.',
    formula: 'Proporción: <i>n</i> = ' + fr(
      '[' + z('1−α/2') + ' ' + sq('<i>p</i><sub>0</sub><i>q</i><sub>0</sub>') + ' + ' + z('1−β') + ' ' +
      sq('<i>p</i><sub>1</sub><i>q</i><sub>1</sub>') + ']<sup>2</sup>',
      '(<i>p</i><sub>1</sub> − <i>p</i><sub>0</sub>)<sup>2</sup>') +
      '<br><br>Media: <i>n</i> = ' + fr('(' + z('1−α/2') + ' + ' + z('1−β') + ')<sup>2</sup> <i>σ</i><sup>2</sup>',
      '(<i>μ</i><sub>1</sub> − <i>μ</i><sub>0</sub>)<sup>2</sup>'),
    terminos: [
      ['<i>p</i><sub>0</sub>, <i>μ</i><sub>0</sub>', 'Valor de referencia o estándar conocido contra el que se contrasta.'],
      ['<i>p</i><sub>1</sub>, <i>μ</i><sub>1</sub>', 'Valor que se espera observar en la población del estudio.'],
      ['Diferencia relevante', 'La distancia entre el valor esperado y el de referencia que se considera importante detectar.']
    ],
    params: [
      { id: 'tipo', lb: 'Tipo de desenlace', def: 'prop', t: 'select',
        ops: [['prop', 'Proporción'], ['media', 'Media']] },
      P_ALFA, P_POT,
      { id: 'p0', lb: 'Valor de referencia (proporción)', def: 0.80, step: 0.01, min: 0.001 },
      { id: 'p1', lb: 'Proporción esperada en el estudio', def: 0.65, step: 0.01, min: 0.001 },
      { id: 'mu0', lb: 'Media de referencia', def: 50, step: 1 },
      { id: 'mu1', lb: 'Media esperada', def: 45, step: 1 },
      { id: 'sd', lb: 'Desviación estándar σ', def: 12, step: 0.5, min: 0.0001 },
      { id: 'L', lb: 'No respuesta', def: 0.10, step: 0.05, min: 0 }
    ],
    calc: function (v) {
      var za = T.qnorm(1 - v.alfa / 2), zb = T.qnorm(v.pot), n;
      if (v.tipo === 'media') {
        if (!v.sd || v.mu1 === v.mu0) return { error: 'Revise la desviación estándar y las medias.' };
        n = Math.pow(za + zb, 2) * v.sd * v.sd / Math.pow(v.mu1 - v.mu0, 2);
      } else {
        if (v.p0 <= 0 || v.p0 >= 1 || v.p1 <= 0 || v.p1 >= 1) return { error: 'Las proporciones deben estar entre 0 y 1.' };
        if (Math.abs(v.p1 - v.p0) < 1e-9) return { error: 'La proporción esperada debe diferir de la de referencia.' };
        n = Math.pow(za * Math.sqrt(v.p0 * (1 - v.p0)) + zb * Math.sqrt(v.p1 * (1 - v.p1)), 2) /
          Math.pow(v.p1 - v.p0, 2);
      }
      var L = Math.min(Math.max(v.L, 0), 0.9);
      return {
        n: T.up(n / (1 - L)), lbl: 'Participantes requeridos',
        extra: [['Sin ajuste', T.num(T.up(n))],
                ['Diferencia a detectar', v.tipo === 'media'
                  ? Math.abs(v.mu1 - v.mu0).toFixed(2) + ' unidades'
                  : (Math.abs(v.p1 - v.p0) * 100).toFixed(1) + ' puntos']],
        sub: 'Contraste de un solo grupo frente a un valor externo tomado como conocido.',
        interp: 'Verifique que el valor de referencia sea un estándar normativo y no el resultado de otro ' +
          'estudio. Si proviene de otro estudio, tiene su propia incertidumbre y corresponde dimensionar como ' +
          'comparación de dos grupos, lo que exige más participantes.'
      };
    },
    texto: function (v, r) {
      if (v.tipo === 'media') {
        return 'Tamaño de muestra. El tamaño de muestra se calculó para contrastar la media observada en la ' +
          'población de estudio frente al valor de referencia de ' + v.mu0 + ' [unidades], correspondiente a ' +
          '[norma del instrumento, estándar o meta institucional]. Se consideró una media esperada de ' + v.mu1 +
          ' y una desviación estándar de ' + v.sd + ', tomada de [referencia], con un nivel de significación ' +
          'bilateral de ' + v.alfa + ' y una potencia del ' + (v.pot * 100).toFixed(0) + ' %. Se requirieron ' +
          T.num(r.n) + ' participantes.';
      }
      return 'Tamaño de muestra. El tamaño de muestra se calculó para contrastar la proporción observada frente ' +
        'al valor de referencia de ' + (v.p0 * 100).toFixed(1) + ' %, correspondiente a [estándar, meta ' +
        'ministerial o norma], conforme a la fórmula para el contraste de una proporción de Lwanga y Lemeshow. ' +
        'Se consideró una proporción esperada del ' + (v.p1 * 100).toFixed(1) +
        ' % en la población de estudio, con un nivel de significación bilateral de ' + v.alfa +
        ' y una potencia del ' + (v.pot * 100).toFixed(0) + ' %. Se requirieron ' + T.num(r.n) + ' participantes.';
    },
    notas: [
      'Este escenario se confunde a menudo con el de dos grupos. La diferencia es si el valor de comparación es un estándar conocido o un grupo que usted también va a medir.',
      'Si el estándar proviene de una encuesta nacional con su propio error de muestreo, lo correcto es incorporar esa incertidumbre o tratarlo como comparación de dos grupos.'
    ],
    cita: ['lwanga', 'woodward'],
    citaNota: 'Lwanga y Lemeshow, secciones 3 y 4.'
  });

  /* ---------------- SS-20 ---------------- */
  addSS({
    id: 'cuali', cod: 'SS-20', familia: 'Escenarios sin fórmula',
    nombre: 'Investigación cualitativa: justificación del número de participantes',
    disenos: 'Fenomenología · Teoría fundamentada · Etnografía · Estudio de caso · Grupos focales',
    fundamento: [
      'En investigación cualitativa no hay fórmula porque no hay un parámetro poblacional que estimar ni una ' +
      'hipótesis que contrastar. Lo que se decide no es un número sino un criterio de suficiencia, y ese criterio ' +
      'debe declararse en el protocolo y verificarse durante el trabajo de campo.',
      'La propuesta de Malterud y colaboradores, de poder informativo, ofrece el marco más defendible. Cuanto ' +
      'más poder informativo tiene la muestra, menos participantes se necesitan. Cinco elementos lo determinan: ' +
      'la amplitud del objetivo del estudio, la especificidad de la muestra, el uso de teoría establecida, la ' +
      'calidad del diálogo en las entrevistas y la estrategia de análisis.',
      'La saturación sigue siendo el criterio más invocado, pero conviene usarla con precisión. Saturación ' +
      'significa que los datos nuevos dejan de aportar códigos o propiedades nuevas, y para poder afirmarla hay ' +
      'que recoger y analizar en paralelo, no analizar al final. Un estudio que anuncia haber alcanzado ' +
      'saturación tras recoger todas las entrevistas de una sola vez no puede sostener esa afirmación.',
      'La evidencia empírica disponible es útil como referencia de planificación. En entrevistas individuales, ' +
      'los códigos nuevos se agotan habitualmente entre la novena y la decimoséptima entrevista cuando la ' +
      'muestra es homogénea y el objetivo específico; con muestras heterogéneas o objetivos amplios el rango se ' +
      'extiende.'
    ],
    formula: 'No corresponde una fórmula. Poder informativo = f(amplitud del objetivo, especificidad de la ' +
      'muestra, uso de teoría, calidad del diálogo, estrategia de análisis)',
    terminos: [
      ['Rangos de referencia', 'Entrevistas individuales en fenomenología: 10 a 15. Teoría fundamentada: 20 a 30 con muestreo teórico hasta saturación. Etnografía: trabajo de campo prolongado, el número de informantes es secundario. Grupos focales: 4 a 6 grupos de 6 a 10 participantes, con dos grupos por cada estrato relevante. Estudio de caso: el número de casos se justifica por lógica de replicación, no por representatividad.'],
      ['Qué se declara en el protocolo', 'El rango previsto, el criterio de suficiencia, el momento en que se evaluará y la decisión de detener el muestreo. No basta anunciar «hasta saturación».'],
      ['Qué se reporta en el artículo', 'El número final, el momento en que se dejó de obtener información nueva y la evidencia de ello, por ejemplo la tabla de aparición de códigos nuevos por entrevista.']
    ],
    params: [],
    calc: function () {
      return {
        n: 0, lbl: 'Sin fórmula',
        sub: 'Use el generador de texto que aparece a continuación para redactar la justificación.',
        interp: 'La fortaleza de la justificación cualitativa no está en el número sino en la coherencia entre ' +
          'el objetivo, la especificidad de la muestra y la estrategia de análisis. Un estudio con doce ' +
          'entrevistas bien justificadas es más sólido que uno con cuarenta sin criterio.'
      };
    },
    texto: function () {
      return 'Número de participantes. El número de participantes no se determinó mediante cálculo estadístico, ' +
        'dado que el estudio no persigue representatividad ni contrasta hipótesis. Se adoptó el criterio de poder ' +
        'informativo propuesto por Malterud y colaboradores, según el cual la suficiencia de la muestra depende ' +
        'de la amplitud del objetivo, la especificidad de los participantes, el recurso a teoría establecida, la ' +
        'calidad del diálogo y la estrategia de análisis. Se previó un rango de [número mínimo] a [número ' +
        'máximo] participantes, seleccionados mediante muestreo [intencional por criterio, de máxima variación, ' +
        'teórico], con el fin de incluir [características que aseguran variación relevante].' +
        '\n\nLa recolección y el análisis se realizaron de manera simultánea e iterativa, lo que permitió evaluar ' +
        'progresivamente la aparición de nuevos códigos. Se consideró alcanzada la suficiencia cuando [criterio ' +
        'operativo: dos entrevistas consecutivas no aportaron códigos nuevos ni nuevas propiedades a las ' +
        'categorías existentes]. La recolección se detuvo tras [número] [entrevistas o grupos focales], momento ' +
        'en que [evidencia de la suficiencia].';
    },
    notas: [
      'No escriba «muestra por conveniencia» cuando lo que hizo fue un muestreo intencional con criterios: son cosas distintas y la segunda es metodológicamente defendible.',
      'La saturación no se puede afirmar si la recolección y el análisis no fueron simultáneos.',
      'En análisis temático reflexivo, Braun y Clarke han argumentado que la saturación no es el criterio adecuado y proponen justificar la suficiencia por la riqueza de los datos respecto del objetivo.'
    ],
    cita: ['malterud', 'guest', 'hennink', 'patton', 'braunClarke2021', 'coreq'],
    citaNota: 'Malterud, Siersma y Guassora, Qual Health Res 2016; Hennink y Kaiser para la evidencia empírica de saturación.'
  });

  /* ---------------- SS-21 ---------------- */
  addSS({
    id: 'delphi', cod: 'SS-21', familia: 'Escenarios sin fórmula',
    nombre: 'Panel de expertos en estudios Delphi y de validez de contenido',
    disenos: 'Estudio Delphi · Validación de contenido por jueces · Consenso de expertos',
    fundamento: [
      'El tamaño de un panel de expertos no se calcula por potencia porque los expertos no son una muestra de ' +
      'una población: son informantes seleccionados por su competencia. Lo que se justifica es la composición ' +
      'del panel y su heterogeneidad de perfiles.',
      'Para validez de contenido, en cambio, el número de jueces sí tiene consecuencias cuantitativas, porque de ' +
      'él dependen los valores críticos del índice de validez de contenido y del coeficiente V de Aiken. Con ' +
      'cinco jueces se exige acuerdo total para considerar un ítem válido; con seis a ocho jueces el umbral ' +
      'desciende a 0,83; con nueve o más, a 0,78.'
    ],
    formula: 'No corresponde una fórmula de potencia. Se justifica por composición, heterogeneidad y criterio de consenso.',
    terminos: [
      ['Panel Delphi', 'Entre 15 y 30 expertos como rango habitual, con representación de los perfiles relevantes: clínicos, docentes, gestores, metodólogos y, cuando corresponde, pacientes o usuarios.'],
      ['Jueces para validez de contenido', 'Entre 5 y 10. El umbral de aceptación del índice de validez de contenido depende del número de jueces: 1,00 con 5 jueces; 0,83 con 6 a 8; 0,78 con 9 o más.'],
      ['Criterio de consenso', 'Debe definirse antes de la primera ronda. Ejemplo: 70 % o más de los expertos califican el ítem en las dos categorías superiores de una escala de 5 puntos, con un rango interquartílico menor o igual a 1.'],
      ['Criterio de estabilidad', 'Cambio menor a un umbral predefinido en la mediana o en la proporción de acuerdo entre dos rondas consecutivas.'],
      ['Deserción', 'Se reporta por ronda. Una deserción superior al 30 % entre rondas compromete la validez del consenso.']
    ],
    params: [
      { id: 'jueces', lb: 'Número de jueces para validez de contenido', def: 8, step: 1, min: 3 },
      { id: 'panel', lb: 'Tamaño del panel Delphi', def: 20, step: 1, min: 5 },
      { id: 'rondas', lb: 'Rondas previstas', def: 3, step: 1, min: 2 }
    ],
    calc: function (v) {
      var umbral = v.jueces <= 5 ? 1.00 : (v.jueces <= 8 ? 0.83 : 0.78);
      return {
        n: v.panel, lbl: 'Expertos en el panel',
        extra: [['Jueces de contenido', v.jueces],
                ['Umbral del índice de validez', umbral.toFixed(2)],
                ['Rondas', v.rondas]],
        sub: 'Con ' + v.jueces + ' jueces, un ítem se considera con validez de contenido aceptable si su índice ' +
          'alcanza al menos ' + umbral.toFixed(2) + '.',
        tabla: { head: ['Jueces', 'Umbral del índice de validez de contenido'], rows: [
          ['5', '1,00'], ['6 a 8', '0,83'], ['9 o más', '0,78']
        ]},
        interp: 'Prevea una deserción del 20 al 30 % entre rondas e invite por encima del panel objetivo. ' +
          'Reporte el número de participantes por ronda y no solo el inicial.'
      };
    },
    texto: function (v, r) {
      return 'Panel de expertos. El número de expertos no se determinó mediante cálculo estadístico, dado que el ' +
        'panel no constituye una muestra probabilística de una población sino un conjunto de informantes ' +
        'seleccionados por su competencia. Se conformó un panel de ' + v.panel +
        ' expertos, con representación de los perfiles [clínico, docente, gestor, metodológico y de usuarios], ' +
        'seleccionados según los criterios de [años de experiencia, producción científica en el área, ejercicio ' +
        'actual en el campo]. Se previeron ' + v.rondas + ' rondas y una deserción esperada del 20 al 30 %, por ' +
        'lo que se invitó a [número] expertos.' +
        '\n\nEl consenso se definió a priori como [definición numérica: 70 % o más de calificaciones en las dos ' +
        'categorías superiores, con rango interquartílico menor o igual a 1]. La estabilidad entre rondas se ' +
        'evaluó mediante [criterio]. Para la validez de contenido se contó con ' + v.jueces +
        ' jueces, y se consideraron aceptables los ítems con un índice de validez de contenido igual o superior ' +
        'a ' + r.extra[1][1].replace('.', ',') + ', umbral que corresponde a ese número de jueces.';
    },
    notas: [
      'Sin anonimato entre rondas, sin retroalimentación agregada y sin criterio de consenso previo, el estudio no es un Delphi sino una encuesta de opinión repetida.',
      'Reporte el número de expertos en cada ronda, no solo el inicial: la deserción selectiva puede desplazar el consenso.',
      'Declare cómo se seleccionaron los expertos. «Expertos en el tema» no es un criterio verificable.'
    ],
    cita: ['hsu', 'jandhyala', 'boateng'],
    citaNota: 'Hsu y Sandford; Diamond y colaboradores, J Clin Epidemiol 2014, para los criterios mínimos de reporte.'
  });
})();
