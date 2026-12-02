/* ============================================================
   M08 · INSTRUMENTOS DE MEDICIÓN
   Propiedades psicométricas, licencia y catálogo de referencia
   ============================================================ */

M({
  id: 'instrumentos', k: 'M08', grupo: 'Métodos',
  navTitulo: 'Instrumentos y medición',
  titulo: 'Instrumentos de medición: propiedades, licencia y cómo se declaran en Métodos',
  lede: 'Un instrumento no es un cuestionario: es un procedimiento de medición con propiedades demostradas en ' +
        'una población concreta. Elegirlo bien resuelve media sección de Métodos; elegirlo mal no se arregla con ' +
        'ninguna estadística.',
  pills: [['Propiedades de medición', 't'], ['Catálogo con licencia y puntos de corte', 'g'],
          ['Adaptación transcultural', 't'], ['Generador de la sección', 'v']],
  bloques: [

    { t: 'h2', x: 'Las propiedades que hay que declarar, y lo que cada una significa' },
    { t: 'read', x: [
      'La taxonomía COSMIN ordena las propiedades de medición en tres dominios: fiabilidad, validez y ' +
      'sensibilidad al cambio. Declarar un instrumento sin referirse a ellas equivale a declarar un fármaco sin ' +
      'la dosis.',
      'El error más extendido en los trabajos de iniciación es reducir todo a un número: el alfa de Cronbach. ' +
      'El alfa es un coeficiente de consistencia interna, crece con el número de ítems y no dice nada sobre si ' +
      'el instrumento mide lo que pretende medir. Un instrumento puede tener alfa de 0,93 y estar midiendo un ' +
      'constructo distinto del declarado.'
    ]},
    { t: 'tabla', head: ['Dominio', 'Propiedad', 'Qué responde', 'Cómo se evalúa', 'Valores de referencia'], rows: [
      ['Fiabilidad', 'Consistencia interna',
       '¿Los ítems miden lo mismo entre sí?',
       'Alfa de Cronbach y omega de McDonald, por dimensión y no solo para el total; correlaciones ítem-total corregidas',
       'Alfa entre 0,70 y 0,95. Por encima de 0,95 sugiere redundancia de ítems; por debajo de 0,70, heterogeneidad'],
      ['Fiabilidad', 'Fiabilidad test-retest',
       '¿Da el mismo resultado en dos momentos si el constructo no cambió?',
       'Coeficiente de correlación intraclase en una submuestra reevaluada; intervalo de 2 a 4 semanas',
       'Coeficiente mayor de 0,70 como mínimo; mayor de 0,90 si se usa para decisiones individuales'],
      ['Fiabilidad', 'Fiabilidad entre observadores',
       '¿Dos evaluadores obtienen el mismo resultado?',
       'Coeficiente de correlación intraclase para numéricas; kappa o kappa ponderado para categóricas',
       'Escala de Landis y Koch para kappa; umbrales de Koo y Li para el coeficiente intraclase'],
      ['Fiabilidad', 'Error de medición',
       '¿Cuánto cambio es ruido y cuánto es cambio real?',
       'Error estándar de medición y cambio mínimo detectable',
       'El cambio mínimo detectable debe ser menor que la diferencia mínima clínicamente importante'],
      ['Validez', 'Validez de contenido',
       '¿Los ítems representan adecuadamente el constructo?',
       'Panel de 5 a 10 jueces expertos; índice de validez de contenido o coeficiente V de Aiken; prueba piloto cognitiva con participantes',
       'Índice de 1,00 con 5 jueces; 0,83 con 6 a 8; 0,78 con 9 o más'],
      ['Validez', 'Estructura interna',
       '¿Cuántas dimensiones tiene y cuáles?',
       'Análisis factorial exploratorio y confirmatorio; análisis de Rasch para instrumentos ordinales',
       'Cargas mayores de 0,40; en el confirmatorio, CFI y TLI mayores de 0,95, RMSEA menor de 0,08, SRMR menor de 0,08'],
      ['Validez', 'Validez de criterio',
       '¿Coincide con el estándar de referencia?',
       'Correlación con el criterio (concurrente) o capacidad de anticiparlo (predictiva); sensibilidad y especificidad frente a entrevista diagnóstica',
       'Depende del criterio; en tamizaje se reportan sensibilidad, especificidad y razones de verosimilitud por punto de corte'],
      ['Validez', 'Validez de constructo convergente y discriminante',
       '¿Se relaciona con lo que debería y no con lo que no debería?',
       'Correlaciones con instrumentos de constructos afines y distintos, con las magnitudes esperadas declaradas antes',
       'Las hipótesis psicométricas deben declararse a priori, con la dirección y la magnitud esperadas'],
      ['Validez', 'Invarianza de medición',
       '¿Funciona igual en los grupos que voy a comparar?',
       'Análisis factorial confirmatorio multigrupo en los niveles configural, métrico y escalar',
       'Cambio en CFI menor de 0,01 y en RMSEA menor de 0,015 entre niveles anidados'],
      ['Sensibilidad', 'Capacidad de respuesta al cambio',
       '¿Detecta el cambio cuando el constructo cambia?',
       'Tamaño del efecto del cambio en grupos que cambiaron frente a los que no; correlación entre cambios',
       'Se interpreta junto con la diferencia mínima clínicamente importante']
    ]},
    { t: 'box', k: 'mean', h: 'El dato que casi nadie reporta y que debería', x:
      'La <b>diferencia mínima clínicamente importante</b> del instrumento. Es el cambio más pequeño en el ' +
      'puntaje que el paciente percibe como una mejoría real. Sin ese dato, un estudio puede concluir que una ' +
      'intervención «mejoró significativamente» un puntaje en 1,8 puntos cuando la diferencia que importa es de ' +
      '5. Buscarla en la literatura del instrumento antes de calcular el tamaño de muestra resuelve a la vez la ' +
      'justificación de la magnitud mínima de interés y la interpretación de los resultados.' },
    { t: 'ref', ids: ['mokkink', 'prinsen', 'streiner', 'koo', 'landis'] },

    { t: 'h2', x: 'Instrumento propio, adaptado o ya validado: tres rutas con consecuencias distintas' },
    { t: 'tabla', head: ['Ruta', 'Cuándo corresponde', 'Qué hay que hacer', 'Qué se reporta'], rows: [
      ['Usar un instrumento ya validado en la población',
       'Siempre que exista. Es la ruta de elección y la que ahorra más trabajo.',
       'Verificar que la validación sea en población comparable, con el mismo idioma y el mismo rango de edad; obtener el permiso si la licencia lo exige.',
       'Nombre, autores, versión, número de ítems, rango, puntos de corte con su fuente, propiedades reportadas en la población de validación, y el alfa obtenido en la propia muestra'],
      ['Adaptar transculturalmente un instrumento existente',
       'Cuando el instrumento existe en otro idioma o en otra cultura, pero no en la población de interés.',
       'Las seis etapas de Beaton: traducción directa por dos traductores independientes, síntesis, retrotraducción, comité de expertos, prueba piloto cognitiva y evaluación de propiedades.',
       'Las seis etapas documentadas, el permiso del autor original, y las propiedades de medición obtenidas en la nueva población'],
      ['Construir un instrumento propio',
       'Solo cuando no existe ninguno para el constructo. Es un estudio en sí mismo, no un paso previo.',
       'Definición del constructo, generación de ítems, validez de contenido con jueces, piloto cognitivo, análisis factorial exploratorio y confirmatorio, fiabilidad y validez de criterio.',
       'Todo el proceso. Si solo se reporta «validado por tres expertos y alfa de 0,85», el instrumento no está validado'],
      ['<span style="color:var(--red)">Usar un cuestionario de elaboración propia sin validación</span>',
       'No corresponde cuando el constructo tiene instrumentos disponibles.',
       'Si por alguna razón es inevitable, al menos validez de contenido con jueces, piloto y consistencia interna.',
       'Declararlo explícitamente como limitación: los resultados dependen de una medición cuyas propiedades no están establecidas']
    ]},
    { t: 'box', k: 'warn', h: 'Sobre el permiso de uso', x:
      'No todos los instrumentos son de uso libre. Algunos exigen licencia pagada, otros registro previo, otros ' +
      'solo la cita de la fuente. Varias revistas piden declarar que se obtuvo el permiso correspondiente, y ' +
      'algunas rechazan manuscritos que reproducen en un anexo un instrumento con derechos reservados. La ' +
      'columna de licencia del catálogo siguiente indica la condición de cada uno; conviene verificarla en la ' +
      'fuente oficial antes de usarlo, porque las condiciones cambian.' },

    { t: 'h2', x: 'Catálogo de instrumentos de referencia' },
    { t: 'read', x: [
      'Este catálogo sirve como referencia para que el estudiante vea cómo se describe un instrumento y qué ' +
      'información debe reunir del suyo. Cada ficha indica el constructo, la estructura, el rango, los puntos de ' +
      'corte con su fuente, las propiedades reportadas, la condición de licencia y la vía legítima de obtención. ' +
      'Los dos primeros instrumentos se presentan completos porque sus autores los liberaron expresamente para ' +
      'reproducción, traducción y distribución sin necesidad de permiso; de los demás se describen sus ' +
      'características y se indica dónde obtenerlos.'
    ]},
    { t: 'fichas', id: 'instr', x: [

      { titulo: 'PHQ-9 · Cuestionario de salud del paciente para depresión', sub: 'Kroenke, Spitzer y Williams, 2001',
        cat: 'Salud mental', alias: 'PHQ-9 depresion tamizaje Kroenke',
        pills: [['Uso libre', 'v'], ['9 ítems', 't'], ['Tamizaje y gravedad', 't']],
        campos: [
          ['Constructo', 'Síntomas depresivos en las dos últimas semanas, con los nueve criterios del trastorno depresivo mayor del DSM.'],
          ['Estructura', 'Nueve ítems con cuatro opciones de respuesta: nunca (0), varios días (1), más de la mitad de los días (2), casi todos los días (3). Se añade un décimo ítem no puntuable sobre el grado de dificultad funcional.'],
          ['Rango y puntos de corte', 'Puntaje total de 0 a 27. Gravedad: 0 a 4 mínima; 5 a 9 leve; 10 a 14 moderada; 15 a 19 moderadamente grave; 20 a 27 grave. Para tamizaje de depresión mayor el punto de corte habitual es 10 o más.'],
          ['Propiedades', 'En la validación original, sensibilidad y especificidad del 88 % para depresión mayor con punto de corte de 10; consistencia interna con alfa entre 0,86 y 0,89. Existen versiones en español validadas en varios países de América Latina, incluido el Perú.'],
          ['Versiones breves', 'PHQ-2 con los dos primeros ítems para tamizaje inicial, y PHQ-8, que omite el ítem 9 cuando el contexto no permite el seguimiento de ese contenido.'],
          ['Licencia', 'Los autores liberaron el instrumento para su reproducción, traducción, presentación y distribución sin requerir permiso. Se cita la publicación original de validación.'],
          ['Advertencia de uso', 'Es un instrumento de tamizaje y de medición de gravedad, no de diagnóstico. Un puntaje por encima del corte indica probabilidad elevada y exige evaluación clínica. En el reporte debe escribirse «síntomas depresivos» y no «depresión».'],
          ['Protocolo con el ítem 9', 'El ítem 9 indaga ideación de muerte o de daño a sí mismo. Todo estudio que lo aplique debe tener un protocolo escrito de qué hacer ante una respuesta positiva, con la derivación concreta y los datos del servicio de referencia, y debe estar aprobado por el comité de ética.']
        ],
        listas: [
          ['Ítems. «Durante las últimas 2 semanas, ¿con qué frecuencia le han molestado los siguientes problemas?»', [
            'Poco interés o placer en hacer las cosas.',
            'Se ha sentido decaído, deprimido o sin esperanzas.',
            'Ha tenido dificultad para quedarse o permanecer dormido, o ha dormido demasiado.',
            'Se ha sentido cansado o con poca energía.',
            'Ha tenido poco apetito o ha comido en exceso.',
            'Se ha sentido mal con usted mismo, o que es un fracaso, o que ha quedado mal con usted mismo o con su familia.',
            'Ha tenido dificultad para concentrarse en cosas como leer el periódico o ver televisión.',
            'Se ha movido o hablado tan lento que otras personas podrían haberlo notado, o lo contrario: ha estado tan inquieto o agitado que se ha movido mucho más de lo habitual.',
            'Pensamientos de que estaría mejor muerto o de lastimarse de alguna manera.'
          ]]
        ],
        redaccion: 'Los síntomas depresivos se midieron con el Cuestionario de Salud del Paciente de nueve ítems (PHQ-9) en su versión en español validada en [país y referencia]. El instrumento consta de nueve ítems con escala de respuesta de 0 a 3 que indagan la frecuencia de los síntomas en las dos últimas semanas, con un rango total de 0 a 27. Se empleó el punto de corte de 10 o más para definir la presencia de síntomas depresivos clínicamente relevantes, conforme a la validación original. En la presente muestra el instrumento alcanzó un alfa de Cronbach de [valor]. El estudio contó con un protocolo de derivación, aprobado por el comité de ética, para los participantes con respuesta positiva al ítem 9.',
        refs: ['kroenke', 'mokkink'] },

      { titulo: 'GAD-7 · Escala de trastorno de ansiedad generalizada', sub: 'Spitzer, Kroenke, Williams y Löwe, 2006',
        cat: 'Salud mental', alias: 'GAD-7 ansiedad tamizaje Spitzer',
        pills: [['Uso libre', 'v'], ['7 ítems', 't']],
        campos: [
          ['Constructo', 'Síntomas de ansiedad en las dos últimas semanas.'],
          ['Estructura', 'Siete ítems con la misma escala de respuesta del PHQ-9: de 0 a 3 según frecuencia.'],
          ['Rango y puntos de corte', 'Puntaje total de 0 a 21. Gravedad: 0 a 4 mínima; 5 a 9 leve; 10 a 14 moderada; 15 a 21 grave. Punto de corte de 10 o más para tamizaje de trastorno de ansiedad generalizada.'],
          ['Propiedades', 'En la validación original, sensibilidad del 89 % y especificidad del 82 % con punto de corte de 10; alfa de 0,92. Detecta también con razonable sensibilidad trastorno de pánico, ansiedad social y estrés postraumático, aunque fue construido para ansiedad generalizada.'],
          ['Versión breve', 'GAD-2 con los dos primeros ítems para tamizaje inicial.'],
          ['Licencia', 'De uso libre, sin requerir permiso, con cita de la publicación original.'],
          ['Uso conjunto', 'Se aplica con frecuencia junto al PHQ-9, porque los síntomas ansiosos y depresivos coocurren. Esa combinación permite describir la comorbilidad, y conviene reportarla.']
        ],
        listas: [
          ['Ítems. «Durante las últimas 2 semanas, ¿con qué frecuencia le han molestado los siguientes problemas?»', [
            'Sentirse nervioso, ansioso o con los nervios de punta.',
            'No poder dejar de preocuparse o no poder controlar la preocupación.',
            'Preocuparse demasiado por diferentes cosas.',
            'Dificultad para relajarse.',
            'Estar tan inquieto que es difícil permanecer sentado tranquilamente.',
            'Molestarse o ponerse irritable fácilmente.',
            'Sentir miedo como si algo terrible pudiera pasar.'
          ]]
        ],
        redaccion: 'Los síntomas de ansiedad se midieron con la Escala de Trastorno de Ansiedad Generalizada de siete ítems (GAD-7), en su versión en español validada en [país y referencia]. El instrumento consta de siete ítems con escala de respuesta de 0 a 3 y rango total de 0 a 21. Se empleó el punto de corte de 10 o más para definir la presencia de síntomas de ansiedad clínicamente relevantes. En la presente muestra alcanzó un alfa de Cronbach de [valor].',
        refs: ['spitzer', 'mokkink'] },

      { titulo: 'Escala de Depresión Posnatal de Edimburgo', sub: 'Cox, Holden y Sagovsky, 1987',
        cat: 'Salud mental', alias: 'EPDS Edimburgo depresion posparto perinatal',
        pills: [['10 ítems', 't'], ['Perinatal', 't']],
        campos: [
          ['Constructo', 'Síntomas depresivos en el periodo perinatal, con énfasis deliberado en los síntomas afectivos y cognitivos y sin ítems somáticos, porque estos se confunden con las manifestaciones normales del puerperio.'],
          ['Estructura y rango', 'Diez ítems con cuatro opciones de respuesta; puntaje total de 0 a 30. Varios ítems tienen puntuación invertida, lo que es una fuente frecuente de error de cálculo.'],
          ['Puntos de corte', 'Varían según la población y el propósito. Un umbral de 10 o más se usa habitualmente para tamizaje amplio y de 13 o más para mayor especificidad. El punto de corte debe tomarse de la validación en la población de aplicación y declararse con su fuente.'],
          ['Propiedades', 'Validada en numerosos idiomas y poblaciones, incluidas varias de América Latina. Se aplica también en el embarazo, no solo en el posparto.'],
          ['Licencia', 'De uso libre para fines clínicos y de investigación con cita de la fuente original; no se reproduce aquí el texto de los ítems.'],
          ['Dónde obtenerla', 'En la publicación original y en los repositorios de guías perinatales de sociedades científicas y de ministerios de salud.'],
          ['Protocolo obligatorio', 'El ítem 10 indaga ideación autolesiva. Rige el mismo requisito que para el PHQ-9: protocolo de derivación escrito y aprobado.']
        ],
        redaccion: 'Los síntomas depresivos perinatales se midieron con la Escala de Depresión Posnatal de Edimburgo, en su versión en español validada en [población y referencia]. Consta de diez ítems con rango total de 0 a 30 y se aplicó el punto de corte de [valor] según [referencia de la validación en la población de aplicación]. El estudio contó con protocolo de derivación aprobado por el comité de ética para las participantes con respuesta positiva al ítem referido a ideación autolesiva.',
        refs: ['mokkink', 'streiner'] },

      { titulo: 'AUDIT · Prueba de identificación de trastornos por consumo de alcohol', sub: 'Organización Mundial de la Salud',
        cat: 'Conductas y estilo de vida', alias: 'AUDIT alcohol consumo riesgo OMS',
        pills: [['Uso libre', 'v'], ['10 ítems', 't']],
        campos: [
          ['Constructo', 'Consumo de riesgo, consumo perjudicial y dependencia de alcohol en los últimos doce meses.'],
          ['Estructura y rango', 'Diez ítems; puntaje total de 0 a 40. Los tres primeros miden consumo, los tres siguientes dependencia y los cuatro últimos consumo perjudicial.'],
          ['Puntos de corte', 'Habitualmente 8 o más indica consumo de riesgo; 16 o más, consumo perjudicial; 20 o más, probable dependencia. En mujeres y en personas mayores se han propuesto umbrales más bajos, lo que debe declararse.'],
          ['Versión breve', 'AUDIT-C con los tres primeros ítems, de uso extendido en atención primaria.'],
          ['Licencia', 'Instrumento de la Organización Mundial de la Salud, de uso libre, disponible con su manual de aplicación en las publicaciones de la organización.'],
          ['Advertencia de medición', 'El consumo autorreportado está sujeto a sesgo de deseabilidad social, especialmente en contextos institucionales o laborales. Es una amenaza a la validez que debe declararse, y que se reduce con autoadministración y con garantía explícita de confidencialidad.']
        ],
        redaccion: 'El consumo de alcohol se evaluó con la prueba AUDIT de la Organización Mundial de la Salud en su versión en español, compuesta por diez ítems con rango total de 0 a 40. Se empleó el punto de corte de [valor] para definir [consumo de riesgo o perjudicial], conforme al manual de aplicación del instrumento. El cuestionario fue autoadministrado, con garantía explícita de confidencialidad, con el fin de reducir el sesgo de deseabilidad social asociado al autorreporte de consumo.',
        refs: ['mokkink', 'streiner'] },

      { titulo: 'Índice de Calidad de Sueño de Pittsburgh', sub: 'Buysse y colaboradores, 1989',
        cat: 'Conductas y estilo de vida', alias: 'PSQI sueño calidad Pittsburgh',
        pills: [['7 componentes', 't'], ['Registro previo', 'g']],
        campos: [
          ['Constructo', 'Calidad subjetiva del sueño en el último mes.'],
          ['Estructura y rango', 'Diecinueve ítems autoadministrados que se agrupan en siete componentes: calidad subjetiva, latencia, duración, eficiencia habitual, perturbaciones, uso de medicación hipnótica y disfunción diurna. Cada componente se puntúa de 0 a 3 y el total va de 0 a 21.'],
          ['Punto de corte', 'Mayor de 5 indica mala calidad de sueño en la propuesta original. Conviene verificar el umbral validado en la población de aplicación.'],
          ['Punto crítico de uso', 'El cálculo de los siete componentes no es trivial y tiene reglas específicas. Una proporción considerable de los estudios publicados contiene errores en ese cálculo. Conviene verificar el algoritmo en el manual del instrumento y documentar el procedimiento usado.'],
          ['Licencia', 'Instrumento con derechos reservados por la Universidad de Pittsburgh. Su uso en investigación sin fines comerciales requiere registro en el sitio oficial del instrumento, que entrega la versión y las instrucciones de puntuación.'],
          ['Dónde obtenerlo', 'En el sitio oficial del instrumento de la Universidad de Pittsburgh, completando el registro de uso.']
        ],
        redaccion: 'La calidad de sueño se midió con el Índice de Calidad de Sueño de Pittsburgh en su versión en español validada en [población y referencia], cuyo uso fue autorizado mediante [registro o permiso obtenido]. El instrumento comprende diecinueve ítems agrupados en siete componentes con un rango total de 0 a 21, y se empleó el punto de corte de [valor] para definir mala calidad de sueño. El cálculo de los componentes se realizó conforme al algoritmo del manual original, y el procedimiento fue verificado de manera independiente por dos miembros del equipo.',
        refs: ['mokkink', 'streiner'] },

      { titulo: 'Escala de Sobrecarga del Cuidador de Zarit', sub: 'Zarit, Reever y Bach-Peterson, 1980',
        cat: 'Cuidadores y función', alias: 'Zarit sobrecarga cuidador burden',
        pills: [['22 ítems', 't'], ['Cuidadores', 't']],
        campos: [
          ['Constructo', 'Sobrecarga percibida por el cuidador informal de una persona dependiente.'],
          ['Estructura y rango', 'Veintidós ítems con escala de respuesta de 0 a 4; puntaje total de 0 a 88. Existe una versión abreviada de siete ítems de uso extendido en atención primaria.'],
          ['Puntos de corte', 'Varían entre validaciones. Una propuesta frecuente en versiones en español es: menor de 47 sin sobrecarga; 47 a 55 sobrecarga leve; mayor de 55 sobrecarga intensa. Dado que los umbrales difieren entre estudios, debe declararse la fuente del punto de corte empleado.'],
          ['Estructura factorial', 'La dimensionalidad es objeto de discusión: se han reportado soluciones de uno, dos y tres factores según la población. Si el estudio reporta puntajes por dimensión, debe justificar qué solución factorial adopta y con qué respaldo.'],
          ['Licencia', 'Instrumento con derechos reservados; su uso en investigación requiere verificar las condiciones del distribuidor correspondiente. Las versiones en español validadas se encuentran en las publicaciones de validación.']
        ],
        redaccion: 'La sobrecarga del cuidador se midió con la Escala de Sobrecarga del Cuidador de Zarit en su versión en español validada en [población y referencia], compuesta por veintidós ítems con rango total de 0 a 88. Se emplearon los puntos de corte de [valores] propuestos por [referencia]. El puntaje se analizó como [variable continua o categorizada], y en el presente estudio alcanzó un alfa de Cronbach de [valor].',
        refs: ['mokkink', 'streiner', 'eakes'] },

      { titulo: 'Índice de Barthel y escala de Lawton y Brody', sub: 'Actividades básicas e instrumentales de la vida diaria',
        cat: 'Cuidadores y función', alias: 'Barthel Lawton Brody actividades vida diaria dependencia funcional',
        pills: [['Función', 't'], ['Adulto mayor', 't']],
        campos: [
          ['Constructo', 'Barthel: independencia en diez actividades básicas de la vida diaria. Lawton y Brody: independencia en ocho actividades instrumentales, más complejas y por tanto más sensibles al deterioro precoz.'],
          ['Rango y puntos de corte del Barthel', 'De 0 a 100 en incrementos de 5. Interpretación habitual: menor de 20 dependencia total; 20 a 35 grave; 40 a 55 moderada; 60 a 95 leve; 100 independencia.'],
          ['Rango de Lawton y Brody', 'De 0 a 8 puntos en mujeres y de 0 a 5 en la versión original para varones, asimetría de la escala original que ha sido criticada y que algunas versiones corrigen. Debe declararse qué versión se usa.'],
          ['Cuál elegir', 'Barthel para poblaciones hospitalizadas o con dependencia establecida. Lawton y Brody para población comunitaria, donde el Barthel presenta efecto techo: casi todos puntúan 100 y la variable deja de discriminar.'],
          ['Quién responde', 'Puede aplicarse por observación directa, por entrevista al paciente o por entrevista al cuidador. Las tres vías dan resultados distintos y la elegida debe declararse: el autorreporte tiende a sobreestimar la independencia.'],
          ['Licencia', 'De uso libre con cita de la fuente original.']
        ],
        redaccion: 'La capacidad funcional se evaluó mediante el Índice de Barthel para actividades básicas de la vida diaria, con un rango de 0 a 100, y la escala de Lawton y Brody para actividades instrumentales. La aplicación se realizó por [observación directa, entrevista al participante o entrevista al cuidador principal], procedimiento que se mantuvo constante en todos los casos. Se emplearon los puntos de corte de [valores] según [referencia].',
        refs: ['mokkink', 'henderson'] },

      { titulo: 'Instrumentos de cribado cognitivo', sub: 'Mini-Mental, MoCA y alternativas de uso libre',
        cat: 'Cuidadores y función', alias: 'MMSE MoCA cognitivo demencia cribado Mini-Mental',
        pills: [['Licencia restringida', 'r'], ['Cognición', 't']],
        campos: [
          ['Mini-Mental State Examination', 'Treinta puntos; evalúa orientación, registro, atención y cálculo, recuerdo, lenguaje y praxis constructiva. Punto de corte clásico de 24, con ajuste obligatorio por edad y escolaridad, factor especialmente relevante en poblaciones con baja escolaridad, donde el instrumento sin ajuste produce falsos positivos.'],
          ['Evaluación Cognitiva de Montreal', 'Treinta puntos; más sensible que el Mini-Mental para deterioro cognitivo leve. Punto de corte habitual de 26, con un punto adicional si la escolaridad es de doce años o menos.'],
          ['Licencia del Mini-Mental', 'Tiene derechos reservados y su uso requiere licencia a través del distribuidor correspondiente. No debe reproducirse en anexos de tesis ni de artículos.'],
          ['Licencia de la Evaluación Cognitiva de Montreal', 'Requiere registro y, desde 2020, certificación de capacitación del aplicador para el uso de las versiones oficiales. Las condiciones se consultan en su sitio oficial.'],
          ['Alternativas de uso libre', 'Para contextos donde la licencia es un obstáculo existen instrumentos de uso libre con validación propia, entre ellos el Mini-Cog, que combina recuerdo de tres palabras y prueba del reloj, y la prueba de fluidez verbal semántica. Debe verificarse su validación en la población de aplicación.'],
          ['Advertencia metodológica central', 'En poblaciones con baja escolaridad o con analfabetismo funcional, los instrumentos de cribado cognitivo pierden especificidad de manera marcada. Usarlos sin el ajuste correspondiente produce prevalencias de deterioro infladas, y esa limitación debe declararse explícitamente.']
        ],
        redaccion: 'La función cognitiva se evaluó con [instrumento], cuya aplicación fue autorizada mediante [licencia, registro o certificación según corresponda]. Se empleó el punto de corte de [valor], ajustado por [edad y años de escolaridad] conforme a [referencia de la normativa aplicada en la población de estudio]. La aplicación estuvo a cargo de personal [capacitado o certificado según exigencia del instrumento]. Se reconoce como limitación que los instrumentos de cribado cognitivo presentan menor especificidad en poblaciones con baja escolaridad.',
        refs: ['mokkink', 'streiner'] },

      { titulo: 'Instrumentos de calidad de vida', sub: 'SF-36, SF-12, EQ-5D, WHOQOL y WHODAS',
        cat: 'Calidad de vida', alias: 'SF-36 SF-12 EQ-5D WHOQOL WHODAS calidad de vida',
        pills: [['Licencia variable', 'g'], ['Genéricos', 't']],
        campos: [
          ['SF-36 y SF-12', 'Instrumentos genéricos de calidad de vida relacionada con la salud; ocho dominios que se resumen en dos componentes, físico y mental. Requieren licencia del titular de los derechos, incluso para uso académico, y el algoritmo de puntuación es propietario.'],
          ['EQ-5D-3L y EQ-5D-5L', 'Cinco dimensiones más una escala visual analógica. Permite derivar un valor de utilidad para estudios de costo-efectividad, lo que lo hace indispensable en evaluación económica. Requiere registro gratuito para uso académico y el uso del conjunto de valores del país correspondiente, que no siempre existe.'],
          ['WHOQOL-BREF', 'Veintiséis ítems en cuatro dominios: salud física, psicológica, relaciones sociales y entorno. De la Organización Mundial de la Salud, disponible con su manual de puntuación y con versiones en español validadas. Es la alternativa de elección cuando la licencia de los anteriores es un obstáculo.'],
          ['WHODAS 2.0', 'Mide funcionamiento y discapacidad en seis dominios, alineado con la Clasificación Internacional del Funcionamiento. De la Organización Mundial de la Salud, de uso libre.'],
          ['Cómo elegir', 'Si el estudio requiere utilidades para análisis económico, EQ-5D. Si requiere perfil detallado por dominios y hay licencia disponible, SF-36. Si la licencia es un obstáculo, WHOQOL-BREF o WHODAS. Si la población tiene una condición específica con instrumento propio validado, el específico es más sensible al cambio que cualquier genérico.'],
          ['Error frecuente', 'Sumar los ítems de cualquiera de estos instrumentos como si el puntaje total fuera lineal. Todos tienen algoritmos de puntuación propios, con transformaciones y ponderaciones, y aplicarlos mal invalida la comparabilidad con la literatura.']
        ],
        redaccion: 'La calidad de vida relacionada con la salud se midió con [instrumento] en su versión en español validada en [población y referencia], cuyo uso fue autorizado mediante [licencia o registro]. La puntuación se calculó conforme al algoritmo oficial del instrumento, empleando [el conjunto de valores del país correspondiente, en el caso del EQ-5D]. Se reportan los puntajes por dominio y los componentes resumen.',
        refs: ['mokkink', 'prinsen', 'streiner'] },

      { titulo: 'Instrumentos de medición en educación', sub: 'Rendimiento, motivación, estrategias y entornos digitales',
        cat: 'Educación', alias: 'MSLQ pruebas de rendimiento motivacion estrategias educacion instrumentos',
        pills: [['Educación', 't'], ['Construcción propia frecuente', 'g']],
        campos: [
          ['Pruebas de rendimiento', 'Cuando no existe una prueba estandarizada del contenido, la construcción propia es inevitable y legítima, pero exige procedimiento: tabla de especificaciones que vincule cada ítem con el objetivo de aprendizaje y el nivel cognitivo, validez de contenido por jueces, piloto, análisis de dificultad y discriminación de cada ítem, y fiabilidad por KR-20 para ítems dicotómicos o alfa para politómicos.'],
          ['Motivación y estrategias de aprendizaje', 'El Cuestionario de Estrategias Motivadas para el Aprendizaje (MSLQ) es el más usado y tiene versiones en español validadas; mide componentes motivacionales y estrategias cognitivas, metacognitivas y de gestión de recursos.'],
          ['Entornos digitales', 'Escalas derivadas del modelo de aceptación tecnológica y de UTAUT para intención de uso; cuestionario de la comunidad de indagación para las tres presencias en educación en línea; escalas de TPACK para conocimiento docente.'],
          ['Autoeficacia académica', 'Debe ser específica del dominio: autoeficacia en matemáticas, en escritura académica, en el uso de tecnología. Una escala general tiene capacidad predictiva baja.'],
          ['Clima de aula y apoyo a la autonomía', 'Learning Climate Questionnaire, derivado de la teoría de la autodeterminación; escalas de clima escolar con versiones validadas en América Latina.'],
          ['Qué exige una prueba construida para el estudio', 'Tabla de especificaciones, validez de contenido con índice reportado, índices de dificultad y discriminación por ítem, y confiabilidad. «Validado por tres expertos» no es suficiente y es el reporte más frecuente del área.']
        ],
        redaccion: 'El rendimiento académico se evaluó mediante una prueba de [número] ítems construida para el estudio a partir de una tabla de especificaciones que vinculó cada ítem con los objetivos de aprendizaje de [contenido] y su nivel cognitivo según [taxonomía]. La validez de contenido se estableció mediante juicio de [número] expertos, obteniéndose un [índice de validez de contenido o coeficiente V de Aiken] de [valor]. La prueba se pilotó en [n] estudiantes de características similares, y se calcularon los índices de dificultad y de discriminación de cada ítem, eliminándose [número] ítems por [criterio]. La confiabilidad se estimó mediante [KR-20 o alfa de Cronbach], con un valor de [valor].',
        refs: ['boateng', 'streiner', 'cohenManion', 'zimmerman'] },

      { titulo: 'Instrumentos de desgaste profesional y entorno laboral', sub: 'Maslach, Copenhague y entorno de práctica',
        cat: 'Personal de salud', alias: 'Maslach burnout desgaste profesional entorno de practica PES-NWI',
        pills: [['Personal de salud', 't'], ['Licencia variable', 'g']],
        campos: [
          ['Inventario de Burnout de Maslach', 'Veintidós ítems en tres dimensiones: agotamiento emocional, despersonalización y realización personal. Es el instrumento de referencia y tiene derechos reservados: su uso requiere licencia del distribuidor.'],
          ['Punto crítico de interpretación', 'El burnout no se reporta como un puntaje total único. Son tres dimensiones con interpretación propia, y la realización personal se puntúa en sentido inverso. Reportar un «puntaje total de burnout» es un error de uso del instrumento.'],
          ['Alternativas de uso libre', 'Copenhagen Burnout Inventory y Oldenburg Burnout Inventory, con versiones en español y sin licencia restrictiva, útiles cuando la licencia es un obstáculo.'],
          ['Entorno de práctica de enfermería', 'Practice Environment Scale of the Nursing Work Index, con versiones en español validadas; mide participación en asuntos institucionales, fundamentos para la calidad del cuidado, capacidad de gestión, adecuación de recursos y relaciones entre enfermería y medicina. Es el instrumento de los estudios de dotación y desenlaces.'],
          ['Advertencia de diseño', 'En estudios con personal de una institución, el sesgo de deseabilidad y el temor a la identificación son amenazas reales. Se reducen con autoadministración anónima, sin recolección de datos que permitan identificar al participante y con una tasa de respuesta reportada por servicio.']
        ],
        redaccion: 'El desgaste profesional se midió con [instrumento] en su versión en español validada en [población y referencia], cuyo uso fue autorizado mediante [licencia o condición]. Los resultados se reportan por dimensión y no como puntaje total único, conforme a la estructura del instrumento. El cuestionario fue autoadministrado de forma anónima, sin recolección de datos identificatorios, con el fin de reducir el sesgo de deseabilidad social; la tasa de respuesta fue de [porcentaje] y se reporta por servicio.',
        refs: ['mokkink', 'streiner', 'donabedian', 'aiken'] },

      { titulo: 'Mediciones objetivas y de registro', sub: 'Antropometría, laboratorio, acelerometría y datos administrativos',
        cat: 'Mediciones objetivas', alias: 'antropometria laboratorio acelerometria registros medicion objetiva',
        pills: [['Objetivas', 'v'], ['Protocolo obligatorio', 'g']],
        campos: [
          ['Qué hay que declarar en antropometría', 'Equipo con marca y modelo; procedimiento de medición y en qué posición; número de mediciones por participante y cuál se usó (habitualmente el promedio de dos o la mediana de tres); calibración del equipo y su frecuencia; capacitación del personal; y concordancia entre medidores si fueron varios.'],
          ['Qué hay que declarar en laboratorio', 'Método analítico, equipo, laboratorio donde se procesó, coeficiente de variación intra e interensayo, condiciones de preparación del participante (ayuno, hora del día), y manejo de las muestras.'],
          ['Acelerometría y medición objetiva de actividad', 'Marca y modelo del dispositivo, lugar de colocación, duración y época del registro, definición de día válido, criterios de tiempo de uso mínimo, y algoritmo y puntos de corte usados para clasificar la intensidad. Los puntos de corte difieren entre algoritmos y cambian los resultados de forma sustancial.'],
          ['Datos administrativos y registros', 'Fuente, periodo, códigos usados (por ejemplo los códigos CIE-10 exactos), procedimiento de verificación de la codificación, y evaluación de la completitud. Un desenlace definido por códigos administrativos tiene su propia validez, que conviene reportar si está documentada.'],
          ['La ventaja y el límite de lo objetivo', 'Las mediciones objetivas no están sujetas a deseabilidad social ni a sesgo de recuerdo, pero sí a error instrumental, a error de procedimiento y, en el caso de los registros, a lo que alguien decidió consignar en su momento. El error de medición no desaparece: cambia de naturaleza.']
        ],
        redaccion: 'Las variables antropométricas se midieron con [equipo, marca y modelo], calibrado [frecuencia], siguiendo el protocolo de [referencia del protocolo]. Cada medición se realizó [número] veces y se utilizó [el promedio o la mediana] para el análisis. El personal recibió capacitación estandarizada y la concordancia entre medidores se evaluó en una submuestra de [n] participantes, obteniéndose un coeficiente de correlación intraclase de [valor]. Las determinaciones de laboratorio se procesaron en [laboratorio] mediante [método analítico], con coeficientes de variación intraensayo de [valor] e interensayo de [valor].',
        refs: ['streiner', 'bland', 'record'] }
    ]},

    { t: 'h2', x: 'Generador: apartado de instrumentos y procedimiento de recolección' },
    { t: 'gen', gen: {
      id: 'geninst',
      titulo: 'Instrumentos y procedimiento de recolección',
      nota: 'Produce el apartado completo, con las propiedades de medición, la condición de licencia y el control de calidad de la recolección.',
      campos: [
        { id: 'nombre', lb: 'Nombre completo del instrumento y sus autores', ancho: 2,
          ph: 'Cuestionario de Salud del Paciente de nueve ítems (PHQ-9), de Kroenke, Spitzer y Williams' },
        { id: 'constructo', lb: 'Constructo que mide', ancho: 2, ph: 'síntomas depresivos en las dos últimas semanas' },
        { id: 'estructura', lb: 'Estructura, escala de respuesta y rango', ancho: 2,
          ph: 'nueve ítems con escala de respuesta de 0 a 3 y rango total de 0 a 27' },
        { id: 'corte', lb: 'Punto de corte y su fuente', ancho: 2,
          ph: '10 o más para síntomas clínicamente relevantes, según la validación original' },
        { id: 'version', lb: 'Versión en español usada y población de validación', ancho: 2,
          ph: 'la versión en español validada en población peruana por [referencia]' },
        { id: 'props', lb: 'Propiedades reportadas en la validación', ancho: 2,
          ph: 'alfa de Cronbach de 0,87, sensibilidad del 88 % y especificidad del 88 % con el punto de corte empleado' },
        { id: 'alfa', lb: 'Consistencia interna obtenida en la propia muestra', ph: '0,86' },
        { id: 'licencia', lb: 'Condición de licencia', t: 'select', ancho: 2, ops: [
          ['de uso libre con cita de la fuente original', 'Uso libre con cita',
           'El instrumento es de uso libre y no requiere autorización; se cita la publicación original'],
          ['sujeto a registro para uso académico', 'Requiere registro',
           'El uso del instrumento requirió registro previo ante el titular de los derechos, el cual fue completado antes del inicio de la recolección'],
          ['sujeto a licencia del titular de los derechos', 'Requiere licencia',
           'El uso del instrumento se realizó bajo la licencia otorgada por el titular de los derechos, y por esa razón sus ítems no se reproducen en los anexos'],
          ['con autorización del autor original para su adaptación', 'Autorización del autor',
           'Se obtuvo autorización escrita del autor original para la adaptación y el uso del instrumento']
        ]},
        { id: 'quien', lb: 'Quién aplicó el instrumento y con qué preparación', ancho: 2,
          ph: 'personal de investigación capacitado en dos sesiones estandarizadas, que desconocía la condición de exposición de los participantes' },
        { id: 'modo', lb: 'Modo de aplicación', t: 'select', ancho: 2, ops: [
          ['autoadministrado en formato impreso', 'Autoadministrado en papel'],
          ['autoadministrado en formato digital', 'Autoadministrado en línea'],
          ['administrado por entrevista presencial', 'Entrevista presencial'],
          ['administrado por entrevista telefónica', 'Entrevista telefónica'],
          ['obtenido por revisión de registros', 'Revisión de registros']] },
        { id: 'piloto', lb: 'Prueba piloto realizada', ancho: 2,
          ph: 'una prueba piloto en 30 participantes de características similares, no incluidos en el análisis, que permitió ajustar el tiempo de aplicación y la comprensión de dos ítems' },
        { id: 'calidad', lb: 'Control de calidad de la recolección', t: 'textarea', ancho: 2, rows: 2,
          ph: 'doble digitación independiente con verificación de discrepancias, rangos de valores permitidos en el formulario digital y revisión del 10 % de los registros por un supervisor' },
        { id: 'protocolo', lb: 'Protocolo ante hallazgos que requieren acción', ancho: 2,
          ph: 'derivación al servicio de salud mental ante respuesta positiva al ítem de ideación autolesiva, conforme al procedimiento aprobado por el comité de ética' }
      ],
      salida: [
        'Instrumentos. {{constructo}} se midió con el {{nombre}}. El instrumento está compuesto por {{estructura}}. Se empleó {{version}}, y se adoptó el punto de corte de {{corte}}.',
        'En su estudio de validación, el instrumento reportó {{props}}. En la presente muestra, la consistencia interna alcanzó un alfa de Cronbach de {{alfa}}. {{licencia__j}}.',
        'Procedimiento de recolección. El instrumento fue {{modo}} y su aplicación estuvo a cargo de {{quien}}. Previamente se realizó {{piloto}}.',
        'Control de calidad. {{calidad}}.',
        { si: { campo: 'protocolo', lleno: true },
          x: 'Se estableció un protocolo de actuación ante hallazgos que requirieran intervención: {{protocolo}}.' }
      ]
    }},

    { t: 'quiz', id: 'q-inst', x: [
      { q: 'Un estudio reporta: «el instrumento fue validado por tres expertos y obtuvo un alfa de Cronbach de 0,91, lo que garantiza su validez». ¿Cuántos errores hay?',
        ops: ['Ninguno', 'Uno: el número de expertos', 'Dos: tres expertos es insuficiente y el alfa no es evidencia de validez', 'Tres: además falta el test-retest'],
        ok: 2, fb: 'El alfa es consistencia interna, no validez: un instrumento puede ser muy consistente midiendo un constructo distinto del declarado. Y tres jueces es un número bajo, además de que no se reporta el índice obtenido ni el umbral aplicado. Con cinco jueces se exige acuerdo total; con seis a ocho, 0,83.' },
      { q: 'En una población de adultos mayores con baja escolaridad, el Mini-Mental sin ajuste arroja 38 % de deterioro cognitivo. ¿Qué es lo más probable?',
        ops: ['La prevalencia real es esa', 'Hay falsos positivos por la influencia de la escolaridad en el desempeño del instrumento', 'El punto de corte debería ser más alto', 'El instrumento no sirve para adultos mayores'],
        ok: 1, fb: 'El desempeño en el Mini-Mental depende de la escolaridad, de modo que en poblaciones con baja escolaridad el instrumento pierde especificidad y produce falsos positivos. Se requiere el ajuste por edad y años de escolaridad con la normativa de la población, y esa limitación debe declararse explícitamente.' },
      { q: '¿Para qué sirve conocer la diferencia mínima clínicamente importante de un instrumento?',
        ops: ['Solo para la discusión', 'Para justificar la magnitud mínima de interés en el cálculo de muestra y para interpretar si el cambio observado importa', 'Para calcular el alfa', 'Para elegir el punto de corte de tamizaje'],
        ok: 1, fb: 'Cumple dos funciones encadenadas. Antes del estudio, es la fuente legítima de la magnitud mínima de interés que entra en el cálculo de muestra. Después, es el referente para decidir si un cambio estadísticamente significativo es además relevante para el paciente.' }
    ]}
  ],

  docente: {
    resumen: 'Sesión de 90 minutos. Producto: la ficha completa del instrumento de cada estudiante, con propiedades, punto de corte con su fuente y condición de licencia verificada.',
    objetivos: [
      'Distinguir fiabilidad de validez y reconocer que el alfa no es evidencia de validez.',
      'Elegir entre usar un instrumento validado, adaptarlo o construirlo, con las consecuencias de cada ruta.',
      'Verificar la condición de licencia del instrumento antes de usarlo.',
      'Localizar el punto de corte y la diferencia mínima clínicamente importante en la literatura del instrumento.',
      'Redactar el apartado de instrumentos con todas las propiedades que corresponde declarar.'
    ],
    pizarra: [
      { t: '¿Su instrumento está validado en su población, en su idioma y en su rango de edad?', sm: 'Las tres condiciones. Validado en otro país y en otra edad no basta.' },
      { t: '¿Un alfa de 0,95 es bueno?', sm: 'Sugiere redundancia de ítems. Lleve a distinguir consistencia de validez.' },
      { t: '¿De dónde salió su punto de corte?', sm: 'Casi siempre la respuesta es «de otro estudio», sin verificar en qué población se estableció.' },
      { t: '¿Necesita permiso para usar su instrumento?', sm: 'Muchos lo necesitan y nadie lo verifica. Hágalos buscarlo en el momento.' },
      { t: '¿Cuánto cambio en su instrumento es un cambio que le importe al paciente?', sm: 'Es la diferencia mínima clínicamente importante, y decide el tamaño de muestra.' }
    ],
    actividad: {
      titulo: 'Ficha técnica del instrumento propio',
      minutos: 25,
      consigna: 'Cada estudiante completa la ficha técnica de su instrumento con diez campos: constructo, autores y año, número de ítems, escala de respuesta, rango, puntos de corte con su fuente exacta, propiedades reportadas en la población de validación, versión en español usada y su referencia, condición de licencia, y diferencia mínima clínicamente importante si existe. Los campos que no pueda completar quedan marcados: son los que debe resolver antes del siguiente encuentro, y uno de ellos puede obligar a cambiar de instrumento.'
    },
    errores: {
      titulo: 'Apartado de instrumentos con fallas',
      texto: 'Se utilizó un cuestionario de 20 preguntas elaborado por la autora, el cual fue validado por juicio de tres expertos y sometido a una prueba piloto, obteniendo un alfa de Cronbach de 0,78 que demuestra su validez y confiabilidad. El cuestionario mide el nivel de conocimiento, actitudes y prácticas, y se clasificó en bajo, medio y alto según los terciles de la distribución obtenida en la muestra. Fue aplicado por la investigadora durante la consulta.',
      fallas: [
        'El alfa demuestra consistencia interna, no validez; son propiedades distintas.',
        'Tres expertos es insuficiente y no se reporta el índice de validez de contenido obtenido ni su umbral.',
        'Un instrumento que mide conocimientos, actitudes y prácticas es multidimensional: un alfa único para el total no es interpretable, hacen falta por dimensión.',
        'Clasificar en terciles de la propia muestra hace los puntos de corte dependientes de la muestra e impide comparar con cualquier otro estudio.',
        'No se reporta análisis factorial ni evidencia alguna de estructura interna.',
        'La aplicación por la propia investigadora durante la consulta introduce sesgo de deseabilidad social y de entrevistador, que no se declara.',
        'No se justifica por qué se construyó un instrumento propio en lugar de usar alguno existente para el constructo.'
      ]
    },
    rubrica: [
      ['El instrumento está validado en población comparable y se cita esa validación', 4],
      ['Se reportan propiedades de fiabilidad y de validez, no solo el alfa', 4],
      ['El punto de corte tiene fuente explícita y pertinente', 4],
      ['La condición de licencia está verificada y declarada', 4],
      ['El modo de aplicación y el aplicador están declarados, con su enmascaramiento si corresponde', 4],
      ['Hay control de calidad de la recolección descrito', 4],
      ['Existe protocolo de actuación ante hallazgos que requieren intervención, si corresponde', 4]
    ]
  }
});
