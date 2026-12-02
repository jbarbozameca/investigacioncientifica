/* ============================================================
   RESPUESTAS DE PIZARRA · 3
   Ética, título, introducción, resultados, discusión, autoría y guías
   ============================================================ */

window.RESP.etica = [
  'Si no lo tiene a mano, es el primer problema que hay que resolver. El manuscrito debe nombrar el comité que ' +
  'aprobó el estudio y el número o código del dictamen, en la sección de ética y no solo en un anexo. Una ' +
  'aprobación posterior al inicio de la recolección es un hallazgo serio: la revisión ética es previa por ' +
  'definición, y varias revistas rechazan directamente cuando las fechas no cuadran.',

  'Con 4 000 historias clínicas lo habitual no es obtener consentimiento individual sino solicitar al comité ' +
  'su dispensa, que es una figura prevista cuando el estudio es retrospectivo, no interviene sobre el ' +
  'paciente, usa datos ya registrados y resultaría impracticable de otro modo. Lo que hay que escribir en ' +
  'Métodos es que el comité otorgó la dispensa, con qué número, y qué medidas de anonimización se aplicaron.',

  'Debe estar registrado antes de incluir al primer participante, no antes de enviar el manuscrito. El ICMJE ' +
  'lo exige como condición de publicación, y los registros aceptables incluyen ClinicalTrials.gov y el ' +
  'registro peruano REPEC. Un registro posterior al reclutamiento se declara como retrospectivo y muchas ' +
  'revistas lo rechazan, porque el sentido del registro es impedir que el desenlace primario cambie después ' +
  'de ver los resultados.',

  'La respuesta esperable es un repositorio citable, no «en mi computadora». Depositar el código y, cuando es ' +
  'posible, los datos desidentificados en un repositorio con DOI (OSF, Zenodo, GitHub con versión archivada) ' +
  'permite que el análisis sea reproducible y es ya un criterio de calidad en muchas revistas. Si los datos no ' +
  'pueden compartirse por confidencialidad, el código sí puede, y debe declararse dónde está.'
];

window.RESP.titulo = [
  'Las cuatro no siempre caben, y la respuesta correcta es jerarquizar. Lo imprescindible es la población y ' +
  'las variables principales; el diseño se incluye cuando aporta (ensayo aleatorizado, revisión sistemática y ' +
  'metaanálisis, estudio de cohortes) y varias guías de reporte lo exigen. Lo que nunca debe faltar es que el ' +
  'verbo corresponda a lo que el diseño permite afirmar.',

  'El verbo es el compromiso del título. «Efecto», «impacto» e «influencia» afirman causalidad y solo caben si ' +
  'el investigador asignó la exposición. «Asociación», «relación» y «factores asociados» corresponden a ' +
  'estudios observacionales. «Prevalencia» y «características» corresponden a descriptivos. Un verbo causal ' +
  'sobre un diseño observacional es el error que más rápido detecta un revisor metodológico.',

  'Queda fuera de la síntesis o, peor, entra con datos incompletos. Quien hace una revisión sistemática ' +
  'criba por título y resumen: si el resumen no trae la medida de efecto con su intervalo de confianza y el ' +
  'tamaño de muestra, el estudio puede descartarse en el cribado o exigir contactar al autor, que es un paso ' +
  'que muchas veces no ocurre. Un resumen bien redactado es lo que hace que un trabajo sea recuperable y citable.',

  'Deben estarlo, y en biomedicina el tesauro es MeSH; en educación, ERIC o el tesauro de la UNESCO. Las ' +
  'palabras clave no son etiquetas libres: son el mecanismo por el que otros investigadores encuentran el ' +
  'trabajo. Elegir términos que no existen en el tesauro equivale a publicar sin índice. Conviene además no ' +
  'repetir literalmente las palabras del título, para ampliar la superficie de recuperación.'
];

window.RESP.introduccion = [
  'Esa oración es el vacío de conocimiento, y es la bisagra de toda la introducción. Debe nombrar lo que no ' +
  'se sabe y lo que el estudio va a averiguar, en una sola frase que un lector ajeno al tema entienda. Si no ' +
  'puede escribirla, la introducción no tiene destino y se convierte en un resumen de la literatura: lo que ' +
  'los revisores describen como «falta de justificación del estudio».',

  'Los seis tipos de vacío llevan a introducciones distintas. Ausencia: nadie lo ha estudiado. ' +
  'Transferibilidad: se estudió en otro contexto y no se sabe si aplica aquí. Inconsistencia: los estudios se ' +
  'contradicen. Método: lo existente tiene fallas de diseño. Mecanismo: se sabe que ocurre pero no por qué. ' +
  'Medición: falta un instrumento válido. Nombrar cuál es el suyo obliga a argumentar en lugar de enumerar.',

  'Está enumerando. Una cita por oración suele indicar que se está recorriendo la bibliografía estudio por ' +
  'estudio en lugar de construir un argumento. Sintetizar significa agrupar: decir qué muestra el conjunto de ' +
  'la evidencia, dónde coincide y dónde discrepa, y citar varios trabajos juntos en apoyo de una misma ' +
  'afirmación. El párrafo debe avanzar hacia el vacío, no inventariar lo que existe.',

  'Hay que verificarlas en la fuente, una por una, y esto ya no es una recomendación de estilo. Las citas ' +
  'inexistentes o mal atribuidas son uno de los motivos de retractación que más ha crecido, y los gestores ' +
  'bibliográficos arrastran errores de las bases de datos. La verificación mínima es abrir el registro, ' +
  'confirmar autores, año, revista y que el contenido respalda lo que se afirma.'
];

window.RESP.resultados = [
  'Debe tenerlo, y la correspondencia tiene que ser visible. Si hay cuatro objetivos específicos, el lector ' +
  'debe poder localizar cuatro resultados, idealmente en el mismo orden y con el mismo lenguaje. Un objetivo ' +
  'sin resultado es un objetivo que sobra o un análisis que falta; un resultado sin objetivo suele ser un ' +
  'análisis exploratorio que debe declararse como tal.',

  'Porque un valor p es una probabilidad y nunca es exactamente cero. El software redondea a tres decimales, ' +
  'de modo que lo correcto es escribir p &lt; 0,001. Es un detalle de notación, pero es de los que un revisor ' +
  'usa como indicador de cuidado general del manuscrito, igual que confundir DE con EE o escribir el valor p ' +
  'con coma y la medida de efecto con punto.',

  'Que había confusión importante, y que la asociación cruda estaba sobreestimada. Una caída de 2,8 a 1,1 ' +
  'después de ajustar significa que buena parte de la asociación observada se explicaba por las covariables ' +
  'incluidas. Eso es un hallazgo y debe discutirse: hay que decir qué variable produjo el cambio, lo que a ' +
  'veces se muestra con un modelo intermedio, y qué implica para la interpretación.',

  'Debe entenderse sola. Una Tabla 1 autónoma lleva título completo, el n de cada grupo en el encabezado, la ' +
  'unidad y el estadístico de cada fila, las abreviaturas explicadas al pie y el número de datos faltantes ' +
  'cuando los hay. La prueba práctica es imaginar la tabla circulando sin el artículo: si el lector no puede ' +
  'saber qué significa cada número, falta información.',

  'No debería haberla. La comparación con otros estudios es trabajo de la discusión; los resultados reportan ' +
  'lo que se observó en esta muestra. Mezclar los dos lugares produce discusiones que repiten resultados y ' +
  'resultados que anticipan interpretaciones, y hace imposible distinguir lo que el estudio halló de lo que ' +
  'el autor cree que significa.'
];

window.RESP.discusion = [
  'Si no puede nombrarlo, la búsqueda bibliográfica fue incompleta o selectiva. Una discusión sólida sitúa el ' +
  'hallazgo propio dentro del conjunto de la evidencia, incluidos los estudios que no coinciden, y explica ' +
  'por qué pueden diferir: población distinta, dosis distinta, definición distinta del desenlace, seguimiento ' +
  'más corto, riesgo de sesgo diferente. Omitir la discrepancia no la hace desaparecer; la deja para el revisor.',

  'El ejercicio es obligatorio antes de enviar. Toda asociación observada admite al menos cuatro explicaciones ' +
  'además de la que el autor prefiere: azar, sesgo de selección, sesgo de información y confusión. La ' +
  'discusión debe recorrerlas y argumentar por qué resultan menos plausibles en este caso, o reconocer que no ' +
  'puede descartarlas. Una discusión que no considera explicaciones alternativas es una defensa, no una discusión.',

  'Hay que nombrar la variable y la dirección. «Puede existir confusión residual» no informa; «no se dispuso ' +
  'de datos sobre tabaquismo, que se asocia tanto con la exposición como con el desenlace y por tanto ' +
  'probablemente exagera la asociación observada» sí informa. Cuando es posible, conviene cuantificarlo con ' +
  'un análisis de sensibilidad del tipo valor E.',

  'El verbo de la conclusión tiene que corresponder al diseño, igual que el del título. Un estudio ' +
  'observacional concluye que existe asociación; un ensayo concluye sobre efecto. La conclusión tampoco debe ' +
  'introducir nada que no esté en los resultados, ni extender el hallazgo a poblaciones que no se estudiaron. ' +
  'Es el lugar donde más se castiga la sobreinterpretación.',

  'Es el error de cierre más común: recomendar una intervención que el estudio no evaluó. Un estudio de ' +
  'prevalencia que encuentra alta frecuencia de un problema no habilita a recomendar un programa de ' +
  'capacitación, porque no evaluó ningún programa. Las recomendaciones deben derivarse de lo que se midió; ' +
  'lo demás pertenece a «futuras líneas de investigación».'
];

window.RESP.autoria = [
  'No por eso. Facilitar el acceso a los pacientes, aportar financiamiento o dirigir el servicio no constituyen ' +
  'autoría por sí solos. Los cuatro criterios del ICMJE deben cumplirse todos: contribución sustancial al ' +
  'diseño o a la obtención e interpretación de los datos; redacción o revisión crítica; aprobación de la ' +
  'versión final; y acuerdo de responsabilidad por el trabajo. Quien solo facilitó recursos va en ' +
  'agradecimientos, y eso no es un desaire: es la regla.',

  'Al inicio, por escrito, y revisándolo si el aporte cambia. Discutir el orden de firma al final, cuando el ' +
  'manuscrito ya está listo, es la causa más frecuente de conflictos entre coautores y de demoras en el envío. ' +
  'La taxonomía CRediT ayuda porque obliga a declarar qué hizo cada uno, y convierte una negociación de ' +
  'prestigio en un registro de contribuciones.',

  'Misma regla que en la introducción, aplicada al manuscrito completo: cada referencia debe abrirse y ' +
  'comprobarse en su fuente. Conviene hacerlo como paso final antes del envío, porque los gestores ' +
  'bibliográficos introducen errores al convertir formatos y las referencias arrastradas de borradores previos ' +
  'suelen quedar desactualizadas.',

  'La respuesta señala el método para elegir revista: buscar en PubMed o Scopus trabajos del mismo diseño y ' +
  'tema publicados en los últimos tres años y ver dónde salieron. Eso indica qué revistas tienen apetito ' +
  'editorial por ese tipo de estudio, mucho mejor que el factor de impacto aislado. Conviene además revisar ' +
  'el alcance declarado de la revista y si publica el tipo de artículo que usted tiene.'
];

window.RESP.guias = [
  'Cada diseño tiene la suya y hay que leerla completa antes de escribir, no al final como lista de ' +
  'verificación. Observacionales: STROBE. Ensayos: CONSORT 2025, y SPIRIT 2025 para el protocolo. Revisiones ' +
  'sistemáticas: PRISMA 2020. Exactitud diagnóstica: STARD. Modelos de predicción: TRIPOD+AI. Mejora de la ' +
  'calidad: SQUIRE 2.0. Cualitativos: COREQ o SRQR. Casos clínicos: CARE. Datos de registros: RECORD.',

  'Son dos cosas distintas y conviene separarlas con honestidad. Si el ítem falta en el texto, se arregla ' +
  'escribiendo: es un problema de reporte. Si falta porque el estudio no lo hizo —no se registró el protocolo, ' +
  'no se calculó el tamaño de muestra, no hubo enmascaramiento—, es un problema de conducción y lo que ' +
  'corresponde es declararlo en las limitaciones, no disimularlo con una redacción ambigua.',

  'Revisarlo es el último paso antes de enviar, y se olvida con frecuencia. Un manuscrito con control de ' +
  'cambios activo, comentarios sin resolver, metadatos del documento o nombres de archivo del tipo ' +
  '«version_final_3_corregida» delata descuido, y en revistas con revisión ciega puede además revelar la ' +
  'identidad de los autores y motivar el rechazo administrativo del envío.'
];
