/* ============================================================
   M10 · AMPLIACIÓN 1
   Escalas de medición · Distribución y normalidad ·
   Descriptivo a nivel de manual · Inferencia
   ============================================================ */

/* Inserta bloques en el módulo de estadística, antes del generador final */
window.ESTins = function (bloques) {
  var m = (window.MODULES || []).filter(function (x) { return x.id === 'estadistica'; })[0];
  if (!m) return;
  var i = -1;
  for (var j = 0; j < m.bloques.length; j++) {
    var b = m.bloques[j];
    if (b && b.t === 'h2' && /Generador/i.test(String(b.x))) { i = j; break; }
  }
  if (i < 0) i = m.bloques.length;
  m.bloques.splice.apply(m.bloques, [i, 0].concat(bloques));
};

window.ESTins([

  { t: 'sep' },
  { t: 'h2', x: 'La escala de medición decide todo lo demás' },
  { t: 'read', x: [
    'Antes de elegir una prueba hay que saber qué clase de número se tiene. La escala de medición de cada ' +
    'variable determina qué resumen la describe, qué prueba la compara, qué modelo la predice y qué medida ' +
    'de efecto se reporta. Casi todos los errores de la sección de análisis nacen aquí, varios pasos antes ' +
    'del software: a una variable ordinal se le calcula una media, a una variable de conteo se le aplica una ' +
    'regresión lineal, a una variable censurada se le hace una prueba de ji cuadrado. El software obedece ' +
    'sin protestar y devuelve un número; el número es inválido y nada en la salida lo advierte.',

    'Las cuatro escalas clásicas de Stevens siguen siendo el punto de partida, pero en investigación clínica ' +
    'hay que añadirles dos categorías que los manuales generales suelen omitir y que aparecen constantemente ' +
    'en datos de salud: los conteos y el tiempo hasta el evento. Ignorarlas es la causa de que muchos trabajos ' +
    'ajusten modelos lineales a número de hospitalizaciones o a días de supervivencia.'
  ]},
  { t: 'tabla', head: ['Escala', 'Qué permite', 'Ejemplo clínico', 'Resumen que le corresponde', 'Error típico'], rows: [
    ['Nominal', 'Solo distinguir categorías sin orden', 'Grupo sanguíneo, servicio de hospitalización, sexo',
     'Frecuencia absoluta y porcentaje', 'Codificarla 1, 2, 3 y meterla como numérica en un modelo'],
    ['Ordinal', 'Ordenar, pero sin distancias iguales', 'Estadio tumoral, NYHA, escala de dolor de 0 a 10, ítem Likert',
     'Mediana y rango intercuartílico; frecuencia por categoría', 'Promediar y reportar media ± DE como si fuera continua'],
    ['Intervalo', 'Ordenar y restar, sin cero absoluto', 'Temperatura en grados Celsius, puntuación z',
     'Media y desviación estándar si es simétrica', 'Calcular razones: 40 °C no es «el doble de calor» que 20 °C'],
    ['Razón', 'Ordenar, restar y dividir; cero absoluto', 'Peso, presión arterial, concentración sérica, edad',
     'Media y desviación estándar, o mediana y RIC si es asimétrica', 'Reportar media en distribuciones muy sesgadas'],
    ['Conteo', 'Enteros no negativos, con frecuencia muchos ceros', 'Número de caídas, de exacerbaciones, de reingresos',
     'Mediana y RIC; tasa por persona-tiempo', 'Regresión lineal en vez de Poisson o binomial negativa'],
    ['Tiempo hasta el evento', 'Duración con observaciones censuradas', 'Tiempo hasta recaída, hasta alta, hasta muerte',
     'Kaplan-Meier, mediana de supervivencia, incidencia por persona-tiempo', 'Tratar al censurado como si no hubiera tenido el evento']
  ]},
  { t: 'box', k: 'concept', h: 'El caso Likert, que aparece en casi toda tesis de enfermería y educación', x:
    'Un ítem Likert aislado es ordinal y se resume con mediana y frecuencias. Una escala Likert sumativa, es ' +
    'decir el puntaje total de un instrumento validado con varios ítems que miden un mismo constructo, se trata ' +
    'habitualmente como cuasi-continua y admite media, desviación estándar y pruebas paramétricas, porque la suma ' +
    'de muchos ítems se aproxima a una distribución continua. La regla práctica: si el instrumento fue validado ' +
    'para producir un puntaje total y usted reporta ese total, puede tratarlo como continuo y debe decirlo en ' +
    'Métodos; si reporta ítem por ítem, cada ítem es ordinal. Lo que no es defendible es promediar los cinco ' +
    'ítems de una dimensión no validada y presentarlo como variable continua sin justificación.' },
  { t: 'box', k: 'warn', h: 'La dicotomización, o cómo tirar información a la basura', x:
    'Convertir una variable continua en dos categorías (hipertenso sí o no a partir de la presión, obeso sí o no ' +
    'a partir del IMC) es tentador porque simplifica la tabla y la interpretación. El costo es alto y rara vez se ' +
    'declara: se pierde potencia estadística, el punto de corte casi siempre es arbitrario, se asume que todos los ' +
    'sujetos dentro de una categoría son equivalentes, y si el corte se elige mirando los datos hasta que el valor p ' +
    'baja de 0,05, el resultado deja de ser válido. Dicotomice solo cuando la decisión clínica sea genuinamente ' +
    'dicotómica o cuando una guía establezca el punto de corte, y declare la fuente del corte en Métodos.' },
  { t: 'ref', ids: ['altmanPrac', 'bioamigable', 'normanLikert', 'altmanDichot'],
    nota: 'Norman demuestra con simulaciones que las pruebas paramétricas resisten el uso de escalas tipo Likert; Altman y Royston cuantifican lo que se pierde al dicotomizar.' },

  { t: 'sep' },
  { t: 'h2', x: 'Normalidad: qué hay que evaluar y qué no' },
  { t: 'read', x: [
    'La pregunta «¿mis datos son normales?» está mal planteada tres veces. Primero, porque casi ningún dato real ' +
    'es exactamente normal y eso no importa. Segundo, porque lo que la mayoría de las pruebas supone normal no es ' +
    'la variable cruda sino otra cosa: en la prueba t es la distribución de la media muestral, y por el teorema ' +
    'central del límite esa distribución se vuelve aproximadamente normal aunque los datos no lo sean, siempre que ' +
    'el tamaño sea razonable; en la regresión lineal lo que debe ser aproximadamente normal son los residuos, no la ' +
    'variable dependiente. Tercero, porque la decisión no es binaria: lo que importa es si el apartamiento es lo ' +
    'bastante grande para distorsionar la estimación.',

    'De ahí se sigue el error más repetido en los trabajos de iniciación: aplicar la prueba de Shapiro-Wilk a cada ' +
    'variable y decidir mecánicamente. Esa prueba responde «¿puedo descartar la normalidad?», no «¿es razonable ' +
    'asumirla?», y su respuesta depende sobre todo del tamaño muestral. Con n pequeño casi nunca rechaza, aunque la ' +
    'distribución sea claramente asimétrica, porque no tiene potencia para detectarlo. Con n grande rechaza casi ' +
    'siempre, aunque el apartamiento sea trivial y la prueba t funcione perfectamente. Es decir, da la respuesta ' +
    'equivocada justo cuando más importa.'
  ]},
  { t: 'pasos', abierto: 0, x: [
    { titulo: 'Mire la distribución antes de probarla', x: [{ t: 'p', x:
      'Histograma y diagrama de caja. Lo que busca no es una campana perfecta, sino asimetría marcada, bimodalidad, ' +
      'un techo o un piso (muchos valores en el máximo o el mínimo del instrumento) y valores extremos aislados. ' +
      'Eso ya decide la mayoría de los casos.' }] },
    { titulo: 'Use el gráfico cuantil-cuantil', x: [{ t: 'p', x:
      'El QQ plot compara los cuantiles observados con los que tendría una normal. Si los puntos siguen la diagonal, ' +
      'la aproximación es buena. Si se curvan en los extremos, hay colas pesadas; si forman una curva cóncava, hay ' +
      'asimetría. Es la herramienta más informativa y la que ningún revisor discute.' },
      { t: 'pre', x: 'hist(x); qqnorm(x); qqline(x)        # R\nEXAMINE VARIABLES=x /PLOT NPPLOT.     # SPSS' }] },
    { titulo: 'Cuantifique la forma', x: [{ t: 'p', x:
      'Asimetría (skewness) y curtosis. Como regla operativa, una asimetría entre −1 y 1 rara vez genera problemas ' +
      'en pruebas de medias con n razonable. No es un umbral sagrado: es un orden de magnitud.' }] },
    { titulo: 'Use la prueba formal solo como apoyo', x: [{ t: 'p', x:
      'Shapiro-Wilk para n menor de 50, Kolmogórov-Smirnov con corrección de Lilliefors para n mayor. Repórtela si ' +
      'quiere, pero no deje que decida sola, y nunca la use con n por encima de unos cientos, donde rechaza ' +
      'apartamientos irrelevantes.' }] },
    { titulo: 'Decida por el tamaño y por la consecuencia', x: [{ t: 'p', x:
      'Con n ≥ 30 por grupo y asimetría moderada, la prueba t es robusta y preferible a la no paramétrica, porque ' +
      'conserva potencia y entrega una diferencia de medias interpretable. Con n pequeño y asimetría clara, use la ' +
      'alternativa de rangos o un método de remuestreo.' }] }
  ]},
  { t: 'box', k: 'mean', h: 'Qué hacer cuando la normalidad no es defendible', x:
    'Hay cuatro salidas, y conviene conocerlas todas porque la primera no siempre es la mejor. Una, transformar: ' +
    'el logaritmo corrige asimetría a la derecha y es estándar en concentraciones, títulos de anticuerpos y tiempos; ' +
    'el inconveniente es que el resultado se interpreta en la escala transformada o como razón de medias geométricas. ' +
    'Dos, usar la prueba de rangos equivalente: no exige normalidad, pero contrasta distribuciones completas, no ' +
    'medias, y su medida de efecto no es la diferencia de medias. Tres, remuestrear: el bootstrap construye el ' +
    'intervalo de confianza sin supuesto distribucional y conserva la interpretación original; es la mejor opción ' +
    'cuando quiere seguir hablando de medias. Cuatro, cambiar de modelo: si la variable es un conteo o un tiempo, ' +
    'el problema no era la normalidad sino que estaba usando el modelo equivocado desde el principio.' },
  { t: 'box', k: 'write', h: 'Cómo se redacta esta decisión en Métodos', x:
    '«La distribución de las variables continuas se evaluó mediante inspección del histograma y del gráfico ' +
    'cuantil-cuantil, complementada con la prueba de Shapiro-Wilk. Las variables con distribución aproximadamente ' +
    'simétrica se describen como media y desviación estándar y se compararon con pruebas paramétricas; las de ' +
    'distribución asimétrica se describen como mediana y rango intercuartílico y se compararon con pruebas de ' +
    'rangos. La decisión no se basó exclusivamente en el valor p de la prueba de normalidad, dada su dependencia ' +
    'del tamaño muestral.»' },
  { t: 'ref', ids: ['peatbarton', 'kloke', 'normanLikert'],
    nota: 'Peat y Barton, capítulo 2, es el desarrollo más práctico de esta verificación paso a paso.' },

  { t: 'sep' },
  { t: 'h2', x: 'Descriptivo: la decisión entre media y mediana, y el error de la Tabla 1' },
  { t: 'read', x: [
    'Describir no es un trámite previo al análisis «de verdad». La descripción es lo que permite al lector juzgar ' +
    'a quién se parecen sus pacientes, y es donde se detectan los errores de base de datos que invalidarían todo lo ' +
    'demás: edades imposibles, presiones de tres cifras en el diastólico, categorías que no existen en el ' +
    'instrumento, ceros que en realidad eran datos faltantes.',

    'La elección entre media y mediana no es de gusto. La media usa toda la información y es la base de las pruebas ' +
    'paramétricas, pero se desplaza hacia la cola en distribuciones asimétricas y deja de representar al sujeto ' +
    'típico. La mediana resiste los valores extremos pero descarta información sobre su magnitud. En una muestra ' +
    'donde la mayoría tiene estancias de 3 a 5 días y tres pacientes estuvieron 90, la media de estancia no describe ' +
    'a nadie: describe un promedio que ningún paciente experimentó.'
  ]},
  { t: 'tabla', head: ['Si la variable es…', 'Resumen de centro', 'Resumen de dispersión', 'Cómo se escribe'], rows: [
    ['Continua y simétrica', 'Media', 'Desviación estándar', '72,4 (DE 11,2)'],
    ['Continua y asimétrica', 'Mediana', 'Rango intercuartílico (P25 a P75)', '4 (RIC 3 a 7)'],
    ['Continua con extremos relevantes', 'Mediana', 'RIC y además mínimo y máximo', '4 (RIC 3 a 7; rango 1 a 90)'],
    ['Ordinal', 'Mediana', 'RIC, y frecuencia por categoría', '3 (RIC 2 a 4)'],
    ['Nominal o dicotómica', 'No aplica', 'Frecuencia absoluta y porcentaje', '48 (32,0 %)'],
    ['Conteo', 'Mediana, y tasa si hay tiempo de seguimiento', 'RIC; o IC de la tasa', '2 (RIC 0 a 4); 0,34 por persona-año'],
    ['Tiempo hasta evento', 'Mediana de supervivencia', 'IC 95 % de la mediana', '18,2 meses (IC 95 % 14,1 a 22,6)']
  ]},
  { t: 'box', k: 'warn', h: 'Desviación estándar y error estándar no son intercambiables', x:
    'Es el error de notación más frecuente de la Tabla 1, y cambia el sentido de lo que se afirma. La desviación ' +
    'estándar describe cuánto varían los sujetos entre sí: es una propiedad de la población y no disminuye al ' +
    'aumentar la muestra. El error estándar de la media describe cuán precisa es la estimación de la media: es una ' +
    'propiedad del estudio y se achica al crecer n, porque es la DE dividida por la raíz de n. Para describir a los ' +
    'pacientes se usa la DE. Para expresar la incertidumbre de una estimación se usa el intervalo de confianza, que ' +
    'se construye con el error estándar. Reportar «media ± EE» en una tabla descriptiva hace que la muestra parezca ' +
    'mucho más homogénea de lo que es, y un revisor atento lo detecta de inmediato.' },
  { t: 'math', x:
    'EE = <span class="frac"><span>DE</span><span class="sqr">n</span></span>' },
  { t: 'box', k: 'warn', h: 'La Tabla 1 de un ensayo aleatorizado no lleva valores p', x:
    'En un ensayo aleatorizado, cualquier diferencia basal entre los grupos es por definición producto del azar, ' +
    'porque la asignación fue aleatoria. Contrastar esa diferencia con una prueba de hipótesis es contrastar una ' +
    'hipótesis nula que se sabe verdadera por diseño: el valor p no informa nada. Lo que importa no es si la ' +
    'diferencia es «significativa» sino si es lo bastante grande para confundir el efecto, y eso se juzga por la ' +
    'magnitud y por el conocimiento clínico, no por un valor p. CONSORT lo desaconseja explícitamente. En estudios ' +
    'observacionales la situación es distinta: allí las diferencias basales no son producto del azar y describirlas ' +
    'es pertinente, aunque sigue siendo más informativo reportar la magnitud de la diferencia, o la diferencia de ' +
    'medias estandarizada, que su valor p.' },
  { t: 'ref', ids: ['sennBaseline', 'consort', 'altmanPrac'],
    nota: 'Senn es el argumento de referencia contra las pruebas de equilibrio basal. La diferencia de medias estandarizada por encima de 0,10 suele tomarse como indicio de desequilibrio relevante en estudios con emparejamiento o ponderación.' },

  { t: 'sep' },
  { t: 'h2', x: 'Inferencia: intervalo de confianza, valor p, error y potencia' },
  { t: 'read', x: [
    'Toda la inferencia estadística responde a una sola pregunta: la muestra mostró esto, ¿qué puede decirse de la ' +
    'población de la que salió? Hay dos lenguajes para responder. La estimación entrega un valor y un rango de ' +
    'incertidumbre. El contraste de hipótesis entrega una probabilidad bajo un supuesto. Los dos salen del mismo ' +
    'cálculo, pero no dicen lo mismo, y las revistas llevan treinta años pidiendo que el primero ocupe el lugar ' +
    'principal.',

    'El intervalo de confianza del 95 % se interpreta así: si el estudio se repitiera muchas veces en las mismas ' +
    'condiciones, el 95 % de los intervalos construidos de esta forma contendría el valor verdadero. No significa ' +
    'que haya 95 % de probabilidad de que el valor verdadero esté dentro de este intervalo concreto, aunque esa sea ' +
    'la lectura intuitiva. Lo que lo hace útil es que comunica tres cosas a la vez: dónde está la estimación, cuán ' +
    'precisa es, y qué valores quedan descartados. Un intervalo estrecho y lejos del valor nulo es un resultado ' +
    'firme; uno ancho que cruza el valor nulo es un resultado no concluyente, que no es lo mismo que un resultado ' +
    'negativo.'
  ]},
  { t: 'tabla', head: ['Medida', 'Valor nulo', 'Lectura del intervalo'], rows: [
    ['Diferencia de medias', '0', 'Si el IC incluye 0, la diferencia no alcanzó significación'],
    ['Razón de momios (OR)', '1', 'Si el IC incluye 1, la asociación no alcanzó significación'],
    ['Riesgo relativo (RR)', '1', 'Lo mismo; y recuerde que un OR no es un RR salvo con desenlace infrecuente'],
    ['Razón de tasas (IRR)', '1', 'Lo mismo, con el denominador en persona-tiempo'],
    ['Razón de riesgos instantáneos (HR)', '1', 'Lo mismo; su interpretación supone riesgos proporcionales'],
    ['Coeficiente de correlación', '0', 'Un IC que va de −0,05 a 0,55 no respalda «correlación moderada»'],
    ['Diferencia de riesgos', '0', 'Su inverso es el NNT, que hereda la misma incertidumbre']
  ]},
  { t: 'box', k: 'concept', h: 'Qué es y qué no es el valor p', x:
    'El valor p es la probabilidad de observar un resultado tan extremo como el obtenido, o más, si la hipótesis ' +
    'nula fuera cierta y el modelo estuviera bien especificado. De ahí se siguen todas las cosas que no es. No es ' +
    'la probabilidad de que la hipótesis nula sea cierta. No es la probabilidad de que el resultado sea producto ' +
    'del azar. No es la probabilidad de que el hallazgo se replique. Su magnitud no mide la importancia del efecto: ' +
    'un p de 0,001 con una diferencia de 1 mmHg en diez mil pacientes es clínicamente irrelevante, y un p de 0,08 ' +
    'con una reducción de mortalidad del 30 % en cuarenta pacientes es un resultado que nadie debería descartar. ' +
    'Un p mayor de 0,05 no demuestra ausencia de efecto: demuestra que este estudio no tuvo información suficiente ' +
    'para detectarlo, que es una afirmación mucho más modesta.' },
  { t: 'tabla', head: ['Decisión del estudio', 'La realidad: hay efecto', 'La realidad: no hay efecto'], rows: [
    ['Se concluye que hay efecto', 'Decisión correcta (potencia, 1 − β)', '<b>Error tipo I</b> (α, falso positivo)'],
    ['Se concluye que no hay efecto', '<b>Error tipo II</b> (β, falso negativo)', 'Decisión correcta']
  ]},
  { t: 'read', x: [
    'El nivel α es el riesgo de falso positivo que el investigador acepta de antemano, convencionalmente 0,05. La ' +
    'potencia es la capacidad de detectar un efecto que existe, convencionalmente 0,80 como mínimo, y es el ' +
    'complemento del error tipo II. Los dos se fijan antes del estudio, en el cálculo del tamaño de muestra del ' +
    'módulo M07, y es allí donde se gana o se pierde la posibilidad de concluir algo. Calcular la potencia después ' +
    'de ver el resultado, la llamada potencia post hoc, no aporta información: es una función determinista del ' +
    'valor p obtenido y siempre dará potencia baja cuando el resultado fue no significativo. Si quiere decir algo ' +
    'sobre un resultado no significativo, mire la amplitud del intervalo de confianza, que sí informa qué efectos ' +
    'quedaron descartados y cuáles siguen siendo compatibles con sus datos.'
  ]},
  { t: 'box', k: 'mean', h: 'Comparaciones múltiples: cuándo corregir y cuándo no', x:
    'Cada contraste al 5 % lleva su propio riesgo de falso positivo. Con veinte comparaciones independientes, la ' +
    'probabilidad de al menos un falso positivo supera el 64 %. Ahí es donde aparecen los «hallazgos» que nunca se ' +
    'replican. La corrección procede cuando hay varios desenlaces primarios, varios grupos comparados entre sí, o ' +
    'análisis exploratorios de muchas variables a la vez. No procede, o al menos no es obligatoria, cuando hay un ' +
    'único desenlace primario preespecificado y el resto se declara explícitamente como secundario y exploratorio: ' +
    'por eso el protocolo del módulo M00 importa tanto. Bonferroni (dividir α entre el número de contrastes) es ' +
    'simple y conservador; Holm es uniformemente mejor y no cuesta más; la tasa de falso descubrimiento de ' +
    'Benjamini-Hochberg es la elección razonable cuando hay decenas o cientos de contrastes, como en estudios ómicos.' },
  { t: 'box', k: 'warn', h: 'Ausencia de evidencia no es evidencia de ausencia', x:
    'Para afirmar que dos tratamientos son equivalentes, o que uno no es inferior al otro, no basta con no encontrar ' +
    'diferencia significativa. Hay que diseñar el estudio para eso: definir de antemano el margen de equivalencia o ' +
    'de no inferioridad, es decir la diferencia máxima que se considera clínicamente irrelevante, calcular el tamaño ' +
    'de muestra con ese margen, y comprobar que el intervalo de confianza queda enteramente dentro de él. Es un ' +
    'diseño distinto, con una hipótesis distinta, y la herramienta tiene calculadoras específicas para él en M07. ' +
    'Convertir un ensayo de superioridad fallido en una conclusión de equivalencia es uno de los motivos de rechazo ' +
    'más frecuentes en revisión por pares.' },
  { t: 'ref', ids: ['greenlandP', 'wassersteinP', 'altmanAbsence', 'levinePower', 'altmanIC', 'blandPvalue'],
    nota: 'Greenland y colaboradores catalogan veinticinco malinterpretaciones del valor p, del intervalo y de la potencia; conviene leerlo entero antes de redactar resultados.' }

]);
