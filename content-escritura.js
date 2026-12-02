/* ============================================================
   M11 · ÉTICA, REGISTRO Y REPRODUCIBILIDAD
   M12 · TÍTULO Y RESUMEN
   M13 · INTRODUCCIÓN
   ============================================================ */

M({
  id: 'etica', k: 'M11', grupo: 'Métodos',
  navTitulo: 'Ética, registro y reproducibilidad',
  titulo: 'Ética, registro del estudio y reproducibilidad del análisis',
  lede: 'Tres apartados que se escriben rápido y se revisan con lupa. Un manuscrito puede ser rechazado por la ' +
        'redacción de estos párrafos aunque el estudio sea impecable.',
  pills: [['Declaración ética', 'g'], ['Registro previo', 'g'], ['Código y datos', 't'],
          ['Uso de inteligencia artificial', 't']],
  bloques: [

    { t: 'h2', x: 'Qué debe contener la declaración ética' },
    { t: 'read', x: [
      'La declaración ética no es una frase de cortesía. Las revistas la verifican y, en muchas, un apartado ' +
      'incompleto detiene el manuscrito antes de la revisión por pares. Hay seis elementos que deben aparecer, y ' +
      'el que más se omite es el número del dictamen.'
    ]},
    { t: 'tabla', head: ['Elemento', 'Qué escribir', 'Cuándo se omite indebidamente'], rows: [
      ['Comité que aprobó', 'Nombre completo e institución del comité de ética en investigación',
       'Cuando se escribe solo «se contó con aprobación del comité», sin nombrarlo'],
      ['Número y fecha del dictamen', 'Código del acta o resolución y su fecha',
       'Es el dato que más se omite y el que las revistas solicitan con más frecuencia'],
      ['Consentimiento informado', 'Si fue escrito u oral, quién lo obtuvo, y en qué idioma si corresponde',
       'Cuando el estudio es con menores y no se menciona el asentimiento además del consentimiento de los padres'],
      ['Dispensa de consentimiento', 'Si el estudio usó datos existentes anonimizados y el comité dispensó el consentimiento, debe decirse con esas palabras',
       'Cuando se omite y el lector no entiende cómo se obtuvo consentimiento de 4 000 historias clínicas'],
      ['Protección de datos', 'Cómo se anonimizó, dónde se guardó la base, quién tuvo acceso y por cuánto tiempo se conservará',
       'Casi siempre'],
      ['Referencia normativa', 'Declaración de Helsinki en su revisión vigente, y la norma nacional aplicable',
       'Cuando se cita Helsinki sin indicar la revisión']
    ]},
    { t: 'box', k: 'warn', h: 'Situaciones que requieren un párrafo adicional', x:
      '<b>Menores de edad:</b> consentimiento del padre, madre o tutor <b>y</b> asentimiento del menor, con el ' +
      'procedimiento y el rango de edad en que se obtuvo.<br>' +
      '<b>Poblaciones con capacidad disminuida:</b> procedimiento de consentimiento por representante legal.<br>' +
      '<b>Pueblos indígenas y comunidades:</b> además del consentimiento individual, la autorización comunitaria ' +
      'por la autoridad correspondiente.<br>' +
      '<b>Instrumentos que detectan riesgo:</b> protocolo escrito de derivación ante respuestas que indiquen ' +
      'ideación autolesiva, violencia o riesgo inmediato, aprobado por el comité.<br>' +
      '<b>Personal de la propia institución:</b> cómo se evitó que la relación jerárquica condicionara la ' +
      'participación.<br>' +
      '<b>Datos de registros:</b> autorización institucional de acceso, además de la dispensa de consentimiento.' },
    { t: 'ref', ids: ['helsinki', 'icmje'] },

    { t: 'h2', x: 'Registro del estudio' },
    { t: 'read', x: [
      'El registro previo en un repositorio público es obligatorio para los ensayos clínicos: las revistas que ' +
      'siguen las recomendaciones del Comité Internacional de Editores de Revistas Médicas no publican un ensayo ' +
      'que no se haya registrado antes de reclutar al primer participante. Registrar después no subsana la ' +
      'omisión y muchas revistas lo rechazan.',
      'Para estudios observacionales el registro no es obligatorio pero es cada vez más valorado, y para ' +
      'revisiones sistemáticas se ha vuelto el estándar de hecho. Su función es la misma en todos los casos: ' +
      'dejar constancia pública del desenlace principal y del plan de análisis antes de ver los resultados, lo ' +
      'que es la defensa más eficaz contra el reporte selectivo.'
    ]},
    { t: 'tabla', head: ['Tipo de estudio', 'Dónde se registra', 'Momento', 'Qué se declara'], rows: [
      ['Ensayo clínico', 'Un registro público reconocido por la Organización Mundial de la Salud o ClinicalTrials.gov; en el Perú, además, el registro nacional que corresponda',
       'Antes de reclutar al primer participante',
       'Desenlace principal y secundarios, tamaño de muestra, plan de análisis, criterios de elegibilidad'],
      ['Estudio observacional', 'ClinicalTrials.gov, el Registro de Estudios de la Unión Europea o un repositorio abierto como OSF',
       'Antes de iniciar la recolección o el acceso a los datos',
       'Pregunta, exposición, desenlace, confusores previstos y plan de análisis'],
      ['Revisión sistemática', 'PROSPERO, o OSF cuando PROSPERO no admite el tipo de revisión',
       'Antes de iniciar el cribado de títulos y resúmenes',
       'Pregunta, criterios de elegibilidad, estrategia de búsqueda, método de síntesis'],
      ['Protocolo publicable', 'Una revista de protocolos, además del registro',
       'Antes de la recolección',
       'El protocolo completo conforme a SPIRIT para ensayos']
    ]},
    { t: 'box', k: 'mean', h: 'Qué hacer si el registro no se hizo a tiempo', x:
      'La única salida honesta es declararlo con esas palabras: indicar la fecha de registro, la fecha de inicio ' +
      'del reclutamiento y señalar explícitamente que el registro fue posterior. Omitir las fechas o presentar un ' +
      'registro retrospectivo como si fuera prospectivo es una falta de integridad que las revistas detectan ' +
      'comparando las fechas del repositorio.' },

    { t: 'h2', x: 'Reproducibilidad: código, datos y material suplementario' },
    { t: 'read', x: [
      'Un estudio es reproducible cuando otra persona, con los mismos datos, puede obtener los mismos ' +
      'resultados. Eso exige que el código del análisis exista, que esté guardado, y que se publique junto con ' +
      'el artículo. La frase «los datos están disponibles a solicitud del autor correspondiente» es cada vez ' +
      'menos aceptada, porque los estudios que la usan rara vez entregan los datos cuando se los pide.',
      'La exigencia es proporcional: no todo estudio puede publicar sus datos individuales, porque la ' +
      'confidencialidad lo impide en muchos casos. Pero el código del análisis casi siempre se puede publicar, y ' +
      'su ausencia es lo que impide verificar si el análisis declarado es el que se hizo.'
    ]},
    { t: 'tabla', head: ['Qué publicar', 'Cómo', 'Por qué importa'], rows: [
      ['Código del análisis', 'Archivo de sintaxis con comentarios, en el material suplementario o en un repositorio con identificador persistente',
       'Permite verificar que el modelo descrito es el ejecutado; detecta errores de especificación que el texto no revela'],
      ['Datos preparados para el análisis', 'Base anonimizada en formato abierto, con diccionario de variables, cuando la confidencialidad lo permita',
       'Permite la reproducción exacta y el reanálisis'],
      ['Salida de consola', 'Registro completo de la ejecución, con la versión del software y de los paquetes',
       'Documenta qué versión produjo los resultados reportados, lo que importa porque los paquetes cambian'],
      ['Diccionario de variables', 'Nombre, etiqueta, tipo, rango, codificación de categorías y tratamiento de los faltantes',
       'Sin él, la base publicada no es utilizable'],
      ['Instrumentos', 'Los instrumentos usados, siempre que la licencia lo permita',
       'Permite replicar la medición; si el instrumento tiene derechos reservados, se cita y no se reproduce'],
      ['Desviaciones del protocolo', 'Lista de cambios respecto del registro, con fecha y razón',
       'Es lo que convierte una desviación en una decisión documentada y no en un reporte selectivo']
    ]},

    { t: 'h2', x: 'Declaración del uso de inteligencia artificial' },
    { t: 'read', x: [
      'Las revistas han establecido reglas sobre esto y conviene conocerlas antes de enviar. Hay tres puntos con ' +
      'consenso amplio. Un sistema de inteligencia artificial no puede figurar como autor, porque no puede ' +
      'asumir responsabilidad por el contenido ni aprobar la versión final, que son dos de los cuatro criterios ' +
      'de autoría. El uso de estas herramientas en la escritura o en el análisis debe declararse, con el nombre ' +
      'y la versión de la herramienta y la tarea en que se usó. Y la responsabilidad por la exactitud de todo lo ' +
      'escrito, incluidas las referencias, recae íntegramente en los autores humanos.',
      'Conviene tener presente la consecuencia práctica: las referencias generadas por un sistema de lenguaje ' +
      'pueden no existir. Verificar cada referencia en su fuente antes de enviar es una tarea de los autores, no ' +
      'delegable.'
    ]},
    { t: 'box', k: 'note', h: 'Modelo de declaración', x:
      'Durante la preparación de este manuscrito los autores emplearon [herramienta y versión] para [tarea ' +
      'concreta: revisión del estilo del idioma inglés, organización del material bibliográfico, asistencia en ' +
      'la redacción del código de análisis]. Los autores revisaron y editaron el contenido resultante y asumen ' +
      'la responsabilidad plena por el contenido de la publicación. No se empleó ninguna herramienta de este ' +
      'tipo para la generación de datos, para el análisis estadístico ni para la interpretación de los ' +
      'resultados.' },
    { t: 'ref', ids: ['icmje', 'hanChatgpt'] },

    { t: 'h2', x: 'Generador: apartado de ética, registro y disponibilidad' },
    { t: 'gen', gen: {
      id: 'genetica',
      titulo: 'Ética, registro, disponibilidad de datos y declaraciones finales',
      nota: 'Produce los apartados que las revistas revisan antes de enviar el manuscrito a revisión por pares.',
      campos: [
        { id: 'comite', lb: 'Nombre completo del comité y su institución', ancho: 2,
          ph: 'el Comité Institucional de Ética en Investigación de la Universidad Señor de Sipán' },
        { id: 'codigo', lb: 'Número de dictamen y fecha', ancho: 2, ph: 'acta 215-2026-CIEI-USS, del 14 de marzo de 2026' },
        { id: 'consent', lb: 'Tipo de consentimiento', t: 'select', ancho: 2, ops: [
          ['consentimiento informado escrito de todos los participantes', 'Consentimiento escrito',
           'Todos los participantes otorgaron consentimiento informado escrito antes de su inclusión, tras recibir información sobre los objetivos del estudio, los procedimientos, la voluntariedad de la participación y el derecho a retirarse en cualquier momento sin consecuencia alguna'],
          ['consentimiento informado oral registrado', 'Consentimiento oral registrado',
           'El consentimiento informado se obtuvo de forma oral y quedó registrado conforme al procedimiento aprobado por el comité, modalidad autorizada en razón de [justificación: características de la población, modalidad telefónica del estudio]'],
          ['consentimiento del representante legal y asentimiento del menor', 'Menores de edad',
           'Se obtuvo consentimiento informado escrito del padre, madre o tutor legal, así como el asentimiento del menor cuando su edad lo permitió, conforme al procedimiento aprobado por el comité'],
          ['dispensa de consentimiento informado otorgada por el comité', 'Dispensa por uso de datos existentes',
           'El comité dispensó el requisito de consentimiento informado individual, dado que el estudio se realizó exclusivamente con datos preexistentes recolectados con fines asistenciales, anonimizados antes del análisis y sin contacto con los participantes']
        ]},
        { id: 'datos', lb: 'Protección de datos', t: 'textarea', ancho: 2, rows: 2,
          ph: 'los registros se anonimizaron mediante un código numérico antes del análisis, la base se almacenó en un repositorio institucional con acceso restringido al equipo investigador y se conservará por cinco años' },
        { id: 'norma', lb: 'Normativa de referencia', ancho: 2,
          ph: 'la Declaración de Helsinki en su revisión de 2024 y la normativa nacional vigente en materia de investigación en salud' },
        { id: 'registro', lb: 'Registro del estudio', ancho: 2, ph: 'ClinicalTrials.gov con el código NCT00000000' },
        { id: 'fecharegistro', lb: 'Fecha de registro y de inicio del reclutamiento', ancho: 2,
          ph: 'registrado el 2 de enero de 2026, con inicio del reclutamiento el 1 de febrero de 2026' },
        { id: 'disponibilidad', lb: 'Disponibilidad de datos y código', t: 'select', ancho: 2, ops: [
          ['datos y código en material suplementario', 'Datos y código publicados',
           'La base de datos anonimizada preparada para el análisis, el código completo del análisis y la salida de consola se incluyen como material suplementario, junto con el diccionario de variables'],
          ['solo código en material suplementario', 'Solo código publicado',
           'El código completo del análisis y la salida de consola se incluyen como material suplementario. La base de datos individual no se publica porque [razón: contiene información que podría permitir la reidentificación de los participantes en una población reducida], y el acceso se encuentra sujeto a aprobación del comité de ética'],
          ['datos en repositorio público', 'Repositorio con identificador persistente',
           'La base de datos anonimizada, el código y el diccionario de variables están disponibles en [repositorio] con el identificador persistente [DOI]']
        ]},
        { id: 'software', lb: 'Software y versión', ph: 'R versión 4.4.1' },
        { id: 'conflicto', lb: 'Conflictos de interés', ancho: 2, ph: 'los autores declaran no tener conflictos de interés' },
        { id: 'financia', lb: 'Financiamiento', ancho: 2,
          ph: 'el estudio fue financiado por el Vicerrectorado de Investigación de la Universidad Señor de Sipán mediante la resolución [código]; la entidad financiadora no participó en el diseño, el análisis ni la decisión de publicar' },
        { id: 'ia', lb: 'Uso de herramientas de inteligencia artificial', ancho: 2,
          ph: 'se empleó [herramienta y versión] para la revisión del estilo del idioma inglés' }
      ],
      salida: [
        'Aspectos éticos. El estudio fue aprobado por {{comite}}, mediante {{codigo}}. {{consent__j}}. En cuanto a la protección de datos, {{datos}}. El estudio se condujo conforme a {{norma}}.',
        { si: { campo: 'registro', lleno: true },
          x: 'Registro del estudio. El estudio fue registrado en {{registro}}, {{fecharegistro}}.' },
        'Disponibilidad de datos y código. {{disponibilidad__j}}. Todos los análisis se realizaron en {{software}}.',
        'Conflictos de interés. {{conflicto}}.',
        'Financiamiento. {{financia}}.',
        { si: { campo: 'ia', lleno: true },
          x: 'Uso de herramientas asistidas por inteligencia artificial. Durante la preparación de este manuscrito los autores emplearon {{ia}}. Los autores revisaron y editaron el contenido resultante y asumen la responsabilidad plena por el contenido de la publicación. No se emplearon herramientas de este tipo para la generación de datos, el análisis estadístico ni la interpretación de los resultados.' }
      ]
    }}
  ],

  docente: {
    resumen: 'Sesión de 60 minutos. Producto: el apartado de ética completo de cada estudiante, con el número de dictamen y el plan de disponibilidad de datos y código.',
    objetivos: [
      'Redactar la declaración ética con los seis elementos que las revistas verifican.',
      'Identificar las situaciones que exigen un párrafo adicional.',
      'Decidir dónde y cuándo registrar el estudio.',
      'Planificar la publicación del código y de los datos.'
    ],
    pizarra: [
      { t: '¿Cuál es el número de su dictamen de ética?', sm: 'Es el dato que más se omite y el que las revistas piden primero.' },
      { t: 'Su estudio usa 4 000 historias clínicas. ¿Cómo obtuvo consentimiento?', sm: 'Lleva a la dispensa de consentimiento, que hay que declarar con esas palabras.' },
      { t: 'Su estudio es un ensayo. ¿Ya está registrado y antes de qué fecha?', sm: 'Registrar después del primer participante impide publicar en muchas revistas.' },
      { t: '¿Dónde está el código con el que hizo su análisis?', sm: 'Si no existe como archivo, el análisis no es reproducible ni por el propio autor.' }
    ],
    actividad: {
      titulo: 'Apartado de ética listo para enviar',
      minutos: 20,
      consigna: 'Cada estudiante redacta su apartado de ética con los seis elementos y marca los que no puede completar todavía. Luego intercambia con un compañero, que verifica como si fuera editor: ¿está el nombre completo del comité?, ¿está el número de dictamen con su fecha?, ¿se explica cómo se obtuvo el consentimiento o la dispensa?, ¿se dice cómo se protegieron los datos?, ¿se cita la normativa con su revisión?'
    },
    errores: {
      titulo: 'Declaración ética incompleta',
      texto: 'El presente estudio contó con la aprobación del comité de ética correspondiente y se respetaron los principios de la Declaración de Helsinki. Se mantuvo la confidencialidad de los datos de los participantes en todo momento.',
      fallas: [
        'No nombra el comité ni su institución.',
        'No indica número de dictamen ni fecha.',
        'No dice cómo se obtuvo el consentimiento informado, ni si se obtuvo.',
        'Cita Helsinki sin indicar la revisión.',
        '«Se mantuvo la confidencialidad» no describe ningún procedimiento: falta cómo se anonimizó, dónde se almacenó y quién tuvo acceso.',
        'No menciona la normativa nacional aplicable.',
        'No declara conflictos de interés ni financiamiento, que son apartados exigidos por separado.'
      ]
    },
    rubrica: [
      ['Comité nombrado con su institución', 4],
      ['Número de dictamen y fecha', 4],
      ['Tipo de consentimiento o dispensa, con su procedimiento', 4],
      ['Procedimiento de anonimización y custodia de datos', 4],
      ['Normativa citada con su revisión', 4],
      ['Registro del estudio con código y fechas', 4],
      ['Plan de disponibilidad de código y datos', 4]
    ]
  }
});

M({
  id: 'titulo', k: 'M12', grupo: 'Redacción',
  navTitulo: 'Título y resumen',
  titulo: 'Título y resumen: lo último que se escribe y lo primero que se lee',
  lede: 'El título decide si alguien abre el artículo y el resumen decide si lo lee. Entre los dos se juega casi ' +
        'toda la circulación del trabajo, y se escriben al final, cuando ya se sabe qué se encontró.',
  pills: [['Anatomía del título', 't'], ['Resumen estructurado', 't'],
          ['Generador de título y resumen', 'v'], ['Palabras clave con tesauro', 't']],
  bloques: [

    { t: 'h2', x: 'Anatomía de un título que funciona' },
    { t: 'read', x: [
      'Un título informativo contiene cuatro elementos y rara vez necesita más: qué se midió, en quién, con qué ' +
      'diseño y, si aporta, dónde o cuándo. El orden depende del énfasis, pero los cuatro elementos deben estar.',
      'La forma recomendada es nominal y declarativa. Los títulos en forma de pregunta se usan en artículos de ' +
      'opinión y en editoriales, no en artículos originales. Y el título no debe anticipar la conclusión como si ' +
      'fuera un hecho establecido: eso es una sobrelectura del propio estudio.'
    ]},
    { t: 'tabla', head: ['Elemento', 'Qué aporta', 'Ejemplo'], rows: [
      ['Variables', 'La exposición y el desenlace, o la condición cuya frecuencia se estima',
       '«Uso de inhibidores de SGLT2 y hospitalización por insuficiencia cardíaca»'],
      ['Población', 'A quién se estudió, con el detalle que la hace identificable',
       '«en adultos con enfermedad renal crónica estadio 3 y diabetes tipo 2»'],
      ['Diseño', 'El nombre técnico del diseño, que en la mayoría de las revistas va después de dos puntos',
       '«: un estudio de cohorte retrospectiva»'],
      ['Lugar o periodo', 'Solo si delimita el alcance de manera relevante para el lector',
       '«en dos hospitales del norte del Perú, 2023-2025»']
    ]},
    { t: 'grid', cols: 'g2', x: [
      [{ t: 'h4', x: 'Títulos que funcionan' },
       { t: 'box', k: 'case', h: 'Por qué', x:
         '<p style="font-family:var(--serif);font-size:16px">«Uso de inhibidores de SGLT2 y hospitalización por ' +
         'insuficiencia cardíaca en adultos con enfermedad renal crónica y diabetes tipo 2: estudio de cohorte ' +
         'retrospectiva»</p><p class="small">Tiene las dos variables, la población, el diseño, y usa la ' +
         'conjunción «y» que no compromete causalidad.</p>' +
         '<p style="font-family:var(--serif);font-size:16px">«Prevalencia de síntomas de ansiedad y factores ' +
         'asociados en estudiantes de enfermería de cinco universidades peruanas: estudio transversal»</p>' +
         '<p class="small">Declara que es prevalencia, no incidencia; dice «síntomas de» y no «ansiedad», lo que ' +
         'es correcto porque se midió con una escala de tamizaje.</p>' }],
      [{ t: 'h4', x: 'Títulos que el revisor marca' },
       { t: 'box', k: 'warn', h: 'Por qué', x:
         '<p><b>«Influencia del estrés laboral en la hipertensión arterial»</b><br>' +
         '«Influencia» es causal y el diseño es transversal. Falta población y diseño.</p>' +
         '<p><b>«Conocimientos, actitudes y prácticas sobre lactancia materna en madres del Hospital X, 2026»</b><br>' +
         'Tres desenlaces sin jerarquía, no dice qué diseño, y «del Hospital X» no informa a quien no conoce ese hospital.</p>' +
         '<p><b>«¿Es la telemedicina una alternativa eficaz en el control de la diabetes?»</b><br>' +
         'Título en forma de pregunta en un artículo original.</p>' +
         '<p><b>«La educación de enfermería mejora el autocuidado en pacientes diabéticos»</b><br>' +
         'Anticipa la conclusión como hecho establecido.</p>' +
         '<p><b>«Factores de riesgo asociados a mortalidad»</b><br>' +
         '«Factores de riesgo asociados» es redundante y no hay población ni diseño.</p>' }]
    ]},
    { t: 'box', k: 'mean', h: 'Una regla de longitud y una de legibilidad', x:
      'La mayoría de las revistas limita el título a entre 15 y 20 palabras, y algunas piden además un título ' +
      'corto para el encabezado de página. Las bases de datos indexan las palabras del título con más peso que ' +
      'las del resumen, de modo que los términos que un lector usaría para buscar el tema deben estar en el ' +
      'título. Las abreviaturas, en cambio, se evitan, salvo las universalmente reconocidas.' },
    { t: 'ref', ids: ['thomas', 'alley', 'mishra'] },

    { t: 'h2', x: 'El resumen estructurado' },
    { t: 'read', x: [
      'El resumen es el único texto que leerán la mayoría de quienes encuentren el artículo, y es lo que decide ' +
      'la inclusión en revisiones sistemáticas. Un resumen que omite el tamaño de muestra, la medida de efecto ' +
      'con su intervalo de confianza o el diseño hace que el artículo quede fuera del cribado de una revisión, ' +
      'por bueno que sea el estudio.',
      'Se escribe al final y se construye extrayendo una o dos oraciones de cada sección ya escrita. Lo que no ' +
      'debe contener es información que no esté en el cuerpo del artículo, ni conclusiones más fuertes que las ' +
      'de la discusión.'
    ]},
    { t: 'tabla', head: ['Apartado', 'Cuántas oraciones', 'Qué debe contener obligatoriamente'], rows: [
      ['Introducción u Objetivo', '1 a 2', 'El vacío en una oración y el objetivo con su verbo, su población y su desenlace'],
      ['Métodos', '3 a 4', 'Diseño con su nombre técnico; población y escenario; periodo; exposición y desenlace con su definición operacional; tamaño de muestra; medida de efecto y modelo de ajuste'],
      ['Resultados', '3 a 5', 'Número de participantes analizados; una o dos características de la muestra; la medida de efecto principal con su intervalo de confianza del 95 %; los desenlaces secundarios relevantes'],
      ['Conclusiones', '1 a 2', 'La respuesta a la pregunta con el lenguaje que el diseño soporta, y la implicación o el paso siguiente. Nunca una recomendación que el estudio no evaluó']
    ]},
    { t: 'box', k: 'warn', h: 'Los cinco defectos más frecuentes en resúmenes', x:
      '<b>Primero.</b> No reportar la medida de efecto con su intervalo de confianza, solo «se encontró ' +
      'asociación significativa (p &lt; 0,05)». Eso no permite saber la magnitud y deja el artículo fuera de ' +
      'cualquier síntesis.<br>' +
      '<b>Segundo.</b> No decir el diseño, lo que obliga al lector a deducirlo.<br>' +
      '<b>Tercero.</b> Omitir el número de participantes analizados.<br>' +
      '<b>Cuarto.</b> Conclusiones más fuertes que los resultados, con verbos causales en estudios ' +
      'observacionales.<br>' +
      '<b>Quinto.</b> Terminar con «se recomienda implementar programas de…», cuando el estudio no evaluó ningún ' +
      'programa.' },

    { t: 'h2', x: 'Palabras clave' },
    { t: 'read', x: [
      'Las palabras clave no son una lista libre de términos del tema: son los descriptores del tesauro ' +
      'correspondiente, y su función es que el artículo aparezca en las búsquedas estructuradas. Elegir términos ' +
      'que no están en el tesauro equivale a no tener palabras clave.',
      'En ciencias de la salud el tesauro es MeSH, y su equivalente en español es DeCS, que además incluye ' +
      'términos propios de la región. En educación, el tesauro de referencia es el de ERIC; en psicología, el ' +
      'Thesaurus of Psychological Index Terms; en ciencias sociales, los tesauros de UNESCO y de los sistemas ' +
      'regionales. La estrategia recomendada combina descriptores del tesauro con uno o dos términos libres que ' +
      'reflejen el escenario particular, cuando el tesauro no los contenga.'
    ]},
    { t: 'tabla', head: ['Campo', 'Tesauro', 'Cómo se verifica'], rows: [
      ['Ciencias de la salud, en inglés', 'MeSH, de la Biblioteca Nacional de Medicina de los Estados Unidos', 'Buscando el término en el navegador MeSH y usando el descriptor exacto'],
      ['Ciencias de la salud, en español y portugués', 'DeCS, de BIREME', 'Buscando el término en el sitio de DeCS, que entrega el descriptor equivalente en los tres idiomas'],
      ['Educación', 'Thesaurus de ERIC', 'Buscando el término en el tesauro de ERIC'],
      ['Psicología', 'Thesaurus of Psychological Index Terms, de la American Psychological Association', 'A través de la base de datos correspondiente'],
      ['Ciencias sociales y humanidades', 'Tesauro de la UNESCO y tesauros regionales', 'Verificando el término en el tesauro antes de incluirlo']
    ]},

    { t: 'h2', x: 'Generador: título, resumen estructurado y palabras clave' },
    { t: 'gen', gen: {
      id: 'gentitulo',
      titulo: 'Título y resumen estructurado',
      nota: 'Complete con los resultados ya obtenidos. El generador arma el título en forma nominal y el resumen con los elementos que las revistas y las revisiones sistemáticas exigen.',
      campos: [
        { id: 'exp', lb: 'Exposición o intervención', ancho: 2, ph: 'uso de inhibidores de SGLT2' },
        { id: 'des', lb: 'Desenlace principal', ancho: 2, ph: 'hospitalización por insuficiencia cardíaca' },
        { id: 'pob', lb: 'Población', ancho: 2, ph: 'adultos con enfermedad renal crónica estadio 3 y diabetes tipo 2' },
        { id: 'diseno', lb: 'Diseño', ancho: 2, ph: 'estudio de cohorte retrospectiva' },
        { id: 'lugar', lb: 'Lugar y periodo', ancho: 2, ph: 'dos hospitales del norte del Perú, 2023 a 2025' },
        { id: 'vacio', lb: 'El vacío, en una oración', t: 'textarea', ancho: 2, rows: 2,
          ph: 'la evidencia sobre este efecto proviene de ensayos en poblaciones con acceso continuo a especialista, y no se ha evaluado en sistemas de salud con seguimiento intermitente' },
        { id: 'objetivo', lb: 'Objetivo', ancho: 2, ph: 'estimar la asociación entre el uso de inhibidores de SGLT2 y la hospitalización por insuficiencia cardíaca' },
        { id: 'n', lb: 'Participantes analizados', ph: '1 284' },
        { id: 'carac', lb: 'Una o dos características de la muestra', ancho: 2,
          ph: 'edad mediana de 67 años (rango interquartílico 59 a 74) y 48 % de mujeres' },
        { id: 'medida', lb: 'Medida de efecto con intervalo de confianza', ancho: 2,
          ph: 'razón de riesgos instantáneos ajustada de 0,71 (intervalo de confianza del 95 %: 0,55 a 0,92)' },
        { id: 'ajuste', lb: 'Covariables de ajuste', ancho: 2,
          ph: 'edad, sexo, tasa de filtración glomerular basal, albuminuria y hemoglobina glicosilada' },
        { id: 'secund', lb: 'Resultado secundario relevante', ancho: 2,
          ph: 'no se observó diferencia en mortalidad por cualquier causa (razón de riesgos instantáneos 0,93; intervalo de confianza del 95 %: 0,68 a 1,27)' },
        { id: 'verbo', lb: 'Verbo de la conclusión', t: 'select', ancho: 2, ops: [
          ['se asoció con', 'Se asoció con (observacional)'],
          ['redujo', 'Redujo (ensayo aleatorizado)'],
          ['fue de', 'Fue de (estudio descriptivo)'],
          ['mostró una exactitud de', 'Mostró una exactitud de (diagnóstico)']] },
        { id: 'implic', lb: 'Implicación o paso siguiente', t: 'textarea', ancho: 2, rows: 2,
          ph: 'el hallazgo respalda la pertinencia de evaluar prospectivamente la implementación de este tratamiento en el primer nivel de atención, donde el seguimiento especializado es limitado' },
        { id: 'claves', lb: 'Palabras clave verificadas en el tesauro', ancho: 2,
          ph: 'Insuficiencia Renal Crónica; Diabetes Mellitus Tipo 2; Insuficiencia Cardíaca; Inhibidores del Cotransportador de Sodio-Glucosa 2; Estudios de Cohortes; Perú' },
        { id: 'guia', lb: 'Guía de reporte', t: 'select', ops: ['STROBE', 'CONSORT 2025', 'STARD 2015', 'TRIPOD+AI', 'PRISMA 2020', 'COREQ', 'SRQR', 'SQUIRE 2.0'] }
      ],
      salida: [
        'Título. {{exp}} y {{des}} en {{pob}}: {{diseno}} en {{lugar}}.',
        'Resumen. Introducción. {{vacio}}. El objetivo del estudio fue {{objetivo}} en {{pob}}.',
        'Métodos. Se realizó un {{diseno}} en {{lugar}}. Se incluyeron {{pob}}. La exposición fue {{exp}} y el desenlace principal {{des}}. Se analizaron {{n}} participantes. La medida de asociación se ajustó por {{ajuste}}. El reporte sigue la declaración {{guia}}.',
        'Resultados. Se analizaron {{n}} participantes, con {{carac}}. {{exp}} {{verbo}} {{des}}, con una {{medida}}. {{secund}}.',
        'Conclusiones. En {{pob}}, {{exp}} {{verbo}} {{des}}. {{implic}}.',
        'Palabras clave. {{claves}}.'
      ]
    }},

    { t: 'quiz', id: 'q-tit', x: [
      { q: '¿Cuál de estos títulos es admisible para un estudio transversal analítico?',
        ops: ['Influencia del estrés laboral en la hipertensión arterial', 'El estrés laboral causa hipertensión: evidencia de un estudio transversal', '¿Produce el estrés laboral hipertensión arterial?', 'Estrés laboral e hipertensión arterial en trabajadores de salud: estudio transversal analítico'],
        ok: 3, fb: 'La cuarta opción usa la conjunción «y», que no compromete causalidad, nombra la población y declara el diseño. Las dos primeras usan lenguaje causal que el diseño no soporta, y la tercera está en forma de pregunta, lo que no corresponde a un artículo original.' },
      { q: 'Un resumen reporta: «se encontró asociación estadísticamente significativa entre ambas variables (p = 0,002)». ¿Qué falta y por qué importa?',
        ops: ['Nada, el valor p es suficiente', 'La medida de efecto con su intervalo de confianza: sin ella no se conoce la magnitud y el artículo queda fuera del cribado de una revisión sistemática', 'El valor exacto del estadístico', 'El nombre de la prueba'],
        ok: 1, fb: 'El valor p no informa la magnitud. Sin la medida de efecto y su intervalo de confianza, el lector no puede juzgar la relevancia y el estudio no puede incorporarse a un metaanálisis, de modo que queda fuera de las revisiones sistemáticas del tema.' },
      { q: '¿En qué momento se escribe el resumen?',
        ops: ['Primero, para ordenar el trabajo', 'Después de la introducción', 'Al final, extrayendo oraciones de cada sección ya escrita', 'Cuando lo pide la revista'],
        ok: 2, fb: 'El resumen se construye al final con una o dos oraciones de cada sección ya redactada. Escribirlo primero produce resúmenes que anuncian lo que el autor esperaba encontrar y no lo que encontró, y además genera discrepancias con el cuerpo del artículo.' }
    ]}
  ],

  docente: {
    resumen: 'Sesión de 60 minutos. Producto: el título y el resumen estructurado de cada estudiante, revisados por un par con la lista de defectos frecuentes.',
    objetivos: [
      'Construir un título con sus cuatro elementos, en forma nominal y con el verbo que el diseño soporta.',
      'Redactar un resumen estructurado con la medida de efecto y su intervalo de confianza.',
      'Verificar las palabras clave en el tesauro correspondiente.',
      'Reconocer los defectos frecuentes de títulos y resúmenes.'
    ],
    pizarra: [
      { t: 'Su título tiene las dos variables, la población y el diseño. ¿Sí o no?', sm: 'Pida que levanten la mano quienes tengan los cuatro. Suelen ser pocos.' },
      { t: '¿Qué verbo usa su título y qué permite afirmar su diseño?', sm: 'La incoherencia título-diseño es el defecto más frecuente.' },
      { t: 'Si su resumen no reporta la medida de efecto, ¿qué pasa cuando alguien haga una revisión sistemática del tema?', sm: 'El artículo se excluye en el cribado. Es un argumento práctico que convence.' },
      { t: '¿Sus palabras clave están en el tesauro?', sm: 'Hágalos verificar una en el momento, en DeCS o MeSH.' }
    ],
    actividad: {
      titulo: 'Taller de título en tres versiones',
      minutos: 20,
      consigna: 'Cada estudiante escribe tres versiones de su título: una centrada en la exposición, una centrada en el desenlace y una centrada en la población. Las tres deben tener los cuatro elementos y un verbo o conjunción admisible para su diseño. Intercambia con dos compañeros, que eligen la versión más informativa y señalan cualquier término que no esté en el tesauro o que exceda lo que el diseño permite afirmar.'
    },
    errores: {
      titulo: 'Resumen con seis defectos',
      texto: 'Introducción: la diabetes es un problema de salud pública mundial que afecta a millones de personas. Objetivo: determinar la influencia de la educación de enfermería en el autocuidado. Métodos: estudio aplicado, de nivel correlacional, en pacientes del hospital. Resultados: se encontró relación significativa entre la educación de enfermería y el autocuidado (p = 0,000), siendo la mayoría de pacientes de sexo femenino. Conclusiones: la educación de enfermería influye significativamente en el autocuidado, por lo que se recomienda implementar programas educativos en todos los establecimientos del país.',
      fallas: [
        'La introducción enuncia una generalidad y no el vacío específico que el estudio llena.',
        '«Determinar la influencia» es causal y el diseño declarado es correlacional.',
        '«Estudio aplicado de nivel correlacional» no nombra el diseño: falta si es transversal, de cohortes u otro, y falta el periodo.',
        'No se reporta el número de participantes analizados.',
        'No se reporta ninguna medida de efecto con su intervalo de confianza; «p = 0,000» además es una notación incorrecta, debe escribirse p < 0,001.',
        'La conclusión usa verbo causal y la recomendación final propone implementar programas en todo el país a partir de un estudio en un hospital.',
        'No se declara guía de reporte ni se incluyen palabras clave.'
      ]
    },
    rubrica: [
      ['El título tiene variables, población y diseño', 4],
      ['El verbo o la conjunción del título corresponden al diseño', 4],
      ['El resumen declara diseño, periodo y escenario', 4],
      ['El resumen reporta el número de participantes analizados', 4],
      ['El resumen reporta la medida de efecto con intervalo de confianza', 4],
      ['La conclusión no excede lo que el diseño permite afirmar', 4],
      ['Las palabras clave están verificadas en el tesauro', 4]
    ]
  }
});

M({
  id: 'introduccion', k: 'M13', grupo: 'Redacción',
  navTitulo: 'Introducción',
  titulo: 'La introducción: tres movimientos y un vacío',
  lede: 'Una introducción no es una revisión de la literatura. Es un argumento en tres movimientos que termina ' +
        'haciendo inevitable la pregunta del estudio.',
  pills: [['Tres movimientos', 'g'], ['Tipos de vacío', 't'], ['Generador por párrafos', 'v']],
  bloques: [

    { t: 'h2', x: 'La estructura: de lo general al vacío, y del vacío al objetivo' },
    { t: 'read', x: [
      'La introducción tiene una sola función: convencer al lector de que la pregunta del estudio merece una ' +
      'respuesta y que todavía no la tiene. Todo lo que no contribuya a eso es relleno, por interesante que sea.',
      'La estructura que cumple esa función tiene tres movimientos y ocupa entre tres y cinco párrafos. Lo que ' +
      'la distingue de una revisión de la literatura es la dirección: la introducción no recorre lo que se sabe, ' +
      'sino que construye el camino hacia lo que no se sabe.'
    ]},
    { t: 'pasos', x: [
      { n: 1, titulo: 'Movimiento 1 · El territorio: por qué el problema importa', abierto: true, x: [
        { t: 'box', k: 'concept', h: 'Concepto del proceso', x:
          'Se establece la relevancia del problema con datos, no con afirmaciones. Un párrafo, dos como máximo. ' +
          'La relevancia se demuestra con magnitud (cuántos), con consecuencia (qué implica) y con pertinencia ' +
          'para el lector de esa revista.' },
        { t: 'box', k: 'write', h: 'Cómo se redacta', x:
          '<div class="tmpl">' + T.slots('[Condición] afecta a [magnitud con su fuente y año] en [ámbito geográfico pertinente], ' +
          'y se asocia con [consecuencia clínica, funcional o económica documentada]. En [ámbito específico del estudio], ' +
          '[dato local que muestra que el problema también existe allí].') + '</div>' },
        { t: 'box', k: 'mean', h: 'Qué significa', x:
          'El propósito de este movimiento es que el lector acepte que vale la pena seguir leyendo. Las cifras ' +
          'deben ser recientes y de fuentes primarias; las cifras globales de hace una década restan credibilidad ' +
          'en lugar de aportarla. El dato local es el que justifica que el estudio se haya hecho allí.' },
        { t: 'exmp', x: 'La enfermedad renal crónica afecta a cerca del 10 % de la población adulta mundial y su ' +
          'progresión a estadios terminales multiplica el costo de la atención y reduce de manera sustancial la ' +
          'supervivencia. En el Perú, los registros del sistema de seguridad social muestran un incremento ' +
          'sostenido de los ingresos a terapia de reemplazo renal en la última década, con una concentración de ' +
          'casos en pacientes con diabetes mellitus tipo 2.',
          cita: 'Estructura del primer movimiento: magnitud, consecuencia, dato local. Tres oraciones.' },
        { t: 'box', k: 'warn', h: 'Lo que no va aquí', x:
          'Definiciones de manual («la diabetes es una enfermedad metabólica caracterizada por…»). Historia de la ' +
          'disciplina. Datos de hace quince años cuando existen recientes. Afirmaciones sin fuente. Y la frase ' +
          '«es un problema de salud pública mundial», que no dice nada porque podría aplicarse a cualquier ' +
          'condición.' }
      ]},
      { n: 2, titulo: 'Movimiento 2 · Lo que se sabe y lo que no: la construcción del vacío', abierto: true, x: [
        { t: 'box', k: 'concept', h: 'Concepto del proceso', x:
          'Se sintetiza el estado del conocimiento, no se enumera. La diferencia es que una síntesis agrupa los ' +
          'estudios por lo que muestran y señala dónde coinciden, dónde discrepan y dónde no hay datos. Una ' +
          'enumeración describe un estudio por párrafo, y es el error de forma más visible en los trabajos de ' +
          'iniciación.' },
        { t: 'box', k: 'write', h: 'Cómo se redacta', x:
          '<div class="tmpl">' + T.slots('La evidencia disponible muestra que [hallazgo consistente, con dos o tres referencias agrupadas]. ' +
          'Sin embargo, [la discrepancia, la limitación o la ausencia]. Los estudios realizados en [contexto o población distinta] ' +
          'reportan [resultado], mientras que en [otro contexto] se ha observado [resultado distinto], lo que podría atribuirse a ' +
          '[explicación plausible].') + '</div>' },
        { t: 'box', k: 'mean', h: 'Qué significa', x:
          'Este movimiento es el que un revisor lee con más atención, porque de él depende que el estudio tenga ' +
          'razón de ser. La señal de que está bien construido es que, al terminarlo, el lector ya sabe qué falta ' +
          'antes de que el autor lo diga.' },
        { t: 'tabla', h: 'Los seis tipos de vacío, con la formulación que los expresa',
          head: ['Tipo de vacío', 'Cuándo se usa', 'Cómo se formula'], rows: [
          ['Ausencia de evidencia', 'No hay estudios sobre la pregunta en ninguna población',
           '«No se han identificado estudios que hayan evaluado…». Es el vacío más fuerte y el que menos veces es verdadero: exige una búsqueda estructurada que lo respalde'],
          ['Evidencia en otra población', 'Hay estudios, pero en poblaciones no transferibles',
           '«La evidencia disponible proviene de ensayos realizados en [población], cuyos resultados no son directamente transferibles a [población del estudio] debido a [diferencia concreta: acceso a servicios, perfil de comorbilidad, características del sistema de salud]»'],
          ['Evidencia inconsistente', 'Los estudios se contradicen',
           '«Los resultados de los estudios disponibles son discordantes: mientras que [autores] reportan [resultado], [otros autores] no encontraron asociación, discrepancia que podría explicarse por [diferencias en la definición del desenlace, en el diseño o en el control de confusión]»'],
          ['Limitación metodológica de la evidencia previa', 'Los estudios existen pero tienen problemas de diseño',
           '«Los estudios previos presentan limitaciones que condicionan sus conclusiones: [diseño transversal que no permite establecer temporalidad / tamaños de muestra insuficientes / ausencia de control de confusores relevantes / desenlaces medidos por autorreporte]»'],
          ['Vacío de mecanismo', 'Se conoce el efecto pero no por qué ocurre',
           '«Si bien la asociación está documentada, los mecanismos que la explican no han sido establecidos, lo que limita el desarrollo de intervenciones dirigidas»'],
          ['Vacío de medición', 'No hay instrumento adecuado para el constructo en esa población',
           '«No se dispone de un instrumento validado para medir [constructo] en [población], lo que ha impedido estimar su magnitud y comparar resultados entre estudios»']
        ]},
        { t: 'box', k: 'warn', h: 'El vacío que no es vacío', x:
          'Escribir «no existen estudios en nuestra localidad» como único argumento es el vacío más débil posible. ' +
          'La ausencia de estudios en un distrito no justifica por sí misma una investigación: hay que explicar ' +
          'por qué los resultados serían distintos allí. Si no hay razón para esperar que sean distintos, el ' +
          'estudio replica sin aportar, y eso también puede ser legítimo, pero entonces debe argumentarse como ' +
          'replicación y no como novedad.' }
      ]},
      { n: 3, titulo: 'Movimiento 3 · El puente: objetivo e hipótesis', abierto: true, x: [
        { t: 'box', k: 'concept', h: 'Concepto del proceso', x:
          'Un párrafo breve que cierra el argumento: enuncia el objetivo con el verbo que el diseño soporta, ' +
          'declara la hipótesis si el estudio la tiene, y en algunas revistas añade una oración sobre la ' +
          'contribución esperada.' },
        { t: 'box', k: 'write', h: 'Cómo se redacta', x:
          '<div class="tmpl">' + T.slots('Por lo expuesto, el objetivo del presente estudio fue [verbo del objetivo] ' +
          '[desenlace] en [población] atendida en [escenario], durante [periodo]. Se planteó como hipótesis que ' +
          '[dirección y magnitud esperada]. Los resultados permitirán [contribución concreta y verificable].') + '</div>' },
        { t: 'box', k: 'mean', h: 'Qué significa', x:
          'Esta es la oración que los lectores buscan cuando quieren saber de qué trata el artículo, y la que se ' +
          'usa para reconstruir la pregunta en una revisión sistemática. Debe contener población, factor, ' +
          'desenlace y plazo. La contribución esperada se enuncia con verbos verificables («permitirá estimar», ' +
          '«permitirá identificar»), no con fórmulas vacías («contribuirá al conocimiento científico»).' },
        { t: 'box', k: 'warn', h: 'Lo que no va aquí', x:
          'Resultados. La introducción no anticipa lo que se encontró, salvo en las pocas revistas que piden una ' +
          'oración final con el hallazgo principal, lo que debe verificarse en las instrucciones para autores.' }
      ]}
    ]},

    { t: 'h2', x: 'Reglas de citación en la introducción' },
    { t: 'tabla', head: ['Regla', 'Por qué', 'Cómo se aplica'], rows: [
      ['Citar la fuente primaria', 'Citar una revisión para un dato que proviene de un estudio original traslada el error si la revisión lo transcribió mal',
       'Buscar y verificar el estudio original del que proviene cada cifra'],
      ['Citar lo reciente para lo que cambia', 'Las cifras de prevalencia, costos y cobertura envejecen; los conceptos no',
       'Para datos epidemiológicos, preferir los últimos cinco años; para conceptos y métodos, la fuente autorizada sea del año que sea'],
      ['Agrupar citas por hallazgo', 'Un párrafo con una cita por oración describe estudios; uno con citas agrupadas por hallazgo sintetiza',
       '«Varios estudios han documentado esta asociación [3-6]» en lugar de cuatro oraciones, una por estudio'],
      ['No citar lo que no se leyó', 'Las citas transcritas de otros artículos propagan errores y referencias inexistentes',
       'Verificar cada referencia en su fuente. Es obligatorio cuando se ha usado cualquier herramienta de asistencia bibliográfica'],
      ['No sobrecitar', 'Doce referencias para una afirmación trivial no la fortalecen',
       'Dos o tres referencias bien elegidas por afirmación']
    ]},
    { t: 'ref', ids: ['thomas', 'alley', 'rogers', 'icmje'] },

    { t: 'h2', x: 'Generador: introducción por párrafos' },
    { t: 'gen', gen: {
      id: 'genintro',
      titulo: 'Introducción en tres movimientos',
      nota: 'Responda cada campo con el contenido de su tema. El generador produce los párrafos en el orden de los tres movimientos, listos para revisar y pulir.',
      campos: [
        { id: 'condicion', lb: 'Condición o fenómeno', ancho: 2, ph: 'la enfermedad renal crónica' },
        { id: 'magnitud', lb: 'Magnitud con su fuente y año', t: 'textarea', ancho: 2, rows: 2,
          ph: 'afecta aproximadamente al 10 % de la población adulta mundial según la carga global de enfermedad de 2021' },
        { id: 'consecuencia', lb: 'Consecuencia documentada', ancho: 2,
          ph: 'su progresión a estadios terminales multiplica el costo de la atención y reduce de manera sustancial la supervivencia' },
        { id: 'local', lb: 'Dato local', t: 'textarea', ancho: 2, rows: 2,
          ph: 'en el Perú, los registros del sistema de seguridad social muestran un incremento sostenido de los ingresos a terapia de reemplazo renal en la última década' },
        { id: 'sabido', lb: 'Lo que la evidencia ya estableció', t: 'textarea', ancho: 2, rows: 2,
          ph: 'los ensayos aleatorizados han demostrado que los inhibidores de SGLT2 reducen la progresión de la enfermedad renal y los eventos cardiovasculares en pacientes con diabetes tipo 2' },
        { id: 'tipovacio', lb: 'Tipo de vacío', t: 'select', ancho: 2, ops: [
          ['de ausencia de evidencia', 'No hay estudios sobre la pregunta',
           'No se han identificado estudios que hayan evaluado esta relación, lo que constituye un vacío de conocimiento que el presente estudio aborda'],
          ['de transferibilidad', 'La evidencia viene de otra población',
           'La evidencia disponible proviene en su mayoría de poblaciones cuyas características difieren de las del presente estudio, de modo que su transferibilidad directa no puede asumirse'],
          ['de inconsistencia', 'Los estudios se contradicen',
           'Los resultados de los estudios disponibles son discordantes, discrepancia que podría explicarse por diferencias en la definición del desenlace, en el diseño o en el grado de control de la confusión'],
          ['de limitación metodológica', 'Los estudios previos tienen problemas de diseño',
           'Los estudios previos presentan limitaciones metodológicas que condicionan sus conclusiones y que el presente estudio procura subsanar'],
          ['de mecanismo', 'Se conoce el efecto pero no el mecanismo',
           'Si bien la asociación se encuentra documentada, los mecanismos que la explican no han sido establecidos, lo que limita el desarrollo de intervenciones dirigidas'],
          ['de medición', 'Falta un instrumento validado',
           'No se dispone de un instrumento validado para medir el constructo de interés en esta población, lo que ha impedido estimar su magnitud y comparar resultados entre estudios']
        ]},
        { id: 'vacio', lb: 'El vacío, con su especificidad', t: 'textarea', ancho: 2, rows: 3,
          ph: 'la evidencia proviene de ensayos en poblaciones con acceso continuo a seguimiento especializado, y no se ha evaluado si el beneficio se mantiene en sistemas de salud con seguimiento intermitente y acceso restringido al especialista' },
        { id: 'porque', lb: 'Por qué el vacío importa', t: 'textarea', ancho: 2, rows: 2,
          ph: 'sin esa evidencia, las decisiones de inclusión del tratamiento en los esquemas de atención del primer nivel se apoyan en una extrapolación no verificada' },
        { id: 'objetivo', lb: 'Objetivo general', t: 'textarea', ancho: 2, rows: 2,
          ph: 'estimar la asociación entre el uso de inhibidores de SGLT2 y la hospitalización por insuficiencia cardíaca en adultos con enfermedad renal crónica estadio 3 y diabetes tipo 2' },
        { id: 'escenario', lb: 'Escenario y periodo', ancho: 2, ph: 'dos hospitales del seguro social de Lambayeque, entre 2023 y 2025' },
        { id: 'hipotesis', lb: 'Hipótesis, si corresponde', t: 'textarea', ancho: 2, rows: 2,
          ph: 'el uso de inhibidores de SGLT2 se asocia con una reducción de al menos el 25 % en el riesgo de hospitalización por insuficiencia cardíaca' },
        { id: 'contrib', lb: 'Contribución esperada, con verbo verificable', t: 'textarea', ancho: 2, rows: 2,
          ph: 'los resultados permitirán estimar la magnitud del beneficio en condiciones de práctica habitual y aportar un parámetro local para el dimensionamiento de estudios prospectivos' }
      ],
      salida: [
        '{{condicion}} {{magnitud}}, y {{consecuencia}}. {{local}}.',
        '{{sabido}}. Sin embargo, {{vacio}}. {{tipovacio__j}}. {{porque}}.',
        'Por lo expuesto, el objetivo del presente estudio fue {{objetivo}}, en {{escenario}}.',
        { si: { campo: 'hipotesis', lleno: true },
          x: 'Se planteó como hipótesis que {{hipotesis}}.' },
        '{{contrib}}.'
      ]
    }},

    { t: 'quiz', id: 'q-intro', x: [
      { q: 'Un estudiante justifica su estudio con «no existen estudios sobre este tema en nuestra región». ¿Es un vacío suficiente?',
        ops: ['Sí, la novedad local es suficiente', 'No por sí solo: hay que explicar por qué los resultados serían distintos allí', 'Sí, si se citan estudios de otras regiones', 'No, ningún vacío local es válido'],
        ok: 1, fb: 'La ausencia de estudios en un lugar no justifica por sí misma una investigación. Lo que la justifica es una razón para esperar resultados distintos: diferencias en el perfil de la población, en el acceso a servicios, en las características del sistema de salud o en la exposición. Si no hay tal razón, el estudio replica, lo que puede ser legítimo pero debe argumentarse como replicación.' },
      { q: '¿Cuántos párrafos y qué estructura tiene una introducción bien construida?',
        ops: ['Diez párrafos, uno por cada estudio previo relevante', 'Tres a cinco párrafos en tres movimientos: territorio, vacío y objetivo', 'Dos párrafos: antecedentes y objetivo', 'Depende solo del límite de palabras de la revista'],
        ok: 1, fb: 'Tres movimientos en tres a cinco párrafos. Un párrafo por estudio previo es una revisión de la literatura enumerativa, no una introducción: no construye el argumento hacia el vacío.' },
      { q: '¿Qué no debe aparecer en la introducción?',
        ops: ['El objetivo', 'La hipótesis', 'Los resultados del propio estudio', 'El dato local de magnitud'],
        ok: 2, fb: 'La introducción construye la necesidad de la pregunta; no anticipa la respuesta. Algunas revistas piden una oración final con el hallazgo principal, pero es la excepción y debe verificarse en las instrucciones para autores.' }
    ]}
  ],

  docente: {
    resumen: 'Sesión de 90 minutos. Producto: la introducción de cada estudiante en tres movimientos, con el tipo de vacío identificado y argumentado.',
    objetivos: [
      'Construir la introducción como argumento en tres movimientos y no como revisión enumerativa.',
      'Identificar el tipo de vacío que justifica el estudio y formularlo con precisión.',
      'Distinguir síntesis de enumeración en la presentación de la evidencia previa.',
      'Aplicar las reglas de citación: fuente primaria, recencia, agrupación y verificación.'
    ],
    pizarra: [
      { t: 'En una oración: ¿qué no se sabe y que su estudio va a averiguar?', sm: 'Si no puede decirlo en una oración, el vacío no está construido.' },
      { t: '¿De qué tipo es su vacío: ausencia, transferibilidad, inconsistencia, método, mecanismo o medición?', sm: 'Nombrarlo obliga a formularlo con precisión.' },
      { t: 'Su segundo párrafo tiene una cita por oración. ¿Está sintetizando o enumerando?', sm: 'El defecto de forma más visible de los trabajos de iniciación.' },
      { t: '¿Verificó en su fuente cada una de sus referencias?', sm: 'Obligatorio, y más aún si usó cualquier herramienta de asistencia bibliográfica.' }
    ],
    actividad: {
      titulo: 'El vacío en una oración y su defensa',
      minutos: 25,
      consigna: 'Cada estudiante escribe su vacío en una sola oración y lo clasifica en uno de los seis tipos. Luego lo lee en voz alta y el resto del grupo intenta refutarlo con una sola pregunta: ¿por qué sería distinto aquí, o por qué no basta lo que ya se sabe? Quien no pueda responder reformula el vacío en el momento. El entregable es la oración final del vacío, su tipo y la respuesta a la objeción recibida.'
    },
    errores: {
      titulo: 'Introducción con fallas de estructura',
      texto: 'La diabetes mellitus es una enfermedad metabólica crónica caracterizada por hiperglucemia debida a defectos en la secreción o en la acción de la insulina. Según la Organización Mundial de la Salud, en 2014 había 422 millones de personas con diabetes en el mundo. García (2015) realizó un estudio en España donde encontró que el 45 % de los pacientes tenía mal control. Por otro lado, Pérez (2017) estudió a 200 pacientes en México y encontró asociación entre educación y adherencia. Asimismo, López (2019) encontró resultados similares en Colombia. Por lo tanto, al no existir estudios en nuestra localidad, se realizó el presente estudio para determinar la influencia de la educación de enfermería en el autocuidado, lo cual contribuirá al conocimiento científico.',
      fallas: [
        'Abre con una definición de manual que el lector de la revista no necesita.',
        'La cifra global es de 2014, cuando existen estimaciones mucho más recientes.',
        'Enumera un estudio por oración en lugar de sintetizar por hallazgo.',
        'No hay dato local que muestre que el problema existe en el escenario del estudio.',
        'El vacío es únicamente «no existen estudios en nuestra localidad», sin explicar por qué los resultados serían distintos.',
        '«Determinar la influencia» es causal y el diseño implícito no lo soporta.',
        '«Contribuirá al conocimiento científico» no es una contribución verificable.',
        'No se declara hipótesis ni plazo, y el objetivo carece de población y de escenario.'
      ]
    },
    rubrica: [
      ['Primer movimiento con magnitud, consecuencia y dato local, con fuentes recientes', 4],
      ['Segundo movimiento que sintetiza por hallazgo y no enumera estudios', 4],
      ['Vacío identificado por tipo y formulado con especificidad', 4],
      ['Objetivo con población, factor, desenlace, escenario y periodo', 4],
      ['Verbo del objetivo coherente con el diseño', 4],
      ['Contribución esperada con verbo verificable', 4],
      ['Citas a fuentes primarias, agrupadas y verificadas', 4]
    ]
  }
});
