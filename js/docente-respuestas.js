/* ============================================================
   RESPUESTAS DE LAS PREGUNTAS DE PIZARRA
   Para el docente. Se revelan con un clic, nunca se proyectan solas.
   El índice corresponde al orden de docente.pizarra de cada módulo.
   ============================================================ */
window.RESP = window.RESP || {};

window.RESP.inicio = [
  'Porque el lector necesita el contexto antes del método, y el investigador necesita el método antes del ' +
  'contexto. El artículo se lee introducción, métodos, resultados, discusión; el estudio se construye ' +
  'pregunta, diseño, medición, análisis y recién entonces escritura. Escribir en el orden de lectura es lo ' +
  'que lleva a enamorarse de una introducción y después forzar un diseño que no responde la pregunta que se planteó.',

  'El protocolo es la sección de Métodos escrita antes de tener datos y fechada. Esa anterioridad es lo que ' +
  'da valor a todo lo demás: si el desenlace primario, el tamaño de muestra y el plan de análisis están ' +
  'fijados antes de ver los resultados, el lector sabe que no se eligieron después de mirar cuál salía ' +
  'significativo. Sin protocolo previo, toda la sección de Métodos es una reconstrucción y hay que creerle al autor.',

  'Si lo asignó el investigador, el estudio es de intervención y puede hablar de efecto. Si la exposición ya ' +
  'estaba ahí por la historia del participante —fumaba, trabajaba en turno noche, tenía la enfermedad—, el ' +
  'estudio es observacional y solo puede hablar de asociación. Esta única pregunta separa el 90 % de los ' +
  'diseños y decide el verbo que puede usar el título.',

  'Debe caber, y si no cabe es señal de que todavía es un tema y no una pregunta. Una pregunta contestable ' +
  'nombra la población, lo que se compara y el desenlace, y admite una sola respuesta empírica. «Factores ' +
  'asociados a X» no cabe porque no dice qué factores ni contra qué se comparan: es un territorio, no una pregunta.'
];

window.RESP.pregunta = [
  'No. Es un tema. No dice qué factores, no define la población con precisión, no dice contra qué se comparan ' +
  'ni en qué ventana de tiempo. Convertirlo en pregunta obliga a decidir: ¿la asociación entre APACHE II al ' +
  'ingreso y mortalidad a 28 días en adultos admitidos a UCI médica? Eso ya tiene población, exposición, ' +
  'desenlace y horizonte, y admite una sola respuesta.',

  'Ninguno, y por eso su marco no es PICO sino CoCoPop: condición, contexto y población. Un estudio de ' +
  'prevalencia no compara dos grupos, estima una proporción en una población definida en un momento definido. ' +
  'Forzar un comparador donde no lo hay es lo que produce objetivos específicos artificiales del tipo ' +
  '«comparar la prevalencia entre hombres y mujeres» cuando el estudio no fue diseñado ni dimensionado para eso.',

  'Si no la asigna, el objetivo debe decir «determinar la asociación» o «estimar la asociación», no «el ' +
  'efecto». El verbo del objetivo es un compromiso: promete lo que el diseño puede entregar. Un revisor que ' +
  've «efecto» en un estudio transversal sabe de inmediato que el autor no distingue asociación de causalidad, ' +
  'y eso contamina la lectura de todo lo demás.',

  'Esa cifra es la diferencia mínima clínicamente importante, y es un juicio clínico, no estadístico. Sale de ' +
  'la literatura, de guías, de consenso de expertos o de la mínima diferencia que los pacientes perciben. Hay ' +
  'que fijarla antes del estudio porque es el insumo del cálculo de tamaño de muestra y el criterio con el que ' +
  'después se juzga si un resultado significativo importa.',

  'El ejercicio obliga a comprobar que la pregunta es contestable. Si no puede redactar las dos conclusiones ' +
  'posibles, una con resultado positivo y otra con resultado nulo, y las dos resultan informativas y ' +
  'publicables, la pregunta está mal planteada. Si solo la conclusión positiva le parece interesante, lo que ' +
  'tiene no es una pregunta sino una expectativa, y eso es el terreno donde nacen los análisis forzados.'
];

window.RESP.enfermeria = [
  'Si no cambia nada más, la teoría era decorativa. Un marco teórico que funciona deja huella en al menos tres ' +
  'lugares: define los conceptos que se van a medir, justifica qué instrumento se elige para medirlos, y da el ' +
  'lenguaje con el que se interpretan los resultados en la discusión. Si borrando el nombre de Orem, Watson o ' +
  'Mishel el documento queda idéntico, el marco era una cita de cortesía en la introducción.',

  'Cada dimensión del instrumento debería poder rastrearse hasta un concepto de la teoría. Esa cadena es la ' +
  'estructura conceptual-teórica-empírica de Fawcett: el concepto abstracto baja a una definición operacional ' +
  'y de ahí a ítems concretos. Si las dimensiones del instrumento no corresponden a ningún concepto de la ' +
  'teoría declarada, lo que hay son dos marcos distintos conviviendo sin hablarse.',

  'Un modelo conceptual (Orem, Roy, Neuman, Watson) es demasiado abstracto para contrastar hipótesis: ' +
  'orienta la mirada y organiza la práctica, pero no genera predicciones falsables. Una teoría de rango ' +
  'medio (Mishel sobre la incertidumbre, Lenz sobre síntomas desagradables, Kolcaba sobre el confort) sí ' +
  'tiene conceptos medibles y relaciones proponibles, y es la que permite un estudio contrastable. Con un ' +
  'modelo conceptual se puede enmarcar; con uno de rango medio se puede probar.',

  'Debería poder nombrar al menos una frase de la discusión que solo tenga sentido desde esa teoría: una ' +
  'interpretación del resultado en los términos del marco, una explicación de por qué el hallazgo encaja o ' +
  'no con lo que la teoría predecía, o una implicación para la práctica que se derive del modelo. Si la ' +
  'discusión podría escribirse igual sin la teoría, la teoría no hizo trabajo.'
];

window.RESP.educacion = [
  'Asume una postura sobre qué es la realidad y cómo se la conoce, aunque no la haya escrito. El positivismo ' +
  'y el pospositivismo asumen una realidad única, medible, aproximable; el constructivismo asume realidades ' +
  'múltiples construidas por los participantes; el crítico añade que esas construcciones están atravesadas ' +
  'por el poder; el pragmatismo subordina la cuestión a la utilidad para responder la pregunta. El paradigma ' +
  'decide qué cuenta como dato válido y qué criterio de rigor se aplicará.',

  'No corresponde. La fórmula de tamaño de muestra responde a una lógica de representatividad estadística e ' +
  'inferencia a una población, que es una preocupación del paradigma positivista. En un estudio interpretativo ' +
  'el criterio es la suficiencia de la información: saturación temática, o el concepto de poder de información ' +
  'de Malterud, que depende de la especificidad de la muestra, la calidad del diálogo y la solidez de la ' +
  'teoría, no de un número calculado de antemano.',

  'Corrige el verbo del título, no el diseño. Un diseño correlacional estima asociación entre variables ' +
  'medidas simultáneamente; «influencia» afirma dirección causal. El título debe decir «relación entre X e Y» ' +
  'o «asociación entre X e Y». El error es tan frecuente que muchos jurados ya lo buscan primero.',

  'Triangular no es una palabra que se pone: es un procedimiento que se describe. Hay que decir qué se ' +
  'trianguló (fuentes, métodos, investigadores o teorías), con qué se contrastó cada hallazgo, y qué pasó ' +
  'cuando no coincidieron, porque ahí está el valor. Una frase genérica de credibilidad sin el procedimiento ' +
  'detrás es exactamente lo que COREQ y SRQR fueron creadas para evitar.',

  'Mismo criterio que en enfermería: si el documento no cambia, la teoría era ornamental. En educación esto ' +
  'se ve cuando se declara constructivismo en el marco y después el instrumento es un cuestionario de opción ' +
  'múltiple sobre contenidos, analizado con medias. El marco debe decidir qué se considera aprendizaje y, ' +
  'por tanto, qué se mide y cómo.',

  'Si no lo reconoce, el análisis está mal. Los estudiantes de un aula comparten docente, horario, clima y ' +
  'compañeros, de modo que sus resultados no son independientes. Tratarlos como independientes subestima el ' +
  'error estándar y produce valores p falsamente pequeños. La solución es un modelo multinivel o la ' +
  'corrección por efecto de diseño, y el aula —no el estudiante— es la unidad de aleatorización.'
];

window.RESP.disenos = [
  'No necesariamente: lo más probable es que sea una cohorte retrospectiva. «Retrospectivo» describe cuándo ' +
  'recogió los datos el investigador respecto de cuándo ocurrieron los hechos. «Casos y controles» describe ' +
  'la dirección lógica: partir del desenlace y mirar hacia atrás la exposición. Si usted identificó a los ' +
  'pacientes por su exposición en 2020 y siguió sus desenlaces hasta 2026 en los registros, eso es una cohorte, ' +
  'aunque todo haya ocurrido antes de que usted llegara.',

  'Porque el investigador fija cuántos casos y cuántos controles incluye. Si decide un control por caso o ' +
  'cuatro por caso, la proporción de enfermos en su muestra es una decisión suya, no un reflejo de la ' +
  'población. Por eso no se puede estimar prevalencia ni riesgo absoluto, y la medida de efecto estimable es ' +
  'la razón de momios.',

  'Casos y controles. Con un desenlace de 3 por 1000 al año, una cohorte necesitaría decenas de miles de ' +
  'personas seguidas durante años para acumular unos pocos eventos. El diseño de casos y controles arranca ' +
  'justamente de los casos, que es el recurso escaso, y los compara con controles de la misma base poblacional. ' +
  'Es el diseño eficiente para desenlaces raros, y por eso domina en enfermedades poco frecuentes.',

  'Su n de aleatorización es 8; su n de observación es 240. Y las dos cifras importan. El análisis debe ' +
  'reconocer que los pacientes de una misma aula se parecen entre sí, porque si no, el error estándar queda ' +
  'subestimado. El tamaño de muestra se multiplica por el efecto de diseño, 1 + (m − 1) × CCI, y con 8 ' +
  'conglomerados la estimación del propio CCI es inestable: ese es el verdadero límite del estudio.',

  'La respuesta importa menos que el hecho de tenerla. Un buen apartado de diseño no solo dice qué se eligió, ' +
  'dice qué se descartó y por qué: la cohorte prospectiva por el tiempo de seguimiento necesario, el ensayo ' +
  'por imposibilidad ética de asignar la exposición, el caso-control por falta de una base poblacional ' +
  'definida. Esa frase convierte una elección en una justificación.',

  'En un transversal no se sabe, y ese es su límite estructural. La exposición y el desenlace se miden en el ' +
  'mismo momento, de modo que la temporalidad —el requisito mínimo de cualquier afirmación causal— no queda ' +
  'establecida. Por eso un transversal estima prevalencia y asociación, nunca incidencia ni efecto, y por eso ' +
  'su conclusión no puede llevar verbos como «produce», «genera» o «influye».'
];

window.RESP.variables = [
  'La respuesta correcta nombra una estructura causal, no un criterio estadístico. Se ajusta por las variables ' +
  'que el conocimiento previo identifica como causas comunes de la exposición y del desenlace, porque son las ' +
  'que abren caminos de puerta trasera. Ese conjunto se decide antes de ver los datos, con el grafo causal, y ' +
  'se declara en el protocolo. «Porque salieron significativas en el bivariado» no es una respuesta aceptable.',

  'Puede ser un mediador o una consecuencia del desenlace, y en ninguno de los dos casos debe ajustarse. Un ' +
  'confusor tiene que ser anterior a la exposición: si es posterior, lo más probable es que esté en el camino ' +
  'causal que se quiere estimar. Ajustar por un mediador elimina parte o todo el efecto que se buscaba, y es ' +
  'la causa de muchos resultados nulos inexplicables.',

  'Porque ajustar por un colisionador crea asociación donde no la había. Un colisionador es una variable ' +
  'causada tanto por la exposición como por el desenlace; condicionar sobre él abre un camino que estaba ' +
  'cerrado. Añadir variables «por si acaso» no es neutral: puede empeorar activamente la estimación. Además ' +
  'cada variable extra consume grados de libertad y, en logística o Cox, eventos que no sobran.',

  'En general deja de serlo, y esa es la lección del ejercicio. Si una variable no medida es causa común de ' +
  'la exposición y del desenlace, el conjunto de ajuste disponible ya no cierra todos los caminos de puerta ' +
  'trasera, y el efecto no es identificable con esos datos. Eso no invalida el estudio: obliga a declararlo ' +
  'como confusión residual en las limitaciones, nombrando la variable y la dirección en que empujaría.',

  'Puede ser las dos, y conviene separarlas porque se tratan distinto. Es confusor si causa la exposición y el ' +
  'desenlace, y entonces se ajusta. Es modificador de efecto si la magnitud de la asociación difiere entre ' +
  'grupos de edad, y entonces no se ajusta y se desaparece: se reporta estratificado o con un término de ' +
  'interacción, porque el hallazgo es precisamente que el efecto no es el mismo en todos.'
];
