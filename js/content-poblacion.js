/* ============================================================
   M09 · POBLACIÓN Y MUESTREO
   M10 · TAMAÑO DE MUESTRA
   ============================================================ */

M({
  id: 'poblacion', k: 'M06', grupo: 'Métodos',
  navTitulo: 'Población, elegibilidad y muestreo',
  titulo: 'Población, criterios de elegibilidad y procedimiento de muestreo',
  lede: 'Entre la población sobre la que se quiere concluir y los datos que efectivamente se analizan median ' +
        'cuatro escalones. Cada uno pierde algo, y lo que se pierde determina a quién se parecen los resultados.',
  pills: [['Cuatro escalones poblacionales', 't'], ['Nueve métodos de muestreo', 't'],
          ['Criterios de elegibilidad', 'g'], ['Generador de la sección completa', 'v']],
  bloques: [

    { t: 'h2', x: 'Los cuatro escalones: de la población diana a la muestra analizada' },
    { t: 'read', x: [
      'La confusión entre población y muestra se resuelve distinguiendo cuatro niveles. Escribirlos por separado ' +
      'en el protocolo obliga a reconocer dónde se pierde la capacidad de generalizar, que es exactamente lo que ' +
      'la sección de limitaciones debe recoger después.'
    ]},
    { t: 'tabla', head: ['Nivel', 'Qué es', 'Ejemplo', 'Qué se pierde al bajar un escalón'], rows: [
      ['Población diana', 'Todos aquellos sobre quienes se quiere concluir. Es un conjunto conceptual, definido por características clínicas y demográficas, sin límite geográfico ni temporal.',
       'Adultos con enfermedad renal crónica estadio 3 y diabetes tipo 2',
       '—'],
      ['Población accesible', 'El subconjunto de la población diana al que el investigador puede llegar realmente, delimitado por lugar y tiempo.',
       'Adultos con esas características atendidos en los consultorios de nefrología de dos hospitales de Lambayeque entre 2023 y 2025',
       'Se pierde todo lo que distingue a quienes acuden a esos hospitales de quienes no acuden: nivel de aseguramiento, severidad, zona de residencia'],
      ['Población elegible', 'Los accesibles que cumplen los criterios de inclusión y no presentan los de exclusión.',
       'De los anteriores, quienes tienen al menos dos controles registrados y no están en diálisis',
       'Se pierden los casos más graves o peor documentados; si la exclusión se relaciona con el desenlace, se introduce sesgo de selección'],
      ['Muestra analizada', 'Los elegibles que efectivamente ingresaron, completaron el seguimiento y tienen los datos necesarios.',
       'Los que aceptaron participar, fueron seguidos y tienen el desenlace registrado',
       'Se pierden los que no aceptaron, los que abandonaron y los que tienen datos faltantes; si esas pérdidas difieren entre grupos de exposición, el sesgo es diferencial']
    ]},
    { t: 'box', k: 'mean', h: 'Qué significa', x:
      'La validez interna se juega entre la población elegible y la muestra analizada: ahí viven el sesgo de ' +
      'selección y el de pérdidas. La validez externa se juega entre la población diana y la accesible: ahí vive ' +
      'la pregunta de a quién se parecen sus resultados. Son dos problemas distintos y se discuten en párrafos ' +
      'distintos de las limitaciones.' },
    { t: 'ref', ids: ['hulley', 'rothman', 'strobeExp'], nota: 'Hulley, capítulo 3, desarrolla los cuatro niveles con esta misma lógica.' },

    { t: 'h2', x: 'Criterios de elegibilidad: cómo se escriben sin dejar huecos' },
    { t: 'read', x: [
      'Un criterio de elegibilidad mal escrito es el hueco por el que entra la arbitrariedad. La prueba de ' +
      'calidad es operativa: si dos asistentes de investigación aplican sus criterios a la misma historia ' +
      'clínica y uno incluye al paciente y el otro lo excluye, el criterio está mal escrito.',
      'Un error de forma que aparece en casi todos los trabajos de iniciación consiste en escribir los criterios ' +
      'de exclusión como la negación de los de inclusión. Si la inclusión pide mayores de 18 años, la exclusión ' +
      'no debe decir «menores de 18 años»: eso no excluye a nadie que la inclusión ya no hubiera dejado fuera. ' +
      'La exclusión es para quienes, cumpliendo todos los criterios de inclusión, igual no deben entrar.'
    ]},
    { t: 'grid', cols: 'g2', x: [
      [{ t: 'h4', x: 'Criterios bien escritos' },
       { t: 'box', k: 'case', h: 'Inclusión', x:
         '<ul style="margin:0;padding-left:18px">' +
         '<li>Edad de 18 a 79 años cumplidos al momento de la primera consulta registrada.</li>' +
         '<li>Diagnóstico de enfermedad renal crónica estadio 3, definido por tasa de filtración glomerular estimada entre 30 y 59 mL/min/1,73 m² según la ecuación CKD-EPI 2021, en al menos dos mediciones separadas por 90 días o más.</li>' +
         '<li>Al menos dos controles ambulatorios registrados en el periodo de estudio.</li></ul>' },
       { t: 'box', k: 'case', h: 'Exclusión', x:
         '<ul style="margin:0;padding-left:18px">' +
         '<li>Terapia de reemplazo renal iniciada antes de la fecha índice.</li>' +
         '<li>Trasplante renal previo.</li>' +
         '<li>Embarazo documentado durante el periodo de seguimiento.</li>' +
         '<li>Ausencia del valor de creatinina basal en la historia clínica.</li></ul>' }],
      [{ t: 'h4', x: 'Criterios defectuosos y por qué' },
       { t: 'box', k: 'warn', h: 'Lo que un revisor señala', x:
         '<b>«Pacientes que acepten participar»:</b> no es un criterio de elegibilidad sino el consentimiento. Va en el apartado de ética.<br><br>' +
         '<b>«Pacientes con historia clínica completa»:</b> circular y peligroso. La completitud de la historia puede asociarse al desenlace, de modo que excluir por ella introduce sesgo de selección. Se declara como dato faltante y se analiza, no se usa como criterio.<br><br>' +
         '<b>«Pacientes que no cumplan los criterios de inclusión»:</b> redundante, no excluye a nadie nuevo.<br><br>' +
         '<b>«Pacientes con comorbilidades severas»:</b> no operacional. ¿Cuáles, medidas con qué instrumento, con qué umbral?<br><br>' +
         '<b>«Pacientes adultos»:</b> ¿desde qué edad exacta y medida en qué momento, al ingreso o al desenlace?' }]
    ]},
    { t: 'box', k: 'warn', h: 'La fecha índice: el detalle que arruina estudios con registros', x:
      'En todo estudio con datos existentes hay que definir una <b>fecha índice</b>: el momento en que el ' +
      'participante entra al estudio y a partir del cual comienza a contarse el seguimiento. Si la exposición se ' +
      'define usando información posterior a esa fecha, se produce <b>sesgo de inmortalidad temporal</b>: por ' +
      'construcción, el participante tuvo que sobrevivir hasta que ocurrió la exposición, y el grupo expuesto ' +
      'aparece con mejor supervivencia por una razón puramente artificial. Es uno de los errores más frecuentes ' +
      'en estudios de farmacoepidemiología con bases administrativas, y es irreparable en el análisis.' },
    { t: 'ref', ids: ['hernan', 'record', 'parfrey'] },

    { t: 'h2', x: 'Métodos de muestreo: qué es cada uno y qué consecuencia tiene' },
    { t: 'read', x: [
      'El método de muestreo decide dos cosas: si se puede calcular un error de muestreo y a quién se parecen ' +
      'los resultados. La distinción práctica es si todos los elementos de la población elegible tuvieron una ' +
      'probabilidad conocida y no nula de ser seleccionados.'
    ]},
    { t: 'fichas', id: 'muestreos', x: [
      { titulo: 'Muestreo aleatorio simple', sub: 'Todos tienen la misma probabilidad', cat: 'Probabilístico',
        pills: [['Probabilístico', 'v']],
        campos: [
          ['Procedimiento', 'Se construye el marco muestral completo con todos los elementos elegibles, se les asigna un número y se seleccionan con un generador de números aleatorios.'],
          ['Requisito', 'Un marco muestral completo. Sin él no es posible, y ahí está su limitación práctica.'],
          ['Qué permite', 'Error de muestreo calculable con las fórmulas estándar. Es el método de referencia contra el que se comparan los demás.'],
          ['Cómo se reporta', 'Software o procedimiento usado para generar los números y semilla si corresponde.']
        ],
        redaccion: 'La selección se realizó mediante muestreo aleatorio simple a partir del marco muestral conformado por [descripción del marco], con [número] elementos. La secuencia de selección se generó con [software] empleando la semilla [valor] para garantizar la reproducibilidad.',
        refs: ['cochranSamp', 'argimon'] },

      { titulo: 'Muestreo sistemático', sub: 'Cada k-ésimo elemento de una lista', cat: 'Probabilístico',
        pills: [['Probabilístico', 'v']],
        campos: [
          ['Procedimiento', 'Se calcula el intervalo k dividiendo el tamaño de la población entre el de la muestra, se elige al azar un punto de partida entre 1 y k, y se toma cada k-ésimo elemento.'],
          ['Ventaja', 'Operativamente simple cuando la lista existe pero numerarla completa es engorroso, o cuando los elementos llegan en secuencia (pacientes que acuden a consulta).'],
          ['Riesgo específico', 'Si la lista tiene periodicidad que coincide con el intervalo, la muestra queda sesgada. Un ejemplo clásico: seleccionar un día de cada siete en un servicio de emergencia produce una muestra de un solo día de la semana.'],
          ['Cómo se reporta', 'Intervalo k, punto de partida y cómo se eligió.']
        ],
        redaccion: 'Se aplicó muestreo sistemático con un intervalo de selección de k = [valor], calculado como el cociente entre el tamaño de la población elegible y el tamaño de muestra requerido. El punto de partida se determinó aleatoriamente entre 1 y k. Se verificó que la lista no presentara periodicidad coincidente con el intervalo de selección.',
        refs: ['cochranSamp'] },

      { titulo: 'Muestreo estratificado', sub: 'Se divide la población y se muestrea en cada estrato', cat: 'Probabilístico',
        pills: [['Probabilístico', 'v'], ['Más preciso', 'v']],
        campos: [
          ['Procedimiento', 'La población se divide en estratos internamente homogéneos según una variable relevante (sexo, grupo de edad, nivel de atención, zona urbana o rural) y se muestrea de forma independiente dentro de cada uno.'],
          ['Ventaja', 'Mayor precisión que el aleatorio simple para el mismo tamaño, porque elimina la variabilidad entre estratos. Garantiza representación de estratos pequeños que el azar podría dejar fuera.'],
          ['Asignación proporcional o no proporcional', 'Proporcional: cada estrato aporta según su peso en la población. No proporcional: se sobremuestrean estratos pequeños para poder analizarlos, y entonces el análisis debe ponderarse obligatoriamente.'],
          ['Error frecuente', 'Sobremuestrear un estrato y luego analizar la muestra sin ponderación, como si fuera aleatoria simple. Eso distorsiona todas las estimaciones globales.'],
          ['Cómo se reporta', 'Variable de estratificación, número de estratos, tamaño por estrato, tipo de asignación y ponderaciones usadas en el análisis.']
        ],
        redaccion: 'Se empleó muestreo estratificado con asignación [proporcional o no proporcional], utilizando como variable de estratificación [variable], que generó [número] estratos. Dentro de cada estrato la selección fue aleatoria simple. [Si la asignación fue no proporcional:] Dado que la asignación no fue proporcional al tamaño de los estratos, el análisis incorporó ponderaciones inversas a la probabilidad de selección.',
        refs: ['cochranSamp', 'argimon'] },

      { titulo: 'Muestreo por conglomerados', sub: 'Se seleccionan grupos completos', cat: 'Probabilístico',
        pills: [['Probabilístico', 'v'], ['Efecto de diseño', 'r']],
        campos: [
          ['Procedimiento', 'Se seleccionan aleatoriamente conglomerados (aulas, manzanas, establecimientos, comunidades) y se estudia a todos sus integrantes, o a una submuestra de ellos en el muestreo por conglomerados en dos etapas.'],
          ['Cuándo se usa', 'Cuando no existe marco muestral de individuos pero sí de conglomerados, o cuando desplazarse a cada individuo sería inviable.'],
          ['Costo estadístico', 'Las personas de un conglomerado se parecen entre sí, de modo que la información efectiva es menor que el número de personas. El tamaño calculado debe multiplicarse por el efecto de diseño: 1 + (m − 1)·CCI.'],
          ['Error frecuente', 'Analizar los datos como si fueran de una muestra aleatoria simple. Produce intervalos de confianza demasiado estrechos.'],
          ['Cómo se reporta', 'Definición del conglomerado, número de conglomerados seleccionados, número de individuos por conglomerado, coeficiente de correlación intraconglomerado usado y método de análisis que lo incorpora.']
        ],
        redaccion: 'Se aplicó muestreo por conglomerados en [una o dos] etapas. La unidad de primera etapa fue [conglomerado], de la cual se seleccionaron [número] unidades mediante [procedimiento]. El tamaño de muestra incorporó un efecto de diseño de [valor], calculado con un coeficiente de correlación intraconglomerado de [valor] obtenido de [referencia]. El análisis consideró la estructura del diseño muestral mediante [modelos mixtos, ecuaciones de estimación generalizadas o estimadores de varianza con corrección por conglomerado].',
        refs: ['cochranSamp', 'donnerKlar'] },

      { titulo: 'Muestreo intencional o por criterio', sub: 'Selección deliberada por características', cat: 'No probabilístico',
        pills: [['No probabilístico', 'g'], ['Cualitativo', 'v']],
        campos: [
          ['Procedimiento', 'El investigador selecciona deliberadamente a los participantes que poseen las características que interesan: experiencia en el fenómeno, posición en la organización, pertenencia a un grupo específico.'],
          ['Variantes', 'Por criterio (todos los que cumplen una condición) · De máxima variación (se busca heterogeneidad deliberada) · De casos extremos · De casos típicos · Teórico (la muestra se va decidiendo según lo que el análisis va necesitando).'],
          ['Cuándo es el método correcto', 'En investigación cualitativa es el método de elección, no una concesión. Lo que se busca no es representatividad estadística sino poder informativo.'],
          ['Qué no permite', 'Generalización estadística ni cálculo de error de muestreo.'],
          ['Cómo se reporta', 'Los criterios de selección explícitos, la variación que se buscó asegurar y la razón por la que esos participantes pueden informar sobre el fenómeno.']
        ],
        redaccion: 'Los participantes se seleccionaron mediante muestreo intencional [por criterio, de máxima variación, teórico]. Los criterios de selección fueron [criterios], establecidos para asegurar variación en [dimensiones relevantes: experiencia, rol, antigüedad, escenario]. Esta estrategia corresponde al propósito del estudio, que no persigue representatividad estadística sino poder informativo respecto del fenómeno investigado.',
        refs: ['patton', 'malterud', 'charmaz'] },

      { titulo: 'Muestreo por conveniencia', sub: 'Los que están disponibles', cat: 'No probabilístico',
        pills: [['No probabilístico', 'r'], ['Validez externa limitada', 'r']],
        campos: [
          ['Procedimiento', 'Se incluye a quienes están accesibles en el momento y lugar de la recolección.'],
          ['Cuándo es admisible', 'En estudios exploratorios, en pilotos, en estudios de factibilidad y cuando no existe marco muestral alguno. Es admisible siempre que se declare como tal y se discuta su consecuencia.'],
          ['Qué no se puede hacer', 'Calcular el tamaño con una fórmula de población finita y presentarlo como si fuera probabilístico. Si eligió por conveniencia, no hay probabilidad de selección conocida y la corrección por población finita no tiene sentido. Esta combinación aparece en una proporción alta de tesis y es detectable de inmediato.'],
          ['Cómo fortalecer el estudio pese a ello', 'Comparar las características de la muestra obtenida con las de la población accesible, usando datos agregados disponibles, y declarar las diferencias. Eso permite al lector juzgar la transferibilidad.'],
          ['Cómo se reporta', 'Se declara explícitamente, se explica por qué no fue posible otro método y se discute en limitaciones con la dirección probable del sesgo.']
        ],
        redaccion: 'La selección se realizó mediante muestreo no probabilístico por conveniencia, al incluirse a los participantes que acudieron a [escenario] durante el periodo de recolección y aceptaron participar. Este procedimiento se adoptó porque [razón: no se disponía de un marco muestral de la población elegible / el acceso a los participantes estaba restringido al flujo de atención]. En consecuencia, las estimaciones no son generalizables a la población de referencia mediante inferencia estadística, limitación que se analiza en el apartado correspondiente. Para dimensionar su alcance, se compararon las características [sociodemográficas y clínicas] de la muestra con las de la población atendida en el periodo, según [fuente de datos agregados].',
        refs: ['hulley', 'argimon'] },

      { titulo: 'Muestreo en bola de nieve', sub: 'Los participantes refieren a otros', cat: 'No probabilístico',
        pills: [['No probabilístico', 'g'], ['Poblaciones ocultas', 't']],
        campos: [
          ['Procedimiento', 'Los primeros participantes identifican y refieren a otros que cumplen los criterios, y así sucesivamente en olas.'],
          ['Cuándo se usa', 'Poblaciones difíciles de alcanzar o sin marco muestral: personas en situación de calle, migrantes irregulares, usuarios de sustancias, poblaciones estigmatizadas.'],
          ['Limitación propia', 'La muestra queda concentrada en las redes sociales de los primeros participantes, lo que sobrerrepresenta a los más conectados.'],
          ['Variante con propiedades estadísticas', 'El muestreo dirigido por los participantes incorpora control del número de referencias por persona y registro del tamaño de la red, lo que permite ponderar y recuperar propiedades estadísticas aproximadas.'],
          ['Cómo se reporta', 'Número de semillas iniciales, cómo se eligieron, número de olas, número de referencias por participante.']
        ],
        redaccion: 'Se empleó muestreo en bola de nieve a partir de [número] participantes semilla, seleccionados mediante [procedimiento], cada uno de los cuales refirió a un máximo de [número] personas que cumplían los criterios de elegibilidad. El reclutamiento se extendió por [número] olas. Se registró el tamaño de la red social de cada participante con el fin de [ponderar las estimaciones o documentar la concentración del reclutamiento].',
        refs: ['patton'] },

      { titulo: 'Muestreo por cuotas', sub: 'Cupos fijados por estrato, llenados por conveniencia', cat: 'No probabilístico',
        pills: [['No probabilístico', 'g']],
        campos: [
          ['Procedimiento', 'Se fijan cupos según la distribución poblacional de ciertas variables y se llenan con quienes estén disponibles hasta completarlos.'],
          ['Qué logra y qué no', 'Logra que la distribución de las variables de cuota se parezca a la poblacional. No logra representatividad en todo lo demás, porque dentro de cada cuota la selección sigue siendo por conveniencia.'],
          ['Uso', 'Frecuente en encuestas de mercado y de opinión; en investigación en salud se usa cuando se necesita asegurar presencia de ciertos grupos sin marco muestral.'],
          ['Cómo se reporta', 'Variables de cuota, fuente de la distribución poblacional usada y procedimiento de llenado.']
        ],
        redaccion: 'Se aplicó muestreo por cuotas, fijando cupos según la distribución de [variables] en la población de referencia, obtenida de [fuente: censo, registro institucional]. Dentro de cada cuota la selección fue por conveniencia, lo que limita la representatividad a las variables empleadas para definir los cupos.',
        refs: ['cohenManion'] },

      { titulo: 'Censo o muestreo censal', sub: 'Todos los elegibles del periodo', cat: 'Probabilístico',
        pills: [['Sin error de muestreo', 'v']],
        campos: [
          ['Procedimiento', 'Se incluye a la totalidad de los elementos elegibles del periodo, sin seleccionar.'],
          ['Qué implica para el tamaño de muestra', 'No hay muestreo, de modo que no hay error de muestreo ni fórmula que aplicar. Lo que corresponde reportar es la <b>magnitud detectable</b>: con el número de casos disponibles y la potencia convencional, cuál es la diferencia mínima que el estudio puede detectar.'],
          ['Cuándo ocurre', 'Es el escenario habitual en estudios con registros institucionales completos de un periodo: se trabaja con todos los pacientes atendidos.'],
          ['Qué no hay que hacer', 'Aplicar una fórmula de tamaño de muestra para justificar un número que no se eligió. Si se incluyó a todos, el número está dado y lo que se justifica es la suficiencia, no la selección.']
        ],
        redaccion: 'No se realizó muestreo: se incluyó la totalidad de los [unidades] elegibles atendidos en [escenario] durante [periodo], con un total de [n] registros. Dado que se trabajó con el universo disponible, no corresponde el cálculo de un tamaño de muestra ni de error de muestreo. En su lugar se estimó la magnitud mínima detectable con ese número de observaciones: con un nivel de significación bilateral de 0,05 y una potencia del 80 %, el estudio permite detectar [diferencia mínima detectable], lo que se considera [suficiente o insuficiente] respecto de la magnitud clínicamente relevante de [valor].',
        refs: ['rothman', 'strobeExp'] }
    ]},

    { t: 'h2', x: 'Generador: sección de población, elegibilidad y muestreo' },
    { t: 'gen', gen: {
      id: 'genpob',
      titulo: 'Población, criterios de elegibilidad y muestreo',
      nota: 'Produce los párrafos completos de este apartado de Métodos, con la justificación del método de muestreo incorporada.',
      campos: [
        { id: 'diana', lb: 'Población diana', ancho: 2, ph: 'adultos de 18 a 79 años con enfermedad renal crónica estadio 3 y diabetes mellitus tipo 2' },
        { id: 'accesible', lb: 'Población accesible', ancho: 2, ph: 'los pacientes con esas características atendidos en los consultorios de nefrología de dos hospitales del seguro social de Lambayeque' },
        { id: 'periodo', lb: 'Periodo', ph: 'enero de 2023 a diciembre de 2025' },
        { id: 'unidad', lb: 'Unidad de observación', ph: 'el paciente' },
        { id: 'inclusion', lb: 'Criterios de inclusión', t: 'textarea', ancho: 2, rows: 4,
          ph: 'edad de 18 a 79 años cumplidos a la fecha índice; tasa de filtración glomerular estimada entre 30 y 59 mL/min/1,73 m² por CKD-EPI 2021 en dos mediciones separadas por 90 días o más; al menos dos controles ambulatorios registrados en el periodo' },
        { id: 'exclusion', lb: 'Criterios de exclusión', t: 'textarea', ancho: 2, rows: 3,
          ph: 'terapia de reemplazo renal iniciada antes de la fecha índice; trasplante renal previo; embarazo documentado durante el seguimiento' },
        { id: 'indice', lb: 'Fecha índice', ancho: 2, ph: 'la fecha de la primera consulta de nefrología registrada dentro del periodo de estudio' },
        { id: 'metodo', lb: 'Método de muestreo', t: 'select', ancho: 2, ops: [
          ['aleatorio simple', 'Aleatorio simple',
           'Se eligió el muestreo aleatorio simple porque se disponía de un marco muestral completo de la población elegible, lo que permite que todos los elementos tengan la misma probabilidad conocida de selección y que el error de muestreo sea estimable'],
          ['sistemático', 'Sistemático',
           'Se eligió el muestreo sistemático porque la población elegible se encontraba ordenada en un listado continuo y este procedimiento permite una selección probabilística operativamente más simple; se verificó que el listado no presentara periodicidad coincidente con el intervalo de selección'],
          ['estratificado', 'Estratificado',
           'Se eligió el muestreo estratificado porque la población presenta subgrupos internamente homogéneos cuya representación debía garantizarse, lo que además incrementa la precisión de las estimaciones respecto del muestreo aleatorio simple del mismo tamaño'],
          ['por conglomerados', 'Por conglomerados',
           'Se eligió el muestreo por conglomerados porque no se disponía de un marco muestral de individuos pero sí de las unidades agrupadoras, y porque el acceso individual a los participantes dispersos resultaba inviable; en consecuencia, el tamaño de muestra incorporó el efecto de diseño correspondiente y el análisis respetó la estructura jerárquica de los datos'],
          ['intencional', 'Intencional o por criterio',
           'Se eligió el muestreo intencional porque el estudio no persigue representatividad estadística sino poder informativo respecto del fenómeno investigado, de modo que los participantes se seleccionaron por poseer la experiencia y las características que permiten informar sobre él'],
          ['por conveniencia', 'Por conveniencia',
           'Se recurrió al muestreo no probabilístico por conveniencia porque no se disponía de un marco muestral de la población elegible y el acceso a los participantes estaba determinado por el flujo de atención del servicio; en consecuencia, las estimaciones no son generalizables mediante inferencia estadística y esta limitación se analiza en el apartado correspondiente'],
          ['censal', 'Censal: todos los elegibles',
           'No se realizó muestreo porque se incluyó la totalidad de los elementos elegibles del periodo; al trabajar con el universo disponible no corresponde el cálculo de un tamaño de muestra ni la estimación de un error de muestreo, por lo que se reporta en su lugar la magnitud mínima detectable con el número de observaciones disponibles']
        ]},
        { id: 'fuente', lb: 'Fuente de los datos', ancho: 2, ph: 'la historia clínica electrónica y el sistema de laboratorio institucional' },
        { id: 'n', lb: 'Tamaño final obtenido', ph: '412' },
        { id: 'perdidas', lb: 'Pérdidas y exclusiones posteriores', ancho: 2,
          ph: '38 registros excluidos por ausencia de creatinina basal y 21 por pérdida de seguimiento antes de los 6 meses' }
      ],
      salida: [
        'Población y muestra. La población diana estuvo conformada por {{diana}}. La población accesible correspondió a {{accesible}}, durante el periodo de {{periodo}}. La unidad de observación fue {{unidad}}.',
        'Criterios de elegibilidad. Se incluyeron participantes que cumplieran los siguientes criterios: {{inclusion}}. Se excluyeron aquellos que presentaran: {{exclusion}}. Se definió como fecha índice {{indice}}, a partir de la cual se contabilizó el seguimiento; toda la información de exposición correspondió a un momento anterior o igual a dicha fecha, con el fin de evitar el sesgo de inmortalidad temporal.',
        'Procedimiento de muestreo. La selección se realizó mediante muestreo {{metodo}}. {{metodo__j}}.',
        'Los datos se obtuvieron de {{fuente}}. El número final de participantes incluidos en el análisis fue de {{n}}, luego de {{perdidas}}. El flujo completo de participantes, desde los elegibles identificados hasta los efectivamente analizados, se presenta en la Figura 1.'
      ]
    }},

    { t: 'quiz', id: 'q-pob', x: [
      { q: 'Un estudio declara muestreo por conveniencia y calcula el tamaño con la fórmula de poblaciones finitas. ¿Qué observación corresponde?',
        ops: ['Es correcto si se conoce N', 'Es incompatible: la corrección por población finita supone selección aleatoria de una población definida', 'Falta aplicar además la corrección por no respuesta', 'Debió usar muestreo estratificado'],
        ok: 1, fb: 'La corrección por población finita se deriva del muestreo aleatorio de una población de tamaño conocido. Si la selección fue por conveniencia, no hay probabilidad de selección conocida y la corrección pierde sentido. Lo correcto es declarar el muestreo por conveniencia, justificarlo, y reportar la magnitud detectable con el número obtenido.' },
      { q: 'En un estudio con registros, la exposición se define como «haber recibido el fármaco en algún momento del seguimiento». ¿Qué problema introduce?',
        ops: ['Sesgo de recuerdo', 'Sesgo de inmortalidad temporal', 'Sesgo de Berkson', 'Falacia ecológica'],
        ok: 1, fb: 'Para recibir el fármaco en algún momento del seguimiento, el participante tuvo que sobrevivir hasta ese momento. El grupo expuesto queda compuesto por sobrevivientes y aparece con mejor desenlace por construcción. Se evita definiendo la exposición únicamente con información disponible a la fecha índice.' },
      { q: '¿Cuál de estos es un criterio de exclusión correctamente formulado, dado que la inclusión pide adultos con diabetes tipo 2?',
        ops: ['Pacientes menores de 18 años', 'Pacientes sin diabetes tipo 2', 'Pacientes con historia clínica incompleta', 'Pacientes en tratamiento con corticoides sistémicos a dosis mayores de 20 mg de prednisona diarios durante más de 14 días previos a la fecha índice'],
        ok: 3, fb: 'Las dos primeras son negaciones de los criterios de inclusión y no excluyen a nadie nuevo. La tercera es peligrosa: la completitud de la historia puede asociarse al desenlace, de modo que excluir por ella introduce sesgo de selección; corresponde declararla como dato faltante. La cuarta excluye a alguien que cumpliría todos los criterios de inclusión pero cuya condición interfiere con el desenlace, y está operacionalizada con fármaco, dosis, duración y ventana temporal.' }
    ]}
  ],

  docente: {
    resumen: 'Sesión de 90 minutos. Producto: los cuatro escalones poblacionales y los criterios de elegibilidad de cada estudiante, redactados de forma operativa.',
    objetivos: [
      'Distinguir población diana, accesible, elegible y muestra analizada, y lo que se pierde en cada escalón.',
      'Redactar criterios de elegibilidad operacionales que dos personas apliquen igual.',
      'Elegir y justificar el método de muestreo, y reconocer la incompatibilidad entre conveniencia y fórmulas probabilísticas.',
      'Definir la fecha índice y comprender el sesgo de inmortalidad temporal.'
    ],
    pizarra: [
      { t: '¿Sobre quiénes quiere concluir y a quiénes puede acceder realmente?', sm: 'La distancia entre ambas respuestas es la validez externa del estudio.' },
      { t: 'Dé a dos compañeros sus criterios y una historia clínica. ¿Coinciden en incluir o excluir?', sm: 'Prueba operativa de calidad de los criterios. Si discrepan, el criterio está mal escrito.' },
      { t: '¿Cuál es su fecha índice?', sm: 'Casi nadie la ha definido. Es la puerta de entrada del sesgo de inmortalidad temporal.' },
      { t: 'Eligió por conveniencia. ¿Qué sentido tiene entonces la fórmula de población finita?', sm: 'Ninguno. Lleve a la clase a reconocer la incompatibilidad y a proponer qué reportar en su lugar.' },
      { t: '¿Quiénes quedaron fuera de su muestra y en qué se diferencian de los que entraron?', sm: 'Esta pregunta produce el párrafo de limitaciones sobre sesgo de selección.' }
    ],
    actividad: {
      titulo: 'Taller de criterios operacionales',
      minutos: 25,
      consigna: 'Cada estudiante escribe sus criterios de inclusión y exclusión. Se intercambian con otro grupo junto con tres descripciones de casos preparadas por el docente, diseñadas para caer en zonas ambiguas. Cada grupo aplica los criterios ajenos y decide incluir o excluir. Se comparan las decisiones con las del autor de los criterios. Cada discrepancia se corrige reescribiendo el criterio. El entregable es la versión corregida con el registro de qué ambigüedad resolvió cada cambio.'
    },
    errores: {
      titulo: 'Apartado de población con fallas',
      texto: 'La población estuvo conformada por 200 pacientes del hospital. La muestra fue de 132 pacientes, calculada con la fórmula para poblaciones finitas con un nivel de confianza del 95 % y un error del 5 %, seleccionados por muestreo no probabilístico por conveniencia. Criterios de inclusión: pacientes mayores de 18 años, de ambos sexos, que acepten participar y cuenten con historia clínica completa. Criterios de exclusión: pacientes menores de 18 años y pacientes que no acepten participar.',
      fallas: [
        'Confunde población con el número de pacientes atendidos: la población se define por características, no por un número.',
        'Calcula con fórmula probabilística y declara selección por conveniencia: las dos cosas son incompatibles.',
        '«Que acepten participar» es consentimiento informado, no criterio de elegibilidad; va en el apartado de ética.',
        '«Historia clínica completa» como criterio de inclusión introduce sesgo de selección: la completitud puede asociarse al desenlace.',
        'Los criterios de exclusión son la negación de los de inclusión y no excluyen a nadie nuevo.',
        '«De ambos sexos» no es un criterio: no restringe nada.',
        'No se declara el periodo, la fuente de datos, la fecha índice ni el flujo de participantes.'
      ]
    },
    rubrica: [
      ['Los cuatro niveles poblacionales están diferenciados', 4],
      ['Criterios de inclusión operacionales con instrumento y umbral', 4],
      ['Criterios de exclusión que excluyen a alguien nuevo', 4],
      ['Fecha índice definida y exposición anterior a ella', 4],
      ['Método de muestreo coherente con el cálculo de tamaño', 4],
      ['Flujo de participantes y pérdidas reportados', 4]
    ]
  }
});

M({
  id: 'muestra', k: 'M07', grupo: 'Métodos',
  navTitulo: 'Tamaño de muestra: fórmulas y calculadoras',
  titulo: 'Tamaño de muestra: de la hipótesis a la fórmula, y de la fórmula al texto',
  lede: 'Veinte escenarios de cálculo, cada uno con el fundamento de lo que se está dimensionando, la fórmula ' +
        'desplegada con cada término explicado, la cita exacta de su fuente, la calculadora, y el párrafo ' +
        'redactado listo para pegar en sus Métodos.',
  pills: [['20 escenarios', 'g'], ['Fórmula y cita exacta', 't'], ['Texto para Métodos', 'v'],
          ['Tablas de sensibilidad', 't']],
  bloques: [

    { t: 'h2', x: 'Qué se dimensiona en realidad' },
    { t: 'read', x: [
      'Calcular un tamaño de muestra no es aplicar una fórmula: es declarar por escrito qué diferencia le importa ' +
      'encontrar y cuánto riesgo de equivocarse está dispuesto a aceptar. La fórmula es la consecuencia aritmética ' +
      'de esas dos decisiones, y por eso un número sin fórmula ni parámetros justificados no significa nada.',
      'Hay dos lógicas distintas y conviene no confundirlas. Cuando el objetivo es <b>estimar</b> un parámetro ' +
      '(una prevalencia, una media, un coeficiente de fiabilidad), lo que se dimensiona es la precisión: qué tan ' +
      'estrecho se quiere el intervalo de confianza. No hay potencia porque no hay hipótesis que contrastar. ' +
      'Cuando el objetivo es <b>contrastar</b> (una diferencia entre grupos, una asociación), lo que se dimensiona ' +
      'es la potencia: la probabilidad de detectar la diferencia si realmente existe.',
      'Los cuatro ingredientes de cualquier cálculo de potencia son siempre los mismos. El nivel de significación ' +
      'α, que es el riesgo de declarar una diferencia que no existe. La potencia 1 − β, que es la probabilidad de ' +
      'detectar la que sí existe. La variabilidad del desenlace. Y la magnitud mínima de interés, que es el único ' +
      'de los cuatro que no tiene convención y debe justificarse clínicamente en cada estudio.'
    ]},
    { t: 'box', k: 'warn', h: 'El error que invierte la lógica', x:
      'La secuencia correcta va de la clínica al número: se decide qué diferencia importa y de ahí sale el tamaño. ' +
      'La secuencia que aparece en muchos trabajos va al revés: se mira cuántos pacientes hay disponibles y se ' +
      'ajusta la «magnitud esperada» hasta que el número calce. Eso produce estudios que están formalmente ' +
      'justificados y materialmente diseñados para no encontrar nada, o para encontrar solo efectos ' +
      'inverosímilmente grandes. Cuando el tamaño disponible no alcanza, las tres salidas honestas son: ampliar ' +
      'el periodo o los centros, cambiar a un desenlace más frecuente o más sensible, o declarar el estudio como ' +
      'exploratorio y reportar la magnitud mínima detectable.' },
    { t: 'box', k: 'mean', h: 'Qué reportar siempre, además del número', x:
      '<ol style="margin:0;padding-left:20px">' +
      '<li>La <b>hipótesis</b> para la cual se dimensionó, que debe ser la principal y no una secundaria.</li>' +
      '<li>El <b>escenario de cálculo</b> y su <b>fuente bibliográfica exacta</b>.</li>' +
      '<li>Cada <b>parámetro</b> con el valor usado y la referencia de donde salió.</li>' +
      '<li>La <b>magnitud mínima de interés</b> y su justificación clínica, no estadística.</li>' +
      '<li>Los <b>ajustes</b> aplicados: población finita, no respuesta, pérdidas, efecto de diseño.</li>' +
      '<li>El <b>software</b> usado y su versión, si el cálculo no se hizo a mano.</li></ol>' },
    { t: 'ref', ids: ['hulley', 'woodward', 'machin', 'chow'] },

    { t: 'h2', x: 'Qué fórmula corresponde a su estudio' },
    { t: 'tabla', head: ['Si su objetivo es…', 'Escenario', 'Calculadora', 'Fuente'], rows: [
      ['Estimar una prevalencia o proporción', 'Precisión de una proporción', 'SS-1', 'Lwanga y Lemeshow 1991, §1'],
      ['Estimar una media', 'Precisión de una media', 'SS-2', 'Lwanga y Lemeshow 1991, §2'],
      ['Ajustar un número ya calculado', 'Población finita, no respuesta y pérdidas', 'SS-3', 'Cochran 1977, cap. 4'],
      ['Comparar la proporción del desenlace entre dos grupos', 'Dos proporciones independientes', 'SS-4', 'Fleiss, Levin y Paik 2003, cap. 4'],
      ['Comparar el promedio del desenlace entre dos grupos', 'Dos medias independientes', 'SS-5', 'Woodward 2014, §8.4'],
      ['Estimar una razón de momios en casos y controles', 'Casos y controles con k controles por caso', 'SS-6', 'Schlesselman 1982, cap. 6'],
      ['Lo mismo con apareamiento', 'Pares discordantes', 'SS-6b', 'Connor 1987; Dupont 1988'],
      ['Estimar un riesgo relativo en una cohorte', 'Cohortes con riesgo relativo', 'SS-7', 'Lwanga y Lemeshow 1991, §8'],
      ['Comparar tasas con seguimiento desigual', 'Dos tasas de incidencia', 'SS-8', 'Machin et al. 2018'],
      ['Estimar un coeficiente de correlación', 'Correlación con transformación de Fisher', 'SS-9', 'Hulley et al. 2013, cap. 6'],
      ['Evaluar sensibilidad y especificidad', 'Exactitud diagnóstica con prevalencia', 'SS-10', 'Buderer 1996'],
      ['Evaluar el área bajo la curva', 'Área ROC', 'SS-10b', 'Hanley y McNeil 1982; Obuchowski 1998'],
      ['Demostrar que no es peor que el estándar', 'No inferioridad', 'SS-11', 'Julious 2010, cap. 7'],
      ['Demostrar que son equivalentes', 'Equivalencia por dos contrastes de una cola', 'SS-11b', 'Julious 2010, cap. 6'],
      ['Comparar tiempo hasta un evento', 'Supervivencia: eventos y participantes', 'SS-12', 'Schoenfeld 1983; Freedman 1982'],
      ['Aleatorizar o muestrear por grupos', 'Efecto de diseño por conglomerados', 'SS-13', 'Donner y Klar 2000, cap. 5'],
      ['Medir al mismo sujeto dos veces', 'Diseño cruzado y medidas repetidas', 'SS-13b', 'Julious 2010, cap. 5'],
      ['Ajustar un modelo logístico o de Cox', 'Eventos por variable', 'SS-14', 'Peduzzi et al. 1996'],
      ['Desarrollar un modelo de predicción', 'Criterios de Riley', 'SS-15', 'Riley et al. 2019, 2020'],
      ['Ajustar una regresión lineal múltiple', 'f² de Cohen y reglas de Green', 'SS-16', 'Cohen 1988; Green 1991'],
      ['Evaluar concordancia o fiabilidad', 'Coeficiente intraclase y kappa por precisión', 'SS-17', 'Bonett 2002; Koo y Li 2016'],
      ['Validar una escala', 'Participantes por ítem y mínimos absolutos', 'SS-18', 'Boateng et al. 2018'],
      ['Comparar su población con un estándar', 'Una proporción o media frente a referencia', 'SS-19', 'Lwanga y Lemeshow 1991, §3 y §4'],
      ['Hacer entrevistas o grupos focales', 'Poder informativo y suficiencia', 'SS-20', 'Malterud et al. 2016'],
      ['Convocar un panel de expertos', 'Delphi y validez de contenido', 'SS-21', 'Hsu y Sandford 2007; Diamond et al. 2014']
    ], nota: 'Si su estudio tiene un desenlace principal y varios secundarios, dimensione para el principal y declare que los secundarios son exploratorios.' },

    { t: 'h2', x: 'Calculadoras' },
    { t: 'tool', id: 'muestra' },

    { t: 'h2', x: 'Lo que hay que decidir antes de abrir la calculadora' },
    { t: 'pasos', x: [
      { n: 1, titulo: 'Identificar la hipótesis principal y una sola', x: [
        { t: 'p', x: 'Si su estudio tiene cinco desenlaces, no se dimensiona cinco veces y se toma el mayor sin más: se decide cuál es el principal, se dimensiona para él, y los demás se declaran secundarios o exploratorios. Un estudio con cinco desenlaces coprimarios necesita además corrección por multiplicidad, lo que aumenta el tamaño.' },
        { t: 'box', k: 'mean', h: 'Qué significa', x: 'La hipótesis principal es aquella cuyo resultado determina la conclusión del estudio. Si usted no puede decir cuál es, el problema no es el tamaño de muestra sino la pregunta.' }
      ]},
      { n: 2, titulo: 'Fijar la magnitud mínima de interés con criterio clínico', x: [
        { t: 'p', x: 'Esta es la decisión que distingue un protocolo serio. Las fuentes legítimas son: la diferencia mínima clínicamente importante publicada para el instrumento, el umbral de decisión terapéutica de una guía, la magnitud del efecto del tratamiento estándar, o el consenso de los clínicos del servicio registrado por escrito.' },
        { t: 'box', k: 'warn', h: 'Lo que no es una fuente legítima', x: 'El efecto observado en un estudio piloto pequeño (los pilotos sobreestiman sistemáticamente), el efecto del estudio más favorable que encontró en la literatura, y el valor que hace que el número calce con los pacientes disponibles.' }
      ]},
      { n: 3, titulo: 'Conseguir el parámetro de variabilidad o de frecuencia basal', x: [
        { t: 'p', x: 'Para desenlaces binarios, la proporción en el grupo de referencia. Para numéricos, la desviación estándar. Para supervivencia, la supervivencia esperada al término del seguimiento. Para conglomerados, el coeficiente de correlación intraconglomerado.' },
        { t: 'p', x: 'El orden de preferencia de las fuentes es: registros de su propia institución en el mismo periodo, estudio en población comparable del mismo país, revisión sistemática del tema, y en último lugar un estudio aislado en otra población. Declare cuál usó.' }
      ]},
      { n: 4, titulo: 'Elegir α, potencia y colas, y justificar cualquier desviación de lo convencional', x: [
        { t: 'p', x: 'Las convenciones son α de 0,05 bilateral y potencia del 80 %. Usar una cola requiere justificación explícita: solo es defendible cuando un efecto en la dirección contraria sería clínicamente irrelevante o imposible, lo que casi nunca ocurre. Usar potencia del 90 % es lo habitual en ensayos de registro y cuando el estudio es irrepetible.' }
      ]},
      { n: 5, titulo: 'Aplicar los ajustes del escenario real', x: [
        { t: 'p', x: 'Población finita si la población es pequeña y el muestreo probabilístico. No respuesta si hay que invitar. Pérdidas si hay seguimiento. Efecto de diseño si hay conglomerados. Multiplicidad si hay varios desenlaces coprimarios o comparaciones múltiples planeadas.' }
      ]},
      { n: 6, titulo: 'Verificar el piso del modelo multivariado', x: [
        { t: 'p', x: 'Si el análisis principal es un modelo con ajuste por confusores, calcule también los eventos por variable (SS-14). Es frecuente que el tamaño que exige la hipótesis sea menor que el que exige el modelo. Entonces manda el modelo, y hay que reportar los dos cálculos.' }
      ]},
      { n: 7, titulo: 'Escribir el párrafo con la cita de la fórmula', x: [
        { t: 'p', x: 'Cada calculadora de este módulo produce el párrafo con los números ya sustituidos y la cita de la fuente. Revise los corchetes que queden: son los lugares donde debe poner su propia referencia y su propia justificación clínica, que ninguna herramienta puede inventar por usted.' }
      ]}
    ]},

    { t: 'h2', x: 'Qué hacer cuando el número no alcanza' },
    { t: 'read', x: [
      'Es la situación más común en trabajos de iniciación y de posgrado. El cálculo exige 480 participantes y el ' +
      'servicio atiende 160 en el periodo disponible. Hay cuatro respuestas metodológicamente aceptables y una ' +
      'que no lo es.'
    ]},
    { t: 'tabla', head: ['Salida', 'En qué consiste', 'Qué hay que escribir'], rows: [
      ['Ampliar el marco', 'Extender el periodo de reclutamiento, incluir otros centros, ampliar criterios de elegibilidad sin alterar la pregunta.',
       'Se declara el periodo y los centros efectivos, y se evalúa la heterogeneidad entre centros en el análisis.'],
      ['Cambiar el desenlace', 'Elegir un desenlace más frecuente, o uno numérico en lugar de binario, o un desenlace compuesto preespecificado.',
       'Se justifica que el nuevo desenlace sigue respondiendo la pregunta y se declara si es compuesto, con sus componentes.'],
      ['Cambiar el diseño', 'Pasar de cohorte a casos y controles si el desenlace es raro, o a un diseño con medición repetida si el desenlace es reversible.',
       'Se declara el diseño y se reconoce qué medida de efecto se pierde con el cambio.'],
      ['Declararlo exploratorio', 'Mantener el estudio, renunciar al contraste de hipótesis y reportar estimaciones con intervalos de confianza, más la magnitud mínima detectable.',
       'Se reporta la magnitud detectable con el n disponible y se declara que el estudio no tiene potencia para descartar efectos menores.'],
      ['<span style="color:var(--red)">Lo que no es aceptable</span>', 'Ajustar los parámetros del cálculo hasta que el número calce, o presentar un cálculo de potencia a posteriori sobre el efecto observado.',
       'La potencia calculada después con el efecto observado no aporta información: es una función del valor p que ya se reportó.']
    ]},
    { t: 'ref', ids: ['greenlandP', 'wassersteinP'], nota: 'Greenland y colaboradores explican por qué la potencia a posteriori sobre el efecto observado es vacía.' },

    { t: 'quiz', id: 'q-mue', x: [
      { q: 'En un estudio de prevalencia, ¿qué se dimensiona?',
        ops: ['La potencia para detectar diferencias entre subgrupos', 'La precisión del intervalo de confianza de la proporción', 'El número de eventos por variable', 'El efecto de diseño'],
        ok: 1, fb: 'No hay hipótesis que contrastar, de modo que no hay potencia. Lo que se dimensiona es la amplitud del intervalo de confianza alrededor de la proporción estimada. Si después se comparan subgrupos, ese análisis es secundario y puede carecer de potencia: hay que declararlo.' },
      { q: 'Un ensayo necesita 300 participantes por brazo según el cálculo individual. Se aleatorizan servicios de 40 pacientes cada uno, con un coeficiente intraconglomerado de 0,04. ¿Cuántos pacientes por brazo se requieren?',
        ops: ['300', 'Alrededor de 468', 'Alrededor de 780', '1200'],
        ok: 1, fb: 'El efecto de diseño es 1 + (40 − 1) × 0,04 = 2,56, lo que da 768 por brazo. La opción correcta es 780 como aproximación al redondeo por conglomerados completos: se necesitan 20 servicios de 40 pacientes por brazo. El punto que importa es que el requerimiento se multiplica por más de dos y medio, y que esto se omite con frecuencia.' },
      { q: 'Una cohorte reúne 95 eventos y el modelo previsto tiene 14 grados de libertad. ¿Qué corresponde hacer?',
        ops: ['Ajustar el modelo completo: el tamaño total es grande', 'Reducir el modelo con criterio causal previo, usar puntaje de propensión o regresión penalizada', 'Seleccionar variables por su significación univariada', 'Reportar el modelo completo y advertir en limitaciones'],
        ok: 1, fb: 'Con 95 eventos y 14 grados de libertad hay menos de 7 eventos por variable. Las salidas legítimas son reducir el modelo a los confusores identificados como mínimos suficientes en el grafo causal, resumir el ajuste en un puntaje de propensión, o aplicar regresión penalizada. Seleccionar por significación univariada es justamente lo que no se debe hacer, porque el gasto de información ocurre al mirar las variables.' },
      { q: 'Un ensayo de no inferioridad con margen de 10 puntos no alcanzó a reclutar y el autor propone ampliar el margen a 15 puntos para que el tamaño calce. ¿Qué observación corresponde?',
        ops: ['Es aceptable si se justifica', 'No es aceptable: el margen debe fijarse por criterio clínico antes del estudio y consta en el protocolo registrado', 'Es aceptable si se reporta en limitaciones', 'Depende de la potencia alcanzada'],
        ok: 1, fb: 'El margen de no inferioridad es la decisión que define la conclusión del ensayo. Ampliarlo después para acomodar el reclutamiento convierte el estudio en un instrumento para declarar no inferioridades que no lo son. El margen consta en el protocolo registrado y no se modifica por razones logísticas.' }
    ]}
  ],

  docente: {
    resumen: 'Sesión de 120 minutos con calculadora abierta. Producto: el párrafo de tamaño de muestra de cada estudiante, con fórmula citada y parámetros referenciados.',
    objetivos: [
      'Distinguir dimensionar por precisión de dimensionar por potencia.',
      'Identificar la fórmula que corresponde al diseño y al tipo de desenlace.',
      'Justificar la magnitud mínima de interés con criterio clínico y no estadístico.',
      'Aplicar los ajustes por población finita, no respuesta, pérdidas y efecto de diseño.',
      'Verificar el piso de eventos por variable del modelo multivariado.',
      'Redactar el párrafo con la cita exacta de la fórmula empleada.'
    ],
    pizarra: [
      { t: '¿Cuánta diferencia tendría que haber para que usted cambie su conducta clínica?', sm: 'Esa es la magnitud mínima de interés. Es la pregunta clave y casi nadie la trae pensada.' },
      { t: 'Su estudio es de prevalencia. ¿Qué potencia tiene?', sm: 'Pregunta trampa. No tiene: no hay hipótesis. Lo que tiene es precisión.' },
      { t: 'Aleatorizó servicios completos. ¿Por cuánto hay que multiplicar su tamaño?', sm: 'Por el efecto de diseño. Pídales que lo calculen en voz alta con el CCI del campo.' },
      { t: '¿De dónde salió la desviación estándar que usó?', sm: 'Si la respuesta es «de un artículo», pregunte en qué población y con qué instrumento.' },
      { t: 'Le salieron 480 y tiene 160 pacientes. ¿Qué hace?', sm: 'Las cuatro salidas honestas. Insista en que ajustar los parámetros hasta que calce no está entre ellas.' },
      { t: '¿Cuántos eventos espera y cuántas variables tiene su modelo?', sm: 'El cociente es el piso que casi nadie verifica.' }
    ],
    actividad: {
      titulo: 'Cálculo cruzado con auditoría',
      minutos: 35,
      consigna: 'Cada estudiante calcula el tamaño de su propio estudio con la calculadora del módulo y entrega una ficha con: hipótesis dimensionada, escenario elegido, cada parámetro con su fuente, resultado, ajustes aplicados y párrafo redactado. Luego intercambia la ficha con un compañero, que actúa como revisor y debe responder por escrito tres preguntas: ¿la fórmula corresponde al diseño?, ¿cada parámetro tiene una fuente verificable?, ¿la magnitud mínima de interés está justificada clínicamente o se eligió para que el número calzara? Se discuten en plenario solo los casos con discrepancia.'
    },
    errores: {
      titulo: 'Párrafo de tamaño de muestra con siete fallas',
      texto: 'El tamaño de muestra se determinó mediante la fórmula estadística para poblaciones finitas, obteniéndose una muestra de 196 pacientes con un nivel de confianza del 95 % y un margen de error del 5 %, considerando una proporción del 50 %. La muestra se seleccionó por conveniencia. El estudio comparó la mortalidad entre pacientes que recibieron y no recibieron el tratamiento, mediante regresión logística multivariada ajustada por 12 variables.',
      fallas: [
        'La fórmula de estimación de una proporción dimensiona precisión, no la potencia para comparar dos grupos: para el objetivo declarado corresponde la fórmula de dos proporciones.',
        'Usar P = 0,50 «porque no hay información» cuando el desenlace es mortalidad, cuya frecuencia está documentada, es renunciar a buscar el parámetro correcto.',
        'La corrección por población finita es incompatible con el muestreo por conveniencia declarado en la oración siguiente.',
        'No se declara ninguna magnitud mínima de interés: sin ella no hay nada que dimensionar para una comparación.',
        'No se reporta la potencia, que es imprescindible en un cálculo de contraste.',
        'Con 196 pacientes y mortalidad como desenlace, los eventos esperados no sostienen un modelo de 12 variables: faltan los eventos por variable.',
        'No se cita la fuente de la fórmula ni la referencia de ningún parámetro.'
      ]
    },
    rubrica: [
      ['La hipótesis dimensionada es la principal y está nombrada', 4],
      ['El escenario de cálculo corresponde al diseño y al desenlace', 4],
      ['Cada parámetro tiene su valor y su fuente verificable', 4],
      ['La magnitud mínima de interés está justificada clínicamente', 4],
      ['Los ajustes del escenario real están aplicados y declarados', 4],
      ['Se verificó el piso de eventos por variable del modelo', 4],
      ['El párrafo cita la fuente de la fórmula', 4]
    ]
  }
});
