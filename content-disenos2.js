/* ============================================================
   M04 · AMPLIACIÓN
   El «diseño correlacional» de enfermería, educación y ciencias
   sociales, y su traducción a la taxonomía epidemiológica
   ============================================================ */

(function () {
  var m = (window.MODULES || []).filter(function (x) { return x.id === 'disenos'; })[0];
  if (!m) return;
  var i = -1;
  for (var j = 0; j < m.bloques.length; j++) {
    var b = m.bloques[j];
    if (b && b.t === 'h2' && /Justificador de dise/i.test(String(b.x))) { i = j; break; }
  }
  if (i < 0) i = m.bloques.length;

  m.bloques.splice(i, 0,

    { t: 'sep' },
    { t: 'h2', x: 'El «diseño correlacional»: qué es, qué no es y cómo se traduce' },
    { t: 'read', x: [
      'En enfermería, educación, psicología y ciencias sociales es habitual que el apartado de diseño diga ' +
      '«estudio descriptivo correlacional de corte transversal». La expresión viene de una tradición ' +
      'metodológica distinta de la epidemiológica —la de Campbell y Stanley, y en el ámbito hispanohablante ' +
      'la de Hernández Sampieri—, donde los estudios se clasifican por su alcance: exploratorio, descriptivo, ' +
      'correlacional y explicativo. En esa clasificación, «correlacional» designa el alcance de un estudio ' +
      'que busca establecer si dos o más variables varían conjuntamente, sin manipular ninguna de ellas.',

      'El término no está mal usado dentro de su propia tradición, y no hay por qué abandonarlo si su jurado ' +
      'o su facultad lo exige. Lo que sí produce problemas es tratarlo como si fuera un diseño en el sentido ' +
      'epidemiológico, porque no lo es: no dice cuándo se midieron las variables, ni si hubo seguimiento, ni ' +
      'cómo se seleccionaron los participantes, que son justamente las decisiones que determinan qué puede ' +
      'concluirse. «Correlacional» describe la ambición analítica del estudio; «transversal», «cohorte» o ' +
      '«casos y controles» describen su arquitectura temporal. Son dos ejes distintos, y un manuscrito ' +
      'completo declara los dos.',

      'La consecuencia práctica es que casi todo estudio que se presenta como correlacional es, en la ' +
      'taxonomía epidemiológica, un estudio observacional analítico de corte transversal. Escribirlo así no ' +
      'contradice a su asesor: lo completa, y es lo que una revista indexada va a pedir, porque es lo que ' +
      'permite al lector juzgar la validez. La fórmula que resuelve las dos exigencias a la vez es declarar ' +
      'ambos ejes en la misma frase.'
    ]},
    { t: 'tmpl', h: 'Cómo se redacta para satisfacer las dos tradiciones', x:
      'Se trata de un estudio observacional, analítico, de corte transversal, con alcance correlacional, en ' +
      'el que [variable 1] y [variable 2] se midieron simultáneamente en [población] durante [periodo], sin ' +
      'manipulación de ninguna de las variables por parte del investigador.' },

    { t: 'h3', x: 'Correlación, relación, asociación y causalidad no son sinónimos' },
    { t: 'read', x: [
      'Los cuatro términos se usan como intercambiables en la redacción de tesis, y no lo son. Cada uno ' +
      'corresponde a un tipo de variable, a una medida distinta y a una afirmación de distinta fuerza. Elegir ' +
      'mal la palabra no es un descuido de estilo: compromete lo que el estudio puede afirmar, y es de los ' +
      'primeros errores que un revisor metodológico busca.'
    ]},
    { t: 'tabla', head: ['Término', 'Qué afirma exactamente', 'Variables que exige', 'Medida que le corresponde', 'Qué NO autoriza a decir'], rows: [
      ['<b>Correlación</b>',
       'Que dos variables cuantitativas varían conjuntamente, en una dirección y con una fuerza',
       'Las dos continuas u ordinales',
       'r de Pearson, ρ de Spearman, τ de Kendall, con su IC 95 %',
       'Que una produce la otra, ni que una predice a la otra fuera de la muestra'],
      ['<b>Asociación</b>',
       'Que la frecuencia de un desenlace difiere entre categorías de exposición',
       'Al menos una categórica; el desenlace suele ser dicotómico',
       'RP, OR, RR, HR o diferencia de prevalencias, con su IC 95 %',
       'Que la exposición cause el desenlace'],
      ['<b>Relación</b>',
       'Nada preciso: es un término paraguas que cubre a los dos anteriores',
       'Indefinido',
       'Depende de lo que se haya medido',
       'Es admisible en el título cuando no se quiere comprometer la medida, pero en Métodos hay que precisar'],
      ['<b>Concordancia</b>',
       'Que dos mediciones del mismo fenómeno coinciden, no solo que covarían',
       'Dos mediciones de la misma magnitud o del mismo sujeto',
       'Kappa, kappa ponderado, CCI, Bland-Altman',
       'Que los métodos correlacionan: eso es otra cosa y se mide distinto'],
      ['<b>Predicción</b>',
       'Que un modelo anticipa el valor del desenlace en sujetos nuevos',
       'Varias explicativas y un desenlace',
       'Discriminación (AUC, índice c) y calibración',
       'Que las variables del modelo sean causas del desenlace'],
      ['<b>Causalidad</b>',
       'Que intervenir sobre la exposición cambia el desenlace',
       'Exposición asignada, o diseño observacional con identificación causal explícita',
       'Efecto causal promedio, con el supuesto de identificación declarado',
       'Nunca se afirma solo por la magnitud de la asociación ni por el valor p']
    ]},
    { t: 'box', k: 'warn', h: 'El error que se repite en casi todas las tesis correlacionales', x:
      'Se calcula un coeficiente de correlación entre dos variables que no son las dos cuantitativas. Si una ' +
      'de ellas es dicotómica (tiene o no tiene burnout, aprobó o no aprobó), lo que corresponde no es ' +
      'correlación sino comparación de medias o razón de prevalencia, según cuál sea el desenlace. Si las dos ' +
      'son categóricas, corresponde ji cuadrado con su medida de efecto, no un coeficiente de correlación. Y ' +
      'cuando se usa Spearman sobre dos escalas ordinales, el coeficiente es correcto, pero la interpretación ' +
      'debe ser monótona, no lineal, y hay que decirlo.' },
    { t: 'box', k: 'mean', h: 'Qué significa realmente un coeficiente de 0,45 en su tesis', x:
      'Significa que las dos variables comparten el 20 % de su variabilidad, porque lo que mide varianza ' +
      'compartida es r² y no r. El 80 % restante responde a otra cosa. Las etiquetas de «débil, moderada, ' +
      'fuerte» son convenciones de campo, no umbrales universales: en psicometría una correlación de 0,45 ' +
      'entre constructos distintos es notable, y en calibración de instrumentos sería inaceptable. Por eso ' +
      'hay que reportar el coeficiente con su intervalo de confianza y el n, declarar qué convención de ' +
      'etiquetas usa y citarla, y no construir la conclusión sobre el adjetivo.' },

    { t: 'h3', x: 'Qué hay que añadir a un diseño correlacional para que sea publicable' },
    { t: 'read', x: [
      'Un apartado de diseño que solo dice «descriptivo correlacional» deja fuera casi todo lo que la guía ' +
      'STROBE pide. Lo que sigue es lo que hay que añadir, y ninguno de estos puntos contradice el alcance ' +
      'correlacional: lo precisan.'
    ]},
    { t: 'ol', x: [
      '<b>La arquitectura temporal.</b> Transversal, de cohorte o de casos y controles. Si las dos variables ' +
      'se midieron el mismo día, es transversal, y hay que decirlo porque de ahí se sigue que no hay temporalidad.',
      '<b>Quién es la población y cómo se llegó a ella.</b> Población diana, población accesible, marco ' +
      'muestral y método de muestreo. Si fue por conveniencia, se declara como no probabilístico y se discute ' +
      'la limitación de representatividad, en lugar de calcular un margen de error que no corresponde.',
      '<b>El papel de cada variable.</b> Cuál es la exposición, cuál el desenlace y cuáles los confusores. ' +
      'Un estudio correlacional sin dirección declarada produce matrices de correlación de veinte por veinte ' +
      'donde el lector no sabe qué se quería responder.',
      '<b>El control de confusión.</b> Si solo hay correlaciones crudas, cualquier asociación observada puede ' +
      'deberse a una tercera variable. Lo que convierte un correlacional descriptivo en un correlacional ' +
      'analítico defendible es un modelo multivariable con covariables elegidas a priori.',
      '<b>La medida de efecto, no solo el coeficiente.</b> Si el desenlace es dicotómico, reporte razón de ' +
      'prevalencia cruda y ajustada con su intervalo, que es lo que el módulo M10 desarrolla. El coeficiente ' +
      'de correlación por sí solo rara vez responde una pregunta clínica o educativa.',
      '<b>El verbo del título y de la conclusión.</b> «Relación entre» o «asociación entre», nunca ' +
      '«influencia de», «efecto de» ni «impacto de», porque el investigador no asignó nada.'
    ]},
    { t: 'exmp', x:
      '<b>Antes.</b> «Diseño descriptivo correlacional. Se aplicó el cuestionario a 180 enfermeras. Se halló ' +
      'una correlación significativa entre el clima laboral y el burnout (r = −0,42; p &lt; 0,001), lo que ' +
      'demuestra la influencia del clima laboral sobre el burnout.»<br><br>' +
      '<b>Después.</b> «Estudio observacional analítico de corte transversal, con alcance correlacional, en ' +
      '180 enfermeras de dos hospitales de tercer nivel, muestreo no probabilístico por conveniencia. El ' +
      'clima laboral (escala X, α = 0,88) y el burnout (MBI, α = 0,91) se midieron simultáneamente. Se ' +
      'observó una correlación inversa de magnitud moderada entre ambas puntuaciones (ρ de Spearman −0,42; ' +
      'IC 95 % −0,54 a −0,29), que corresponde a un 18 % de varianza compartida. La prevalencia de burnout ' +
      'fue del 38,9 %; la razón de prevalencia ajustada por edad, años de servicio y turno fue de 1,46 ' +
      '(IC 95 % 1,12 a 1,90) para quienes puntuaron en el cuartil inferior de clima laboral. El diseño no ' +
      'permite establecer temporalidad ni descartar causalidad inversa.»' },
    { t: 'ref', ids: ['hernandezSampieri', 'campbellStanley', 'strobe', 'mukaka', 'barros'],
      nota: 'Las dos primeras obras son la fuente de la clasificación por alcance; STROBE es lo que exige la revista. Declarar los dos ejes satisface a ambas.' }
  );
})();
