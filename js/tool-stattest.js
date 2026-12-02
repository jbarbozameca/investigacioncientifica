/* ============================================================
   ÁRBOL DE DECISIÓN DEL DISEÑO  ·  SELECTOR DE PRUEBA ESTADÍSTICA
   ============================================================ */
(function () {
  'use strict';
  var E = T.esc;

  /* ============================================================
     1. ÁRBOL DE DECISIÓN DEL DISEÑO
     ============================================================ */
  var Q = [
    { id: 'q1', lb: '¿Cuál es la naturaleza de la pregunta?', ops: [
      ['cuanti', 'Cuantificar: cuántos, cuánto, cuánto más'],
      ['cuali', 'Comprender: cómo lo vive, qué significa, cómo ocurre el proceso'],
      ['mixto', 'Las dos cosas, con integración deliberada'],
      ['sintesis', 'Sintetizar lo que ya está publicado']
    ]},
    { id: 'q2', lb: '¿Quién asignó la exposición, el tratamiento o la intervención?', si: { q1: 'cuanti' }, ops: [
      ['inv_rand', 'El investigador, mediante un procedimiento aleatorio'],
      ['inv_norand', 'El investigador, pero sin aleatorizar'],
      ['nadie', 'Nadie: ya estaba presente en la vida del participante'],
      ['sin_exp', 'No hay exposición: solo quiero describir o medir frecuencia']
    ]},
    { id: 'q3', lb: '¿Hay un grupo de comparación?', si: { q1: 'cuanti' }, ops: [
      ['si_conc', 'Sí, concurrente'],
      ['si_hist', 'Sí, pero histórico o en otro periodo'],
      ['si_mismo', 'Sí: el mismo sujeto en otro momento o condición'],
      ['no', 'No hay comparación']
    ]},
    { id: 'q4', lb: '¿Cómo se ordenan en el tiempo la exposición y el desenlace?', si: { q1: 'cuanti' }, ops: [
      ['ade', 'Clasifico por exposición y espero o cuento el desenlace después'],
      ['atras', 'Parto del desenlace y averiguo la exposición previa'],
      ['sim', 'Mido las dos cosas en el mismo momento'],
      ['serie', 'Tengo muchas mediciones repetidas del desenlace en el tiempo']
    ]},
    { id: 'q5', lb: '¿Cuál es la unidad que se asigna o se selecciona?', si: { q1: 'cuanti' }, ops: [
      ['ind', 'El individuo'],
      ['grupo', 'Un grupo completo: aula, servicio, establecimiento, comunidad'],
      ['agreg', 'Solo tengo datos agregados por territorio o periodo']
    ]},
    { id: 'q6', lb: '¿El objetivo es evaluar una prueba, un modelo o un instrumento?', si: { q1: 'cuanti' }, ops: [
      ['no', 'No: evalúo una exposición o una intervención'],
      ['diag', 'Sí: la capacidad de una prueba para clasificar frente a una referencia'],
      ['pron', 'Sí: estimar la probabilidad de un desenlace futuro'],
      ['instr', 'Sí: las propiedades de medición de un instrumento']
    ]},
    { id: 'q7', lb: '¿Qué aproximación cualitativa corresponde a su objeto?', si: { q1: 'cuali' }, ops: [
      ['feno', 'La experiencia vivida de un fenómeno'],
      ['tf', 'Un proceso social del que quiero construir una teoría'],
      ['etno', 'La cultura y las prácticas de un grupo en su contexto'],
      ['caso', 'Un caso delimitado en profundidad, con varias fuentes'],
      ['narr', 'La historia y la trayectoria de unas pocas personas'],
      ['accion', 'Transformar una práctica junto con los participantes'],
      ['contenido', 'El contenido manifiesto de documentos, discursos o registros']
    ]},
    { id: 'q8', lb: '¿Cuál es la unidad de análisis de la síntesis?', si: { q1: 'sintesis' }, ops: [
      ['prim', 'Estudios primarios, con una pregunta específica y combinación estadística posible'],
      ['prim_amp', 'Estudios primarios, con una pregunta amplia y sin combinación'],
      ['rs', 'Revisiones sistemáticas ya publicadas'],
      ['teo', 'Los marcos teóricos usados en un campo'],
      ['biblio', 'Los metadatos de la producción científica']
    ]}
  ];

  function decide(a) {
    var out = [];
    function add(nombre, razon, mod, cal) { out.push({ n: nombre, r: razon, m: mod, c: cal }); }

    if (a.q1 === 'cuali') {
      var map = {
        feno: ['Fenomenología descriptiva o hermenéutica',
          'El objeto es la experiencia vivida, de modo que el análisis busca la estructura esencial del fenómeno tal como se presenta a la conciencia de quien lo vive.',
          'educacion', 'Entrevistas en profundidad, 10 a 15 participantes; análisis de Colaizzi, Giorgi o van Manen.'],
        tf: ['Teoría fundamentada',
          'El objeto es un proceso social y el propósito es generar una teoría sustantiva desde los datos, con muestreo teórico y comparación constante.',
          'educacion', '20 a 30 entrevistas con muestreo teórico; codificación abierta, axial y selectiva o codificación inicial y focalizada.'],
        etno: ['Etnografía',
          'El objeto es la cultura de un grupo en su propio contexto, lo que exige observación participante prolongada.',
          'educacion', 'Trabajo de campo prolongado, notas de campo, informantes clave; secuencia de observación descriptiva, focalizada y selectiva.'],
        caso: ['Estudio de caso',
          'Hay un caso delimitado cuyo estudio en profundidad, con múltiples fuentes de evidencia, responde la pregunta.',
          'educacion', 'Proposiciones teóricas, unidades de análisis, triangulación de fuentes y cadena de evidencia (Yin) o interpretación naturalista (Stake).'],
        narr: ['Investigación narrativa',
          'El objeto es la trayectoria y el sentido que las personas dan a su propia historia.',
          'educacion', 'Pocos participantes, entrevistas sucesivas, análisis de la estructura narrativa y de los hitos biográficos.'],
        accion: ['Investigación-acción participativa',
          'El propósito no es solo describir sino transformar la práctica junto con los participantes, en ciclos sucesivos.',
          'educacion', 'Ciclos de planificación, acción, observación y reflexión; los participantes son coinvestigadores.'],
        contenido: ['Análisis de contenido o análisis del discurso',
          'El objeto son textos, documentos o registros, y el propósito es sistematizar su contenido o desentrañar sus operaciones discursivas.',
          'educacion', 'Libro de códigos con definiciones, codificación por duplicado y fiabilidad entre codificadores (contenido); tres dimensiones de texto, práctica discursiva y práctica social (discurso crítico).']
      };
      var m = map[a.q7];
      if (m) add(m[0], m[1], m[2], m[3]);
      else add('Diseño cualitativo', 'Defina primero la aproximación: el objeto determina el método.', 'educacion', '');
      return out;
    }

    if (a.q1 === 'mixto') {
      add('Estudio de métodos mixtos',
        'La pregunta exige cuantificar y comprender, de modo que se requieren los dos tipos de datos con integración explícita.',
        'educacion',
        'Elija el diseño según el orden y el propósito: convergente paralelo si ambos componentes son simultáneos; secuencial explicativo si lo cualitativo explica resultados cuantitativos; secuencial exploratorio si lo cualitativo precede y lo cuantitativo mide lo que emergió. Declare el punto de interfaz de la integración.');
      return out;
    }

    if (a.q1 === 'sintesis') {
      var ms = {
        prim: ['Revisión sistemática con meta-análisis',
          'La pregunta es específica, los estudios primarios son suficientemente homogéneos y la combinación estadística es posible e informativa.',
          'disenos', 'PRISMA 2020, registro previo, varianza inversa con efectos aleatorios, τ², I², intervalo de predicción y certeza GRADE.'],
        prim_amp: ['Revisión de alcance',
          'La pregunta es amplia y heterogénea, y el propósito es mapear la evidencia existente e identificar vacíos.',
          'disenos', 'PRISMA-ScR y marco del Instituto Joanna Briggs; no se evalúa riesgo de sesgo ni se combinan resultados.'],
        rs: ['Revisión paraguas',
          'Ya existen varias revisiones sistemáticas sobre el campo, de modo que la unidad de análisis son esas revisiones.',
          'disenos', 'AMSTAR 2 para la calidad de las revisiones incluidas y área corregida cubierta para el solapamiento de estudios primarios.'],
        teo: ['Revisión de teorías',
          'El objeto es el aparato teórico del campo: qué marcos se han usado y cómo.',
          'educacion', 'Marco BeHEMoTh para la formulación y búsqueda; mapeo de teorías por frecuencia y por uso.'],
        biblio: ['Estudio bibliométrico',
          'El objeto es la producción científica misma: su volumen, colaboración y estructura temática.',
          'disenos', 'Declare base de datos, fecha exacta de extracción, ecuación completa y software; combine análisis de desempeño con mapeo científico.']
      };
      var k = ms[a.q8];
      if (k) add(k[0], k[1], k[2], k[3]);
      return out;
    }

    /* cuantitativo */
    if (a.q6 === 'diag') {
      add('Estudio de exactitud diagnóstica, con diseño de cohorte diagnóstica',
        'El objetivo es la capacidad de clasificación de una prueba frente a una referencia, no su efecto sobre un desenlace clínico.',
        'disenos', 'Aplique prueba y referencia a todos los participantes con sospecha, con enmascaramiento mutuo; STARD 2015, QUADAS-2 y tamaño de muestra con la fórmula de Buderer (SS-10).');
      return out;
    }
    if (a.q6 === 'pron') {
      add('Estudio de pronóstico o de desarrollo y validación de un modelo de predicción',
        'El objetivo es estimar la probabilidad de un desenlace futuro a partir de predictores medidos antes de él.',
        'disenos', 'Cohorte con seguimiento; predictores preespecificados; discriminación, calibración y utilidad clínica; TRIPOD+AI y tamaño de muestra con los criterios de Riley (SS-15).');
      return out;
    }
    if (a.q6 === 'instr') {
      add('Estudio instrumental o psicométrico',
        'El objetivo son las propiedades de medición del instrumento y no una relación entre variables.',
        'instrumentos', 'Adaptación transcultural según Beaton; análisis factorial exploratorio y confirmatorio; alfa y omega; coeficiente de correlación intraclase; COSMIN; tamaño con SS-18.');
      return out;
    }

    if (a.q2 === 'sin_exp' || a.q3 === 'no') {
      if (a.q5 === 'agreg') {
        add('Estudio ecológico descriptivo',
          'La unidad de observación es el grupo o el territorio y el propósito es describir la distribución del fenómeno.',
          'disenos', 'Declare la unidad agregada y la fuente oficial; las asociaciones no se interpretan a nivel individual.');
      } else {
        add('Transversal descriptivo',
          'No hay exposición asignada ni grupo de comparación: el propósito es estimar la frecuencia del fenómeno y describir la población.',
          'disenos', 'Marco CoCoPop; prevalencia con intervalo de confianza del 95 %; tamaño con SS-1; STROBE.');
        add('Serie de casos consecutivos',
          'Alternativa cuando los participantes se definen por compartir una condición o un procedimiento y no existe denominador poblacional.',
          'disenos', 'La consecutividad es el requisito: todos los que cumplieron criterios en el periodo, sin selección por características.');
      }
      return out;
    }

    if (a.q2 === 'inv_rand') {
      if (a.q5 === 'grupo') {
        add('Ensayo aleatorizado por conglomerados',
          'La intervención se aplica necesariamente al grupo, o existe riesgo de contaminación entre participantes del mismo entorno.',
          'disenos', 'Efecto de diseño en el cálculo de muestra (SS-13); análisis con modelos mixtos o ecuaciones de estimación generalizadas; CONSORT, extensión para conglomerados. Si todos deben recibir la intervención, considere el diseño escalonado.');
      } else if (a.q3 === 'si_mismo') {
        add('Ensayo cruzado',
          'El mismo participante recibe las dos condiciones en orden aleatorizado, lo que elimina la variabilidad entre personas.',
          'disenos', 'Exige condición estable, efecto reversible y periodo de lavado justificado; evalúe efecto de periodo y de arrastre; tamaño con SS-13b.');
      } else {
        add('Ensayo clínico aleatorizado de grupos paralelos',
          'La asignación aleatoria por el investigador hace comparables los grupos respecto de los factores pronósticos conocidos y desconocidos, lo que permite afirmaciones causales.',
          'disenos', 'Declare generación de la secuencia, ocultamiento de la asignación y enmascaramiento; análisis primario por intención de tratar; registro previo; CONSORT 2025 y SPIRIT 2025 para el protocolo. Si el objetivo es demostrar que no es peor, use el marco de no inferioridad (SS-11).');
      }
      return out;
    }

    if (a.q2 === 'inv_norand') {
      if (a.q4 === 'serie') {
        add('Series temporales interrumpidas',
          'Hay múltiples mediciones regulares antes y después de una fecha de intervención identificable, lo que permite separar el cambio de nivel del cambio de pendiente.',
          'disenos', 'Al menos ocho puntos antes y ocho después; regresión segmentada con corrección de autocorrelación y control de estacionalidad; añada una serie de control no expuesta.');
      } else if (a.q3 === 'si_conc' || a.q3 === 'si_hist') {
        add('Cuasi-experimental con grupo control no equivalente',
          'El investigador aplica la intervención pero la asignación no es aleatoria, de modo que la comparabilidad inicial no está garantizada por el diseño.',
          'disenos', 'Medición basal de desenlace y covariables; análisis de covarianza con el basal como covariable, emparejamiento o puntaje de propensión; ROBINS-I para el riesgo de sesgo.');
        add('Diferencias en diferencias',
          'Alternativa cuando se dispone de mediciones antes y después en el grupo expuesto y en un grupo de comparación.',
          'disenos', 'Verifique el supuesto de tendencias paralelas con varios periodos previos; errores estándar agrupados por unidad.');
      } else {
        add('Antes y después de un solo grupo',
          'Es el diseño que queda cuando no hay grupo de comparación ni mediciones repetidas suficientes, y es el más débil de los que aún se publican.',
          'disenos', 'No permite descartar maduración, regresión a la media ni eventos concurrentes; el verbo admisible es «se observó un cambio de», no «el efecto fue». Si puede conseguir varias mediciones previas, conviértalo en series temporales interrumpidas.');
      }
      return out;
    }

    /* observacional analítico */
    if (a.q5 === 'agreg') {
      add('Estudio ecológico analítico',
        'Solo hay datos agregados, de modo que la unidad de observación es el grupo.',
        'disenos', 'Declare la falacia ecológica como limitación definitoria: las asociaciones entre promedios no se transfieren al nivel individual.');
      return out;
    }
    if (a.q4 === 'ade') {
      add('Cohorte' + (a.q3 === 'si_hist' ? ' retrospectiva' : ' prospectiva'),
        'La clasificación se hace por exposición y el desenlace se verifica después de ella, lo que establece la secuencia temporal y permite estimar incidencia.',
        'disenos', a.q3 === 'si_hist'
          ? 'Defina la fecha índice y use solo información anterior a ella para la exposición, para evitar el sesgo de inmortalidad temporal; STROBE y RECORD; tamaño con SS-7 o SS-12.'
          : 'Controle las pérdidas de seguimiento y verifique el desenlace con evaluadores que desconozcan la exposición; STROBE; tamaño con SS-7 o SS-12.');
      if (a.q3 === 'si_mismo') {
        add('Series de casos autocontroladas',
          'Alternativa si la exposición es intermitente y el participante puede servir como su propio control a lo largo del tiempo.',
          'disenos', 'Regresión de Poisson condicional estratificada por individuo; verifique que el evento no modifique la exposición posterior.');
      }
      return out;
    }
    if (a.q4 === 'atras') {
      add('Casos y controles',
        'Se parte del desenlace y se indaga la exposición previa, lo que lo hace eficiente para desenlaces raros o de latencia larga.',
        'disenos', 'La decisión que define la calidad es el origen de los controles: deben provenir de la misma población base que los casos. Mida la exposición con fuentes anteriores al diagnóstico y con entrevistadores ciegos; tamaño con SS-6.');
      add('Casos y controles anidado en una cohorte',
        'Versión preferible si existe una cohorte con información basal: elimina el sesgo de recuerdo y define explícitamente la población base.',
        'disenos', 'Muestreo de controles por conjunto de riesgo; regresión logística condicional o modelo de Cox.');
      return out;
    }
    if (a.q4 === 'sim') {
      add('Transversal analítico',
        'La exposición y el desenlace se miden simultáneamente, por lo que el diseño estima asociación pero no permite establecer qué ocurrió primero.',
        'disenos', 'Reporte razón de prevalencias con regresión de Poisson con varianza robusta si el desenlace supera el 10 %; el verbo admisible es «se asocia con»; STROBE; tamaño con SS-4.');
      return out;
    }
    if (a.q4 === 'serie') {
      add('Series temporales (observacional)',
        'Hay múltiples mediciones del desenlace en el tiempo sin intervención asignada por el investigador.',
        'disenos', 'Modele tendencia, estacionalidad y autocorrelación; si existe un punto de corte identificable, considere series temporales interrumpidas.');
      return out;
    }
    add('Falta información para cerrar la decisión',
      'Responda la dirección temporal y la unidad de asignación para que el árbol pueda concluir.', 'disenos', '');
    return out;
  }

  window.TOOLS['arbol'] = function (node) {
    var a = T.get('arbol', {});
    function paint() {
      var h = '<div class="card">';
      Q.forEach(function (q) {
        if (q.si) {
          var ok = Object.keys(q.si).every(function (k) { return a[k] === q.si[k]; });
          if (!ok) return;
        }
        h += '<div class="fld"><label class="lb">' + q.lb + '</label><select data-arb="' + q.id + '">' +
          '<option value="">— elegir —</option>' +
          q.ops.map(function (o) {
            return '<option value="' + o[0] + '"' + (a[q.id] === o[0] ? ' selected' : '') + '>' + E(o[1]) + '</option>';
          }).join('') + '</select></div>';
      });
      h += '<div class="toolbar"><button class="btn sm" id="arbReset">Reiniciar</button></div></div>';

      if (a.q1) {
        var res = decide(a);
        h += res.map(function (r, i) {
          return '<div class="box ' + (i === 0 ? 'case' : 'note') + '"><h4>' +
            (i === 0 ? 'Diseño que corresponde' : 'Alternativa a considerar') + '</h4>' +
            '<p style="font-family:var(--serif);font-size:18px;font-weight:600;margin-bottom:8px">' + E(r.n) + '</p>' +
            '<p><b>Por qué:</b> ' + E(r.r) + '</p>' +
            (r.c ? '<p><b>Qué hay que resolver en consecuencia:</b> ' + E(r.c) + '</p>' : '') +
            (r.m ? '<p><a href="#' + r.m + '" data-nav="' + r.m + '">Ver la ficha completa de este diseño →</a></p>' : '') +
            '</div>';
        }).join('');
      }
      node.innerHTML = h;
    }
    paint();
    node.addEventListener('change', function (e) {
      if (e.target.matches('[data-arb]')) {
        a[e.target.getAttribute('data-arb')] = e.target.value;
        if (e.target.getAttribute('data-arb') === 'q1') {
          ['q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8'].forEach(function (k) { delete a[k]; });
        }
        T.set('arbol', a); paint();
      }
    });
    node.addEventListener('click', function (e) {
      if (e.target.id === 'arbReset') { a = {}; T.set('arbol', a); paint(); }
    });
  };

  /* ============================================================
     2. SELECTOR DE PRUEBA ESTADÍSTICA
     ============================================================ */
  var PQ = [
    { id: 'p1', lb: '¿Qué tipo de variable es el desenlace?', ops: [
      ['num', 'Numérica: continua o de conteo'],
      ['bin', 'Categórica dicotómica'],
      ['cat', 'Categórica con tres o más categorías sin orden'],
      ['ord', 'Ordinal'],
      ['tiempo', 'Tiempo hasta que ocurre un evento, con censura'],
      ['tasa', 'Conteo de eventos por persona-tiempo']
    ]},
    { id: 'p2', lb: '¿Qué quiere responder?', ops: [
      ['desc', 'Describir el desenlace en un solo grupo'],
      ['comp', 'Comparar el desenlace entre grupos'],
      ['asoc', 'Estimar la asociación con una exposición, ajustando por confusores'],
      ['rel', 'Ver cómo covarían dos variables numéricas, sin desenlace definido'],
      ['conc', 'Evaluar si dos mediciones o dos observadores concuerdan'],
      ['pred', 'Predecir el desenlace a partir de varios predictores']
    ]},
    { id: 'p3', lb: '¿Cuántos grupos compara?', si: { p2: 'comp' }, ops: [
      ['dos', 'Dos'], ['mas', 'Tres o más'], ['uno_ref', 'Uno, contra un valor de referencia']
    ]},
    { id: 'p4', lb: '¿Las observaciones de los grupos son independientes?', si: { p2: 'comp' }, ops: [
      ['indep', 'Sí: personas distintas en cada grupo'],
      ['pareado', 'No: el mismo sujeto medido dos o más veces, o pares apareados'],
      ['anidado', 'No: están agrupadas en conglomerados (aulas, servicios, centros)']
    ]},
    { id: 'p5', lb: 'Si el desenlace es numérico, ¿la distribución es aproximadamente simétrica y la muestra suficiente?',
      si: { p1: 'num' }, ops: [
      ['si', 'Sí: simétrica, o n por grupo mayor de 30'],
      ['no', 'No: asimétrica con muestra pequeña, o hay valores extremos influyentes']
    ]},
    { id: 'p6', lb: '¿Cuál es la frecuencia del desenlace, si es dicotómico?', si: { p1: 'bin' }, ops: [
      ['raro', 'Menor del 10 %'], ['frec', '10 % o más']
    ]}
  ];

  function recomienda(a) {
    var out = { prueba: '', alt: '', medida: '', como: '', r: '', spss: '', nota: '', ojo: '' };
    var np = a.p5 === 'no';

    if (a.p2 === 'conc') {
      if (a.p1 === 'num') {
        out.prueba = 'Coeficiente de correlación intraclase y análisis de Bland y Altman';
        out.alt = 'Coeficiente de correlación de concordancia de Lin';
        out.medida = 'Coeficiente de correlación intraclase con su intervalo de confianza; sesgo medio y límites de concordancia';
        out.como = 'Reporte el modelo y la forma del coeficiente (dos vías, efectos aleatorios o mixtos, acuerdo absoluto o consistencia) y la interpretación según Koo y Li. El gráfico de Bland y Altman muestra la diferencia frente al promedio de ambas mediciones.';
        out.ojo = 'No use el coeficiente de Pearson para concordancia: dos métodos pueden correlacionar perfectamente y diferir de forma sistemática en una constante.';
        out.r = 'irr::icc(datos[,c("m1","m2")], model="twoway", type="agreement")\nBlandAltmanLeh::bland.altman.plot(m1, m2)';
        out.spss = 'Analizar → Escala → Análisis de fiabilidad → Estadísticos → Coeficiente de correlación intraclase';
      } else {
        out.prueba = 'Kappa de Cohen, o kappa ponderado si las categorías son ordinales';
        out.alt = 'Kappa de Fleiss si hay más de dos observadores; alfa de Krippendorff para análisis de contenido';
        out.medida = 'Kappa con su intervalo de confianza del 95 %, además del acuerdo observado en porcentaje';
        out.como = 'Reporte el acuerdo observado y el kappa: con prevalencias muy desbalanceadas el kappa puede ser bajo aun con acuerdo alto, y esa paradoja debe explicarse. Interprete con la escala de Landis y Koch.';
        out.r = 'irr::kappa2(datos[,c("obs1","obs2")], weight="squared")';
        out.spss = 'Analizar → Estadísticos descriptivos → Tablas de contingencia → Estadísticos → Kappa';
      }
      return out;
    }

    if (a.p2 === 'rel') {
      out.prueba = np ? 'Coeficiente de correlación de Spearman' : 'Coeficiente de correlación de Pearson';
      out.alt = 'Tau de Kendall si hay muchos empates o la muestra es pequeña';
      out.medida = 'Coeficiente con intervalo de confianza del 95 %, y r² como varianza compartida';
      out.como = 'Acompañe siempre el coeficiente con el diagrama de dispersión: coeficientes idénticos corresponden a nubes de puntos muy distintas. Reporte r², que es la información que el lector necesita para juzgar la relevancia.';
      out.ojo = 'Si una de las dos variables es el desenlace y la otra la exposición, la pregunta es de asociación y no de correlación: corresponde una medida de efecto, no un coeficiente de correlación.';
      out.r = 'cor.test(x, y, method="' + (np ? 'spearman' : 'pearson') + '")';
      out.spss = 'Analizar → Correlaciones → Bivariadas';
      return out;
    }

    if (a.p1 === 'tiempo') {
      if (a.p2 === 'comp' || a.p2 === 'asoc') {
        out.prueba = 'Estimador de Kaplan-Meier con prueba de rangos logarítmicos; modelo de riesgos proporcionales de Cox para el ajuste';
        out.alt = 'Modelos de riesgos competitivos (Fine y Gray) si existen eventos que impiden observar el de interés; modelos paramétricos si los riesgos no son proporcionales';
        out.medida = 'Razón de riesgos instantáneos con intervalo de confianza del 95 %; supervivencia a plazos fijos; mediana de supervivencia';
        out.como = 'Presente las curvas con la tabla de sujetos en riesgo bajo el eje. Verifique los riesgos proporcionales con residuos de Schoenfeld y con el contraste de la interacción con el tiempo, y declare el resultado de esa verificación.';
        out.ojo = 'Si las curvas se cruzan, la razón de riesgos promedia efectos que cambian de dirección y deja de ser interpretable. Reporte entonces la diferencia de supervivencia media restringida o el análisis por periodos.';
        out.r = 'survival::survfit(Surv(tiempo, evento) ~ grupo)\nsurvival::coxph(Surv(tiempo, evento) ~ exposicion + covariables)\nsurvival::cox.zph(modelo)';
        out.spss = 'Analizar → Supervivencia → Kaplan-Meier; Analizar → Supervivencia → Regresión de Cox';
      } else {
        out.prueba = 'Estimador de Kaplan-Meier';
        out.medida = 'Supervivencia a plazos fijos con intervalo de confianza; mediana de supervivencia';
        out.como = 'Reporte la mediana con su intervalo de confianza y la supervivencia a los plazos de interés clínico, con el número de sujetos en riesgo en cada momento.';
        out.r = 'survival::survfit(Surv(tiempo, evento) ~ 1)';
      }
      return out;
    }

    if (a.p1 === 'tasa') {
      out.prueba = 'Regresión de Poisson con término de desplazamiento del logaritmo del tiempo de observación';
      out.alt = 'Regresión binomial negativa si hay sobredispersión; modelos de Poisson con ceros inflados si abundan los ceros estructurales';
      out.medida = 'Razón de tasas de incidencia con intervalo de confianza del 95 %';
      out.como = 'Incluya obligatoriamente el desplazamiento por personas-tiempo: sin él el modelo compara conteos y no tasas. Verifique la sobredispersión comparando la varianza con la media y mediante el estadístico de dispersión.';
      out.r = 'glm(eventos ~ exposicion + covariables + offset(log(personas_tiempo)), family=poisson)\nMASS::glm.nb(...)';
      out.spss = 'Analizar → Modelos lineales generalizados → Poisson con logaritmo como función de enlace';
      return out;
    }

    if (a.p2 === 'asoc' || a.p2 === 'pred') {
      if (a.p1 === 'bin') {
        if (a.p6 === 'frec') {
          out.prueba = 'Regresión de Poisson con varianza robusta, o regresión log-binomial';
          out.alt = 'Regresión logística si el diseño es de casos y controles, donde la razón de momios es la medida natural';
          out.medida = 'Razón de prevalencias o razón de riesgos con intervalo de confianza del 95 %';
          out.como = 'Con desenlaces frecuentes la razón de momios se aparta de la razón de riesgos y exagera la asociación. La regresión de Poisson con varianza robusta estima directamente la razón de prevalencias y es la opción adecuada en transversales analíticos.';
          out.r = 'm <- glm(y ~ x + covariables, family=poisson(link="log"))\nlmtest::coeftest(m, vcov=sandwich::vcovHC(m, type="HC0"))';
        } else {
          out.prueba = 'Regresión logística múltiple';
          out.alt = 'Regresión logística condicional si los datos son apareados; regresión penalizada si hay pocos eventos';
          out.medida = 'Razón de momios ajustada con intervalo de confianza del 95 %';
          out.como = 'Seleccione las covariables con el grafo causal y no por significación univariada. Verifique linealidad de las variables continuas en la escala del logito, ausencia de colinealidad severa y el número de eventos por variable.';
          out.r = 'glm(y ~ x + covariables, family=binomial)\ncar::vif(modelo)';
          out.spss = 'Analizar → Regresión → Logística binaria';
        }
        out.ojo = 'Verifique al menos diez eventos por grado de libertad del modelo (SS-14). Con menos, reduzca el modelo con criterio causal, use puntaje de propensión o aplique regresión penalizada.';
      } else if (a.p1 === 'num') {
        out.prueba = 'Regresión lineal múltiple';
        out.alt = 'Regresión robusta si hay valores extremos influyentes; regresión cuantílica si interesa la mediana condicional; modelos mixtos si los datos están anidados';
        out.medida = 'Coeficiente β con intervalo de confianza del 95 %, en las unidades del desenlace';
        out.como = 'Verifique los supuestos sobre los residuos: linealidad, homocedasticidad, normalidad y ausencia de observaciones influyentes. Modele la no linealidad con splines restringidos antes de recurrir a la categorización.';
        out.r = 'lm(y ~ x + covariables)\nplot(modelo)  # diagnóstico de residuos\nrms::rcs(x, 4)  # splines';
        out.spss = 'Analizar → Regresión → Lineal';
      } else if (a.p1 === 'ord') {
        out.prueba = 'Regresión logística ordinal de odds proporcionales';
        out.alt = 'Regresión multinomial si se rechaza el supuesto de odds proporcionales';
        out.medida = 'Razón de momios acumulada con intervalo de confianza del 95 %';
        out.como = 'Contraste el supuesto de odds proporcionales. Si no se cumple, el modelo multinomial o el de odds proporcionales parciales son las alternativas.';
        out.r = 'MASS::polr(y ~ x + covariables, Hess=TRUE)\nbrant::brant(modelo)';
      } else {
        out.prueba = 'Regresión logística multinomial';
        out.medida = 'Razón de momios por categoría frente a la de referencia, con intervalo de confianza del 95 %';
        out.como = 'Declare cuál es la categoría de referencia: toda la interpretación depende de ella.';
        out.r = 'nnet::multinom(y ~ x + covariables)';
      }
      if (a.p4 === 'anidado') {
        out.alt = 'Las observaciones están anidadas: use modelos mixtos con efecto aleatorio de conglomerado o ecuaciones de estimación generalizadas. ' + out.alt;
        out.ojo = (out.ojo || '') + ' Analizar datos anidados como independientes produce intervalos de confianza falsamente estrechos.';
      }
      if (a.p2 === 'pred') {
        out.como += ' Para un modelo de predicción, reporte además discriminación (estadístico C), calibración (gráfico, pendiente e intercepto) y utilidad clínica (curva de decisión), con validación interna por remuestreo y corrección del optimismo.';
      }
      return out;
    }

    if (a.p2 === 'desc') {
      if (a.p1 === 'num') {
        out.prueba = np ? 'Mediana y rango interquartílico' : 'Media y desviación estándar';
        out.alt = 'Reporte ambas si la distribución es dudosa; añada mínimo, máximo y número de datos faltantes';
        out.como = 'Elija el resumen por la forma de la distribución, no por costumbre. Acompañe con un histograma o un gráfico de caja en el material suplementario.';
        out.ojo = 'La prueba de normalidad no debe decidir por sí sola: con muestras grandes rechaza desviaciones triviales y con muestras pequeñas no detecta desviaciones importantes. Decida con el histograma y con el sentido de la variable.';
        out.r = np ? 'median(x); quantile(x, c(.25,.75))' : 'mean(x); sd(x)';
      } else {
        out.prueba = 'Frecuencia absoluta y relativa';
        out.medida = 'n (%) con intervalo de confianza del 95 % para la proporción principal';
        out.como = 'Declare el denominador de cada porcentaje y el número de datos faltantes. Para proporciones cercanas a 0 o a 1 use el intervalo de Wilson o el exacto de Clopper-Pearson en lugar del normal.';
        out.r = 'table(x); prop.table(table(x)); binom.test(k, n)';
      }
      return out;
    }

    /* comparación */
    if (a.p1 === 'num') {
      if (a.p3 === 'dos' && a.p4 === 'indep') {
        out.prueba = np ? 'Prueba U de Mann-Whitney' : 'Prueba t de Student para muestras independientes';
        out.alt = np ? 'Prueba t con corrección de Welch si solo preocupa la heterocedasticidad' : 'Prueba t de Welch si las varianzas difieren, que conviene como opción por defecto';
        out.medida = 'Diferencia de medias con intervalo de confianza del 95 %, o diferencia de medianas con intervalo por remuestreo';
        out.como = 'Reporte la diferencia con su intervalo de confianza y no solo el valor p. La prueba U contrasta el desplazamiento de las distribuciones, de modo que su resultado se acompaña de medianas y de la diferencia de medianas, no de medias.';
        out.r = np ? 'wilcox.test(y ~ grupo, conf.int=TRUE)' : 't.test(y ~ grupo)  # Welch por defecto';
        out.spss = np ? 'Analizar → Pruebas no paramétricas → Muestras independientes' : 'Analizar → Comparar medias → Prueba t para muestras independientes';
      } else if (a.p3 === 'dos' && a.p4 === 'pareado') {
        out.prueba = np ? 'Prueba de los rangos con signo de Wilcoxon' : 'Prueba t para muestras relacionadas';
        out.medida = 'Diferencia media intraindividual con intervalo de confianza del 95 %';
        out.como = 'La unidad de análisis es la diferencia dentro de cada sujeto. Reporte el promedio de esas diferencias con su intervalo, no los dos promedios por separado.';
        out.r = np ? 'wilcox.test(antes, despues, paired=TRUE, conf.int=TRUE)' : 't.test(antes, despues, paired=TRUE)';
      } else if (a.p3 === 'mas' && a.p4 === 'indep') {
        out.prueba = np ? 'Prueba de Kruskal-Wallis' : 'Análisis de varianza de un factor';
        out.alt = 'Comparaciones múltiples posteriores con corrección: Tukey tras el análisis de varianza, Dunn tras Kruskal-Wallis';
        out.medida = 'Diferencias entre pares con intervalo de confianza ajustado por multiplicidad; medida de tamaño del efecto (eta cuadrado parcial u omega cuadrado)';
        out.como = 'La prueba global solo dice que hay alguna diferencia. Lo informativo son las comparaciones por pares con corrección y su magnitud. Si existe una hipótesis sobre un contraste concreto, preespecifíquelo en lugar de comparar todos contra todos.';
        out.r = np ? 'kruskal.test(y ~ grupo); dunn.test::dunn.test(y, grupo)' : 'aov(y ~ grupo); TukeyHSD(modelo)';
      } else if (a.p3 === 'mas' && a.p4 === 'pareado') {
        out.prueba = np ? 'Prueba de Friedman' : 'Análisis de varianza de medidas repetidas, o preferiblemente un modelo mixto';
        out.alt = 'El modelo mixto es preferible porque admite datos faltantes y tiempos desiguales sin excluir participantes';
        out.como = 'Verifique la esfericidad en el análisis de varianza de medidas repetidas y aplique la corrección de Greenhouse-Geisser si no se cumple. Con pérdidas, el modelo mixto evita descartar a los participantes incompletos.';
        out.r = 'friedman.test(y ~ tiempo | sujeto)\nlme4::lmer(y ~ tiempo + (1|sujeto))';
      } else if (a.p4 === 'anidado') {
        out.prueba = 'Modelo mixto con efecto aleatorio de conglomerado';
        out.alt = 'Ecuaciones de estimación generalizadas si interesa el efecto promedio poblacional; análisis en dos etapas con los promedios de conglomerado si los conglomerados son pocos';
        out.como = 'Reporte el coeficiente de correlación intraconglomerado observado y el número de conglomerados, que es el que determina los grados de libertad efectivos.';
        out.r = 'lme4::lmer(y ~ grupo + (1|conglomerado))';
      } else {
        out.prueba = np ? 'Prueba de los rangos con signo de Wilcoxon para una muestra' : 'Prueba t para una muestra';
        out.como = 'Contraste la media observada frente al valor de referencia y reporte la diferencia con su intervalo de confianza.';
        out.r = 't.test(x, mu=valor_referencia)';
      }
      return out;
    }

    if (a.p1 === 'bin' || a.p1 === 'cat') {
      if (a.p4 === 'pareado') {
        out.prueba = a.p3 === 'mas' ? 'Prueba Q de Cochran' : 'Prueba de McNemar';
        out.medida = 'Diferencia de proporciones pareadas con intervalo de confianza; razón de momios de los pares discordantes';
        out.como = 'La información está en los pares discordantes. Presente la tabla de 2×2 de los pares, no las dos proporciones marginales por separado.';
        out.r = 'mcnemar.test(tabla)';
      } else if (a.p4 === 'anidado') {
        out.prueba = 'Modelo logístico mixto, o ecuaciones de estimación generalizadas con matriz intercambiable';
        out.como = 'Respete la estructura de conglomerados en la estimación de los errores estándar.';
        out.r = 'lme4::glmer(y ~ grupo + (1|conglomerado), family=binomial)';
      } else {
        out.prueba = 'Prueba de chi cuadrado de Pearson';
        out.alt = 'Prueba exacta de Fisher si alguna frecuencia esperada es menor de 5; prueba de chi cuadrado de tendencia lineal si la exposición es ordinal';
        out.medida = 'Diferencia de proporciones, razón de prevalencias, riesgo relativo o razón de momios, según el diseño, con intervalo de confianza del 95 %';
        out.como = 'La prueba de chi cuadrado solo entrega un valor p. La medida de efecto con su intervalo de confianza es lo que responde la pregunta, y es lo que debe ir en el texto y en la tabla.';
        out.ojo = 'Un chi cuadrado significativo en una tabla de más de 2×2 no dice qué celdas difieren: analice los residuos estandarizados o haga comparaciones por pares con corrección.';
        out.r = 'chisq.test(tabla); fisher.test(tabla)\nepitools::riskratio(tabla); epitools::oddsratio(tabla)';
        out.spss = 'Analizar → Estadísticos descriptivos → Tablas de contingencia → Estadísticos → Chi cuadrado y riesgo';
      }
      return out;
    }

    if (a.p1 === 'ord') {
      if (a.p4 === 'pareado') {
        out.prueba = 'Prueba de los rangos con signo de Wilcoxon, o prueba de Friedman si hay más de dos momentos';
      } else {
        out.prueba = a.p3 === 'mas' ? 'Prueba de Kruskal-Wallis' : 'Prueba U de Mann-Whitney';
      }
      out.alt = 'Prueba de tendencia de Jonckheere-Terpstra si los grupos tienen un orden natural; regresión ordinal si hay que ajustar';
      out.medida = 'Medianas y rangos interquartílicos por grupo; razón de momios acumulada si se modela';
      out.como = 'No calcule la media de una variable ordinal de un solo ítem. Presente la distribución completa por categorías, que es más informativa que cualquier resumen.';
      out.r = 'wilcox.test(y ~ grupo); kruskal.test(y ~ grupo)\nclinfun::jonckheere.test(y, grupo)';
      return out;
    }
    return out;
  }

  window.TOOLS['pruebas'] = function (node) {
    var a = T.get('pruebas', {});
    function paint() {
      var h = '<div class="card"><h3 class="sub" style="margin-top:0">Selector de prueba estadística</h3>' +
        '<p class="small">Responda según su desenlace y su pregunta. La herramienta entrega la prueba, la ' +
        'alternativa, la medida de efecto que debe reportar, cómo reportarla y la sintaxis en R y en SPSS.</p>';
      PQ.forEach(function (q) {
        if (q.si) {
          var ok = Object.keys(q.si).every(function (k) { return a[k] === q.si[k]; });
          if (!ok) return;
        }
        h += '<div class="fld"><label class="lb">' + q.lb + '</label><select data-pq="' + q.id + '">' +
          '<option value="">— elegir —</option>' +
          q.ops.map(function (o) {
            return '<option value="' + o[0] + '"' + (a[q.id] === o[0] ? ' selected' : '') + '>' + E(o[1]) + '</option>';
          }).join('') + '</select></div>';
      });
      h += '<button class="btn sm" id="pqReset">Reiniciar</button></div>';

      if (a.p1 && a.p2) {
        var r = recomienda(a);
        if (r.prueba) {
          h += '<div class="out"><div class="lbl">Procedimiento que corresponde</div>' +
            '<div style="font-family:var(--serif);font-size:25px;font-weight:600;color:var(--gold);line-height:1.25;margin:6px 0">' +
            E(r.prueba) + '</div>' + (r.medida ? '<div class="sub"><b>Medida a reportar:</b> ' + E(r.medida) + '</div>' : '') +
            '</div>';
          if (r.alt) h += '<div class="box note"><h4>Alternativa</h4><p>' + E(r.alt) + '</p></div>';
          if (r.como) h += '<div class="box concept"><h4>Cómo se reporta</h4><p>' + E(r.como) + '</p></div>';
          if (r.ojo) h += '<div class="box warn"><h4>Advertencia</h4><p>' + E(r.ojo) + '</p></div>';
          if (r.r) h += '<h4 class="sub2">Sintaxis en R</h4><pre>' + E(r.r) + '</pre>';
          if (r.spss) h += '<h4 class="sub2">Ruta en SPSS</h4><p class="small">' + E(r.spss) + '</p>';
        }
      }
      node.innerHTML = h;
    }
    paint();
    node.addEventListener('change', function (e) {
      if (e.target.matches('[data-pq]')) {
        a[e.target.getAttribute('data-pq')] = e.target.value; T.set('pruebas', a); paint();
      }
    });
    node.addEventListener('click', function (e) {
      if (e.target.id === 'pqReset') { a = {}; T.set('pruebas', a); paint(); }
    });
  };
})();
