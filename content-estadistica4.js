/* ============================================================
   M10 · AMPLIACIÓN 3
   Multivariado · Datos faltantes · Poblaciones de análisis ·
   Errores que un revisor detecta
   ============================================================ */

window.ESTins([

  { t: 'sep' },
  { t: 'h2', x: 'Multivariado: un modelo por cada tipo de desenlace' },
  { t: 'read', x: [
    'El análisis multivariado existe por una razón concreta: estimar el efecto de una exposición manteniendo ' +
    'constantes otras variables que podrían explicar la asociación observada. No es un paso de sofisticación que ' +
    'se añade para que el trabajo parezca más serio. Si el bivariado ya responde la pregunta y no hay confusores ' +
    'plausibles, el multivariado no aporta nada; si hay confusión y no se ajusta, el resultado bivariado es ' +
    'sencillamente incorrecto.',

    'La elección del modelo no depende de la exposición ni del número de variables, sino de la naturaleza del ' +
    'desenlace. Esa es toda la regla, y se decide antes de abrir el software. Un desenlace continuo pide regresión ' +
    'lineal; uno dicotómico, logística; un conteo, Poisson o binomial negativa; un tiempo hasta evento, Cox; ' +
    'medidas repetidas o sujetos agrupados dentro de centros, un modelo mixto o ecuaciones de estimación ' +
    'generalizadas. Equivocarse aquí no produce un resultado menos preciso: produce un coeficiente que no significa ' +
    'lo que el texto dice que significa.'
  ]},
  { t: 'tabla', head: ['Desenlace', 'Modelo', 'Qué estima el coeficiente', 'Supuesto que hay que verificar'], rows: [
    ['Continuo', 'Regresión lineal múltiple', 'Cambio medio en el desenlace por unidad de la exposición, ajustado',
     'Linealidad, residuos de varianza constante y aproximadamente normales, independencia'],
    ['Dicotómico', 'Regresión logística', 'exp(β) = razón de momios ajustada',
     'Linealidad en el logit para las continuas; ausencia de separación completa'],
    ['Dicotómico frecuente, se quiere RR', 'Regresión de Poisson robusta o log-binomial', 'exp(β) = riesgo relativo ajustado',
     'Convergencia del modelo log-binomial; varianza robusta en Poisson'],
    ['Categórico sin orden', 'Logística multinomial', 'OR de cada categoría frente a la de referencia',
     'Independencia de alternativas irrelevantes'],
    ['Categórico ordenado', 'Logística ordinal (odds proporcionales)', 'OR común de pasar a una categoría superior',
     'Odds proporcionales: pruebe con el test de líneas paralelas'],
    ['Conteo', 'Poisson; binomial negativa si hay sobredispersión', 'exp(β) = razón de tasas',
     'Media igual a varianza en Poisson; offset del tiempo de seguimiento'],
    ['Conteo con exceso de ceros', 'Modelo inflado en ceros o de barrera', 'Dos componentes: ocurrencia y magnitud',
     'Que los ceros vengan en efecto de dos procesos distintos'],
    ['Tiempo hasta evento', 'Regresión de Cox', 'exp(β) = razón de riesgos instantáneos',
     'Riesgos proporcionales (residuos de Schoenfeld)'],
    ['Medidas repetidas o sujetos agrupados', 'Modelo mixto o GEE', 'Efecto promedio poblacional o condicional al sujeto',
     'Estructura de correlación declarada y justificada']
  ]},
  { t: 'box', k: 'warn', h: 'El término «multivariado» se usa mal casi siempre', x:
    'Un modelo con un desenlace y varias variables explicativas es multivariable. Multivariante o multivariado, en ' +
    'sentido estricto, designa un modelo con varios desenlaces simultáneos: MANOVA, análisis factorial, ' +
    'conglomerados, ecuaciones estructurales. La confusión está tan extendida que muchas revistas la toleran, pero ' +
    'escribir «análisis multivariable» cuando hay un solo desenlace es lo correcto y los revisores metodológicos ' +
    'lo agradecen.' },

  { t: 'h3', x: 'Razón de prevalencia: el modelo que corresponde al estudio transversal' },
  { t: 'read', x: [
    'En un estudio transversal la exposición y el desenlace se miden a la vez, de modo que lo que se estima ' +
    'no es incidencia sino prevalencia, y la medida de efecto que le corresponde es la razón de prevalencia: ' +
    'la prevalencia del desenlace entre los expuestos dividida por la prevalencia entre los no expuestos. ' +
    'Aun así, la mayoría de los trabajos transversales reporta razones de momios, porque es lo que entrega ' +
    'la regresión logística y porque es lo que el software ofrece por defecto. Esa sustitución tiene ' +
    'consecuencias cuantitativas y es uno de los errores de análisis más extendidos en la literatura ' +
    'latinoamericana de salud pública y de enfermería.',

    'El problema es de magnitud, no de matiz. La razón de momios se aproxima a la razón de prevalencia solo ' +
    'cuando el desenlace es infrecuente, por debajo de aproximadamente el 10 %. En transversales de salud ' +
    'los desenlaces rara vez son infrecuentes: prevalencias de sobrepeso del 40 %, de burnout del 35 %, de ' +
    'automedicación del 50 % son habituales. Coutinho y colaboradores lo cuantificaron en una población real: ' +
    'leída como si fuera razón de prevalencia, la razón de momios sobreestimó la asociación un 13 % con un ' +
    'desenlace poco frecuente, cerca del 100 % con uno de frecuencia intermedia y hasta cuatro veces con uno ' +
    'muy prevalente. No es un matiz de redacción: es un error de magnitud que crece justamente donde más ' +
    'trabajos transversales se publican.',

    'La salida no es dejar de ajustar. Existen modelos que estiman la razón de prevalencia ajustada ' +
    'directamente, y hoy son el estándar esperado en un transversal analítico. El más usado es la regresión ' +
    'de Poisson con varianza robusta, propuesta por Zou: se ajusta un modelo de Poisson con enlace logarítmico ' +
    'sobre un desenlace binario y se corrige el error estándar con el estimador sándwich, porque la varianza ' +
    'de Poisson no es la correcta para datos binarios y sin esa corrección los intervalos salen demasiado ' +
    'anchos. La alternativa es la regresión log-binomial, que es el modelo teóricamente exacto pero que con ' +
    'frecuencia no converge cuando hay varias covariables continuas.'
  ]},
  { t: 'tabla', head: ['Qué quiere estimar', 'Modelo', 'Qué devuelve exp(β)', 'Cuándo usarlo'], rows: [
    ['RP cruda', 'Tabla 2×2, o Poisson robusta con una sola variable', 'Razón de prevalencia sin ajustar',
     'Siempre, como primer resultado descriptivo del análisis bivariado'],
    ['RP ajustada', 'Poisson con enlace log y varianza robusta', 'Razón de prevalencia ajustada',
     'Elección por defecto en transversal analítico: converge casi siempre'],
    ['RP ajustada', 'Regresión log-binomial', 'Razón de prevalencia ajustada',
     'Modelo exacto; úselo si converge, y repórtelo como análisis principal cuando lo haga'],
    ['RP ajustada', 'Cox con tiempo constante igual a 1 y varianza robusta', 'Razón de prevalencia ajustada',
     'Alternativa cuando los dos anteriores fallan; declare el artificio en Métodos'],
    ['OR ajustada', 'Regresión logística', 'Razón de momios ajustada',
     'Solo si el desenlace es infrecuente, o si el diseño es de casos y controles'],
    ['Diferencia de prevalencias', 'Poisson o binomial con enlace identidad', 'Diferencia absoluta',
     'Cuando interesa el impacto absoluto y no el relativo']
  ]},
  { t: 'box', k: 'concept', h: 'Por qué la varianza robusta no es un adorno', x:
    'La regresión de Poisson supone que la media es igual a la varianza, lo cual es cierto para conteos pero ' +
    'no para una variable binaria, cuya varianza es p(1−p). Aplicada sin corregir a un desenlace de sí o no, ' +
    'estima bien el coeficiente pero sobreestima su error estándar, de modo que los intervalos de confianza ' +
    'salen más anchos de lo que corresponde y se pierde potencia. El estimador sándwich de Huber-White ' +
    'corrige exactamente eso. Por eso el procedimiento se llama «Poisson con varianza robusta» y por eso ' +
    'reportar una Poisson sin esa corrección sobre un desenlace binario es un error técnico que un revisor ' +
    'metodológico detecta.' },
  { t: 'pre', x:
    '# --- RP cruda -------------------------------------------------\n' +
    'tabla <- table(d$exposicion, d$desenlace)\n' +
    'epitools::riskratio(tabla)            # aquí el "riesgo" es prevalencia: RP cruda con IC\n\n' +
    '# --- RP ajustada: Poisson con varianza robusta (Zou, 2004) ----\n' +
    'library(sandwich); library(lmtest)\n' +
    'm <- glm(desenlace ~ exposicion + edad + sexo, data = d,\n' +
    '         family = poisson(link = "log"))\n' +
    'ic <- coeftest(m, vcov. = sandwich::vcovHC(m, type = "HC0"))\n' +
    'RP <- exp(cbind(RP = coef(m),\n' +
    '                LI = coef(m) - 1.96 * ic[, "Std. Error"],\n' +
    '                LS = coef(m) + 1.96 * ic[, "Std. Error"]))\n' +
    'round(RP, 2)\n\n' +
    '# --- RP ajustada: log-binomial (modelo exacto, puede no converger)\n' +
    'mb <- glm(desenlace ~ exposicion + edad + sexo, data = d,\n' +
    '          family = binomial(link = "log"))\n' +
    'exp(cbind(RP = coef(mb), confint(mb)))' },
  { t: 'pre', h: 'En Stata y en SPSS', x:
    '* Stata\n' +
    'glm desenlace exposicion edad sexo, family(poisson) link(log) vce(robust) eform\n' +
    'binreg desenlace exposicion edad sexo, rr\n\n' +
    '* SPSS: Analizar > Modelos lineales generalizados > Modelos lineales generalizados\n' +
    '*   Distribución: Poisson · Función de enlace: Log\n' +
    '*   Estimación > Matriz de covarianzas: Estimador robusto\n' +
    '*   Guardar/Exportar: exponenciar los parámetros para leer la RP' },
  { t: 'box', k: 'write', h: 'Cómo se redacta en Métodos y en Resultados', x:
    '<b>Métodos.</b> «Dado que el desenlace fue frecuente en la población estudiada, no se empleó regresión ' +
    'logística, porque la razón de momios sobreestimaría la asociación. Las razones de prevalencia crudas y ' +
    'ajustadas se estimaron mediante regresión de Poisson con enlace logarítmico y varianza robusta. El ' +
    'modelo ajustado incluyó [covariables], seleccionadas a priori según el grafo causal. Se verificó la ' +
    'convergencia del modelo log-binomial como análisis de sensibilidad.»<br><br>' +
    '<b>Resultados.</b> «La prevalencia de burnout fue del 42,1 % entre quienes trabajaban turnos rotativos y ' +
    'del 26,8 % entre quienes no (RP cruda 1,57; IC 95 % 1,28 a 1,93). Tras ajustar por edad, sexo y años de ' +
    'servicio, la asociación se mantuvo (RP ajustada 1,41; IC 95 % 1,14 a 1,75).»' },
  { t: 'box', k: 'warn', h: 'Tres errores que acompañan a este tema', x:
    'Uno: calcular la RP cruda con una tabla y la ajustada con logística, y presentarlas lado a lado en la ' +
    'misma tabla como si fueran comparables. No lo son: una es RP y la otra OR, y el lector asumirá que la ' +
    'diferencia entre ambas se debe al ajuste. Dos: reportar un OR y describirlo en el texto como «veces más ' +
    'riesgo» o «veces más prevalencia»; si reporta OR, el lenguaje correcto es «mayor momio». Tres: usar RP ' +
    'en un estudio de casos y controles, donde la prevalencia del desenlace la fijó el investigador al elegir ' +
    'cuántos casos y cuántos controles incluir, y por tanto la RP no es estimable.' },
  { t: 'ref', ids: ['zouPoisson', 'barros', 'coutinho', 'thompsonPR', 'tamhane'],
    nota: 'Barros y Hirakata compararon los métodos disponibles y mostraron que Poisson con varianza robusta y Cox robusto estiman la razón de prevalencia con intervalos adecuados, mientras que la logística la sobreestima cuando el desenlace es frecuente.' },

  { t: 'h3', x: 'Qué variables entran en el modelo, y de dónde salen' },
  { t: 'read', x: [
    'Esta es la decisión donde más trabajos se pierden, y casi siempre por el mismo motivo: dejar que el modelo ' +
    'decida. La práctica de correr todas las variables en bivariado, quedarse con las que dieron p menor de 0,20 ' +
    'y meterlas en el modelo está profundamente instalada y es metodológicamente indefendible. Un confusor es una ' +
    'variable que causa la exposición y el desenlace, y esa es una posición en una estructura causal, no un ' +
    'resultado estadístico. Una variable puede ser un confusor importante y no alcanzar significación en bivariado, ' +
    'sobre todo con muestras moderadas; y puede alcanzar significación sin ser confusor, simplemente por azar o por ' +
    'ser consecuencia del desenlace.',

    'La selección correcta se hace antes de ver los datos, a partir del grafo causal del módulo M05: se dibujan las ' +
    'relaciones que se consideran plausibles según la literatura y el conocimiento clínico, y el grafo indica qué ' +
    'conjunto de variables hay que ajustar para cerrar los caminos de puerta trasera. El editor de DAG de esta ' +
    'herramienta calcula ese conjunto. Esa es la lista que entra al modelo, y se declara en el protocolo.',

    'Hay dos variables que nunca deben entrar. Los mediadores, es decir las variables que están en el camino causal ' +
    'entre la exposición y el desenlace: ajustar por ellas elimina justamente el efecto que se quiere estimar. Y ' +
    'los colisionadores, variables causadas tanto por la exposición como por el desenlace: ajustar por ellas crea ' +
    'una asociación espuria donde no la había. Esto último es contraintuitivo y por eso es peligroso: añadir una ' +
    'variable «por si acaso» puede empeorar activamente la estimación.'
  ]},
  { t: 'tabla', head: ['Criterio de selección', 'Veredicto', 'Por qué'], rows: [
    ['El grafo causal lo identifica como confusor', '<b>Correcto</b>', 'Es la razón por la que existe el ajuste'],
    ['Está establecido como confusor en la literatura del tema', '<b>Correcto</b>', 'Conocimiento previo, no datos propios'],
    ['Es una variable de diseño (estrato, centro, pareamiento)', '<b>Correcto</b>', 'El análisis debe reflejar el diseño'],
    ['Cambia el coeficiente de la exposición en más del 10 %', 'Aceptable como apoyo', 'Criterio empírico de confusión; nunca como único criterio'],
    ['Dio p &lt; 0,20 en el análisis bivariado', '<b>Incorrecto</b>', 'Confunde posición causal con resultado estadístico'],
    ['Lo seleccionó un procedimiento stepwise', '<b>Incorrecto</b>', 'Infla el error tipo I, sesga los coeficientes y no replica'],
    ['Es un mediador del efecto', '<b>Incorrecto</b>', 'Elimina el efecto que se quiere estimar'],
    ['Es un colisionador', '<b>Incorrecto</b>', 'Crea asociación donde no existe'],
    ['Es posterior en el tiempo a la exposición', 'Sospechoso', 'Suele ser mediador o consecuencia; justifíquelo o déjelo fuera']
  ]},
  { t: 'box', k: 'concept', h: 'Cuántas variables caben: la regla de eventos por variable', x:
    'Un modelo con más parámetros de los que los datos pueden sostener produce coeficientes inestables e intervalos ' +
    'imposiblemente anchos, y no replica. La regla clásica pide al menos diez eventos por variable estimada en ' +
    'logística y en Cox; no diez sujetos, diez eventos, es decir el número de casos del grupo menos frecuente. Con ' +
    '40 muertes puede ajustar unas cuatro variables, aunque tenga 900 pacientes. Trabajos recientes muestran que el ' +
    'umbral de diez es orientativo y que el requisito real depende de la prevalencia y del poder predictivo, pero ' +
    'como regla de seguridad sigue siendo la referencia. Y recuerde que una variable categórica con cuatro ' +
    'categorías consume tres parámetros, no uno.' },
  { t: 'box', k: 'warn', h: 'Colinealidad: cuando dos variables dicen lo mismo', x:
    'Si dos predictores están muy correlacionados entre sí, el modelo no puede repartir el efecto entre ellos y los ' +
    'errores estándar se inflan: aparecen coeficientes enormes con intervalos absurdos, o signos invertidos respecto ' +
    'de lo esperado. Se detecta con el factor de inflación de la varianza; por encima de 5 conviene mirar, por ' +
    'encima de 10 hay que actuar. Las soluciones son conceptuales, no estadísticas: quedarse con la variable que ' +
    'tiene sentido causal, combinarlas en un índice, o reconocer que miden lo mismo. Incluir a la vez peso, talla e ' +
    'IMC es el caso de manual.' },
  { t: 'pre', x:
    'm <- glm(evento ~ exp + edad + sexo, data = d, family = binomial)\n' +
    'exp(cbind(OR = coef(m), confint(m)))        # OR con IC 95 %\n' +
    'car::vif(m)                                 # colinealidad\n' +
    'performance::check_model(m)                 # diagnóstico visual\n' +
    'glm(evento ~ exp + edad, data = d, family = poisson(link = "log"))  # para RR\n' +
    'lme4::glmer(y ~ exp + (1 | centro), data = d, family = binomial)    # mixto' },
  { t: 'box', k: 'write', h: 'Cómo se redacta el modelo en Métodos', x:
    '«Se ajustó un modelo de regresión logística multivariable con el evento como variable dependiente. Las ' +
    'covariables se seleccionaron a priori a partir del grafo acíclico dirigido construido con la literatura ' +
    'disponible, que identificó a [variables] como el conjunto mínimo suficiente de ajuste; no se emplearon ' +
    'procedimientos automáticos de selección. Se verificó la ausencia de colinealidad mediante el factor de ' +
    'inflación de la varianza y la linealidad en el logit de las variables continuas. Los resultados se presentan ' +
    'como razones de momios ajustadas con su intervalo de confianza del 95 %.»' },
  { t: 'ref', ids: ['kleinbaumLog', 'harrell', 'vittinghoff', 'zouPoisson', 'austinPsm', 'hernanTarget'],
    nota: 'Harrell, capítulos 4 y 5, desarrolla por qué los procedimientos automáticos de selección invalidan la inferencia posterior.' },

  { t: 'sep' },
  { t: 'h2', x: 'Datos faltantes: la parte del análisis que nadie declara' },
  { t: 'read', x: [
    'Casi ningún estudio tiene la base completa, y casi ninguno explica qué hizo al respecto. El software, por ' +
    'defecto, elimina a todo sujeto al que le falte cualquiera de las variables del modelo. Eso significa que un ' +
    'modelo con ocho covariables puede estar ajustándose sobre la mitad de la muestra sin que nadie lo note, y que ' +
    'el n del modelo no coincide con el n de la Tabla 1. Lo primero que hay que hacer es mirar cuánto falta, en qué ' +
    'variables, y si los que tienen datos faltantes se parecen a los que no.',

    'Qué hacer depende de por qué falta. Si falta completamente al azar, perder esos sujetos reduce la potencia ' +
    'pero no sesga. Si falta de forma relacionada con variables observadas —por ejemplo, los pacientes más graves ' +
    'tienen más valores perdidos de un examen, pero la gravedad está registrada— el análisis de casos completos sí ' +
    'sesga, y la imputación múltiple lo corrige usando esa información. Si falta por razones relacionadas con el ' +
    'propio valor no observado, ningún método estadístico lo resuelve y solo queda declararlo y hacer análisis de ' +
    'sensibilidad.'
  ]},
  { t: 'tabla', head: ['Mecanismo', 'Qué significa', 'Ejemplo', 'Qué hacer'], rows: [
    ['MCAR, completamente al azar', 'La ausencia no depende de nada', 'Se perdió una caja de muestras en el laboratorio',
     'Casos completos es válido; solo pierde potencia'],
    ['MAR, al azar condicional', 'La ausencia depende de variables observadas', 'A los más graves se les pidió menos el examen, y la gravedad está registrada',
     'Imputación múltiple incluyendo esas variables'],
    ['MNAR, no al azar', 'La ausencia depende del valor no observado', 'Los que más beben no responden la pregunta sobre alcohol',
     'No hay solución estadística: declararlo y hacer análisis de sensibilidad']
  ]},
  { t: 'box', k: 'warn', h: 'Lo que no se debe hacer con un dato faltante', x:
    'Imputar con la media es el remedio más extendido y uno de los peores: reduce artificialmente la varianza, ' +
    'estrecha los intervalos de confianza y hace parecer el resultado más preciso de lo que es. Arrastrar la última ' +
    'observación hacia adelante en estudios longitudinales supone que el paciente se quedó exactamente igual desde ' +
    'que abandonó, lo que en una enfermedad progresiva favorece sistemáticamente al tratamiento. Crear una categoría ' +
    '«desconocido» en una variable categórica mezcla sujetos heterogéneos y puede introducir sesgo. Y codificar el ' +
    'faltante como 0 o como 999 y olvidarlo es la causa de edades promedio de 300 años en tablas publicadas.' },
  { t: 'box', k: 'write', h: 'La frase que debe estar en Métodos', x:
    '«Se perdieron datos en [variable] en [n] participantes ([%]). Se comparó a los participantes con y sin datos ' +
    'completos en [variables basales] para evaluar el mecanismo de pérdida. Bajo el supuesto de datos faltantes al ' +
    'azar se aplicó imputación múltiple por ecuaciones encadenadas con [m] conjuntos imputados, incluyendo en el ' +
    'modelo de imputación todas las variables del modelo de análisis y el desenlace; los resultados se combinaron ' +
    'mediante las reglas de Rubin. El análisis de casos completos se presenta como análisis de sensibilidad.»' },
  { t: 'pre', x:
    'naniar::vis_miss(d)                 # patrón de ausencias\n' +
    'imp <- mice::mice(d, m = 20, seed = 1)\n' +
    'fit <- with(imp, glm(evento ~ exp + edad, family = binomial))\n' +
    'summary(mice::pool(fit))            # reglas de Rubin' },
  { t: 'ref', ids: ['sterneMissing', 'whiteMice', 'harrell'],
    nota: 'Como regla operativa, con menos del 5 % de pérdidas la elección del método rara vez cambia la conclusión; por encima del 20 % la pérdida es un hallazgo en sí mismo y debe discutirse.' },

  { t: 'sep' },
  { t: 'h2', x: 'Quién entra en el análisis: poblaciones y análisis de sensibilidad' },
  { t: 'read', x: [
    'En un estudio de intervención, la decisión de a quién se analiza puede cambiar la conclusión más que cualquier ' +
    'prueba estadística. El análisis por intención de tratar incluye a todos los participantes en el grupo al que ' +
    'fueron asignados, hayan cumplido o no el tratamiento. Parece contraintuitivo analizar como tratados a personas ' +
    'que abandonaron, pero es lo correcto: preserva el beneficio de la aleatorización, y el abandono no es ' +
    'aleatorio sino que suele relacionarse con el pronóstico o con la tolerancia al tratamiento. Excluir a quienes ' +
    'abandonaron destruye la comparabilidad de los grupos y convierte el ensayo en un estudio observacional sin ' +
    'decirlo.',

    'El análisis por protocolo incluye solo a quienes cumplieron el tratamiento según lo previsto. Responde una ' +
    'pregunta distinta y legítima, la de la eficacia bajo cumplimiento ideal, pero está sujeto a sesgo de selección. ' +
    'La regla práctica: en un ensayo de superioridad, la intención de tratar es el análisis principal y el ' +
    'por protocolo es de sensibilidad. En un ensayo de no inferioridad la lógica se invierte parcialmente, porque ' +
    'el incumplimiento acerca a los grupos y favorece artificialmente la conclusión de no inferioridad; allí se ' +
    'exige que ambos análisis coincidan.'
  ]},
  { t: 'tabla', head: ['Población', 'Quién entra', 'Qué pregunta responde', 'Cuándo es el análisis principal'], rows: [
    ['Intención de tratar', 'Todos los aleatorizados, en su grupo de asignación', 'Efectividad en condiciones reales',
     'Ensayo de superioridad'],
    ['Intención de tratar modificada', 'Todos los que recibieron al menos una dosis o tienen una medición',
     'Efectividad, con una exclusión definida a priori', 'Aceptable si la exclusión es previa y justificada'],
    ['Por protocolo', 'Solo los que cumplieron el protocolo', 'Eficacia bajo cumplimiento ideal',
     'Análisis de sensibilidad; coprincipal en no inferioridad'],
    ['Población de seguridad', 'Todos los que recibieron el tratamiento, según lo recibido',
     'Perfil de eventos adversos', 'Siempre, para el reporte de seguridad']
  ]},
  { t: 'box', k: 'mean', h: 'Qué es un análisis de sensibilidad y por qué lo pide todo revisor', x:
    'Un análisis de sensibilidad repite el análisis principal cambiando una decisión discutible, para ver si la ' +
    'conclusión aguanta. Cambiar el método de manejo de faltantes, incluir o excluir un centro atípico, usar la ' +
    'variable continua en lugar de dicotomizada, aplicar el modelo con y sin un ajuste controvertido, o repetir con ' +
    'definición alternativa del desenlace. Si la conclusión no cambia, el resultado es robusto y eso fortalece el ' +
    'trabajo más que cualquier valor p. Si cambia, hay que decirlo: es un hallazgo, no un fracaso, y ocultarlo es ' +
    'lo que convierte un análisis legítimo en uno sesgado. Los análisis de sensibilidad se declaran en el protocolo ' +
    'junto con el análisis principal.' },
  { t: 'ref', ids: ['consort', 'gallin', 'schulzBlind'],
    nota: 'El diagrama de flujo CONSORT obliga a hacer explícito cuántos participantes quedaron en cada análisis, y por eso detecta estos problemas.' },

  { t: 'sep' },
  { t: 'h2', x: 'Diez cosas que un revisor busca en la sección de análisis' },
  { t: 'read', x: [
    'La lista que sigue no es teórica: son los motivos concretos por los que los manuscritos vuelven con comentarios ' +
    'en la sección estadística. Revisar el propio trabajo contra ella antes de enviarlo ahorra una ronda completa ' +
    'de revisión.'
  ]},
  { t: 'ol', x: [
    '<b>Resultados sin medida de efecto.</b> Una frase que solo dice «fue estadísticamente significativo (p = 0,02)» ' +
    'no informa cuánto. Toda afirmación cuantitativa necesita su estimación con intervalo de confianza.',
    '<b>Valores p en la Tabla 1 de un ensayo aleatorizado.</b> Contrastan una hipótesis nula verdadera por diseño.',
    '<b>Desviación estándar y error estándar intercambiados.</b> Cambia por completo la dispersión aparente.',
    '<b>Razón de momios interpretada como riesgo relativo.</b> «2,5 veces más riesgo» cuando lo estimado fue un OR ' +
    'con desenlace frecuente es un error de magnitud, no de redacción.',
    '<b>Covariables elegidas por su valor p o por stepwise.</b> Un confusor es una posición causal, no un resultado.',
    '<b>Ajuste por un mediador.</b> Elimina el efecto que se quería estimar y suele producir el hallazgo nulo ' +
    'inexplicable que la discusión intenta justificar.',
    '<b>Supuestos no verificados ni declarados.</b> Riesgos proporcionales en Cox, linealidad en el logit, ' +
    'sobredispersión en Poisson, esfericidad en medidas repetidas.',
    '<b>Comparaciones múltiples sin corrección ni declaración.</b> Veinte desenlaces secundarios, uno significativo, ' +
    'y ese es el que titula el trabajo.',
    '<b>Datos faltantes no mencionados.</b> El n del modelo no coincide con el n de la tabla y nadie explica la ' +
    'diferencia.',
    '<b>Conclusión causal con diseño observacional.</b> El verbo del título y de la conclusión debe corresponder a ' +
    'lo que el diseño permite afirmar: asociación no es efecto.'
  ]},
  { t: 'box', k: 'case', h: 'La prueba final antes de enviar', x:
    'Lea su sección de análisis estadístico e intente responder, solo con lo que está escrito: ¿qué variable fue el ' +
    'desenlace y en qué escala se midió? ¿Qué prueba o modelo se usó para cada objetivo? ¿Qué supuestos se ' +
    'verificaron y cómo? ¿Qué covariables entraron al modelo y por qué esas? ¿Qué se hizo con los datos faltantes? ' +
    '¿Qué software y qué versión? Si alguna pregunta no tiene respuesta en el texto, el lector no puede reproducir ' +
    'su análisis, y eso es exactamente lo que el revisor va a señalar.' },
  { t: 'ref', ids: ['strobe', 'indrayan', 'rothwellSub'],
    nota: 'Indrayan, capítulo 18, recoge los errores estadísticos más frecuentes en la literatura médica con ejemplos publicados.' }

]);
