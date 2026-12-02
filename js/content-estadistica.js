/* ============================================================
   M10 · MÉTODOS ESTADÍSTICOS
   Descriptivo, bivariado y multivariado; y la distinción entre
   correlación, asociación, concordancia, predicción y causalidad
   ============================================================ */

M({
  id: 'estadistica', k: 'M10', grupo: 'Métodos',
  navTitulo: 'Análisis estadístico y tipos de relación',
  titulo: 'Métodos estadísticos: del descriptivo al multivariado, y qué tipo de relación se está estudiando',
  lede: 'La decisión estadística más consecuente no es qué prueba usar, sino qué tipo de relación se está ' +
        'estudiando. Correlación, asociación, concordancia, predicción y causalidad son cinco preguntas ' +
        'distintas, con cinco medidas distintas y cinco lenguajes distintos.',
  pills: [['Cinco tipos de relación', 'g'], ['Selector de prueba', 'v'],
          ['Descriptivo, bivariado y multivariado', 't'], ['Escenarios orientadores', 'v']],
  bloques: [

    { t: 'h2', x: 'Cinco preguntas distintas que se confunden en una sola' },
    { t: 'read', x: [
      'Este es el núcleo del módulo y la fuente del error más extendido en los trabajos de iniciación: tratar ' +
      'como equivalentes cinco preguntas que no lo son. La consecuencia no es un detalle de nomenclatura. ' +
      'Determina qué medida se calcula, qué se puede concluir y qué verbo se puede usar en el título.',
      'La prueba para distinguirlas es preguntarse qué se querría hacer con la respuesta. Si se quiere saber si ' +
      'dos cosas varían juntas, es correlación. Si se quiere saber si un grupo tiene más desenlace que otro, es ' +
      'asociación. Si se quiere saber si dos mediciones del mismo fenómeno dan lo mismo, es concordancia. Si se ' +
      'quiere estimar la probabilidad de algo en una persona concreta, es predicción. Si se quiere saber qué ' +
      'pasaría si se interviniera, es causalidad.'
    ]},
    { t: 'tabla', head: ['Tipo de relación', 'Pregunta que responde', 'Medida que corresponde',
                         'Verbo admisible', 'Lo que no se puede concluir'], rows: [
      ['<b>Correlación</b>',
       '¿Estas dos variables numéricas varían juntas y con qué intensidad?',
       'Coeficiente de Pearson, Spearman o tau de Kendall, con intervalo de confianza y coeficiente de determinación',
       '«se correlaciona con», «covaría con»',
       'Que una produzca la otra; ni siquiera cuál sería la dependiente'],
      ['<b>Asociación</b>',
       '¿La frecuencia o el nivel del desenlace difiere según la exposición, más allá del azar y de la confusión?',
       'Razón de prevalencias, riesgo relativo, razón de momios, razón de tasas, razón de riesgos instantáneos, diferencia de medias',
       '«se asocia con», «es más frecuente en»',
       'Que la exposición cause el desenlace, salvo que el diseño lo permita'],
      ['<b>Concordancia</b>',
       '¿Dos observadores o dos métodos que miden lo mismo obtienen el mismo valor?',
       'Coeficiente de correlación intraclase, kappa, límites de concordancia de Bland y Altman',
       '«concuerda con», «es consistente con»',
       'Que un método sea mejor que otro; para eso hace falta una referencia externa'],
      ['<b>Predicción</b>',
       '¿Con qué exactitud puedo estimar la probabilidad del desenlace en una persona a partir de sus datos?',
       'Estadístico C o área bajo la curva, calibración, beneficio neto; sensibilidad y especificidad en pruebas',
       '«predice», «discrimina», «clasifica»',
       'Que los predictores causen el desenlace; un buen predictor puede ser una consecuencia'],
      ['<b>Causalidad</b>',
       '¿Qué ocurriría con el desenlace si se modificara la exposición?',
       'Efecto causal promedio, diferencia o razón de riesgos bajo intervención, con supuestos de identificación declarados',
       '«produce», «causa», «el efecto de»',
       'Nada más allá de la población, el contraste y las condiciones en que se estimó']
    ]},
    { t: 'box', k: 'warn', h: 'Los cuatro deslizamientos que un revisor detecta de inmediato', x:
      '<b>Primero.</b> Reportar un coeficiente de correlación entre una variable numérica y una dicotómica, o ' +
      'entre dos categóricas, y llamarlo «correlación». Con una dicotómica y una numérica corresponde una ' +
      'diferencia de medias; con dos categóricas, una medida de asociación de tabla de contingencia.<br><br>' +
      '<b>Segundo.</b> Usar correlación para evaluar concordancia entre dos métodos de medición. Dos métodos ' +
      'pueden correlacionar 0,99 y diferir sistemáticamente en diez unidades. Lo que corresponde es el ' +
      'coeficiente de correlación intraclase y el análisis de Bland y Altman.<br><br>' +
      '<b>Tercero.</b> Titular «influencia», «impacto» o «efecto» un estudio que reporta una correlación o una ' +
      'razón de momios de un transversal. El diseño no soporta ese verbo.<br><br>' +
      '<b>Cuarto.</b> Interpretar los coeficientes de un modelo predictivo como efectos. En un modelo de ' +
      'predicción las variables entran por su capacidad de anticipar el desenlace, no por su papel causal, y ' +
      'algunas pueden ser consecuencias del desenlace mismo.' },
    { t: 'ref', ids: ['mukaka', 'bland', 'hernan', 'greenlandP', 'altman'] },

    { t: 'h2', x: 'Escenarios orientadores' },
    { t: 'read', x: [
      'Lea cada escenario y decida qué tipo de relación plantea y qué medida corresponde, antes de abrir la ' +
      'respuesta. Son los casos en que la clase se equivoca con más frecuencia.'
    ]},
    { t: 'pasos', x: [
      { n: 1, titulo: 'Horas de estudio y nota final en 180 estudiantes', x: [
        { t: 'box', k: 'concept', h: 'Tipo de relación', x: '<b>Correlación.</b> Dos variables numéricas, ninguna manipulada, sin que la pregunta designe una como desenlace de la otra en sentido causal.' },
        { t: 'box', k: 'mean', h: 'Qué reportar', x: 'Coeficiente de Pearson si la relación es lineal y las distribuciones admisibles, o Spearman si no. Siempre con intervalo de confianza, con el coeficiente de determinación y con el diagrama de dispersión. Si la pregunta real es cuánto sube la nota por cada hora adicional, entonces es una regresión y el coeficiente β es la medida.' },
        { t: 'box', k: 'warn', h: 'Lo que no se puede escribir', x: '«Las horas de estudio influyen en la nota» ni «determinan el rendimiento». Podría ser al contrario: quien va bien estudia con más confianza y dedicación. La correlación no distingue la dirección.' }
      ]},
      { n: 2, titulo: 'Prevalencia de ansiedad en estudiantes que trabajan y en quienes no trabajan', x: [
        { t: 'box', k: 'concept', h: 'Tipo de relación', x: '<b>Asociación.</b> Hay una exposición (trabajar), un desenlace (ansiedad) y dos grupos que se comparan.' },
        { t: 'box', k: 'mean', h: 'Qué reportar', x: 'Razón de prevalencias con intervalo de confianza del 95 %, estimada con regresión de Poisson con varianza robusta si la prevalencia supera el 10 %, y ajustada por los confusores identificados en el grafo causal. La razón de momios sobreestimaría la magnitud con un desenlace frecuente.' },
        { t: 'box', k: 'warn', h: 'Error típico', x: 'Reportar un coeficiente de correlación entre «trabaja o no trabaja» y el puntaje de ansiedad. Con una variable dicotómica y una numérica la medida es la diferencia de medias; con ansiedad dicotomizada por punto de corte, la razón de prevalencias.' }
      ]},
      { n: 3, titulo: 'Presión arterial medida con un tensiómetro nuevo y con el de referencia, en 90 pacientes', x: [
        { t: 'box', k: 'concept', h: 'Tipo de relación', x: '<b>Concordancia.</b> Dos métodos que miden la misma magnitud en las mismas personas.' },
        { t: 'box', k: 'mean', h: 'Qué reportar', x: 'Coeficiente de correlación intraclase declarando modelo y forma, y análisis de Bland y Altman con el sesgo medio y los límites de concordancia. Esos límites se comparan con la diferencia clínicamente tolerable, que debe declararse antes.' },
        { t: 'box', k: 'warn', h: 'Error típico', x: 'Reportar correlación de Pearson de 0,96 y concluir que los equipos son intercambiables. Si el equipo nuevo mide sistemáticamente 8 mmHg menos, la correlación es casi perfecta y los equipos no son intercambiables.' }
      ]},
      { n: 4, titulo: 'Un puntaje para anticipar mortalidad a 30 días en pacientes que llegan a emergencia', x: [
        { t: 'box', k: 'concept', h: 'Tipo de relación', x: '<b>Predicción.</b> El objetivo es estimar la probabilidad individual, no explicar el mecanismo.' },
        { t: 'box', k: 'mean', h: 'Qué reportar', x: 'Discriminación con el estadístico C, calibración con gráfico, pendiente e intercepto, y utilidad clínica con curva de decisión. Validación interna por remuestreo con corrección del optimismo, y validación externa si es posible. Tamaño según los criterios de Riley (SS-15).' },
        { t: 'box', k: 'warn', h: 'Error típico', x: 'Interpretar los coeficientes del modelo como factores de riesgo e inferir que intervenir sobre ellos mejoraría el desenlace. En un modelo predictivo una variable puede ser una consecuencia precoz del desenlace y aun así predecirlo bien.' }
      ]},
      { n: 5, titulo: 'Un programa educativo de enfermería y el control glucémico a los seis meses', x: [
        { t: 'box', k: 'concept', h: 'Tipo de relación', x: '<b>Causalidad</b>, si hubo asignación aleatoria. Si los grupos se formaron por decisión de los participantes o del servicio, es <b>asociación</b> y debe tratarse como tal.' },
        { t: 'box', k: 'mean', h: 'Qué reportar', x: 'Diferencia de medias ajustada por el valor basal mediante análisis de covarianza, con intervalo de confianza del 95 %, y análisis por intención de tratar. Si no hubo aleatorización, además ajuste por confusores derivados del grafo y análisis de sensibilidad.' },
        { t: 'box', k: 'warn', h: 'Error típico', x: 'Analizar el cambio dentro de cada grupo por separado y concluir efecto porque en el grupo intervenido la diferencia pre-post resultó significativa. El contraste correcto es entre grupos.' }
      ]},
      { n: 6, titulo: 'Satisfacción laboral y rotación de personal, con datos de 14 hospitales', x: [
        { t: 'box', k: 'concept', h: 'Tipo de relación', x: '<b>Asociación con estructura jerárquica.</b> Los trabajadores están anidados en hospitales, de modo que las observaciones no son independientes.' },
        { t: 'box', k: 'mean', h: 'Qué reportar', x: 'Modelo multinivel con efecto aleatorio de hospital, con el coeficiente de correlación intraclase para cuantificar la varianza situada en el nivel institucional. Con 14 hospitales, la potencia para efectos de nivel institucional es limitada y debe declararse.' },
        { t: 'box', k: 'warn', h: 'Error típico', x: 'Analizar los 1 200 trabajadores como observaciones independientes. Los intervalos de confianza resultan falsamente estrechos y las conclusiones falsamente seguras.' }
      ]},
      { n: 7, titulo: 'Cumplimiento de un protocolo y mortalidad, con el cumplimiento medido después del ingreso', x: [
        { t: 'box', k: 'concept', h: 'Tipo de relación', x: '<b>Asociación con riesgo de causalidad inversa.</b> Los pacientes más graves pueden recibir menos cumplimiento del protocolo precisamente por su gravedad.' },
        { t: 'box', k: 'mean', h: 'Qué reportar', x: 'Razón de riesgos ajustada por gravedad al ingreso medida antes del cumplimiento, con el grafo causal explícito. Conviene además un análisis de sensibilidad excluyendo las muertes tempranas, que son las más expuestas al problema.' },
        { t: 'box', k: 'warn', h: 'Error típico', x: 'Concluir que cumplir el protocolo reduce la mortalidad cuando lo que puede ocurrir es que la inminencia de la muerte impide cumplirlo.' }
      ]},
      { n: 8, titulo: 'Dos escalas de dolor aplicadas a los mismos pacientes para ver si miden lo mismo', x: [
        { t: 'box', k: 'concept', h: 'Tipo de relación', x: '<b>Depende del propósito.</b> Si se quiere saber si las dos escalas son intercambiables, es concordancia. Si se quiere evidencia de que la nueva escala mide el constructo, es validez convergente, y entonces la correlación sí es la medida apropiada.' },
        { t: 'box', k: 'mean', h: 'Qué reportar', x: 'Para intercambiabilidad: coeficiente de correlación intraclase y Bland y Altman. Para validez convergente: correlación con la escala de referencia, con el valor esperado declarado de antemano según la hipótesis psicométrica.' },
        { t: 'box', k: 'mean', h: 'Qué significa esta distinción', x: 'Es el único caso de esta lista en que la correlación es la medida correcta para comparar dos instrumentos, y lo es porque la pregunta no es si dan el mismo número sino si miden el mismo constructo.' }
      ]}
    ]},

    { t: 'h2', x: 'Análisis descriptivo' },
    { t: 'read', x: [
      'El análisis descriptivo no es un trámite previo al análisis real: es donde se detectan los problemas que ' +
      'después arruinan el modelo. Valores imposibles, distribuciones bimodales, datos faltantes concentrados en ' +
      'un grupo, categorías con tres observaciones.',
      'La elección del estadístico de resumen depende de la escala de la variable y de la forma de su ' +
      'distribución, no de la costumbre del área. Y la decisión no se toma con una prueba de normalidad: se toma ' +
      'mirando el histograma y pensando en la variable.'
    ]},
    { t: 'tabla', head: ['Tipo de variable', 'Resumen', 'Dispersión', 'Qué reportar además'], rows: [
      ['Numérica simétrica', 'Media', 'Desviación estándar', 'Mínimo y máximo; número de datos faltantes'],
      ['Numérica asimétrica', 'Mediana', 'Rango interquartílico (P25 a P75)', 'Mínimo y máximo; nunca media con desviación estándar como único resumen'],
      ['Numérica con valores extremos influyentes', 'Mediana, y media recortada si se justifica', 'Rango interquartílico', 'Identificación y tratamiento declarado de los valores extremos'],
      ['Ordinal', 'Mediana; distribución completa por categorías', 'Rango interquartílico', 'Frecuencias por categoría, que son más informativas que cualquier resumen'],
      ['Nominal', 'Frecuencia absoluta y relativa', '—', 'Denominador de cada porcentaje; intervalo de confianza de la proporción principal'],
      ['Dicotómica', 'Proporción', '—', 'Intervalo de confianza del 95 %; con proporciones extremas, método de Wilson o exacto'],
      ['Tiempo al evento', 'Mediana de supervivencia por Kaplan-Meier', 'Intervalo de confianza de la mediana', 'Número en riesgo en cada momento; supervivencia a plazos fijos'],
      ['Conteo por persona-tiempo', 'Tasa de incidencia', 'Intervalo de confianza de la tasa', 'Numerador de eventos y denominador de personas-tiempo por separado']
    ]},
    { t: 'box', k: 'warn', h: 'Sobre las pruebas de normalidad', x: 'Shapiro-Wilk y Kolmogorov-Smirnov no deben ' +
      'decidir por sí solas el análisis. Con muestras grandes rechazan desviaciones triviales que no afectan en ' +
      'absoluto la inferencia; con muestras pequeñas no detectan desviaciones importantes. Lo que importa para ' +
      'la prueba t y para la regresión lineal no es que la variable sea normal, sino que lo sea la distribución ' +
      'del estadístico, que con muestras moderadas se aproxima a la normal por el teorema central del límite. La ' +
      'decisión se toma con el histograma, con el gráfico cuantil-cuantil, con el tamaño de muestra y con el ' +
      'conocimiento de la variable.' },
    { t: 'h3', x: 'Datos faltantes: lo que hay que decidir antes de analizar' },
    { t: 'read', x: [
      'Los datos faltantes no son un problema de limpieza sino de validez. Lo primero es reportar cuántos faltan ' +
      'en cada variable y, sobre todo, si faltan de manera distinta entre los grupos de comparación: eso último ' +
      'es lo que introduce sesgo.',
      'El análisis de casos completos, que es lo que hacen por omisión casi todos los programas, es válido solo ' +
      'cuando los datos faltan completamente al azar, condición que rara vez se cumple. Cuando los faltantes se ' +
      'relacionan con variables observadas, la imputación múltiple recupera información y reduce el sesgo. ' +
      'Cuando se relacionan con el valor no observado mismo, ninguna técnica lo resuelve y hay que hacer ' +
      'análisis de sensibilidad bajo supuestos distintos.'
    ]},
    { t: 'tabla', head: ['Mecanismo', 'Qué significa', 'Qué hacer', 'Qué escribir'], rows: [
      ['Completamente al azar', 'La probabilidad de faltar no depende de nada observado ni no observado',
       'El análisis de casos completos es válido, solo pierde precisión',
       'Reportar el porcentaje y la evidencia de que no hay diferencias entre quienes tienen y no tienen el dato'],
      ['Al azar condicionado a lo observado', 'La probabilidad de faltar depende de variables que sí se midieron',
       'Imputación múltiple incluyendo esas variables, o máxima verosimilitud; reportar el número de imputaciones',
       'El supuesto asumido, las variables incluidas en el modelo de imputación y la comparación con el análisis de casos completos'],
      ['No al azar', 'La probabilidad de faltar depende del valor que habría tenido el dato',
       'Ninguna técnica lo corrige; análisis de sensibilidad con escenarios extremos',
       'El supuesto, los escenarios explorados y hasta qué punto la conclusión se sostiene en el peor escenario']
    ]},
    { t: 'ref', ids: ['rubin', 'sterneMissing', 'altman', 'harrell'] },

    { t: 'h2', x: 'Análisis bivariado y selector de prueba' },
    { t: 'read', x: [
      'El análisis bivariado tiene dos funciones legítimas: describir la relación cruda entre la exposición y el ' +
      'desenlace, y caracterizar la muestra por grupos. Lo que no es una función legítima es seleccionar las ' +
      'variables que entrarán al modelo multivariado según su valor p.',
      'La herramienta siguiente entrega la prueba, la alternativa, la medida de efecto que corresponde reportar ' +
      'junto a la prueba y la sintaxis para ejecutarla.'
    ]},
    { t: 'tool', id: 'pruebas' },
    { t: 'box', k: 'mean', h: 'La prueba no es el resultado', x:
      'Una prueba de hipótesis entrega un valor p, que es la probabilidad de observar datos tan extremos o más ' +
      'que los observados si la hipótesis nula fuera cierta. No es la probabilidad de que la hipótesis nula sea ' +
      'cierta, no es la probabilidad de que el resultado sea por azar, y su magnitud no mide la importancia del ' +
      'efecto. Lo que responde la pregunta de investigación es la <b>medida de efecto con su intervalo de ' +
      'confianza</b>. El valor p acompaña; no sustituye.' },
    { t: 'ref', ids: ['wassersteinP', 'greenlandP'] },

    { t: 'h2', x: 'Análisis multivariado' },
    { t: 'read', x: [
      'El modelo multivariado cumple una función precisa: estimar la asociación entre la exposición y el ' +
      'desenlace manteniendo constantes los confusores. No sirve para «encontrar los factores asociados», no ' +
      'sirve para explorar qué sale significativo, y no mejora por incluir más variables.',
      'La elección del modelo se deduce del tipo de desenlace y de la estructura de los datos. Todo lo demás, ' +
      'incluida la selección de covariables, se decide antes de ver los resultados.'
    ]},
    { t: 'tabla', head: ['Desenlace', 'Modelo', 'Medida que produce', 'Supuestos a verificar'], rows: [
      ['Numérico continuo', 'Regresión lineal múltiple', 'Coeficiente β en unidades del desenlace',
       'Linealidad, homocedasticidad, normalidad de residuos, ausencia de observaciones influyentes, colinealidad tolerable'],
      ['Dicotómico poco frecuente (menos del 10 %)', 'Regresión logística', 'Razón de momios ajustada',
       'Linealidad en la escala del logito, ausencia de separación completa, eventos por variable suficientes'],
      ['Dicotómico frecuente (10 % o más)', 'Regresión de Poisson con varianza robusta o log-binomial', 'Razón de prevalencias o de riesgos',
       'Convergencia del modelo log-binomial; con Poisson, varianza robusta obligatoria'],
      ['Dicotómico con datos pareados', 'Regresión logística condicional', 'Razón de momios de pares discordantes',
       'Estructura de apareamiento respetada; las variables de apareamiento no se estiman'],
      ['Ordinal', 'Regresión ordinal de odds proporcionales', 'Razón de momios acumulada',
       'Supuesto de odds proporcionales, contrastado formalmente'],
      ['Categórico de varias clases', 'Regresión logística multinomial', 'Razón de momios por categoría frente a la de referencia',
       'Categoría de referencia declarada; independencia de alternativas irrelevantes'],
      ['Conteo o tasa', 'Regresión de Poisson o binomial negativa', 'Razón de tasas de incidencia',
       'Desplazamiento por personas-tiempo incluido; sobredispersión evaluada'],
      ['Tiempo al evento', 'Modelo de riesgos proporcionales de Cox', 'Razón de riesgos instantáneos',
       'Riesgos proporcionales, verificado con residuos de Schoenfeld y con interacción con el tiempo'],
      ['Tiempo al evento con riesgos competitivos', 'Modelo de Fine y Gray o modelo específico de causa', 'Razón de subdistribución o razón específica de causa',
       'Declarar qué pregunta responde cada enfoque: el de subdistribución estima incidencia acumulada, el específico de causa estima el efecto sobre la tasa'],
      ['Cualquiera, con datos anidados', 'Modelos mixtos o ecuaciones de estimación generalizadas', 'La del modelo correspondiente, con errores estándar correctos',
       'Estructura de correlación especificada; número suficiente de unidades de nivel superior'],
      ['Cualquiera, con medidas repetidas', 'Modelos mixtos con efecto aleatorio de sujeto', 'Efecto del tiempo, del grupo y de su interacción',
       'Estructura de covarianza; manejo explícito de los datos faltantes']
    ]},

    { t: 'h3', x: 'Selección de covariables: por qué no se hace por pasos' },
    { t: 'read', x: [
      'La selección automática por pasos, hacia adelante o hacia atrás, sigue siendo la práctica más común y es ' +
      'también una de las más criticadas en la literatura metodológica. Los problemas son concretos y ' +
      'acumulativos. Los valores p de las variables que sobreviven están sesgados, porque se seleccionaron por ' +
      'ser pequeños. Los intervalos de confianza resultan demasiado estrechos, porque no incorporan la ' +
      'incertidumbre del proceso de selección. Los coeficientes están inflados. Y el conjunto de variables ' +
      'seleccionadas es inestable: con otra muestra de la misma población sale otro modelo.',
      'Sobre todo, el procedimiento no hace lo que se le pide. Un confusor es confusor por su posición causal, ' +
      'no por su significación estadística. Una variable puede ser un confusor importante y no alcanzar ' +
      'significación con el tamaño de muestra disponible; otra puede alcanzarla por azar sin ser confusor. La ' +
      'selección estadística conserva la segunda y descarta la primera.'
    ]},
    { t: 'tabla', head: ['Estrategia', 'Cuándo usarla', 'Qué declarar'], rows: [
      ['Conjunto mínimo suficiente derivado del grafo causal',
       'Es la estrategia de referencia cuando el objetivo es estimar una asociación o un efecto. Se decide antes de analizar.',
       'El grafo, el criterio de puerta trasera aplicado y el conjunto resultante'],
      ['Ajuste por todos los confusores conocidos de la literatura',
       'Alternativa aceptable cuando no se construye un grafo formal; exige que la lista provenga de la literatura y no de los datos.',
       'La lista con la referencia de cada variable'],
      ['Puntaje de propensión',
       'Cuando hay muchos confusores y pocos eventos: resume el ajuste en una sola variable. Útil en estudios con registros.',
       'Variables incluidas en el modelo de propensión, método de uso (emparejamiento, ponderación, estratificación) y balance alcanzado'],
      ['Regresión penalizada (lasso, ridge, red elástica)',
       'En modelos de predicción con muchos predictores candidatos, no para estimar efectos causales.',
       'Método, parámetro de penalización y procedimiento de validación'],
      ['Cambio en el estimado',
       'Criterio clásico: se conserva la variable si su exclusión cambia el estimado en más del 10 %. Es mejor que la significación pero sigue siendo guiado por datos.',
       'El umbral usado y el conjunto final'],
      ['<span style="color:var(--red)">Selección por pasos o por significación univariada</span>',
       'No recomendada para estimar asociaciones o efectos. Si se usa por exigencia externa, debe declararse como limitación.',
       'Si se usó, declarar el procedimiento, el umbral y la inestabilidad del modelo como limitación']
    ]},
    { t: 'ref', ids: ['harrell', 'vanderweele', 'hosmer', 'greenlandP'] },

    { t: 'h3', x: 'Interacción y análisis de subgrupos' },
    { t: 'read', x: [
      'La modificación de efecto es un hallazgo legítimo y relevante, pero su evaluación tiene requisitos ' +
      'estrictos porque es el territorio donde más fácilmente se produce un hallazgo falso.',
      'Tres reglas gobiernan su reporte. La interacción debe estar preespecificada, con un número limitado de ' +
      'subgrupos declarados en el protocolo. Se contrasta mediante el término de interacción en el modelo y no ' +
      'comparando los valores p de cada estrato. Y se declara la escala en la que se evaluó, porque la ' +
      'modificación puede existir en escala aditiva y no en multiplicativa.'
    ]},
    { t: 'box', k: 'warn', h: 'El patrón que los revisores señalan', x:
      '«El efecto fue significativo en mujeres (p = 0,03) pero no en varones (p = 0,21), lo que sugiere que el ' +
      'sexo modifica el efecto». Eso no es evidencia de interacción. Puede deberse únicamente a que el subgrupo ' +
      'de mujeres era más grande. El contraste correcto es el término de interacción, y en ese ejemplo ' +
      'típicamente resulta no significativo. La potencia para detectar interacción es alrededor de cuatro veces ' +
      'menor que para el efecto principal, de modo que los análisis de subgrupos de un estudio dimensionado para ' +
      'el efecto principal son, por construcción, exploratorios.' },

    { t: 'h2', x: 'Generador: sección completa de análisis estadístico' },
    { t: 'gen', gen: {
      id: 'genstat',
      titulo: 'Plan de análisis estadístico',
      nota: 'Produce el apartado completo: descriptivo, bivariado, multivariado, datos faltantes, software y consideraciones de multiplicidad.',
      campos: [
        { id: 'desc', lb: 'Resumen de variables numéricas', t: 'select', ancho: 2, ops: [
          ['media y desviación estándar para las variables con distribución simétrica, y mediana con rango interquartílico para las asimétricas',
           'Según la forma de la distribución (recomendado)'],
          ['media y desviación estándar', 'Media y desviación estándar'],
          ['mediana y rango interquartílico', 'Mediana y rango interquartílico']] },
        { id: 'desenlace', lb: 'Tipo de desenlace principal', t: 'select', ancho: 2, ops: [
          ['continuo', 'Numérico continuo', 'regresión lineal múltiple', 'diferencia de medias ajustada'],
          ['dicotómico poco frecuente', 'Dicotómico con frecuencia menor al 10 %', 'regresión logística múltiple', 'razón de momios ajustada'],
          ['dicotómico frecuente', 'Dicotómico con frecuencia del 10 % o más', 'regresión de Poisson con varianza robusta', 'razón de prevalencias ajustada'],
          ['ordinal', 'Ordinal', 'regresión ordinal de odds proporcionales', 'razón de momios acumulada'],
          ['de conteo', 'Conteo o tasa', 'regresión de Poisson con desplazamiento por personas-tiempo', 'razón de tasas de incidencia'],
          ['de tiempo al evento', 'Tiempo al evento', 'modelo de riesgos proporcionales de Cox', 'razón de riesgos instantáneos']
        ]},
        { id: 'biv', lb: 'Pruebas bivariadas previstas', t: 'textarea', ancho: 2, rows: 2,
          ph: 'prueba de chi cuadrado para variables categóricas, prueba t de Welch para numéricas con distribución simétrica y prueba U de Mann-Whitney para las asimétricas' },
        { id: 'conf', lb: 'Covariables de ajuste y su origen', t: 'textarea', ancho: 2, rows: 2,
          ph: 'edad, sexo, tasa de filtración glomerular basal, albuminuria y hemoglobina glicosilada, identificadas como conjunto mínimo suficiente en el grafo acíclico dirigido construido a priori' },
        { id: 'anidado', lb: '¿Los datos están anidados en conglomerados?', t: 'select', ancho: 2, ops: [
          ['no', 'No'],
          ['si', 'Sí: aulas, servicios, centros o conglomerados',
           'Dado que las observaciones se encuentran anidadas en conglomerados, el modelo incorporó un efecto aleatorio de conglomerado con el fin de que los errores estándar reflejen la correlación intraconglomerado, y se reporta el coeficiente de correlación intraclase observado']] },
        { id: 'interac', lb: 'Interacciones preespecificadas', ancho: 2,
          ph: 'función renal basal y presencia de insuficiencia cardíaca previa' },
        { id: 'faltantes', lb: 'Manejo de datos faltantes', t: 'select', ancho: 2, ops: [
          ['análisis de casos completos', 'Casos completos',
           'Se realizó análisis de casos completos. Se reporta el porcentaje de datos faltantes por variable y se compararon las características de los participantes con y sin información completa con el fin de evaluar la plausibilidad del supuesto de pérdida completamente aleatoria'],
          ['imputación múltiple', 'Imputación múltiple',
           'Los datos faltantes se manejaron mediante imputación múltiple por ecuaciones encadenadas, bajo el supuesto de pérdida aleatoria condicionada a las variables observadas, con [número] conjuntos imputados y combinación de los estimados mediante las reglas de Rubin; el modelo de imputación incluyó el desenlace y todas las covariables del modelo de análisis'],
          ['sin datos faltantes', 'No hubo datos faltantes',
           'No se registraron datos faltantes en las variables del análisis principal']] },
        { id: 'mult', lb: 'Manejo de la multiplicidad', ancho: 2,
          ph: 'el tamaño de muestra se calculó para el desenlace principal, de modo que los desenlaces secundarios y los análisis de subgrupos se consideran exploratorios y no se aplicó corrección formal' },
        { id: 'soft', lb: 'Software y versión', ph: 'R versión 4.4.1' },
        { id: 'alfa', lb: 'Nivel de significación', ph: '0,05 bilateral' }
      ],
      salida: [
        'Análisis estadístico. Las variables categóricas se describieron mediante frecuencias absolutas y relativas, y las numéricas mediante {{desc}}. Las proporciones principales se acompañaron de su intervalo de confianza del 95 %.',
        'En el análisis bivariado se emplearon {{biv}}. En todos los casos se reporta la medida de efecto con su intervalo de confianza del 95 % y no únicamente el valor p, que se interpreta como medida de compatibilidad de los datos con la hipótesis nula y no como probabilidad de que esta sea cierta.',
        'Dado que el desenlace principal es {{desenlace}}, el análisis multivariado se realizó mediante {{desenlace__j}}, con lo que la medida de efecto reportada es la {{desenlace__k}} con su intervalo de confianza del 95 %. Las covariables de ajuste fueron {{conf}}. La selección de covariables se realizó a priori sobre la base del conocimiento sustantivo del tema y no mediante procedimientos automáticos de selección por pasos ni en función de su significación en análisis univariados.',
        { si: { campo: 'anidado', vale: 'si' }, x: '{{anidado__j}}.' },
        { si: { campo: 'interac', lleno: true },
          x: 'Se evaluó de manera preespecificada la modificación del efecto por {{interac}}, mediante la inclusión de los términos de interacción correspondientes y el reporte de los estimados por estrato. Se reconoce que la potencia disponible para detectar interacción es sustancialmente menor que la prevista para el efecto principal, por lo que estos análisis se consideran exploratorios.' },
        '{{faltantes__j}}.',
        'Respecto de la multiplicidad, {{mult}}.',
        'Los supuestos del modelo se verificaron mediante los procedimientos propios de cada técnica y los resultados de esa verificación se reportan en el material suplementario. El nivel de significación se fijó en {{alfa}}. Todos los análisis se realizaron en {{soft}}, y el código empleado se incluye como material suplementario junto con la base de datos preparada para el análisis y la salida de consola.'
      ]
    }},

    { t: 'quiz', id: 'q-est', x: [
      { q: 'Dos métodos de medición de glucosa correlacionan 0,98, pero el nuevo mide en promedio 12 mg/dL más que el de referencia. ¿Son intercambiables?',
        ops: ['Sí: la correlación es casi perfecta', 'No: hay un sesgo sistemático que la correlación no detecta', 'Depende del tamaño de muestra', 'Sí, si se ajusta el resultado'],
        ok: 1, fb: 'La correlación mide si los valores se mueven juntos, no si coinciden. Un sesgo constante de 12 mg/dL deja la correlación intacta y hace los métodos no intercambiables. Para esto corresponde el análisis de Bland y Altman con los límites de concordancia, comparados contra la diferencia clínicamente tolerable declarada de antemano.' },
      { q: 'Un estudio transversal reporta: «la ansiedad influye significativamente en el rendimiento académico (r = 0,38; p < 0,001)». ¿Cuántos problemas hay?',
        ops: ['Ninguno', 'Uno: el valor p', 'Tres: el verbo causal, la ausencia del coeficiente de determinación y la ausencia del intervalo de confianza', 'Dos: el verbo y la r'],
        ok: 2, fb: 'El verbo «influye» es causal y el diseño no lo soporta. Falta el coeficiente de determinación, que aquí sería 14,4 %, información esencial para juzgar la relevancia. Y falta el intervalo de confianza del coeficiente. A ello puede añadirse que, si el interés es el rendimiento como desenlace, la medida podría ser un coeficiente de regresión y no una correlación.' },
      { q: 'En un modelo logístico con 60 eventos, el autor incluye 15 variables seleccionadas por tener p menor a 0,20 en el bivariado. ¿Cuáles son los dos problemas principales?',
        ops: ['Ninguno, es el procedimiento habitual', 'Hay 4 eventos por variable, y la selección por significación bivariada no controla confusión', 'Debió usar regresión lineal', 'Debió aumentar el nivel de significación'],
        ok: 1, fb: 'Con 60 eventos y 15 variables hay 4 eventos por variable, bastante por debajo del mínimo prudente de 10, lo que produce coeficientes inestables y exagerados. Y la selección por significación bivariada no selecciona confusores: selecciona asociaciones de la muestra. Corresponde derivar el conjunto de ajuste del grafo causal o resumirlo en un puntaje de propensión.' },
      { q: 'En un transversal con prevalencia del desenlace del 42 %, ¿qué medida corresponde para la asociación ajustada?',
        ops: ['Razón de momios por regresión logística', 'Razón de prevalencias por regresión de Poisson con varianza robusta', 'Riesgo relativo por regresión log-binomial sobre incidencia', 'Razón de riesgos instantáneos'],
        ok: 1, fb: 'Con un desenlace frecuente, la razón de momios se aparta de la razón de prevalencias y exagera la magnitud. La regresión de Poisson con varianza robusta estima directamente la razón de prevalencias. El riesgo relativo y la razón de riesgos instantáneos requieren casos incidentes y tiempo de observación, que el diseño transversal no proporciona.' },
      { q: '¿Qué significa un valor p de 0,03?',
        ops: ['Hay 3 % de probabilidad de que la hipótesis nula sea cierta', 'Hay 3 % de probabilidad de que el resultado sea por azar', 'Si la hipótesis nula fuera cierta, la probabilidad de observar datos tan extremos o más que los observados sería 3 %', 'El efecto es pequeño'],
        ok: 2, fb: 'Es una probabilidad condicionada a que la hipótesis nula sea cierta, no una probabilidad sobre la hipótesis. Las dos primeras opciones son las malinterpretaciones más frecuentes y están explícitamente listadas en el trabajo de Greenland y colaboradores. La magnitud del valor p no informa sobre el tamaño del efecto.' }
    ]}
  ],

  docente: {
    resumen: 'Sesión de 120 minutos, la de mayor rendimiento del curso. Producto: cada estudiante identifica qué tipo de relación estudia y corrige su plan de análisis y el verbo de su título en consecuencia.',
    objetivos: [
      'Distinguir correlación, asociación, concordancia, predicción y causalidad, y asignar a cada una su medida.',
      'Elegir el estadístico de resumen por la escala y la forma de la distribución, no por costumbre.',
      'Identificar el modelo multivariado que corresponde al tipo de desenlace y a la estructura de los datos.',
      'Argumentar por qué los confusores se eligen antes de analizar y no por significación.',
      'Interpretar correctamente un valor p y un intervalo de confianza.',
      'Reconocer los requisitos del análisis de subgrupos.'
    ],
    pizarra: [
      { t: '¿Qué está estudiando: correlación, asociación, concordancia, predicción o causalidad?', sm: 'La pregunta que ordena todo el módulo. Pida que cada uno responda en voz alta.' },
      { t: 'Dos tensiómetros correlacionan 0,98 pero uno mide 10 mmHg menos. ¿Son intercambiables?', sm: 'El ejemplo que mejor instala la diferencia entre correlación y concordancia.' },
      { t: 'Su título dice «influencia». ¿Su diseño asigna la exposición?', sm: 'Si no la asigna, hay que cambiar el verbo del título.' },
      { t: '¿Por qué no se eligen los confusores por su valor p?', sm: 'Lleve a que lleguen a que confusor es una posición causal, no un resultado estadístico.' },
      { t: 'Su correlación es 0,30. ¿Cuánta varianza comparten las variables?', sm: 'Nueve por ciento. Casi nadie lo calcula, y cambia por completo la lectura del hallazgo.' },
      { t: '¿Qué significa exactamente p igual a 0,03?', sm: 'Dé tiempo. Las dos respuestas intuitivas son las dos malinterpretaciones clásicas.' }
    ],
    actividad: {
      titulo: 'Clasificación de ocho escenarios y corrección del plan propio',
      minutos: 35,
      consigna: 'Primera parte, en grupos: se reparten los ocho escenarios orientadores del módulo sin las respuestas y cada grupo debe asignar tipo de relación, medida que corresponde y verbo admisible. Se corrige en plenario. Segunda parte, individual: cada estudiante revisa su propio plan de análisis y responde por escrito tres preguntas. ¿Qué tipo de relación estudia realmente? ¿La medida que planeaba reportar corresponde a ese tipo? ¿El verbo de su título y de su objetivo general es admisible? Quien tenga que cambiar algo lo corrige en el momento.'
    },
    errores: {
      titulo: 'Plan de análisis con ocho fallas',
      texto: 'Los datos se analizaron con el programa SPSS versión 25. Se aplicó la prueba de normalidad de Kolmogorov-Smirnov, resultando que las variables no siguen distribución normal, por lo que se usaron pruebas no paramétricas. Para determinar la relación entre las variables se aplicó el coeficiente de correlación de Spearman, considerando significativo un valor p menor a 0,05. Asimismo, se compararon las medias de ambos grupos mediante la prueba t de Student. Posteriormente se realizó una regresión logística por pasos sucesivos incluyendo las variables con p menor a 0,20 en el análisis bivariado. Los resultados demostraron que las variables estudiadas tienen un impacto significativo en el desenlace.',
      fallas: [
        'La prueba de normalidad decide por sí sola el análisis: con muestras grandes rechaza desviaciones triviales y no es el criterio apropiado.',
        'Se declara que se usarán pruebas no paramétricas y en la oración siguiente se aplica una prueba t, que es paramétrica: hay contradicción interna.',
        'Comparar «las medias» con prueba t después de haber declarado distribución no normal y haber usado Spearman revela que no se decidió nada: se aplicó todo.',
        'Se usa correlación de Spearman para «determinar la relación» sin especificar entre qué variables ni reportar intervalo de confianza ni coeficiente de determinación.',
        'La regresión por pasos con entrada por significación bivariada no controla confusión y produce un modelo inestable con coeficientes sesgados.',
        'No se declara la medida de efecto del modelo (razón de momios) ni su intervalo de confianza.',
        '«Impacto significativo» es lenguaje causal y confunde significación con magnitud.',
        'No se reporta el manejo de datos faltantes ni la verificación de ningún supuesto.'
      ]
    },
    rubrica: [
      ['El tipo de relación estudiada está identificado correctamente', 4],
      ['El estadístico de resumen corresponde a la escala y a la distribución', 4],
      ['La medida de efecto corresponde al diseño y al tipo de desenlace', 4],
      ['El modelo multivariado corresponde al desenlace y a la estructura de los datos', 4],
      ['Las covariables se seleccionaron a priori con criterio causal', 4],
      ['Se declara el manejo de datos faltantes con su supuesto', 4],
      ['Se reportan intervalos de confianza y no solo valores p', 4],
      ['El verbo usado corresponde a lo que el diseño permite afirmar', 4]
    ]
  }
});
