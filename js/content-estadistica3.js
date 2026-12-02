/* ============================================================
   M10 · AMPLIACIÓN 2
   Análisis bivariado, familia por familia
   ============================================================ */

window.ESTins([

  { t: 'sep' },
  { t: 'h2', x: 'Bivariado, familia por familia' },
  { t: 'read', x: [
    'El análisis bivariado compara dos variables a la vez. No hay docenas de pruebas que memorizar: hay cinco ' +
    'familias, y dentro de cada una la elección depende de tres cosas que ya sabe decidir. Cuántos grupos compara. ' +
    'Si los grupos son independientes o están pareados, es decir si los mismos sujetos aparecen en ambos. Y si el ' +
    'supuesto distribucional se sostiene. Con esas tres respuestas la prueba está determinada.',

    'Lo que sigue es la lectura de referencia de cada familia. Para cada prueba se da cuándo se usa, el supuesto ' +
    'que la sostiene, qué hacer cuando ese supuesto falla, la medida de efecto que debe acompañarla, cómo se ' +
    'redacta en Resultados y el error que los revisores encuentran con más frecuencia. El selector interactivo de ' +
    'la sección anterior devuelve la misma decisión en un clic; esta sección explica por qué.'
  ]},
  { t: 'box', k: 'concept', h: 'La prueba nunca es el resultado', x:
    'Una prueba de hipótesis devuelve un valor p, y un valor p no responde ninguna pregunta de investigación. Lo ' +
    'que responde la pregunta es la medida de efecto con su intervalo de confianza: cuánto más, cuántas veces más, ' +
    'qué diferencia en qué unidades. La prueba acompaña; no sustituye. Por eso cada ficha de esta sección nombra ' +
    'la medida de efecto antes que la prueba, y por eso una frase de Resultados que solo diga «la diferencia fue ' +
    'estadísticamente significativa (p = 0,03)» está incompleta cualquiera sea la prueba empleada.' },

  { t: 'h3', x: 'Familia 1 · Comparar medias' },
  { t: 'read', x: [
    'Se usa cuando el desenlace es continuo y la exposición define dos o más grupos. La prueba t compara dos medias ' +
    'contrastando la diferencia observada contra la variabilidad que cabría esperar por azar. Su versión clásica ' +
    'supone varianzas iguales en ambos grupos; la versión de Welch no lo supone y ajusta los grados de libertad. ' +
    'La recomendación actual es usar Welch por defecto: cuando las varianzas son iguales, su resultado es ' +
    'prácticamente idéntico al de Student, y cuando no lo son, es el único correcto. Probar primero la igualdad de ' +
    'varianzas con Levene y decidir según ese valor p es un paso innecesario que añade una comparación múltiple ' +
    'oculta. En R, t.test() ya aplica Welch por defecto; en SPSS hay que leer la segunda fila de la salida.',

    'Cuando los grupos son más de dos, comparar de a pares multiplica el riesgo de falso positivo: con cuatro ' +
    'grupos hay seis comparaciones. El ANOVA contrasta primero una hipótesis global de igualdad de todas las medias, ' +
    'y solo si esa prueba resulta significativa se pasa a las comparaciones por pares, con corrección. Tukey es la ' +
    'elección habitual para comparar todos contra todos; Dunnett, cuando todos se comparan contra un control; ' +
    'Bonferroni o Holm, cuando las comparaciones de interés son pocas y están preespecificadas.',

    'Cuando los datos están pareados (antes y después en los mismos sujetos, cada caso con su control emparejado, ' +
    'el ojo derecho y el izquierdo del mismo paciente) la prueba debe reconocerlo. La prueba t pareada no compara ' +
    'dos grupos: analiza la diferencia individual de cada par, lo que elimina la variabilidad entre sujetos y gana ' +
    'potencia. Tratar datos pareados como independientes desperdicia esa ventaja y produce un intervalo demasiado ' +
    'ancho; el error inverso, tratar datos independientes como pareados, produce un intervalo falsamente estrecho ' +
    'y es mucho más grave.'
  ]},
  { t: 'tabla', head: ['Situación', 'Prueba paramétrica', 'Alternativa de rangos', 'Medida de efecto a reportar'], rows: [
    ['Una media contra un valor de referencia', 'Prueba t para una muestra', 'Wilcoxon de los signos',
     'Diferencia respecto del referente con IC 95 %'],
    ['Dos grupos independientes', 'Prueba t de Welch', 'U de Mann-Whitney',
     'Diferencia de medias con IC 95 %; d de Cohen o g de Hedges si se requiere estandarizar'],
    ['Dos medidas en los mismos sujetos', 'Prueba t pareada', 'Wilcoxon de rangos con signo',
     'Diferencia media intraindividual con IC 95 %'],
    ['Tres o más grupos independientes', 'ANOVA de un factor + post hoc', 'Kruskal-Wallis + Dunn',
     'Diferencia entre pares con IC; η² o ω² como efecto global'],
    ['Tres o más medidas en los mismos sujetos', 'ANOVA de medidas repetidas', 'Friedman + Nemenyi',
     'Diferencia entre momentos con IC'],
    ['Dos factores a la vez', 'ANOVA factorial', 'Modelo de rangos alineados',
     'Efectos principales e interacción, cada uno con IC']
  ]},
  { t: 'box', k: 'warn', h: 'Lo que la U de Mann-Whitney realmente contrasta', x:
    'No compara medianas, aunque casi todos los trabajos lo digan. Contrasta si un valor tomado al azar de un grupo ' +
    'tiende a ser mayor que uno tomado al azar del otro. Solo bajo el supuesto adicional de que las dos ' +
    'distribuciones tienen la misma forma y difieren únicamente en su posición puede leerse como una comparación de ' +
    'medianas. Si las formas difieren, un resultado significativo puede deberse a diferencias de dispersión y no de ' +
    'centro. Su medida de efecto natural no es la diferencia de medianas sino el estimador de Hodges-Lehmann, o la ' +
    'probabilidad de superioridad, que R entrega con conf.int = TRUE.' },
  { t: 'pre', x:
    't.test(y ~ grupo, data = d)                 # Welch, el predeterminado en R\n' +
    't.test(antes, despues, paired = TRUE)       # pareada\n' +
    'wilcox.test(y ~ grupo, data = d, conf.int = TRUE)\n' +
    'aov(y ~ grupo, data = d); TukeyHSD(aov(y ~ grupo, data = d))\n' +
    'kruskal.test(y ~ grupo, data = d)' },
  { t: 'box', k: 'write', h: 'Cómo se escribe en Resultados', x:
    '«La puntuación media de ansiedad fue de 14,2 (DE 4,1) en el grupo de intervención y de 17,8 (DE 4,6) en el ' +
    'grupo control. La diferencia de medias fue de −3,6 puntos (IC 95 % −5,1 a −2,1; prueba t de Welch, p &lt; 0,001), ' +
    'equivalente a una magnitud de efecto d de Cohen de 0,82.» El orden importa: primero lo que se observó en cada ' +
    'grupo, después la diferencia con su incertidumbre, y el valor p al final y entre paréntesis.' },
  { t: 'ref', ids: ['rosner', 'danielcross', 'kloke'],
    nota: 'Rosner, capítulo 8, desarrolla las versiones de Student y de Welch y la deducción de los grados de libertad.' },

  { t: 'h3', x: 'Familia 2 · Comparar proporciones' },
  { t: 'read', x: [
    'Se usa cuando el desenlace es dicotómico o categórico. La prueba de ji cuadrado contrasta si la distribución ' +
    'observada en la tabla de contingencia se aparta de la que cabría esperar si no hubiera asociación. Su supuesto ' +
    'es que las frecuencias esperadas, no las observadas, sean suficientes: la regla habitual pide que ninguna sea ' +
    'menor de 1 y que no más del 20 % de las casillas tenga una esperada menor de 5. Cuando ese supuesto falla, la ' +
    'prueba exacta de Fisher da la respuesta correcta sin aproximación, y hoy no hay razón para no usarla también ' +
    'en tablas mayores de 2×2, porque el cálculo ya no es prohibitivo.',

    'La corrección de continuidad de Yates se aplicaba al ji cuadrado de tablas 2×2 para compensar la aproximación ' +
    'a una distribución continua. Es conservadora y hoy se considera innecesaria si se dispone de la prueba exacta. ' +
    'R la aplica por defecto en chisq.test() para tablas 2×2, lo que explica discrepancias frecuentes con SPSS; ' +
    'desactívela con correct = FALSE si quiere el ji cuadrado clásico.',

    'Cuando los datos son pareados, el ji cuadrado es sencillamente la prueba equivocada, porque supone ' +
    'independencia entre las observaciones de las dos filas. La prueba de McNemar es la que corresponde, y su lógica ' +
    'ilumina el problema: no mira los cuatro casilleros, sino solo los dos discordantes, los sujetos que cambiaron ' +
    'de categoría. Los concordantes no aportan información sobre el cambio. Es la prueba del antes y después ' +
    'dicotómico, y del estudio de casos y controles con emparejamiento individual.'
  ]},
  { t: 'tabla', head: ['Situación', 'Prueba', 'Cuándo deja de servir', 'Medida de efecto'], rows: [
    ['Tabla 2×2, grupos independientes', 'Ji cuadrado de Pearson', 'Alguna frecuencia esperada &lt; 5',
     'Diferencia de riesgos, RR u OR con IC 95 %'],
    ['Tabla 2×2 con casillas pequeñas', 'Prueba exacta de Fisher', '—',
     'OR exacta con IC 95 %'],
    ['Tabla r×c, grupos independientes', 'Ji cuadrado de Pearson', 'Más del 20 % de esperadas &lt; 5',
     'Residuos estandarizados para localizar la discrepancia; V de Cramér'],
    ['Dos medidas dicotómicas en los mismos sujetos', 'McNemar', '—',
     'OR de los pares discordantes; diferencia de proporciones pareada'],
    ['Más de dos medidas en los mismos sujetos', 'Q de Cochran', '—',
     'Comparaciones por pares con McNemar y corrección'],
    ['Categoría expuesta ordenada (dosis)', 'Cochran-Armitage para tendencia', '—',
     'Cambio en el riesgo por categoría de dosis'],
    ['Tablas estratificadas por un confusor', 'Mantel-Haenszel', 'Si hay modificación de efecto por el estrato',
     'OR o RR ajustada de Mantel-Haenszel con IC 95 %']
  ]},
  { t: 'box', k: 'warn', h: 'La razón de momios no es el riesgo relativo', x:
    'La razón de momios compara momios (probabilidad de que ocurra dividida por la de que no ocurra); el riesgo ' +
    'relativo compara riesgos. Coinciden solo cuando el desenlace es infrecuente, por debajo de aproximadamente ' +
    'el 10 %. Con desenlaces frecuentes el OR exagera sistemáticamente la asociación: un OR de 2,5 con un riesgo ' +
    'basal del 40 % corresponde a un RR de apenas 1,5. En un estudio de casos y controles el OR es la única medida ' +
    'estimable y está bien usarlo; en una cohorte o un ensayo donde el riesgo sí puede calcularse, reportar un OR ' +
    'en lugar de un RR, y después redactarlo como «tuvo 2,5 veces más riesgo», es un error de interpretación ' +
    'que un revisor señalará.' },
  { t: 'pre', x:
    'chisq.test(table(d$exp, d$evento), correct = FALSE)\n' +
    'fisher.test(table(d$exp, d$evento))\n' +
    'mcnemar.test(table(d$antes, d$despues))\n' +
    'epitools::riskratio(table(d$exp, d$evento))   # RR con IC\n' +
    'epitools::oddsratio(table(d$exp, d$evento))   # OR con IC' },
  { t: 'ref', ids: ['bilder', 'kirkwood', 'zouPoisson'],
    nota: 'Bilder y Loughin, capítulos 1 y 2, desarrollan la relación entre OR, RR y diferencia de riesgos con sus intervalos.' },

  { t: 'h3', x: 'Familia 3 · Correlación' },
  { t: 'read', x: [
    'La correlación mide cuán fuerte y en qué dirección dos variables continuas varían juntas. El coeficiente de ' +
    'Pearson mide asociación lineal y exige que la relación sea efectivamente lineal, porque una relación en forma ' +
    'de U puede dar r próximo a cero aunque las variables estén perfectamente relacionadas. Por eso el primer paso ' +
    'de cualquier análisis de correlación es el diagrama de dispersión, no el coeficiente. El coeficiente de ' +
    'Spearman trabaja sobre rangos, detecta cualquier relación monótona aunque no sea lineal, y resiste los valores ' +
    'extremos; es la opción por defecto con variables ordinales o distribuciones asimétricas.',

    'Dos advertencias sobre la interpretación. La primera es que r² , no r, es la proporción de varianza compartida: ' +
    'una correlación de 0,30, que muchos trabajos describen como «moderada», significa que las dos variables ' +
    'comparten el 9 % de su variabilidad y que el 91 % restante responde a otra cosa. La segunda es que la ' +
    'significación de una correlación depende casi por completo del tamaño muestral: con n = 1000, una r de 0,07 ' +
    'resulta «significativa» y no describe ninguna relación que valga la pena mencionar. Reporte siempre r con su ' +
    'intervalo de confianza y el n, y juzgue por la magnitud.'
  ]},
  { t: 'tabla', head: ['Coeficiente', 'Qué mide', 'Cuándo se usa', 'Límite'], rows: [
    ['r de Pearson', 'Asociación lineal entre dos continuas', 'Relación lineal, sin extremos influyentes',
     'Ciego a relaciones no lineales; muy sensible a valores extremos'],
    ['ρ de Spearman', 'Asociación monótona sobre rangos', 'Ordinales, asimetría, extremos',
     'Pierde información de magnitud'],
    ['τ de Kendall', 'Concordancia de pares ordenados', 'Muestras pequeñas, muchos empates',
     'Valores sistemáticamente menores que ρ; no son comparables entre sí'],
    ['r parcial', 'Asociación entre dos variables controlando una tercera', 'Cuando se sospecha confusión',
     'Supone linealidad en todas las relaciones implicadas'],
    ['r biserial puntual', 'Asociación entre una continua y una dicotómica', 'Equivale a la prueba t',
     'Es la prueba t con otro nombre: no añade información']
  ]},
  { t: 'box', k: 'warn', h: 'Correlación no es concordancia, y es el error más caro del módulo', x:
    'Dos tensiómetros que correlacionan 0,98 pueden diferir sistemáticamente en 10 mmHg, y entonces no son ' +
    'intercambiables aunque la correlación sea casi perfecta. La razón es que la correlación mide si los valores ' +
    'suben y bajan juntos, no si coinciden. Si un aparato marca siempre exactamente 10 mmHg menos que el otro, la ' +
    'correlación es 1 y la concordancia es pésima. Para preguntas de intercambiabilidad entre dos métodos la ' +
    'respuesta es el análisis de Bland-Altman, que grafica la diferencia contra el promedio de ambos y entrega el ' +
    'sesgo medio y los límites de concordancia; para medidas repetidas de un mismo método o entre observadores, el ' +
    'coeficiente de correlación intraclase. Nunca el coeficiente de Pearson.' },
  { t: 'pre', x:
    'cor.test(d$x, d$y, method = "pearson")    # añade el IC 95 %\n' +
    'cor.test(d$x, d$y, method = "spearman")\n' +
    'ppcor::pcor.test(d$x, d$y, d$z)           # correlación parcial' },
  { t: 'ref', ids: ['mukaka', 'altmanPrac', 'bioamigable'],
    nota: 'Las etiquetas de «débil, moderada, fuerte» son convenciones de campo, no umbrales universales: declare la que use.' },

  { t: 'h3', x: 'Familia 4 · Concordancia y acuerdo' },
  { t: 'read', x: [
    'Esta familia responde una pregunta distinta de todas las anteriores: no si dos variables se asocian, sino si ' +
    'dos mediciones del mismo fenómeno coinciden. Aparece en tres situaciones constantes en investigación clínica: ' +
    'dos observadores que clasifican a los mismos pacientes, dos instrumentos que miden la misma magnitud, y el ' +
    'mismo observador midiendo dos veces. En revisiones sistemáticas aparece además en la concordancia entre los ' +
    'dos revisores que tamizan.',

    'Para categorías se usa el índice kappa, que corrige el acuerdo observado por el que cabría esperar solo por ' +
    'azar. Esa corrección es su virtud y su trampa: cuando una categoría es muy prevalente, kappa puede resultar ' +
    'bajo aunque el porcentaje de acuerdo sea alto, porque el acuerdo esperado por azar ya era alto. Es la llamada ' +
    'paradoja del kappa, y por eso conviene reportar también el porcentaje de acuerdo bruto y las prevalencias. ' +
    'Con categorías ordenadas se usa kappa ponderado, que penaliza más los desacuerdos distantes que los contiguos.',

    'Para variables continuas se usa el coeficiente de correlación intraclase, que a diferencia de Pearson sí ' +
    'penaliza las diferencias sistemáticas. Hay que declarar cuál de sus formas se empleó, porque dan resultados ' +
    'distintos: de acuerdo absoluto o de consistencia, de medida única o de promedio, con efectos fijos o ' +
    'aleatorios. La convención de nomenclatura de Shrout y Fleiss, retomada por Koo y Li, es la que exigen las ' +
    'revistas.'
  ]},
  { t: 'tabla', head: ['Qué se compara', 'Índice', 'Interpretación habitual', 'Qué más hay que reportar'], rows: [
    ['Dos observadores, categorías nominales', 'Kappa de Cohen', '&lt;0,40 pobre · 0,40–0,60 moderado · 0,61–0,80 bueno · &gt;0,80 muy bueno',
     'Porcentaje de acuerdo bruto y prevalencia de cada categoría'],
    ['Dos observadores, categorías ordenadas', 'Kappa ponderado (lineal o cuadrático)', 'Misma escala',
     'Qué ponderación se usó: cambia el valor'],
    ['Más de dos observadores', 'Kappa de Fleiss', 'Misma escala', 'Número de observadores por sujeto'],
    ['Dos mediciones continuas del mismo método', 'CCI', '&lt;0,50 pobre · 0,50–0,75 moderado · 0,75–0,90 bueno · &gt;0,90 excelente',
     'La forma del CCI empleada y su IC 95 %'],
    ['Dos métodos distintos, variable continua', 'Bland-Altman', 'Sesgo medio y límites de concordancia',
     'Si los límites son clínicamente aceptables: eso no lo decide la estadística'],
    ['Prueba índice contra referencia', 'Sensibilidad, especificidad, VPP, VPN', 'Según el uso clínico previsto',
     'Prevalencia del contexto: los valores predictivos dependen de ella']
  ]},
  { t: 'pre', x:
    'irr::kappa2(cbind(obs1, obs2), weight = "squared")\n' +
    'psych::ICC(cbind(m1, m2))\n' +
    'blandr::blandr.display.and.draw(metodo_a, metodo_b)' },
  { t: 'ref', ids: ['koo', 'bland', 'altmanPrac'],
    nota: 'El módulo M08 desarrolla estas propiedades desde la perspectiva del instrumento; aquí interesa su cálculo y su reporte.' },

  { t: 'h3', x: 'Familia 5 · Tiempo hasta el evento' },
  { t: 'read', x: [
    'Cuando el desenlace no es si ocurrió sino cuándo ocurrió, y además algunos sujetos terminan el seguimiento sin ' +
    'haberlo presentado, ninguna de las familias anteriores sirve. Ese sujeto que sale del estudio vivo a los ocho ' +
    'meses no es un «no evento»: es un sujeto del que se sabe que no tuvo el evento durante ocho meses, y esa ' +
    'información parcial se llama censura. Tratarlo como no evento subestima el riesgo; excluirlo desperdicia ' +
    'información y sesga el resultado. El análisis de supervivencia existe para aprovechar esa información parcial.',

    'La curva de Kaplan-Meier estima la probabilidad de seguir libre del evento a lo largo del tiempo, recalculando ' +
    'el riesgo en cada momento en que ocurre un evento y retirando del denominador a los censurados. Se reporta con ' +
    'la tabla de sujetos en riesgo bajo el eje: sin ella, el lector no puede saber si la cola de la curva se apoya ' +
    'en trescientos pacientes o en cuatro. La prueba de log-rank compara dos o más curvas completas, dando el mismo ' +
    'peso a los eventos tempranos y tardíos; la variante de Peto-Prentice pondera los tempranos, y conviene ' +
    'declararla si se usa.',

    'El modelo de Cox lleva esto al terreno multivariado y entrega la razón de riesgos instantáneos. Su supuesto ' +
    'central es que esa razón se mantiene constante a lo largo del tiempo, y hay que verificarlo, no asumirlo: con ' +
    'los residuos de Schoenfeld o inspeccionando si las curvas se cruzan. Si las curvas se cruzan, el supuesto no ' +
    'se cumple y un HR único es una media engañosa de dos efectos opuestos; la salida es estratificar, incluir una ' +
    'interacción con el tiempo, o reportar la diferencia de supervivencia restringida media.'
  ]},
  { t: 'tabla', head: ['Qué se quiere', 'Procedimiento', 'Qué se reporta'], rows: [
    ['Describir la supervivencia de un grupo', 'Kaplan-Meier', 'Mediana de supervivencia con IC 95 % y supervivencia a tiempos fijos'],
    ['Comparar dos o más grupos', 'Log-rank', 'Curvas, valor p del log-rank y tabla de sujetos en riesgo'],
    ['Cuantificar el efecto ajustado', 'Regresión de Cox', 'HR con IC 95 % y verificación de riesgos proporcionales'],
    ['Riesgos proporcionales que no se cumplen', 'Cox estratificado o con interacción por tiempo', 'HR por periodo, o RMST'],
    ['Hay otra causa que impide el evento', 'Modelo de riesgos competidores (Fine-Gray)', 'Incidencia acumulada específica y sHR'],
    ['Comparar con una población de referencia', 'Supervivencia relativa', 'Exceso de mortalidad']
  ]},
  { t: 'box', k: 'warn', h: 'Riesgos competidores: cuando morir de otra cosa no es censura', x:
    'Si estudia tiempo hasta recaída oncológica y un paciente muere de infarto, tratarlo como censurado supone que ' +
    'habría tenido el mismo riesgo de recaída si hubiera seguido vivo, lo cual es falso: ya no puede recaer. Kaplan-Meier ' +
    'sobreestima la incidencia acumulada en esa situación. Cuando existe un evento que impide la ocurrencia del ' +
    'desenlace de interés, corresponde estimar la función de incidencia acumulada y modelar con Fine-Gray. Es un ' +
    'error frecuente en estudios de cohortes en adultos mayores, donde la mortalidad por otras causas es alta.' },
  { t: 'pre', x:
    'library(survival); library(survminer)\n' +
    'fit <- survfit(Surv(tiempo, evento) ~ grupo, data = d)\n' +
    'ggsurvplot(fit, risk.table = TRUE, conf.int = TRUE)\n' +
    'survdiff(Surv(tiempo, evento) ~ grupo, data = d)        # log-rank\n' +
    'cox <- coxph(Surv(tiempo, evento) ~ grupo + edad, data = d)\n' +
    'cox.zph(cox)                                            # riesgos proporcionales' },
  { t: 'ref', ids: ['taimachin', 'bioamigable', 'austinCompeting'],
    nota: 'Bioestadística amigable, capítulo 13, es el desarrollo en español más accesible de Kaplan-Meier y Cox.' },

  { t: 'box', k: 'case', h: 'Una regla que resuelve el 90 % de las dudas', x:
    'Pregúntese en este orden: ¿qué tipo de variable es el desenlace? (continua, dicotómica, categórica, conteo, ' +
    'tiempo hasta evento). ¿Cuántos grupos compara? ¿Los sujetos son los mismos en los grupos que compara? ¿El ' +
    'supuesto distribucional se sostiene? Esas cuatro respuestas determinan la prueba sin ambigüedad. Si después ' +
    'de responderlas sigue dudando, es casi siempre porque la pregunta de investigación no está bien definida, no ' +
    'porque falte conocimiento estadístico: vuelva al módulo M01.' }

]);
