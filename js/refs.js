/* ============================================================
   ACERVO BIBLIOGRÁFICO DE REFERENCIA
   Fuentes sobre las que se sostienen las lecturas de la herramienta.
   Cada entrada lleva autoría, edición, editorial, año y la ubicación
   concreta (capítulo/sección) que el estudiante debe consultar.
   ============================================================ */
window.REFS = {

  /* ---------- Epidemiología y diseño ---------- */
  rothman: { id: 'rothman',
    cita: 'Rothman KJ, Lash TL, VanderWeele TJ, Haneuse S. Modern Epidemiology. 4.ª ed. Filadelfia: Wolters Kluwer; 2021.',
    corto: 'Rothman, Modern Epidemiology, 4.ª ed., 2021',
    usos: 'Medidas de ocurrencia y de efecto, confusión, interacción, validez, sesgo de selección e información, diseños de muestreo dentro de cohortes.' },
  rothman3: { id: 'rothman3',
    cita: 'Rothman KJ, Greenland S, Lash TL. Modern Epidemiology. 3.ª ed. Filadelfia: Lippincott Williams & Wilkins; 2008.',
    corto: 'Rothman, Greenland y Lash, Modern Epidemiology, 3.ª ed., 2008',
    usos: 'Capítulos 4 a 9 (medidas, tipos de estudio, validez) y capítulo 32 (metaanálisis).' },
  szklo: { id: 'szklo',
    cita: 'Szklo M, Nieto FJ. Epidemiology: Beyond the Basics. 4.ª ed. Burlington: Jones & Bartlett Learning; 2018.',
    corto: 'Szklo y Nieto, Epidemiology: Beyond the Basics, 4.ª ed., 2018',
    usos: 'Capítulo 4 (sesgo de medición y de información), capítulos 5 a 7 (confusión, estratificación, interacción), capítulo 8 (modelos multivariados).' },
  gordis: { id: 'gordis',
    cita: 'Celentano DD, Szklo M. Gordis. Epidemiología. 6.ª ed. Barcelona: Elsevier; 2019.',
    corto: 'Celentano y Szklo, Gordis. Epidemiología, 6.ª ed., 2019',
    usos: 'Capítulos 6 a 12: estudios de cohortes, casos y controles, ensayos aleatorizados, estimación del riesgo y de la razón de momios.' },
  fletcher: { id: 'fletcher',
    cita: 'Fletcher RH, Fletcher SW, Fletcher GS. Epidemiología clínica. 5.ª ed. Barcelona: Wolters Kluwer; 2016.',
    corto: 'Fletcher, Epidemiología clínica, 5.ª ed.',
    usos: 'Anormalidad, riesgo, pronóstico, pruebas diagnósticas y tratamiento desde la perspectiva del clínico.' },
  hulley: { id: 'hulley',
    cita: 'Hulley SB, Cummings SR, Browner WS, Grady DG, Newman TB. Designing Clinical Research. 4.ª ed. Filadelfia: Lippincott Williams & Wilkins; 2013. (Ed. española: Diseño de investigaciones clínicas).',
    corto: 'Hulley et al., Designing Clinical Research, 4.ª ed., 2013',
    usos: 'Capítulo 1 (anatomía y fisiología de la investigación), capítulo 2 (concepción de la pregunta), capítulo 3 (sujetos de estudio), capítulo 4 (medición), capítulo 6 (estimación del tamaño de muestra), capítulos 7 a 11 (diseños).' },
  argimon: { id: 'argimon',
    cita: 'Argimon Pallás JM, Jiménez Villa J. Métodos de investigación clínica y epidemiológica. 5.ª ed. Barcelona: Elsevier; 2019.',
    corto: 'Argimon y Jiménez Villa, Métodos de investigación clínica y epidemiológica, 5.ª ed.',
    usos: 'Referencia en español para tipos de estudio, validez, muestreo, instrumentos y redacción del protocolo.' },
  woodward: { id: 'woodward',
    cita: 'Woodward M. Epidemiology: Study Design and Data Analysis. 3.ª ed. Boca Ratón: CRC Press; 2014.',
    corto: 'Woodward, Epidemiology: Study Design and Data Analysis, 3.ª ed., 2014',
    usos: 'Capítulo 8 completo: potencia y tamaño de muestra para medias, proporciones, razones de momios, riesgos relativos, estudios pareados y de conglomerados.' },
  koepsell: { id: 'koepsell',
    cita: 'Koepsell TD, Weiss NS. Epidemiologic Methods: Studying the Occurrence of Illness. 2.ª ed. Nueva York: Oxford University Press; 2015.',
    corto: 'Koepsell y Weiss, Epidemiologic Methods, 2.ª ed., 2015',
    usos: 'Muestreo de controles, estudios de casos y controles anidados, caso-cohorte y caso cruzado.' },
  bhopal: { id: 'bhopal',
    cita: 'Bhopal RS. Concepts of Epidemiology. 3.ª ed. Oxford: Oxford University Press; 2016.',
    corto: 'Bhopal, Concepts of Epidemiology, 3.ª ed., 2016',
    usos: 'Fundamentos conceptuales: causalidad, población, variación e interpretación de las medidas.' },
  parfrey: { id: 'parfrey',
    cita: 'Parfrey PS, Barrett BJ, editores. Clinical Epidemiology: Practice and Methods. 3.ª ed. Nueva York: Humana Press; 2021.',
    corto: 'Parfrey y Barrett, Clinical Epidemiology: Practice and Methods, 3.ª ed., 2021',
    usos: 'Protocolos, ensayos pragmáticos, estudios de cohortes con registros y análisis por intención de tratar.' },
  aschengrau: { id: 'aschengrau',
    cita: 'Aschengrau A, Seage GR. Essentials of Epidemiology in Public Health. 4.ª ed. Burlington: Jones & Bartlett Learning; 2020.',
    corto: 'Aschengrau y Seage, Essentials of Epidemiology in Public Health, 4.ª ed., 2020',
    usos: 'Introducción a diseños, medidas y fuentes de error para cursos de pregrado.' },

  /* ---------- Causalidad ---------- */
  hernan: { id: 'hernan',
    cita: 'Hernán MA, Robins JM. Causal Inference: What If. Boca Ratón: Chapman & Hall/CRC; 2020.',
    corto: 'Hernán y Robins, Causal Inference: What If, 2020',
    usos: 'Capítulos 1 a 3 (efecto causal, intercambiabilidad, condiciones de identificación), capítulos 6 y 7 (grafos y confusión), capítulo 8 (sesgo de selección), capítulo 9 (error de medición).' },
  greenlandDag: { id: 'greenlandDag', pmid: '9888278',
    cita: 'Greenland S, Pearl J, Robins JM. Causal diagrams for epidemiologic research. Epidemiology. 1999;10(1):37-48.',
    corto: 'Greenland, Pearl y Robins, Epidemiology 1999',
    usos: 'Artículo fundacional del uso de grafos acíclicos dirigidos en epidemiología.' },
  textorDagitty: { id: 'textorDagitty', pmid: '28089956',
    cita: 'Textor J, van der Zander B, Gilthorpe MS, Liskiewicz M, Ellison GT. Robust causal inference using directed acyclic graphs: the R package "dagitty". Int J Epidemiol. 2016;45(6):1887-1894.',
    corto: 'Textor et al., Int J Epidemiol 2016',
    usos: 'Algoritmos de identificación de conjuntos de ajuste implementados en dagitty; base del comportamiento del editor de DAG de esta herramienta.' },
  vanderweele: { id: 'vanderweele', pmid: '30840181',
    cita: 'VanderWeele TJ. Principles of confounder selection. Eur J Epidemiol. 2019;34(2):211-219.',
    corto: 'VanderWeele, Eur J Epidemiol 2019',
    usos: 'Criterio de desconfusión previa al desenlace y por qué no se ajusta por mediadores ni por variables posteriores a la exposición.' },
  hernanSelection: { id: 'hernanSelection', pmid: '15308962',
    cita: 'Hernán MA, Hernández-Díaz S, Robins JM. A structural approach to selection bias. Epidemiology. 2004;15(5):615-625.',
    corto: 'Hernán, Hernández-Díaz y Robins, Epidemiology 2004',
    usos: 'Sesgo de selección y de colisionador expresado en grafos.' },
  mansournia: { id: 'mansournia', pmid: '27748683',
    cita: 'Mansournia MA, Higgins JPT, Sterne JAC, Hernán MA. Biases in randomized trials: a conversation between trialists and epidemiologists. Epidemiology. 2017;28(1):54-59.',
    corto: 'Mansournia et al., Epidemiology 2017',
    usos: 'Traducción entre el vocabulario de sesgos de los ensayistas y el de los epidemiólogos.' },
  pearce: { id: 'pearce', pmid: '28204514',
    cita: 'Pearce N, Lawlor DA. Causal inference—so much more than statistics. Int J Epidemiol. 2016;45(6):1895-1903.',
    corto: 'Pearce y Lawlor, Int J Epidemiol 2016',
    usos: 'Límites del ajuste estadístico y papel del conocimiento sustantivo en la inferencia causal.' },
  hill: { id: 'hill',
    cita: 'Hill AB. The environment and disease: association or causation? Proc R Soc Med. 1965;58(5):295-300.',
    corto: 'Hill, Proc R Soc Med 1965',
    usos: 'Los nueve puntos de vista de Hill sobre el paso de asociación a causalidad.' },

  /* ---------- Tamaño de muestra ---------- */
  lwanga: { id: 'lwanga',
    cita: 'Lwanga SK, Lemeshow S. Sample Size Determination in Health Studies: A Practical Manual. Ginebra: Organización Mundial de la Salud; 1991.',
    corto: 'Lwanga y Lemeshow, OMS, 1991',
    usos: 'Manual de la OMS: estimación de una proporción (§1), de una media (§2), prueba de hipótesis para una y dos proporciones (§3 y §5), estudios de casos y controles (§7) y de cohortes (§8).' },
  fleiss: { id: 'fleiss',
    cita: 'Fleiss JL, Levin B, Paik MC. Statistical Methods for Rates and Proportions. 3.ª ed. Hoboken: John Wiley & Sons; 2003.',
    corto: 'Fleiss, Levin y Paik, 3.ª ed., 2003',
    usos: 'Capítulo 4: comparación de dos proporciones independientes y corrección por continuidad del tamaño de muestra.' },
  schlesselman: { id: 'schlesselman',
    cita: 'Schlesselman JJ. Case-Control Studies: Design, Conduct, Analysis. Nueva York: Oxford University Press; 1982.',
    corto: 'Schlesselman, Case-Control Studies, 1982',
    usos: 'Capítulo 6 (p. 144-170): tamaño de muestra para razones de momios con razón variable de controles por caso y con apareamiento.' },
  buderer: { id: 'buderer', pmid: '8870764',
    cita: 'Buderer NMF. Statistical methodology: I. Incorporating the prevalence of disease into the sample size calculation for sensitivity and specificity. Acad Emerg Med. 1996;3(9):895-900.',
    corto: 'Buderer, Acad Emerg Med 1996',
    usos: 'Tamaño de muestra para estudios de exactitud diagnóstica incorporando la prevalencia.' },
  hanley: { id: 'hanley', pmid: '7063747',
    cita: 'Hanley JA, McNeil BJ. The meaning and use of the area under a receiver operating characteristic (ROC) curve. Radiology. 1982;143(1):29-36.',
    corto: 'Hanley y McNeil, Radiology 1982',
    usos: 'Varianza del área bajo la curva ROC y su uso para dimensionar estudios diagnósticos.' },
  obuchowski: { id: 'obuchowski', pmid: '9871953',
    cita: 'Obuchowski NA. Sample size calculations in studies of test accuracy. Stat Methods Med Res. 1998;7(4):371-392.',
    corto: 'Obuchowski, Stat Methods Med Res 1998',
    usos: 'Tamaño de muestra para comparar áreas bajo la curva y para diseños con lectores múltiples.' },
  schoenfeld: { id: 'schoenfeld', pmid: '6354290',
    cita: 'Schoenfeld DA. Sample-size formula for the proportional-hazards regression model. Biometrics. 1983;39(2):499-503.',
    corto: 'Schoenfeld, Biometrics 1983',
    usos: 'Número de eventos requerido para contrastar una razón de riesgos instantáneos en el modelo de Cox.' },
  freedman: { id: 'freedman', pmid: '7187087',
    cita: 'Freedman LS. Tables of the number of patients required in clinical trials using the logrank test. Stat Med. 1982;1(2):121-129.',
    corto: 'Freedman, Stat Med 1982',
    usos: 'Número de eventos y de pacientes para la prueba de rangos logarítmicos.' },
  donnerKlar: { id: 'donnerKlar',
    cita: 'Donner A, Klar N. Design and Analysis of Cluster Randomization Trials in Health Research. Londres: Arnold; 2000.',
    corto: 'Donner y Klar, 2000',
    usos: 'Capítulo 5: efecto de diseño, coeficiente de correlación intraconglomerado y número de conglomerados.' },
  hemming: { id: 'hemming', pmid: '25662947',
    cita: 'Hemming K, Haines TP, Chilton PJ, Girling AJ, Lilford RJ. The stepped wedge cluster randomised trial: rationale, design, analysis, and reporting. BMJ. 2015;350:h391.',
    corto: 'Hemming et al., BMJ 2015',
    usos: 'Diseño y dimensionamiento de ensayos escalonados por conglomerados.' },
  donnerEliasziw: { id: 'donnerEliasziw', pmid: '1410963',
    cita: 'Donner A, Eliasziw M. A goodness-of-fit approach to inference procedures for the kappa statistic: confidence interval construction, significance-testing and sample size estimation. Stat Med. 1992;11(11):1511-1519.',
    corto: 'Donner y Eliasziw, Stat Med 1992',
    usos: 'Tamaño de muestra para estudios de concordancia con el estadístico kappa.' },
  shoukri: { id: 'shoukri',
    cita: 'Shoukri MM, Asyali MH, Donner A. Sample size requirements for the design of reliability study: review and new results. Stat Methods Med Res. 2004;13(4):251-271.',
    corto: 'Shoukri, Asyali y Donner, 2004',
    usos: 'Tamaño de muestra para estudios de fiabilidad con coeficiente de correlación intraclase.' },
  peduzzi: { id: 'peduzzi', pmid: '8970487',
    cita: 'Peduzzi P, Concato J, Kemper E, Holford TR, Feinstein AR. A simulation study of the number of events per variable in logistic regression analysis. J Clin Epidemiol. 1996;49(12):1373-1379.',
    corto: 'Peduzzi et al., J Clin Epidemiol 1996',
    usos: 'Regla de diez eventos por variable en regresión logística.' },
  vittinghoff: { id: 'vittinghoff', pmid: '17182981',
    cita: 'Vittinghoff E, McCulloch CE. Relaxing the rule of ten events per variable in logistic and Cox regression. Am J Epidemiol. 2007;165(6):710-718.',
    corto: 'Vittinghoff y McCulloch, Am J Epidemiol 2007',
    usos: 'Condiciones en las que entre cinco y nueve eventos por variable resultan admisibles.' },
  riley: { id: 'riley', pmid: '30357870',
    cita: 'Riley RD, Snell KIE, Ensor J, Burke DL, Harrell FE, Moons KGM, Collins GS. Minimum sample size for developing a multivariable prediction model: Part II — binary and time-to-event outcomes. Stat Med. 2019;38(7):1276-1296.',
    corto: 'Riley et al., Stat Med 2019',
    usos: 'Criterios de tamaño mínimo para desarrollar modelos de predicción (sobreajuste, encogimiento, precisión del riesgo medio).' },
  green: { id: 'green',
    cita: 'Green SB. How many subjects does it take to do a regression analysis? Multivariate Behav Res. 1991;26(3):499-510.',
    corto: 'Green, Multivariate Behav Res 1991',
    usos: 'Reglas N ≥ 50 + 8m y N ≥ 104 + m para regresión lineal múltiple.' },
  cochranSamp: { id: 'cochranSamp',
    cita: 'Cochran WG. Sampling Techniques. 3.ª ed. Nueva York: John Wiley & Sons; 1977.',
    corto: 'Cochran, Sampling Techniques, 3.ª ed., 1977',
    usos: 'Capítulo 4 (p. 72-78): tamaño de muestra para proporciones y corrección por población finita.' },
  julious: { id: 'julious',
    cita: 'Julious SA. Sample Sizes for Clinical Trials. Boca Ratón: Chapman & Hall/CRC; 2010.',
    corto: 'Julious, Sample Sizes for Clinical Trials, 2010',
    usos: 'Capítulos 3 a 5 (superioridad), capítulo 6 (equivalencia) y capítulo 7 (no inferioridad).' },
  chow: { id: 'chow',
    cita: 'Chow SC, Shao J, Wang H, Lokhnygina Y. Sample Size Calculations in Clinical Research. 3.ª ed. Boca Ratón: Chapman & Hall/CRC; 2017.',
    corto: 'Chow et al., Sample Size Calculations in Clinical Research, 3.ª ed., 2017',
    usos: 'Compendio de fórmulas por tipo de hipótesis: igualdad, superioridad, no inferioridad y equivalencia; diseños cruzados y por conglomerados.' },
  machin: { id: 'machin',
    cita: 'Machin D, Campbell MJ, Tan SB, Tan SH. Sample Sizes for Clinical, Laboratory and Epidemiology Studies. 4.ª ed. Hoboken: Wiley-Blackwell; 2018.',
    corto: 'Machin et al., 4.ª ed., 2018',
    usos: 'Tablas y fórmulas por escenario, incluidos desenlaces ordinales, de conteo y de supervivencia.' },
  kelley: { id: 'kelley', pmid: '14596493',
    cita: 'Kelley K, Maxwell SE. Sample size for multiple regression: obtaining regression coefficients that are accurate, not simply significant. Psychol Methods. 2003;8(3):305-321.',
    corto: 'Kelley y Maxwell, Psychol Methods 2003',
    usos: 'Dimensionamiento orientado a la precisión del coeficiente y no solo a la significación.' },
  bland: { id: 'bland', pmid: '2868172',
    cita: 'Bland JM, Altman DG. Statistical methods for assessing agreement between two methods of clinical measurement. Lancet. 1986;1(8476):307-310.',
    corto: 'Bland y Altman, Lancet 1986',
    usos: 'Límites de concordancia; base de los estudios de comparación de métodos de medición.' },
  rileyRoutine: { id: 'rileyRoutine', pmid: '32188600',
    cita: 'Riley RD, Ensor J, Snell KIE, et al. Calculating the sample size required for developing a clinical prediction model. BMJ. 2020;368:m441.',
    corto: 'Riley et al., BMJ 2020',
    usos: 'Versión aplicada de los criterios de tamaño mínimo para modelos de predicción.' },

  /* ---------- Estadística y análisis ---------- */
  altman: { id: 'altman',
    cita: 'Altman DG. Practical Statistics for Medical Research. Londres: Chapman & Hall; 1991.',
    corto: 'Altman, Practical Statistics for Medical Research, 1991',
    usos: 'Elección de pruebas, supuestos, presentación de resultados y errores frecuentes en artículos médicos.' },
  harrell: { id: 'harrell',
    cita: 'Harrell FE. Regression Modeling Strategies. 2.ª ed. Cham: Springer; 2015.',
    corto: 'Harrell, Regression Modeling Strategies, 2.ª ed., 2015',
    usos: 'Especificación de modelos, no linealidad con splines, por qué no usar selección automática de variables, validación interna.' },
  hosmer: { id: 'hosmer',
    cita: 'Hosmer DW, Lemeshow S, Sturdivant RX. Applied Logistic Regression. 3.ª ed. Hoboken: John Wiley & Sons; 2013.',
    corto: 'Hosmer, Lemeshow y Sturdivant, 3.ª ed., 2013',
    usos: 'Construcción, diagnóstico y evaluación del modelo logístico.' },
  jewell: { id: 'jewell',
    cita: 'Jewell NP. Statistics for Epidemiology. Boca Ratón: Chapman & Hall/CRC; 2003.',
    corto: 'Jewell, Statistics for Epidemiology, 2003',
    usos: 'Tablas de contingencia, estratificación, Mantel-Haenszel y modelos para datos epidemiológicos.' },
  newman: { id: 'newman',
    cita: 'Newman SC. Biostatistical Methods in Epidemiology. Nueva York: John Wiley & Sons; 2001.',
    corto: 'Newman, Biostatistical Methods in Epidemiology, 2001',
    usos: 'Métodos exactos y asintóticos para medidas de asociación y estimación estratificada.' },
  wassertheil: { id: 'wassertheil',
    cita: 'Wassertheil-Smoller S, Smoller J. Biostatistics and Epidemiology: A Primer for Health and Biomedical Professionals. 4.ª ed. Nueva York: Springer; 2015.',
    corto: 'Wassertheil-Smoller y Smoller, 4.ª ed., 2015',
    usos: 'Puente accesible entre bioestadística y epidemiología para clases introductorias.' },
  twisk: { id: 'twisk',
    cita: 'Twisk JWR. Applied Longitudinal Data Analysis for Epidemiology: A Practical Guide. 2.ª ed. Cambridge: Cambridge University Press; 2013.',
    corto: 'Twisk, Applied Longitudinal Data Analysis, 2.ª ed., 2013',
    usos: 'Medidas repetidas, modelos mixtos y ecuaciones de estimación generalizadas.' },
  rubin: { id: 'rubin',
    cita: 'Little RJA, Rubin DB. Statistical Analysis with Missing Data. 3.ª ed. Hoboken: John Wiley & Sons; 2019.',
    corto: 'Little y Rubin, 3.ª ed., 2019',
    usos: 'Mecanismos de pérdida de datos e imputación múltiple.' },
  sterneMissing: { id: 'sterneMissing', pmid: '19564179',
    cita: 'Sterne JAC, White IR, Carlin JB, et al. Multiple imputation for missing data in epidemiological and clinical research: potential and pitfalls. BMJ. 2009;338:b2393.',
    corto: 'Sterne et al., BMJ 2009',
    usos: 'Cuándo y cómo imputar; qué reportar sobre datos faltantes.' },
  wassersteinP: { id: 'wassersteinP',
    cita: 'Wasserstein RL, Lazar NA. The ASA statement on p-values: context, process, and purpose. Am Stat. 2016;70(2):129-133.',
    corto: 'Wasserstein y Lazar, Am Stat 2016',
    usos: 'Qué dice y qué no dice un valor p; por qué el intervalo de confianza es la unidad de reporte.' },
  greenlandP: { id: 'greenlandP', pmid: '27209009',
    cita: 'Greenland S, Senn SJ, Rothman KJ, et al. Statistical tests, P values, confidence intervals, and power: a guide to misinterpretations. Eur J Epidemiol. 2016;31(4):337-350.',
    corto: 'Greenland et al., Eur J Epidemiol 2016',
    usos: 'Catálogo de veinticinco malinterpretaciones del valor p, el intervalo de confianza y la potencia.' },
  mukaka: { id: 'mukaka', pmid: '23638278',
    cita: 'Mukaka MM. Statistical interpretation of correlation coefficient in medical research. Malawi Med J. 2012;24(3):69-71.',
    corto: 'Mukaka, Malawi Med J 2012',
    usos: 'Interpretación y abuso del coeficiente de correlación en investigación médica.' },
  cohen: { id: 'cohen',
    cita: 'Cohen J. Statistical Power Analysis for the Behavioral Sciences. 2.ª ed. Hillsdale: Lawrence Erlbaum; 1988.',
    corto: 'Cohen, Statistical Power Analysis, 2.ª ed., 1988',
    usos: 'Definición de los tamaños de efecto d, f², q y w y sus convenciones de magnitud.' },
  koo: { id: 'koo', pmid: '27330520',
    cita: 'Koo TK, Li MY. A guideline of selecting and reporting intraclass correlation coefficients for reliability research. J Chiropr Med. 2016;15(2):155-163.',
    corto: 'Koo y Li, J Chiropr Med 2016',
    usos: 'Elección del modelo de coeficiente de correlación intraclase y umbrales de interpretación.' },
  landis: { id: 'landis', pmid: '843571',
    cita: 'Landis JR, Koch GG. The measurement of observer agreement for categorical data. Biometrics. 1977;33(1):159-174.',
    corto: 'Landis y Koch, Biometrics 1977',
    usos: 'Escala convencional de interpretación del kappa.' },

  /* ---------- Medición e instrumentos ---------- */
  streiner: { id: 'streiner',
    cita: 'Streiner DL, Norman GR, Cairney J. Health Measurement Scales: A Practical Guide to Their Development and Use. 5.ª ed. Oxford: Oxford University Press; 2015.',
    corto: 'Streiner, Norman y Cairney, 5.ª ed., 2015',
    usos: 'Construcción de escalas, fiabilidad, validez, sensibilidad al cambio y errores en el uso del alfa de Cronbach.' },
  mokkink: { id: 'mokkink', pmid: '20494804',
    cita: 'Mokkink LB, Terwee CB, Patrick DL, et al. The COSMIN study reached international consensus on taxonomy, terminology, and definitions of measurement properties for health-related patient-reported outcomes. J Clin Epidemiol. 2010;63(7):737-745.',
    corto: 'Mokkink et al., J Clin Epidemiol 2010',
    usos: 'Taxonomía COSMIN de las propiedades de medición que debe declarar quien usa un instrumento.' },
  prinsen: { id: 'prinsen', pmid: '29435801',
    cita: 'Prinsen CAC, Mokkink LB, Bouter LM, et al. COSMIN guideline for systematic reviews of patient-reported outcome measures. Qual Life Res. 2018;27(5):1147-1157.',
    corto: 'Prinsen et al., Qual Life Res 2018',
    usos: 'Criterios para juzgar la calidad de la evidencia psicométrica de un instrumento antes de adoptarlo.' },
  kroenke: { id: 'kroenke', pmid: '11556941',
    cita: 'Kroenke K, Spitzer RL, Williams JBW. The PHQ-9: validity of a brief depression severity measure. J Gen Intern Med. 2001;16(9):606-613.',
    corto: 'Kroenke, Spitzer y Williams, J Gen Intern Med 2001',
    usos: 'Validación original del PHQ-9 y sus puntos de corte de gravedad.' },
  spitzer: { id: 'spitzer', pmid: '16717171',
    cita: 'Spitzer RL, Kroenke K, Williams JBW, Löwe B. A brief measure for assessing generalized anxiety disorder: the GAD-7. Arch Intern Med. 2006;166(10):1092-1097.',
    corto: 'Spitzer et al., Arch Intern Med 2006',
    usos: 'Validación original del GAD-7.' },
  beaton: { id: 'beaton', pmid: '11124735',
    cita: 'Beaton DE, Bombardier C, Guillemin F, Ferraz MB. Guidelines for the process of cross-cultural adaptation of self-report measures. Spine. 2000;25(24):3186-3191.',
    corto: 'Beaton et al., Spine 2000',
    usos: 'Las seis etapas de la adaptación transcultural de un instrumento.' },
  bammann: { id: 'bammann',
    cita: 'Bammann K, Lissner L, Pigeot I, Ahrens W, editores. Instruments for Health Surveys in Children and Adolescents. Cham: Springer; 2019.',
    corto: 'Bammann et al., 2019',
    usos: 'Catálogo razonado de instrumentos para encuestas de salud en población pediátrica.' },

  /* ---------- Guías de reporte ---------- */
  strobe: { id: 'strobe', pmid: '18064739',
    cita: 'von Elm E, Altman DG, Egger M, Pocock SJ, Gøtzsche PC, Vandenbroucke JP. The Strengthening the Reporting of Observational Studies in Epidemiology (STROBE) statement: guidelines for reporting observational studies. Lancet. 2007;370(9596):1453-1457.',
    corto: 'von Elm et al., STROBE, Lancet 2007',
    usos: 'Lista de veintidós puntos para reportar estudios observacionales.' },
  strobeExp: { id: 'strobeExp', pmid: '17941715',
    cita: 'Vandenbroucke JP, von Elm E, Altman DG, et al. Strengthening the Reporting of Observational Studies in Epidemiology (STROBE): explanation and elaboration. PLoS Med. 2007;4(10):e297.',
    corto: 'Vandenbroucke et al., PLoS Med 2007',
    usos: 'Documento de explicación y elaboración de STROBE, con ejemplos de redacción punto por punto.' },
  consort: { id: 'consort', pmid: '40228833',
    cita: 'Hopewell S, Chan AW, Collins GS, et al. CONSORT 2025 statement: updated guideline for reporting randomised trials. BMJ. 2025;389:e081123.',
    corto: 'CONSORT 2025, BMJ',
    usos: 'Lista actualizada para reportar ensayos aleatorizados y diagrama de flujo de participantes.' },
  spirit: { id: 'spirit', pmid: '40294953',
    cita: 'Chan AW, Boutron I, Hopewell S, et al. SPIRIT 2025 statement: updated guideline for protocols of randomised trials. BMJ. 2025;389:e081477.',
    corto: 'SPIRIT 2025, BMJ',
    usos: 'Contenido mínimo del protocolo de un ensayo aleatorizado.' },
  prisma: { id: 'prisma', pmid: '33782057',
    cita: 'Page MJ, McKenzie JE, Bossuyt PM, et al. The PRISMA 2020 statement: an updated guideline for reporting systematic reviews. BMJ. 2021;372:n71.',
    corto: 'PRISMA 2020, BMJ',
    usos: 'Reporte de revisiones sistemáticas y metaanálisis.' },
  stard: { id: 'stard', pmid: '26511519',
    cita: 'Bossuyt PM, Reitsma JB, Bruns DE, et al. STARD 2015: an updated list of essential items for reporting diagnostic accuracy studies. BMJ. 2015;351:h5527.',
    corto: 'STARD 2015, BMJ',
    usos: 'Reporte de estudios de exactitud diagnóstica.' },
  tripod: { id: 'tripod', pmid: '38626948',
    cita: 'Collins GS, Moons KGM, Dhiman P, et al. TRIPOD+AI statement: updated guidance for reporting clinical prediction models. BMJ. 2024;385:e078378.',
    corto: 'TRIPOD+AI, BMJ 2024',
    usos: 'Reporte de modelos de predicción clínica, incluidos los basados en aprendizaje automático.' },
  care: { id: 'care', pmid: '24228906',
    cita: 'Gagnier JJ, Kienle G, Altman DG, Moher D, Sox H, Riley D. The CARE guidelines: consensus-based clinical case reporting guideline development. J Med Case Rep. 2013;7:223.',
    corto: 'CARE, J Med Case Rep 2013',
    usos: 'Reporte de casos clínicos y series de casos.' },
  coreq: { id: 'coreq', pmid: '17872937',
    cita: 'Tong A, Sainsbury P, Craig J. Consolidated criteria for reporting qualitative research (COREQ): a 32-item checklist for interviews and focus groups. Int J Qual Health Care. 2007;19(6):349-357.',
    corto: 'COREQ, Int J Qual Health Care 2007',
    usos: 'Reporte de investigación cualitativa por entrevistas y grupos focales.' },
  record: { id: 'record', pmid: '26440803',
    cita: 'Benchimol EI, Smeeth L, Guttmann A, et al. The REporting of studies Conducted using Observational Routinely-collected health Data (RECORD) statement. PLoS Med. 2015;12(10):e1001885.',
    corto: 'RECORD, PLoS Med 2015',
    usos: 'Reporte de estudios con datos sanitarios de recolección rutinaria.' },
  sager: { id: 'sager', pmid: '31462531',
    cita: 'Sterne JAC, Savović J, Page MJ, et al. RoB 2: a revised tool for assessing risk of bias in randomised trials. BMJ. 2019;366:l4898.',
    corto: 'RoB 2, BMJ 2019',
    usos: 'Evaluación del riesgo de sesgo en ensayos aleatorizados por dominios y por desenlace.' },
  robins: { id: 'robins', pmid: '27733354',
    cita: 'Sterne JAC, Hernán MA, Reeves BC, et al. ROBINS-I: a tool for assessing risk of bias in non-randomised studies of interventions. BMJ. 2016;355:i4919.',
    corto: 'ROBINS-I, BMJ 2016',
    usos: 'Riesgo de sesgo en estudios no aleatorizados de intervenciones, con el ensayo objetivo como referente.' },
  quadas: { id: 'quadas', pmid: '22007046',
    cita: 'Whiting PF, Rutjes AWS, Westwood ME, et al. QUADAS-2: a revised tool for the quality assessment of diagnostic accuracy studies. Ann Intern Med. 2011;155(8):529-536.',
    corto: 'QUADAS-2, Ann Intern Med 2011',
    usos: 'Riesgo de sesgo y aplicabilidad en estudios de exactitud diagnóstica.' },
  newcastle: { id: 'newcastle',
    cita: 'Wells GA, Shea B, O’Connell D, et al. The Newcastle-Ottawa Scale (NOS) for assessing the quality of nonrandomised studies in meta-analyses. Ottawa: Ottawa Hospital Research Institute; 2000.',
    corto: 'Escala de Newcastle-Ottawa',
    usos: 'Evaluación de calidad de estudios de cohortes y de casos y controles por estrellas.' },
  icmje: { id: 'icmje',
    cita: 'International Committee of Medical Journal Editors. Recommendations for the Conduct, Reporting, Editing, and Publication of Scholarly Work in Medical Journals. Actualización 2025.',
    corto: 'Recomendaciones del ICMJE',
    usos: 'Los cuatro criterios de autoría, conflictos de interés, registro de ensayos y publicación redundante.' },
  credit: { id: 'credit',
    cita: 'Brand A, Allen L, Altman M, Hlava M, Scott J. Beyond authorship: attribution, contribution, collaboration, and credit. Learn Publ. 2015;28(2):151-155.',
    corto: 'Brand et al., Learn Publ 2015',
    usos: 'Taxonomía CRediT de catorce funciones de contribución.' },
  helsinki: { id: 'helsinki',
    cita: 'World Medical Association. Declaration of Helsinki: ethical principles for medical research involving human subjects. Revisión de 2024.',
    corto: 'Declaración de Helsinki, revisión 2024',
    usos: 'Principios éticos de la investigación con seres humanos; base de la declaración ética en Métodos.' },

  /* ---------- Redacción científica ---------- */
  thomas: { id: 'thomas',
    cita: 'Thomas CG. Research Methodology and Scientific Writing. 2.ª ed. Cham: Springer; 2021.',
    corto: 'Thomas, Research Methodology and Scientific Writing, 2.ª ed., 2021',
    usos: 'Capítulos 10 a 14: estructura del artículo, redacción de cada sección, tablas y figuras, referencias.' },
  alley: { id: 'alley',
    cita: 'Alley M. The Craft of Scientific Writing. 4.ª ed. Nueva York: Springer; 2018.',
    corto: 'Alley, The Craft of Scientific Writing, 4.ª ed., 2018',
    usos: 'Estructura de la oración científica, énfasis, precisión y economía del lenguaje.' },
  mishra: { id: 'mishra',
    cita: 'Mishra D, Shah D, editores. The Art and Science of Writing a Scientific Paper. Nueva Delhi: Jaypee; 2023.',
    corto: 'Mishra y Shah, 2023',
    usos: 'Guía sección por sección con ejemplos de redacción biomédica.' },
  rogers: { id: 'rogers',
    cita: 'Rogers SM. Mastering Scientific and Medical Writing: A Self-Help Guide. 2.ª ed. Berlín: Springer; 2014.',
    corto: 'Rogers, Mastering Scientific and Medical Writing, 2.ª ed., 2014',
    usos: 'Problemas frecuentes de estilo, voz y tiempo verbal en manuscritos médicos.' },
  joubert: { id: 'joubert',
    cita: 'Joubert PH, Rogers SM. Strategic Scientific and Medical Writing: The Road to Success. Berlín: Springer; 2015.',
    corto: 'Joubert y Rogers, 2015',
    usos: 'Planificación del manuscrito y de la comunicación con la revista.' },
  kalpana: { id: 'kalpana',
    cita: 'Kalpana S, Kanimozhi K. Scientific Writing Handbook. 2025.',
    corto: 'Kalpana y Kanimozhi, Scientific Writing Handbook, 2025',
    usos: 'Manual de apoyo para talleres de redacción científica.' },
  hanChatgpt: { id: 'hanChatgpt',
    cita: 'Han J, Qiu W, Lichtfouse E. ChatGPT in Scientific Research and Writing: A Beginner’s Guide. Cham: Springer; 2024.',
    corto: 'Han, Qiu y Lichtfouse, 2024',
    usos: 'Usos admisibles e inadmisibles de modelos de lenguaje en la escritura académica y su declaración.' }
};

/* ============================================================
   CITAS Y REFERENCIAS EN ESTILO AMA (11.ª ed.)
   Las citas aparecen en el texto como volados numéricos, numerados
   por orden de aparición dentro del módulo; al cierre de cada módulo
   se imprime la lista "Referencias" con la cita completa.
   ============================================================ */

window.REFCTX = { order: [], idx: {}, lit: {} };

window.refReset = function () { window.REFCTX = { order: [], idx: {}, lit: {} }; };

/* De una cita literal (las calculadoras la traen completa) deduce un rótulo breve */
function cortoDe(cita) {
  var txt = String(cita || '');
  var apellido = (txt.match(/^([A-ZÁÉÍÓÚÑ][\wÁÉÍÓÚÑáéíóúñ'’-]+)/) || [, ''])[1];
  var anio = (txt.match(/\b(19|20)\d{2}\b/) || [''])[0];
  var varios = /^[^.]*,\s/.test(txt);
  return (apellido || 'Fuente') + (varios ? ' et al' : '') + (anio ? ', ' + anio : '');
}

/* Acepta una clave del acervo o una cita literal ya redactada en AMA */
function claveDe(x) {
  if (!x) return '';
  if (window.REFS[x]) return x;
  var k = 'lit:' + x;
  if (!window.REFCTX.lit[k]) window.REFCTX.lit[k] = { id: k, cita: String(x), corto: cortoDe(x) };
  return k;
}

function entradaDe(k) { return window.REFS[k] || window.REFCTX.lit[k] || null; }

/* Número de la referencia en este módulo, asignándolo si es la primera vez */
window.refNum = function (x) {
  var k = claveDe(x);
  if (!k) return 0;
  var c = window.REFCTX;
  if (!c.idx[k]) { c.order.push(k); c.idx[k] = c.order.length; }
  return c.idx[k];
};

/* Volado numérico suelto, para citar dentro de una frase: window.cita('rothman') */
window.cita = function (ids) {
  var ns = (Array.isArray(ids) ? ids : [ids]).map(function (x) {
    var n = window.refNum(x); if (!n) return '';
    var e = entradaDe(claveDe(x));
    return '<a class="cnum" href="#" data-cite="' + n + '" title="' + T.esc(e.cita) + '">' + n + '</a>';
  }).filter(Boolean).join('<span class="cnum-sep">,</span>');
  return ns ? '<sup class="cites">' + ns + '</sup>' : '';
};

/* Línea de fuente al pie de una lectura: volado + rótulo breve */
window.ref = function (ids, nota) {
  var lista = (Array.isArray(ids) ? ids : [ids]).filter(Boolean).map(function (x) {
    var n = window.refNum(x); if (!n) return '';
    var e = entradaDe(claveDe(x));
    return '<a class="cite" href="#" data-cite="' + n + '" title="' + T.esc(e.cita) + '">' +
      '<sup>' + n + '</sup>' + T.esc(e.corto) + '</a>';
  }).filter(Boolean).join('<span class="cite-sep">·</span>');
  if (!lista && !nota) return '';
  return '<div class="srcline">' +
    '<b>Fuente</b> ' + lista +
    (nota ? ' <span class="tiny">' + T.esc(nota) + '</span>' : '') + '</div>';
};

/* Lista "Referencias" del módulo, en orden de aparición y formato AMA */
window.refListHTML = function () {
  var c = window.REFCTX;
  if (!c.order.length) {
    return '<li class="tiny" style="list-style:none;margin-left:-18px">' +
      'Este módulo no cita fuentes externas.</li>';
  }
  return c.order.map(function (k, i) {
    var e = entradaDe(k); if (!e) return '';
    var usos = e.usos ? '<span class="ama-usos">' + T.esc(e.usos) + '</span>' : '';
    return '<li id="ama-' + (i + 1) + '">' + T.esc(e.cita) + usos + '</li>';
  }).join('');
};

/* Bloque completo de cierre de módulo */
window.refSection = function () {
  return '<hr class="hr-g">' +
    '<section class="refsec">' +
    '<h2 class="h2" id="referencias">Referencias</h2>' +
    '<p class="small">Estilo AMA (<i>AMA Manual of Style</i>, 11.ª ed.). La numeración sigue el orden ' +
    'de aparición dentro de este módulo; el volado del texto conduce a la entrada completa.</p>' +
    '<ol class="ama" id="amaList">' + window.refListHTML() + '</ol>' +
    '</section>';
};

/* ============================================================
   RECUADRO «REFERENCIAS RECOMENDADAS»
   Esquina superior derecha de cada módulo. Los artículos llevan
   enlace a su registro en PubMed (PMID verificado) o a su DOI.
   ============================================================ */

window.refEnlace = function (e) {
  if (!e) return '';
  if (e.pmid) return 'https://pubmed.ncbi.nlm.nih.gov/' + e.pmid + '/';
  if (e.doi) return 'https://doi.org/' + e.doi;
  return '';
};

/* Selección: la del módulo si la declara; si no, las primeras citadas,
   poniendo delante los libros y detrás los artículos con enlace */
window.refRecomendadas = function (mod, max) {
  max = max || 8;
  var claves = (mod && mod.recomendadas) || null;
  if (!claves) {
    var c = window.REFCTX, libros = [], arts = [];
    for (var i = 0; i < c.order.length; i++) {
      var k = c.order[i], e = window.REFS[k];
      if (!e) continue;
      (e.pmid || e.doi ? arts : libros).push(k);
    }
    claves = libros.slice(0, Math.ceil(max / 2)).concat(arts.slice(0, max - Math.min(libros.length, Math.ceil(max / 2))));
  }
  claves = claves.filter(function (k) { return window.REFS[k]; }).slice(0, max);
  if (!claves.length) return '';

  var conEnlace = 0;
  var items = claves.map(function (k) {
    var e = window.REFS[k], u = window.refEnlace(e);
    var tit = T.esc(e.corto);
    if (u) {
      conEnlace++;
      return '<li><a href="' + u + '" target="_blank" rel="noopener noreferrer" title="' + T.esc(e.cita) + '">' +
        tit + '</a><span class="rb-tag">' + (e.pmid ? 'PubMed' : 'DOI') + '</span></li>';
    }
    return '<li><span class="rb-lib" title="' + T.esc(e.cita) + '">' + tit + '</span>' +
      '<span class="rb-tag rb-book">libro</span></li>';
  }).join('');

  return '<aside class="recbox">' +
    '<h4>Referencias recomendadas</h4>' +
    '<ul>' + items + '</ul>' +
    '<p class="rb-foot">' + (conEnlace ? 'Los artículos abren su registro verificado en PubMed. ' : '') +
    'La lista completa del módulo está al final, en formato AMA.</p>' +
    '</aside>';
};
