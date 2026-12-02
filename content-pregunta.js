/* ============================================================
   M01 · LA PREGUNTA Y LOS OBJETIVOS
   M02 · EL MARCO TEÓRICO
   ============================================================ */

M({
  id: 'pregunta', k: 'M01', grupo: 'Pregunta y marco teórico',
  navTitulo: 'La pregunta y los objetivos',
  titulo: 'De la idea al problema contestable: pregunta, hipótesis y objetivos',
  lede: 'La pregunta determina el diseño, el diseño determina la medida de efecto, y la medida de efecto determina ' +
        'la fórmula del tamaño de muestra. Equivocarse aquí no se arregla después con estadística.',
  pills: [['Marcos PICO, PECO, PICOT, PIRD, CoCoPop, SPIDER, SPICE', 't'], ['Criterios FINER', 'g'],
          ['Generador de pregunta, hipótesis y objetivos', 'v']],
  bloques: [

    { t: 'h2', x: 'Qué distingue un tema de una pregunta' },
    { t: 'read', x: [
      'Un tema nombra un territorio: «ansiedad en estudiantes de enfermería», «uso de inteligencia artificial en el aula». ' +
      'Una pregunta nombra una comparación medible dentro de ese territorio y admite una sola respuesta empírica. ' +
      'El tránsito del tema a la pregunta ocurre cuando usted se obliga a especificar cuatro cosas: a quién se ' +
      'estudia, qué factor se examina, contra qué se compara y qué se mide como resultado.',
      'El criterio práctico es este: si dos investigadores leen su pregunta y diseñan estudios distintos, la ' +
      'pregunta todavía está incompleta. Si al leerla saben exactamente qué habría que medir y en quién, la ' +
      'pregunta está lista.'
    ]},
    { t: 'tabla', head: ['Enunciado', 'Qué le falta', 'Versión contestable'], rows: [
      ['Ansiedad en estudiantes de enfermería',
       'Es un tema. No hay comparación ni desenlace medido.',
       '¿Cuál es la prevalencia de síntomas de ansiedad, medidos con el GAD-7 con punto de corte ≥10, en estudiantes de enfermería de pregrado de universidades peruanas durante el semestre 2026-I?'],
      ['Efecto de la IA generativa en el aprendizaje',
       'No especifica población, comparador, desenlace ni plazo.',
       '¿El uso de un asistente conversacional durante seis semanas mejora el pensamiento crítico, medido con el California Critical Thinking Skills Test, en estudiantes universitarios de ciencias de la salud, comparado con la enseñanza habitual?'],
      ['Factores asociados a mortalidad en UCI',
       '«Factores asociados» sin jerarquía convierte el estudio en una pesca de asociaciones.',
       '¿El balance hídrico acumulado positivo a las 72 horas se asocia con mortalidad a 28 días en adultos con choque septico admitidos a UCI, ajustando por APACHE II, lactato inicial y uso de vasopresores?'],
      ['Utilidad del dímero D para tromboembolia pulmonar',
       '«Utilidad» no es un desenlace. Falta la referencia y el umbral.',
       '¿Cuál es la sensibilidad y especificidad del dímero D con umbral ajustado por edad para tromboembolia pulmonar, frente a angiotomografía pulmonar como referencia, en adultos que acuden a emergencia con sospecha clínica?']
    ]},
    { t: 'box', k: 'warn', h: 'El error de los «factores asociados»', x:
      'La formulación «factores asociados a X» no es una pregunta: es un programa de búsqueda. Produce estudios ' +
      'con veinte variables, un modelo construido por pasos automáticos y una discusión que explica como hallazgo ' +
      'lo que es ruido. Si el interés real es exploratorio, debe declararse así y renunciar al lenguaje causal. ' +
      'Si hay una hipótesis, nómbrela: una exposición principal, un desenlace, y las demás variables en el papel ' +
      'de confusores declarados de antemano.' },
    { t: 'ref', ids: ['hulley', 'vanderweele'], nota: 'Hulley, capítulo 2; VanderWeele desarrolla por qué los confusores se eligen antes y no por significación.' },

    { t: 'h2', x: 'Los marcos de formulación y cuándo usar cada uno' },
    { t: 'read', x: [
      'Los marcos no son plantillas decorativas. Cada uno corresponde a una familia de preguntas y obliga a ' +
      'declarar los elementos que esa familia necesita. Elegir el marco equivocado deja huecos: una pregunta de ' +
      'prevalencia forzada a PICO inventa un comparador que no existe, y una pregunta de intervención formulada ' +
      'como CoCoPop pierde el desenlace.'
    ]},
    { t: 'fichas', id: 'marcos', buscador: false, x: [
      { titulo: 'PICO', sub: 'Pregunta de efecto de una intervención', cat: 'Cuantitativo',
        pills: [['Ensayos', 't'], ['Cohortes de intervención', 't']],
        campos: [
          ['Componentes', '<b>P</b>oblación · <b>I</b>ntervención · <b>C</b>omparador · <b>O</b>utcome o desenlace'],
          ['Cuándo se usa', 'Cuando existe una alternativa real contra la cual comparar: otro tratamiento, placebo, cuidado habitual o lista de espera.'],
          ['Qué exige del diseño', 'Grupo de comparación concurrente. Si no lo hay, la pregunta no es PICO.'],
          ['Medida de efecto típica', 'Riesgo relativo, razón de momios, diferencia de medias, razón de riesgos instantáneos.']
        ],
        redaccion: '¿En [población], el uso de [intervención] comparado con [comparador] reduce [desenlace] a [plazo]?',
        x: [{ t: 'exmp', x: '¿En adultos con enfermedad renal crónica y diabetes tipo 2, la finerenona comparada con placebo reduce la progresión a enfermedad renal terminal a 36 meses?', cita: 'Estructura de la pregunta de un ensayo de superioridad con desenlace compuesto renal.' }],
        refs: ['hulley', 'consort'] },

      { titulo: 'PECO', sub: 'Pregunta de efecto de una exposición no asignada', cat: 'Cuantitativo',
        pills: [['Cohortes', 't'], ['Casos y controles', 't'], ['Transversal analítico', 't']],
        campos: [
          ['Componentes', '<b>P</b>oblación · <b>E</b>xposición · <b>C</b>omparador (no expuestos) · <b>O</b>utcome'],
          ['Cuándo se usa', 'Cuando el factor no lo asigna el investigador: ocupación, contaminante, hábito, condición clínica previa, política pública.'],
          ['Qué exige del diseño', 'Un grupo de no expuestos comparable, y la declaración explícita de los confusores. La comparabilidad no viene dada: hay que construirla.'],
          ['Medida de efecto típica', 'Razón de momios ajustada, riesgo relativo, razón de prevalencias, razón de tasas de incidencia.']
        ],
        redaccion: '¿En [población], la exposición a [exposición] comparada con la no exposición se asocia con mayor [desenlace], ajustando por [confusores]?',
        refs: ['rothman', 'strobe'] },

      { titulo: 'PICOT y PICOTS', sub: 'PICO con tiempo y escenario explícitos', cat: 'Cuantitativo',
        pills: [['Ensayos', 't'], ['Protocolos', 'g']],
        campos: [
          ['Componentes', 'PICO más <b>T</b>iempo de seguimiento, y en PICOTS más <b>S</b>cenario o entorno asistencial.'],
          ['Cuándo se usa', 'Siempre que el desenlace dependa del plazo. «Reduce la mortalidad» sin plazo no es verificable: a 30 días, a 90 días y a 5 años son tres preguntas con tres tamaños de muestra distintos.'],
          ['Qué aporta', 'El plazo entra directo en el cálculo de muestra de supervivencia y en la definición operacional del desenlace.']
        ],
        redaccion: '¿En [población] atendida en [entorno], [intervención] comparada con [comparador] modifica [desenlace] a los [plazo]?',
        refs: ['melnyk', 'spirit'] },

      { titulo: 'CoCoPop', sub: 'Pregunta de prevalencia o incidencia', cat: 'Cuantitativo',
        pills: [['Transversal descriptivo', 't'], ['Sin comparador', 'r']],
        campos: [
          ['Componentes', '<b>Co</b>ndición · <b>Co</b>ntexto · <b>Pop</b>ulación'],
          ['Cuándo se usa', 'Cuando la pregunta es «cuántos» y no «por qué» ni «comparado con qué». Es el marco correcto para estudios de frecuencia, y evita el comparador ficticio.'],
          ['Qué exige del diseño', 'Definición de caso con instrumento y punto de corte, muestreo probabilístico o justificación de su ausencia, y denominador poblacional explícito.'],
          ['Medida típica', 'Proporción con intervalo de confianza del 95 %. No hay medida de efecto porque no hay comparación.']
        ],
        redaccion: '¿Cuál es la prevalencia de [condición, definida como instrumento y punto de corte] en [población] atendida en [contexto] durante [periodo]?',
        refs: ['lwanga', 'strobe'] },

      { titulo: 'PIRD', sub: 'Pregunta de exactitud diagnóstica', cat: 'Cuantitativo',
        pills: [['Exactitud', 't'], ['STARD', 'g']],
        campos: [
          ['Componentes', '<b>P</b>oblación · <b>I</b>ndex test o prueba en estudio · <b>R</b>eference standard o referencia · <b>D</b>iagnóstico de interés'],
          ['Cuándo se usa', 'Cuando se evalúa la capacidad de una prueba para clasificar, no su efecto sobre un desenlace clínico.'],
          ['Qué exige del diseño', 'Aplicación de la prueba y de la referencia a todos los participantes, con enmascaramiento entre ambas y sin exclusiones posteriores por resultado indeterminado.'],
          ['Medida típica', 'Sensibilidad, especificidad, valores predictivos, razones de verosimilitud, área bajo la curva.']
        ],
        redaccion: '¿Cuál es la exactitud de [prueba en estudio] con umbral [umbral], frente a [referencia], para identificar [condición] en [población con sospecha clínica]?',
        refs: ['stard', 'buderer', 'quadas'] },

      { titulo: 'PIRO y PECOT-M', sub: 'Pronóstico y modelos de predicción', cat: 'Cuantitativo',
        pills: [['Pronóstico', 't'], ['TRIPOD', 'g']],
        campos: [
          ['Componentes', 'Población · Índice o conjunto de predictores · Resultado pronóstico · Horizonte temporal; en modelos, además, el procedimiento de desarrollo y validación.'],
          ['Cuándo se usa', 'Cuando el objetivo es estimar la probabilidad de un desenlace futuro, no el efecto de intervenir.'],
          ['Qué exige del diseño', 'Cohorte con seguimiento, predictores medidos antes del desenlace, y separación entre desarrollo y validación.'],
          ['Medida típica', 'Discriminación (estadístico C), calibración (pendiente e intercepto), y utilidad clínica neta.']
        ],
        redaccion: '¿Con qué exactitud [conjunto de predictores] estima la probabilidad de [desenlace] a los [horizonte] en [población]?',
        refs: ['tripod', 'riley'] },

      { titulo: 'SPIDER', sub: 'Pregunta cualitativa o de métodos mixtos', cat: 'Cualitativo',
        pills: [['Cualitativo', 'v'], ['Mixto', 'v']],
        campos: [
          ['Componentes', '<b>S</b>ample o muestra · <b>P</b>henomenon of <b>I</b>nterest · <b>D</b>esign · <b>E</b>valuation · <b>R</b>esearch type'],
          ['Cuándo se usa', 'Cuando se busca significado, experiencia o proceso y no frecuencia ni efecto. Se habla de «muestra» y no de «población» porque no se persigue representatividad estadística.'],
          ['Qué exige del diseño', 'Coherencia entre el fenómeno, la aproximación metodológica declarada y la forma de análisis.'],
          ['Qué se obtiene', 'Categorías, temas o una teoría sustantiva, no porcentajes.']
        ],
        redaccion: '¿Cómo experimentan [muestra] el fenómeno de [fenómeno de interés], explorado mediante [diseño cualitativo] y analizado con [procedimiento de análisis]?',
        refs: ['coreq', 'srqr', 'charmaz'] },

      { titulo: 'SPICE', sub: 'Evaluación de servicios, programas e intervenciones sociales', cat: 'Cualitativo',
        pills: [['Evaluación', 'v'], ['Educación', 'v']],
        campos: [
          ['Componentes', '<b>S</b>etting · <b>P</b>erspective · <b>I</b>ntervention · <b>C</b>omparison · <b>E</b>valuation'],
          ['Cuándo se usa', 'En evaluación de programas educativos y de servicios, donde importa desde la perspectiva de quién se juzga el resultado.'],
          ['Qué aporta', 'Obliga a declarar la perspectiva, que en educación y ciencias sociales cambia por completo el desenlace que se considera relevante.']
        ],
        redaccion: 'En [escenario], desde la perspectiva de [actor], ¿qué resultados produce [intervención o programa] comparado con [alternativa], evaluados mediante [criterio de evaluación]?',
        refs: ['stufflebeam', 'kirkpatrick'] },

      { titulo: 'ECLIPSE y BeHEMoTh', sub: 'Políticas, servicios y marcos teóricos', cat: 'Cualitativo',
        pills: [['Políticas', 'v'], ['Revisión de teoría', 'v']],
        campos: [
          ['ECLIPSE', '<b>E</b>xpectation · <b>C</b>lient group · <b>L</b>ocation · <b>I</b>mpact · <b>P</b>rofessionals · <b>SE</b>rvice. Para preguntas sobre gestión y organización de servicios.'],
          ['BeHEMoTh', '<b>Be</b>havior · <b>H</b>ealth context · <b>E</b>xclusions · <b>Mo</b>dels or <b>Th</b>eories. Para revisiones cuyo objeto es identificar qué teorías se han usado en un campo.'],
          ['Cuándo se usan', 'Cuando el objeto no es un paciente ni una intervención clínica, sino un servicio, una política o el propio aparato teórico de un área.']
        ],
        refs: ['cohenManion'] }
    ]},

    { t: 'h2', x: 'Criterios FINER: la pregunta que vale la pena hacer' },
    { t: 'read', x: [
      'Una pregunta puede estar bien formulada y no merecer un estudio. Los criterios FINER funcionan como filtro ' +
      'antes de invertir dos años en un proyecto. Conviene aplicarlos por escrito, no mentalmente, porque la ' +
      'respuesta honesta a dos de ellos suele cambiar el proyecto.'
    ]},
    { t: 'tabla', head: ['Criterio', 'Pregunta de control', 'Dónde se verifica'], rows: [
      ['<b>F</b>actible', '¿Hay suficientes sujetos, acceso real a los datos, tiempo, presupuesto y competencia técnica en el equipo?',
       'Se verifica haciendo el cálculo de muestra primero. Si el número requerido excede lo que la institución atiende en el periodo, el proyecto no es factible y hay que cambiar el desenlace o el diseño.'],
      ['<b>I</b>nteresante', '¿Le importa la respuesta a alguien además del autor y su jurado?',
       'Se verifica identificando a quién cambiaría una decisión: un clínico, un docente, un gestor, un formulador de políticas.'],
      ['<b>N</b>ovedosa', '¿Qué agrega a lo que ya está publicado?',
       'Se verifica con una búsqueda estructurada previa. Novedad no es solo «no se ha hecho»: también es confirmar en otra población, con mejor medición o con un diseño más fuerte.'],
      ['<b>É</b>tica', '¿El riesgo para el participante es proporcional y el consentimiento es viable?',
       'Se verifica ante el comité de ética. Si la pregunta exige exponer a alguien a un riesgo conocido, no hay diseño que lo arregle.'],
      ['<b>R</b>elevante', '¿Qué cambia si la respuesta es sí y qué cambia si es no?',
       'Se verifica escribiendo las dos conclusiones posibles antes de hacer el estudio. Si ambas son irrelevantes, la pregunta no sirve.']
    ]},
    { t: 'ref', ids: ['hulley'], nota: 'Hulley, capítulo 2, propone y desarrolla los criterios FINER.' },

    { t: 'h2', x: 'Hipótesis: qué es, qué no es, y cuándo no debe haberla' },
    { t: 'read', x: [
      'La hipótesis es una afirmación anticipada sobre la dirección y la magnitud de una relación, formulada en ' +
      'términos verificables. No es una predicción de lo que el autor desea. Tiene dos formas que coexisten: la ' +
      'hipótesis nula, que es la que la prueba estadística contrasta, y la hipótesis alterna, que es la que el ' +
      'investigador sostiene.',
      'Los estudios puramente descriptivos no llevan hipótesis. Un estudio de prevalencia no contrasta nada: ' +
      'estima un parámetro con su precisión. Escribir «hipótesis: la prevalencia será alta» es un error frecuente ' +
      'y revela que no se distinguió estimación de contraste.'
    ]},
    { t: 'grid', cols: 'g2', x: [
      [{ t: 'h4', x: 'Hipótesis bien formulada' },
       { t: 'box', k: 'case', h: 'Ejemplo', x:
         '<b>Nula:</b> la incidencia acumulada de hospitalización por insuficiencia cardíaca a 12 meses es igual en ' +
         'usuarios y no usuarios de inhibidores de SGLT2 (RR = 1).<br>' +
         '<b>Alterna:</b> la incidencia es menor en usuarios (RR &lt; 1), con una reducción relativa esperada de al menos 25 %.' },
       { t: 'p', x: '<span class="small">La magnitud esperada no es un adorno: es el parámetro que entra en el cálculo de muestra. Si no se declara, el tamaño de muestra no se puede calcular.</span>' }],
      [{ t: 'h4', x: 'Formulaciones defectuosas' },
       { t: 'box', k: 'warn', h: 'Qué está mal', x:
         '<b>«Existe relación entre A y B»:</b> no dice dirección ni magnitud, y «relación» no nombra la medida.<br>' +
         '<b>«A influye en B»:</b> lenguaje causal en un diseño que no identifica efectos causales.<br>' +
         '<b>«La prevalencia será mayor al 30 %»:</b> convierte una estimación en contraste sin razón.<br>' +
         '<b>«H0: no existe relación. H1: existe relación»:</b> copiado de plantilla, sin la variable ni la medida del estudio.' }]
    ]},

    { t: 'h2', x: 'Objetivos: la gramática que los revisores vigilan' },
    { t: 'read', x: [
      'El objetivo general traduce la pregunta a una acción del investigador. Se escribe con un verbo en infinitivo ' +
      'cuyo nivel debe coincidir con lo que el diseño permite. Aquí ocurre la incoherencia más detectable de los ' +
      'trabajos de iniciación: un diseño transversal con el verbo «determinar el efecto», o un estudio descriptivo ' +
      'con el verbo «explicar».'
    ]},
    { t: 'tabla', head: ['Verbo', 'Qué compromete', 'Diseño que lo soporta'], rows: [
      ['Describir, caracterizar, estimar', 'Reportar frecuencia, distribución o magnitud de un parámetro, sin comparación',
       'Transversal descriptivo, serie de casos, estudio ecológico descriptivo'],
      ['Comparar', 'Contrastar un parámetro entre dos o más grupos ya definidos, sin atribuir causa',
       'Transversal analítico, causal-comparativo'],
      ['Asociar, identificar factores asociados', 'Estimar una medida de asociación con control de confusión declarado',
       'Cohortes, casos y controles, transversal analítico con modelo'],
      ['Determinar el efecto, evaluar la eficacia', 'Atribuir el cambio en el desenlace a la exposición',
       'Ensayo aleatorizado; en observacionales, solo con diseño de emulación de ensayo objetivo y supuestos declarados'],
      ['Predecir', 'Estimar probabilidad individual de un desenlace futuro con validación',
       'Cohorte de desarrollo más validación interna y externa'],
      ['Validar', 'Establecer propiedades psicométricas de un instrumento',
       'Estudio instrumental con análisis factorial, fiabilidad y validez de criterio'],
      ['Comprender, explorar, interpretar', 'Dar cuenta del significado o del proceso desde la perspectiva de los participantes',
       'Fenomenología, teoría fundamentada, etnografía, estudio de caso']
    ]},
    { t: 'box', k: 'mean', h: 'Qué significa esta tabla en la práctica', x:
      'Los objetivos específicos no son una lista de tareas del investigador («aplicar el instrumento», «procesar ' +
      'los datos»). Son los componentes de la pregunta desagregados, cada uno con su propio desenlace medible. ' +
      'Un objetivo específico que no produce un resultado reportable en una tabla o figura no es un objetivo: es ' +
      'un procedimiento, y va en Métodos.' },
    { t: 'tmpl', h: 'Plantilla de objetivos', x: [
      'Objetivo general: [verbo en infinitivo] [desenlace] en [población] atendida en [escenario], durante [periodo].',
      'Objetivo específico 1: describir las características [sociodemográficas y clínicas] de la población estudiada.',
      'Objetivo específico 2: estimar [medida del desenlace] según [categorías de la exposición].',
      'Objetivo específico 3: [estimar la asociación entre exposición y desenlace], ajustando por [confusores declarados].'
    ], nota: 'El objetivo específico 1 casi siempre es descriptivo y corresponde a la Tabla 1. El último objetivo específico debe corresponder al análisis que responde la pregunta principal.' },

    { t: 'h2', x: 'Generador: pregunta, hipótesis y objetivos' },
    { t: 'gen', gen: {
      id: 'preg',
      titulo: 'Pregunta, hipótesis y objetivos del estudio',
      nota: 'Complete los componentes según el marco que corresponde a su pregunta. El generador produce la pregunta, la hipótesis y el bloque de objetivos listo para el protocolo.',
      campos: [
        { id: 'marco', lb: 'Marco de formulación', t: 'select',
          ops: ['PICO', 'PECO', 'PICOT', 'CoCoPop', 'PIRD', 'SPIDER', 'SPICE'] },
        { id: 'poblacion', lb: 'Población o muestra', ph: 'adultos de 40 a 79 años con enfermedad renal crónica estadio 3', ancho: 2 },
        { id: 'escenario', lb: 'Escenario', ph: 'consultorios de nefrología de hospitales del seguro social en Lambayeque', ancho: 2 },
        { id: 'factor', lb: 'Intervención, exposición, condición o fenómeno', ph: 'uso de finerenona', ancho: 2 },
        { id: 'comparador', lb: 'Comparador', ph: 'cuidado estándar sin antagonista no esteroideo de mineralocorticoides', ancho: 2 },
        { id: 'desenlace', lb: 'Desenlace principal, con su instrumento y umbral', ph: 'progresión de enfermedad renal, definida como caída ≥40 % de la TFGe o enfermedad renal terminal', ancho: 2 },
        { id: 'plazo', lb: 'Plazo', ph: '36 meses' },
        { id: 'periodo', lb: 'Periodo del estudio', ph: 'enero de 2024 a diciembre de 2026' },
        { id: 'verbo', lb: 'Verbo del objetivo general', t: 'select',
          ops: ['describir', 'estimar', 'comparar', 'estimar la asociación entre', 'determinar el efecto de',
                'evaluar la exactitud de', 'predecir', 'validar', 'comprender'] },
        { id: 'direccion', lb: 'Dirección esperada', t: 'select',
          ops: [['menor', 'El factor disminuye el desenlace'], ['mayor', 'El factor aumenta el desenlace'],
                ['diferente', 'Se espera diferencia sin dirección definida'], ['', 'Estudio descriptivo: sin hipótesis']] },
        { id: 'magnitud', lb: 'Magnitud mínima esperada', ph: 'una reducción relativa del 25 %' },
        { id: 'medida', lb: 'Medida de efecto', t: 'select',
          ops: ['el riesgo relativo', 'la razón de momios', 'la razón de riesgos instantáneos',
                'la razón de prevalencias', 'la razón de tasas de incidencia', 'la diferencia de medias',
                'la diferencia de medias estandarizada', 'la proporción'] },
        { id: 'confusores', lb: 'Confusores a ajustar', ph: 'edad, sexo, albuminuria basal, hemoglobina glicosilada y uso de inhibidores de SGLT2', ancho: 2 }
      ],
      salida: [
        'Pregunta de investigación. En {{poblacion}} atendidos en {{escenario}}, ¿{{factor}}, comparado con {{comparador}}, se asocia con {{desenlace}} a los {{plazo}}?',
        { si: { campo: 'marco', vale: 'CoCoPop' },
          x: 'Pregunta de investigación. ¿Cuál es la frecuencia de {{desenlace}} en {{poblacion}} atendidos en {{escenario}} durante {{periodo}}?' },
        { si: { campo: 'direccion', lleno: true },
          x: 'Hipótesis nula. No existe diferencia en {{desenlace}} entre quienes reciben {{factor}} y quienes reciben {{comparador}}; es decir, {{medida}} es igual a su valor nulo.' },
        { si: { campo: 'direccion', lleno: true },
          x: 'Hipótesis alterna. {{desenlace}} es {{direccion}} en quienes reciben {{factor}} que en quienes reciben {{comparador}}, con {{magnitud}} como magnitud mínima de interés clínico, expresada en {{medida}}.' },
        'Objetivo general. {{verbo}} {{desenlace}} asociado a {{factor}} frente a {{comparador}} en {{poblacion}} atendidos en {{escenario}}, durante {{periodo}}.',
        'Objetivos específicos. Primero, describir las características sociodemográficas y clínicas de la población estudiada según la categoría de {{factor}}. Segundo, estimar la frecuencia de {{desenlace}} en cada grupo de comparación a los {{plazo}}. Tercero, estimar {{medida}} de la relación entre {{factor}} y {{desenlace}}, con su intervalo de confianza del 95 %, ajustando por {{confusores}}.'
      ]
    }},

    { t: 'h2', x: 'Caso real: cómo se lee la pregunta dentro de un artículo publicado' },
    { t: 'read', x: [
      'En los artículos la pregunta casi nunca aparece como oración interrogativa. Aparece disuelta en la última ' +
      'oración de la introducción, con la forma «el objetivo de este estudio fue…». Leer artículos reconstruyendo ' +
      'la pregunta desde esa oración es el ejercicio más rentable para aprender a formularla.'
    ]},
    { t: 'exmp', x: 'El objetivo del estudio fue evaluar si la dotación de personal de enfermería y su nivel de ' +
      'formación se asociaban con la mortalidad hospitalaria a 30 días en pacientes quirúrgicos de 300 hospitales ' +
      'de nueve países europeos.',
      cita: 'Reconstrucción de la pregunta de Aiken et al., Lancet 2014: P = pacientes quirúrgicos hospitalizados; E = razón pacientes por enfermera y proporción de enfermeras con licenciatura; C = hospitales con menor dotación y menor formación; O = mortalidad a 30 días. Marco PECO, diseño observacional multicéntrico.' },
    { t: 'ref', ids: ['aiken'] },

    { t: 'quiz', id: 'q-preg', h: '✓ Compruebe su comprensión', x: [
      { q: 'Un estudiante quiere estudiar prevalencia de burnout en internos de medicina. Propone como hipótesis: «H1: la prevalencia de burnout es alta». ¿Cuál es el problema?',
        ops: ['Falta especificar el instrumento', 'Un estudio de prevalencia estima un parámetro, no contrasta una hipótesis', 'La hipótesis debería ser bidireccional', 'Falta el grupo control'],
        ok: 1, fb: 'Un estudio descriptivo de frecuencia estima una proporción con su intervalo de confianza. No hay contraste porque no hay dos grupos ni un valor de referencia teórico que tenga sentido rechazar. Lo que sí falta además es el instrumento y el punto de corte, pero el error conceptual es convertir una estimación en contraste.' },
      { q: 'Una pregunta busca saber si el dímero D permite descartar tromboembolia pulmonar. ¿Qué marco corresponde?',
        ops: ['PICO', 'PECO', 'PIRD', 'CoCoPop'],
        ok: 2, fb: 'PIRD: población con sospecha, prueba en estudio (dímero D con su umbral), referencia (angiotomografía) y diagnóstico de interés. PICO se usaría solo si se comparara el efecto de dos estrategias diagnósticas sobre un desenlace clínico, que es una pregunta distinta.' },
      { q: 'El objetivo general dice «determinar el efecto del estrés laboral sobre la hipertensión» y el diseño es transversal. ¿Qué corregiría?',
        ops: ['El diseño, pasándolo a cohortes', 'El verbo, pasándolo a «estimar la asociación entre»', 'Cualquiera de las dos, según lo que sea factible', 'Nada: el transversal permite estimar efectos si se ajusta por confusores'],
        ok: 2, fb: 'Las dos correcciones son válidas y la elección depende de la factibilidad. Lo que no es admisible es dejar la incoherencia. El ajuste por confusores no resuelve la ambigüedad temporal del transversal: no se sabe qué ocurrió primero.' },
      { q: '¿Cuál de estos elementos de la hipótesis entra directamente en el cálculo del tamaño de muestra?',
        ops: ['La dirección del efecto', 'La magnitud mínima de interés', 'El nombre de la medida de efecto', 'Los confusores declarados'],
        ok: 1, fb: 'La magnitud mínima de interés clínico es el parámetro central de cualquier fórmula de contraste. La dirección determina si la prueba es de una o dos colas, y la medida determina qué fórmula se usa, pero el número que mueve el tamaño de muestra es la magnitud.' }
    ]}
  ],

  docente: {
    resumen: 'Sesión de 90 minutos. El producto es la pregunta de cada estudiante escrita con su marco y sus objetivos coherentes con el verbo.',
    objetivos: [
      'Convertir un tema en una pregunta contestable con los componentes de su marco.',
      'Elegir el marco de formulación que corresponde a la familia de la pregunta.',
      'Hacer coincidir el verbo del objetivo general con lo que el diseño permite afirmar.',
      'Declarar la magnitud mínima de interés clínico y entender su papel en el cálculo de muestra.'
    ],
    pizarra: [
      { t: '«Factores asociados a mortalidad en UCI». ¿Es una pregunta?', sm: 'Guíe hasta que distingan entre programa de búsqueda exploratorio e hipótesis con exposición principal.' },
      { t: '¿Qué comparador tiene un estudio de prevalencia?', sm: 'Ninguno. Si alguien propone uno, pregunte contra qué compara el denominador.' },
      { t: 'Su objetivo dice «determinar el efecto». ¿Su diseño asigna la exposición?', sm: 'La incoherencia verbo-diseño es el hallazgo más frecuente en jurado de tesis.' },
      { t: '¿Cuánta diferencia tendría que haber para que a usted le importe?', sm: 'Esta es la magnitud mínima de interés clínico. Casi nadie la ha pensado y es la que decide el tamaño de muestra.' },
      { t: 'Escriba las dos conclusiones posibles de su estudio, la del sí y la del no.', sm: 'Criterio R de FINER. Si ambas son irrelevantes, el proyecto cambia hoy, no en el jurado.' }
    ],
    actividad: {
      titulo: 'Reconstrucción inversa de la pregunta',
      minutos: 25,
      consigna: 'Entregue a cada grupo un artículo del acervo. Deben localizar la última oración de la introducción, reconstruir los componentes del marco (P, I/E, C, O y plazo) y escribir la pregunta como oración interrogativa. Luego comparan con el título y con el objetivo declarado, y señalan toda discrepancia. El entregable es una ficha de tres columnas: componente, texto del artículo, y pregunta reconstruida.'
    },
    errores: {
      titulo: 'Objetivos con fallas: la clase los corrige',
      texto: 'Objetivo general: determinar la influencia de la ansiedad en el rendimiento académico de estudiantes de enfermería de una universidad privada, 2026. Objetivos específicos: 1) aplicar el cuestionario de ansiedad a la muestra; 2) tabular los datos en Excel; 3) determinar si existe relación significativa entre ansiedad y rendimiento; 4) proponer un programa de intervención.',
      fallas: [
        '«Determinar la influencia» es lenguaje causal y el diseño implícito es transversal: el verbo debe ser «estimar la asociación entre».',
        'Los objetivos específicos 1 y 2 son procedimientos del investigador, no resultados reportables; pertenecen a Métodos.',
        '«Relación significativa» confunde la medida con su prueba: la relación se expresa con una medida de asociación y su intervalo de confianza, no con la significación.',
        'El objetivo 4 propone una intervención que el estudio no evalúa: es una recomendación de la discusión, no un objetivo.',
        'No se declara el instrumento de ansiedad ni la forma operacional del rendimiento académico.',
        'Falta un objetivo descriptivo que corresponda a la Tabla 1.'
      ]
    },
    rubrica: [
      ['Pregunta con todos los componentes de su marco', 4],
      ['Marco de formulación pertinente a la familia de la pregunta', 4],
      ['Verbo del objetivo general coherente con el diseño', 4],
      ['Objetivos específicos que producen resultados reportables', 4],
      ['Hipótesis con dirección y magnitud mínima de interés, o ausencia justificada', 4],
      ['Criterios FINER aplicados por escrito', 4]
    ]
  }
});
