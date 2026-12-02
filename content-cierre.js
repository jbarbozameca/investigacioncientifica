/* ============================================================
   M16 · REFERENCIAS, AUTORÍA Y ENVÍO
   M17 · GUÍAS DE REPORTE Y LISTAS DE VERIFICACIÓN
   M18 · BIBLIOTECA DEL ACERVO
   ============================================================ */

M({
  id: 'autoria', k: 'M16', grupo: 'Redacción',
  navTitulo: 'Referencias, autoría y envío',
  titulo: 'Referencias, autoría, contribuciones y envío a la revista',
  lede: 'Lo que ocurre después de escribir: quién firma y por qué, cómo se verifican las referencias, cómo se ' +
        'elige la revista y qué contiene la carta de presentación.',
  pills: [['Criterios ICMJE', 'g'], ['Taxonomía CRediT', 't'],
          ['Elección de revista', 't'], ['Carta de presentación', 'v']],
  bloques: [

    { t: 'h2', x: 'Autoría: los cuatro criterios y lo que no es autoría' },
    { t: 'read', x: [
      'Los criterios del Comité Internacional de Editores de Revistas Médicas son cuatro y deben cumplirse ' +
      'todos. No es que cuatro personas cumplan uno cada una: cada autor debe cumplir los cuatro.',
      'Esto resuelve varias situaciones habituales. Quien solo aportó los pacientes no es autor. Quien solo ' +
      'financió el estudio no es autor. Quien solo revisó el idioma no es autor. El jefe del servicio no es ' +
      'autor por ser el jefe. Y quien no puede responder por el contenido del manuscrito completo no debería ' +
      'figurar en él.'
    ]},
    { t: 'tabla', head: ['Criterio', 'Qué exige', 'Situación que excluye'], rows: [
      ['1. Contribución sustancial',
       'A la concepción o el diseño del estudio, o a la adquisición, el análisis o la interpretación de los datos',
       'Quien solo facilitó el acceso a los pacientes, al servicio o a la base de datos'],
      ['2. Redacción o revisión crítica',
       'Haber redactado el borrador o haberlo revisado críticamente aportando contenido intelectual relevante',
       'Quien solo corrigió la ortografía, el formato o el idioma'],
      ['3. Aprobación de la versión final',
       'Haber aprobado la versión que se envía, lo que supone haberla leído completa',
       'Quien se enteró de que figuraba como autor cuando el artículo ya estaba publicado'],
      ['4. Responsabilidad pública',
       'Aceptar ser responsable de todos los aspectos del trabajo y garantizar que las cuestiones sobre exactitud o integridad se investiguen y resuelvan',
       'Quien no puede responder por el contenido porque no conoce los métodos ni los datos']
    ]},
    { t: 'box', k: 'warn', h: 'Las cuatro formas de autoría indebida', x:
      '<b>Autoría honoraria o de cortesía:</b> incluir a alguien por su posición jerárquica o para fortalecer el ' +
      'manuscrito. <b>Autoría fantasma:</b> omitir a quien escribió efectivamente el texto. <b>Autoría de ' +
      'intercambio:</b> acuerdos de inclusión mutua entre investigadores que no participaron en el trabajo del ' +
      'otro. <b>Autoría por compra:</b> la inclusión mediante pago, que algunas redes ofrecen y que constituye ' +
      'falta grave de integridad. Las cuatro son motivo de retracción cuando se detectan.' },
    { t: 'h3', x: 'Taxonomía CRediT: las catorce funciones' },
    { t: 'read', x: [
      'Un número creciente de revistas exige declarar la contribución de cada autor con la taxonomía CRediT, que ' +
      'distingue catorce funciones. Esto hace visible quién hizo qué y reduce las disputas, que casi siempre ' +
      'surgen al final y casi siempre se habrían evitado acordando el orden de firma al inicio.'
    ]},
    { t: 'tabla', head: ['Función', 'Qué significa'], rows: [
      ['Conceptualización', 'Formulación de las ideas y de los objetivos generales del estudio'],
      ['Curación de datos', 'Gestión de los datos: limpieza, anotación, mantenimiento y preparación para la reutilización'],
      ['Análisis formal', 'Aplicación de técnicas estadísticas o computacionales para analizar los datos'],
      ['Adquisición de financiamiento', 'Obtención de los recursos para el proyecto'],
      ['Investigación', 'Ejecución del estudio: experimentos, recolección de datos, trabajo de campo'],
      ['Metodología', 'Desarrollo o diseño de la metodología; creación de los modelos'],
      ['Administración del proyecto', 'Gestión y coordinación de la planificación y la ejecución'],
      ['Recursos', 'Provisión de materiales, reactivos, pacientes, instrumentos o herramientas computacionales'],
      ['Software', 'Programación, desarrollo de código, implementación de algoritmos'],
      ['Supervisión', 'Responsabilidad de liderazgo y de mentoría del equipo'],
      ['Validación', 'Verificación de la reproducibilidad de los resultados y de los experimentos'],
      ['Visualización', 'Preparación y presentación del trabajo: tablas, figuras, visualización de datos'],
      ['Redacción, borrador original', 'Preparación del borrador inicial del manuscrito'],
      ['Redacción, revisión y edición', 'Revisión crítica, comentario y revisión del manuscrito en cualquier etapa']
    ], nota: 'Cumplir una función de CRediT no equivale a ser autor: la autoría exige los cuatro criterios del ICMJE. Las contribuciones que no alcanzan ese umbral se reconocen en los agradecimientos, con el consentimiento de la persona.' },
    { t: 'ref', ids: ['icmje', 'credit'] },

    { t: 'h2', x: 'Referencias: verificación y estilo' },
    { t: 'read', x: [
      'Hay una regla que se ha vuelto crítica: cada referencia debe verificarse en su fuente antes de enviar. ' +
      'Las referencias generadas por herramientas de asistencia pueden no existir, o existir con otros autores, ' +
      'otro año u otra revista. Y una referencia inexistente en un manuscrito es un problema de integridad, no ' +
      'un descuido de formato.',
      'La verificación operativa es sencilla: tomar el identificador de objeto digital de cada referencia, ' +
      'resolverlo y comprobar que el artículo que aparece es el que se citó. Si la referencia no tiene ' +
      'identificador y no se encuentra en la base correspondiente, no se usa.'
    ]},
    { t: 'tabla', head: ['Verificación', 'Cómo se hace'], rows: [
      ['Existencia del artículo', 'Resolver el identificador de objeto digital o buscar el título exacto en la base correspondiente'],
      ['Coincidencia de autores, año, revista, volumen y páginas', 'Comparar con el registro de la base, no con lo que dice otro artículo que lo citó'],
      ['Pertinencia de la cita', 'Verificar que el artículo dice efectivamente lo que se le atribuye; es frecuente que una cita se propague con una atribución que el original no sostiene'],
      ['Retracciones', 'Comprobar que el artículo citado no ha sido retractado, lo que las bases señalan'],
      ['Estilo de la revista', 'Aplicar el estilo que la revista exige (Vancouver o AMA en biomedicina, APA en educación y ciencias sociales), con la puntuación y la abreviatura de revistas que corresponda'],
      ['Recencia donde importa', 'Datos epidemiológicos y de costos, recientes; conceptos y métodos, la fuente autorizada sea del año que sea']
    ]},

    { t: 'h2', x: 'Elección de la revista' },
    { t: 'read', x: [
      'La elección de la revista no se hace al final: condiciona la extensión, la estructura, el estilo de ' +
      'referencias y a veces el énfasis del manuscrito. Conviene decidirla antes de escribir la versión final.',
      'Hay dos errores simétricos. Apuntar demasiado alto produce rechazos sucesivos que consumen meses. ' +
      'Apuntar demasiado bajo desperdicia un trabajo que habría sido aceptado en una revista de mayor alcance. ' +
      'El criterio práctico es verificar si la revista ha publicado estudios con el mismo diseño y en poblaciones ' +
      'comparables en los últimos tres años.'
    ]},
    { t: 'tabla', head: ['Criterio', 'Qué verificar', 'Dónde'], rows: [
      ['Ajuste temático', 'Que la revista haya publicado estudios con el mismo diseño y temática en los últimos tres años',
       'El propio índice de la revista, no solo su declaración de alcance'],
      ['Indexación', 'En qué bases está indexada y desde cuándo',
       'Scopus, Web of Science, MEDLINE, SciELO, Latindex, según el caso'],
      ['Tiempos editoriales', 'Tiempo desde el envío hasta la primera decisión y hasta la publicación',
       'La propia revista cuando los publica, o la experiencia de colegas'],
      ['Costo de publicación', 'Si cobra cargo por procesamiento, cuánto, y si hay exenciones o descuentos por país',
       'El sitio de la revista; verificar también si la institución tiene convenio'],
      ['Legitimidad editorial', 'Comité editorial identificable con filiaciones verificables; proceso de revisión por pares descrito; no promesas de publicación en días',
       'Las listas de verificación de prácticas editoriales y los directorios de revistas de acceso abierto reconocidos'],
      ['Requisitos de formato', 'Límite de palabras, número de tablas y figuras, estilo de referencias, guía de reporte exigida',
       'Las instrucciones para autores, leídas completas antes de escribir la versión final']
    ]},
    { t: 'box', k: 'warn', h: 'Señales de una revista depredadora', x:
      'Invitación no solicitada por correo con elogios genéricos al trabajo del autor. Promesa de publicación en ' +
      'pocos días o de revisión por pares en una semana. Cargo por procesamiento que se comunica solo después de ' +
      'la aceptación. Comité editorial con nombres que no pueden verificarse o que aparecen sin su conocimiento. ' +
      'Alcance tan amplio que incluye disciplinas sin relación entre sí. Indexación declarada en bases que no ' +
      'existen o en servicios que no son bases de indexación. Dirección postal que no corresponde a la ' +
      'institución declarada. Ante cualquiera de estas señales, conviene verificar la revista en los directorios ' +
      'reconocidos antes de enviar: publicar allí puede inhabilitar el trabajo para su reconocimiento académico.' },

    { t: 'h2', x: 'Generador: carta de presentación y declaraciones de envío' },
    { t: 'gen', gen: {
      id: 'gencarta',
      titulo: 'Carta de presentación al editor',
      nota: 'Una carta de presentación eficaz ocupa media página y responde tres preguntas: qué se envía, por qué le interesa a esa revista en particular, y qué declara el autor.',
      campos: [
        { id: 'editor', lb: 'Nombre del editor o fórmula de tratamiento', ancho: 2, ph: 'Dr. [nombre], Editor en Jefe' },
        { id: 'revista', lb: 'Nombre de la revista', ancho: 2, ph: 'Journal of Clinical Medicine' },
        { id: 'titulo', lb: 'Título del manuscrito', ancho: 2,
          ph: 'Uso de inhibidores de SGLT2 y hospitalización por insuficiencia cardíaca en adultos con enfermedad renal crónica: estudio de cohorte retrospectiva' },
        { id: 'tipo', lb: 'Tipo de artículo', t: 'select', ancho: 2,
          ops: ['artículo original', 'artículo breve', 'revisión sistemática', 'reporte de caso', 'artículo metodológico', 'carta al editor'] },
        { id: 'pregunta', lb: 'Qué pregunta responde el estudio', t: 'textarea', ancho: 2, rows: 2,
          ph: 'si el beneficio de los inhibidores de SGLT2 sobre la hospitalización por insuficiencia cardíaca, demostrado en ensayos con seguimiento especializado continuo, se mantiene en un sistema de salud con seguimiento intermitente' },
        { id: 'aporte', lb: 'Qué aporta que no esté publicado', t: 'textarea', ancho: 2, rows: 2,
          ph: 'es el primer estudio que estima esta asociación en condiciones de práctica habitual en un sistema de salud latinoamericano, con verificación clínica del desenlace y control de confusión derivado de un grafo causal explícito' },
        { id: 'interes', lb: 'Por qué le interesa a esta revista en particular', t: 'textarea', ancho: 2, rows: 2,
          ph: 'la revista ha publicado en los últimos tres años varios estudios sobre desenlaces cardiorrenales en poblaciones con enfermedad renal crónica, y este trabajo amplía esa línea hacia escenarios de recursos limitados' },
        { id: 'guia', lb: 'Guía de reporte seguida', t: 'select',
          ops: ['STROBE', 'CONSORT 2025', 'STARD 2015', 'TRIPOD+AI', 'PRISMA 2020', 'COREQ', 'SRQR', 'SQUIRE 2.0', 'CARE'] },
        { id: 'registro', lb: 'Registro del estudio, si corresponde', ancho: 2, ph: 'ClinicalTrials.gov NCT00000000' },
        { id: 'autores', lb: 'Número de autores', ph: '6' },
        { id: 'corresp', lb: 'Autor de correspondencia y su correo institucional', ancho: 2,
          ph: 'Joshuan J. Barboza Meca, jbarbozameca@uss.edu.pe' }
      ],
      salida: [
        'Estimado {{editor}}:',
        'Adjunto para su consideración el manuscrito titulado «{{titulo}}», que enviamos como {{tipo}} a {{revista}}.',
        'El estudio aborda {{pregunta}}. Su contribución consiste en que {{aporte}}.',
        'Consideramos que el trabajo resulta pertinente para {{revista}} porque {{interes}}.',
        'El reporte sigue las recomendaciones de la declaración {{guia}}, cuya lista de verificación se adjunta como material suplementario. El estudio fue aprobado por el comité de ética institucional correspondiente y, según corresponde, se encuentra registrado en {{registro}}.',
        'Declaramos que el manuscrito es original, que no ha sido publicado previamente ni se encuentra en evaluación en otra revista, y que todos los {{autores}} autores cumplen los cuatro criterios de autoría del Comité Internacional de Editores de Revistas Médicas, han leído y aprobado la versión que se envía, y aceptan la responsabilidad pública por su contenido. Las contribuciones individuales se detallan conforme a la taxonomía CRediT en el apartado correspondiente del manuscrito. Los conflictos de interés y las fuentes de financiamiento se declaran en el manuscrito.',
        'Quedo a disposición para cualquier información adicional.',
        'Atentamente,\n{{corresp}}'
      ]
    }},

    { t: 'quiz', id: 'q-aut', x: [
      { q: 'El jefe del servicio facilitó el acceso a los pacientes y revisó la ortografía del manuscrito. ¿Es autor?',
        ops: ['Sí, por su aporte institucional', 'No: no cumple los cuatro criterios; corresponde agradecimiento con su consentimiento', 'Sí, si firma la carta', 'Depende de la revista'],
        ok: 1, fb: 'Facilitar el acceso a pacientes corresponde a la función «Recursos» de CRediT pero no satisface el criterio de contribución sustancial a la concepción, el diseño, el análisis o la interpretación. Y revisar la ortografía no es revisión crítica con aporte intelectual. Corresponde reconocerlo en los agradecimientos, previo consentimiento de la persona.' },
      { q: '¿Qué hay que hacer con cada referencia antes de enviar el manuscrito?',
        ops: ['Verificar que el formato sea correcto', 'Verificar que exista, que los datos coincidan con el registro y que diga lo que se le atribuye', 'Contar que haya al menos treinta', 'Confirmar que todas sean de los últimos cinco años'],
        ok: 1, fb: 'La verificación tiene tres partes: que el artículo exista, que los datos bibliográficos coincidan con el registro de la base, y que el contenido respalde la afirmación que se le atribuye. Una referencia inexistente es un problema de integridad, y es un riesgo real cuando se ha usado cualquier herramienta de asistencia bibliográfica.' },
      { q: 'Una revista invita por correo a publicar, promete revisión por pares en cinco días y comunica el cargo por procesamiento después de la aceptación. ¿Qué indica?',
        ops: ['Es una revista eficiente', 'Son señales características de una revista depredadora: conviene verificarla en los directorios reconocidos antes de enviar', 'Es normal en acceso abierto', 'Depende del factor de impacto declarado'],
        ok: 1, fb: 'Las tres señales juntas (invitación no solicitada, promesa de revisión en días y cargo comunicado solo tras la aceptación) son características de prácticas editoriales depredadoras. Publicar allí puede inhabilitar el trabajo para su reconocimiento académico y no es reversible.' }
    ]}
  ],

  docente: {
    resumen: 'Sesión de 60 minutos. Producto: la tabla de autoría del equipo con las funciones CRediT de cada integrante, y la carta de presentación de cada estudiante.',
    objetivos: [
      'Aplicar los cuatro criterios de autoría y resolver los casos frecuentes.',
      'Declarar contribuciones con la taxonomía CRediT.',
      'Verificar referencias en su fuente.',
      'Elegir revista con criterios verificables y reconocer señales de prácticas editoriales depredadoras.'
    ],
    pizarra: [
      { t: 'El jefe del servicio les dio los pacientes. ¿Es autor?', sm: 'Lleva a los cuatro criterios y a la distinción entre autoría y agradecimiento.' },
      { t: '¿Acordaron el orden de firma al inicio o lo van a discutir al final?', sm: 'Las disputas de autoría casi siempre se habrían evitado con un acuerdo inicial por escrito.' },
      { t: '¿Verificó en su fuente las referencias de su manuscrito?', sm: 'Haga que resuelvan un identificador en el momento.' },
      { t: '¿Qué revista publicó en los últimos tres años un estudio con su mismo diseño?', sm: 'Criterio operativo de ajuste temático, mejor que el alcance declarado.' }
    ],
    actividad: {
      titulo: 'Tabla de autoría y acuerdo de orden de firma',
      minutos: 20,
      consigna: 'Cada equipo construye una tabla con los integrantes en las filas y los cuatro criterios de autoría más las funciones CRediT en las columnas, y la completa. Quien no cumpla los cuatro criterios pasa a agradecimientos. Con la tabla completa, el equipo acuerda por escrito el orden de firma y quién será el autor de correspondencia, y firma el acuerdo. Ese documento evita la discusión que de otro modo ocurriría al final.'
    },
    errores: {
      titulo: 'Situaciones de autoría para resolver en clase',
      texto: 'Caso 1: el estudiante recolectó los datos y escribió el borrador; el asesor diseñó el estudio y revisó el manuscrito; el jefe del servicio autorizó el acceso; una colega tradujo el texto al inglés; el estadístico contratado hizo el análisis y no leyó el manuscrito. Caso 2: dos investigadores acuerdan incluirse mutuamente en sus respectivos artículos para aumentar su producción. Caso 3: el director del instituto pide figurar como último autor en todos los artículos que salen de su institución.',
      fallas: [
        'Caso 1, el estudiante y el asesor cumplen los cuatro criterios y son autores.',
        'Caso 1, el jefe del servicio corresponde a la función Recursos de CRediT pero no a autoría: va a agradecimientos con su consentimiento.',
        'Caso 1, la traducción no constituye revisión crítica con aporte intelectual: va a agradecimientos.',
        'Caso 1, el estadístico cumple el primer criterio por el análisis, pero no el tercero ni el cuarto si no leyó ni aprueba el manuscrito: debe leerlo y aprobarlo para ser autor, o figurar en agradecimientos.',
        'Caso 2 es autoría de intercambio y constituye una falta de integridad; es detectable por los patrones de coautoría.',
        'Caso 3 es autoría honoraria, contraria a los criterios del ICMJE, aunque sea una práctica institucional extendida.',
        'En los tres casos, el acuerdo de autoría debió establecerse al inicio del estudio y no al momento del envío.'
      ]
    },
    rubrica: [
      ['Todos los autores cumplen los cuatro criterios', 4],
      ['Las contribuciones están declaradas con CRediT', 4],
      ['Los reconocimientos cuentan con consentimiento de las personas', 4],
      ['Todas las referencias verificadas en su fuente', 4],
      ['Revista elegida con criterios verificables', 4],
      ['Carta de presentación con las tres preguntas respondidas', 4]
    ]
  }
});

M({
  id: 'guias', k: 'M17', grupo: 'Verificación',
  navTitulo: 'Guías de reporte y listas de verificación',
  titulo: 'Guías de reporte: cuál corresponde y cómo se usa antes de enviar',
  lede: 'Una guía de reporte no es un formulario para el final: es una lista de lo que el estudio debe contener, ' +
        'y por eso rinde más leída al diseñar que completada al enviar.',
  pills: [['Guía por diseño', 'g'], ['Listas interactivas', 'v'], ['Avance guardado', 't']],
  bloques: [

    { t: 'h2', x: 'Qué guía corresponde a cada diseño' },
    { t: 'tabla', head: ['Diseño', 'Guía', 'Ítems', 'Dónde se consigue'], rows: [
      ['Estudio observacional: cohortes, casos y controles, transversal', 'STROBE', '22',
       'En la publicación de la declaración y en el repositorio de guías de reporte; el documento de explicación y elaboración incluye ejemplos de redacción punto por punto'],
      ['Ensayo aleatorizado', 'CONSORT 2025', 'Lista principal más extensiones por tipo de diseño',
       'En la publicación de la declaración; extensiones para conglomerados, no inferioridad, pragmáticos, N de 1 y otras'],
      ['Protocolo de ensayo', 'SPIRIT 2025', 'Lista de contenido del protocolo',
       'En la publicación de la declaración'],
      ['Revisión sistemática y metaanálisis', 'PRISMA 2020', '27 más lista para el resumen',
       'En la publicación de la declaración; PRISMA-S para la búsqueda y PRISMA-ScR para revisiones de alcance'],
      ['Exactitud diagnóstica', 'STARD 2015', '30',
       'En la publicación de la declaración, con diagrama de flujo de participantes'],
      ['Modelo de predicción clínica', 'TRIPOD+AI', 'Lista actualizada que incluye modelos de aprendizaje automático',
       'En la publicación de la declaración'],
      ['Estudio de mejora de la calidad', 'SQUIRE 2.0', '18',
       'En la publicación de la declaración'],
      ['Investigación cualitativa por entrevistas o grupos focales', 'COREQ', '32',
       'En la publicación de la declaración'],
      ['Investigación cualitativa en general', 'SRQR', '21',
       'En la publicación de la declaración; más usada en educación en ciencias de la salud'],
      ['Síntesis de investigación cualitativa', 'ENTREQ', '21',
       'En la publicación de la declaración'],
      ['Reporte de caso', 'CARE', '13 más línea de tiempo',
       'En la publicación de la declaración'],
      ['Estudio con datos de rutina', 'RECORD', 'Extensión de STROBE',
       'En la publicación de la declaración'],
      ['Estudio de métodos mixtos', 'GRAMMS', '6, más la guía de cada componente',
       'En la publicación de la declaración'],
      ['Descripción de una intervención', 'TIDieR', '12',
       'En la publicación de la declaración; se usa junto con CONSORT o con SQUIRE'],
      ['Estudio Delphi', 'Criterios de reporte de consenso', 'Criterios metodológicos mínimos',
       'En la publicación de Diamond y colaboradores']
    ]},
    { t: 'box', k: 'concept', h: 'Cómo usar una guía de reporte de verdad', x:
      'Al <b>diseñar</b>: leer la lista completa y resolver por escrito cada punto antes de recolectar datos. Lo ' +
      'que no se puede responder es un hueco del diseño, no del reporte, y es el momento de arreglarlo.<br>' +
      'Al <b>escribir</b>: tener la lista al lado y verificar que cada punto esté en el texto, no solo en la ' +
      'intención.<br>' +
      'Al <b>enviar</b>: completar la lista con el número de página o de línea donde está cada ítem. La mayoría ' +
      'de las revistas la solicita, y completarla con páginas obliga a verificar que el contenido existe.' },

    { t: 'h2', x: 'Listas de verificación interactivas' },
    { t: 'read', x: [
      'Las listas siguientes reproducen los puntos esenciales de las guías principales, en una formulación ' +
      'operativa. Su avance se guarda en este navegador, de modo que puede volver a ellas. Para el envío debe ' +
      'usar además la lista oficial de la guía, que es la que la revista solicita.'
    ]},
    { t: 'h3', x: 'STROBE · estudios observacionales' },
    { t: 'chk', id: 'strobe', nota: 'Los 22 puntos en formulación operativa.', x: [
      'El título indica el diseño del estudio con su nombre técnico.',
      'El resumen es estructurado y reporta diseño, escenario, participantes, desenlace, medida de efecto con intervalo de confianza y número de participantes analizados.',
      'La introducción explica el fundamento científico y el vacío que el estudio llena.',
      'Los objetivos están declarados, con las hipótesis preespecificadas si las hay.',
      'Se presentan los elementos clave del diseño al inicio de Métodos.',
      'Se describen el escenario, las ubicaciones y las fechas relevantes: periodos de reclutamiento, exposición, seguimiento y recolección.',
      'Se dan los criterios de elegibilidad, las fuentes y los métodos de selección de participantes.',
      'En cohortes, se describen los métodos de seguimiento; en casos y controles, los criterios de pareamiento y el número de controles por caso.',
      'Se definen con claridad todos los desenlaces, exposiciones, predictores, confusores y modificadores de efecto.',
      'Para cada variable se dan las fuentes de datos y los métodos de medición, con la comparabilidad entre grupos.',
      'Se describen los esfuerzos para controlar las posibles fuentes de sesgo.',
      'Se explica cómo se determinó el tamaño de muestra.',
      'Se explica cómo se trataron las variables cuantitativas y, si se agruparon, por qué y con qué puntos de corte.',
      'Se describen todos los métodos estadísticos, incluidos los de control de confusión.',
      'Se describen los métodos para examinar subgrupos e interacciones, declarando si estaban preespecificados.',
      'Se explica cómo se trataron los datos faltantes, con el supuesto asumido.',
      'Se describen los análisis de sensibilidad realizados.',
      'Se reporta el número de participantes en cada etapa: elegibles, incluidos, seguidos y analizados, con las razones de no participación.',
      'Se presenta un diagrama de flujo de participantes.',
      'Se dan las características de los participantes y el número con datos faltantes en cada variable.',
      'Se reportan las medidas de efecto no ajustadas y las ajustadas con sus intervalos de confianza, especificando qué confusores se ajustaron y por qué se eligieron.',
      'Se reportan los límites del estudio, la dirección y la magnitud de los sesgos potenciales, y la fuente de financiamiento.'
    ]},
    { t: 'h3', x: 'CONSORT · ensayos aleatorizados' },
    { t: 'chk', id: 'consort', nota: 'Puntos esenciales de la lista principal.', x: [
      'El título identifica el estudio como ensayo aleatorizado.',
      'El resumen estructurado incluye diseño, participantes, intervenciones, desenlace principal, aleatorización, números analizados, resultado con intervalo de confianza y registro.',
      'Se declaran los antecedentes, el fundamento y los objetivos específicos o las hipótesis.',
      'Se describe el diseño del ensayo, incluida la razón de asignación, y cualquier cambio después del inicio con su razón.',
      'Se describen el escenario, las ubicaciones y los criterios de elegibilidad de los participantes.',
      'Las intervenciones de cada grupo se describen con detalle suficiente para permitir la replicación, incluidos cómo y cuándo se administraron.',
      'Los desenlaces principal y secundarios están completamente definidos, con cómo y cuándo se midieron, y se declara cualquier cambio después del inicio.',
      'Se explica cómo se determinó el tamaño de muestra y, si corresponde, las reglas de detención por análisis interino.',
      'Se describe el método de generación de la secuencia de asignación aleatoria y el tipo de aleatorización, con el detalle de las restricciones como el tamaño de los bloques.',
      'Se describe el mecanismo de ocultamiento de la asignación y los pasos tomados para ocultarla hasta el momento de asignar.',
      'Se declara quién estuvo enmascarado después de la asignación: participantes, prestadores, evaluadores del desenlace y analistas.',
      'Se describen los métodos estadísticos para comparar los grupos en los desenlaces principal y secundarios, y los métodos para análisis adicionales como subgrupos y ajustes.',
      'Se reporta el número de participantes aleatorizados, que recibieron el tratamiento previsto y que fueron analizados en el desenlace principal, con las pérdidas y exclusiones por grupo y sus razones.',
      'Se presenta el diagrama de flujo de participantes.',
      'Se dan las fechas de reclutamiento y de seguimiento, y la razón por la que el ensayo terminó o se detuvo.',
      'Se presenta una tabla con las características basales demográficas y clínicas de cada grupo, sin valores p de comparación basal.',
      'Para cada desenlace se reporta el resultado de cada grupo y el tamaño del efecto estimado con su precisión.',
      'Se reportan todos los desenlaces, incluidos los que no mostraron diferencias, y todos los daños o efectos no intencionados.',
      'Se declara el registro del ensayo con su número, y dónde puede accederse al protocolo completo.',
      'Se declaran las fuentes de financiamiento y el rol de los financiadores.'
    ]},
    { t: 'h3', x: 'COREQ y SRQR · investigación cualitativa' },
    { t: 'chk', id: 'coreq', nota: 'Puntos esenciales de las dos guías combinadas.', x: [
      'Se declara el paradigma u orientación teórica que sustenta el estudio.',
      'Se identifica la aproximación metodológica con su nombre y sus referentes.',
      'Se declaran las credenciales, la ocupación y la experiencia de quienes condujeron el estudio.',
      'Se declara la relación previa entre investigadores y participantes, si existía.',
      'Se declara la reflexividad: los supuestos y la posición de los investigadores respecto del fenómeno, y cómo se gestionaron.',
      'Se describe la estrategia de muestreo y sus criterios, con la justificación de su pertinencia.',
      'Se describe el método de aproximación a los participantes y el número de quienes declinaron, con sus razones si se conocen.',
      'Se declara el número de participantes y la justificación de su suficiencia, por poder informativo o por el criterio adoptado.',
      'Se describe el escenario de la recolección y la presencia de personas no participantes.',
      'Se dan las características de la muestra con el detalle que no comprometa la confidencialidad.',
      'Se declara si existió guía de entrevista, si fue piloteada y si se modificó durante el estudio.',
      'Se declara si se realizaron entrevistas o encuentros repetidos.',
      'Se declara si se grabó en audio o video y si se tomaron notas de campo.',
      'Se declara la duración de las entrevistas o grupos focales.',
      'Se declara si se alcanzó la suficiencia o la saturación, con el criterio operativo empleado.',
      'Se declara si las transcripciones fueron devueltas a los participantes para su revisión.',
      'Se declara el número de codificadores y el procedimiento de codificación.',
      'Se describe de dónde provino el árbol de códigos: de los datos, de la teoría previa o de ambos.',
      'Se declara el programa de análisis cualitativo usado, si se empleó alguno.',
      'Se declara si los participantes retroalimentaron los hallazgos.',
      'Se presentan citas textuales de los participantes, identificadas con un código que preserva el anonimato.',
      'Se declara la consistencia entre los datos presentados y los hallazgos reportados.',
      'Se presentan los temas principales con claridad y se declara la diversidad de casos, incluidos los divergentes.'
    ]},
    { t: 'h3', x: 'Lista de verificación previa al envío' },
    { t: 'chk', id: 'envio', nota: 'La revisión final, el día anterior al envío.', x: [
      'El título tiene variables, población y diseño, y su verbo corresponde a lo que el diseño permite afirmar.',
      'El resumen reporta el número de participantes analizados y la medida de efecto con su intervalo de confianza.',
      'Los objetivos específicos y los resultados se corresponden uno a uno.',
      'La guía de reporte está nombrada en Métodos y su lista completada se adjunta.',
      'El apartado de ética incluye nombre del comité, número de dictamen y fecha.',
      'El registro del estudio consta con su código y sus fechas, si corresponde.',
      'El cálculo del tamaño de muestra cita la fórmula o el procedimiento con su fuente.',
      'Las covariables de ajuste están justificadas por conocimiento previo o por grafo causal, no por significación.',
      'Se reportan estimados crudos y ajustados con sus intervalos de confianza.',
      'El manejo de los datos faltantes está declarado con su supuesto.',
      'Se reportan los análisis de sensibilidad y la verificación de supuestos.',
      'Las limitaciones nombran el sesgo, su dirección esperada y la medida de acotamiento.',
      'La conclusión no excede lo que el diseño y la muestra permiten afirmar.',
      'Todas las referencias fueron verificadas en su fuente y ninguna está retractada.',
      'Todos los autores cumplen los cuatro criterios y aprobaron la versión que se envía.',
      'Las contribuciones están declaradas con CRediT.',
      'Los conflictos de interés y el financiamiento están declarados.',
      'El uso de herramientas asistidas por inteligencia artificial está declarado, si hubo.',
      'El código del análisis y los datos preparados están incluidos como material suplementario o depositados con identificador persistente.',
      'Las tablas y figuras son autosuficientes, con nota al pie completa.',
      'No queda en el archivo texto oculto, comentarios sin resolver, control de cambios activo ni restos de versiones previas.',
      'El formato cumple las instrucciones para autores de la revista: extensión, estilo de referencias, número de tablas y figuras.'
    ]},
    { t: 'ref', ids: ['strobe', 'strobeExp', 'consort', 'spirit', 'prisma', 'stard', 'tripod', 'care', 'coreq', 'srqr', 'record', 'squire', 'tidier'] }
  ],

  docente: {
    resumen: 'Sesión de 60 minutos, idealmente la última del ciclo. Producto: la lista de la guía que corresponde al estudio de cada estudiante, completada con el número de página de cada ítem.',
    objetivos: [
      'Identificar la guía de reporte que corresponde al propio diseño.',
      'Usar la guía como lista de verificación de diseño y no solo de reporte.',
      'Completar la lista con la ubicación de cada ítem en el manuscrito.',
      'Reconocer los ítems que faltan como huecos del estudio y no del texto.'
    ],
    pizarra: [
      { t: '¿Cuál es la guía de reporte de su diseño y ya la leyó completa?', sm: 'Leerla al diseñar ahorra una ronda de revisión.' },
      { t: 'Marque los ítems de la lista que no puede completar. ¿Son huecos del texto o del estudio?', sm: 'La distinción decide si se arregla escribiendo o si hay que volver a los datos.' },
      { t: '¿Su manuscrito tiene control de cambios activo o comentarios sin resolver?', sm: 'Es una causa real de problemas con revistas y vale la pena verificarlo siempre.' }
    ],
    actividad: {
      titulo: 'Lista completada con números de página',
      minutos: 25,
      consigna: 'Cada estudiante completa la lista de la guía que corresponde a su diseño, anotando para cada ítem el número de página y de línea donde está en su manuscrito. Los ítems sin ubicación se marcan en rojo. Luego clasifica cada ítem rojo en dos categorías: los que se resuelven escribiendo y los que requieren volver a los datos o al diseño. La segunda lista es el plan de trabajo que se lleva.'
    },
    rubrica: [
      ['La guía elegida corresponde al diseño', 4],
      ['La lista está completa con la ubicación de cada ítem', 4],
      ['Los ítems faltantes están clasificados por tipo de solución', 4],
      ['La lista previa al envío está verificada punto por punto', 4]
    ]
  }
});

M({
  id: 'biblioteca', k: 'M18', grupo: 'Verificación',
  navTitulo: 'Biblioteca del acervo',
  titulo: 'Biblioteca: el acervo que sostiene esta herramienta',
  lede: 'Las lecturas de los módulos son texto original escrito para el curso. Estas son las obras sobre las que ' +
        'se apoyan, con la ubicación concreta que conviene consultar en cada una.',
  pills: [['Por campo', 'g'], ['Con ubicación de consulta', 't']],
  bloques: [
    { t: 'read', x: [
      'Esta biblioteca no es una lista de referencias de cortesía. La columna de uso indica qué capítulo o ' +
      'sección conviene consultar y para qué, de modo que el estudiante acuda al original cuando necesite el ' +
      'desarrollo completo de un punto. Un curso de metodología no reemplaza la lectura de estas obras: la ' +
      'organiza.'
    ]},
    { t: 'tool', id: 'biblio' }
  ]
});

/* ---------- herramienta: biblioteca filtrable ---------- */
window.TOOLS['biblio'] = function (node) {
  var GRUPOS = [
    ['Epidemiología y diseño', ['rothman', 'rothman3', 'szklo', 'gordis', 'fletcher', 'hulley', 'argimon',
      'woodward', 'koepsell', 'bhopal', 'parfrey', 'aschengrau']],
    ['Causalidad e inferencia', ['hernan', 'greenlandDag', 'textorDagitty', 'vanderweele', 'hernanSelection',
      'mansournia', 'pearce', 'hill']],
    ['Tamaño de muestra', ['lwanga', 'fleiss', 'schlesselman', 'buderer', 'hanley', 'obuchowski', 'schoenfeld',
      'freedman', 'donnerKlar', 'hemming', 'donnerEliasziw', 'shoukri', 'bonett', 'fleissCuzick', 'connor',
      'dupont', 'peduzzi', 'vittinghoff', 'riley', 'rileyRoutine', 'green', 'cochranSamp', 'julious', 'chow',
      'machin', 'kelley', 'bland']],
    ['Estadística y análisis', ['altman', 'harrell', 'hosmer', 'jewell', 'newman', 'wassertheil', 'twisk',
      'rubin', 'sterneMissing', 'wassersteinP', 'greenlandP', 'mukaka', 'cohen', 'koo', 'landis', 'hayes',
      'raudenbush', 'kline', 'hairPls']],
    ['Medición e instrumentos', ['streiner', 'mokkink', 'prinsen', 'boateng', 'comrey', 'beaton', 'kroenke',
      'spitzer', 'bammann']],
    ['Guías de reporte y evaluación', ['strobe', 'strobeExp', 'consort', 'spirit', 'prisma', 'stard', 'tripod',
      'care', 'coreq', 'srqr', 'record', 'squire', 'tidier', 'sager', 'robins', 'quadas', 'newcastle',
      'icmje', 'credit', 'helsinki']],
    ['Redacción científica', ['thomas', 'alley', 'mishra', 'rogers', 'joubert', 'kalpana', 'hanChatgpt']],
    ['Enfermería: obras de referencia', ['alligood', 'mcewen', 'smithLiehr', 'fawcett', 'polit', 'grove',
      'melnyk', 'meleisTrans', 'imSituation', 'walkerAvant', 'donabedian', 'doran', 'aiken']],
    ['Enfermería: fuentes primarias', ['nightingale', 'peplau', 'henderson', 'orem', 'roy', 'king', 'neuman',
      'watson', 'leininger', 'rogersUnitary', 'parse', 'newmanConsciousness', 'levine', 'johnsonBeh', 'pender',
      'mishel', 'lenz', 'kolcaba', 'swanson', 'meleisTransition', 'benner', 'riegel', 'dodd', 'ruland', 'eakes',
      'mercer', 'beckPpd', 'reedSelfT', 'barkerTidal', 'ericksonMrm', 'roper', 'cox', 'curley', 'mitchellQhom']],
    ['Implementación y práctica basada en evidencia', ['iowa', 'jhebp', 'iparihs', 'kta', 'reaim', 'cfir', 'mrc']],
    ['Educación y ciencias sociales: metodología', ['creswell', 'creswellMixed', 'shadish', 'campbellStanley',
      'cohenManion', 'hernandezSampieri', 'yin', 'stake', 'charmaz', 'straussCorbin', 'glaser', 'vanManen',
      'giorgi', 'colaizzi', 'spradley', 'braunClarke', 'braunClarke2021', 'krippendorff', 'fairclough',
      'linconGuba', 'malterud', 'guest', 'hennink', 'patton', 'kirkpatrick', 'stufflebeam', 'dbr', 'mckenney',
      'hsu', 'jandhyala', 'donthu', 'aria', 'hedges']],
    ['Educación y ciencias sociales: teorías', ['vygotsky', 'piaget', 'ausubel', 'bandura', 'decRyan', 'ajzen',
      'davisTam', 'venkatesh', 'mishraKoehler', 'sweller', 'zimmerman', 'garrison', 'knowles', 'mezirow',
      'kolb', 'freire', 'bourdieu', 'bronfenbrenner', 'engestrom', 'moscovici', 'giddens', 'putnam', 'sen',
      'rogersDiff', 'csdh']]
  ];
  var total = 0;
  GRUPOS.forEach(function (g) { total += g[1].length; });

  var h = '<div class="card"><div class="fld"><input type="search" id="bibQ" ' +
    'placeholder="Filtrar por autor, obra o tema… (' + total + ' entradas)"></div>' +
    '<p class="tiny">La columna de uso indica qué parte de la obra consultar. Pase el cursor por una entrada ' +
    'para ver la cita completa.</p></div>';

  GRUPOS.forEach(function (g) {
    h += '<h3 class="sub" data-bibgrp>' + T.esc(g[0]) + ' <span class="tiny">(' + g[1].length + ')</span></h3>';
    h += '<div class="tw" data-bibtab><table><tbody>';
    g[1].forEach(function (k) {
      var r = window.REFS[k];
      if (!r) return;
      h += '<tr data-bib="' + T.esc((r.cita + ' ' + (r.usos || '')).toLowerCase()) + '">' +
        '<td style="width:52%"><b>' + T.esc(r.cita) + '</b></td>' +
        '<td class="small">' + T.esc(r.usos || '') + '</td></tr>';
    });
    h += '</tbody></table></div>';
  });
  node.innerHTML = h;

  T.el('#bibQ', node).addEventListener('input', function () {
    var q = this.value.toLowerCase().trim();
    T.els('[data-bib]', node).forEach(function (tr) {
      tr.style.display = (!q || tr.getAttribute('data-bib').indexOf(q) >= 0) ? '' : 'none';
    });
    T.els('[data-bibtab]', node).forEach(function (tb, i) {
      var vis = T.els('[data-bib]', tb).filter(function (tr) { return tr.style.display !== 'none'; }).length;
      tb.style.display = vis ? '' : 'none';
      var hdr = T.els('[data-bibgrp]', node)[i];
      if (hdr) hdr.style.display = vis ? '' : 'none';
    });
  });
};
