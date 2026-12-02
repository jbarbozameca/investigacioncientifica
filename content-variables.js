/* ============================================================
   M05 · VARIABLES, ROLES CAUSALES, GRAFO Y OPERACIONALIZACIÓN
   ============================================================ */

M({
  id: 'variables', k: 'M05', grupo: 'Métodos',
  navTitulo: 'Variables, grafo causal y operacionalización',
  titulo: 'Variables: tipo, escala, rol causal y tabla de operacionalización',
  lede: 'Una variable no se define por lo que es sino por el papel que cumple en la pregunta. La misma edad ' +
        'puede ser exposición, confusor o modificador de efecto según el estudio, y de ese papel depende qué se ' +
        'hace con ella en el análisis.',
  pills: [['Tipos y escalas', 't'], ['Siete roles causales', 't'], ['Editor de grafo acíclico dirigido', 'v'],
          ['Constructor de tabla de operacionalización', 'v']],
  bloques: [

    { t: 'h2', x: 'Naturaleza y escala de medición' },
    { t: 'read', x: [
      'La naturaleza de la variable y su escala de medición determinan qué estadístico la resume, qué prueba la ' +
      'compara y qué modelo la admite. Confundir escalas es la raíz de errores de análisis que después no tienen ' +
      'arreglo: calcular la media de una escala ordinal, correlacionar dos variables nominales, o tratar como ' +
      'continua una variable que solo toma tres valores.'
    ]},
    { t: 'tabla', head: ['Escala', 'Qué permite', 'Resumen correcto', 'Ejemplo', 'Error frecuente'], rows: [
      ['Nominal', 'Clasificar, sin orden',
       'Frecuencia absoluta y relativa; moda',
       'Grupo sanguíneo, servicio de procedencia, estado civil',
       'Asignar números a las categorías y calcular su media'],
      ['Nominal dicotómica', 'Clasificar en dos categorías',
       'Proporción con intervalo de confianza',
       'Fallecido o no, expuesto o no',
       'Reportar la proporción sin su intervalo de confianza'],
      ['Ordinal', 'Clasificar y ordenar, sin distancias iguales',
       'Mediana y rango interquartílico; frecuencias por categoría',
       'Estadio de enfermedad renal, gravedad leve-moderada-severa, escala de Likert por ítem',
       'Calcular la media de una escala de Likert de un solo ítem y tratarla como continua'],
      ['Intervalo', 'Ordenar con distancias iguales, sin cero absoluto',
       'Media y desviación estándar si es simétrica',
       'Temperatura en grados Celsius, puntaje total de una escala sumativa',
       'Interpretar razones: 20 °C no es «el doble de calor» que 10 °C'],
      ['Razón', 'Todo lo anterior más cero absoluto',
       'Media y desviación estándar; medias geométricas si es asimétrica',
       'Edad, peso, creatinina, días de hospitalización, número de eventos',
       'Categorizar sin necesidad y perder información']
    ]},
    { t: 'box', k: 'warn', h: 'Sobre categorizar variables continuas', x:
      'Dividir una variable continua en categorías pierde información, reduce la potencia y, cuando el punto de ' +
      'corte se elige después de ver los datos, infla la magnitud del efecto y el error tipo I. La práctica de ' +
      'buscar el punto de corte que maximiza la asociación produce resultados que no replican. Si hay que ' +
      'categorizar por razones de utilidad clínica, el punto de corte debe estar preespecificado y tomado de una ' +
      'guía o de la literatura, y el análisis principal debe hacerse con la variable continua, modelando la no ' +
      'linealidad con splines si hace falta.' },
    { t: 'ref', ids: ['harrell', 'altman', 'streiner'], nota: 'Harrell desarrolla en detalle el costo de categorizar y el uso de splines restringidos.' },

    { t: 'h2', x: 'El puntaje total de una escala: cuándo se puede tratar como continuo' },
    { t: 'read', x: [
      'Un ítem individual de una escala de Likert es ordinal y se resume con la mediana. El puntaje total de una ' +
      'escala sumativa con varios ítems, en cambio, se trata habitualmente como variable de intervalo, y eso es ' +
      'metodológicamente aceptable bajo condiciones que conviene declarar: que la escala tenga evidencia de ' +
      'unidimensionalidad o una estructura factorial conocida, que el puntaje se construya según el ' +
      'procedimiento publicado por los autores del instrumento, y que la distribución del puntaje no esté ' +
      'severamente truncada en los extremos.',
      'La distinción práctica es esta: el PHQ-9 tiene nueve ítems ordinales de 0 a 3, y su puntaje total de 0 a ' +
      '27 se analiza como continuo. Pero el ítem 9 del PHQ-9, tomado aisladamente, es ordinal y no se promedia.'
    ]},

    { t: 'h2', x: 'Los seis roles causales y qué se hace con cada uno' },
    { t: 'read', x: [
      'Esta es la sección que decide la calidad del análisis. El rol causal de una variable no se descubre en ' +
      'los datos: se declara a partir del conocimiento del tema, antes de analizar. Y la decisión de ajustar o ' +
      'no ajustar por ella se sigue del rol, no de su valor p.'
    ]},
    { t: 'fichas', id: 'roles', buscador: false, x: [
      { titulo: 'Exposición o variable independiente', sub: 'El factor cuyo efecto o asociación se estudia', cat: 'Roles',
        pills: [['X', 't']],
        campos: [
          ['Qué es', 'La condición, intervención o característica cuya relación con el desenlace constituye la pregunta.'],
          ['Cuántas debe haber', 'Una principal. Un estudio con ocho exposiciones de interés es un estudio exploratorio y debe declararse como tal, con la consecuencia de que no puede interpretarse ninguna asociación como hallazgo confirmatorio.'],
          ['Qué hay que declarar', 'Definición operacional, fuente, momento de medición respecto de la fecha índice y, si es continua, cómo se modela.']
        ] },

      { titulo: 'Desenlace o variable dependiente', sub: 'Lo que se mide como resultado', cat: 'Roles',
        pills: [['Y', 'r']],
        campos: [
          ['Qué es', 'El efecto, resultado o condición cuya ocurrencia, magnitud o tiempo de aparición se compara entre grupos.'],
          ['Jerarquía obligatoria', 'Uno principal, que es el que determina el tamaño de muestra y la conclusión del estudio; los demás secundarios. Un desenlace compuesto debe declararse con sus componentes y reportarse también por componente.'],
          ['Qué hay que declarar', 'Definición operacional con instrumento, umbral y momento de medición; quién lo evaluó y si desconocía la exposición.']
        ] },

      { titulo: 'Confusor', sub: 'Causa común de la exposición y del desenlace', cat: 'Roles',
        pills: [['Ajustar', 'v']],
        campos: [
          ['Definición estructural', 'Una variable que es causa de la exposición y causa del desenlace por una vía que no pasa por la exposición. En el grafo, abre una ruta de puerta trasera entre X e Y.'],
          ['Las tres condiciones clásicas', 'Asociarse con la exposición; asociarse con el desenlace entre los no expuestos; y no ser consecuencia de la exposición. La tercera condición es la que descarta a los mediadores.'],
          ['Qué se hace', 'Se ajusta: por estratificación, por inclusión en el modelo multivariado, por emparejamiento, por puntaje de propensión o por restricción en el diseño.'],
          ['Cómo se eligen', 'Por conocimiento sustantivo del tema y mediante el grafo causal, antes de analizar. No por significación en modelos univariados ni por procedimientos automáticos por pasos: esos seleccionan confusores del azar y dejan fuera confusores reales que no alcanzaron significación.'],
          ['Error que se ve con frecuencia', 'La tabla de «factores asociados en el análisis bivariado que luego entraron al multivariado si p < 0,20». Ese procedimiento no controla confusión: controla asociación en la muestra.']
        ],
        refs: ['vanderweele', 'rothman', 'szklo'] },

      { titulo: 'Mediador', sub: 'Vía por la cual la exposición produce el desenlace', cat: 'Roles',
        pills: [['No ajustar', 'r']],
        campos: [
          ['Definición estructural', 'Variable que está causada por la exposición y que a su vez causa el desenlace. Forma parte del mecanismo.'],
          ['Qué se hace', 'No se ajusta si se busca el efecto total. Ajustar por un mediador bloquea parte del efecto que se quiere estimar y produce una estimación sesgada hacia el nulo, además de poder inducir sesgo de colisionador si el mediador comparte causas con el desenlace.'],
          ['Cuándo sí se analiza', 'Cuando la pregunta es explícitamente de mecanismo. Entonces se hace análisis de mediación formal, que estima el efecto directo y el indirecto con sus propios supuestos de identificación.'],
          ['Cómo distinguirlo de un confusor', 'Por el orden temporal respecto de la exposición. Si la variable se midió después de la exposición y puede haber sido afectada por ella, no es confusor.'],
          ['Ejemplo', 'Exposición: inhibidores de SGLT2. Desenlace: hospitalización por insuficiencia cardíaca. Si se ajusta por el control glucémico posterior al inicio del fármaco, se bloquea parte del mecanismo por el cual el fármaco actúa.']
        ],
        refs: ['vanderweele', 'hernan', 'hayes'] },

      { titulo: 'Colisionador', sub: 'Efecto común de dos variables', cat: 'Roles',
        pills: [['No ajustar', 'r'], ['Sesgo inducido', 'r']],
        campos: [
          ['Definición estructural', 'Variable que recibe flechas de dos o más variables. En el grafo es un nodo donde dos flechas convergen.'],
          ['Qué ocurre si se ajusta', 'Se crea una asociación entre sus causas que no existía. El ajuste por un colisionador <b>introduce</b> sesgo en lugar de corregirlo. Es contraintuitivo y es la razón por la que ajustar por todo lo disponible es una mala estrategia.'],
          ['Ejemplo intuitivo', 'Entre quienes fueron hospitalizados, dos enfermedades independientes aparecen asociadas negativamente, porque basta una de las dos para ingresar. Restringir el análisis a los hospitalizados es condicionar en un colisionador.'],
          ['Cómo aparece sin que se note', 'Por restricción de la muestra. Seleccionar a los participantes según una variable que es efecto común de la exposición y del desenlace produce sesgo de colisionador, y ese es el mecanismo estructural del sesgo de selección.'],
          ['Qué se hace', 'No se ajusta ni se restringe por él. Si la selección de la muestra ya lo hizo, hay que declararlo y, si es posible, corregir con ponderación por probabilidad inversa de selección.']
        ],
        refs: ['hernanSelection', 'hernan', 'greenlandDag'] },

      { titulo: 'Modificador de efecto', sub: 'La magnitud del efecto cambia según su valor', cat: 'Roles',
        pills: [['Estratificar', 'g']],
        campos: [
          ['Qué es', 'Una variable tal que el efecto de la exposición sobre el desenlace es distinto en sus distintos niveles. No es un problema a controlar sino un hallazgo a reportar.'],
          ['Cómo se evalúa', 'Con un término de interacción preespecificado en el modelo, y reportando los estimados por estrato además del término de interacción. La potencia para detectar interacción es mucho menor que para efectos principales: se necesita alrededor de cuatro veces más muestra.'],
          ['Modificación o confusión', 'Son cosas distintas. Un confusor distorsiona la estimación y se controla; un modificador de efecto cambia la magnitud real y se reporta. La misma variable puede ser las dos cosas.'],
          ['Escala importa', 'La modificación de efecto depende de la escala: puede existir en escala aditiva (diferencia de riesgos) y no en escala multiplicativa (razón de riesgos), o al contrario. Hay que declarar en qué escala se evaluó.'],
          ['Error de redacción frecuente', 'Reportar interacción basándose en que el efecto fue significativo en un estrato y no en el otro. Eso no es evidencia de interacción: hay que contrastar formalmente el término de interacción.']
        ],
        refs: ['rothman', 'szklo', 'vanderweele'] },

      { titulo: 'Variable instrumental', sub: 'Afecta la exposición y solo por ella al desenlace', cat: 'Roles',
        pills: [['Avanzado', 'g']],
        campos: [
          ['Qué es', 'Una variable que influye en la exposición, no tiene efecto directo sobre el desenlace y no comparte causas con él. Permite estimar efectos causales incluso con confusión no medida.'],
          ['Ejemplos', 'La asignación aleatoria en un ensayo con incumplimiento; la distancia al centro de atención como instrumento del acceso; variantes genéticas como instrumento de un factor modificable, que es la base de la aleatorización mendeliana.'],
          ['Supuestos', 'Relevancia, independencia y restricción de exclusión. Los dos últimos no se pueden verificar con los datos y deben argumentarse sustantivamente.'],
          ['Cuándo considerarlo', 'Cuando la confusión no medida es severa y existe un instrumento plausible. Es una herramienta potente y frágil: los supuestos son fuertes.']
        ],
        refs: ['hernan', 'pearce'] }
    ]},

    { t: 'h2', x: 'Editor de grafo acíclico dirigido' },
    { t: 'read', x: [
      'El grafo acíclico dirigido es la forma de hacer explícitas las suposiciones causales antes de analizar. Se ' +
      'dibujan las variables como nodos y las relaciones causales como flechas, y el grafo se construye con el ' +
      'conocimiento del tema, no con los datos.',
      'Lo que el grafo entrega es una respuesta verificable a la pregunta «por qué ajustó usted por esas ' +
      'variables y no por otras». El criterio de puerta trasera determina qué conjunto de covariables basta para ' +
      'identificar el efecto: aquel que bloquea todas las rutas que entran a la exposición sin incluir ningún ' +
      'descendiente de ella. La herramienta de abajo enumera esas rutas, calcula los conjuntos mínimos ' +
      'suficientes y redacta el párrafo de Métodos correspondiente.'
    ]},
    { t: 'box', k: 'concept', h: 'Cómo se construye el grafo, en cuatro pasos', x:
      '<ol style="margin:0;padding-left:20px">' +
      '<li>Dibuje la exposición y el desenlace, con la flecha que representa la hipótesis.</li>' +
      '<li>Añada toda variable que usted crea causa de la exposición, causa del desenlace, o de ambas. Incluya las que no midió: márquelas como no medidas, porque su ausencia es información.</li>' +
      '<li>Dibuje las flechas según el orden temporal y el conocimiento sustantivo. Si duda de la dirección, inclúyala en los dos sentidos posibles en grafos alternativos y compruebe si el conjunto de ajuste cambia.</li>' +
      '<li>Aplique el criterio de puerta trasera y obtenga el conjunto de ajuste. Si no existe ninguno, el efecto no es identificable con lo que midió, y eso es un hallazgo del diseño que debe declararse.</li></ol>' },
    { t: 'tool', id: 'dag' },
    { t: 'ref', ids: ['greenlandDag', 'textorDagitty', 'hernan', 'vanderweele'],
      nota: 'El comportamiento de esta herramienta sigue el criterio de puerta trasera implementado en dagitty; para grafos complejos conviene verificar el resultado en esa herramienta.' },

    { t: 'h2', x: 'La tabla de operacionalización de variables' },
    { t: 'read', x: [
      'La tabla de operacionalización traduce cada concepto en algo que se puede medir y registrar. Es el ' +
      'documento que permite a otra persona repetir el estudio, y es también el que obliga al investigador a ' +
      'darse cuenta de que la variable que escribió en el objetivo no se puede medir con los datos que tiene.',
      'Las columnas no son arbitrarias: cada una resuelve un problema distinto. La definición conceptual ancla ' +
      'el constructo en la literatura. La definición operacional dice exactamente qué se registra. La naturaleza ' +
      'y la escala determinan el análisis. El instrumento y la fuente determinan la calidad de la medición. Y la ' +
      'columna de rol es la que, en la práctica, decide qué pasa con esa variable en el modelo.'
    ]},
    { t: 'tabla', head: ['Columna', 'Qué resuelve', 'Ejemplo'], rows: [
      ['Variable', 'Nombre con el que aparecerá en tablas y resultados', 'Control glucémico'],
      ['Definición conceptual', 'El constructo según la literatura, con su referencia', 'Grado de mantenimiento de la glucemia en rango objetivo, según la definición de la American Diabetes Association'],
      ['Definición operacional', 'Exactamente qué se registra y cómo se calcula', 'Último valor de hemoglobina glicosilada registrado en los 90 días previos a la fecha índice, expresado en porcentaje'],
      ['Naturaleza', 'Cualitativa o cuantitativa', 'Cuantitativa continua'],
      ['Escala de medición', 'Nominal, ordinal, intervalo o razón', 'Razón'],
      ['Dimensiones o indicador', 'Para constructos multidimensionales, las dimensiones y sus ítems', 'No aplica, es unidimensional'],
      ['Instrumento o fuente', 'Con qué se mide y de dónde se extrae', 'Resultado del laboratorio institucional, método de cromatografía líquida de alta resolución'],
      ['Categorías o rango', 'Valores posibles y, si se categoriza, los puntos de corte con su fuente', 'De 4,0 a 18,0 %; categorizada en menor de 7 % y 7 % o más según la guía ADA 2025'],
      ['Momento de medición', 'Cuándo se mide respecto de la fecha índice', 'En los 90 días previos a la fecha índice'],
      ['Rol en el análisis', 'Exposición, desenlace, confusor, mediador, modificador, descriptiva', 'Confusor, identificado en el grafo causal']
    ]},
    { t: 'tool', id: 'operacion' },

    { t: 'h2', x: 'Generador: párrafo de variables para la sección de Métodos' },
    { t: 'gen', gen: {
      id: 'genvar',
      titulo: 'Declaración de variables y justificación del ajuste',
      nota: 'Produce el apartado de variables, con la declaración de los roles y la justificación de por qué se ajusta por unas y no por otras.',
      campos: [
        { id: 'exp', lb: 'Exposición', ancho: 2, ph: 'uso de inhibidores del cotransportador de sodio y glucosa tipo 2' },
        { id: 'expop', lb: 'Definición operacional de la exposición', t: 'textarea', ancho: 2, rows: 2,
          ph: 'al menos una prescripción activa registrada en la farmacia institucional en los 90 días previos a la fecha índice' },
        { id: 'des', lb: 'Desenlace principal', ancho: 2, ph: 'hospitalización por insuficiencia cardíaca' },
        { id: 'desop', lb: 'Definición operacional del desenlace', t: 'textarea', ancho: 2, rows: 2,
          ph: 'egreso hospitalario con diagnóstico principal codificado como I50 según la CIE-10, verificado en el sistema de egresos' },
        { id: 'desq', lb: 'Quién evaluó el desenlace y en qué condiciones', ancho: 2,
          ph: 'dos revisores independientes que desconocían la condición de exposición, con resolución de discrepancias por un tercero' },
        { id: 'tipo', lb: 'Naturaleza del desenlace', t: 'select', ops: [
          ['dicotómico', 'Dicotómico'], ['continuo', 'Continuo'], ['de tiempo al evento', 'Tiempo al evento'],
          ['de conteo', 'Conteo'], ['ordinal', 'Ordinal']] },
        { id: 'conf', lb: 'Confusores a ajustar', ancho: 2,
          ph: 'edad, sexo, tasa de filtración glomerular estimada basal, albuminuria y hemoglobina glicosilada' },
        { id: 'med', lb: 'Variables que son mediadores y no se ajustan', ancho: 2,
          ph: 'control glucémico posterior al inicio del tratamiento y peso corporal durante el seguimiento' },
        { id: 'mod', lb: 'Modificadores de efecto a evaluar', ancho: 2,
          ph: 'función renal basal y presencia de insuficiencia cardíaca previa' },
        { id: 'nomed', lb: 'Confusores no medidos', ancho: 2,
          ph: 'nivel socioeconómico y adherencia real al tratamiento' },
        { id: 'secund', lb: 'Desenlaces secundarios', ancho: 2,
          ph: 'mortalidad por cualquier causa y progresión a enfermedad renal terminal' }
      ],
      salida: [
        'Variables. La variable de exposición fue {{exp}}, definida operacionalmente como {{expop}}, determinada con información anterior o simultánea a la fecha índice.',
        'El desenlace principal fue {{des}}, de naturaleza {{tipo}}, definido operacionalmente como {{desop}}. Su evaluación estuvo a cargo de {{desq}}.',
        { si: { campo: 'secund', lleno: true },
          x: 'Los desenlaces secundarios fueron {{secund}}. El tamaño de muestra se calculó para el desenlace principal, de modo que los análisis de los desenlaces secundarios se consideran exploratorios y sus resultados se interpretan con esa reserva.' },
        'Variables de ajuste. Se incluyeron como covariables de ajuste {{conf}}. Su selección se realizó a partir del conocimiento sustantivo del tema y del grafo acíclico dirigido construido previamente, en el que ocupan la posición de causa común de la exposición y del desenlace, y no en función de su significación estadística en análisis univariados.',
        { si: { campo: 'med', lleno: true },
          x: 'No se ajustó por {{med}}, dado que en el grafo causal ocupan la posición de mediadores de la relación entre la exposición y el desenlace: condicionar en ellas bloquearía parte del efecto que se pretende estimar.' },
        { si: { campo: 'mod', lleno: true },
          x: 'Se evaluó de manera preespecificada la modificación del efecto por {{mod}}, mediante la inclusión de términos de interacción en el modelo y el reporte de los estimados por estrato. Se reconoce que la potencia para detectar interacción es sustancialmente menor que la disponible para los efectos principales, por lo que estos análisis se consideran exploratorios.' },
        { si: { campo: 'nomed', lleno: true },
          x: 'La fuente de datos disponible no permitió medir {{nomed}}, variables que en el grafo causal ocupan posición de confusores. En consecuencia, persiste confusión residual por esa vía, lo que se declara como limitación y se exploró mediante análisis de sensibilidad.' }
      ]
    }},

    { t: 'quiz', id: 'q-var', x: [
      { q: 'En un estudio sobre el efecto de un antidiabético en eventos cardiovasculares, el investigador ajusta por la hemoglobina glicosilada medida a los 6 meses de iniciado el fármaco. ¿Qué problema introduce?',
        ops: ['Ninguno: es un confusor conocido', 'Ajusta por un mediador y bloquea parte del efecto', 'Introduce sesgo de recuerdo', 'Reduce la validez externa'],
        ok: 1, fb: 'La hemoglobina glicosilada posterior al inicio del fármaco está causada por el fármaco y a su vez afecta el desenlace: es un mediador. Ajustar por ella bloquea la vía por la cual el tratamiento actúa y sesga el estimado hacia el nulo. El valor basal, en cambio, sí puede ser confusor.' },
      { q: 'Dos enfermedades independientes en la población aparecen asociadas negativamente al analizar solo pacientes hospitalizados. ¿Cuál es el mecanismo?',
        ops: ['Confusión por indicación', 'Sesgo de colisionador por condicionar en un efecto común', 'Sesgo de recuerdo', 'Causalidad inversa'],
        ok: 1, fb: 'La hospitalización es efecto común de ambas enfermedades. Restringir el análisis a los hospitalizados es condicionar en un colisionador, lo que induce una asociación que no existe en la población. Es el mecanismo estructural del sesgo de Berkson y, en general, del sesgo de selección.' },
      { q: 'Una variable resulta significativa en el análisis bivariado con el desenlace pero no se asocia con la exposición. ¿Es confusor?',
        ops: ['Sí, porque se asocia con el desenlace', 'No necesariamente: un confusor debe asociarse con ambos y no ser consecuencia de la exposición', 'Sí, si p es menor de 0,20', 'Depende del tamaño de muestra'],
        ok: 1, fb: 'Las tres condiciones del confusor son asociarse con la exposición, asociarse con el desenlace entre los no expuestos, y no ser consecuencia de la exposición. Una variable que solo predice el desenlace puede incluirse para mejorar la precisión, pero no es un confusor y su inclusión no corresponde al control de confusión.' },
      { q: 'El efecto del tratamiento fue significativo en mujeres y no en varones. ¿Puede concluirse modificación de efecto por sexo?',
        ops: ['Sí, los resultados son claros', 'No: hay que contrastar formalmente el término de interacción', 'Sí, si el tamaño de muestra es similar en ambos estratos', 'Solo si se usó corrección por multiplicidad'],
        ok: 1, fb: 'Que un estimado alcance significación en un estrato y no en otro puede deberse únicamente a diferencias de precisión entre estratos. La modificación de efecto se evalúa con el término de interacción, preespecificado y contrastado formalmente, declarando además la escala en que se evaluó.' }
    ]}
  ],

  docente: {
    resumen: 'Sesión de 120 minutos con el editor de grafo proyectado. Producto: el grafo causal de cada estudiante y su tabla de operacionalización.',
    objetivos: [
      'Asignar naturaleza y escala correctas a cada variable y derivar de ellas el estadístico de resumen.',
      'Distinguir confusor, mediador, colisionador y modificador de efecto por su posición estructural.',
      'Construir un grafo acíclico dirigido y obtener el conjunto mínimo suficiente de ajuste.',
      'Reconocer por qué la selección de confusores por significación univariada es incorrecta.',
      'Completar la tabla de operacionalización con definiciones que otra persona pueda aplicar.'
    ],
    pizarra: [
      { t: '¿Por qué ajustó por esas variables y no por otras?', sm: 'Si la respuesta es «porque salieron significativas en el bivariado», ahí está la clase de hoy.' },
      { t: 'Su covariable se midió después de la exposición. ¿Qué puede ser entonces?', sm: 'Mediador o descendiente. Nunca confusor.' },
      { t: 'Si ajustar por todo lo disponible fuera lo mejor, ¿por qué no lo hacemos?', sm: 'Colisionadores y mediadores. Ajustar por todo introduce sesgo.' },
      { t: 'Dibuje su grafo con dos variables que no midió. ¿Sigue siendo identificable el efecto?', sm: 'Casi siempre la respuesta es no, y ese es el párrafo de limitaciones.' },
      { t: '¿Es la edad un confusor, un modificador, o las dos cosas en su estudio?', sm: 'Puede ser las dos. Son roles distintos con tratamientos distintos.' }
    ],
    actividad: {
      titulo: 'Grafo en la pizarra y auditoría del ajuste',
      minutos: 35,
      consigna: 'Cada grupo dibuja en papel el grafo de su estudio con al menos seis variables, incluidas dos no medidas, y determina a mano el conjunto de ajuste por el criterio de puerta trasera. Después verifica su respuesta en el editor del módulo. Donde haya discrepancia, debe explicar por qué: casi siempre la causa es haber incluido un mediador o un descendiente de la exposición. El entregable es el grafo, el conjunto de ajuste y el párrafo de Métodos que la herramienta genera, revisado y completado.'
    },
    errores: {
      titulo: 'Apartado de variables con fallas',
      texto: 'Las variables de estudio fueron: edad, sexo, grado de instrucción, índice de masa corporal, hemoglobina glicosilada, tiempo de enfermedad, tratamiento recibido, presencia de complicaciones y mortalidad. Se realizó análisis bivariado de todas las variables con la mortalidad y aquellas con p menor a 0,20 ingresaron al modelo de regresión logística multivariada por el método de pasos sucesivos hacia atrás. El grado de instrucción se categorizó en dos grupos según el punto de corte que mostró mayor asociación.',
      fallas: [
        'No se declara cuál es la exposición de interés ni cuál es el desenlace principal: nueve variables en una lista plana no permiten saber qué pregunta se responde.',
        'La selección de variables por significación bivariada no controla confusión: selecciona asociaciones de la muestra.',
        'El método de pasos sucesivos produce modelos inestables, coeficientes sesgados e intervalos de confianza demasiado estrechos.',
        '«Presencia de complicaciones» puede ser mediador o colisionador según su momento de medición, que no se declara.',
        'El punto de corte elegido por mayor asociación infla el efecto y el error tipo I; debe estar preespecificado.',
        'No se declara el momento de medición de ninguna variable respecto de la fecha índice.',
        'No hay tabla de operacionalización ni instrumento para ninguna variable.'
      ]
    },
    rubrica: [
      ['Exposición y desenlace principal identificados sin ambigüedad', 4],
      ['Naturaleza y escala correctas para cada variable', 4],
      ['Grafo causal construido con variables no medidas incluidas', 4],
      ['Conjunto de ajuste derivado del grafo y no de la significación', 4],
      ['Mediadores y colisionadores identificados y excluidos del ajuste', 4],
      ['Tabla de operacionalización con definiciones aplicables por un tercero', 4],
      ['Momento de medición declarado para cada variable', 4]
    ]
  }
});
