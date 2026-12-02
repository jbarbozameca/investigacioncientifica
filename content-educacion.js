/* ============================================================
   M03 · EDUCACIÓN Y CIENCIAS SOCIALES
   Paradigmas, tipos de investigación, teorías y rigor cualitativo
   ============================================================ */

M({
  id: 'educacion', k: 'M03', grupo: 'Pregunta y marco teórico',
  navTitulo: 'Educación y ciencias sociales',
  titulo: 'Investigación en educación y ciencias sociales: paradigmas, diseños y marcos teóricos',
  lede: 'Lo que en salud se resuelve con el tipo de diseño, en educación se resuelve antes: con el paradigma. ' +
        'De la posición paradigmática se siguen el tipo de investigación, los criterios de calidad y hasta lo que ' +
        'cuenta como resultado.',
  pills: [['Cuatro paradigmas', 'g'], ['28 tipos de investigación', 't'],
          ['Acervo teórico del área', 't'], ['Rigor y suficiencia cualitativa', 'v']],
  bloques: [

    { t: 'h2', x: 'El paradigma decide antes que el diseño' },
    { t: 'read', x: [
      'En investigación educativa y social, declarar el paradigma no es un requisito formal: es la decisión que ' +
      'hace coherente todo lo demás. Un estudio que declara paradigma interpretativo y luego busca ' +
      'generalización estadística está contradiciéndose, igual que uno que declara paradigma positivista y ' +
      'rechaza la medición.',
      'El paradigma se compone de tres posiciones. La ontológica responde qué se asume sobre la realidad del ' +
      'objeto estudiado. La epistemológica responde cuál es la relación entre quien investiga y lo investigado. ' +
      'La metodológica responde cómo se obtiene conocimiento válido. Las tres deben ser compatibles entre sí y ' +
      'con el diseño.'
    ]},
    { t: 'tabla', head: ['Paradigma', 'Qué se asume sobre la realidad', 'Relación investigador-objeto',
                         'Qué cuenta como buen resultado', 'Diseños típicos'], rows: [
      ['Positivista y postpositivista',
       'Existe una realidad objetiva, aprehensible de manera aproximada y probabilística',
       'Independencia buscada; el investigador se mantiene al margen y controla su influencia',
       'Estimaciones precisas, asociaciones y efectos replicables, generalizables a la población',
       'Experimental, cuasi-experimental, encuesta, correlacional, psicométrico, meta-análisis'],
      ['Interpretativo o constructivista',
       'La realidad social se construye; existen múltiples realidades según los actores',
       'Interacción inevitable y productiva; el conocimiento se co-construye',
       'Comprensión profunda, categorías con poder explicativo, transferibilidad argumentada',
       'Fenomenología, teoría fundamentada, etnografía, estudio de caso, narrativa'],
      ['Crítico y sociocrítico',
       'La realidad está estructurada por relaciones de poder que la investigación debe hacer visibles',
       'Compromiso explícito; el investigador toma posición y los participantes son coinvestigadores',
       'Concientización y transformación de la práctica o de la situación',
       'Investigación-acción participativa, análisis crítico del discurso, etnografía crítica'],
      ['Pragmático',
       'Lo que importa no es la naturaleza última de la realidad sino lo que funciona para responder la pregunta',
       'Variable según lo que cada fase del estudio requiera',
       'Respuesta útil y accionable, con integración de evidencias de distinta naturaleza',
       'Métodos mixtos, investigación basada en diseño, evaluación de programas']
    ]},
    { t: 'box', k: 'warn', h: 'Las dos incoherencias más frecuentes', x:
      '<b>Primera:</b> declarar paradigma interpretativo o sociocrítico y luego reportar una muestra calculada ' +
      'con fórmula probabilística, pruebas de hipótesis y generalización a la población. Si la pregunta es de ' +
      'significado, la generalización estadística no es el criterio.<br><br>' +
      '<b>Segunda:</b> declarar enfoque mixto cuando lo que se hizo fueron dos estudios separados en el mismo ' +
      'documento. Lo que define el enfoque mixto es la integración, y esa integración debe estar en un lugar ' +
      'identificable: en el muestreo, en la recolección, en el análisis o en la interpretación.' },
    { t: 'ref', ids: ['creswell', 'cohenManion', 'linconGuba', 'creswellMixed'] },

    { t: 'h2', x: 'Tipos de investigación aplicables en educación y ciencias sociales' },
    { t: 'read', x: [
      'Cada ficha indica qué se puede afirmar con ese tipo de investigación, qué lo distingue de los tipos ' +
      'vecinos con los que suele confundirse, cómo se dimensiona, qué guía de reporte corresponde y el párrafo ' +
      'de declaración para la sección de método.'
    ]},
    { t: 'fichas', id: 'tipoedu', x: [

      /* ---------- cuantitativo ---------- */
      { titulo: 'Experimental con asignación aleatoria', sub: 'Ensayo aleatorizado en aula o institución',
        cat: 'Cuantitativo', alias: 'experimental aleatorizado RCT aula',
        pills: [['Causal', 'v'], ['CONSORT', 'g']],
        campos: [
          ['Qué permite afirmar', 'Que la intervención produjo el cambio observado, porque la asignación aleatoria hace comparables los grupos respecto de los factores que afectan el aprendizaje, incluidos los no medidos.'],
          ['Decisión central', 'La unidad de aleatorización. Aleatorizar estudiantes dentro de la misma aula contamina los grupos: comparten docente y se comunican entre sí. En la práctica educativa casi siempre hay que aleatorizar aulas, secciones o instituciones, lo que convierte el estudio en un ensayo por conglomerados.'],
          ['Consecuencia estadística', 'Correlación intraconglomerado y efecto de diseño. En rendimiento académico el coeficiente intraclase suele situarse entre 0,10 y 0,25 según el nivel de agregación, de modo que el tamaño requerido se multiplica varias veces.'],
          ['Qué declarar', 'Método de generación de la secuencia, ocultamiento de la asignación, quién estuvo enmascarado (en educación rara vez los participantes), fidelidad de implementación y contaminación entre grupos.'],
          ['Tamaño de muestra', 'SS-4 o SS-5 para el cálculo individual, y después SS-13 para el efecto de diseño.'],
          ['Guía de reporte', 'CONSORT 2025 y su extensión para conglomerados; TIDieR para describir la intervención.']
        ],
        redaccion: 'Se realizó un estudio experimental con asignación aleatoria por conglomerados, en el que la unidad de aleatorización fue [aula, sección o institución] y la unidad de análisis el estudiante. Se aleatorizaron [número] conglomerados mediante [procedimiento], con un promedio de [m] estudiantes por conglomerado. El tamaño de muestra incorporó un efecto de diseño calculado con un coeficiente de correlación intraconglomerado de [valor], tomado de [referencia]. La intervención se describe conforme a la lista TIDieR y su fidelidad de implementación se verificó mediante [procedimiento].',
        refs: ['shadish', 'hedges', 'consort', 'tidier'] },

      { titulo: 'Cuasi-experimental con grupo control no equivalente', sub: 'Dos secciones, pretest y postest',
        cat: 'Cuantitativo', alias: 'cuasiexperimental grupo control no equivalente pretest postest',
        pills: [['Más frecuente', 'g'], ['Confusión por selección', 'r']],
        campos: [
          ['Qué es', 'Se aplica la intervención a un grupo y se compara con otro que no la recibe, pero los grupos son secciones o cursos ya constituidos. Notación de Campbell y Stanley: grupo A, O₁ X O₂; grupo B, O₁ — O₂.'],
          ['Qué permite afirmar', 'Que hubo diferencia entre grupos en el cambio observado. La atribución causal queda condicionada a que los grupos fueran comparables, lo que no está garantizado.'],
          ['Cómo fortalecerlo', 'Medición basal del desenlace y de las covariables relevantes (rendimiento previo, nivel socioeconómico, motivación inicial); análisis de covarianza con el valor basal como covariable; o emparejamiento por puntaje de propensión. Reportar explícitamente las diferencias basales.'],
          ['Error de análisis que invalida el estudio', 'Aplicar una prueba t pareada en cada grupo por separado y concluir efecto porque en el grupo experimental resultó significativa y en el control no. El contraste correcto es la diferencia entre grupos del cambio, o el modelo con el basal como covariable.'],
          ['Amenazas a la validez a declarar', 'Selección, maduración, regresión a la media, historia, mortalidad experimental diferencial, efecto de la medición repetida e interacción entre selección y maduración.'],
          ['Guía de reporte', 'TREND, o CONSORT adaptado con declaración explícita de la no aleatorización; ROBINS-I para evaluar sesgo.']
        ],
        redaccion: 'Se realizó un estudio cuasi-experimental con grupo control no equivalente y mediciones antes y después de la intervención. La asignación no fue aleatoria: se trabajó con [secciones o cursos] previamente constituidos, por lo que la comparabilidad inicial de los grupos no está garantizada por el diseño. Se midieron al inicio [desenlace y covariables] y el análisis se ajustó por el valor basal del desenlace mediante análisis de covarianza, además de [estrategia adicional]. Las amenazas a la validez interna propias de este diseño, en particular la selección y la maduración diferencial, se discuten en el apartado de limitaciones.',
        refs: ['shadish', 'campbellStanley', 'cohenManion'] },

      { titulo: 'Series temporales interrumpidas en educación', sub: 'Evaluación de una política o una reforma',
        cat: 'Cuantitativo', alias: 'series temporales interrumpidas politica educativa reforma',
        pills: [['Políticas', 't']],
        campos: [
          ['Qué es', 'Múltiples mediciones del indicador antes y después de la fecha en que se introdujo una política, una norma o un programa, con modelado del cambio de nivel y del cambio de pendiente.'],
          ['Cuándo es el diseño correcto', 'Cuando existe una serie de datos administrativos acumulados (matrícula, deserción, resultados de evaluaciones nacionales, asistencia) y una fecha de intervención identificable.'],
          ['Requisitos', 'Al menos ocho puntos antes y ocho después como regla práctica; fecha de intervención precisa; modelado de autocorrelación y de estacionalidad propia del ciclo escolar.'],
          ['Amenaza principal', 'Otra reforma o cambio concurrente en la misma fecha. Se mitiga con una serie de control: otra región o tipo de institución no afectada.'],
          ['Guía de reporte', 'RECORD para estudios con datos administrativos de rutina.']
        ],
        redaccion: 'Se empleó un diseño de series temporales interrumpidas con [número] mediciones [mensuales, bimestrales o anuales] de [indicador], correspondientes a los [periodo] previos y los [periodo] posteriores a la implementación de [política o programa] en [fecha]. Se ajustó un modelo de regresión segmentada que estimó el cambio inmediato de nivel y el cambio de pendiente respecto de la tendencia preexistente, con corrección de autocorrelación mediante [método] y control de la estacionalidad del ciclo escolar. Como control concurrente se incorporó la serie de [ámbito no expuesto].',
        refs: ['shadish', 'record'] },

      { titulo: 'Regresión discontinua y diferencias en diferencias', sub: 'Umbrales administrativos y reformas focalizadas',
        cat: 'Cuantitativo', alias: 'regresion discontinua diferencias en diferencias politica beca',
        pills: [['Políticas', 't'], ['Cuasi-experimental', 'g']],
        campos: [
          ['Regresión discontinua', 'Cuando el acceso a un programa depende de cruzar un umbral en una variable continua (puntaje de admisión, índice de pobreza, nota de corte de una beca), se compara a quienes quedaron apenas por encima con quienes quedaron apenas por debajo. Cerca del umbral, estar a un lado o al otro es prácticamente aleatorio.'],
          ['Qué estima', 'El efecto local en el umbral, no el efecto promedio de todo el programa. Ese límite debe declararse.'],
          ['Diferencias en diferencias', 'Compara el cambio en el grupo expuesto a una reforma con el cambio en el mismo periodo en un grupo no expuesto, controlando las diferencias estables y las tendencias comunes.'],
          ['Supuesto que lo sostiene', 'Tendencias paralelas: en ausencia de la reforma, ambos grupos habrían seguido trayectorias paralelas. Se evalúa con varios periodos previos.'],
          ['Verificaciones obligatorias', 'En regresión discontinua, prueba de densidad de la variable de asignación en el umbral para descartar manipulación, y sensibilidad a la ventana. En diferencias en diferencias, inspección y contraste de las tendencias previas.']
        ],
        redaccion: 'Se empleó un diseño de [regresión discontinua aprovechando el umbral de [valor] en [variable de asignación] / diferencias en diferencias comparando [grupo expuesto] con [grupo de comparación]]. [En regresión discontinua:] El efecto se estimó mediante regresión local a ambos lados del punto de corte con selección de ventana óptima y análisis de sensibilidad a su amplitud, y se verificó la ausencia de manipulación mediante una prueba de discontinuidad de la densidad; el estimado corresponde al efecto local en el umbral. [En diferencias en diferencias:] El supuesto de tendencias paralelas se evaluó con [número] periodos previos y el modelo incluyó efectos fijos de unidad y de periodo con errores estándar agrupados.',
        refs: ['shadish', 'hernan'] },

      { titulo: 'Descriptivo y correlacional', sub: 'El alcance más frecuente y el más mal usado',
        cat: 'Cuantitativo', alias: 'descriptivo correlacional alcance transversal encuesta',
        pills: [['Transversal', 't'], ['Mal usado', 'r']],
        campos: [
          ['Qué permite afirmar', 'El descriptivo: cómo se distribuye el fenómeno. El correlacional: que dos variables covarían en la muestra. Ninguno de los dos permite afirmar que una produce la otra.'],
          ['El error característico del área', 'Titular el estudio «influencia de X en Y» o «X y su impacto en Y» y luego reportar un coeficiente de correlación. El coeficiente de correlación no mide influencia ni impacto: mide covariación lineal. Los verbos admisibles son «se relaciona con» y «se asocia con».'],
          ['Qué reportar además del coeficiente', 'El coeficiente de determinación, que es la varianza compartida, y el intervalo de confianza. Una correlación de 0,30 comparte el 9 % de la varianza, y presentar eso como una relación importante es una sobrelectura verificable.'],
          ['Cuándo el correlacional es suficiente', 'En fases exploratorias de un campo poco estudiado, en la validación concurrente de instrumentos y cuando la relación nunca se podrá manipular experimentalmente. Debe declararse el alcance y mantenerse el lenguaje.'],
          ['Tamaño de muestra', 'SS-9 para la correlación; SS-16 si el análisis es una regresión múltiple.']
        ],
        redaccion: 'Se realizó un estudio de enfoque cuantitativo, de alcance [descriptivo o correlacional], diseño no experimental y corte transversal. Dado que las variables se midieron de manera simultánea y no se manipuló ninguna de ellas, el estudio permite establecer la relación entre [variables] pero no la dirección causal de dicha relación, por lo que los resultados se expresan en términos de asociación. Se reportó el coeficiente de [Pearson o Spearman] con su intervalo de confianza del 95 % y el coeficiente de determinación.',
        refs: ['hernandezSampieri', 'cohenManion', 'mukaka'] },

      { titulo: 'Causal-comparativo o ex post facto', sub: 'Grupos ya formados, sin manipulación',
        cat: 'Cuantitativo', alias: 'causal comparativo ex post facto grupos formados',
        pills: [['Comparativo', 't']],
        campos: [
          ['Qué es', 'Se comparan grupos que ya difieren en una característica que el investigador no asignó (tipo de institución, modalidad de estudio, condición socioeconómica) respecto de un desenlace.'],
          ['Qué permite afirmar', 'Que los grupos difieren en el desenlace. La atribución al factor que los distingue queda sujeta a que no existan otras diferencias sistemáticas, lo que casi nunca puede sostenerse.'],
          ['Cómo fortalecerlo', 'Declarar y ajustar por las covariables que distinguen a los grupos; construir un grafo causal; usar emparejamiento o puntaje de propensión. El nombre «causal-comparativo» no autoriza el lenguaje causal.'],
          ['Confusión con el cuasi-experimental', 'En el cuasi-experimental el investigador aplica la intervención aunque no aleatorice. En el causal-comparativo no interviene en absoluto: el factor ya estaba. Es observacional.']
        ],
        redaccion: 'Se realizó un estudio de alcance comparativo, de tipo causal-comparativo o ex post facto, en el que los grupos se encontraban previamente constituidos según [característica] y el investigador no intervino en su conformación. En consecuencia, las diferencias observadas en [desenlace] se interpretan como asociaciones y no como efectos del factor que distingue a los grupos, y el análisis se ajustó por [covariables] identificadas previamente como posibles fuentes de confusión.',
        refs: ['shadish', 'cohenManion', 'hernandezSampieri'] },

      { titulo: 'Encuesta, panel y estudio de tendencia', sub: 'Diseños longitudinales no experimentales',
        cat: 'Cuantitativo', alias: 'encuesta panel tendencia cohorte longitudinal',
        pills: [['Longitudinal', 't']],
        campos: [
          ['Encuesta transversal', 'Una sola medición en una muestra de la población. Permite estimar prevalencias y asociaciones, no cambios.'],
          ['Estudio de panel', 'Las mismas personas medidas en varios momentos. Permite observar el cambio dentro del individuo y es el diseño longitudinal más informativo. Su problema es la atrición.'],
          ['Estudio de tendencia', 'Muestras distintas de la misma población en momentos distintos. Permite ver el cambio poblacional pero no el individual: lo que cambia puede ser la composición de la población y no las personas.'],
          ['Estudio de cohorte en educación', 'Un grupo definido por haber ingresado en un mismo momento, seguido a lo largo de su trayectoria. Es el diseño apropiado para deserción, rezago y titulación.'],
          ['Cuál elegir', 'Si la pregunta es sobre cambio individual, panel o cohorte. Si es sobre cambio poblacional, tendencia. Si es sobre estado actual, transversal. Confundirlos produce conclusiones sobre individuos basadas en datos poblacionales, que es una forma de falacia ecológica.'],
          ['Análisis', 'Panel y cohorte requieren modelos de medidas repetidas, modelos multinivel o ecuaciones de estimación generalizadas, porque las mediciones del mismo sujeto están correlacionadas.']
        ],
        redaccion: 'Se realizó un estudio de [encuesta transversal / panel / tendencia / cohorte] con [número] mediciones realizadas en [momentos]. [En panel o cohorte:] Las mediciones corresponden a los mismos participantes, por lo que el análisis consideró la correlación intraindividual mediante [modelos mixtos o ecuaciones de estimación generalizadas], y la atrición fue de [porcentaje], cuyas características se compararon con las de los participantes retenidos. [En tendencia:] Las mediciones corresponden a muestras independientes de la misma población, por lo que los resultados describen el cambio poblacional y no la trayectoria individual.',
        refs: ['cohenManion', 'twisk', 'raudenbush'] },

      { titulo: 'Estudio psicométrico o instrumental', sub: 'Construcción, adaptación y validación de instrumentos',
        cat: 'Cuantitativo', alias: 'psicometrico instrumental validacion escala factorial',
        pills: [['Validación', 't'], ['Muy demandado', 'v']],
        campos: [
          ['Qué es', 'Un estudio cuyo objeto es el instrumento mismo: su estructura interna, su fiabilidad y su validez. No se estudia una relación entre variables sino la calidad de la medición.'],
          ['Qué se reporta como mínimo', 'Validez de contenido con panel de jueces (índice de validez de contenido o coeficiente V de Aiken); estructura interna con análisis factorial exploratorio y confirmatorio, con sus índices de ajuste; consistencia interna con alfa y omega; estabilidad temporal con coeficiente de correlación intraclase; validez convergente y discriminante.'],
          ['Error más frecuente del área', 'Reportar solo el alfa de Cronbach y titular el estudio «validación». El alfa es consistencia interna, depende del número de ítems y no es evidencia de validez. Un instrumento puede tener alfa de 0,92 y medir un constructo distinto del que declara.'],
          ['Invarianza de medición', 'Si el instrumento se va a usar para comparar grupos (sexo, nivel, modalidad), hay que demostrar invarianza configural, métrica y escalar. Sin eso, las diferencias observadas pueden deberse a que el instrumento funciona distinto en cada grupo.'],
          ['Tamaño de muestra', 'SS-18: de 5 a 10 participantes por ítem con mínimo de 200 a 300; 200 por grupo si se evalúa invarianza; de 30 a 50 para la submuestra de estabilidad temporal.'],
          ['Guía de reporte', 'COSMIN; guía de Beaton y colaboradores para la adaptación transcultural.']
        ],
        redaccion: 'Se realizó un estudio instrumental de [construcción, adaptación transcultural o validación] de [instrumento] en [población]. El proceso siguió [las etapas de Beaton y colaboradores para la adaptación transcultural / los nueve pasos propuestos por Boateng y colaboradores]. La validez de contenido se evaluó mediante [índice] con un panel de [n] jueces. La estructura interna se examinó con análisis factorial exploratorio en una submuestra y confirmatorio en la otra, con [método de estimación] y evaluación del ajuste mediante [índices y sus valores de corte]. La consistencia interna se estimó con el alfa de Cronbach y el omega de McDonald, y la estabilidad temporal con el coeficiente de correlación intraclase en una submuestra de [n] participantes reevaluados a las [intervalo] semanas. [Si corresponde:] Se evaluó la invarianza de medición entre [grupos] en sus niveles configural, métrico y escalar.',
        refs: ['boateng', 'streiner', 'kline', 'mokkink', 'beaton'] },

      { titulo: 'Modelos de ecuaciones estructurales', sub: 'Contraste de un modelo teórico completo',
        cat: 'Cuantitativo', alias: 'ecuaciones estructurales SEM PLS mediacion moderacion',
        pills: [['Avanzado', 'g'], ['Teoría explícita', 'v']],
        campos: [
          ['Qué es', 'Un conjunto de técnicas que estiman simultáneamente las relaciones entre variables latentes y sus indicadores, lo que permite contrastar un modelo teórico completo con todas sus rutas a la vez.'],
          ['Cuándo corresponde', 'Cuando existe una teoría que especifica un conjunto de relaciones, con mediaciones y moderaciones, y el interés es contrastar el modelo como un todo y no una relación aislada.'],
          ['Requisito ineludible', 'El modelo debe estar especificado antes de ver los datos. Modificar las rutas hasta que los índices de ajuste mejoren produce un modelo que describe la muestra y no replica.'],
          ['Qué se reporta', 'Modelo de medida (cargas, fiabilidad compuesta, varianza extraída media, validez discriminante por el criterio de Fornell-Larcker o la razón de correlaciones heterorrasgo-monorrasgo) y modelo estructural (coeficientes de ruta con intervalos por remuestreo, R² y tamaños de efecto f²).'],
          ['Estimación por covarianzas o por mínimos cuadrados parciales', 'La primera requiere muestras grandes y normalidad multivariada, y permite contrastar el ajuste global. La segunda admite muestras moderadas y es predictiva, pero no entrega una prueba de ajuste global; en ciencias sociales latinoamericanas es la más usada por razones de tamaño de muestra.']
        ],
        redaccion: 'El modelo teórico se contrastó mediante modelos de ecuaciones estructurales con estimación por [máxima verosimilitud sobre la matriz de covarianzas / mínimos cuadrados parciales]. El modelo fue especificado a priori a partir de [teoría] y no se realizaron modificaciones posteriores guiadas por los índices de ajuste. Se evaluó primero el modelo de medida mediante [cargas factoriales, fiabilidad compuesta, varianza extraída media y validez discriminante por la razón heterorrasgo-monorrasgo] y luego el modelo estructural mediante los coeficientes de ruta con intervalos de confianza obtenidos por remuestreo de [número] submuestras.',
        refs: ['kline', 'hairPls', 'hayes'] },

      { titulo: 'Modelos multinivel', sub: 'Estudiantes en aulas, aulas en escuelas',
        cat: 'Cuantitativo', alias: 'multinivel jerarquico HLM anidado aulas escuelas',
        pills: [['Datos anidados', 'v'], ['Obligatorio en educación', 'v']],
        campos: [
          ['Por qué son casi obligatorios en educación', 'Los datos educativos son jerárquicos por naturaleza: los estudiantes están en aulas, las aulas en instituciones, las instituciones en territorios. Ignorar esa estructura produce errores estándar subestimados y conclusiones falsamente seguras.'],
          ['Qué permiten que otros modelos no', 'Separar la varianza atribuible al estudiante de la atribuible al aula y a la institución, y estimar si el efecto de una variable individual cambia según el contexto, lo que se llama pendiente aleatoria.'],
          ['Qué se reporta', 'Coeficiente de correlación intraclase, que indica qué proporción de la varianza se sitúa en cada nivel; coeficientes de efectos fijos; varianzas de los efectos aleatorios; reducción de varianza al añadir predictores en cada nivel.'],
          ['Requisito de tamaño', 'Lo que determina la potencia para los efectos de nivel superior es el número de unidades de ese nivel, no el número de estudiantes. Con diez escuelas, la potencia para efectos de escuela es baja aunque haya dos mil estudiantes.']
        ],
        redaccion: 'Dado que los datos presentan estructura jerárquica, con estudiantes anidados en [aulas e instituciones], el análisis se realizó mediante modelos multinivel. Se estimó primero el modelo nulo para obtener el coeficiente de correlación intraclase y cuantificar la proporción de varianza situada en cada nivel. Posteriormente se incorporaron los predictores de nivel [individual y contextual], y se evaluó la presencia de pendientes aleatorias para [variable]. La potencia para los efectos de nivel superior está determinada por el número de [aulas o instituciones] incluidas, que fue de [número].',
        refs: ['raudenbush', 'hedges', 'twisk'] },

      /* ---------- cualitativo ---------- */
      { titulo: 'Fenomenología', sub: 'La estructura de la experiencia vivida',
        cat: 'Cualitativo', alias: 'fenomenologia descriptiva hermeneutica Colaizzi Giorgi van Manen',
        pills: [['Experiencia', 't']],
        campos: [
          ['Qué busca', 'La estructura esencial de un fenómeno tal como lo vive quien lo experimenta, dejando de lado las explicaciones teóricas previas.'],
          ['Descriptiva o hermenéutica', 'La descriptiva, de raíz husserliana, busca la esencia del fenómeno y exige poner entre paréntesis los supuestos del investigador. La hermenéutica, de raíz heideggeriana, asume que la interpretación es inevitable y trabaja con ella de forma explícita. No son intercambiables y la elección debe declararse.'],
          ['Procedimientos de análisis', 'Colaizzi, en siete pasos, es el más usado en ciencias de la salud y educación. Giorgi propone cinco pasos descriptivos. Van Manen trabaja con cuatro existenciales y con la escritura como método.'],
          ['Qué no es', 'Una serie de entrevistas resumidas por temas. Si el análisis se detiene en agrupar lo que dijeron los participantes, es análisis temático y debe llamarse así.'],
          ['Número de participantes', 'De 10 a 15 habitualmente, justificado por poder informativo (SS-20) y no por una cifra convencional.'],
          ['Guía de reporte', 'COREQ o SRQR.']
        ],
        redaccion: 'Se realizó un estudio cualitativo con abordaje fenomenológico [descriptivo o hermenéutico], orientado a comprender la estructura de la experiencia de [fenómeno] en [participantes]. La información se recolectó mediante entrevistas en profundidad [número] con guía semiestructurada, hasta alcanzar la suficiencia conforme al criterio de poder informativo. El análisis siguió los [siete pasos de Colaizzi / cinco pasos de Giorgi / procedimiento de van Manen], documentándose [la puesta entre paréntesis de los supuestos previos del investigador, en el abordaje descriptivo / el proceso interpretativo y la reflexividad, en el hermenéutico]. El reporte sigue la guía [COREQ o SRQR].',
        refs: ['vanManen', 'giorgi', 'colaizzi', 'coreq', 'malterud'] },

      { titulo: 'Teoría fundamentada', sub: 'Construir teoría desde los datos',
        cat: 'Cualitativo', alias: 'teoria fundamentada grounded theory Charmaz Strauss Glaser codificacion',
        pills: [['Genera teoría', 'v'], ['Exigente', 'r']],
        campos: [
          ['Qué busca', 'Construir una teoría sustantiva sobre un proceso social, no describir experiencias. El producto es un conjunto de categorías relacionadas que explican cómo ocurre algo.'],
          ['Las tres tradiciones', 'Glaseriana o clásica: emergencia, sin marco previo. Straussiana: codificación abierta, axial y selectiva con paradigma de codificación. Constructivista de Charmaz: codificación inicial y focalizada, con reconocimiento explícito de la co-construcción. Hay que declarar cuál se sigue, porque los procedimientos difieren.'],
          ['Requisitos que la definen', 'Muestreo teórico, es decir, decidir a quién entrevistar después según lo que el análisis necesita; comparación constante; memos analíticos; y recolección y análisis simultáneos. Sin estos cuatro elementos no es teoría fundamentada.'],
          ['Error más frecuente', 'Llamar teoría fundamentada a un estudio en que se hicieron todas las entrevistas primero y se codificaron después. Eso imposibilita el muestreo teórico y, por lo tanto, la saturación teórica.'],
          ['Número de participantes', 'De 20 a 30 habitualmente, pero el número no se fija de antemano: se determina por saturación teórica.'],
          ['Guía de reporte', 'COREQ o SRQR; algunas revistas piden declarar la tradición y el procedimiento de codificación.']
        ],
        redaccion: 'Se realizó un estudio cualitativo con abordaje de teoría fundamentada en su vertiente [clásica, straussiana o constructivista], con el propósito de construir una teoría sustantiva sobre [proceso social]. La recolección y el análisis se realizaron de manera simultánea e iterativa. El muestreo fue inicialmente intencional y luego teórico: los participantes posteriores se seleccionaron en función de las categorías que el análisis requería desarrollar. Se empleó el método de comparación constante y se elaboraron memos analíticos a lo largo de todo el proceso. La codificación siguió las fases de [codificación abierta, axial y selectiva / codificación inicial y focalizada]. La recolección se detuvo al alcanzar la saturación teórica, definida como [criterio operativo], tras [número] entrevistas.',
        refs: ['charmaz', 'straussCorbin', 'glaser', 'coreq'] },

      { titulo: 'Etnografía y etnografía educativa', sub: 'La cultura del aula o de la institución',
        cat: 'Cualitativo', alias: 'etnografia educativa observacion participante cultura aula',
        pills: [['Campo prolongado', 't']],
        campos: [
          ['Qué busca', 'Comprender la cultura de un grupo: sus prácticas, significados compartidos y reglas implícitas, desde dentro y en su contexto natural.'],
          ['Requisito no negociable', 'Permanencia prolongada en el campo. Tres visitas al aula no constituyen una etnografía. La inmersión es el método.'],
          ['Técnicas', 'Observación participante con la secuencia descriptiva, focalizada y selectiva de Spradley; notas de campo; entrevistas a informantes clave; análisis de documentos y artefactos.'],
          ['Variantes', 'Etnografía crítica, que incorpora el análisis de las relaciones de poder. Autoetnografía, en que el investigador es también sujeto, y que exige un tratamiento explícito de la reflexividad.'],
          ['Qué se reporta', 'Duración y frecuencia de la permanencia en el campo, rol adoptado por el investigador, número y perfil de informantes, y el proceso de reflexividad.']
        ],
        redaccion: 'Se realizó un estudio etnográfico [educativo o crítico] en [escenario], con una permanencia en el campo de [duración] y una frecuencia de [frecuencia]. El investigador adoptó el rol de [observador participante, participante observador], documentado en el diario de campo. La observación siguió la secuencia descriptiva, focalizada y selectiva propuesta por Spradley. Se realizaron entrevistas a [número] informantes clave y se analizaron [documentos y artefactos]. El proceso de reflexividad se documentó mediante [procedimiento].',
        refs: ['spradley', 'cohenManion', 'coreq'] },

      { titulo: 'Estudio de caso', sub: 'Yin y Stake no son lo mismo',
        cat: 'Cualitativo', alias: 'estudio de caso Yin Stake unidades de analisis replicacion',
        pills: [['Múltiples fuentes', 'v'], ['Muy mal usado', 'r']],
        campos: [
          ['Qué es', 'La indagación en profundidad de un caso delimitado dentro de su contexto real, con múltiples fuentes de evidencia que se triangulan.'],
          ['Yin frente a Stake', 'Yin lo plantea como un diseño con proposiciones teóricas, unidades de análisis definidas, lógica de replicación entre casos y cadena de evidencia auditable: es más cercano al razonamiento cuasi-experimental. Stake lo plantea como indagación naturalista e interpretativa, con casos intrínsecos, instrumentales y colectivos. Hay que declarar cuál se sigue.'],
          ['El error más extendido del área', 'Llamar «estudio de caso» a la aplicación de una encuesta en una sola institución. Si hay una sola fuente de datos y no hay delimitación del caso ni triangulación, es un estudio transversal en una institución, no un estudio de caso.'],
          ['Cuántos casos', 'Uno, si el caso es crítico, extremo, revelador o longitudinal. Varios, con lógica de replicación literal (resultados similares esperados) o teórica (resultados distintos por razones previstas). El número no se justifica por representatividad.'],
          ['Qué se reporta', 'La delimitación del caso y sus límites temporales y espaciales, las unidades de análisis, las fuentes de evidencia, el procedimiento de triangulación y la cadena de evidencia.']
        ],
        redaccion: 'Se realizó un estudio de caso [único o múltiple] conforme al enfoque de [Yin o Stake]. El caso se delimitó como [definición del caso, con sus límites temporales y espaciales] y las unidades de análisis fueron [unidades]. Se emplearon [número] fuentes de evidencia: [entrevistas, observación, documentos, registros, artefactos], cuyos hallazgos se triangularon mediante [procedimiento]. [En diseño múltiple:] Los casos se seleccionaron con lógica de replicación [literal o teórica], según la cual se esperaba [resultado esperado y su fundamento]. Se mantuvo una base de datos del caso y una cadena de evidencia que permite rastrear cada conclusión hasta su fuente.',
        refs: ['yin', 'stake', 'cohenManion'] },

      { titulo: 'Investigación-acción y acción participativa', sub: 'Investigar transformando',
        cat: 'Cualitativo', alias: 'investigacion accion participativa ciclos docente Freire',
        pills: [['Sociocrítico', 'g'], ['Transformación', 'v']],
        campos: [
          ['Qué busca', 'Transformar una práctica a la vez que se la investiga, mediante ciclos de planificación, acción, observación y reflexión conducidos con los propios participantes.'],
          ['Qué la distingue de un cuasi-experimento', 'El propósito y la posición. No se busca estimar el efecto de una intervención sobre un desenlace, sino mejorar la práctica junto con quienes la ejercen. Los participantes son coinvestigadores y participan en las decisiones del estudio.'],
          ['Variantes', 'Investigación-acción del docente sobre su propia práctica; investigación-acción colaborativa entre docentes; investigación-acción participativa de raíz freiriana, con énfasis en la concientización y en la transformación de condiciones estructurales.'],
          ['Qué se reporta', 'Número y descripción de los ciclos, qué se decidió en cada reflexión y cómo modificó el ciclo siguiente, grado de participación de los actores en cada etapa, y evidencia del cambio en la práctica.'],
          ['Criterios de calidad propios', 'Validez democrática, de resultado, de proceso, catalítica y dialógica, además de los criterios generales de rigor cualitativo.']
        ],
        redaccion: 'Se realizó una investigación-acción [del docente, colaborativa o participativa] con el propósito de transformar [práctica] en [escenario]. El estudio se organizó en [número] ciclos de planificación, acción, observación y reflexión, desarrollados entre [fechas]. Los participantes intervinieron como coinvestigadores en [etapas en que participaron: definición del problema, diseño de las acciones, análisis, decisiones sobre el ciclo siguiente]. En cada ciclo se documentaron las decisiones adoptadas en la fase de reflexión y su incidencia en el ciclo posterior. Los criterios de calidad considerados fueron la validez democrática, de proceso, de resultado, catalítica y dialógica.',
        refs: ['freire', 'cohenManion', 'srqr'] },

      { titulo: 'Análisis temático, de contenido y del discurso', sub: 'Tres cosas distintas que se confunden',
        cat: 'Cualitativo', alias: 'analisis tematico contenido discurso Braun Clarke Krippendorff Fairclough',
        pills: [['Muy usados', 'v'], ['Confundidos', 'r']],
        campos: [
          ['Análisis temático reflexivo', 'Procedimiento de Braun y Clarke en seis fases: familiarización, codificación, generación de temas iniciales, revisión de temas, definición y denominación, y redacción. Los temas se construyen, no emergen por sí solos, y el investigador es parte activa de su construcción. Las autoras han señalado explícitamente que la saturación y la fiabilidad entre codificadores no son criterios apropiados en esta variante.'],
          ['Análisis de contenido', 'Sistematiza el contenido de un corpus con un libro de códigos definido, unidades de análisis explícitas y, cuando es cuantitativo, fiabilidad entre codificadores medida con kappa o con el alfa de Krippendorff. Puede ser inductivo o deductivo.'],
          ['Análisis del discurso', 'No describe contenidos sino analiza cómo el lenguaje construye realidades, posiciones de sujeto y relaciones de poder. En la vertiente crítica de Fairclough se trabaja en tres dimensiones: el texto, la práctica discursiva y la práctica social.'],
          ['Cómo elegir', 'Si la pregunta es qué dicen, análisis de contenido. Si es qué significados se construyen, análisis temático. Si es cómo el lenguaje produce efectos y qué relaciones de poder sostiene, análisis del discurso.'],
          ['Error frecuente', 'Declarar análisis del discurso y presentar categorías de contenido con citas, sin ningún análisis de las operaciones del lenguaje. Lo que se hizo fue análisis de contenido y debe llamarse así.']
        ],
        redaccion: 'El análisis de la información se realizó mediante [análisis temático reflexivo conforme a las seis fases de Braun y Clarke / análisis de contenido conforme al procedimiento de Krippendorff / análisis crítico del discurso en las tres dimensiones propuestas por Fairclough]. [En análisis de contenido:] Se definió como unidad de análisis [unidad] y se elaboró un libro de códigos con definiciones, criterios de inclusión y ejemplos; la codificación fue realizada de manera independiente por [número] codificadores y la concordancia se evaluó mediante [kappa o alfa de Krippendorff], obteniéndose un valor de [valor]. [En análisis temático reflexivo:] La construcción de los temas fue un proceso activo del equipo investigador, documentado mediante memos, y no se empleó la fiabilidad entre codificadores ni la saturación como criterios de calidad, conforme a las precisiones de las autoras del método.',
        refs: ['braunClarke', 'braunClarke2021', 'krippendorff', 'fairclough'] },

      { titulo: 'Investigación narrativa y biográfica', sub: 'Historias de vida y trayectorias',
        cat: 'Cualitativo', alias: 'narrativa biografica historia de vida trayectoria relato',
        pills: [['Pocos participantes', 't']],
        campos: [
          ['Qué busca', 'Comprender la experiencia a través de la forma en que las personas la organizan en relato: qué secuencia construyen, qué hitos marcan, qué sentido otorgan.'],
          ['Qué analiza', 'No solo el contenido de lo narrado sino la estructura de la narración: la trama, los personajes, los puntos de giro, lo que se omite.'],
          ['Número de participantes', 'Pocos, a veces uno solo, con entrevistas sucesivas y profundas. El criterio es la riqueza del relato y no el número.'],
          ['Uso en educación', 'Muy productiva para estudiar trayectorias docentes, procesos de formación de la identidad profesional y experiencias de inclusión o exclusión educativa.']
        ],
        redaccion: 'Se realizó un estudio cualitativo de abordaje narrativo con [número] participantes, a quienes se entrevistó en [número] encuentros sucesivos. El análisis atendió tanto al contenido de los relatos como a su estructura narrativa, identificando [trama, hitos, puntos de giro y silencios]. Los relatos se restituyeron a los participantes para su validación antes del análisis final.',
        refs: ['cohenManion', 'srqr'] },

      /* ---------- mixtos y otros ---------- */
      { titulo: 'Diseños mixtos de Creswell', sub: 'La integración es lo que define el diseño',
        cat: 'Mixtos y otros', alias: 'mixtos Creswell convergente secuencial explicativo exploratorio integracion',
        pills: [['Integración', 'v'], ['GRAMMS', 'g']],
        campos: [
          ['Convergente paralelo', 'Los componentes cuantitativo y cualitativo se recogen en el mismo periodo, se analizan por separado y se comparan o combinan en la interpretación. Se usa cuando se quiere una comprensión más completa del mismo fenómeno.'],
          ['Secuencial explicativo', 'Primero el cuantitativo, después el cualitativo para explicar los resultados. Se usa cuando los resultados cuantitativos requieren interpretación: por qué el efecto fue menor en un grupo, qué explica un hallazgo inesperado.'],
          ['Secuencial exploratorio', 'Primero el cualitativo, después el cuantitativo. Se usa cuando no se sabe qué medir o no existen instrumentos adecuados: lo cualitativo identifica los constructos y lo cuantitativo los mide. Es la ruta habitual para construir un instrumento.'],
          ['Embebido', 'Un componente está dentro de otro, como una evaluación de proceso cualitativa dentro de un ensayo.'],
          ['Multifásico', 'Varias fases sucesivas en un programa de investigación, frecuente en evaluación de programas.'],
          ['Qué se declara obligatoriamente', 'Propósito de la mezcla, momento de la integración, prioridad de cada componente y punto de interfaz donde los datos se conectan. Sin esto, hay dos estudios en un documento.'],
          ['Guía de reporte', 'GRAMMS, además de la guía de cada componente.']
        ],
        redaccion: 'Se realizó un estudio de métodos mixtos con diseño [convergente paralelo / secuencial explicativo / secuencial exploratorio / embebido / multifásico]. El propósito de la mezcla fue [complementariedad, explicación, desarrollo de instrumento, triangulación o expansión]. La prioridad recayó en el componente [cuantitativo o cualitativo]. La fase [primera] consistió en [descripción] y la fase [segunda] en [descripción]. La integración se realizó en [el muestreo, la recolección, el análisis o la interpretación] mediante [procedimiento concreto: tabla de contraste entre resultados, narrativa entretejida, transformación de datos cualitativos en variables, selección de participantes de la fase cualitativa a partir de los resultados cuantitativos]. El reporte sigue la guía GRAMMS y, para cada componente, [guías respectivas].',
        refs: ['creswellMixed', 'creswell'] },

      { titulo: 'Investigación basada en diseño', sub: 'Diseñar, probar y teorizar en ciclos',
        cat: 'Mixtos y otros', alias: 'investigacion basada en diseño design-based research DBR ciclos',
        pills: [['Pragmático', 'g'], ['Innovación educativa', 't']],
        campos: [
          ['Qué es', 'Un enfoque que desarrolla una intervención educativa y una teoría sobre su funcionamiento de manera simultánea, mediante ciclos iterativos de diseño, implementación, análisis y rediseño en contextos reales de aula.'],
          ['Qué la distingue de un cuasi-experimento', 'El producto es doble: una intervención que funciona y unos principios de diseño que explican por qué funciona. El cuasi-experimento solo estima si funcionó.'],
          ['Fases', 'Análisis y exploración del problema; diseño y construcción de la solución; evaluación y reflexión. Las tres se recorren varias veces.'],
          ['Qué se reporta', 'Número de ciclos, qué cambió entre uno y otro y por qué, los principios de diseño resultantes, y la evidencia que sostiene cada principio.'],
          ['Riesgo', 'Sin documentación rigurosa de los ciclos y de las decisiones, el estudio se vuelve indistinguible de un relato de experiencia docente.']
        ],
        redaccion: 'Se realizó una investigación basada en diseño con [número] ciclos iterativos desarrollados entre [fechas] en [escenario]. Cada ciclo comprendió las fases de análisis del problema, diseño y construcción de la solución, e implementación con evaluación y reflexión. Las decisiones de rediseño adoptadas al término de cada ciclo se documentaron junto con la evidencia que las sustentó. El estudio produjo dos resultados: [la intervención en su versión final] y [los principios de diseño], cada uno de los cuales se respalda en [evidencia].',
        refs: ['dbr', 'mckenney', 'creswell'] },

      { titulo: 'Evaluación de programas', sub: 'CIPP, Kirkpatrick y teoría del cambio',
        cat: 'Mixtos y otros', alias: 'evaluacion de programas CIPP Kirkpatrick teoria del cambio',
        pills: [['Evaluación', 'g']],
        campos: [
          ['Modelo CIPP', 'Evalúa cuatro dominios: contexto (necesidades y condiciones), insumos (recursos y estrategia), proceso (implementación) y producto (resultados). Permite evaluar un programa en marcha y no solo al final.'],
          ['Niveles de Kirkpatrick', 'Reacción (satisfacción), aprendizaje (conocimientos y habilidades), conducta (transferencia a la práctica) y resultados (impacto organizacional). La mayoría de las evaluaciones de capacitación se detienen en el nivel 1, que es el menos informativo.'],
          ['Teoría del cambio', 'Explicita la cadena de supuestos: qué insumos producen qué actividades, qué productos inmediatos, qué resultados intermedios y qué impacto final, y bajo qué condiciones. Permite evaluar dónde se rompió la cadena cuando el programa no funcionó.'],
          ['Qué evaluación corresponde', 'Formativa si el propósito es mejorar el programa en marcha; sumativa si es decidir sobre su continuidad; de proceso si interesa la implementación; de impacto si interesa el efecto atribuible.'],
          ['Guía de reporte', 'SQUIRE 2.0 para intervenciones de mejora; RE-AIM para dimensiones de alcance y mantenimiento.']
        ],
        redaccion: 'Se realizó una evaluación [formativa o sumativa] del programa [nombre] conforme al modelo [CIPP de Stufflebeam / de cuatro niveles de Kirkpatrick]. [Con CIPP:] Se evaluaron los dominios de contexto, insumos, proceso y producto mediante [fuentes e instrumentos por dominio]. [Con Kirkpatrick:] La evaluación abarcó los niveles de [reacción, aprendizaje, conducta y resultados], medidos respectivamente con [instrumentos]. Se explicitó previamente la teoría del cambio del programa, que establece la cadena de [insumos, actividades, productos, resultados intermedios e impacto], lo que permitió identificar en qué eslabón se produjeron las discrepancias observadas.',
        refs: ['stufflebeam', 'kirkpatrick', 'reaim', 'squire'] },

      { titulo: 'Estudio Delphi y métodos de consenso', sub: 'Cuando no hay evidencia y la pregunta es normativa',
        cat: 'Mixtos y otros', alias: 'Delphi consenso expertos rondas competencias',
        pills: [['Consenso', 'g']],
        campos: [
          ['Cuándo corresponde', 'Cuando la pregunta es normativa y no empírica: qué competencias debe tener un egresado, qué indicadores deben priorizarse, qué contenidos debe incluir un currículo, qué criterios definen una buena práctica.'],
          ['Lo que debe declararse antes de empezar', 'Criterios de selección y número de expertos; número de rondas; escala de calificación; definición numérica de consenso; criterio de estabilidad; y regla de eliminación o conservación de ítems.'],
          ['Variantes', 'Delphi clásico, con primera ronda abierta. Delphi modificado, que parte de un listado derivado de la literatura. Técnica de grupo nominal, presencial y con discusión. Conferencia de consenso.'],
          ['Qué no es', 'Una encuesta de opinión a expertos. Sin anonimato entre participantes, sin retroalimentación agregada entre rondas y sin criterio de consenso previo, no es un Delphi.'],
          ['Tamaño del panel', 'SS-21: de 15 a 30 expertos con representación de perfiles; de 5 a 10 jueces para validez de contenido, con el umbral del índice correspondiente al número de jueces.']
        ],
        redaccion: 'Se realizó un estudio Delphi [clásico o modificado] de [número] rondas con un panel de [n] expertos seleccionados conforme a los criterios de [criterios de experticia verificables]. En cada ronda los participantes calificaron los enunciados de forma anónima mediante una escala [descripción], y recibieron la retroalimentación agregada del panel antes de la ronda siguiente. Se definió a priori el consenso como [definición numérica] y la estabilidad como [criterio]. La deserción entre rondas fue de [porcentaje] y se reporta el número de participantes en cada una.',
        refs: ['hsu', 'jandhyala'] },

      { titulo: 'Estudio bibliométrico y cienciométrico', sub: 'La producción del campo como objeto',
        cat: 'Mixtos y otros', alias: 'bibliometrico cienciometrico mapeo cientifico VOSviewer bibliometrix',
        pills: [['Mapeo', 't']],
        campos: [
          ['Dos familias de análisis', 'Análisis de desempeño: producción por año, país, institución, autor y revista, citas e índices. Mapeo científico: coocurrencia de palabras clave, coautoría, cocitación y acoplamiento bibliográfico, con visualización en redes.'],
          ['Qué debe declararse', 'Base de datos y fecha exacta de extracción; ecuación de búsqueda completa; tipos de documento incluidos; procedimiento de desambiguación de autores e instituciones; software y versión.'],
          ['Limitación propia', 'La cobertura de la base determina el resultado. Scopus y Web of Science no indexan lo mismo y ambas subrepresentan la producción en español y la publicada en revistas regionales, lo que es especialmente relevante en educación y ciencias sociales latinoamericanas.'],
          ['Qué no es', 'Una revisión sistemática. No evalúa la calidad ni sintetiza los hallazgos de los estudios: describe la producción.']
        ],
        redaccion: 'Se realizó un estudio bibliométrico con análisis de desempeño y mapeo científico sobre [tema]. Los metadatos se extrajeron de [base de datos] el [fecha exacta], mediante la ecuación [ecuación completa], incluyéndose [tipos de documento] publicados entre [años], con un total de [n] registros. Se realizó desambiguación manual de nombres de autores e instituciones. El análisis se ejecutó en [software y versión]. Se reconoce como limitación que la cobertura de la base empleada subrepresenta la producción publicada en español y en revistas regionales.',
        refs: ['donthu', 'aria'] },

      { titulo: 'Revisiones en educación y ciencias sociales', sub: 'Sistemática, de alcance, integrativa y metasíntesis',
        cat: 'Mixtos y otros', alias: 'revision sistematica alcance integrativa metasintesis educacion',
        pills: [['Síntesis', 'g'], ['PRISMA', 'g']],
        campos: [
          ['Sistemática con meta-análisis', 'Cuando la pregunta es específica y hay suficientes estudios con medidas comparables. En educación es frecuente combinar diferencias de medias estandarizadas de intervenciones pedagógicas; la heterogeneidad suele ser alta y el modelo de efectos aleatorios con intervalo de predicción es obligatorio.'],
          ['De alcance', 'Cuando la pregunta es amplia y el propósito es mapear qué se ha investigado, con qué diseños y qué vacíos quedan. No evalúa riesgo de sesgo ni combina resultados.'],
          ['Integrativa', 'Permite incluir estudios cuantitativos, cualitativos y teóricos sobre un mismo tema, con una síntesis narrativa estructurada. Es frecuente y legítima en educación, pero exige declarar el procedimiento de síntesis y no solo describir los estudios uno por uno.'],
          ['Metasíntesis cualitativa', 'Sintetiza hallazgos de estudios cualitativos para producir una interpretación de segundo orden. Procedimientos: metaetnografía de Noblit y Hare, síntesis temática, síntesis de marco.'],
          ['Lo que distingue una revisión de una recopilación', 'Protocolo previo registrado, estrategia de búsqueda reproducible y documentada por base de datos, y selección y extracción por duplicado. Sin esos tres elementos es una revisión narrativa.'],
          ['Guías de reporte', 'PRISMA 2020; PRISMA-ScR para revisiones de alcance; ENTREQ para síntesis cualitativa.']
        ],
        redaccion: 'Se realizó una revisión [sistemática con meta-análisis / de alcance / integrativa / metasíntesis cualitativa] conforme a la declaración [PRISMA 2020 / PRISMA-ScR / ENTREQ], con protocolo registrado previamente en [registro] con el código [código]. La búsqueda se ejecutó en [bases de datos], sin restricción de idioma ni de fecha de publicación, con fecha de última actualización [fecha]. La selección y la extracción se realizaron de manera independiente y por duplicado. [Si hay síntesis estadística:] Los estimados se combinaron mediante el método de varianza inversa bajo un modelo de efectos aleatorios, y la heterogeneidad se cuantificó con τ², I² y el intervalo de predicción.',
        refs: ['prisma', 'cohenManion'] }
    ]},

    { t: 'h2', x: 'Acervo teórico de educación y ciencias sociales' },
    { t: 'read', x: [
      'Igual que en enfermería, la teoría debe hacer trabajo verificable en el manuscrito: definir el constructo, ' +
      'orientar la medición y dar lenguaje a la interpretación. Las fichas indican qué explica cada teoría, qué ' +
      'constructos aporta y qué instrumentos derivan de ella.'
    ]},
    { t: 'fichas', id: 'teoedu', x: [
      { titulo: 'Vygotsky · Zona de desarrollo próximo', sub: 'Mediación social del aprendizaje', cat: 'Aprendizaje',
        campos: [['Constructos que aporta', 'Zona de desarrollo próximo, mediación, andamiaje, internalización, herramientas culturales.'],
          ['Qué explica', 'Por qué el aprendizaje ocurre primero en la interacción y luego se internaliza, y por qué la ayuda ajustada produce más avance que la enseñanza frontal.'],
          ['Tipos de estudio', 'Cuasi-experimental de intervenciones de andamiaje o tutoría entre pares; cualitativo del proceso de mediación en el aula; investigación basada en diseño.'],
          ['Operacionalización', 'Medición de desempeño asistido frente a desempeño autónomo; análisis de la interacción docente-estudiante; escalas de percepción de apoyo.']],
        redaccion: 'El estudio se sustentó en la teoría sociocultural de Vygotsky, particularmente en el concepto de zona de desarrollo próximo, según el cual el aprendizaje se produce en la interacción con otros más capaces antes de internalizarse. En consecuencia, [intervención] se diseñó como andamiaje ajustado y [desenlace] se midió como [desempeño asistido o autónomo].',
        refs: ['vygotsky', 'cohenManion'] },

      { titulo: 'Ausubel · Aprendizaje significativo', sub: 'Organizadores previos y estructura cognitiva', cat: 'Aprendizaje',
        campos: [['Constructos', 'Aprendizaje significativo frente a memorístico, organizadores previos, diferenciación progresiva, reconciliación integradora.'],
          ['Qué explica', 'Por qué el nuevo contenido se retiene cuando se ancla en lo que el estudiante ya sabe, y por qué la evaluación de conocimientos previos no es un trámite.'],
          ['Tipos de estudio', 'Cuasi-experimental de estrategias con organizadores previos o mapas conceptuales; estudios de retención a mediano plazo.'],
          ['Operacionalización', 'Pruebas de conocimientos previos; evaluación de la estructura conceptual mediante mapas; medición de retención diferida además de la inmediata.']],
        redaccion: 'El marco teórico fue la teoría del aprendizaje significativo de Ausubel, que sostiene que la nueva información se incorpora de modo estable cuando se relaciona con la estructura cognitiva previa del estudiante. El estudio evaluó [intervención basada en organizadores previos o mapas conceptuales] y midió la retención tanto inmediata como diferida a [plazo].',
        refs: ['ausubel'] },

      { titulo: 'Deci y Ryan · Autodeterminación', sub: 'Autonomía, competencia y vínculo', cat: 'Motivación',
        campos: [['Constructos', 'Necesidades psicológicas básicas de autonomía, competencia y vínculo; continuo de motivación desde la desmotivación hasta la motivación intrínseca; apoyo a la autonomía frente al control.'],
          ['Qué explica', 'Por qué los incentivos externos pueden reducir la motivación intrínseca, y por qué las aulas que apoyan la autonomía producen mayor persistencia.'],
          ['Tipos de estudio', 'Transversal analítico de motivación y desempeño; cuasi-experimental de intervenciones de apoyo a la autonomía; modelos de ecuaciones estructurales del modelo completo.'],
          ['Instrumentos derivados', 'Academic Motivation Scale; Basic Psychological Needs Scale; Learning Climate Questionnaire.']],
        redaccion: 'El estudio se fundamentó en la teoría de la autodeterminación de Ryan y Deci, que identifica la autonomía, la competencia y el vínculo como necesidades psicológicas básicas cuya satisfacción determina la calidad de la motivación. Las variables [enumerar] se midieron con [instrumentos derivados de la teoría] y los resultados se interpretan en términos del continuo motivacional propuesto por los autores.',
        refs: ['decRyan'] },

      { titulo: 'Bandura · Autoeficacia y teoría cognitiva social', sub: 'Creencias de capacidad y modelado', cat: 'Motivación',
        campos: [['Constructos', 'Autoeficacia específica del dominio, expectativas de resultado, aprendizaje vicario, determinismo recíproco, agencia.'],
          ['Qué explica', 'Por qué dos estudiantes con la misma capacidad obtienen resultados distintos, y por qué el modelado de pares es una estrategia instruccional potente.'],
          ['Requisito de medición', 'La autoeficacia es específica del dominio y de la tarea. Una escala de autoeficacia general no sirve para predecir el desempeño en matemáticas.'],
          ['Tipos de estudio', 'Transversal analítico; cuasi-experimental de intervenciones por las cuatro fuentes; análisis de mediación.']],
        redaccion: 'El estudio incorporó el constructo de autoeficacia de Bandura, entendido como la creencia en la propia capacidad de ejecutar con éxito una tarea específica, cuyas fuentes son los logros de ejecución, la experiencia vicaria, la persuasión verbal y los estados fisiológicos y afectivos. La autoeficacia se midió con una escala específica para [dominio y tarea], dado el carácter situado del constructo.',
        refs: ['bandura'] },

      { titulo: 'Zimmerman · Aprendizaje autorregulado', sub: 'Previsión, desempeño y autorreflexión', cat: 'Aprendizaje',
        campos: [['Constructos', 'Tres fases cíclicas: previsión (análisis de la tarea y creencias automotivadoras), desempeño (autocontrol y autoobservación) y autorreflexión (autojuicio y autorreacción).'],
          ['Qué explica', 'Cómo los estudiantes gestionan su propio aprendizaje y por qué la enseñanza explícita de estrategias mejora el rendimiento.'],
          ['Instrumentos derivados', 'Motivated Strategies for Learning Questionnaire (MSLQ); escalas de estrategias de aprendizaje; protocolos de pensamiento en voz alta.'],
          ['Tipos de estudio', 'Transversal analítico de estrategias y rendimiento; cuasi-experimental de programas de enseñanza de estrategias; estudios con medición de procesos durante la tarea.']],
        redaccion: 'El marco teórico fue el modelo de aprendizaje autorregulado de Zimmerman, que describe tres fases cíclicas de previsión, desempeño y autorreflexión. Las estrategias de autorregulación se midieron con [instrumento] y la intervención se orientó a la enseñanza explícita de estrategias correspondientes a la fase de [fase].',
        refs: ['zimmerman'] },

      { titulo: 'Sweller · Carga cognitiva', sub: 'Intrínseca, extrínseca y pertinente', cat: 'Aprendizaje',
        campos: [['Constructos', 'Carga cognitiva intrínseca (propia de la complejidad del contenido), extrínseca (causada por el diseño instruccional) y pertinente (dedicada a construir esquemas); memoria de trabajo limitada; efecto del ejemplo resuelto, de la atención dividida y de la redundancia.'],
          ['Qué explica', 'Por qué ciertos diseños instruccionales producen mejor aprendizaje con el mismo contenido, y por qué el material multimedia mal diseñado perjudica.'],
          ['Ventaja metodológica', 'Genera predicciones precisas y contrastables sobre efectos instruccionales concretos, lo que permite diseños experimentales limpios.'],
          ['Instrumentos derivados', 'Escalas de esfuerzo mental percibido; medidas de eficiencia instruccional que combinan desempeño y carga; medidas fisiológicas de carga.']],
        redaccion: 'El estudio se sustentó en la teoría de la carga cognitiva de Sweller, que distingue la carga intrínseca, la extrínseca y la pertinente, y postula las limitaciones de la memoria de trabajo. La intervención manipuló [característica del diseño instruccional] con el propósito de reducir la carga extrínseca, y se midieron el desempeño y la carga cognitiva percibida mediante [instrumentos], reportándose además la eficiencia instruccional.',
        refs: ['sweller'] },

      { titulo: 'TAM, UTAUT y TPACK', sub: 'Aceptación de tecnología y conocimiento docente', cat: 'Tecnología educativa',
        campos: [['Modelo de aceptación tecnológica', 'Utilidad percibida y facilidad de uso percibida determinan la actitud y la intención de uso. Es el modelo más usado en estudios de adopción de plataformas y herramientas digitales.'],
          ['UTAUT y UTAUT2', 'Integra expectativa de desempeño, expectativa de esfuerzo, influencia social, condiciones facilitadoras y, en la segunda versión, motivación hedónica, valor del precio y hábito.'],
          ['TPACK', 'El conocimiento del docente para integrar tecnología no es la suma de conocimiento tecnológico, pedagógico y del contenido, sino su intersección. Permite evaluar formación docente más allá del manejo instrumental de herramientas.'],
          ['Tipos de estudio', 'Transversal analítico con modelos de ecuaciones estructurales; instrumental de validación de escalas TAM, UTAUT o TPACK; cuasi-experimental de programas de formación docente.'],
          ['Advertencia', 'Estos modelos predicen intención de uso, que no es lo mismo que uso efectivo ni que aprendizaje. Si el desenlace de interés es el aprendizaje, el modelo de aceptación no lo cubre.']],
        redaccion: 'El estudio se sustentó en [el modelo de aceptación tecnológica de Davis / la teoría unificada de aceptación y uso de tecnología en su segunda versión / el marco TPACK de Mishra y Koehler]. Los constructos [enumerar] se midieron con [instrumento validado] y el modelo se contrastó mediante [ecuaciones estructurales]. Se reconoce que el modelo predice [intención de uso o conocimiento docente percibido] y no el aprendizaje de los estudiantes, que no constituye desenlace de este estudio.',
        refs: ['davisTam', 'venkatesh', 'mishraKoehler'] },

      { titulo: 'Garrison · Comunidad de indagación', sub: 'Presencia cognitiva, social y docente', cat: 'Tecnología educativa',
        campos: [['Constructos', 'Tres presencias que configuran la experiencia educativa en entornos en línea: cognitiva, social y docente.'],
          ['Qué explica', 'Por qué la educación en línea funciona o fracasa más allá de la plataforma: lo que importa es la configuración de las tres presencias.'],
          ['Instrumentos derivados', 'Community of Inquiry Survey, con versiones en español validadas.'],
          ['Tipos de estudio', 'Transversal analítico de las tres presencias y su relación con satisfacción, permanencia y aprendizaje; análisis de contenido de foros para medir presencia cognitiva; instrumental.']],
        redaccion: 'El estudio se fundamentó en el marco de la comunidad de indagación de Garrison, Anderson y Archer, que identifica las presencias cognitiva, social y docente como componentes de la experiencia educativa en entornos mediados por tecnología. Las tres presencias se midieron con [instrumento] y [desenlace] se interpretó en función de su configuración.',
        refs: ['garrison'] },

      { titulo: 'Knowles, Mezirow y Kolb', sub: 'Aprendizaje de adultos, transformativo y experiencial', cat: 'Educación de adultos',
        campos: [['Andragogía de Knowles', 'Supuestos sobre el adulto que aprende: necesidad de saber por qué, autoconcepto de autonomía, papel de la experiencia previa, disposición ligada a la tarea vital, orientación al problema y motivación interna.'],
          ['Aprendizaje transformativo de Mezirow', 'El aprendizaje profundo ocurre cuando el adulto revisa críticamente los supuestos con que interpreta su experiencia, a partir de un dilema desorientador.'],
          ['Ciclo experiencial de Kolb', 'Experiencia concreta, observación reflexiva, conceptualización abstracta y experimentación activa. Fundamenta el diseño de prácticas, simulación y aprendizaje basado en problemas.'],
          ['Tipos de estudio', 'Cualitativo de procesos de transformación de perspectiva; cuasi-experimental de metodologías experienciales; evaluación de programas de formación profesional continua.']],
        redaccion: 'El estudio se sustentó en [la andragogía de Knowles / la teoría del aprendizaje transformativo de Mezirow / el ciclo de aprendizaje experiencial de Kolb]. En consecuencia, [intervención formativa] se diseñó conforme a [los supuestos del adulto que aprende / la promoción de la reflexión crítica de supuestos a partir de un dilema desorientador / las cuatro fases del ciclo experiencial], y [desenlace] se midió mediante [instrumento o procedimiento].',
        refs: ['knowles', 'mezirow', 'kolb'] },

      { titulo: 'Bourdieu, Freire y Bernstein', sub: 'Capital cultural, pedagogía crítica y códigos', cat: 'Sociología de la educación',
        campos: [['Bourdieu', 'Capital cultural, habitus, campo y violencia simbólica. Explica por qué el sistema educativo reproduce desigualdades mientras se presenta como meritocrático.'],
          ['Freire', 'Educación bancaria frente a educación problematizadora, concientización, diálogo, praxis. Es el fundamento de la investigación-acción participativa en América Latina.'],
          ['Bernstein', 'Códigos elaborado y restringido, clasificación y enmarcamiento del currículo, dispositivo pedagógico. Permite analizar cómo la forma del currículo distribuye desigualmente el acceso al conocimiento.'],
          ['Tipos de estudio', 'Transversal analítico de capital cultural y trayectoria educativa; etnografía crítica; investigación-acción participativa; análisis crítico del discurso curricular.'],
          ['Operacionalización del capital cultural', 'Nivel educativo de los padres, bienes culturales del hogar, prácticas de lectura, asistencia a actividades culturales. Son indicadores, no el constructo completo, y conviene declararlo.']],
        redaccion: 'El estudio se sustentó en [la teoría de la reproducción de Bourdieu y Passeron / la pedagogía crítica de Freire / la teoría de los códigos de Bernstein]. El constructo de [capital cultural / concientización / enmarcamiento curricular] se operacionalizó mediante [indicadores], reconociéndose que dichos indicadores constituyen una aproximación parcial al constructo teórico.',
        refs: ['bourdieu', 'freire'] },

      { titulo: 'Bronfenbrenner y Engeström', sub: 'Modelo ecológico y teoría de la actividad', cat: 'Sociología de la educación',
        campos: [['Modelo ecológico de Bronfenbrenner', 'Micro, meso, exo y macrosistema, más el cronosistema. Organiza el análisis de los determinantes del desarrollo y del aprendizaje en niveles anidados.'],
          ['Correspondencia metodológica', 'Su estructura anidada corresponde conceptualmente a los modelos multinivel: estudiante, aula, institución, territorio. Usar Bronfenbrenner y luego analizar con regresión simple desaprovecha el marco.'],
          ['Teoría de la actividad de Engeström', 'El sistema de actividad como unidad de análisis, con sujeto, objeto, instrumentos mediadores, reglas, comunidad y división del trabajo; las contradicciones internas del sistema como motor del cambio.'],
          ['Tipos de estudio', 'Modelos multinivel con predictores de distintos niveles; estudio de caso de un sistema de actividad; investigación basada en diseño con laboratorios de cambio.']],
        redaccion: 'El estudio se organizó conforme al modelo ecológico de Bronfenbrenner, que sitúa los determinantes del desarrollo en niveles anidados. Coherentemente con esa estructura, el análisis se realizó mediante modelos multinivel con predictores de nivel [individual, de aula e institucional], lo que permite estimar la contribución de cada nivel a la varianza del desenlace.',
        refs: ['bronfenbrenner', 'engestrom', 'raudenbush'] },

      { titulo: 'Moscovici, Giddens, Putnam y Sen', sub: 'Representaciones, estructuración, capital social y capacidades', cat: 'Teoría social',
        campos: [['Representaciones sociales de Moscovici', 'Saberes de sentido común socialmente elaborados y compartidos, con un núcleo central estable y elementos periféricos. Metodología propia: asociación libre de palabras, análisis prototípico y categorial, análisis de similitud.'],
          ['Estructuración de Giddens', 'Dualidad de estructura y agencia: las estructuras sociales son a la vez condición y resultado de la acción de los sujetos.'],
          ['Capital social de Putnam y Coleman', 'Redes, normas de reciprocidad y confianza como recursos. Operacionalizable mediante indicadores de participación, confianza interpersonal e institucional y densidad de redes.'],
          ['Enfoque de capacidades de Sen', 'El desarrollo como expansión de las libertades reales; distinción entre recursos, capacidades y funcionamientos. Útil para estudiar desigualdad educativa más allá del acceso.'],
          ['Tipos de estudio', 'Representaciones sociales: cualitativo o mixto con metodología propia. Capital social: transversal analítico con escalas validadas o análisis de redes. Capacidades: mixto con indicadores de funcionamientos.']],
        redaccion: 'El estudio se sustentó en [la teoría de las representaciones sociales de Moscovici / la teoría de la estructuración de Giddens / el enfoque de capital social / el enfoque de capacidades de Sen]. [En representaciones sociales:] Se empleó la metodología propia del enfoque, con asociación libre de palabras a partir del término inductor [término], y análisis prototípico y categorial para identificar el núcleo central y los elementos periféricos de la representación.',
        refs: ['moscovici', 'giddens', 'putnam', 'sen'] }
    ]},

    { t: 'h2', x: 'Rigor y suficiencia en investigación cualitativa' },
    { t: 'read', x: [
      'Los criterios de validez interna, validez externa, fiabilidad y objetividad no se aplican a la ' +
      'investigación cualitativa, porque suponen una realidad única y un investigador externo a ella. Lincoln y ' +
      'Guba propusieron cuatro criterios equivalentes, y cada uno se demuestra con procedimientos concretos que ' +
      'deben estar escritos en el método, no solo nombrados.'
    ]},
    { t: 'tabla', head: ['Criterio', 'A qué responde', 'Procedimientos que lo demuestran', 'Qué escribir'], rows: [
      ['Credibilidad', '¿Los hallazgos representan lo que los participantes quisieron decir?',
       'Permanencia prolongada; triangulación de fuentes, métodos o investigadores; validación por los participantes; búsqueda deliberada de casos negativos; revisión por pares externos al estudio',
       'Qué procedimiento concreto se hizo, cuándo, con cuántos participantes y qué resultó de él'],
      ['Transferibilidad', '¿A qué otros contextos podrían aplicarse estos hallazgos?',
       'Descripción densa del contexto, de los participantes y de las condiciones del estudio, suficiente para que el lector juzgue',
       'La descripción del escenario y de los participantes, no una afirmación de generalizabilidad'],
      ['Dependibilidad', '¿El proceso fue coherente, documentado y rastreable?',
       'Auditoría externa del proceso; pista de auditoría con todas las decisiones metodológicas y su fecha; diario de investigación',
       'Quién auditó, qué revisó y dónde está el registro de decisiones'],
      ['Confirmabilidad', '¿Los hallazgos derivan de los datos y no de los supuestos del investigador?',
       'Reflexividad documentada; declaración de la posición del investigador; conservación de los datos brutos y de los memos que vinculan datos y conclusiones',
       'La posición del investigador respecto del fenómeno y cómo se gestionó su influencia']
    ]},
    { t: 'box', k: 'warn', h: 'Lo que no demuestra rigor', x:
      'Escribir «se garantizó la credibilidad mediante la triangulación» sin decir qué se trianguló, con qué, ' +
      'cuándo y qué resultó. Nombrar los cuatro criterios en un párrafo y no volver a referirse a ellos. Usar un ' +
      'programa de análisis cualitativo y presentarlo como garantía de rigor: el programa organiza los datos, no ' +
      'valida el análisis.' },
    { t: 'ref', ids: ['linconGuba', 'coreq', 'srqr', 'patton', 'malterud'] },

    { t: 'h2', x: 'Generador: encuadre metodológico para educación y ciencias sociales' },
    { t: 'gen', gen: {
      id: 'genedu',
      titulo: 'Encuadre paradigmático y metodológico',
      nota: 'Produce el párrafo de apertura del método, con la coherencia entre paradigma, enfoque, tipo de investigación y criterios de calidad declarada de forma explícita.',
      campos: [
        { id: 'paradigma', lb: 'Paradigma', t: 'select', ancho: 2, ops: [
          ['positivista', 'Positivista o postpositivista',
           'Esta posición supone la existencia de una realidad aprehensible de manera aproximada y probabilística, lo que justifica el recurso a la medición, al control de la influencia del investigador y a la estimación de parámetros con su precisión'],
          ['interpretativo', 'Interpretativo o constructivista',
           'Esta posición supone que la realidad social se construye en la interacción y que existen múltiples perspectivas legítimas sobre el fenómeno, por lo que el conocimiento se co-construye entre investigador y participantes y no se persigue la generalización estadística sino la comprensión en profundidad'],
          ['sociocrítico', 'Crítico o sociocrítico',
           'Esta posición supone que la realidad social está estructurada por relaciones de poder que la investigación debe hacer visibles, por lo que el investigador asume una posición explícita y los participantes intervienen como coinvestigadores con el propósito de transformar la situación estudiada'],
          ['pragmático', 'Pragmático',
           'Esta posición subordina la discusión ontológica a la utilidad para responder la pregunta, lo que justifica la combinación de procedimientos de distinta naturaleza y su integración deliberada']
        ]},
        { id: 'enfoque', lb: 'Enfoque', t: 'select', ops: ['cuantitativo', 'cualitativo', 'mixto'] },
        { id: 'tipo', lb: 'Tipo de investigación', ancho: 2, ph: 'cuasi-experimental con grupo control no equivalente' },
        { id: 'alcance', lb: 'Alcance', t: 'select', ops: ['exploratorio', 'descriptivo', 'correlacional', 'explicativo', 'comprensivo', 'transformador'] },
        { id: 'escenario', lb: 'Escenario', ancho: 2, ph: 'dos secciones del quinto ciclo de la carrera de enfermería de una universidad privada de Chiclayo' },
        { id: 'participantes', lb: 'Participantes', ancho: 2, ph: '84 estudiantes distribuidos en dos secciones intactas' },
        { id: 'muestreo', lb: 'Procedimiento de selección', ancho: 2, ph: 'muestreo no probabilístico de secciones intactas disponibles en el semestre' },
        { id: 'tecnicas', lb: 'Técnicas e instrumentos', ancho: 2, ph: 'una prueba de rendimiento de 30 ítems con validez de contenido por juicio de expertos y confiabilidad por KR-20 de 0,82' },
        { id: 'analisis', lb: 'Procedimiento de análisis', ancho: 2, ph: 'análisis de covarianza con el pretest como covariable y el tamaño del efecto expresado como d de Cohen' },
        { id: 'calidad', lb: 'Criterios de calidad declarados', ancho: 2,
          ph: 'validez de contenido, confiabilidad interna y control de amenazas a la validez interna mediante medición basal' },
        { id: 'etica', lb: 'Aspectos éticos', ancho: 2,
          ph: 'aprobación del comité institucional, consentimiento informado escrito y anonimización de los datos' }
      ],
      salida: [
        'Encuadre metodológico. El estudio se situó en el paradigma {{paradigma}}. {{paradigma__j}}.',
        'Coherentemente con esa posición, se adoptó un enfoque {{enfoque}}, de alcance {{alcance}}, con un diseño de tipo {{tipo}}.',
        'El escenario fue {{escenario}} y participaron {{participantes}}, seleccionados mediante {{muestreo}}.',
        'La información se recolectó mediante {{tecnicas}}. El análisis se realizó mediante {{analisis}}.',
        'Los criterios de calidad considerados fueron {{calidad}}. En cuanto a los aspectos éticos, el estudio contó con {{etica}}.'
      ]
    }},

    { t: 'quiz', id: 'q-edu', x: [
      { q: 'Un estudio declara paradigma sociocrítico, enfoque cualitativo y, en la sección de muestra, calcula 384 participantes con la fórmula de proporciones. ¿Qué observación corresponde?',
        ops: ['Está bien: toda investigación necesita calcular su muestra', 'Hay incoherencia paradigmática: el cálculo probabilístico responde a una lógica de generalización estadística ajena al paradigma declarado', 'Debió usar muestreo estratificado', 'Debió aumentar el tamaño'],
        ok: 1, fb: 'La incoherencia es de fondo. El paradigma sociocrítico y el enfoque cualitativo no persiguen representatividad estadística, de modo que el cálculo probabilístico no tiene función. Corresponde justificar el número por poder informativo o por saturación, y declarar el muestreo intencional con sus criterios.' },
      { q: 'En un cuasi-experimento con pretest y postest en dos secciones, el autor aplica una prueba t pareada en cada sección y concluye que la intervención funcionó porque fue significativa en la experimental y no en la control. ¿Qué está mal?',
        ops: ['Nada, el razonamiento es correcto', 'El contraste debe ser la diferencia entre grupos del cambio, o un modelo con el pretest como covariable', 'Debió usar prueba no paramétrica', 'Debió aumentar la muestra'],
        ok: 1, fb: 'Que un contraste alcance significación en un grupo y no en el otro puede deberse solo a diferencias de precisión. La comparación de interés es entre grupos: análisis de covarianza con el pretest como covariable, o contraste de la diferencia de cambios. Este error aparece en una proporción muy alta de los cuasi-experimentos del área.' },
      { q: 'Un estudio aplica una encuesta en una sola institución y se titula «estudio de caso». ¿Es correcto?',
        ops: ['Sí, porque es una sola institución', 'No: el estudio de caso exige delimitación del caso y múltiples fuentes de evidencia trianguladas', 'Sí, si la muestra es censal', 'Depende de si sigue a Yin o a Stake'],
        ok: 1, fb: 'Un estudio de caso requiere delimitar el caso con sus límites temporales y espaciales, definir unidades de análisis y usar varias fuentes de evidencia que se triangulan. Una encuesta en una institución es un estudio transversal realizado en una institución, y debe llamarse así.' },
      { q: '¿Qué distingue un estudio de métodos mixtos de dos estudios publicados juntos?',
        ops: ['La extensión del documento', 'La integración explícita en un punto identificable: muestreo, recolección, análisis o interpretación', 'Que ambos componentes tengan el mismo tamaño', 'Que se use el mismo instrumento'],
        ok: 1, fb: 'La integración es el rasgo definitorio. Debe declararse el propósito de la mezcla, el momento de la integración, la prioridad de cada componente y el punto de interfaz concreto donde los datos se conectan. Sin eso, hay dos estudios en un documento.' }
    ]}
  ],

  docente: {
    resumen: 'Sesión de 120 minutos. Producto: el encuadre paradigmático y metodológico de cada estudiante, con la coherencia entre paradigma, tipo de investigación y criterios de calidad verificada por un par.',
    objetivos: [
      'Declarar el paradigma y derivar de él el enfoque, el diseño y los criterios de calidad.',
      'Identificar el tipo de investigación que corresponde a la pregunta y distinguirlo de los tipos vecinos.',
      'Reconocer las incoherencias paradigmáticas más frecuentes del área.',
      'Usar los criterios de Lincoln y Guba con procedimientos concretos y no como una lista nominal.',
      'Conectar la teoría del área con la operacionalización y con la interpretación.'
    ],
    pizarra: [
      { t: '¿Qué asume su estudio sobre la realidad que investiga?', sm: 'La respuesta es su posición ontológica. Casi nadie la ha pensado.' },
      { t: 'Declaró paradigma interpretativo. ¿Para qué calculó una muestra con fórmula?', sm: 'La incoherencia más frecuente del área.' },
      { t: 'Su título dice «influencia de X en Y» y su diseño es correlacional. ¿Qué corrige?', sm: 'El título o el diseño. Lo que no se puede es dejar la contradicción.' },
      { t: '«Se garantizó la credibilidad mediante triangulación». ¿Qué trianguló, con qué y qué resultó?', sm: 'Si no hay respuesta concreta, el criterio está nombrado y no demostrado.' },
      { t: 'Si quita el nombre de la teoría de su marco, ¿cambia algo más en el documento?', sm: 'La misma prueba que en enfermería: la teoría debe hacer trabajo verificable.' },
      { t: 'Aleatorizó o comparó aulas. ¿Su análisis reconoce que los estudiantes de un aula se parecen entre sí?', sm: 'Introduce la necesidad de los modelos multinivel.' }
    ],
    actividad: {
      titulo: 'Auditoría de coherencia paradigmática',
      minutos: 30,
      consigna: 'Cada estudiante escribe en una hoja cinco líneas: paradigma, enfoque, tipo de investigación, procedimiento de selección de participantes y criterios de calidad. Intercambia la hoja con un compañero, que actúa como auditor y debe señalar por escrito toda incoherencia entre las cinco líneas, con la razón de cada observación. Se discuten en plenario únicamente los casos en que el auditor y el autor no se pongan de acuerdo.'
    },
    errores: {
      titulo: 'Encuadre metodológico con siete incoherencias',
      texto: 'La presente investigación es de paradigma sociocrítico, enfoque cuantitativo, tipo descriptivo correlacional causal, diseño no experimental transversal. La población estuvo conformada por 120 estudiantes y la muestra fue de 92, calculada con la fórmula para poblaciones finitas, seleccionada por muestreo no probabilístico por conveniencia. Se aplicó un cuestionario elaborado por la autora, validado por tres expertos y con una confiabilidad de 0,89 que garantiza su validez. Los resultados demuestran la influencia de la motivación en el rendimiento académico, con una correlación de Pearson de 0,42 (p < 0,001), lo que evidencia una relación alta.',
      fallas: [
        'El paradigma sociocrítico es incompatible con un estudio cuantitativo descriptivo sin participación ni propósito transformador.',
        '«Descriptivo correlacional causal» mezcla tres alcances incompatibles entre sí.',
        'Se calcula la muestra con fórmula probabilística y se declara selección por conveniencia.',
        'La confiabilidad no garantiza la validez: son propiedades distintas, y el alfa depende del número de ítems.',
        'Tres expertos es un número bajo para validez de contenido, y no se reporta el índice obtenido ni el umbral aplicado.',
        '«Demuestran la influencia» es lenguaje causal en un diseño correlacional transversal.',
        'Una correlación de 0,42 comparte el 17,6 % de la varianza y no es una relación alta; falta el intervalo de confianza y el coeficiente de determinación.'
      ]
    },
    rubrica: [
      ['El paradigma está declarado y es coherente con el enfoque', 4],
      ['El tipo de investigación corresponde a la pregunta y está bien nombrado', 4],
      ['El procedimiento de selección es coherente con el paradigma', 4],
      ['La teoría del área define los constructos y orienta la medición', 4],
      ['Los criterios de calidad están demostrados con procedimientos concretos', 4],
      ['El lenguaje usado corresponde a lo que el diseño permite afirmar', 4],
      ['En estudios mixtos, la integración está declarada con su punto de interfaz', 4]
    ]
  }
});
