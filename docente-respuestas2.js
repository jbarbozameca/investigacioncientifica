/* ============================================================
   RESPUESTAS DE PIZARRA · 2
   Población, muestra, instrumentos, sesgos y estadística
   ============================================================ */

window.RESP.poblacion = [
  'Son dos poblaciones distintas y hay que nombrarlas por separado. La población diana es aquella sobre la ' +
  'que quiere concluir; la población accesible es la que realmente puede estudiar, limitada por su hospital, ' +
  'su periodo y sus registros. La distancia entre ambas no es un defecto que ocultar: es exactamente lo que ' +
  'debe discutirse como validez externa, nombrando en qué se diferencian y hacia dónde podría torcerse la ' +
  'generalización.',

  'Si no coinciden, los criterios no son operativos todavía. Un criterio de elegibilidad sirve cuando dos ' +
  'personas distintas, con el mismo expediente delante, toman la misma decisión. «Pacientes graves» no sirve; ' +
  '«pacientes con APACHE II ≥ 15 al ingreso» sí. Esta prueba de dos lectores es la forma más rápida de ' +
  'detectar criterios ambiguos antes de que contaminen el reclutamiento.',

  'La fecha índice es el momento cero desde el que empieza a contar el tiempo para cada participante: el ' +
  'ingreso, el diagnóstico, la primera dosis, la fecha de la cirugía. Hay que definirla explícitamente porque ' +
  'de ella dependen qué covariables son basales y cuáles posteriores, qué eventos cuentan como desenlace y ' +
  'cuáles ya habían ocurrido. Una fecha índice mal definida produce sesgo de tiempo inmortal.',

  'Ninguno, y ahí está la incoherencia. La fórmula de población finita presupone un muestreo probabilístico ' +
  'en el que cada unidad tiene probabilidad conocida de ser elegida; con muestreo por conveniencia esa ' +
  'probabilidad es desconocida y el margen de error calculado no significa nada. Lo honesto es declarar el ' +
  'muestreo como no probabilístico, justificar el tamaño por factibilidad o por precisión deseada, y discutir ' +
  'la limitación de representatividad.',

  'La respuesta debe nombrar grupos concretos y la dirección del sesgo: los que no firmaron el consentimiento, ' +
  'los que murieron antes de poder ser reclutados, los que no acudieron a control, los que no hablan el idioma ' +
  'del instrumento. Si quienes quedaron fuera se diferencian en la exposición o en el desenlace, hay sesgo de ' +
  'selección, y el diagrama de flujo del estudio es el lugar donde esto se hace visible.'
];

window.RESP.muestra = [
  'Esa cifra es la diferencia mínima clínicamente importante y es el insumo que gobierna todo el cálculo. No ' +
  'sale de la estadística: sale de la clínica, de guías o de estudios previos sobre la mínima diferencia ' +
  'perceptible por el paciente. Elegirla pequeña infla el tamaño de muestra hasta lo imposible; elegirla ' +
  'grande produce un estudio que solo detecta efectos que nadie esperaría. Debe declararse y justificarse en Métodos.',

  'La pregunta está mal planteada, y ese es el punto. Un estudio de prevalencia no contrasta una hipótesis, ' +
  'estima un parámetro, de modo que no tiene potencia: tiene precisión. Su tamaño de muestra se calcula a ' +
  'partir de la amplitud deseada del intervalo de confianza y de la prevalencia esperada, no de α y β. ' +
  'Reportar potencia en un estudio descriptivo delata que se copió la fórmula equivocada.',

  'Por el efecto de diseño, 1 + (m − 1) × CCI, donde m es el promedio de sujetos por conglomerado y CCI la ' +
  'correlación intraclase. Con 30 pacientes por servicio y un CCI de 0,02, el factor es 1,58: hay que reclutar ' +
  'un 58 % más. El CCI se toma de estudios previos del mismo ámbito y se declara su origen; asumir ' +
  'independencia entre pacientes del mismo servicio es el error clásico de los ensayos por conglomerados.',

  'Debe salir de una fuente citable: un estudio previo en población comparable, un estudio piloto propio, o ' +
  'la literatura del instrumento. No de una suposición. La desviación estándar entra al cuadrado en la ' +
  'fórmula, de modo que subestimarla un 30 % reduce el tamaño calculado a la mitad y deja el estudio sin ' +
  'potencia. Si no hay dato disponible, corresponde hacer un piloto o planificar un análisis intermedio.',

  'Lo que no se hace es bajar el nivel de confianza o inflar la diferencia esperada hasta que el número ' +
  'encaje. Las salidas legítimas son cuatro: ampliar el periodo o sumar centros; cambiar a un desenlace más ' +
  'frecuente o más sensible, como una variable continua en lugar de una dicotómica; replantear el estudio ' +
  'como piloto o de factibilidad, con objetivos acordes; o publicarlo declarando la potencia real y ' +
  'presentando el intervalo de confianza en lugar de conclusiones sobre ausencia de efecto.',

  'Lo que limita un modelo logístico o de Cox no son los pacientes sino los eventos del grupo menos frecuente. ' +
  'La regla orientativa pide unos diez eventos por variable estimada: con 40 muertes caben unas cuatro ' +
  'variables, aunque la cohorte tenga 900 personas. Y una variable categórica de cuatro niveles consume tres ' +
  'parámetros, no uno. Pasarse produce coeficientes inestables e intervalos imposiblemente anchos.'
];

window.RESP.instrumentos = [
  'Las tres condiciones son necesarias y es frecuente que falte alguna. Un instrumento validado en adultos no ' +
  'es válido en adolescentes; uno validado en España puede comportarse distinto en Perú por diferencias ' +
  'léxicas y culturales; y una traducción no es una validación. Si no existe versión validada en su contexto, ' +
  'las opciones son adaptarla y validarla como parte del estudio, declarándolo como objetivo, o elegir otro instrumento.',

  'No necesariamente: un alfa muy alto suele indicar redundancia. Valores por encima de 0,90 o 0,95 sugieren ' +
  'que varios ítems preguntan prácticamente lo mismo, lo que alarga el instrumento sin añadir información. El ' +
  'rango habitualmente aceptable va de 0,70 a 0,90. Además el alfa depende del número de ítems y no es ' +
  'prueba de unidimensionalidad: para eso hace falta análisis factorial.',

  'Debe salir de un estudio de validación con un estándar de referencia, no de la mediana de su propia ' +
  'muestra ni del percentil que mejor separó los grupos. Elegir el corte que maximiza la significación en los ' +
  'propios datos produce sobreajuste y valores de sensibilidad y especificidad que no se replican. Si usa un ' +
  'corte publicado, cítelo; si lo deriva, declare que requiere validación externa.',

  'Depende del instrumento y hay que averiguarlo antes de usarlo. Algunos son de dominio público y de uso ' +
  'libre, como el PHQ-9 y el GAD-7, cuyos autores lo autorizaron expresamente. Otros requieren licencia pagada ' +
  'o permiso del autor para cualquier uso, incluida la investigación académica. Usar un instrumento con ' +
  'licencia sin permiso compromete la publicación, y las revistas cada vez preguntan más.',

  'Esa cifra es la diferencia mínima clínicamente importante del instrumento y no coincide con la significación ' +
  'estadística. Un cambio de 1,2 puntos en una escala de 0 a 50 puede ser estadísticamente significativo con ' +
  'una muestra grande y no representar nada que el paciente note. La diferencia mínima importante suele estar ' +
  'publicada junto con la validación; si no está, hay que decirlo y moderar la interpretación.'
];

window.RESP.sesgos = [
  'Ninguno. Esta es la distinción que hay que instalar: aumentar la muestra reduce el error aleatorio, es ' +
  'decir estrecha el intervalo de confianza, pero no toca el sesgo. Un estudio sesgado con 10 000 ' +
  'participantes entrega una estimación equivocada con gran precisión, que es peor que una estimación ' +
  'equivocada e imprecisa, porque convence. El sesgo se previene en el diseño y en la medición, no con tamaño.',

  'La respuesta útil nombra el grupo y la dirección. Si quienes no participaron estaban más graves, la ' +
  'asociación observada se estima en una población más sana y probablemente se atenúa; si los no respondedores ' +
  'eran justamente los expuestos con desenlace, la asociación puede exagerarse. Nombrar la dirección convierte ' +
  'una limitación genérica en una limitación informativa, que es lo que un revisor valora.',

  'Si lo sabía, hay riesgo de sesgo de detección, y la magnitud depende del desenlace. Con un desenlace duro y ' +
  'objetivo, como la mortalidad, el riesgo es bajo. Con un desenlace que requiere juicio —una escala de dolor, ' +
  'una clasificación radiológica, un diagnóstico clínico— el conocimiento del grupo puede desplazar ' +
  'sistemáticamente la medición. Por eso lo que hay que declarar no es «doble ciego» sino quién fue ' +
  'enmascarado y cómo.',

  'La respuesta debe nombrar una variable concreta y razonar la dirección. Si el confusor no medido se asocia ' +
  'positivamente con la exposición y con el desenlace, su omisión exagera la asociación; si se asocia en ' +
  'sentidos opuestos, la atenúa. Ese razonamiento es lo que separa una sección de limitaciones útil de una ' +
  'lista de frases hechas, y en algunos casos puede cuantificarse con un análisis de sensibilidad.',

  'La fecha índice es el inicio del tiempo de seguimiento de cada paciente, y en un estudio retrospectivo hay ' +
  'que definirla con el mismo cuidado que en uno prospectivo. Si se define después del inicio de la exposición, ' +
  'los pacientes que murieron en ese intervalo quedan excluidos por construcción y aparece el sesgo de tiempo ' +
  'inmortal, que hace parecer protector a cualquier tratamiento que requiera sobrevivir para recibirlo.',

  'Los cinco dominios de RoB 2 son: proceso de aleatorización, desviaciones respecto de la intervención ' +
  'prevista, datos de desenlace faltantes, medición del desenlace y selección del resultado reportado. ' +
  'Conviene leerlos antes de escribir, no después: cada dominio corresponde a una decisión de diseño que ' +
  'todavía se puede tomar bien, y a una frase de Métodos que hay que escribir con precisión.'
];

window.RESP.estadistica = [
  'Son cinco preguntas distintas con cinco medidas distintas. Correlación: cuán fuerte varían juntas dos ' +
  'continuas, medida con r. Asociación: si un desenlace es más frecuente en expuestos, medida con OR, RR o ' +
  'HR. Concordancia: si dos mediciones del mismo fenómeno coinciden, medida con kappa, CCI o Bland-Altman. ' +
  'Predicción: cuán bien un modelo anticipa un desenlace en sujetos nuevos, medida con discriminación y ' +
  'calibración. Causalidad: si intervenir sobre X cambia Y, que requiere diseño, no estadística.',

  'No son intercambiables, y el ejemplo es perfecto porque la intuición dice lo contrario. Si un aparato marca ' +
  'siempre 10 mmHg menos que el otro, los valores suben y bajan juntos en perfecta sincronía y la correlación ' +
  'es casi 1, pero la concordancia es pésima. La correlación mide covariación; la concordancia mide ' +
  'coincidencia. Para intercambiabilidad entre métodos la respuesta es Bland-Altman, que entrega el sesgo ' +
  'medio y los límites de concordancia, y nunca Pearson.',

  'Si no la asigna, el título debe cambiar el verbo. «Influencia» afirma dirección causal; un estudio ' +
  'observacional estima asociación. Las alternativas correctas son «asociación entre», «relación entre» o ' +
  '«factores asociados a». No es una cuestión de estilo: el verbo del título es la afirmación más fuerte del ' +
  'manuscrito y debe estar respaldada por el diseño.',

  'Porque un confusor es una posición en una estructura causal, no un resultado estadístico. Una variable ' +
  'puede ser un confusor importante y no alcanzar significación en bivariado, sobre todo con muestras ' +
  'moderadas; y puede ser significativa sin serlo. Los confusores se eligen antes de ver los datos, a partir ' +
  'del grafo causal y de la literatura, y la lista se declara en el protocolo.',

  'El 9 %, porque lo que mide varianza compartida es r² y no r. Esa es la razón por la que etiquetar 0,30 como ' +
  '«correlación moderada» puede inducir a error: significa que el 91 % de la variabilidad responde a otra cosa. ' +
  'Conviene además reportar el intervalo de confianza de r, porque con n grande una correlación trivial resulta ' +
  'significativa y con n pequeño el intervalo puede ir de casi cero a casi uno.',

  'Significa que, si la hipótesis nula fuera cierta y el modelo estuviera bien especificado, habría un 3 % de ' +
  'probabilidad de observar un resultado tan extremo como el obtenido o más. Las dos respuestas intuitivas son ' +
  'las dos malinterpretaciones clásicas: no es la probabilidad de que la hipótesis nula sea cierta, y no es la ' +
  'probabilidad de que el resultado sea por azar. Tampoco mide la importancia del efecto: eso lo hace la ' +
  'medida de efecto con su intervalo de confianza.'
];
