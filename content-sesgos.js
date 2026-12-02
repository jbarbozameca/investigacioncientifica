/* ============================================================
   M09 · SESGOS Y VALIDEZ
   ============================================================ */

M({
  id: 'sesgos', k: 'M09', grupo: 'Métodos',
  navTitulo: 'Sesgos, confusión y validez',
  titulo: 'Control de sesgos: qué puede hacer que su resultado sea falso',
  lede: 'Un resultado puede estar equivocado por tres razones estructurales: por quién entró al estudio, por ' +
        'cómo se midió, y por lo que no se tuvo en cuenta. Cada una se previene en el diseño, se controla en el ' +
        'análisis o se declara en las limitaciones, en ese orden de preferencia.',
  pills: [['Tres familias de error sistemático', 'g'], ['24 sesgos con su control', 't'],
          ['Herramientas de riesgo de sesgo', 't'], ['Generador de limitaciones', 'v']],
  bloques: [

    { t: 'h2', x: 'Error aleatorio y error sistemático: dos problemas con soluciones distintas' },
    { t: 'read', x: [
      'El error aleatorio es la imprecisión: el estimado se mueve alrededor del valor verdadero por efecto del ' +
      'azar del muestreo. Se mide con el intervalo de confianza y se reduce aumentando el tamaño de muestra.',
      'El error sistemático es el sesgo: el estimado se desvía del valor verdadero en una dirección determinada. ' +
      'No se reduce aumentando el tamaño de muestra. Un estudio con sesgo y con muestra grande produce un ' +
      'estimado equivocado con un intervalo de confianza estrecho, que es la situación más peligrosa porque ' +
      'transmite seguridad.',
      'Esa es la razón por la cual el control de sesgos es una decisión de diseño y no de análisis. Lo que se ' +
      'previno en el diseño no hay que corregirlo después, y lo que no se previno a menudo no tiene corrección.'
    ]},
    { t: 'tabla', head: ['Familia', 'Pregunta que lo detecta', 'Momento en que entra', 'Cómo se previene', 'Cómo se controla después'], rows: [
      ['<b>Sesgo de selección</b>',
       '¿Quiénes entraron y quiénes quedaron fuera, y en qué se diferencian respecto de la exposición y del desenlace a la vez?',
       'Al definir la población elegible, al reclutar y al perder participantes durante el seguimiento',
       'Muestreo probabilístico; criterios de elegibilidad que no dependan del desenlace; controles de la misma población base; retención activa',
       'Ponderación por probabilidad inversa de selección; comparación de participantes y no participantes; análisis de sensibilidad con escenarios extremos para las pérdidas'],
      ['<b>Sesgo de información</b>',
       '¿La exposición o el desenlace se midieron de forma distinta entre los grupos que se comparan?',
       'Al medir la exposición, el desenlace o las covariables',
       'Instrumentos validados y procedimientos idénticos en todos los grupos; enmascaramiento de evaluadores; fuentes anteriores al desenlace; definiciones operacionales explícitas',
       'Análisis de validación en una submuestra; modelos de corrección por error de medición; análisis de sensibilidad bajo escenarios de clasificación errónea'],
      ['<b>Confusión</b>',
       '¿Existe una tercera variable que causa la exposición y el desenlace por una vía que no pasa por la exposición?',
       'Está presente desde el inicio en todo estudio observacional',
       'Aleatorización, que es la única que controla también los confusores no medidos; restricción; emparejamiento',
       'Estratificación; ajuste multivariado por el conjunto mínimo suficiente del grafo; puntaje de propensión; análisis de sensibilidad al confusor no medido con el valor E']
    ]},
    { t: 'box', k: 'mean', h: 'Por qué la confusión es distinta de los otros dos', x:
      'El sesgo de selección y el de información son errores del investigador: algo se hizo de un modo que ' +
      'introdujo la distorsión. La confusión no es un error: es una propiedad del mundo. Las exposiciones no se ' +
      'distribuyen al azar entre las personas, y por eso quienes están expuestos difieren de quienes no lo están ' +
      'en muchas otras cosas. La aleatorización es el único procedimiento conocido que rompe esa dependencia, y ' +
      'esa es toda la razón de su valor.' },
    { t: 'ref', ids: ['rothman', 'szklo', 'hernan', 'hernanSelection'] },

    { t: 'h2', x: 'Catálogo de sesgos específicos' },
    { t: 'read', x: [
      'Cada ficha indica en qué consiste el sesgo, en qué diseños aparece, un ejemplo reconocible, la dirección ' +
      'esperada de la distorsión y lo que se puede hacer en el diseño y en el análisis. La dirección esperada es ' +
      'el dato que convierte una limitación genérica en una limitación informativa.'
    ]},
    { t: 'fichas', id: 'sesg', x: [

      { titulo: 'Sesgo de no respuesta', cat: 'Selección', alias: 'no respuesta participacion voluntarios',
        campos: [
          ['En qué consiste', 'Quienes aceptan participar difieren de quienes no aceptan en características relacionadas con la exposición o con el desenlace.'],
          ['Dónde aparece', 'Encuestas, estudios transversales, estudios con consentimiento individual.'],
          ['Ejemplo', 'En una encuesta sobre consumo de alcohol en trabajadores, quienes tienen consumo problemático son más propensos a no responder, de modo que la prevalencia estimada queda por debajo de la real.'],
          ['Dirección esperada', 'Habitualmente subestima la prevalencia de conductas estigmatizadas y sobreestima la de conductas valoradas socialmente.'],
          ['Prevención', 'Maximizar la tasa de respuesta con recordatorios, varias modalidades de aplicación y garantía creíble de confidencialidad.'],
          ['Control posterior', 'Comparar las características de respondedores y no respondedores con datos agregados disponibles; ponderación por probabilidad inversa de respuesta; análisis de sensibilidad asumiendo escenarios distintos para los no respondedores.']
        ] },

      { titulo: 'Sesgo del voluntario', cat: 'Selección', alias: 'voluntario autoseleccion sano',
        campos: [
          ['En qué consiste', 'Quienes se ofrecen a participar difieren sistemáticamente de la población: suelen estar más interesados en su salud, tener mayor nivel educativo y menos comorbilidad.'],
          ['Dónde aparece', 'Estudios con reclutamiento por convocatoria abierta, tamizajes voluntarios, estudios en línea.'],
          ['Dirección esperada', 'Afecta sobre todo la validez externa: el estudio describe una población más saludable que la real. Puede también atenuar asociaciones si los voluntarios son homogéneos en la exposición.'],
          ['Prevención', 'Reclutamiento sistemático de todos los elegibles del periodo en lugar de convocatoria; muestreo probabilístico cuando sea posible.'],
          ['Control posterior', 'Describir la población de la que proviene la muestra y las diferencias conocidas; limitar explícitamente el alcance de la generalización.']
        ] },

      { titulo: 'Pérdidas de seguimiento diferenciales', cat: 'Selección', alias: 'perdidas seguimiento atricion abandono',
        campos: [
          ['En qué consiste', 'Los participantes que abandonan el estudio difieren de quienes permanecen, y además esa diferencia no es igual en los grupos de exposición.'],
          ['Dónde aparece', 'Toda cohorte y todo ensayo con seguimiento. Es la amenaza principal de los diseños longitudinales.'],
          ['Ejemplo', 'En un ensayo de una intervención exigente, los participantes del grupo intervenido que no logran adherirse abandonan; los que quedan son los más disciplinados, y el efecto aparente del programa queda inflado.'],
          ['Dirección esperada', 'Depende de quién se pierde. Si abandonan los peores del grupo intervenido, el efecto se sobreestima; si abandonan los peores de ambos grupos por igual, afecta la precisión más que la validez.'],
          ['Umbral práctico', 'Pérdidas por encima del 20 % comprometen seriamente la validez. La regla del 5 y el 20 es orientativa: por debajo del 5 % el sesgo probable es menor, por encima del 20 % es preocupante.'],
          ['Prevención', 'Previsión en el tamaño de muestra; procedimientos activos de retención; recolección de varias vías de contacto desde el inicio; seguimiento mediante registros cuando el participante no responde.'],
          ['Control posterior', 'Comparar características basales de perdidos y seguidos, por grupo; análisis por intención de tratar; imputación múltiple; análisis de sensibilidad con escenarios extremos, asumiendo por ejemplo que todos los perdidos tuvieron el desenlace.']
        ],
        refs: ['sterneMissing', 'rubin'] },

      { titulo: 'Sesgo de Berkson', cat: 'Selección', alias: 'Berkson hospitalario controles',
        campos: [
          ['En qué consiste', 'En estudios hospitalarios, la probabilidad de estar hospitalizado depende de tener alguna enfermedad, de modo que entre los hospitalizados las enfermedades aparecen asociadas aunque sean independientes en la población.'],
          ['Dónde aparece', 'Estudios de casos y controles con controles hospitalarios.'],
          ['Ejemplo', 'Si se eligen controles del servicio de neumología para estudiar tabaquismo y cáncer de vejiga, la prevalencia de tabaquismo entre los controles será anormalmente alta y la asociación se subestimará.'],
          ['Mecanismo estructural', 'Es un caso de condicionamiento en un colisionador: la hospitalización es efecto común de ambas condiciones.'],
          ['Prevención', 'Controles poblacionales; si los controles son hospitalarios, seleccionar varios diagnósticos distintos y ninguno relacionado con la exposición en estudio.'],
          ['Control posterior', 'Análisis de sensibilidad por grupo diagnóstico de los controles, para verificar si el estimado cambia según el origen.']
        ],
        refs: ['hernanSelection', 'koepsell'] },

      { titulo: 'Sesgo de inmortalidad temporal', cat: 'Selección', alias: 'immortal time bias fecha indice farmacoepidemiologia',
        campos: [
          ['En qué consiste', 'La exposición se define usando información posterior al inicio del seguimiento, de modo que para ser clasificado como expuesto el participante tuvo que sobrevivir hasta ese momento.'],
          ['Dónde aparece', 'Estudios de cohorte retrospectiva con bases administrativas y registros clínicos. Es extraordinariamente frecuente en farmacoepidemiología.'],
          ['Ejemplo', 'Definir como expuestos a quienes recibieron el fármaco «en algún momento durante la hospitalización». Quien murió el primer día no pudo recibirlo y queda como no expuesto, lo que hace aparecer al fármaco como protector.'],
          ['Dirección esperada', 'Favorece sistemáticamente a la exposición: la hace parecer protectora.'],
          ['Prevención', 'Definir una fecha índice y clasificar la exposición únicamente con información disponible en ese momento; o usar diseños de nuevo usuario con ventana de exposición fija.'],
          ['Control posterior', 'Prácticamente ninguno. Es un sesgo de construcción y hay que rehacer la definición de exposición.']
        ],
        refs: ['hernan', 'record'] },

      { titulo: 'Sesgo del sobreviviente y del trabajador sano', cat: 'Selección', alias: 'sobreviviente trabajador sano prevalente',
        campos: [
          ['Sesgo del sobreviviente', 'Se estudian solo los casos que llegaron vivos o que persistieron hasta el momento de la observación, lo que excluye a los de peor evolución. Aparece cuando se reclutan casos prevalentes en lugar de incidentes.'],
          ['Sesgo del trabajador sano', 'Los trabajadores en actividad son más saludables que la población general, porque la enfermedad lleva a dejar el trabajo. En estudios ocupacionales atenúa o invierte las asociaciones esperadas.'],
          ['Dirección esperada', 'Ambos atenúan las asociaciones con desenlaces graves.'],
          ['Prevención', 'Reclutar casos incidentes y no prevalentes; en estudios ocupacionales, incluir a los trabajadores que salieron de la actividad y usar comparaciones internas entre niveles de exposición en lugar de comparar con la población general.'],
          ['Control posterior', 'Análisis restringido a casos incidentes; comparaciones internas; declarar la dirección esperada de la atenuación.']
        ],
        refs: ['rothman', 'szklo'] },

      { titulo: 'Sesgo de prevalencia-incidencia o de Neyman', cat: 'Selección', alias: 'Neyman prevalencia incidencia casos prevalentes',
        campos: [
          ['En qué consiste', 'En un estudio transversal, los casos de corta duración (los que se curan rápido o los que fallecen pronto) están subrepresentados, porque solo se captan los que están enfermos en el momento del corte.'],
          ['Consecuencia', 'Los factores asociados a la supervivencia con la enfermedad se confunden con factores asociados a desarrollarla.'],
          ['Ejemplo', 'Un estudio transversal de factores asociados a infarto encuentra una asociación con un factor que en realidad mejora la supervivencia tras el infarto, no la probabilidad de tenerlo.'],
          ['Prevención', 'Usar casos incidentes; diseño de cohorte o de casos y controles con casos nuevos.'],
          ['Control posterior', 'Ninguno satisfactorio en un transversal. Declarar la limitación con esta formulación precisa.']
        ],
        refs: ['szklo', 'rothman'] },

      { titulo: 'Sesgo de colisionador', cat: 'Selección', alias: 'colisionador collider ajuste restriccion',
        campos: [
          ['En qué consiste', 'Condicionar (por restricción de la muestra, por estratificación o por ajuste en el modelo) en una variable que es efecto común de la exposición y del desenlace induce una asociación que no existe.'],
          ['Por qué importa', 'Es contraintuitivo: el ajuste, que normalmente corrige, aquí introduce el sesgo. Es la razón de que ajustar por todo lo disponible sea una mala estrategia.'],
          ['Ejemplo', 'Al estudiar el efecto del tabaquismo materno sobre la mortalidad neonatal restringiendo el análisis a recién nacidos de bajo peso, aparece una asociación protectora aparente del tabaquismo, porque el bajo peso es efecto común del tabaquismo y de otras causas de mortalidad.'],
          ['Prevención', 'Construir el grafo causal y derivar el conjunto de ajuste del criterio de puerta trasera; no restringir la muestra por variables posteriores a la exposición.'],
          ['Control posterior', 'Si la restricción ya ocurrió, ponderación por probabilidad inversa de selección; en general, rehacer el análisis sin condicionar en el colisionador.']
        ],
        refs: ['hernanSelection', 'greenlandDag', 'hernan'] },

      { titulo: 'Sesgo de recuerdo', cat: 'Información', alias: 'recuerdo recall memoria casos controles',
        campos: [
          ['En qué consiste', 'Quienes tienen el desenlace recuerdan y reportan la exposición de manera distinta a quienes no lo tienen, habitualmente con más detalle porque han buscado explicaciones.'],
          ['Dónde aparece', 'Estudios de casos y controles con exposición medida por entrevista o cuestionario retrospectivo.'],
          ['Ejemplo', 'Madres de niños con una malformación recuerdan con más precisión los fármacos tomados durante el embarazo que madres de niños sanos.'],
          ['Dirección esperada', 'Habitualmente exagera la asociación, porque los casos reportan más exposición.'],
          ['Prevención', 'Medir la exposición con fuentes anteriores al diagnóstico: registros clínicos, recetas dispensadas, biobancos. Usar cuestionarios estructurados idénticos, con el mismo nivel de detalle para todos. Entrevistadores ciegos a la condición de caso.'],
          ['Control posterior', 'Análisis de validación comparando el autorreporte con registros en una submuestra; análisis de sensibilidad bajo escenarios de clasificación errónea diferencial.']
        ],
        refs: ['schlesselman', 'rothman'] },

      { titulo: 'Clasificación errónea diferencial y no diferencial', cat: 'Información', alias: 'misclassification clasificacion erronea error de medicion',
        campos: [
          ['No diferencial', 'El error de clasificación de la exposición es igual en quienes tienen y no tienen el desenlace. En variables dicotómicas atenúa la asociación hacia el nulo, lo que significa que un estudio con medición imperfecta subestima el efecto verdadero.'],
          ['Diferencial', 'El error difiere entre grupos. Puede sesgar en cualquier dirección, y por eso es más peligroso: no se sabe hacia dónde.'],
          ['Matiz importante', 'La idea de que el error no diferencial «solo atenúa» es válida para variables dicotómicas. Con variables de tres o más categorías, el error no diferencial puede sesgar en cualquier dirección.'],
          ['Prevención', 'Definiciones operacionales explícitas; instrumentos validados; procedimientos idénticos y enmascarados; capacitación estandarizada; evaluación de la concordancia entre medidores.'],
          ['Control posterior', 'Submuestra de validación con una medición de referencia; métodos de corrección por error de medición; análisis de sensibilidad con valores plausibles de sensibilidad y especificidad de la clasificación.']
        ],
        refs: ['rothman', 'szklo', 'hernan'] },

      { titulo: 'Sesgo del entrevistador y de deseabilidad social', cat: 'Información', alias: 'entrevistador deseabilidad social autorreporte',
        campos: [
          ['Sesgo del entrevistador', 'Quien recoge la información conoce la hipótesis o la condición del participante y, sin intención, indaga con distinta profundidad en cada grupo.'],
          ['Deseabilidad social', 'El participante responde lo que considera socialmente aceptable, especialmente en consumo de sustancias, adherencia, conductas sexuales, violencia y prácticas profesionales.'],
          ['Dirección esperada', 'La deseabilidad subestima conductas estigmatizadas y sobreestima las valoradas, incluida la adherencia al tratamiento y el cumplimiento de protocolos.'],
          ['Prevención', 'Entrevistadores ciegos a la condición del participante y a la hipótesis; guion estructurado y literal; autoadministración para temas sensibles; anonimato real y verificable; evitar que el investigador que aplica sea también quien atiende al participante.'],
          ['Control posterior', 'Incluir una escala de deseabilidad social y controlarla; triangular el autorreporte con medidas objetivas en una submuestra.']
        ],
        refs: ['streiner', 'szklo'] },

      { titulo: 'Sesgo de verificación y de revisión en estudios diagnósticos', cat: 'Información', alias: 'verificacion parcial revision incorporacion diagnostico QUADAS',
        campos: [
          ['Verificación parcial', 'La prueba de referencia se aplica solo a algunos participantes, habitualmente a aquellos con resultado positivo en la prueba en estudio. Infla la sensibilidad y deprime la especificidad.'],
          ['Sesgo de revisión', 'Quien interpreta la prueba en estudio conoce el resultado de la referencia, o al contrario. Infla la concordancia aparente.'],
          ['Sesgo de incorporación', 'La prueba en estudio forma parte de los criterios con que se define la referencia. Garantiza una exactitud artificialmente alta.'],
          ['Sesgo de espectro', 'Se eligen enfermos avanzados y sanos sin sospecha, en lugar de la población real con sospecha clínica. Infla sensibilidad y especificidad.'],
          ['Prevención', 'Diseño de cohorte diagnóstica con aplicación de ambas pruebas a todos los participantes consecutivos con sospecha; interpretación ciega y mutua; referencia independiente de la prueba en estudio; no excluir resultados indeterminados.'],
          ['Control posterior', 'Métodos de corrección por verificación parcial; evaluación con QUADAS-2 y análisis de sensibilidad por dominio.']
        ],
        refs: ['quadas', 'stard', 'fletcher'] },

      { titulo: 'Confusión por indicación', cat: 'Confusión', alias: 'confusion por indicacion tratamiento severidad',
        campos: [
          ['En qué consiste', 'La razón clínica por la cual se prescribió el tratamiento es a la vez un factor pronóstico del desenlace. Los pacientes que reciben el tratamiento más intensivo son los más graves.'],
          ['Dónde aparece', 'En todo estudio observacional de efectividad de tratamientos. Es el obstáculo central de la farmacoepidemiología.'],
          ['Dirección esperada', 'Hace que los tratamientos parezcan perjudiciales, porque se administran a quienes tienen peor pronóstico.'],
          ['Prevención', 'Aleatorización, cuando es posible. En observacionales: diseño de nuevo usuario con comparador activo, es decir, comparar contra otro tratamiento con la misma indicación en lugar de contra no tratamiento.'],
          ['Control posterior', 'Ajuste por indicadores de gravedad medidos antes del tratamiento; puntaje de propensión; variables instrumentales; emulación de un ensayo objetivo con criterios de elegibilidad y seguimiento definidos como en un ensayo.']
        ],
        refs: ['hernan', 'robins', 'parfrey'] },

      { titulo: 'Confusión residual y por variables no medidas', cat: 'Confusión', alias: 'confusion residual no medida valor E E-value',
        campos: [
          ['En qué consiste', 'El ajuste se hizo con las variables disponibles, pero quedan confusores no medidos, o los medidos lo fueron con error, de modo que el ajuste es incompleto.'],
          ['Por qué es inevitable en observacionales', 'Porque no se puede ajustar por lo que no se midió, y porque el ajuste por una variable mal medida solo controla parcialmente la confusión que produce.'],
          ['Cómo se cuantifica', 'Con el valor E, que indica cuán fuerte tendría que ser la asociación de un confusor no medido con la exposición y con el desenlace, simultáneamente, para explicar completamente el estimado observado. Un valor E alto hace menos plausible que la confusión no medida explique el hallazgo.'],
          ['Prevención', 'Medir las variables que el grafo causal identifica como confusores, incluso cuando sean costosas. El grafo hace visible lo que falta antes de recolectar.'],
          ['Control posterior', 'Análisis de sensibilidad al confusor no medido; valor E; comparación con estudios que sí midieron la variable faltante; uso de controles negativos.']
        ],
        refs: ['vanderweele', 'hernan', 'pearce'] },

      { titulo: 'Causalidad inversa', cat: 'Confusión', alias: 'causalidad inversa temporalidad reverse causation',
        campos: [
          ['En qué consiste', 'El desenlace es la causa de la exposición y no al contrario, o la enfermedad en fase preclínica modifica la exposición.'],
          ['Dónde aparece', 'Estudios transversales y cohortes con seguimiento corto.'],
          ['Ejemplo', 'Se observa que menor actividad física se asocia con mayor deterioro cognitivo. El deterioro cognitivo incipiente puede ser la causa de la reducción de la actividad.'],
          ['Prevención', 'Diseño longitudinal con suficiente latencia entre exposición y desenlace; exclusión de casos ocurridos en los primeros años de seguimiento; medición de la exposición mucho antes del desenlace.'],
          ['Control posterior', 'Análisis con periodo de latencia, excluyendo los eventos tempranos; análisis de la exposición en varios momentos previos; aleatorización mendeliana cuando hay un instrumento genético plausible.']
        ],
        refs: ['hernan', 'szklo'] },

      { titulo: 'Sesgo de desviación de la intervención prevista', cat: 'Intervención', alias: 'cointervencion contaminacion adherencia protocolo',
        campos: [
          ['En qué consiste', 'Lo que ocurrió durante el estudio se apartó de lo planificado: participantes que no se adhirieron, cointervenciones que recibió un grupo y no el otro, o contaminación cuando el grupo control accede a la intervención.'],
          ['Dónde aparece', 'Ensayos y estudios cuasi-experimentales, especialmente en intervenciones educativas y conductuales, donde la contaminación entre participantes del mismo entorno es difícil de evitar.'],
          ['Dirección esperada', 'La contaminación atenúa la diferencia entre grupos. Las cointervenciones diferenciales pueden sesgar en cualquier dirección.'],
          ['Prevención', 'Aleatorización por conglomerados cuando hay riesgo de contaminación; medición y registro de la fidelidad de implementación; estandarización de los cuidados concomitantes; descripción de la intervención con TIDieR.'],
          ['Control posterior', 'Análisis por intención de tratar como primario, complementado con análisis por protocolo y con análisis que corrija por adherencia; medición y reporte del grado de contaminación.']
        ],
        refs: ['sager', 'mansournia', 'tidier'] },

      { titulo: 'Sesgo de medición del desenlace', cat: 'Intervención', alias: 'evaluador enmascaramiento ciego desenlace subjetivo',
        campos: [
          ['En qué consiste', 'Quien evalúa el desenlace conoce el grupo de asignación y eso influye en su juicio.'],
          ['Cuándo es grave', 'Cuando el desenlace es subjetivo o requiere juicio: escalas de dolor, mejoría clínica global, interpretación de imágenes, calificación de desempeño. Con desenlaces duros y objetivos, como la mortalidad, el riesgo es bajo.'],
          ['Dirección esperada', 'Favorece a la intervención que el evaluador espera que funcione.'],
          ['Prevención', 'Enmascaramiento del evaluador, que es posible incluso cuando no se puede enmascarar al participante; evaluación por un comité independiente; uso de desenlaces objetivos cuando sea posible.'],
          ['Control posterior', 'Evaluación del riesgo con RoB 2; análisis de sensibilidad comparando desenlaces objetivos y subjetivos.']
        ],
        refs: ['sager', 'mansournia'] },

      { titulo: 'Sesgo de reporte selectivo de desenlaces', cat: 'Reporte', alias: 'reporte selectivo outcome reporting registro protocolo',
        campos: [
          ['En qué consiste', 'Se reportan los desenlaces o los análisis cuyos resultados resultaron favorables y se omiten los demás, o se cambia el desenlace principal después de ver los datos.'],
          ['Cómo se detecta', 'Comparando el protocolo registrado con el artículo publicado. Es la razón por la que el registro previo es obligatorio en ensayos y recomendable en observacionales.'],
          ['Prevención', 'Registro público previo con el desenlace principal y el plan de análisis declarados; plan de análisis estadístico fechado antes del desbloqueo de los datos.'],
          ['Control posterior', 'Reportar todos los desenlaces preespecificados, incluidos los que no mostraron diferencias; declarar y justificar cualquier cambio respecto del protocolo, con su fecha.']
        ],
        refs: ['sager', 'icmje', 'spirit'] },

      { titulo: 'Multiplicidad y dragado de datos', cat: 'Reporte', alias: 'multiplicidad comparaciones multiples p-hacking dragado subgrupos',
        campos: [
          ['En qué consiste', 'Se realizan muchos contrastes y se reportan los que alcanzaron significación. Con veinte contrastes independientes y nivel de 0,05, se espera un resultado significativo por azar aunque no exista ningún efecto.'],
          ['Dónde aparece', 'Estudios con muchos desenlaces, muchos subgrupos o muchas definiciones alternativas de las variables.'],
          ['Prevención', 'Jerarquía preespecificada de desenlaces con uno principal; número limitado de subgrupos declarados en el protocolo; plan de análisis fechado.'],
          ['Control posterior', 'Corrección por multiplicidad (Bonferroni es conservador; Holm y Benjamini-Hochberg son preferibles) cuando hay desenlaces coprimarios; o declaración explícita de que los análisis secundarios son exploratorios, que es la opción honesta y habitualmente suficiente.'],
          ['Qué no hacer', 'Reportar un hallazgo de subgrupo como principal porque fue el único significativo, y construir la discusión alrededor de él.']
        ],
        refs: ['greenlandP', 'wassersteinP', 'altman'] },

      { titulo: 'Falacia ecológica y falacia atomista', cat: 'Inferencia', alias: 'falacia ecologica atomista nivel de analisis agregado',
        campos: [
          ['Falacia ecológica', 'Inferir una relación entre individuos a partir de una relación observada entre promedios de grupo. La asociación agregada puede diferir en magnitud y hasta en dirección de la individual.'],
          ['Falacia atomista', 'El error inverso: inferir efectos de nivel contextual a partir de datos individuales, ignorando que la escuela, el barrio o el sistema de salud tienen efectos propios.'],
          ['Dónde aparecen', 'La ecológica, en estudios con datos agregados. La atomista, en estudios individuales que atribuyen a las personas lo que es un efecto del contexto.'],
          ['Prevención', 'Hacer coincidir el nivel de los datos con el nivel de la inferencia. Si la pregunta involucra los dos niveles, usar modelos multinivel.'],
          ['Control posterior', 'Declarar explícitamente el nivel de la inferencia y abstenerse de conclusiones en el otro nivel.']
        ],
        refs: ['rothman', 'raudenbush', 'bhopal'] },

      { titulo: 'Sesgo de publicación', cat: 'Inferencia', alias: 'publicacion cajon archivo funnel plot',
        campos: [
          ['En qué consiste', 'Los estudios con resultados positivos y significativos se publican con más frecuencia, más rápido, en revistas de mayor visibilidad y en inglés. La literatura disponible sobreestima el efecto.'],
          ['Dónde importa', 'En revisiones sistemáticas y metaanálisis, pero también en el diseño de un estudio primario: la incidencia o el tamaño del efecto que se toma de la literatura para el cálculo de muestra puede estar inflado por esta razón.'],
          ['Cómo se evalúa', 'Gráfico de embudo con contraste de asimetría (Egger, Begg); análisis de sensibilidad del tipo recorte y relleno; búsqueda deliberada de literatura gris y de registros de ensayos con resultados no publicados.'],
          ['Prevención', 'Registro previo de todos los estudios; publicación de resultados nulos; búsqueda sin restricción de idioma ni de estado de publicación en las revisiones.'],
          ['Consecuencia práctica para el investigador primario', 'Al tomar el parámetro para el cálculo de muestra, preferir la estimación combinada de una revisión sistemática antes que el estudio aislado con el efecto más llamativo.']
        ],
        refs: ['prisma', 'rothman3'] },

      { titulo: 'Sesgo por regresión a la media', cat: 'Inferencia', alias: 'regresion a la media antes despues valores extremos',
        campos: [
          ['En qué consiste', 'Cuando los participantes se seleccionan por tener valores extremos de una variable, en una segunda medición sus valores tienden a acercarse al promedio por razones puramente estadísticas, sin que haya ocurrido ningún cambio real.'],
          ['Dónde aparece', 'Estudios de antes y después en los que se incluyó a los participantes precisamente por tener valores alterados: pacientes con presión arterial elevada, con puntajes altos de ansiedad, con bajo rendimiento.'],
          ['Dirección esperada', 'Hace aparecer una mejoría que no existe, y la magnitud aparente es mayor cuanto más extremo fue el criterio de selección.'],
          ['Prevención', 'Grupo de comparación seleccionado con el mismo criterio; medición basal basada en el promedio de dos o más determinaciones en lugar de una sola; no seleccionar por el valor de la variable que se va a usar como desenlace.'],
          ['Control posterior', 'Análisis con el valor basal como covariable, que lo tiene en cuenta parcialmente; comparación con un grupo control seleccionado igual, que es la única solución completa.']
        ],
        refs: ['altman', 'shadish'] }
    ]},

    { t: 'h2', x: 'Herramientas de evaluación del riesgo de sesgo' },
    { t: 'read', x: [
      'Las herramientas de riesgo de sesgo sirven para dos cosas. En una revisión sistemática, para juzgar los ' +
      'estudios incluidos. En un estudio primario, para diseñarlo: leer los dominios de la herramienta que ' +
      'corresponde al propio diseño es la forma más eficiente de anticipar qué va a mirar el revisor.'
    ]},
    { t: 'tabla', head: ['Herramienta', 'Para qué diseño', 'Dominios o estructura', 'Qué resultado produce'], rows: [
      ['RoB 2', 'Ensayos aleatorizados',
       'Proceso de aleatorización; desviaciones de la intervención prevista; datos faltantes del desenlace; medición del desenlace; selección del resultado reportado',
       'Juicio por dominio y global, por desenlace y no por estudio: bajo riesgo, algunas preocupaciones, alto riesgo'],
      ['ROBINS-I', 'Estudios no aleatorizados de intervenciones',
       'Confusión; selección de participantes; clasificación de la intervención; desviaciones; datos faltantes; medición del desenlace; selección del resultado reportado',
       'Juicio por dominio frente a un ensayo objetivo hipotético: bajo, moderado, serio, crítico o sin información'],
      ['ROBINS-E', 'Estudios de exposiciones',
       'Estructura análoga a ROBINS-I adaptada a exposiciones no asignadas',
       'Juicio por dominio y global'],
      ['QUADAS-2', 'Estudios de exactitud diagnóstica',
       'Cuatro dominios (selección de pacientes, prueba en estudio, prueba de referencia, flujo y tiempos), cada uno con riesgo de sesgo y, los tres primeros, con aplicabilidad',
       'Riesgo de sesgo y preocupaciones de aplicabilidad por dominio'],
      ['PROBAST', 'Modelos de predicción',
       'Participantes; predictores; desenlace; análisis',
       'Riesgo de sesgo y aplicabilidad por dominio'],
      ['Escala de Newcastle-Ottawa', 'Cohortes y casos y controles',
       'Selección, comparabilidad y desenlace o exposición, con puntuación por estrellas',
       'Puntaje por estrellas. Es la más usada y la más criticada: la suma de estrellas no refleja la gravedad relativa de cada problema'],
      ['AMSTAR 2', 'Revisiones sistemáticas',
       'Dieciséis ítems, de los cuales siete son críticos',
       'Confianza global en los resultados de la revisión: alta, moderada, baja o críticamente baja'],
      ['GRADE', 'Cuerpo de evidencia de un desenlace',
       'Cinco razones para bajar la certeza (riesgo de sesgo, inconsistencia, evidencia indirecta, imprecisión, sesgo de publicación) y tres para subirla',
       'Certeza de la evidencia por desenlace: alta, moderada, baja o muy baja']
    ]},
    { t: 'box', k: 'concept', h: 'Cómo usar esto al diseñar su propio estudio', x:
      'Tome la herramienta que corresponde a su diseño y conviértala en una lista de verificación de diseño. Si ' +
      'su estudio es un ensayo, lea los cinco dominios de RoB 2 y resuelva por escrito, antes de empezar, cómo ' +
      'va a evitar cada uno. Si es observacional de intervenciones, haga lo mismo con los siete dominios de ' +
      'ROBINS-I. Ese ejercicio, que toma una hora, anticipa la mayor parte de los comentarios que recibiría en ' +
      'revisión por pares.' },
    { t: 'ref', ids: ['sager', 'robins', 'quadas', 'newcastle', 'mansournia'] },

    { t: 'h2', x: 'Generador: control de sesgos y limitaciones' },
    { t: 'gen', gen: {
      id: 'gensesg',
      titulo: 'Control de sesgos y párrafo de limitaciones',
      nota: 'Produce dos textos: el apartado de control de sesgos para Métodos y el párrafo de limitaciones para la Discusión, con la dirección esperada de cada sesgo residual.',
      campos: [
        { id: 'diseno', lb: 'Diseño del estudio', ancho: 2, ph: 'cohorte retrospectiva con registros clínicos' },
        { id: 'selprev', lb: 'Qué hizo en el diseño contra el sesgo de selección', t: 'textarea', ancho: 2, rows: 2,
          ph: 'se incluyó de forma consecutiva a la totalidad de los pacientes elegibles del periodo, sin selección por características clínicas, y se definió una fecha índice a partir de la cual se contabilizó el seguimiento' },
        { id: 'infprev', lb: 'Qué hizo contra el sesgo de información', t: 'textarea', ancho: 2, rows: 2,
          ph: 'el desenlace fue verificado por dos revisores independientes que desconocían la condición de exposición, con resolución de discrepancias por un tercero, y la exposición se determinó exclusivamente con información registrada antes de la fecha índice' },
        { id: 'confprev', lb: 'Qué hizo contra la confusión', t: 'textarea', ancho: 2, rows: 2,
          ph: 'se construyó un grafo acíclico dirigido a priori y se ajustó por el conjunto mínimo suficiente que de él se derivó, sin recurrir a selección automática de variables' },
        { id: 'herram', lb: 'Herramienta de riesgo de sesgo usada como referencia de diseño', t: 'select', ancho: 2,
          ops: ['RoB 2', 'ROBINS-I', 'ROBINS-E', 'QUADAS-2', 'PROBAST', 'la escala de Newcastle-Ottawa', 'ninguna'] },
        { id: 'res1', lb: 'Primer sesgo residual', ancho: 2, ph: 'confusión residual por variables no registradas en la historia clínica' },
        { id: 'res1d', lb: 'Dirección esperada del primero', t: 'select', ancho: 2, ops: [
          ['sobreestimar', 'Sobreestima la asociación', 'por lo que la asociación observada podría ser mayor que la verdadera'],
          ['subestimar', 'Subestima la asociación', 'por lo que la asociación observada podría ser menor que la verdadera, y el estimado reportado sería conservador'],
          ['indeterminada', 'Dirección indeterminada', 'sin que sea posible anticipar la dirección de la distorsión, lo que obliga a interpretar el estimado con cautela adicional']
        ]},
        { id: 'res1m', lb: 'Qué hizo para acotar el primero', ancho: 2,
          ph: 'se calculó el valor E, que resultó de 2,4, lo que indica que un confusor no medido tendría que asociarse con esa magnitud tanto con la exposición como con el desenlace para anular el resultado' },
        { id: 'res2', lb: 'Segundo sesgo residual', ancho: 2, ph: 'posible clasificación errónea del desenlace por depender de la codificación administrativa' },
        { id: 'res2d', lb: 'Dirección esperada del segundo', t: 'select', ancho: 2, ops: [
          ['sobreestimar', 'Sobreestima la asociación', 'por lo que la asociación observada podría ser mayor que la verdadera'],
          ['subestimar', 'Subestima la asociación', 'por lo que la asociación observada podría ser menor que la verdadera'],
          ['indeterminada', 'Dirección indeterminada', 'sin que sea posible anticipar la dirección de la distorsión']
        ]},
        { id: 'res2m', lb: 'Qué hizo para acotar el segundo', ancho: 2,
          ph: 'se verificó la codificación en una submuestra aleatoria del 10 % de los registros mediante revisión de la historia clínica completa, con una concordancia del 94 %' },
        { id: 'externa', lb: 'Límite de la validez externa', t: 'textarea', ancho: 2, rows: 2,
          ph: 'los participantes provienen de dos hospitales del seguro social de una región, de modo que los resultados no son extrapolables sin más a población sin seguro ni a otros niveles de atención' }
      ],
      salida: [
        'Control de sesgos. El diseño de {{diseno}} contempló medidas específicas frente a las tres principales fuentes de error sistemático. Frente al sesgo de selección, {{selprev}}. Frente al sesgo de información, {{infprev}}. Frente a la confusión, {{confprev}}.',
        { si: { campo: 'herram', lleno: true },
          x: 'Los dominios de la herramienta {{herram}} se emplearon durante la fase de diseño como lista de verificación, con el fin de anticipar y resolver cada fuente de sesgo antes del inicio de la recolección.' },
        'Limitaciones. El estudio presenta limitaciones que conviene considerar en la interpretación de sus resultados. En primer lugar, {{res1}}, lo que tendería a {{res1d}} la asociación estimada, {{res1d__j}}. Para acotar su alcance, {{res1m}}.',
        'En segundo lugar, {{res2}}, lo que tendería a {{res2d}} la asociación estimada, {{res2d__j}}. Al respecto, {{res2m}}.',
        'Finalmente, en cuanto al alcance de los resultados, {{externa}}.'
      ]
    }},
    { t: 'box', k: 'mean', h: 'Por qué este párrafo de limitaciones es distinto del habitual', x:
      'El párrafo de limitaciones que casi todos escriben enumera limitaciones genéricas y termina ahí: diseño ' +
      'transversal, muestra no probabilística, un solo centro. El párrafo que produce este generador hace tres ' +
      'cosas más: <b>nombra el sesgo con precisión técnica</b>, <b>declara la dirección esperada de la ' +
      'distorsión</b>, y <b>dice qué se hizo para acotar su alcance</b>. Esa diferencia es visible para el ' +
      'revisor: la primera versión sugiere que el autor no sabe qué consecuencia tiene su limitación; la segunda, ' +
      'que la tuvo en cuenta.' },

    { t: 'quiz', id: 'q-ses', x: [
      { q: 'En un estudio de casos y controles la exposición se midió por entrevista después del diagnóstico. ¿Qué sesgo es el más probable y en qué dirección actúa?',
        ops: ['Confusión por indicación, que subestima', 'Sesgo de recuerdo, que habitualmente exagera la asociación', 'Falacia ecológica, dirección indeterminada', 'Regresión a la media, que simula mejoría'],
        ok: 1, fb: 'Los casos recuerdan y reportan la exposición con más detalle porque han buscado explicaciones para su enfermedad, lo que habitualmente exagera la asociación. Se previene midiendo la exposición con fuentes anteriores al diagnóstico y con entrevistadores ciegos a la condición del participante.' },
      { q: 'Un estudio concluye que un fármaco administrado «en algún momento de la hospitalización» reduce la mortalidad. ¿Qué problema estructural tiene?',
        ops: ['Sesgo de recuerdo', 'Sesgo de inmortalidad temporal: para recibir el fármaco había que sobrevivir hasta ese momento', 'Falacia atomista', 'Sesgo de publicación'],
        ok: 1, fb: 'La definición de exposición usa información posterior al inicio del seguimiento. Quien murió el primer día no pudo recibir el fármaco y queda clasificado como no expuesto, lo que hace aparecer al fármaco como protector por construcción. Se corrige definiendo una fecha índice y clasificando la exposición solo con información disponible en ese momento.' },
      { q: 'Aumentar el tamaño de muestra de 200 a 2000 participantes, ¿qué corrige?',
        ops: ['El sesgo de selección', 'La confusión no medida', 'Solo el error aleatorio: la imprecisión', 'Todos los anteriores'],
        ok: 2, fb: 'El tamaño de muestra actúa únicamente sobre el error aleatorio. Un estudio sesgado con muestra grande produce un estimado equivocado con intervalo de confianza estrecho, situación más peligrosa que la del estudio pequeño porque transmite seguridad injustificada.' },
      { q: '¿Para qué sirve declarar la dirección esperada de un sesgo residual?',
        ops: ['Para cumplir con el formato de la revista', 'Para que el lector sepa si el estimado reportado es probablemente conservador o probablemente exagerado', 'Para calcular el valor p correcto', 'No tiene utilidad práctica'],
        ok: 1, fb: 'Si el sesgo residual tiende a atenuar la asociación, el estimado observado es conservador y el efecto verdadero sería al menos de esa magnitud. Si tiende a exagerarla, el hallazgo debe interpretarse con mucha más cautela. Es una información decisiva para el lector y casi nunca se declara.' }
    ]}
  ],

  docente: {
    resumen: 'Sesión de 120 minutos. Producto: la tabla de sesgos del estudio de cada estudiante, con prevención en el diseño, control en el análisis y dirección esperada de lo residual.',
    objetivos: [
      'Distinguir error aleatorio de error sistemático y reconocer que el tamaño de muestra solo corrige el primero.',
      'Clasificar los sesgos en selección, información y confusión según su mecanismo.',
      'Identificar los sesgos específicos que amenazan el propio diseño.',
      'Usar la herramienta de riesgo de sesgo del propio diseño como lista de verificación previa.',
      'Redactar limitaciones con la dirección esperada del sesgo y lo que se hizo para acotarlo.'
    ],
    pizarra: [
      { t: 'Si dobla su muestra, ¿qué sesgo corrige?', sm: 'Ninguno. Solo mejora la precisión. Es la idea que hay que instalar primero.' },
      { t: '¿Quién quedó fuera de su estudio y en qué se diferencia de quienes entraron?', sm: 'Produce directamente el párrafo de sesgo de selección.' },
      { t: '¿Quien midió su desenlace sabía a qué grupo pertenecía el participante?', sm: 'Si el desenlace requiere juicio, aquí está el sesgo de medición.' },
      { t: 'Nombre un confusor que no midió. ¿Hacia dónde empujaría su resultado?', sm: 'Dirección esperada del sesgo residual. Casi nadie lo ha pensado.' },
      { t: 'Revisó historias de 2020 en 2026. ¿Cuál es su fecha índice?', sm: 'Puerta de entrada del sesgo de inmortalidad temporal.' },
      { t: 'Si su estudio es un ensayo, ¿ya leyó los cinco dominios de RoB 2?', sm: 'Convertir la herramienta en lista de diseño ahorra una ronda de revisión por pares.' }
    ],
    actividad: {
      titulo: 'Tabla de sesgos del propio estudio',
      minutos: 30,
      consigna: 'Cada estudiante construye una tabla de cinco columnas para su estudio: sesgo específico con su nombre técnico, mecanismo por el cual podría operar en su caso concreto, qué hizo o hará en el diseño para prevenirlo, qué hará en el análisis para controlarlo, y dirección esperada de lo que quede sin controlar. Debe incluir al menos un sesgo de cada familia. Luego intercambia con un compañero, que debe añadir al menos un sesgo que el autor no consideró. El entregable es la tabla con las adiciones del par.'
    },
    errores: {
      titulo: 'Párrafo de limitaciones genérico',
      texto: 'Entre las limitaciones del estudio se encuentran el diseño transversal, el tamaño de muestra reducido, el muestreo no probabilístico y el hecho de haberse realizado en una sola institución, lo que limita la generalización de los resultados. Además, se utilizó un instrumento autoadministrado. Sin embargo, estas limitaciones no invalidan los resultados obtenidos, los cuales constituyen un aporte importante al conocimiento sobre el tema.',
      fallas: [
        'Enumera limitaciones genéricas sin explicar qué sesgo produce cada una en este estudio concreto.',
        'No declara la dirección esperada de ninguna de las distorsiones.',
        'No dice qué se hizo para acotar ninguna de ellas.',
        '«Tamaño de muestra reducido» no es un sesgo sino imprecisión: corresponde reportar la amplitud del intervalo de confianza o la magnitud detectable.',
        '«Instrumento autoadministrado» no es por sí mismo una limitación: lo que importa es el sesgo de deseabilidad social y su dirección.',
        'La frase final neutraliza todo lo anterior: una limitación que se declara y acto seguido se descarta no cumple función alguna.',
        'No menciona la confusión residual, que es la limitación central de cualquier estudio observacional.'
      ]
    },
    rubrica: [
      ['Se distingue error aleatorio de error sistemático', 4],
      ['Están consideradas las tres familias de sesgo', 4],
      ['Cada sesgo se nombra con su término técnico y su mecanismo en este estudio', 4],
      ['Se declara qué se hizo en el diseño y qué en el análisis', 4],
      ['Se declara la dirección esperada de los sesgos residuales', 4],
      ['Se usó la herramienta de riesgo de sesgo del diseño como referencia', 4],
      ['Las limitaciones no se neutralizan con una frase final', 4]
    ]
  }
});
