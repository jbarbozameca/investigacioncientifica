/* ============================================================
   M06 · DISEÑOS DE INVESTIGACIÓN
   Taxonomía, árbol de decisión, fichas y justificador de diseño
   ============================================================ */

M({
  id: 'disenos', k: 'M04', grupo: 'Métodos',
  navTitulo: 'Diseños: observacionales y de intervención',
  titulo: 'El diseño del estudio: qué significa cada uno, cómo se decide y cómo se justifica',
  lede: 'El diseño no se elige por costumbre ni por lo que pide el asesor. Se deduce de cuatro atributos ' +
        'verificables de la pregunta. Este módulo contiene la taxonomía completa, un árbol de decisión, la ficha ' +
        'técnica de cada diseño y un generador que escribe el párrafo de declaración y justificación.',
  pills: [['31 diseños con ficha técnica', 't'], ['Árbol de decisión', 'g'],
          ['Justificador de diseño atributo por atributo', 'v'], ['Medida de efecto por diseño', 't']],
  bloques: [

    { t: 'h2', x: 'Los cuatro atributos que definen cualquier diseño' },
    { t: 'read', x: [
      'Un diseño no es un nombre: es la combinación de cuatro decisiones. Si usted responde las cuatro, el nombre ' +
      'aparece solo. Y si el nombre que escribió no coincide con las cuatro respuestas, el nombre está mal puesto. ' +
      'Esta es la operación que hay que hacer antes de escribir una sola línea de Métodos.'
    ]},
    { t: 'tabla', head: ['Atributo', 'Pregunta que lo resuelve', 'Opciones', 'Qué determina'], rows: [
      ['Intervención del investigador', '¿Quién asignó la exposición o el tratamiento?',
       'Observacional · Experimental (aleatorizado) · Cuasi-experimental (asignado sin aleatorizar)',
       'Determina cuán cerca se puede llegar de una afirmación causal y qué sesgos hay que controlar'],
      ['Dirección temporal', '¿El estudio va de la causa al efecto, del efecto a la causa, o los mira a la vez?',
       'Hacia adelante · Hacia atrás · Simultánea',
       'Determina la medida de efecto que se puede estimar y si se puede hablar de incidencia'],
      ['Número de mediciones del desenlace', '¿Se mide una sola vez o varias en el tiempo?',
       'Transversal (una) · Longitudinal (dos o más)',
       'Determina si hay seguimiento, pérdidas y análisis de tiempo al evento'],
      ['Alcance', '¿Se describe, se compara o se atribuye causa?',
       'Descriptivo · Analítico · Explicativo',
       'Determina el verbo del objetivo y el lenguaje admisible en la discusión']
    ]},
    { t: 'box', k: 'warn', h: 'La confusión más frecuente: retrospectivo no es lo mismo que casos y controles', x:
      '«Retrospectivo» describe <b>cuándo recogió los datos el investigador</b> respecto a cuándo ocurrieron los ' +
      'hechos. «Casos y controles» describe <b>la dirección lógica</b> del estudio: se parte del desenlace y se ' +
      'mira hacia atrás la exposición. Una cohorte puede ser perfectamente retrospectiva: el investigador llega ' +
      'en 2026, identifica a los expuestos y no expuestos tal como estaban en 2020 y sigue sus desenlaces en los ' +
      'registros hasta 2025. Sigue siendo una cohorte, porque la clasificación se hizo por exposición y el ' +
      'desenlace se contó después. Llamarla «caso-control» porque los datos ya existían es un error de ' +
      'clasificación que invalida toda la sección de Métodos.' },
    { t: 'ref', ids: ['rothman', 'szklo', 'koepsell'], nota: 'Rothman desarrolla la distinción entre dirección del muestreo y momento de la recolección.' },

    { t: 'h2', x: 'Árbol de decisión del diseño' },
    { t: 'read', x: ['Responda en orden. Cada respuesta cierra ramas.'] },
    { t: 'tool', id: 'arbol' },

    { t: 'h2', x: 'Taxonomía general' },
    { t: 'tabla', head: ['Familia', 'Diseños', 'Medida de efecto propia'], rows: [
      ['Observacional descriptivo', 'Reporte de caso · Serie de casos · Transversal descriptivo · Ecológico descriptivo · Vigilancia',
       'Proporciones, medias, tasas. Sin medida de efecto porque no hay comparación interna'],
      ['Observacional analítico', 'Transversal analítico · Cohortes (prospectiva, retrospectiva, ambidireccional) · Casos y controles (poblacional, hospitalario, anidado) · Caso-cohorte · Caso cruzado · Series de casos autocontroladas · Ecológico analítico',
       'Razón de prevalencias, riesgo relativo, razón de tasas, razón de momios, razón de riesgos instantáneos'],
      ['Experimental', 'Ensayo paralelo · Cruzado · Factorial · Por conglomerados · Escalonado · Adaptativo · N de 1 · De no inferioridad o equivalencia · Pragmático',
       'Riesgo relativo, diferencia de riesgos, número necesario a tratar, diferencia de medias, razón de riesgos instantáneos'],
      ['Cuasi-experimental', 'Grupo control no equivalente · Antes y después sin control · Series temporales interrumpidas · Regresión discontinua · Diferencias en diferencias',
       'Diferencia de medias, cambio de nivel y de pendiente, efecto local en el umbral'],
      ['De pruebas y modelos', 'Exactitud diagnóstica · Pronóstico · Desarrollo y validación de modelos de predicción · Instrumental o psicométrico',
       'Sensibilidad, especificidad, razones de verosimilitud, estadístico C, calibración, alfa, coeficiente de correlación intraclase'],
      ['De síntesis', 'Revisión sistemática · Meta-análisis · Revisión paraguas · Revisión de alcance · Revisión integrativa · Meta-análisis en red',
       'Estimado combinado con su intervalo de confianza e intervalo de predicción, I², certeza GRADE'],
      ['Otros', 'Económico · Bibliométrico · Delphi · Estudio de métodos mixtos · Diseños cualitativos',
       'Razón de costo-efectividad incremental, indicadores bibliométricos, grado de consenso, temas y categorías']
    ]},

    { t: 'h2', x: 'Fichas técnicas de los diseños' },
    { t: 'read', x: [
      'Cada ficha contiene lo que se necesita para decidir y para escribir: qué es, cuál es la unidad de análisis, ' +
      'cómo se formula la pregunta, qué medida de efecto corresponde, qué sesgos entran por diseño, qué fórmula ' +
      'de tamaño de muestra aplica, qué guía de reporte seguir y el párrafo de declaración en el manuscrito.'
    ]},
    { t: 'fichas', id: 'dis', x: [

      /* ============ OBSERVACIONAL DESCRIPTIVO ============ */
      { titulo: 'Reporte de caso', sub: 'Un paciente, un fenómeno excepcional', cat: 'Observacional descriptivo',
        pills: [['Descriptivo', ''], ['n = 1', ''], ['CARE', 'g']],
        campos: [
          ['Qué es', 'Descripción detallada de la presentación, el manejo y la evolución de un solo paciente cuyo caso aporta algo que no está documentado: una presentación atípica, una reacción adversa no descrita, una respuesta inesperada a un tratamiento.'],
          ['Unidad de análisis', 'El paciente.'],
          ['Dirección temporal', 'Retrospectiva, normalmente a partir de la historia clínica.'],
          ['Qué puede afirmar', 'Que el fenómeno existe. Nada más. No estima frecuencia, no estima efecto y no permite generalizar.'],
          ['Sesgos propios', 'Sesgo de publicación selectiva de lo llamativo; interpretación causal de una secuencia temporal (el paciente mejoró después, por lo tanto mejoró por eso).'],
          ['Tamaño de muestra', 'No aplica. No se calcula.'],
          ['Guía de reporte', 'CARE, 13 ítems, con línea de tiempo obligatoria.'],
          ['Requisito ético', 'Consentimiento informado del paciente para publicar, incluso con datos anonimizados. Las revistas lo exigen por escrito.']
        ],
        redaccion: 'Se presenta el caso de un paciente de [edad] años, de sexo [sexo], atendido en [servicio e institución] en [mes y año], cuyo reporte se estructura según la guía CARE. El paciente otorgó consentimiento informado escrito para la publicación del caso y de las imágenes.',
        refs: ['care'] },

      { titulo: 'Serie de casos', sub: 'Un grupo de pacientes con la misma condición, sin comparador', cat: 'Observacional descriptivo',
        pills: [['Descriptivo', ''], ['Sin comparador', 'r']],
        campos: [
          ['Qué es', 'Descripción de un conjunto consecutivo de pacientes que comparten una condición, una exposición o un procedimiento, con sus características y su evolución. No hay grupo de comparación.'],
          ['Unidad de análisis', 'El paciente.'],
          ['Dirección temporal', 'Retrospectiva o prospectiva.'],
          ['Qué puede afirmar', 'Cómo se presentan y evolucionan estos pacientes. Puede generar hipótesis. No estima riesgo ni efecto.'],
          ['Punto crítico', 'La consecutividad. Si los casos se eligieron porque eran interesantes y no porque fueron todos los que cumplían criterios en un periodo, la serie es un conjunto seleccionado y lo que describe no representa nada.'],
          ['Sesgos propios', 'Selección por disponibilidad de la historia clínica, sesgo del sobreviviente, ausencia de denominador.'],
          ['Tamaño de muestra', 'Se justifica por precisión de la estimación descriptiva, no por potencia. Use la calculadora de proporción única del módulo M07.'],
          ['Guía de reporte', 'STROBE adaptado; CARE si son pocos casos descritos individualmente.']
        ],
        redaccion: 'Se realizó un estudio observacional descriptivo de serie de casos consecutivos. Se incluyeron todos los pacientes con [condición] atendidos en [servicio] entre [fecha inicial] y [fecha final] que cumplieron los criterios de elegibilidad, sin selección por características clínicas ni por desenlace.',
        refs: ['strobe', 'care'] },

      { titulo: 'Transversal descriptivo', sub: 'Prevalencia y caracterización en un momento', cat: 'Observacional descriptivo',
        pills: [['Prevalencia', 't'], ['CoCoPop', 'g']],
        campos: [
          ['Qué es', 'Se mide la frecuencia de una condición y las características de la población en un corte temporal único. Responde «cuántos» y «cómo son».'],
          ['Unidad de análisis', 'El individuo, el hogar, el establecimiento o el registro, según la pregunta.'],
          ['Dirección temporal', 'Simultánea: exposición y condición se miden a la vez.'],
          ['Medida', 'Prevalencia como proporción, con intervalo de confianza del 95 %. En muestras complejas, prevalencia ponderada con error estándar que incorpora el diseño muestral.'],
          ['Qué puede afirmar', 'La magnitud del problema en ese momento y en esa población. No puede afirmar incidencia ni causa.'],
          ['Sesgos propios', 'Sesgo de no respuesta, sesgo de prevalencia-incidencia (los casos de corta duración o letales están subrepresentados), error de medición del instrumento.'],
          ['Tamaño de muestra', 'Fórmula de estimación de una proporción, con corrección por población finita y por efecto de diseño si el muestreo es por conglomerados. Calculadora SS-1 del módulo M07.'],
          ['Guía de reporte', 'STROBE, sección de estudios transversales.']
        ],
        redaccion: 'Se realizó un estudio observacional descriptivo de corte transversal. La población estuvo conformada por [población] de [escenario]. La recolección se efectuó en un corte único entre [fecha] y [fecha], mediante [instrumento], y la condición de interés se definió como [definición operacional con punto de corte]. Se estimó la prevalencia con su intervalo de confianza del 95 %.',
        refs: ['lwanga', 'strobe', 'gordis'] },

      { titulo: 'Estudio ecológico', sub: 'La unidad de análisis es el grupo, no la persona', cat: 'Observacional descriptivo',
        pills: [['Agregado', ''], ['Falacia ecológica', 'r']],
        campos: [
          ['Qué es', 'Se relacionan medidas agregadas de exposición y de desenlace en unidades geográficas o poblacionales: distritos, regiones, países, periodos.'],
          ['Unidad de análisis', 'El grupo. Esto es el punto central del diseño y el origen de su limitación.'],
          ['Cuándo es el diseño correcto', 'Cuando la exposición solo existe a nivel de grupo (una ley, un precio, la contaminación ambiental de una ciudad) o cuando no hay datos individuales disponibles.'],
          ['Medida', 'Coeficientes de correlación o de regresión entre variables agregadas; razones de tasas estandarizadas.'],
          ['Limitación definitoria', 'Falacia ecológica: una asociación observada entre promedios de grupo no implica la misma asociación entre individuos. Puede incluso invertirse.'],
          ['Sesgos propios', 'Falacia ecológica, confusión por variables agregadas no medidas, sesgo de agregación, dependencia espacial no modelada.'],
          ['Tamaño de muestra', 'Se dimensiona por el número de unidades agregadas y la precisión del coeficiente; use la calculadora de correlación SS-9.'],
          ['Guía de reporte', 'STROBE; para estudios con datos de rutina, RECORD.']
        ],
        redaccion: 'Se realizó un estudio ecológico de tipo [exploratorio o analítico], cuya unidad de análisis fue [unidad agregada: distrito, región, país]. Se emplearon datos secundarios agregados provenientes de [fuente oficial], correspondientes al periodo [periodo]. Dado que la unidad de observación es el grupo y no el individuo, las asociaciones estimadas no se interpretan a nivel individual.',
        refs: ['rothman', 'szklo', 'record'] },

      /* ============ OBSERVACIONAL ANALÍTICO ============ */
      { titulo: 'Transversal analítico', sub: 'Asociación medida en un corte único', cat: 'Observacional analítico',
        pills: [['Razón de prevalencias', 't'], ['PECO', 'g']],
        campos: [
          ['Qué es', 'Un transversal al que se añade comparación entre expuestos y no expuestos, o entre grupos definidos por una característica, para estimar una asociación.'],
          ['Dirección temporal', 'Simultánea. Ahí está su debilidad irreductible: no se establece qué ocurrió primero.'],
          ['Medida correcta', 'Razón de prevalencias, estimada con regresión de Poisson con varianza robusta o regresión log-binomial. La razón de momios de prevalencia sobreestima la asociación cuando el desenlace es frecuente (más del 10 %).'],
          ['Qué puede afirmar', 'Que la exposición y el desenlace coexisten con mayor frecuencia de lo esperado por azar, ajustando por confusores. No puede afirmar que uno produce al otro.'],
          ['Sesgos propios', 'Ambigüedad temporal, sesgo de prevalencia-incidencia, causalidad inversa, sesgo del trabajador sano en estudios ocupacionales.'],
          ['Tamaño de muestra', 'Comparación de dos proporciones, o estimación de razón de prevalencias. Calculadora SS-4 del módulo M07.'],
          ['Guía de reporte', 'STROBE, lista de transversales.'],
          ['Error de redacción frecuente', 'Usar los verbos «influye», «produce», «determina el efecto» o «impacta». El verbo admisible es «se asocia con».']
        ],
        redaccion: 'Se realizó un estudio observacional analítico de corte transversal. La exposición y el desenlace se midieron de manera simultánea en un único momento, por lo que el diseño no permite establecer la secuencia temporal entre ambos y los resultados se interpretan como asociaciones y no como efectos. La medida de asociación se expresó como razón de prevalencias, estimada mediante regresión de Poisson con varianza robusta, con ajuste por [confusores].',
        refs: ['szklo', 'strobe', 'rothman'] },

      { titulo: 'Cohorte prospectiva', sub: 'De la exposición al desenlace, en tiempo real', cat: 'Observacional analítico',
        pills: [['Incidencia', 't'], ['Riesgo relativo', 't'], ['Temporalidad clara', 'v']],
        campos: [
          ['Qué es', 'Se identifican personas libres del desenlace, se las clasifica según exposición y se las sigue en el tiempo para contar quiénes desarrollan el desenlace.'],
          ['Dirección temporal', 'Hacia adelante. El investigador llega antes que el desenlace.'],
          ['Medida', 'Incidencia acumulada, tasa de incidencia, riesgo relativo, razón de tasas de incidencia, diferencia de riesgos, razón de riesgos instantáneos si se analiza el tiempo al evento.'],
          ['Ventaja definitoria', 'Establece la secuencia temporal y permite estimar incidencia, lo que ningún diseño retrospectivo de casos y controles puede hacer.'],
          ['Costo', 'Tiempo y dinero. Para desenlaces raros se vuelve inviable: el número de participantes necesarios para acumular eventos crece de forma desproporcionada.'],
          ['Sesgos propios', 'Pérdidas de seguimiento diferenciales (la amenaza principal), sesgo de información si el seguimiento difiere entre expuestos, confusión residual por variables no medidas.'],
          ['Control de pérdidas', 'Se declara el porcentaje de pérdidas por grupo, se compara a los perdidos con los seguidos, y se hace análisis de sensibilidad con escenarios extremos.'],
          ['Tamaño de muestra', 'Dos proporciones con riesgo relativo esperado, o número de eventos para la razón de riesgos instantáneos. Calculadoras SS-7 y SS-12.'],
          ['Guía de reporte', 'STROBE, lista de cohortes; diagrama de flujo de participantes.']
        ],
        redaccion: 'Se realizó un estudio observacional analítico de cohorte prospectiva. Se conformó una cohorte de [población] libre de [desenlace] al momento de la inclusión, clasificada al inicio según la presencia de [exposición], y seguida durante [duración] con evaluaciones programadas en [momentos de medición]. El desenlace se verificó mediante [procedimiento de verificación], a cargo de evaluadores que desconocían la condición de exposición del participante.',
        refs: ['rothman', 'gordis', 'strobe', 'woodward'] },

      { titulo: 'Cohorte retrospectiva', sub: 'Histórica: la exposición ya ocurrió, el desenlace también', cat: 'Observacional analítico',
        pills: [['Incidencia', 't'], ['Datos existentes', 'g'], ['Factible', 'v']],
        campos: [
          ['Qué es', 'El investigador se sitúa en el presente, reconstruye una cohorte tal como existía en un momento pasado usando registros, y cuenta los desenlaces ocurridos entre ese momento pasado y el presente.'],
          ['Dirección temporal', 'Hacia adelante en la lógica del estudio, hacia atrás en la recolección. La clasificación se hace por exposición y el desenlace se cuenta después de ella.'],
          ['Por qué sigue siendo cohorte', 'Porque los participantes entran al estudio por su condición de exposición y no por su condición de desenlace. El momento en que el investigador recoge los datos no cambia la dirección lógica.'],
          ['Medida', 'Las mismas que la cohorte prospectiva: incidencia, riesgo relativo, razón de tasas, razón de riesgos instantáneos.'],
          ['Ventaja', 'Rapidez y costo bajo. Es el diseño más viable para una tesis con registros clínicos o bases administrativas.'],
          ['Limitación', 'La calidad de la medición está fijada por quien llenó el registro, no por el investigador. Las variables que no se registraron no existen para el estudio, y eso produce confusión residual.'],
          ['Sesgos propios', 'Información incompleta y diferencial en registros, sesgo de inmortalidad temporal cuando la exposición se define usando información posterior al inicio del seguimiento, pérdidas por egreso del sistema.'],
          ['Tamaño de muestra', 'Igual que la prospectiva; en la práctica suele ser una muestra de conveniencia censal del registro, y entonces se reporta la potencia alcanzada (análisis de potencia a posteriori sobre la magnitud detectable, no sobre el resultado obtenido).'],
          ['Guía de reporte', 'STROBE y, por usar datos de rutina, RECORD.']
        ],
        redaccion: 'Se realizó un estudio observacional analítico de cohorte retrospectiva. La exposición a [exposición] había ocurrido antes del inicio del estudio y fue determinada a partir de [fuente: historia clínica, registro administrativo, base de datos institucional]. Se definió como fecha de inicio del seguimiento [fecha índice] y se contabilizaron los desenlaces ocurridos hasta [fecha de cierre o censura]. Dado que la clasificación de los participantes se realizó según la exposición y el desenlace se verificó con posterioridad a ella, el diseño conserva la dirección temporal propia de las cohortes, aunque la recolección de datos haya sido retrospectiva.',
        refs: ['rothman', 'koepsell', 'record', 'parfrey'] },

      { titulo: 'Cohorte ambidireccional', sub: 'Un tramo histórico y un tramo prospectivo', cat: 'Observacional analítico',
        pills: [['Mixta', ''], ['Dos tramos', '']],
        campos: [
          ['Qué es', 'Una cohorte cuyos desenlaces se recuperan hacia atrás desde registros y además se sigue hacia adelante a partir del momento en que el investigador entra.'],
          ['Cuándo se usa', 'Cuando hay registros confiables previos y además interesa un desenlace que exige medición activa (calidad de vida, función, biomarcadores).'],
          ['Punto crítico', 'Las dos mitades tienen calidad de medición distinta. Hay que declararlo y analizar por tramo si procede.'],
          ['Guía de reporte', 'STROBE, declarando ambos periodos.']
        ],
        redaccion: 'Se realizó un estudio de cohorte ambidireccional. El componente retrospectivo abarcó de [fecha] a [fecha] y se construyó con [fuente de datos]; el componente prospectivo se inició en [fecha] con evaluación activa de [desenlaces medidos prospectivamente]. Las diferencias en la calidad de la medición entre ambos tramos se consideraron en el análisis mediante [estrategia].',
        refs: ['koepsell', 'strobe'] },

      { titulo: 'Casos y controles', sub: 'Del desenlace a la exposición', cat: 'Observacional analítico',
        pills: [['Razón de momios', 't'], ['Desenlaces raros', 'v'], ['Sesgo de recuerdo', 'r']],
        campos: [
          ['Qué es', 'Se identifican personas que tienen el desenlace (casos) y personas que no lo tienen (controles) provenientes de la misma población base, y se compara retrospectivamente la frecuencia de exposición.'],
          ['Dirección temporal', 'Hacia atrás. Se parte del efecto y se indaga la causa.'],
          ['Medida', 'Razón de momios. No estima riesgo ni incidencia, porque el investigador fija cuántos casos y cuántos controles incluye y por lo tanto destruye el denominador poblacional.'],
          ['Cuándo es el diseño de elección', 'Desenlaces raros, desenlaces con periodo de latencia largo, y cuando se quiere examinar varias exposiciones para un mismo desenlace.'],
          ['La decisión que define la calidad del estudio', 'De dónde salen los controles. Deben provenir de la misma población base de la que salieron los casos, es decir, deben ser personas que, si hubieran desarrollado el desenlace, habrían sido captadas como casos. Esto se llama principio de estudio base.'],
          ['Tipos por origen de controles', 'Poblacional (controles de la comunidad, mejor validez, más costoso) · Hospitalario (controles con otras patologías, viable, riesgo de sesgo de Berkson) · Anidado en cohorte (controles muestreados de la cohorte, el más válido) · Con controles familiares o vecinales (controla confusión genética o socioambiental, puede sobreapareaar).'],
          ['Sesgos propios', 'Sesgo de recuerdo (los casos recuerdan la exposición de otro modo), sesgo de selección de controles, sesgo de Berkson, sesgo de entrevistador, causalidad inversa si la exposición se midió después del inicio de la enfermedad.'],
          ['Control de sesgos', 'Medición de la exposición con fuentes anteriores al diagnóstico (registros, biobancos), entrevistadores ciegos a la condición de caso, cuestionario estructurado idéntico en ambos grupos, y definición de la ventana de exposición relevante antes de recoger datos.'],
          ['Apareamiento', 'Aparear por una variable la convierte en no estimable y obliga a análisis condicional (regresión logística condicional). No se aparea por variables que podrían ser mediadoras ni por el desenlace intermedio.'],
          ['Tamaño de muestra', 'Fórmula de Schlesselman con razón de controles por caso. Calculadora SS-6 del módulo M07.'],
          ['Guía de reporte', 'STROBE, lista de casos y controles.']
        ],
        redaccion: 'Se realizó un estudio observacional analítico de casos y controles. Se definió como caso a [definición de caso con criterio diagnóstico y fuente de verificación], y como control a [definición de control], seleccionados de la misma población base de la que provinieron los casos, en una razón de [k] controles por caso. La exposición a [exposición] se determinó mediante [fuente], correspondiente al periodo previo a [fecha índice], de modo que la información de exposición antecede al diagnóstico. El personal que recolectó la información de exposición desconocía la condición de caso o control del participante. La medida de asociación se expresó como razón de momios con su intervalo de confianza del 95 %.',
        refs: ['schlesselman', 'rothman', 'koepsell', 'gordis', 'strobe'] },

      { titulo: 'Casos y controles anidado', sub: 'Dentro de una cohorte ya constituida', cat: 'Observacional analítico',
        pills: [['Eficiente', 'v'], ['Alta validez', 'v']],
        campos: [
          ['Qué es', 'Dentro de una cohorte seguida, se toman todos los casos que ocurrieron y una muestra de controles seleccionados entre quienes seguían libres del desenlace en el momento en que ocurrió cada caso (muestreo por conjunto de riesgo).'],
          ['Por qué es superior al caso-control clásico', 'La población base está explícitamente definida por la cohorte, la exposición se midió antes del desenlace, y no hay sesgo de recuerdo porque los datos ya estaban recogidos.'],
          ['Medida', 'Razón de tasas de incidencia, estimable por la razón de momios cuando el muestreo es por conjunto de riesgo.'],
          ['Cuándo se usa', 'Cuando medir la exposición en toda la cohorte es caro: análisis de biomarcadores, genotipificación, lectura de imágenes.'],
          ['Análisis', 'Regresión logística condicional o modelo de Cox con muestreo por conjunto de riesgo.'],
          ['Guía de reporte', 'STROBE, declarando la cohorte madre y el esquema de muestreo de controles.']
        ],
        redaccion: 'Se realizó un estudio de casos y controles anidado en la cohorte de [nombre de la cohorte], conformada por [n] participantes seguidos entre [fechas]. Se incluyeron todos los casos incidentes de [desenlace] y, para cada caso, [k] controles seleccionados aleatoriamente del conjunto de riesgo correspondiente, es decir, entre los participantes que permanecían libres del desenlace en la fecha en que el caso presentó el evento. Dado que la exposición fue medida al inicio de la cohorte, la información antecede al desenlace y no está sujeta a sesgo de recuerdo.',
        refs: ['koepsell', 'rothman'] },

      { titulo: 'Caso-cohorte', sub: 'Controles de una subcohorte aleatoria', cat: 'Observacional analítico',
        pills: [['Varios desenlaces', 'v'], ['Riesgo relativo estimable', 'v']],
        campos: [
          ['Qué es', 'Se selecciona una subcohorte aleatoria de la cohorte completa al inicio, y se añaden todos los casos ocurridos durante el seguimiento, estén o no en la subcohorte.'],
          ['Ventaja sobre el anidado', 'La misma subcohorte sirve como comparación para varios desenlaces distintos, y permite estimar directamente razones de riesgo y no solo de momios.'],
          ['Análisis', 'Modelo de Cox con ponderación (Prentice, Barlow) o pseudoverosimilitud.'],
          ['Guía de reporte', 'STROBE, declarando la fracción de muestreo de la subcohorte.']
        ],
        redaccion: 'Se empleó un diseño de caso-cohorte. Se seleccionó aleatoriamente una subcohorte equivalente al [fracción] % de la cohorte original al inicio del seguimiento y se incluyeron todos los casos incidentes de [desenlace] ocurridos durante el periodo de observación. El análisis se realizó mediante modelos de riesgos proporcionales ponderados según la fracción de muestreo.',
        refs: ['koepsell', 'rothman'] },

      { titulo: 'Caso cruzado', sub: 'Cada persona es su propio control', cat: 'Observacional analítico',
        pills: [['Autocontrolado', 'v'], ['Exposiciones transitorias', 't']],
        campos: [
          ['Qué es', 'Solo se estudian casos. Se compara la exposición en la ventana inmediatamente previa al evento con la exposición en una o más ventanas de referencia del mismo individuo.'],
          ['Qué controla por diseño', 'Toda confusión por características estables de la persona: genética, sexo, nivel socioeconómico, hábitos crónicos. No se miden porque no varían dentro del individuo.'],
          ['Cuándo es el diseño correcto', 'Exposición transitoria, efecto de latencia corta y desenlace agudo de inicio bien datado. Ejemplos clásicos: esfuerzo físico intenso e infarto; contaminación diaria y urgencias respiratorias; fármaco de rescate y arritmia.'],
          ['Lo que no controla', 'Confusión por factores que varían en el tiempo junto con la exposición (estacionalidad, día de la semana, tendencia). Se controlan por diseño de las ventanas o por estratificación temporal.'],
          ['Análisis', 'Regresión logística condicional, cada caso como su propio estrato.'],
          ['Guía de reporte', 'STROBE, declarando con precisión la ventana de inducción y las ventanas de referencia.']
        ],
        redaccion: 'Se empleó un diseño de caso cruzado en el que cada participante actuó como su propio control. Se definió como ventana de riesgo el periodo de [duración] previo al evento y como ventanas de referencia [número y ubicación de las ventanas], seleccionadas con estratificación por [tiempo, día de la semana, estación] para controlar la variación temporal. El análisis se realizó mediante regresión logística condicional, con lo que la confusión por características invariantes del individuo queda controlada por diseño.',
        refs: ['koepsell', 'rothman'] },

      { titulo: 'Series de casos autocontroladas', sub: 'Comparación de periodos dentro del individuo', cat: 'Observacional analítico',
        pills: [['Farmacovigilancia', 't'], ['Vacunas', 't']],
        campos: [
          ['Qué es', 'Para cada caso se compara la tasa de eventos durante periodos expuestos frente a periodos no expuestos del mismo individuo, a lo largo de un periodo de observación definido.'],
          ['Uso principal', 'Seguridad de vacunas y de fármacos con exposición intermitente.'],
          ['Supuesto clave', 'La ocurrencia del evento no debe modificar la probabilidad de exposición posterior. Si el evento hace que se suspenda el fármaco, el supuesto se viola y hay que usar versiones corregidas del método.'],
          ['Análisis', 'Regresión de Poisson condicional, con el individuo como estrato.']
        ],
        redaccion: 'Se empleó un diseño de serie de casos autocontrolada. Para cada caso se definió un periodo de observación de [duración], dentro del cual se delimitó una ventana de riesgo de [duración] posterior a [exposición] y el resto del tiempo se consideró periodo no expuesto. El análisis se realizó mediante regresión de Poisson condicional estratificada por individuo.',
        refs: ['koepsell'] },

      /* ============ EXPERIMENTAL ============ */
      { titulo: 'Ensayo aleatorizado paralelo', sub: 'El diseño de referencia para preguntas de efecto', cat: 'Experimental',
        pills: [['Causal', 'v'], ['CONSORT', 'g'], ['Registro previo', 'g']],
        campos: [
          ['Qué es', 'Los participantes se asignan al azar a dos o más grupos que reciben intervenciones distintas y se siguen en paralelo hasta medir el desenlace.'],
          ['Qué logra la aleatorización', 'Hace que los grupos sean comparables en promedio respecto de todos los factores pronósticos, incluidos los que el investigador no conoce ni midió. Esa es la única manera conocida de eliminar la confusión por variables no medidas.'],
          ['Lo que la aleatorización no hace', 'No protege del sesgo de medición del desenlace, no protege de las pérdidas diferenciales, y no protege del sesgo de desviación de la intervención prevista. Para esos se necesitan enmascaramiento, retención y análisis por intención de tratar.'],
          ['Componentes que deben declararse', 'Método de generación de la secuencia aleatoria · Mecanismo de ocultamiento de la asignación · Quién estuvo enmascarado · Aleatorización por bloques o estratificada y sus variables · Análisis por intención de tratar como primario'],
          ['Ocultamiento frente a enmascaramiento', 'El ocultamiento de la asignación protege contra la manipulación de quién entra en cada grupo y es posible en todo ensayo. El enmascaramiento protege contra sesgo de medición y de desviación posterior, y a veces es imposible. No son sinónimos y se reportan por separado.'],
          ['Medida', 'Riesgo relativo, diferencia de riesgos, número necesario a tratar, diferencia de medias, razón de riesgos instantáneos.'],
          ['Tamaño de muestra', 'Dos proporciones o dos medias para superioridad; fórmula específica para no inferioridad. Calculadoras SS-4, SS-5 y SS-11.'],
          ['Guía de reporte y registro', 'CONSORT 2025 para el reporte, SPIRIT 2025 para el protocolo, registro previo obligatorio en un registro público reconocido.']
        ],
        redaccion: 'Se realizó un ensayo clínico aleatorizado de grupos paralelos. La secuencia de asignación se generó mediante [método: números aleatorios generados por computadora, bloques permutados de tamaño variable], con estratificación por [variables de estratificación]. El ocultamiento de la asignación se garantizó mediante [sobres opacos sellados numerados secuencialmente, asignación centralizada por sistema informático]. Permanecieron enmascarados [participantes, personal asistencial, evaluadores del desenlace, analistas]. El análisis primario se realizó por intención de tratar, incluyendo a todos los participantes aleatorizados en el grupo al que fueron asignados. El estudio fue registrado en [registro] con el código [código] antes del inicio del reclutamiento.',
        refs: ['consort', 'spirit', 'hulley', 'sager'] },

      { titulo: 'Ensayo cruzado', sub: 'Cada participante recibe las dos intervenciones en secuencia', cat: 'Experimental',
        pills: [['Autocontrolado', 'v'], ['Menos participantes', 'v'], ['Efecto de arrastre', 'r']],
        campos: [
          ['Qué es', 'Cada participante recibe las intervenciones en un orden asignado al azar, con un periodo de lavado entre ellas.'],
          ['Ventaja', 'Cada sujeto es su propio control, de modo que la variabilidad entre personas se elimina del error. Para la misma potencia se necesitan bastantes menos participantes.'],
          ['Condiciones para que sea válido', 'La condición debe ser estable y crónica, la intervención debe tener efecto reversible, el periodo de lavado debe ser suficiente, y no debe existir efecto de arrastre ni interacción entre tratamiento y periodo.'],
          ['Cuándo no se puede usar', 'Condiciones curables, desenlaces irreversibles (mortalidad, cirugía), intervenciones educativas que no se desaprenden, y enfermedades con evolución rápida.'],
          ['Análisis', 'Modelos de medidas repetidas o modelos mixtos con efecto de periodo y de secuencia; prueba formal de arrastre.'],
          ['Tamaño de muestra', 'Fórmula de dos medias con desviación estándar intraindividual y división por dos respecto al paralelo. Calculadora SS-5b.'],
          ['Guía de reporte', 'CONSORT, extensión para ensayos cruzados.']
        ],
        redaccion: 'Se realizó un ensayo clínico aleatorizado de diseño cruzado de dos periodos y dos secuencias. Los participantes fueron asignados al azar a una de las dos secuencias de administración, con un periodo de lavado de [duración], establecido a partir de [justificación farmacocinética o clínica] para evitar el efecto de arrastre. Se evaluó formalmente la presencia de efecto de periodo y de arrastre antes del análisis principal.',
        refs: ['julious', 'chow', 'consort'] },

      { titulo: 'Ensayo factorial', sub: 'Dos o más intervenciones evaluadas a la vez', cat: 'Experimental',
        pills: [['Eficiente', 'v'], ['Interacción', 't']],
        campos: [
          ['Qué es', 'Los participantes se aleatorizan simultáneamente a dos o más intervenciones, generando todas las combinaciones. En un diseño 2×2 hay cuatro grupos.'],
          ['Ventaja', 'Responde dos preguntas con casi el mismo número de participantes que una, si no hay interacción.'],
          ['Supuesto crítico', 'Ausencia de interacción entre las intervenciones. Si existe interacción, la potencia para detectarla es mucho menor que para los efectos principales, y el estudio debe dimensionarse para la interacción.'],
          ['Análisis', 'Modelo con los dos efectos principales y el término de interacción, declarado de antemano.'],
          ['Guía de reporte', 'CONSORT, declarando si el análisis es «al margen» o por celdas.']
        ],
        redaccion: 'Se realizó un ensayo clínico aleatorizado con diseño factorial [2×2], en el que los participantes fueron asignados simultáneamente y de manera independiente a [intervención A o su control] y a [intervención B o su control]. El tamaño de muestra se calculó para los efectos principales bajo el supuesto de ausencia de interacción, y el término de interacción se incluyó de manera preespecificada en el modelo de análisis.',
        refs: ['chow', 'consort'] },

      { titulo: 'Ensayo por conglomerados', sub: 'Se aleatorizan grupos, no individuos', cat: 'Experimental',
        pills: [['Aulas, servicios, comunidades', 't'], ['Efecto de diseño', 'r']],
        campos: [
          ['Qué es', 'La unidad de aleatorización es un grupo ya constituido: una escuela, un aula, un consultorio, una comunidad, un turno. El desenlace se mide en los individuos dentro de esos grupos.'],
          ['Cuándo es obligatorio', 'Cuando la intervención se aplica necesariamente al grupo (una capacitación al personal de un servicio, una política de aula, una campaña comunitaria) o cuando hay riesgo de contaminación entre participantes del mismo entorno.'],
          ['Consecuencia estadística', 'Las observaciones dentro de un conglomerado se parecen entre sí. Esa correlación intraconglomerado reduce la información efectiva y obliga a inflar el tamaño de muestra por el efecto de diseño: 1 + (m − 1)·CCI.'],
          ['Error grave frecuente', 'Aleatorizar por conglomerados y analizar como si fueran individuos independientes. Produce intervalos de confianza falsamente estrechos y valores p falsamente pequeños.'],
          ['Análisis', 'Modelos mixtos con efecto aleatorio de conglomerado, ecuaciones de estimación generalizadas, o análisis en dos etapas con los promedios de conglomerado.'],
          ['Tamaño de muestra', 'Calculadora SS-13: tamaño individual multiplicado por el efecto de diseño, y número mínimo de conglomerados por brazo.'],
          ['Guía de reporte', 'CONSORT, extensión para ensayos aleatorizados por conglomerados.']
        ],
        redaccion: 'Se realizó un ensayo aleatorizado por conglomerados en el que la unidad de aleatorización fue [conglomerado: aula, servicio, establecimiento] y la unidad de análisis fue el [individuo]. Se aleatorizaron [número] conglomerados con un promedio de [m] participantes por conglomerado. El tamaño de muestra incorporó un efecto de diseño calculado con un coeficiente de correlación intraconglomerado de [CCI], obtenido de [fuente]. El análisis se realizó mediante [modelos mixtos con efecto aleatorio de conglomerado o ecuaciones de estimación generalizadas], con lo que se respeta la estructura jerárquica de los datos.',
        refs: ['donnerKlar', 'hedges', 'consort'] },

      { titulo: 'Ensayo escalonado por conglomerados', sub: 'Todos reciben la intervención, en momentos distintos', cat: 'Experimental',
        pills: [['Implementación', 't'], ['Equidad', 'v']],
        campos: [
          ['Qué es', 'Todos los conglomerados comienzan en la condición control y van pasando a la intervención en un orden aleatorizado, por pasos, hasta que todos la reciben.'],
          ['Cuándo se usa', 'Cuando la intervención se va a implementar de todos modos y no es admisible negarla a nadie, o cuando no hay capacidad logística para implementarla en todos a la vez.'],
          ['Ventaja política', 'Cada conglomerado contribuye con observaciones en ambas condiciones, y nadie queda sin la intervención.'],
          ['Punto crítico', 'El tiempo se confunde con la intervención: a medida que avanzan los pasos, avanza el calendario. El modelo debe incluir obligatoriamente el efecto de periodo.'],
          ['Análisis', 'Modelo mixto con efecto fijo de periodo y efecto aleatorio de conglomerado.'],
          ['Guía de reporte', 'CONSORT, extensión para diseños escalonados.']
        ],
        redaccion: 'Se realizó un ensayo aleatorizado por conglomerados con diseño escalonado. Los [número] conglomerados se asignaron aleatoriamente a [número] secuencias de incorporación, de modo que todos iniciaron en la condición de control y transitaron a la intervención en momentos distintos, con periodos de [duración]. El modelo de análisis incluyó el efecto fijo de periodo calendario, dado que en este diseño el tiempo se encuentra estructuralmente asociado a la exposición a la intervención.',
        refs: ['hemming', 'donnerKlar'] },

      { titulo: 'Ensayo de no inferioridad y de equivalencia', sub: 'El objetivo no es ser mejor', cat: 'Experimental',
        pills: [['Margen δ', 'r'], ['Por protocolo también', 'g']],
        campos: [
          ['Qué es', 'En la no inferioridad se busca demostrar que la nueva intervención no es peor que la de referencia más allá de un margen δ aceptado. En la equivalencia, que no difiere en ninguna dirección más allá de ±δ.'],
          ['Cuándo se usa', 'Cuando la nueva intervención ofrece otra ventaja: menos efectos adversos, menor costo, vía de administración más simple, mayor disponibilidad.'],
          ['La decisión que lo define todo', 'El margen δ. Debe justificarse clínicamente y con la magnitud del efecto del comparador activo frente a placebo en estudios previos. Un margen elegido por conveniencia convierte el ensayo en un instrumento para declarar equivalencias falsas.'],
          ['Diferencia con superioridad', 'La hipótesis nula se invierte: se rechaza que la diferencia sea mayor o igual al margen. La prueba es de una cola y el intervalo de confianza se compara contra δ, no contra el valor nulo.'],
          ['Qué análisis es el primario', 'Aquí, a diferencia de los ensayos de superioridad, el análisis por protocolo tiene peso: las desviaciones del protocolo tienden a acercar los grupos y por lo tanto favorecen la conclusión de no inferioridad. Se reportan ambos análisis y la conclusión debe sostenerse en los dos.'],
          ['Tamaño de muestra', 'Calculadora SS-11, que usa z de una cola y el margen δ en el denominador.'],
          ['Guía de reporte', 'CONSORT, extensión para no inferioridad y equivalencia.']
        ],
        redaccion: 'Se realizó un ensayo clínico aleatorizado de no inferioridad. El margen de no inferioridad se estableció en [δ con su unidad], definido a partir de [justificación clínica y evidencia del efecto del comparador frente a placebo]. Se concluirá no inferioridad si el límite [superior o inferior] del intervalo de confianza del 95 % de la diferencia entre grupos no excede dicho margen. Se realizaron de manera preespecificada el análisis por intención de tratar y el análisis por protocolo, y la conclusión de no inferioridad requiere coherencia entre ambos.',
        refs: ['julious', 'chow', 'consort'] },

      { titulo: 'Ensayo pragmático', sub: 'Efectividad en condiciones reales', cat: 'Experimental',
        pills: [['Efectividad', 't'], ['PRECIS-2', 'g']],
        campos: [
          ['Qué es', 'Un ensayo aleatorizado diseñado para estimar el efecto de la intervención tal como se aplicaría en la práctica habitual: criterios de elegibilidad amplios, intervención flexible, comparador de atención usual, desenlaces relevantes para el paciente y seguimiento con los sistemas de información existentes.'],
          ['Qué lo distingue del explicativo', 'El ensayo explicativo responde «¿puede funcionar en condiciones ideales?» (eficacia). El pragmático responde «¿funciona en la práctica?» (efectividad). Ambos son aleatorizados; difieren en cada decisión de diseño.'],
          ['Cómo se declara el grado de pragmatismo', 'Con la rueda PRECIS-2, que califica nueve dominios de 1 a 5 según su cercanía a la práctica habitual.'],
          ['Guía de reporte', 'CONSORT, extensión para ensayos pragmáticos.']
        ],
        redaccion: 'Se realizó un ensayo clínico aleatorizado pragmático, orientado a estimar la efectividad de [intervención] en condiciones de práctica habitual. Los criterios de elegibilidad fueron deliberadamente amplios, la intervención se aplicó con la flexibilidad propia del escenario asistencial, el comparador fue la atención usual y los desenlaces se obtuvieron de [sistemas de información de rutina]. El grado de pragmatismo del diseño se caracterizó mediante la herramienta PRECIS-2.',
        refs: ['parfrey', 'consort', 'mrc'] },

      { titulo: 'Ensayo N de 1', sub: 'Un solo paciente, múltiples periodos aleatorizados', cat: 'Experimental',
        pills: [['Individualizado', 'v'], ['Condiciones estables', 't']],
        campos: [
          ['Qué es', 'Un mismo paciente recibe de manera alternada y aleatorizada la intervención y el comparador en varios pares de periodos, con medición repetida del desenlace.'],
          ['Cuándo tiene sentido', 'Condición crónica estable, desenlace de medición frecuente y efecto de inicio y reversión rápidos. Se usa para decidir el tratamiento de ese paciente concreto.'],
          ['Qué permite afirmar', 'El efecto en ese individuo. La agregación de varios ensayos N de 1 permite estimar el efecto promedio y la heterogeneidad individual.'],
          ['Guía de reporte', 'CONSORT, extensión para ensayos N de 1.']
        ],
        redaccion: 'Se realizó un ensayo N de 1 con [número] pares de periodos de tratamiento asignados en orden aleatorio, cada uno de [duración], separados por periodos de lavado de [duración]. El desenlace [desenlace] se registró [frecuencia de medición] mediante [instrumento]. El paciente y el evaluador permanecieron enmascarados mediante [procedimiento].',
        refs: ['consort', 'hulley'] },

      /* ============ CUASI-EXPERIMENTAL ============ */
      { titulo: 'Grupo control no equivalente', sub: 'Intervención asignada sin aleatorizar', cat: 'Cuasi-experimental',
        pills: [['Pretest-postest', 't'], ['Confusión por selección', 'r']],
        campos: [
          ['Qué es', 'El investigador aplica la intervención a un grupo y compara con otro grupo que no la recibe, pero la asignación no fue aleatoria: se usaron grupos ya constituidos (dos secciones, dos servicios, dos turnos).'],
          ['Notación', 'Grupo A: O₁ X O₂ · Grupo B: O₁ — O₂'],
          ['Qué amenaza la validez', 'Los grupos pueden diferir de antemano en factores pronósticos. La medición previa permite verificar parte de esa diferencia, pero no la elimina.'],
          ['Qué hacer para fortalecerlo', 'Medición basal de los desenlaces y de las covariables, análisis de covarianza con el valor basal como covariable, emparejamiento o puntaje de propensión, y reporte explícito de las diferencias basales.'],
          ['Error de análisis frecuente', 'Comparar el cambio pre-post dentro de cada grupo con pruebas separadas y concluir efecto porque uno fue significativo y el otro no. El contraste correcto es la diferencia entre grupos del cambio, o el modelo con el basal como covariable.'],
          ['Guía de reporte', 'TREND o STROBE con declaración explícita de la no aleatorización; ROBINS-I para la evaluación de sesgo.']
        ],
        redaccion: 'Se realizó un estudio cuasi-experimental con grupo control no equivalente y mediciones antes y después de la intervención. La asignación a los grupos no fue aleatoria: se utilizaron [unidades ya constituidas: secciones, servicios, turnos], por lo que la comparabilidad inicial de los grupos no está garantizada por el diseño. Se midieron [variables basales] antes de la intervención y el análisis se ajustó por el valor basal del desenlace mediante [análisis de covarianza o modelo de regresión], además de [estrategia adicional: puntaje de propensión, emparejamiento].',
        refs: ['shadish', 'campbellStanley', 'robins'] },

      { titulo: 'Antes y después sin grupo control', sub: 'El diseño más débil que aún se publica', cat: 'Cuasi-experimental',
        pills: [['Un solo grupo', 'r'], ['Regresión a la media', 'r']],
        campos: [
          ['Qué es', 'Se mide el desenlace en un grupo, se aplica la intervención y se vuelve a medir. Notación: O₁ X O₂.'],
          ['Qué amenaza la validez', 'Maduración y evolución natural de la condición, regresión a la media, efecto de la medición repetida, eventos históricos concurrentes, y tendencia secular previa que ya iba en esa dirección.'],
          ['Cuándo es admisible', 'En estudios de factibilidad, en fases iniciales de desarrollo de intervenciones complejas, y cuando el desenlace tiene una historia natural conocida y estable que hace implausibles las alternativas.'],
          ['Cómo fortalecerlo sin grupo control', 'Múltiples mediciones previas y posteriores, lo que lo convierte en una serie temporal interrumpida y permite distinguir el cambio de nivel de la tendencia preexistente.'],
          ['Qué no se debe escribir', 'Las palabras «eficacia» y «efecto causal». El verbo admisible es «se observó un cambio de».']
        ],
        redaccion: 'Se realizó un estudio cuasi-experimental de un solo grupo con mediciones antes y después de la intervención. Al no contar con grupo de comparación, el diseño no permite descartar la maduración, la regresión a la media ni los eventos concurrentes como explicaciones alternativas del cambio observado; los resultados se interpretan en consecuencia como cambio observado y no como efecto atribuible a la intervención.',
        refs: ['shadish', 'campbellStanley'] },

      { titulo: 'Series temporales interrumpidas', sub: 'La tendencia antes y después de un punto de corte', cat: 'Cuasi-experimental',
        pills: [['Políticas', 't'], ['Nivel y pendiente', 't']],
        campos: [
          ['Qué es', 'Se dispone de múltiples mediciones del desenlace a intervalos regulares antes y después del momento en que se introdujo la intervención, y se modela el cambio de nivel y el cambio de pendiente.'],
          ['Cuándo es el diseño de elección', 'Evaluación de políticas, normas, protocolos institucionales y campañas, cuando la intervención ocurrió en una fecha identificable y hay datos de rutina acumulados.'],
          ['Qué estima', 'Cambio inmediato de nivel en el momento de la interrupción y cambio en la pendiente de la tendencia posterior, ambos respecto de la proyección contrafactual de la tendencia previa.'],
          ['Requisitos', 'Al menos ocho puntos antes y ocho después como regla práctica, fecha de intervención clara, y modelado de autocorrelación y de estacionalidad.'],
          ['Análisis', 'Regresión segmentada con corrección de autocorrelación (Newey-West, Prais-Winsten) o modelos ARIMA con función de transferencia.'],
          ['Amenaza principal', 'Otra intervención o cambio ocurrido en la misma fecha. Se mitiga con una serie de control concurrente no expuesta.']
        ],
        redaccion: 'Se realizó un estudio cuasi-experimental de series temporales interrumpidas. Se utilizaron [número] mediciones mensuales de [desenlace] correspondientes a los [periodo] previos y los [periodo] posteriores a la implementación de [intervención] en [fecha de interrupción]. Se ajustó un modelo de regresión segmentada que estimó el cambio inmediato de nivel y el cambio de pendiente respecto de la tendencia preexistente, con corrección de autocorrelación mediante [método] y control de estacionalidad mediante [método]. Como control adicional se incorporó la serie de [población o ámbito no expuesto].',
        refs: ['shadish', 'record'] },

      { titulo: 'Regresión discontinua', sub: 'El efecto en el umbral de una regla', cat: 'Cuasi-experimental',
        pills: [['Efecto local', 't'], ['Umbral administrativo', 't']],
        campos: [
          ['Qué es', 'Cuando la asignación de una intervención depende de que una variable continua cruce un umbral (puntaje, edad, peso al nacer, nota de admisión, ingreso), se compara a quienes quedaron apenas por encima con quienes quedaron apenas por debajo.'],
          ['Por qué funciona', 'Cerca del umbral, estar a un lado o al otro es prácticamente aleatorio respecto de los demás factores. Eso reproduce localmente las condiciones de un experimento.'],
          ['Qué estima', 'El efecto local en el umbral. No el efecto promedio en toda la población, y ese límite debe declararse.'],
          ['Requisitos', 'El umbral debe ser exógeno y no manipulable por el participante; se verifica con una prueba de densidad de la variable de asignación alrededor del punto de corte.'],
          ['Análisis', 'Regresión local a ambos lados del umbral con selección de ventana, y análisis de sensibilidad a la ventana y a la forma funcional.']
        ],
        redaccion: 'Se empleó un diseño de regresión discontinua aprovechando que la asignación a [intervención] depende de que [variable de asignación] supere el umbral de [valor]. Se estimó el efecto local en el umbral mediante regresión local a ambos lados del punto de corte, con selección de ventana óptima y análisis de sensibilidad a la amplitud de la ventana y a la especificación funcional. Se verificó la ausencia de manipulación de la variable de asignación mediante una prueba de discontinuidad de su densidad en el umbral. El estimado corresponde al efecto en las unidades cercanas al umbral y no es extrapolable al conjunto de la población.',
        refs: ['shadish', 'hernan'] },

      { titulo: 'Diferencias en diferencias', sub: 'Dos grupos, dos periodos', cat: 'Cuasi-experimental',
        pills: [['Políticas', 't'], ['Tendencias paralelas', 'r']],
        campos: [
          ['Qué es', 'Se compara el cambio del desenlace entre antes y después en el grupo expuesto a una intervención con el cambio en el mismo periodo en un grupo no expuesto.'],
          ['Qué controla', 'Las diferencias estables entre grupos y las tendencias temporales comunes a ambos.'],
          ['Supuesto que lo sostiene', 'Tendencias paralelas: en ausencia de la intervención, ambos grupos habrían seguido trayectorias paralelas. Se evalúa con datos de varios periodos previos.'],
          ['Análisis', 'Modelo de regresión con indicador de grupo, indicador de periodo y su interacción; errores estándar agrupados por unidad.']
        ],
        redaccion: 'Se empleó un diseño de diferencias en diferencias comparando el cambio en [desenlace] entre [periodo previo] y [periodo posterior] en [grupo expuesto] frente al cambio en el mismo intervalo en [grupo de comparación no expuesto]. El supuesto de tendencias paralelas se evaluó mediante la inspección y el contraste de las trayectorias en [número] periodos previos a la intervención. El modelo incluyó efectos fijos de unidad y de periodo, y la interacción grupo por periodo como estimador del efecto, con errores estándar agrupados por [unidad].',
        refs: ['shadish', 'hernan'] },

      /* ============ PRUEBAS Y MODELOS ============ */
      { titulo: 'Exactitud diagnóstica', sub: 'Prueba en estudio frente a una referencia', cat: 'Pruebas y modelos',
        pills: [['Sensibilidad y especificidad', 't'], ['STARD', 'g'], ['QUADAS-2', 'g']],
        campos: [
          ['Qué es', 'Se aplica la prueba en estudio y la prueba de referencia a los mismos participantes y se construye la tabla de 2×2 para estimar la capacidad de clasificación.'],
          ['Diseño de muestreo', 'De cohorte diagnóstica (se incluye a todos los que tienen la sospecha clínica y se les aplica ambas pruebas: es el diseño válido) o de casos y controles diagnóstico (se eligen enfermos confirmados y sanos: infla la exactitud por sesgo de espectro).'],
          ['Medidas', 'Sensibilidad, especificidad, valores predictivos (dependen de la prevalencia), razones de verosimilitud (no dependen de la prevalencia), área bajo la curva ROC.'],
          ['Sesgos propios', 'Sesgo de selección por espectro de gravedad, sesgo de verificación parcial (la referencia solo se aplica a algunos), sesgo de revisión (quien lee una prueba conoce el resultado de la otra), sesgo de incorporación (la prueba en estudio forma parte de la referencia), exclusión de resultados indeterminados.'],
          ['Tamaño de muestra', 'Fórmula de Buderer, que dimensiona por sensibilidad y por especificidad incorporando la prevalencia. Calculadora SS-9.'],
          ['Guía de reporte', 'STARD 2015, con diagrama de flujo de participantes y tabla de 2×2 completa.']
        ],
        redaccion: 'Se realizó un estudio de exactitud diagnóstica con diseño de cohorte diagnóstica. Se incluyeron consecutivamente [población con sospecha clínica] a quienes se aplicó la prueba en estudio, [prueba] con umbral de [umbral], y la prueba de referencia, [referencia], de manera independiente y en un intervalo máximo de [tiempo] entre ambas. Los evaluadores de cada prueba desconocían el resultado de la otra. No se excluyeron participantes por resultados indeterminados, los cuales se reportan en una categoría propia. El reporte sigue la declaración STARD 2015.',
        refs: ['stard', 'quadas', 'buderer', 'fletcher'] },

      { titulo: 'Pronóstico y modelos de predicción', sub: 'Desarrollo, validación interna y externa', cat: 'Pruebas y modelos',
        pills: [['Estadístico C', 't'], ['Calibración', 't'], ['TRIPOD+AI', 'g']],
        campos: [
          ['Qué es', 'Se construye un modelo que estima la probabilidad individual de un desenlace futuro a partir de varios predictores medidos antes del desenlace, y se evalúa su desempeño.'],
          ['Tipos de estudio', 'Desarrollo del modelo · Validación interna (remuestreo o validación cruzada) · Validación externa en otra población · Actualización o recalibración · Estudio de impacto clínico.'],
          ['Qué se reporta', 'Discriminación (estadístico C o área bajo la curva), calibración (gráfico de calibración, pendiente e intercepto), y utilidad clínica (curva de decisión con beneficio neto).'],
          ['Errores que invalidan el estudio', 'Seleccionar predictores por significación univariada, categorizar variables continuas en el punto que maximiza el efecto, reportar solo discriminación y omitir calibración, y validar en los mismos datos de desarrollo sin corrección por optimismo.'],
          ['Tamaño de muestra', 'Criterios de Riley y colaboradores, que dimensionan por sobreajuste, encogimiento y precisión del riesgo medio, y superan la antigua regla de diez eventos por variable. Calculadora SS-15.'],
          ['Guía de reporte', 'TRIPOD+AI.']
        ],
        redaccion: 'Se realizó un estudio de desarrollo y validación interna de un modelo de predicción de [desenlace] a [horizonte temporal]. Los predictores candidatos se seleccionaron a priori sobre la base de [plausibilidad clínica y evidencia previa], sin recurrir a su significación estadística en análisis univariados, y las variables continuas se mantuvieron en su escala original modelando la no linealidad mediante [splines restringidos]. El tamaño de muestra se determinó según los criterios de Riley y colaboradores. El desempeño se evaluó mediante discriminación con el estadístico C, calibración con el gráfico de calibración y su pendiente e intercepto, y utilidad clínica mediante curva de decisión. La validación interna se realizó por [bootstrap de 500 réplicas] con corrección del optimismo. El reporte sigue la declaración TRIPOD+AI.',
        refs: ['tripod', 'riley', 'rileyRoutine', 'harrell'] },

      { titulo: 'Estudio instrumental o psicométrico', sub: 'Construcción, adaptación y validación de instrumentos', cat: 'Pruebas y modelos',
        pills: [['Validez', 't'], ['Fiabilidad', 't'], ['COSMIN', 'g']],
        campos: [
          ['Qué es', 'Se construye, se adapta culturalmente o se evalúan las propiedades de medición de un instrumento: validez de contenido, de constructo y de criterio, fiabilidad, y en instrumentos evaluativos, sensibilidad al cambio.'],
          ['Fases de una adaptación transcultural', 'Traducción directa por dos traductores independientes · Síntesis · Retrotraducción · Comité de expertos · Prueba piloto cognitiva · Evaluación de propiedades de medición.'],
          ['Qué se reporta', 'Validez de contenido (índice de validez de contenido, coeficiente V de Aiken) · Estructura interna (análisis factorial exploratorio y confirmatorio con sus índices de ajuste) · Consistencia interna (alfa y omega) · Fiabilidad test-retest (coeficiente de correlación intraclase) · Validez convergente y discriminante · Invarianza de medición entre grupos.'],
          ['Error frecuente', 'Reportar solo el alfa de Cronbach y llamarlo «validación». El alfa es un indicador de consistencia interna y depende del número de ítems; no es evidencia de validez.'],
          ['Tamaño de muestra', 'Para análisis factorial, de 5 a 10 participantes por ítem con un mínimo de 200 a 300; para test-retest, según el coeficiente de correlación intraclase esperado. Calculadoras SS-16 y SS-17.'],
          ['Guía de reporte', 'COSMIN para la evaluación de propiedades; guía de Beaton y colaboradores para la adaptación transcultural.']
        ],
        redaccion: 'Se realizó un estudio instrumental de [adaptación transcultural y validación] de [instrumento] en [población]. El proceso siguió las etapas propuestas por Beaton y colaboradores: traducción directa independiente, síntesis, retrotraducción, revisión por comité de expertos y prueba piloto cognitiva en [n] participantes. La validez de contenido se evaluó con [índice] en un panel de [n] jueces. La estructura interna se examinó mediante análisis factorial [exploratorio y confirmatorio], con [método de estimación] y evaluación del ajuste mediante [índices]. La consistencia interna se estimó con el alfa de Cronbach y el omega de McDonald, y la estabilidad temporal con el coeficiente de correlación intraclase en una submuestra de [n] participantes reevaluados a los [intervalo].',
        refs: ['streiner', 'mokkink', 'beaton', 'boateng', 'kline'] },

      /* ============ SÍNTESIS ============ */
      { titulo: 'Revisión sistemática y meta-análisis', sub: 'El estudio cuya unidad de análisis es el estudio', cat: 'Síntesis',
        pills: [['PRISMA 2020', 'g'], ['Registro PROSPERO', 'g']],
        campos: [
          ['Qué es', 'Una investigación cuya muestra son los estudios publicados y no publicados que responden una pregunta definida, con protocolo previo, búsqueda exhaustiva reproducible, selección y extracción por duplicado, evaluación del riesgo de sesgo y, cuando procede, combinación estadística.'],
          ['Qué la distingue de una revisión narrativa', 'El protocolo previo registrado, la búsqueda reproducible y documentada por base de datos, y los procedimientos por duplicado. Sin esos tres elementos es una revisión narrativa, por extensa que sea.'],
          ['Decisiones metodológicas centrales', 'Marco de la pregunta y criterios de elegibilidad · Bases y estrategia de búsqueda sin límites de idioma ni de fecha · Método de combinación con varianza inversa · Evaluación de heterogeneidad con τ², I² e intervalo de predicción · Evaluación del riesgo de sesgo con la herramienta que corresponde al diseño incluido · Certeza del cuerpo de evidencia con GRADE.'],
          ['Guía de reporte', 'PRISMA 2020 y su lista para el resumen; PRISMA-S para la búsqueda; registro previo en PROSPERO u OSF.']
        ],
        redaccion: 'Se realizó una revisión sistemática y meta-análisis conforme a la declaración PRISMA 2020, con protocolo registrado previamente en [registro] con el código [código]. La búsqueda se ejecutó en [bases de datos], sin restricción de idioma ni de fecha de publicación, con fecha de última actualización [fecha]. La selección de estudios y la extracción de datos se realizaron de manera independiente y por duplicado, con resolución de discrepancias por un tercer revisor. El riesgo de sesgo se evaluó con [herramienta]. Los estimados se combinaron mediante el método de varianza inversa bajo un modelo de efectos aleatorios, y la heterogeneidad se cuantificó con τ², I² y el intervalo de predicción. La certeza de la evidencia se valoró con el enfoque GRADE.',
        refs: ['prisma', 'rothman3'] },

      { titulo: 'Revisión paraguas', sub: 'La unidad de análisis es la revisión sistemática', cat: 'Síntesis',
        pills: [['AMSTAR 2', 'g'], ['Solapamiento', 'r']],
        campos: [
          ['Qué es', 'Una síntesis cuya muestra son revisiones sistemáticas con o sin meta-análisis sobre un mismo campo, destinada a mapear el cuerpo de evidencia disponible y su calidad.'],
          ['Problema propio', 'El solapamiento de estudios primarios entre revisiones, que se cuantifica con el área corregida cubierta.'],
          ['Qué se evalúa', 'Calidad metodológica de las revisiones incluidas con AMSTAR 2, y certeza de la evidencia reportada en cada una.'],
          ['Cuándo conviene', 'Cuando ya existen varias revisiones sistemáticas y una nueva revisión de estudios primarios aportaría poco.']
        ],
        redaccion: 'Se realizó una revisión paraguas cuya unidad de análisis fueron revisiones sistemáticas, con o sin meta-análisis, sobre [tema]. La calidad metodológica de las revisiones incluidas se evaluó con AMSTAR 2 y el solapamiento de estudios primarios entre revisiones se cuantificó mediante el área corregida cubierta. El reporte sigue la declaración PRISMA 2020 adaptada a revisiones paraguas.',
        refs: ['prisma'] },

      { titulo: 'Revisión de alcance', sub: 'Mapear la extensión y los vacíos de un campo', cat: 'Síntesis',
        pills: [['PRISMA-ScR', 'g'], ['Sin meta-análisis', '']],
        campos: [
          ['Qué es', 'Una síntesis que mapea qué evidencia existe sobre un tema amplio, con qué diseños, en qué poblaciones y con qué desenlaces, sin evaluar riesgo de sesgo ni combinar resultados.'],
          ['Cuándo es el diseño correcto', 'Cuando la pregunta es amplia y heterogénea, cuando se quiere identificar vacíos antes de plantear una revisión sistemática, o cuando se busca clarificar conceptos y definiciones de un campo.'],
          ['Qué no hace', 'No responde preguntas de efectividad y no produce un estimado combinado.'],
          ['Guía de reporte', 'PRISMA-ScR; marco metodológico de Arksey y O’Malley actualizado por el Instituto Joanna Briggs.']
        ],
        redaccion: 'Se realizó una revisión de alcance conforme al marco metodológico del Instituto Joanna Briggs y a la declaración PRISMA-ScR, con el objetivo de mapear la extensión, el rango y la naturaleza de la evidencia disponible sobre [tema], así como identificar los vacíos de investigación. Conforme a la naturaleza de este tipo de revisión, no se evaluó el riesgo de sesgo de los estudios incluidos ni se realizó combinación estadística de resultados.',
        refs: ['prisma'] },

      /* ============ OTROS ============ */
      { titulo: 'Estudio Delphi', sub: 'Consenso estructurado de expertos', cat: 'Otros',
        pills: [['Consenso', 't'], ['Rondas iterativas', 't']],
        campos: [
          ['Qué es', 'Un procedimiento de rondas sucesivas en las que un panel de expertos califica enunciados de manera anónima, recibe la retroalimentación agregada del panel y vuelve a calificar hasta alcanzar el criterio de consenso definido de antemano.'],
          ['Cuándo se usa', 'Cuando no existe evidencia suficiente y la pregunta es normativa: priorizar indicadores, definir competencias, construir criterios diagnósticos, acordar desenlaces centrales.'],
          ['Qué debe declararse antes de empezar', 'Criterios de selección y número de expertos · Número de rondas previsto · Escala de calificación · Definición numérica de consenso (por ejemplo, 70 % o más en las dos categorías superiores) · Criterio de estabilidad entre rondas · Regla de eliminación de ítems.'],
          ['Qué no es', 'Una encuesta de opinión. Sin anonimato, sin retroalimentación agregada entre rondas y sin criterio de consenso previo, no es un Delphi.'],
          ['Tamaño del panel', 'No se calcula por potencia. Se justifica por heterogeneidad de perfiles y por saturación de perspectivas; típicamente de 15 a 30 expertos, con estabilidad de la deserción entre rondas.']
        ],
        redaccion: 'Se realizó un estudio Delphi [clásico o modificado] de [número] rondas. El panel estuvo conformado por [n] expertos seleccionados por [criterios de experticia]. En cada ronda los participantes calificaron los enunciados de manera anónima mediante una escala [tipo de escala], y recibieron la retroalimentación agregada del panel antes de la ronda siguiente. Se definió a priori el consenso como [definición numérica] y la estabilidad como [criterio]. Los ítems que no alcanzaron consenso tras [número] rondas fueron [eliminados o reportados como sin consenso].',
        refs: ['hsu', 'jandhyala'] },

      { titulo: 'Estudio bibliométrico', sub: 'La producción científica como objeto', cat: 'Otros',
        pills: [['Mapeo científico', 't'], ['Datos de Scopus o WoS', 'g']],
        campos: [
          ['Qué es', 'Análisis cuantitativo de la producción, la colaboración y la estructura temática de un campo, a partir de los metadatos de publicaciones indexadas.'],
          ['Dos familias de análisis', 'Análisis de desempeño (producción por año, país, institución, autor, revista; citas e índices) y mapeo científico (coocurrencia de palabras clave, coautoría, cocitación, acoplamiento bibliográfico).'],
          ['Decisiones que deben declararse', 'Base de datos y fecha exacta de extracción · Ecuación de búsqueda completa · Criterios de inclusión de tipos de documento · Procedimiento de desambiguación de autores e instituciones · Software y versión.'],
          ['Limitación propia', 'La cobertura de la base determina el resultado. Scopus y Web of Science no indexan lo mismo, y la producción en español está subrepresentada en ambas.']
        ],
        redaccion: 'Se realizó un estudio bibliométrico de [análisis de desempeño y mapeo científico] sobre [tema]. Los metadatos se extrajeron de [base de datos] el [fecha exacta de extracción], mediante la ecuación de búsqueda [ecuación completa], y se incluyeron [tipos de documento] publicados entre [años]. Se realizó desambiguación manual de nombres de autores e instituciones. El análisis se ejecutó en [software y versión].',
        refs: ['donthu', 'aria'] },

      { titulo: 'Estudio de métodos mixtos', sub: 'Integración deliberada de datos cuantitativos y cualitativos', cat: 'Otros',
        pills: [['Integración', 't'], ['Creswell', 'g']],
        campos: [
          ['Qué es', 'Un estudio que recoge y analiza datos cuantitativos y cualitativos, y los integra de manera explícita para responder una pregunta que ninguno de los dos podría responder solo.'],
          ['Qué lo distingue de hacer dos estudios', 'La integración. Si los resultados cuantitativos y cualitativos se reportan por separado y no se cruzan, hay dos estudios en un artículo y no un diseño mixto.'],
          ['Diseños principales', 'Convergente paralelo · Secuencial explicativo (cuantitativo y luego cualitativo para explicar los resultados) · Secuencial exploratorio (cualitativo y luego cuantitativo para medir lo que emergió) · Embebido · Multifásico.'],
          ['Qué declarar', 'El propósito de la mezcla, el momento de la integración, la prioridad de cada componente y el punto de interfaz donde los datos se conectan.'],
          ['Guía de reporte', 'GRAMMS; además, la guía propia de cada componente (STROBE o CONSORT para el cuantitativo, COREQ o SRQR para el cualitativo).']
        ],
        redaccion: 'Se realizó un estudio de métodos mixtos con diseño [secuencial explicativo], en el que la fase cuantitativa [descripción breve] precedió a la fase cualitativa [descripción breve], cuyo propósito fue [explicar, profundizar o contextualizar] los hallazgos de la primera. La integración se realizó en [punto de interfaz: muestreo, recolección, análisis o interpretación] mediante [procedimiento de integración: tabla de contraste, narrativa entretejida, transformación de datos]. La prioridad del diseño recayó en el componente [cuantitativo o cualitativo].',
        refs: ['creswellMixed', 'creswell'] }
    ]},

    { t: 'h2', x: 'Justificador de diseño: declaración atributo por atributo' },
    { t: 'read', x: [
      'Este generador no se limita a nombrar el diseño. Por cada atributo produce la razón por la cual el estudio ' +
      'recibe esa denominación, que es exactamente lo que el jurado y el revisor piden cuando preguntan «¿por qué ' +
      'dice que es retrospectivo?». Elija la opción que corresponde a su estudio y el texto trae la justificación ' +
      'incorporada.'
    ]},
    { t: 'gen', gen: {
      id: 'justdis',
      titulo: 'Declaración y justificación del diseño',
      nota: 'Cada opción de los desplegables lleva asociada su justificación metodológica. El párrafo resultante va al inicio de la sección de Métodos, antes de población y muestra.',
      campos: [
        { id: 'enf', lb: 'Enfoque', t: 'select', ancho: 2, ops: [
          ['cuantitativo', 'Cuantitativo', 'El enfoque es cuantitativo porque las variables de interés se expresaron en categorías o magnitudes numéricas y el análisis se orientó a estimar parámetros y medidas de asociación con su precisión estadística'],
          ['cualitativo', 'Cualitativo', 'El enfoque es cualitativo porque el objeto de estudio es el significado que los participantes atribuyen al fenómeno, y el análisis se orientó a la construcción de categorías interpretativas y no a la cuantificación'],
          ['mixto', 'Mixto', 'El enfoque es mixto porque la pregunta exigió tanto estimar la magnitud del fenómeno como comprender su significado, de modo que se recolectaron y analizaron datos cuantitativos y cualitativos con integración deliberada entre ambos componentes']
        ]},
        { id: 'interv', lb: 'Intervención del investigador', t: 'select', ancho: 2, ops: [
          ['observacional', 'Observacional: el investigador no asignó la exposición', 'El estudio es observacional porque el investigador no asignó la exposición ni intervino en las decisiones clínicas o educativas de los participantes, y se limitó a registrar lo que ocurrió en la práctica habitual'],
          ['experimental', 'Experimental: asignación aleatoria por el investigador', 'El estudio es experimental porque el investigador asignó la intervención a los participantes mediante un procedimiento aleatorio, lo que permite que los grupos resulten comparables respecto de los factores pronósticos conocidos y desconocidos'],
          ['cuasi-experimental', 'Cuasi-experimental: asignación por el investigador sin aleatorizar', 'El estudio es cuasi-experimental porque el investigador aplicó la intervención pero la asignación a los grupos no fue aleatoria, ya que se trabajó con unidades previamente constituidas, por lo que la comparabilidad inicial no está garantizada por el diseño']
        ]},
        { id: 'alc', lb: 'Alcance', t: 'select', ancho: 2, ops: [
          ['descriptivo', 'Descriptivo', 'El alcance es descriptivo porque el propósito fue caracterizar la distribución y la magnitud del fenómeno sin establecer comparaciones entre grupos ni estimar medidas de asociación'],
          ['analítico', 'Analítico', 'El alcance es analítico porque el propósito fue estimar la asociación entre una exposición y un desenlace, con control explícito de las variables de confusión identificadas previamente'],
          ['explicativo', 'Explicativo', 'El alcance es explicativo porque el diseño permite atribuir el cambio en el desenlace a la intervención evaluada, en virtud del control que ejerce la asignación aleatoria sobre los factores pronósticos'],
          ['exploratorio', 'Exploratorio', 'El alcance es exploratorio porque el fenómeno cuenta con escasa investigación previa y el propósito fue generar categorías e hipótesis antes que contrastarlas']
        ]},
        { id: 'dir', lb: 'Dirección temporal', t: 'select', ancho: 2, ops: [
          ['prospectiva', 'Prospectiva: el investigador llegó antes del desenlace', 'La dirección temporal es prospectiva porque los participantes fueron clasificados según su exposición al inicio del estudio, cuando aún se encontraban libres del desenlace, y fueron seguidos en el tiempo hasta la ocurrencia de este'],
          ['retrospectiva', 'Retrospectiva: la exposición y el desenlace ya habían ocurrido', 'La dirección temporal de la recolección es retrospectiva porque tanto la exposición como el desenlace habían ocurrido antes del inicio del estudio y la información se obtuvo de registros preexistentes; la clasificación de los participantes, sin embargo, se realizó según la exposición y el desenlace se verificó con posterioridad a ella, de modo que se conserva la secuencia lógica exposición-desenlace'],
          ['simultánea', 'Simultánea: todo se midió en un mismo momento', 'La dirección temporal es simultánea porque la exposición y el desenlace se midieron en un mismo momento, razón por la cual el diseño no permite establecer qué condición precedió a la otra y los resultados se interpretan como asociaciones y no como efectos'],
          ['del desenlace a la exposición', 'Del desenlace a la exposición', 'La dirección del estudio va del desenlace a la exposición porque los participantes fueron seleccionados según la presencia o ausencia del desenlace y la información sobre la exposición se indagó con referencia al periodo previo a su aparición']
        ]},
        { id: 'temp', lb: 'Número de mediciones', t: 'select', ancho: 2, ops: [
          ['transversal', 'Transversal: una sola medición', 'El estudio es transversal porque cada participante fue evaluado en una única ocasión, sin seguimiento posterior'],
          ['longitudinal', 'Longitudinal: dos o más mediciones', 'El estudio es longitudinal porque cada participante fue evaluado en dos o más ocasiones a lo largo de [duración del seguimiento], lo que permite observar el cambio en el desenlace dentro del mismo individuo']
        ]},
        { id: 'fuente', lb: 'Fuente de los datos', t: 'select', ancho: 2, ops: [
          ['primaria', 'Primaria: recolectados por el equipo para este estudio', 'Los datos son de fuente primaria porque fueron recolectados por el equipo investigador específicamente para los fines de este estudio, mediante [instrumento], lo que permitió controlar la definición operacional y el procedimiento de medición de cada variable'],
          ['secundaria', 'Secundaria: registros o bases preexistentes', 'Los datos son de fuente secundaria porque provienen de [registro o base de datos], generados con una finalidad distinta a la de este estudio; en consecuencia, la definición operacional de las variables quedó condicionada por la información efectivamente registrada, limitación que se considera en la interpretación de los resultados'],
          ['mixta', 'Mixta: registros más medición activa', 'La información proviene de fuentes mixtas: las variables [listado] se obtuvieron de registros preexistentes y las variables [listado] se midieron activamente por el equipo investigador, diferencia en la calidad de la medición que se declara explícitamente']
        ]},
        { id: 'diseno', lb: 'Nombre técnico del diseño', ph: 'cohorte retrospectiva', ancho: 2 },
        { id: 'porque', lb: '¿Por qué este diseño responde su pregunta?', t: 'textarea', ancho: 2, rows: 3,
          ph: 'porque el desenlace es incidente, la exposición estaba registrada en la historia clínica desde antes de su aparición y el número de eventos acumulados en el periodo disponible permite estimar la incidencia en ambos grupos' },
        { id: 'descartado', lb: 'Diseño alternativo descartado', ph: 'un ensayo aleatorizado' },
        { id: 'pordescarte', lb: '¿Por qué se descartó?', t: 'textarea', rows: 2,
          ph: 'porque no es admisible asignar aleatoriamente la exposición y porque la relación ya cuenta con evidencia experimental previa que impide negar el tratamiento' },
        { id: 'guia', lb: 'Guía de reporte', t: 'select', ops: ['STROBE', 'CONSORT 2025', 'STARD 2015', 'TRIPOD+AI', 'SQUIRE 2.0', 'COREQ', 'SRQR', 'CARE', 'PRISMA 2020', 'RECORD', 'GRAMMS'] },
        { id: 'pob', lb: 'Población', ph: 'adultos con enfermedad renal crónica estadio 3', ancho: 2 },
        { id: 'esc', lb: 'Escenario', ph: 'el servicio de nefrología del Hospital Regional Lambayeque', ancho: 2 },
        { id: 'per', lb: 'Periodo', ph: 'enero de 2023 a diciembre de 2025' }
      ],
      salida: [
        'Diseño del estudio. Se trata de un estudio {{enf}}, {{interv}}, {{alc}}, de {{diseno}}, {{temp}} y de dirección temporal {{dir}}, realizado en {{pob}} atendidos en {{esc}} durante {{per}}.',
        'Justificación de la clasificación del diseño. {{interv__j}}. {{alc__j}}. {{dir__j}}. {{temp__j}}. {{fuente__j}}.',
        'Pertinencia del diseño respecto de la pregunta. Se eligió un diseño de {{diseno}} {{porque}}.',
        { si: { campo: 'descartado', lleno: true },
          x: 'Se consideró y descartó {{descartado}} {{pordescarte}}.' },
        'El reporte del estudio sigue las recomendaciones de la declaración {{guia}}.'
      ]
    }},
    { t: 'box', k: 'mean', h: 'Qué significa cada pieza del párrafo que acaba de generar', x:
      'La primera oración <b>clasifica</b>: es la que el lector busca para saber qué está leyendo. El segundo párrafo ' +
      '<b>justifica atributo por atributo</b>, y es el que responde a la pregunta de jurado «¿por qué dice que es ' +
      'retrospectivo?». El tercero <b>conecta diseño y pregunta</b>, y es el que distingue a quien eligió el diseño ' +
      'de quien lo heredó. El cuarto <b>muestra que hubo deliberación</b>: declarar qué se descartó y por qué es ' +
      'una de las señales más fuertes de solidez metodológica, y la omiten casi todos los trabajos de iniciación.' },

    { t: 'h2', x: 'Qué medida de efecto corresponde a cada diseño' },
    { t: 'read', x: [
      'Elegir la medida equivocada es un error frecuente y detectable. La regla es simple: la medida que se puede ' +
      'estimar depende de si el estudio conserva el denominador poblacional y de si observa el tiempo.'
    ]},
    { t: 'tabla', head: ['Diseño', 'Medida válida', 'Medida inválida y por qué'], rows: [
      ['Transversal', 'Razón de prevalencias; diferencia de prevalencias',
       '<b>Riesgo relativo:</b> no hay casos incidentes, no hay personas-tiempo. <b>Razón de momios</b> cuando el desenlace supera el 10 %: se aleja de la razón de prevalencias y exagera la asociación'],
      ['Cohortes con seguimiento completo', 'Riesgo relativo; diferencia de riesgos; número necesario a tratar',
       '<b>Razón de momios</b> como primera opción: es estimable pero menos interpretable cuando se puede calcular el riesgo'],
      ['Cohortes con seguimiento variable o censura', 'Razón de tasas de incidencia; razón de riesgos instantáneos',
       '<b>Riesgo relativo crudo</b>: ignora que los participantes aportaron tiempos de observación distintos'],
      ['Casos y controles', 'Razón de momios',
       '<b>Riesgo relativo, incidencia, prevalencia, valores predictivos:</b> el investigador fijó la proporción de casos y por lo tanto el denominador poblacional no existe'],
      ['Casos y controles anidado o caso-cohorte', 'Razón de momios interpretable como razón de tasas o de riesgos según el muestreo',
       '<b>Prevalencia</b> en la muestra: no corresponde a la de la cohorte'],
      ['Ensayo aleatorizado', 'Riesgo relativo, diferencia de riesgos, número necesario a tratar, diferencia de medias, razón de riesgos instantáneos',
       '<b>Comparación pre-post dentro de cada brazo</b> como análisis principal: desaprovecha la aleatorización y responde otra pregunta'],
      ['Exactitud diagnóstica', 'Sensibilidad, especificidad, razones de verosimilitud, área bajo la curva',
       '<b>Valores predictivos</b> sin declarar la prevalencia del estudio: no son transferibles a otro escenario'],
      ['Series temporales interrumpidas', 'Cambio de nivel y cambio de pendiente',
       '<b>Comparación simple de promedios antes y después:</b> atribuye a la intervención la tendencia que ya existía']
    ]},
    { t: 'ref', ids: ['rothman', 'szklo', 'gordis', 'fletcher'] },

    { t: 'quiz', id: 'q-dis', x: [
      { q: 'Un investigador revisa en 2026 las historias clínicas de pacientes hospitalizados en 2020, los clasifica según si recibieron corticoides al ingreso y cuenta cuántos fallecieron en los 90 días siguientes. ¿Qué diseño es?',
        ops: ['Casos y controles', 'Cohorte retrospectiva', 'Transversal analítico', 'Serie de casos'],
        ok: 1, fb: 'Cohorte retrospectiva. La clasificación se hizo por exposición (corticoides) y el desenlace se contó después de ella. Que los datos ya existieran afecta la calidad de la medición, no la dirección lógica del diseño. Sería casos y controles solo si hubiera partido de los fallecidos y los no fallecidos para indagar la exposición.' },
      { q: 'En un estudio transversal la prevalencia del desenlace es del 38 %. El autor reporta una razón de momios de 3,1. ¿Qué observación corresponde?',
        ops: ['Está correcto: la razón de momios siempre es válida', 'Con prevalencia alta la razón de momios se aparta de la razón de prevalencias y exagera la asociación; corresponde reportar razón de prevalencias', 'Debería reportar riesgo relativo', 'Debería reportar razón de riesgos instantáneos'],
        ok: 1, fb: 'Con desenlaces frecuentes la razón de momios se aleja de la razón de prevalencias y sobreestima la magnitud. En transversales con prevalencia superior al 10 % corresponde la razón de prevalencias, estimada con regresión de Poisson con varianza robusta o log-binomial. El riesgo relativo y la razón de riesgos instantáneos requieren casos incidentes y tiempo de observación, que el transversal no tiene.' },
      { q: 'Un ensayo aleatoriza 14 escuelas a una intervención pedagógica y mide el rendimiento de 420 estudiantes. El autor analiza con una prueba t de 420 observaciones independientes. ¿Qué está mal?',
        ops: ['Nada, el tamaño es suficiente', 'Ignora la correlación intraconglomerado: los intervalos de confianza quedan falsamente estrechos', 'Debió usar chi cuadrado', 'Debió aleatorizar estudiantes'],
        ok: 1, fb: 'Al aleatorizar por conglomerados, los estudiantes de una misma escuela se parecen entre sí y no aportan información independiente. Analizarlos como 420 observaciones independientes infla la precisión aparente. Corresponde un modelo mixto con efecto aleatorio de escuela o ecuaciones de estimación generalizadas. Aleatorizar estudiantes dentro de la misma escuela no era opción por el riesgo de contaminación entre compañeros.' },
      { q: 'Se quiere evaluar el efecto de una ley de etiquetado implementada en octubre de 2021 sobre la compra mensual de bebidas azucaradas, con datos mensuales de 2018 a 2024. ¿Qué diseño es el más apropiado?',
        ops: ['Antes y después de un grupo', 'Series temporales interrumpidas', 'Casos y controles', 'Transversal analítico'],
        ok: 1, fb: 'Series temporales interrumpidas. Hay múltiples mediciones regulares antes y después de una fecha de intervención identificable, lo que permite separar el cambio inmediato de nivel del cambio de pendiente, y distinguir ambos de la tendencia que ya venía. Un antes y después simple atribuiría a la ley la tendencia preexistente.' },
      { q: 'En un ensayo de no inferioridad, ¿cuál es el riesgo de basar la conclusión solo en el análisis por intención de tratar?',
        ops: ['Ninguno, es siempre el análisis primario', 'Las desviaciones del protocolo acercan los grupos y favorecen falsamente la conclusión de no inferioridad', 'Reduce la potencia del estudio', 'Introduce sesgo de selección'],
        ok: 1, fb: 'En superioridad, la intención de tratar es conservadora porque las desviaciones diluyen las diferencias. En no inferioridad esa misma dilución empuja hacia la conclusión deseada. Por eso se preespecifican ambos análisis y la conclusión de no inferioridad exige coherencia entre intención de tratar y por protocolo.' }
    ]}
  ],

  docente: {
    resumen: 'Sesión de 120 minutos, la más densa del curso. El producto es el párrafo de diseño justificado de cada estudiante, con el diseño alternativo descartado y su razón.',
    objetivos: [
      'Deducir el diseño desde los cuatro atributos en lugar de elegirlo de una lista.',
      'Distinguir dirección lógica del estudio del momento de recolección de los datos.',
      'Asignar a cada diseño su medida de efecto válida y descartar las inválidas.',
      'Redactar la declaración de diseño con la justificación de cada atributo.',
      'Declarar el diseño descartado y la razón del descarte.'
    ],
    pizarra: [
      { t: 'Revisé historias de 2020 en el año 2026. ¿Es un caso-control?', sm: 'La respuesta es no, y es la confusión más extendida. Lleve a la clase a separar dirección lógica de momento de recolección.' },
      { t: '¿Por qué un estudio de casos y controles no puede estimar prevalencia?', sm: 'Porque el investigador fijó cuántos casos y cuántos controles incluía: destruyó el denominador poblacional.' },
      { t: 'Su desenlace ocurre en 3 de cada 1000 personas al año. ¿Cohorte o casos y controles?', sm: 'Haga que estimen cuántos participantes necesitaría la cohorte. El número convence más que el argumento.' },
      { t: 'Aleatorizó 8 aulas. ¿Cuál es su n: 8 o 240?', sm: 'La unidad de aleatorización es el aula; la de análisis, el estudiante. La información efectiva está entre ambos números y depende del CCI.' },
      { t: '¿Qué diseño descartó y por qué?', sm: 'Nadie lo trae preparado. Es la pregunta que distingue a quien eligió el diseño de quien lo heredó del asesor.' },
      { t: 'En su transversal, ¿qué pasó primero: la exposición o el desenlace?', sm: 'No se puede saber. Esa es la limitación que debe quedar escrita en la sección de limitaciones.' }
    ],
    actividad: {
      titulo: 'Clasificación a ciegas de ocho estudios',
      minutos: 30,
      consigna: 'Entregue ocho descripciones de estudios sin el nombre del diseño. Cada grupo debe completar una matriz con los cuatro atributos (intervención, dirección temporal, número de mediciones, alcance), deducir el nombre del diseño, nombrar la medida de efecto válida y señalar el sesgo principal que ese diseño introduce. Se comparan resultados y se discuten solo los casos en que los grupos discreparon. El entregable es la matriz completa.'
    },
    errores: {
      titulo: 'Declaración de diseño con cinco fallas',
      texto: 'El presente estudio es de tipo cuantitativo, descriptivo correlacional, no experimental, de corte transversal retrospectivo. Se trabajó con una cohorte de 120 pacientes con cáncer gástrico atendidos entre 2015 y 2023, de los cuales se analizó la sobrevida a 5 años mediante Kaplan-Meier, con el objetivo de determinar el impacto de la quimioterapia adyuvante en la mortalidad, calculándose el riesgo relativo.',
      fallas: [
        '«Transversal retrospectivo» con análisis de sobrevida a 5 años es una contradicción: si hay seguimiento y censura, el estudio es longitudinal, no transversal.',
        '«Descriptivo correlacional» no concuerda con «determinar el impacto»: el primero describe, el segundo afirma causalidad.',
        'Se llama cohorte y a la vez transversal: hay que decidir, y por el análisis realizado es una cohorte retrospectiva.',
        '«Determinar el impacto de la quimioterapia» en un estudio observacional sin control de confusión no es defendible; el verbo correcto es «estimar la asociación».',
        'Con censura y seguimiento variable, la medida correcta es la razón de riesgos instantáneos, no el riesgo relativo.',
        'No se declara la fecha índice de inicio del seguimiento, lo que abre la puerta al sesgo de inmortalidad temporal.',
        'No se declara qué confusores se ajustaron ni la guía de reporte.'
      ]
    },
    rubrica: [
      ['Los cuatro atributos están declarados y son internamente coherentes', 4],
      ['El nombre del diseño coincide con los atributos declarados', 4],
      ['Cada atributo tiene su justificación explícita', 4],
      ['La medida de efecto corresponde al diseño', 4],
      ['Se declara el diseño descartado con su razón', 4],
      ['La guía de reporte nombrada es la que corresponde', 4],
      ['El lenguaje causal usado es el que el diseño soporta', 4]
    ]
  }
});
