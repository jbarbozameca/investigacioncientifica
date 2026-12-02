/* ============================================================
   M00 · INICIO Y ARQUITECTURA DEL MANUSCRITO
   ============================================================ */
M({
  id: 'inicio', k: 'M00', grupo: 'Punto de partida',
  navTitulo: 'Cómo usar esta herramienta',
  titulo: 'Metodología de investigación clínica y redacción científica',
  lede: 'Un marco de referencia para construir un estudio y escribirlo. Cada módulo entrega el concepto, ' +
        'la forma concreta de redactarlo, el significado de lo que se escribió, un caso real publicado, y ' +
        'un generador que convierte sus respuestas en el texto que puede pegar en su trabajo.',
  pills: [['19 módulos', 'g'], ['Calculadoras con fórmula y cita exacta', 't'], ['Editor de DAG', 't'],
          ['Enfermería, educación y ciencias sociales', 't'], ['Herramientas para el aula', 'v']],
  bloques: [

    { t: 'h2', x: 'Qué resuelve esta herramienta' },
    { t: 'read', x: [
      'El problema de quien empieza a investigar no es la falta de información. Hay manuales excelentes sobre ' +
      'cada pieza del oficio. El problema es el tránsito: saber qué decisión toca ahora, con qué criterio se toma, ' +
      'cómo se escribe esa decisión en el manuscrito y cómo se defiende ante un revisor.',
      'Esta herramienta ordena ese tránsito. Está organizada en el orden en que se toman las decisiones reales, ' +
      'no en el orden en que aparecen las secciones del artículo. Primero la pregunta y el marco teórico; después ' +
      'el diseño que esa pregunta exige; después las variables, la población, la muestra, los instrumentos, el ' +
      'control de sesgos y el plan de análisis; y solo al final la redacción de cada sección.'
    ]},

    { t: 'grid', cols: 'g2', x: [
      [{ t: 'h4', x: 'Para el estudiante' },
       { t: 'ul', x: [
        'Cada paso trae <b>preguntas orientadoras</b>. No se responde «qué diseño usar» eligiendo de una lista: se responde contestando qué se observa, quién asigna la exposición y cuándo se mide el desenlace.',
        'Cada paso trae una <b>plantilla de redacción</b> con los huecos marcados, y debajo un <b>generador</b>: usted escribe sus datos y sale el párrafo listo.',
        'Las fórmulas de tamaño de muestra vienen con su <b>fuente exacta</b>, para que pueda citarla y para que el revisor la verifique.',
        'Todo lo que escriba se acumula en <b>«Mi manuscrito»</b>, de donde puede copiar el borrador completo.'
       ]}],
      [{ t: 'h4', x: 'Para el docente' },
       { t: 'ul', x: [
        'El botón <b>Modo docente</b> abre, en cada módulo, el material de la sesión: objetivos, preguntas de pizarra, caso en vivo, ejercicio y rúbrica.',
        '<b>Modo proyección</b> muestra las preguntas una por una en pantalla grande, sin salir de la herramienta.',
        'Hay <b>temporizador</b> de actividad, <b>votación rápida</b> con barras, <b>generador de grupos</b> y <b>sorteo</b> de participantes.',
        'Cada módulo incluye un bloque de <b>errores plantados</b>: un texto con fallas metodológicas deliberadas para que la clase las encuentre.'
       ]}]
    ]},

    { t: 'h2', x: 'La arquitectura del artículo y la del estudio no son la misma' },
    { t: 'read', x: [
      'El artículo científico se lee en un orden y se construye en otro. El lector recorre introducción, métodos, ' +
      'resultados y discusión. El investigador recorre pregunta, diseño, medición, análisis y solo entonces escribe. ' +
      'Confundir los dos órdenes produce el error más frecuente en los trabajos de iniciación: escribir primero ' +
      'la introducción, enamorarse de un marco teórico, y luego forzar un diseño que no responde la pregunta que ' +
      'se planteó.'
    ]},
    { t: 'tabla', head: ['Orden de lectura (el artículo)', 'Orden de construcción (el estudio)', 'Módulo'], rows: [
      ['Título y resumen', 'Se escriben al final, cuando ya se sabe qué se encontró', 'M12'],
      ['Introducción', 'Se escribe tercero: después de tener pregunta y diseño', 'M13'],
      ['Métodos', 'Se decide primero y se escribe primero', 'M04 a M11'],
      ['Resultados', 'Se escribe segundo, pegado a las tablas', 'M14'],
      ['Discusión', 'Se escribe cuarto, contra la literatura que ya se leyó', 'M15'],
      ['Limitaciones y conclusiones', 'Se escriben quinto, nombrando los sesgos que ya se identificaron', 'M15'],
      ['Referencias, autoría, ética', 'Se gestionan en paralelo desde el inicio', 'M11 y M16']
    ]},
    { t: 'box', k: 'concept', h: 'La regla operativa', x:
      'Si usted no puede escribir la sección de Métodos completa <b>antes</b> de recolectar un solo dato, todavía no ' +
      'tiene un estudio: tiene una intención. El protocolo es exactamente eso, la sección de Métodos escrita en ' +
      'futuro, y es lo que el comité de ética y el registro público evalúan.' },
    { t: 'ref', ids: ['hulley', 'thomas'], nota: 'Hulley, capítulo 1, trata esta distinción como «anatomía y fisiología» del estudio.' },

    { t: 'h2', x: 'Las ocho decisiones que definen un estudio' },
    { t: 'read', x: [
      'Todo estudio empírico, en medicina, enfermería, educación o ciencias sociales, se define por ocho ' +
      'decisiones. Si usted puede responderlas en una frase cada una, ya tiene la sección de Métodos. Si alguna ' +
      'queda sin respuesta, allí está el hueco por el que el revisor va a entrar.'
    ]},
    { t: 'pasos', x: [
      { n: 1, titulo: 'Qué se pregunta', x: [
        { t: 'p', x: 'La pregunta define todo lo demás. Una pregunta de frecuencia no admite grupo de comparación; una pregunta de efecto lo exige; una pregunta de exactitud diagnóstica exige una referencia independiente; una pregunta de significado exige un diseño cualitativo.' },
        { t: 'box', k: 'mean', h: 'Qué significa', x: 'La pregunta no es el título ni el tema. Es una oración interrogativa que nombra población, factor, comparación y desenlace, con su marco temporal. Si no cabe en una oración, son varias preguntas y hay que jerarquizarlas en una principal y las demás secundarias.' }
      ]},
      { n: 2, titulo: 'Sobre quién', x: [
        { t: 'p', x: 'Población diana, población accesible, criterios de elegibilidad y la muestra que efectivamente se obtuvo. Cada escalón pierde representatividad y cada pérdida debe quedar escrita.' }
      ]},
      { n: 3, titulo: 'Quién decide la exposición', x: [
        { t: 'p', x: 'Si la asigna el investigador, el estudio es de intervención. Si ya estaba asignada por la vida del participante, es observacional. Esta sola pregunta separa los dos grandes bloques de diseños y determina qué tan cerca puede llegar usted de una afirmación causal.' }
      ]},
      { n: 4, titulo: 'En qué dirección corre el tiempo', x: [
        { t: 'p', x: 'De la exposición al desenlace (cohortes), del desenlace a la exposición (casos y controles), o ambos medidos a la vez (transversal). La dirección temporal no la decide el momento en que usted recoge los datos, sino el orden lógico entre exposición y desenlace.' }
      ]},
      { n: 5, titulo: 'Cómo se mide cada variable', x: [
        { t: 'p', x: 'Definición conceptual, definición operacional, instrumento, unidad, rango posible y quién lo mide. Sin esto no hay tabla de operacionalización y no hay reproducibilidad.' }
      ]},
      { n: 6, titulo: 'Cuántos se necesitan', x: [
        { t: 'p', x: 'El tamaño de muestra se calcula a partir de la hipótesis principal, con una fórmula identificable y parámetros justificados con literatura. Un número sin fórmula y sin fuente es un número inventado.' }
      ]},
      { n: 7, titulo: 'Qué puede hacer que el resultado sea falso', x: [
        { t: 'p', x: 'Selección, información y confusión. Para cada uno: qué se hizo en el diseño para evitarlo y qué se hará en el análisis para controlarlo. Lo que no se pudo controlar va a limitaciones, con la dirección esperada del sesgo.' }
      ]},
      { n: 8, titulo: 'Cómo se van a analizar los datos', x: [
        { t: 'p', x: 'Descriptivo, bivariado y multivariado, con la medida de efecto que corresponde al diseño, el manejo de datos faltantes y el software con su versión. Escrito antes de ver los datos.' }
      ]}
    ]},

    { t: 'h2', x: 'Generador: párrafo de encuadre del estudio' },
    { t: 'read', x: [
      'Antes de entrar a los módulos, pruebe el mecanismo. Responda las ocho decisiones en forma breve y ' +
      'obtenga el párrafo de encuadre que abre la sección de Métodos de cualquier trabajo. Los generadores de ' +
      'los módulos siguientes funcionan igual, pero con mucho más detalle.'
    ]},
    { t: 'gen', gen: {
      id: 'encuadre',
      titulo: 'Encuadre general del estudio',
      nota: 'Este párrafo abre Métodos y orienta al lector antes de los detalles. Se escribe en pasado y en tercera persona.',
      campos: [
        { id: 'enfoque', lb: 'Enfoque', t: 'select', ops: ['cuantitativo', 'cualitativo', 'mixto'] },
        { id: 'intervencion', lb: '¿El investigador asignó la exposición o intervención?', t: 'select',
          ops: [['observacional', 'No la asignó: observacional'], ['de intervención', 'Sí la asignó: de intervención']] },
        { id: 'alcance', lb: 'Alcance', t: 'select', ops: ['descriptivo', 'analítico', 'explicativo', 'exploratorio'] },
        { id: 'diseno', lb: 'Diseño', ph: 'cohortes retrospectiva', hint: 'nombre técnico' },
        { id: 'poblacion', lb: 'Población', ph: 'adultos de 18 a 65 años con diabetes mellitus tipo 2', ancho: 2 },
        { id: 'escenario', lb: 'Escenario', ph: 'el servicio de medicina interna del Hospital Regional de Lambayeque', ancho: 2 },
        { id: 'periodo', lb: 'Periodo', ph: 'enero de 2024 a diciembre de 2025' },
        { id: 'exposicion', lb: 'Exposición o variable independiente', ph: 'uso de inhibidores de SGLT2' },
        { id: 'desenlace', lb: 'Desenlace principal', ph: 'hospitalización por insuficiencia cardíaca a 12 meses', ancho: 2 },
        { id: 'guia', lb: 'Guía de reporte seguida', t: 'select',
          ops: ['STROBE', 'CONSORT 2025', 'STARD 2015', 'TRIPOD+AI', 'SQUIRE 2.0', 'COREQ', 'SRQR', 'CARE', 'PRISMA 2020'] }
      ],
      salida: [
        'Se realizó un estudio {{enfoque}}, {{intervencion}}, {{alcance}}, de {{diseno}}, en {{poblacion}} atendidos en {{escenario}} durante el periodo de {{periodo}}.',
        'La variable de exposición fue {{exposicion}} y el desenlace principal fue {{desenlace}}.',
        'El reporte del estudio sigue las recomendaciones de la declaración {{guia}}.'
      ]
    }},

    { t: 'h2', x: 'Cómo está organizada' },
    { t: 'tabla', head: ['Bloque', 'Módulos', 'Qué se resuelve allí'], rows: [
      ['Pregunta', 'M01', 'De la idea vaga a una pregunta contestable, con hipótesis y objetivos coherentes'],
      ['Marcos disciplinares', 'M02 y M03', 'Teorías de enfermería; paradigmas y diseños de educación y ciencias sociales'],
      ['Métodos', 'M04 a M11', 'Diseño, variables, grafo causal, operacionalización, población, muestra, instrumentos, sesgos, análisis, ética y registro'],
      ['Redacción', 'M12 a M16', 'Título, resumen, introducción, resultados, discusión, referencias y autoría'],
      ['Verificación y acervo', 'M17 y M18', 'Listas de verificación de las guías de reporte y la biblioteca de fuentes']
    ]},
    { t: 'box', k: 'note', h: 'Sobre las fuentes', x:
      'Las lecturas de esta herramienta son texto original escrito para el curso. Las fuentes del acervo se citan ' +
      'con su ubicación precisa para que el estudiante acuda al original, que es donde está el desarrollo completo. ' +
      'Los instrumentos de medición se describen con su constructo, sus propiedades psicométricas y su condición ' +
      'de licencia, y se indica la vía legítima para obtener la versión completa.' },

    { t: 'h2', x: 'Cómo se cita en esta herramienta' },
    { t: 'p', x:
      'Toda la herramienta está citada en estilo AMA, el mismo que exigen <i>JAMA</i>, <i>Archives</i> y buena parte ' +
      'de las revistas biomédicas, y el que el estudiante va a tener que usar en su propio manuscrito. Conviene ' +
      'leer cómo funciona aquí antes de escribir la primera referencia del trabajo propio.' },
    { t: 'tabla', head: ['Elemento', 'Regla AMA', 'Cómo se ve en esta herramienta'], rows: [
      ['Cita en el texto', 'Volado numérico, sin paréntesis, después del signo de puntuación',
       'El número pequeño al final de cada lectura; al pulsarlo salta a la entrada completa'],
      ['Numeración', 'Por orden de primera aparición en el documento, no alfabético',
       'La numeración se reinicia en cada módulo, porque cada módulo es una unidad de lectura'],
      ['Citas repetidas', 'Conservan el número que recibieron la primera vez',
       'Una obra citada en tres lecturas del módulo lleva el mismo número en las tres'],
      ['Autores', 'Hasta seis autores completos; a partir del séptimo, los tres primeros y «et al»',
       'Así aparecen las entradas de la lista de Referencias'],
      ['Nombres', 'Apellido seguido de iniciales sin puntos ni comas: Rothman KJ',
       'Sin «y» ni «&» entre autores: solo comas'],
      ['Revistas', 'Título abreviado según el Index Medicus, en cursiva y sin puntos',
       '<span class="mono">Stat Med. 2002;21(9):1331-1335</span>'],
      ['Libros', 'Título completo, edición, ciudad: editorial; año',
       '<span class="mono">4.ª ed. Filadelfia: Wolters Kluwer; 2021</span>'],
      ['Lista final', 'Numerada, en el orden de aparición, al cierre del documento',
       'La sección «Referencias» que cierra cada uno de los 19 módulos']
    ]},
    { t: 'box', k: 'write', h: 'Lo que esto significa para su manuscrito', x:
      'Si su revista pide AMA, puede tomar cualquier entrada de la lista de Referencias de un módulo y pegarla ' +
      'tal cual: ya está en el formato final. Si su revista pide Vancouver, la diferencia es mínima y casi siempre ' +
      'se reduce a la puntuación entre el año y el volumen. Si pide APA, no reutilice el formato: cambia el orden ' +
      'del año y la capitalización del título. La regla práctica es decidir el estilo antes de escribir la primera ' +
      'frase y no después, porque rehacer cien referencias a mano es la forma más cara de perder una tarde.' },
    { t: 'ref', ids: ['amastyle', 'icmje'],
      nota: 'El estilo de citación no es un capricho editorial: fija qué cuenta como fuente verificable y permite al revisor comprobar cada afirmación.' },
    { t: 'ref', ids: ['hulley', 'argimon', 'polit', 'creswell', 'thomas'],
      nota: 'El módulo M18 contiene el acervo completo con la ubicación de consulta de cada obra.' }
  ],

  docente: {
    resumen: 'Sesión de apertura: 60 minutos. Instala la distinción entre el orden de lectura y el orden de construcción, y deja a cada estudiante con su pregunta escrita en una oración.',
    objetivos: [
      'Distinguir el orden de lectura del artículo del orden de construcción del estudio.',
      'Enunciar las ocho decisiones que definen cualquier estudio empírico.',
      'Redactar el párrafo de encuadre de su propio trabajo.'
    ],
    pizarra: [
      { t: '¿Por qué un artículo se lee en un orden y se escribe en otro?', sm: 'Deje que respondan antes de dar la respuesta. Busque que lleguen a que Métodos se decide primero.' },
      { t: 'Si Métodos se escribe primero, ¿qué es el protocolo?', sm: 'Respuesta esperada: la sección de Métodos en futuro.' },
      { t: '¿Quién asignó la exposición en su estudio: usted o la vida del participante?', sm: 'Esta pregunta sola separa observacional de intervención. Pida que lo digan en voz alta uno por uno.' },
      { t: '¿Su pregunta cabe en una sola oración interrogativa?', sm: 'Si no cabe, son varias preguntas. Hay que jerarquizar.' }
    ],
    actividad: {
      titulo: 'Las ocho decisiones en una hoja',
      minutos: 20,
      consigna: 'Cada estudiante escribe las ocho respuestas de su propio estudio, una línea por decisión. Luego intercambia la hoja con un compañero, que debe adivinar el diseño únicamente leyendo las respuestas 3 y 4. Si no puede, la redacción es ambigua y hay que corregirla.'
    },
    errores: {
      titulo: 'Encuentre las fallas en este encuadre',
      texto: 'Se realizó un estudio cuantitativo, descriptivo correlacional de corte transversal, con el objetivo de determinar el efecto del consumo de tabaco sobre el riesgo de cáncer pulmonar en pacientes del hospital durante 2025, con una muestra no probabilística por conveniencia de 50 pacientes que fue calculada con la fórmula de poblaciones finitas.',
      fallas: [
        'Un diseño transversal mide exposición y desenlace al mismo tiempo: no puede estimar «efecto» ni «riesgo» de incidencia.',
        '«Descriptivo correlacional» y «determinar el efecto» son objetivos incompatibles: el primero describe, el segundo afirma causalidad.',
        'Una muestra por conveniencia no se calcula con fórmula de población finita: si se eligió por conveniencia, no hubo muestreo probabilístico y el cálculo pierde sentido.',
        'Cáncer pulmonar en 50 pacientes de un año en un solo hospital: el número de eventos esperados es incompatible con cualquier estimación de asociación.',
        'No se nombra la fuente de datos ni el instrumento con que se midió el consumo de tabaco.',
        'No se declara la guía de reporte ni la aprobación del comité de ética.'
      ]
    },
    rubrica: [
      ['Pregunta en una oración con población, factor y desenlace', 4],
      ['Coherencia entre alcance declarado y diseño elegido', 4],
      ['Dirección temporal explícita y correcta', 4],
      ['Encuadre redactado en pasado, tercera persona, sin juicio de valor', 4],
      ['Guía de reporte nombrada y pertinente al diseño', 4]
    ]
  }
});
