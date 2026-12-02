/* ============================================================
   M14 · RESULTADOS
   M15 · DISCUSIÓN, LIMITACIONES Y CONCLUSIONES
   ============================================================ */

M({
  id: 'resultados', k: 'M14', grupo: 'Redacción',
  navTitulo: 'Resultados',
  titulo: 'Resultados: el orden canónico y las reglas de reporte numérico',
  lede: 'La sección de resultados no interpreta, no compara con la literatura y no justifica. Presenta lo que se ' +
        'encontró, en un orden que sigue el de los objetivos, con las tablas y figuras haciendo el trabajo ' +
        'pesado y el texto señalando lo que importa.',
  pills: [['Orden canónico', 'g'], ['Reglas de reporte numérico', 't'],
          ['Plantilla de Tabla 1', 'v'], ['Diagrama de flujo', 't']],
  bloques: [

    { t: 'h2', x: 'El orden canónico' },
    { t: 'read', x: [
      'El orden de los resultados no es libre: sigue el de los objetivos específicos, y cada objetivo debe ' +
      'producir un resultado identificable. Si un objetivo no tiene su resultado, o un resultado no responde a ' +
      'ningún objetivo, hay una incoherencia que el revisor va a señalar.'
    ]},
    { t: 'tabla', head: ['#', 'Qué va', 'Formato', 'Qué evitar'], rows: [
      ['1', 'Flujo de participantes: elegibles identificados, excluidos con su razón, incluidos, perdidos, analizados',
       'Diagrama de flujo (Figura 1). Obligatorio en ensayos por CONSORT y recomendado por STROBE en observacionales',
       'Que los números del diagrama no cuadren entre sí o no coincidan con el tamaño de muestra calculado'],
      ['2', 'Características de la muestra, por grupo de comparación',
       'Tabla 1',
       'Columna de valor p en ensayos aleatorizados; usar esta tabla para decidir el ajuste'],
      ['3', 'Frecuencia o nivel del desenlace en cada grupo',
       'Texto breve y tabla',
       'Pasar directamente al modelo ajustado sin mostrar los datos crudos'],
      ['4', 'Resultado principal: medida de efecto cruda y ajustada, con intervalo de confianza',
       'Tabla con modelo crudo y ajustado en columnas contiguas',
       'Reportar solo el ajustado; la comparación entre crudo y ajustado informa sobre la magnitud de la confusión'],
      ['5', 'Desenlaces secundarios',
       'Tabla o texto, declarados como secundarios',
       'Presentar un secundario con el énfasis del principal porque resultó significativo'],
      ['6', 'Análisis de subgrupos y de interacción preespecificados',
       'Gráfico de bosque por subgrupo, con el valor p de interacción',
       'Presentar subgrupos no preespecificados sin declararlos como exploratorios'],
      ['7', 'Análisis de sensibilidad',
       'Tabla resumen que muestre la estabilidad del estimado principal bajo supuestos distintos',
       'Omitirlos cuando se hicieron, o reportar solo el que confirma el resultado principal'],
      ['8', 'Verificación de supuestos y datos faltantes',
       'Material suplementario, con referencia en el texto',
       'No reportarla']
    ]},
    { t: 'box', k: 'warn', h: 'La regla que ordena toda la sección', x:
      'Los resultados <b>no interpretan</b>. No contienen las palabras «debido a», «esto se explica porque», ' +
      '«coincide con lo reportado por», «lo que demuestra que». Todo eso pertenece a la discusión. La frontera ' +
      'es precisa: en resultados se dice qué se observó; en discusión, qué significa. La transgresión más común ' +
      'es la oración que compara con otro estudio dentro de resultados.' },

    { t: 'h2', x: 'Reglas de reporte numérico' },
    { t: 'read', x: [
      'Estas reglas parecen detalles y son lo primero que un editor de producción corrige, además de lo que un ' +
      'revisor atento usa para calibrar el cuidado del autor.'
    ]},
    { t: 'tabla', head: ['Regla', 'Correcto', 'Incorrecto'], rows: [
      ['Cifras significativas proporcionales al tamaño de muestra',
       'Con n = 84, «32,1 %»; con n menor de 100 no corresponden dos decimales',
       '«32,14 %» con n = 84, que sugiere una precisión que los datos no tienen'],
      ['Valores p pequeños',
       '«p &lt; 0,001»',
       '«p = 0,000», que es imposible: ningún valor p es exactamente cero'],
      ['Valores p no pequeños',
       '«p = 0,03», «p = 0,21», con dos o tres decimales',
       '«p = n.s.» o «p &gt; 0,05», que ocultan información'],
      ['Intervalo de confianza',
       '«RR 1,84 (IC 95 %: 1,21 a 2,79)», con la misma precisión que el estimado',
       'Reportar el estimado sin intervalo, o el intervalo con distinto número de decimales'],
      ['Porcentajes con denominadores pequeños',
       'Con n = 7, «3 de 7»',
       '«42,9 %» sobre 7 observaciones, que transmite una precisión inexistente'],
      ['Denominador de cada porcentaje',
       'Declarar sobre qué total se calcula, y si excluye a los que no tienen el dato',
       'Porcentajes cuya base cambia entre variables sin advertirlo'],
      ['Medias y desviaciones estándar',
       '«media 24,6 (DE 3,1)»',
       '«24,6 ± 3,1», notación ambigua porque no distingue desviación estándar de error estándar'],
      ['Medianas',
       '«mediana 12 (RIQ 8 a 19)»',
       '«mediana 12 ± 5», que mezcla dos estadísticos incompatibles'],
      ['Separador decimal',
       'Coma decimal en español, punto en inglés, de manera consistente en todo el documento',
       'Mezclar ambos en el mismo manuscrito o entre texto y tablas'],
      ['Redondeo de los intervalos',
       'Redondear el estimado y los límites con el mismo criterio',
       'Que el intervalo incluya el valor nulo por redondeo mientras el texto afirma significación']
    ]},
    { t: 'box', k: 'mean', h: 'Por qué importa el crudo además del ajustado', x:
      'La comparación entre el estimado crudo y el ajustado es información sustantiva. Si el crudo es 2,8 y el ' +
      'ajustado 1,1, la confusión explicaba casi toda la asociación aparente, y ese es un hallazgo en sí mismo. ' +
      'Si ambos son parecidos, la confusión por las variables medidas era escasa. Reportar solo el ajustado ' +
      'oculta esa información y deja al lector sin forma de evaluar cuánto trabajo hizo el modelo.' },
    { t: 'ref', ids: ['altman', 'strobeExp', 'consort'] },

    { t: 'h2', x: 'Tablas y figuras' },
    { t: 'read', x: [
      'La regla general es que una tabla o una figura debe entenderse sin leer el texto. Eso exige título ' +
      'autoexplicativo, unidades en los encabezados, todas las abreviaturas definidas al pie, el denominador de ' +
      'cada porcentaje y el número de datos faltantes cuando los hay.',
      'La decisión entre tabla y figura se resuelve por el propósito: la tabla sirve para consultar valores ' +
      'exactos, la figura para mostrar un patrón. Si el lector va a querer el número, es tabla. Si lo que ' +
      'importa es la forma de la relación o la comparación visual, es figura.'
    ]},
    { t: 'tabla', head: ['Elemento', 'Qué debe contener'], rows: [
      ['Título de la tabla', 'Qué contiene, en quién y cuándo. Va arriba de la tabla. «Tabla 2. Asociación entre el uso de inhibidores de SGLT2 y la hospitalización por insuficiencia cardíaca en 1 284 adultos con enfermedad renal crónica, 2023-2025»'],
      ['Título de la figura', 'Mismo criterio, pero va debajo de la figura'],
      ['Encabezados de columna', 'Variable, unidad y el número de observaciones de esa columna'],
      ['Nota al pie', 'Todas las abreviaturas; el modelo de ajuste y las covariables incluidas; la prueba empleada si se reportan valores p; el número de datos faltantes'],
      ['Decimales', 'Consistentes dentro de cada columna'],
      ['Alineación', 'Los números alineados por la coma decimal; las etiquetas a la izquierda'],
      ['Autosuficiencia', 'Si al leer solo la tabla con su título y su nota el lector entiende qué muestra, está bien construida']
    ]},
    { t: 'tool', id: 'tabla1' },

    { t: 'h2', x: 'Generador: párrafos de resultados' },
    { t: 'gen', gen: {
      id: 'genres',
      titulo: 'Párrafos de la sección de resultados',
      nota: 'Produce los párrafos en el orden canónico, con el formato numérico correcto y sin lenguaje interpretativo.',
      campos: [
        { id: 'eleg', lb: 'Elegibles identificados', ph: '1 512' },
        { id: 'excl', lb: 'Excluidos y razones', t: 'textarea', ancho: 2, rows: 2,
          ph: '148 por no cumplir el criterio de dos mediciones de filtración glomerular, 51 por terapia de reemplazo renal previa y 29 por ausencia de creatinina basal' },
        { id: 'incl', lb: 'Incluidos', ph: '1 284' },
        { id: 'perd', lb: 'Pérdidas durante el seguimiento', ancho: 2,
          ph: '96 participantes (7,5 %), sin diferencias en las características basales entre perdidos y seguidos' },
        { id: 'carac', lb: 'Características principales de la muestra', t: 'textarea', ancho: 2, rows: 2,
          ph: 'la edad mediana fue de 67 años (RIQ 59 a 74), el 48,1 % fueron mujeres y la tasa de filtración glomerular estimada mediana fue de 46 mL/min/1,73 m² (RIQ 39 a 53)' },
        { id: 'basal', lb: 'Diferencias basales entre grupos', ancho: 2,
          ph: 'los usuarios de inhibidores de SGLT2 fueron más jóvenes y presentaron mayor filtración glomerular basal' },
        { id: 'frec', lb: 'Frecuencia del desenlace por grupo', t: 'textarea', ancho: 2, rows: 2,
          ph: 'se registraron 162 hospitalizaciones por insuficiencia cardíaca: 48 de 431 participantes expuestos (11,1 %) y 114 de 853 no expuestos (13,4 %)' },
        { id: 'crudo', lb: 'Medida de efecto cruda con intervalo', ancho: 2,
          ph: 'HR cruda 0,82 (IC 95 %: 0,59 a 1,15)' },
        { id: 'ajust', lb: 'Medida de efecto ajustada con intervalo', ancho: 2,
          ph: 'HR ajustada 0,71 (IC 95 %: 0,55 a 0,92)' },
        { id: 'covs', lb: 'Covariables del modelo', ancho: 2,
          ph: 'edad, sexo, tasa de filtración glomerular basal, albuminuria y hemoglobina glicosilada' },
        { id: 'secund', lb: 'Desenlaces secundarios', t: 'textarea', ancho: 2, rows: 2,
          ph: 'no se observó diferencia en la mortalidad por cualquier causa (HR ajustada 0,93; IC 95 %: 0,68 a 1,27) ni en la progresión a enfermedad renal terminal (HR ajustada 0,88; IC 95 %: 0,61 a 1,27)' },
        { id: 'inter', lb: 'Interacción preespecificada y su resultado', t: 'textarea', ancho: 2, rows: 2,
          ph: 'no se observó modificación del efecto por función renal basal (p de interacción = 0,42) ni por insuficiencia cardíaca previa (p de interacción = 0,31)' },
        { id: 'sens', lb: 'Análisis de sensibilidad', t: 'textarea', ancho: 2, rows: 2,
          ph: 'los resultados se mantuvieron al excluir los eventos ocurridos en los primeros 90 días, al emplear un emparejamiento por puntaje de propensión y al imputar los datos faltantes mediante imputación múltiple' },
        { id: 'sup', lb: 'Verificación de supuestos', ancho: 2,
          ph: 'el supuesto de riesgos proporcionales se verificó mediante residuos de Schoenfeld, sin evidencia de violación (p = 0,37)' }
      ],
      salida: [
        'Flujo de participantes. Se identificaron {{eleg}} participantes potencialmente elegibles. Se excluyeron {{excl}}, con lo que la cohorte quedó conformada por {{incl}} participantes. Durante el seguimiento se perdieron {{perd}}. El flujo completo se presenta en la Figura 1.',
        'Características de la muestra. {{carac}}. Al comparar los grupos de exposición, {{basal}}. Las características completas se presentan en la Tabla 1.',
        'Desenlace principal. {{frec}}. En el análisis sin ajuste, la asociación fue de {{crudo}}. Tras el ajuste por {{covs}}, la asociación fue de {{ajust}}.',
        { si: { campo: 'secund', lleno: true }, x: 'Desenlaces secundarios. {{secund}}.' },
        { si: { campo: 'inter', lleno: true }, x: 'Modificación del efecto. {{inter}}.' },
        { si: { campo: 'sens', lleno: true }, x: 'Análisis de sensibilidad. {{sens}}.' },
        { si: { campo: 'sup', lleno: true }, x: 'Verificación de supuestos. {{sup}}. El detalle se presenta en el material suplementario.' }
      ]
    }},

    { t: 'quiz', id: 'q-resul', x: [
      { q: 'Un manuscrito reporta «p = 0,000». ¿Cuál es el problema y cómo se corrige?',
        ops: ['Ninguno, así lo da el programa', 'Ningún valor p es exactamente cero: se escribe p < 0,001', 'Debería escribirse p = 0,0001', 'Debería omitirse el valor p'],
        ok: 1, fb: 'El programa redondea a tres decimales y muestra 0,000, pero un valor p nunca es exactamente cero. La convención es escribir p < 0,001. Es uno de los errores de reporte más frecuentes y de los más fáciles de corregir.' },
      { q: 'El estimado crudo es 2,8 y el ajustado 1,1. ¿Qué información aporta la comparación?',
        ops: ['Ninguna: solo debe reportarse el ajustado', 'Que la confusión por las variables medidas explicaba casi toda la asociación aparente', 'Que el modelo está mal especificado', 'Que falta tamaño de muestra'],
        ok: 1, fb: 'El contraste entre crudo y ajustado cuantifica cuánta de la asociación observada se debía a las variables de ajuste. En este caso, prácticamente toda, lo que es un hallazgo sustantivo. Reportar solo el ajustado deja al lector sin esa información.' },
      { q: '¿Cuál de estas oraciones no pertenece a la sección de resultados?',
        ops: ['Se registraron 162 eventos durante el seguimiento', 'La HR ajustada fue de 0,71 (IC 95 %: 0,55 a 0,92)', 'Este hallazgo coincide con lo reportado por el ensayo DAPA-CKD', 'No se observó modificación del efecto por función renal basal'],
        ok: 2, fb: 'La comparación con otros estudios es interpretación y pertenece a la discusión. La frontera es nítida: resultados dice qué se observó, discusión dice qué significa y cómo se relaciona con lo ya publicado.' }
    ]}
  ],

  docente: {
    resumen: 'Sesión de 90 minutos con tablas proyectadas. Producto: la Tabla 1 y la tabla del resultado principal de cada estudiante, con el formato numérico corregido.',
    objetivos: [
      'Ordenar los resultados según los objetivos específicos.',
      'Aplicar las reglas de reporte numérico.',
      'Construir tablas autosuficientes con su nota al pie completa.',
      'Reportar estimado crudo y ajustado y explicar qué informa su comparación.',
      'Mantener la frontera entre describir e interpretar.'
    ],
    pizarra: [
      { t: '¿Cada objetivo específico suyo tiene un resultado identificable?', sm: 'Si falta uno, o hay un resultado sin objetivo, hay incoherencia.' },
      { t: '¿Por qué «p = 0,000» es imposible?', sm: 'Introduce la discusión sobre reporte numérico y redondeo.' },
      { t: 'Su crudo es 2,8 y su ajustado 1,1. ¿Qué le dice eso?', sm: 'La confusión explicaba casi todo. Es un hallazgo, no un trámite.' },
      { t: 'Tape el texto y lea solo su Tabla 1. ¿Se entiende?', sm: 'Prueba de autosuficiencia de la tabla.' },
      { t: '¿Hay alguna oración en sus resultados que compare con otro estudio?', sm: 'Si la hay, va a la discusión.' }
    ],
    actividad: {
      titulo: 'Auditoría de formato numérico',
      minutos: 25,
      consigna: 'Cada estudiante trae su tabla de resultados principal. Se intercambian y cada auditor revisa con la lista de diez reglas de reporte numérico, marcando cada infracción con el número de la regla. Se devuelve la tabla con las marcas y el autor la corrige en el momento. Luego se repite la prueba de autosuficiencia: el auditor lee solo la tabla, sin el texto, y debe explicar en voz alta qué muestra.'
    },
    errores: {
      titulo: 'Párrafo de resultados con ocho fallas',
      texto: 'Se encontró que el 42,86 % de los pacientes presentó el desenlace. La media de edad fue 58,3 ± 11,2 años. Se halló relación estadísticamente significativa entre la variable de estudio y el desenlace (p = 0,000), lo cual coincide con lo reportado por otros autores en estudios similares. La OR fue 2,4, lo que demuestra que la exposición incrementa el riesgo. En el grupo expuesto la frecuencia fue mayor, aunque en el análisis por subgrupos solo resultó significativo en mujeres (p = 0,04), lo que sugiere que el sexo modifica el efecto.',
      fallas: [
        'Cuatro cifras significativas en un porcentaje cuyo denominador no se declara; con muestras moderadas corresponde un decimal.',
        '«58,3 ± 11,2» es notación ambigua: no distingue desviación estándar de error estándar.',
        '«p = 0,000» es imposible; corresponde p < 0,001.',
        'La comparación con otros autores es interpretación y pertenece a la discusión.',
        'La razón de momios se reporta sin intervalo de confianza.',
        '«Demuestra que la exposición incrementa el riesgo» es lenguaje causal en resultados, donde no se interpreta.',
        'El hallazgo de subgrupo se presenta como modificación de efecto sin el valor p de interacción y sin declarar si estaba preespecificado.',
        'No se reporta el número de participantes analizados ni el flujo.'
      ]
    },
    rubrica: [
      ['Cada objetivo específico tiene su resultado', 4],
      ['Flujo de participantes completo y con números coherentes', 4],
      ['Tabla 1 autosuficiente con nota al pie completa', 4],
      ['Medida de efecto cruda y ajustada con intervalos de confianza', 4],
      ['Reglas de reporte numérico aplicadas', 4],
      ['Ausencia de interpretación en la sección', 4],
      ['Análisis de sensibilidad y verificación de supuestos reportados', 4]
    ]
  }
});

M({
  id: 'discusion', k: 'M15', grupo: 'Redacción',
  navTitulo: 'Discusión, limitaciones y conclusiones',
  titulo: 'La discusión en seis movimientos',
  lede: 'La discusión es donde se demuestra si el autor entiende su propio estudio. Tiene una estructura ' +
        'reconocible, y los dos movimientos que más pesan son los que la mayoría escribe con menos cuidado.',
  pills: [['Seis movimientos', 'g'], ['Mecanismo plausible', 't'],
          ['Limitaciones con dirección', 't'], ['Generador por movimientos', 'v']],
  bloques: [

    { t: 'h2', x: 'Los seis movimientos' },
    { t: 'read', x: [
      'La discusión no es un resumen de los resultados ni un recorrido de la literatura. Es un argumento que ' +
      'responde cuatro preguntas en orden: qué encontramos, cómo se relaciona con lo que ya se sabía, qué podría ' +
      'explicarlo, y qué hacer con eso. Los seis movimientos siguientes resuelven esas cuatro preguntas y ' +
      'añaden el tratamiento de las limitaciones y el cierre.'
    ]},
    { t: 'pasos', x: [
      { n: 1, titulo: 'Movimiento 1 · El hallazgo principal, sin repetir cifras', abierto: true, x: [
        { t: 'box', k: 'concept', h: 'Concepto del proceso', x:
          'Un párrafo corto que enuncia la respuesta a la pregunta del estudio en prosa, no en números. Las ' +
          'cifras ya están en resultados; repetirlas aquí desperdicia el párrafo más leído de la sección.' },
        { t: 'box', k: 'write', h: 'Cómo se redacta', x:
          '<div class="tmpl">' + T.slots('En esta cohorte de [población], [exposición] se asoció con una reducción ' +
          '[magnitud en términos relativos y simples] en [desenlace], asociación que se mantuvo tras el ajuste por ' +
          '[confusores] y en los análisis de sensibilidad. [Los desenlaces secundarios no mostraron diferencias / ' +
          'El efecto fue consistente en los subgrupos examinados].') + '</div>' },
        { t: 'box', k: 'warn', h: 'Lo que no va', x:
          'Repetir «la HR ajustada fue 0,71 (IC 95 %: 0,55 a 0,92)». Esa cifra ya está en resultados y en el ' +
          'resumen. Aquí se dice qué significa en términos que el lector pueda retener.' }
      ]},
      { n: 2, titulo: 'Movimiento 2 · Comparación con la literatura, incluida la que discrepa', abierto: true, x: [
        { t: 'box', k: 'concept', h: 'Concepto del proceso', x:
          'Se sitúa el hallazgo frente a los estudios previos, agrupados por lo que muestran. Lo que distingue ' +
          'una buena discusión de una mala es el tratamiento de la discrepancia: un autor que solo cita los ' +
          'estudios que coinciden con él está haciendo selección, y los revisores del campo conocen la ' +
          'literatura que falta.' },
        { t: 'box', k: 'write', h: 'Cómo se redacta', x:
          '<div class="tmpl">' + T.slots('Estos resultados son consistentes con [estudios coincidentes, agrupados], ' +
          'que reportaron [magnitud comparable] en [poblaciones]. En cambio, [estudio o estudios discrepantes] no ' +
          'observaron asociación. Esa diferencia podría atribuirse a [razón metodológica concreta: distinta definición ' +
          'del desenlace, distinto grado de control de confusión, distinto periodo de seguimiento, distinta prevalencia ' +
          'de la exposición en la población].') + '</div>' },
        { t: 'box', k: 'mean', h: 'Qué significa', x:
          'Explicar la discrepancia con una razón metodológica concreta es lo que demuestra dominio del tema. ' +
          'Las explicaciones genéricas («debido a diferencias poblacionales») no sirven: hay que nombrar qué ' +
          'diferencia y por qué produciría ese efecto.' }
      ]},
      { n: 3, titulo: 'Movimiento 3 · Mecanismo o explicación plausible', abierto: true, x: [
        { t: 'box', k: 'concept', h: 'Concepto del proceso', x:
          'Se propone por qué el hallazgo podría ser así. En estudios de intervención, el mecanismo biológico o ' +
          'conductual. En estudios observacionales, además de los mecanismos, las explicaciones alternativas: ' +
          'confusión residual, sesgo de selección, causalidad inversa.' },
        { t: 'box', k: 'write', h: 'Cómo se redacta', x:
          '<div class="tmpl">' + T.slots('Una explicación plausible de este hallazgo es [mecanismo], descrito previamente ' +
          'en [referencia]. Alternativamente, el resultado podría reflejar [explicación alternativa: confusión residual ' +
          'por (variable), sesgo de selección por (mecanismo), causalidad inversa], posibilidad que [se exploró mediante ' +
          '(análisis) / no puede descartarse con este diseño].') + '</div>' },
        { t: 'box', k: 'mean', h: 'Qué significa plantear la explicación alternativa', x:
          'Es la señal más clara de solidez intelectual en un manuscrito. Un autor que propone la explicación ' +
          'alternativa a su propio hallazgo y la examina está haciendo ciencia; uno que solo defiende su ' +
          'interpretación preferida está haciendo abogacía. Los revisores lo notan de inmediato.' },
        { t: 'box', k: 'warn', h: 'El exceso que hay que evitar', x:
          'La especulación mecanicista extensa en un estudio que no midió ningún mecanismo. Dos o tres oraciones ' +
          'con respaldo bibliográfico bastan; tres párrafos de fisiopatología en un estudio epidemiológico son un ' +
          'relleno que el revisor pedirá recortar.' }
      ]},
      { n: 4, titulo: 'Movimiento 4 · Fortalezas, con criterio', x: [
        { t: 'box', k: 'concept', h: 'Concepto del proceso', x:
          'Se nombran las decisiones de diseño que hacen más creíble el resultado. No es una lista de ' +
          'autoelogios: cada fortaleza debe ser una decisión concreta con una consecuencia para la validez.' },
        { t: 'box', k: 'write', h: 'Cómo se redacta', x:
          '<div class="tmpl">' + T.slots('El estudio presenta fortalezas que respaldan sus hallazgos: ' +
          '[decisión de diseño concreta] permitió [consecuencia para la validez]; la [característica del estudio] ' +
          'reduce la probabilidad de [sesgo específico]; y la realización de [análisis de sensibilidad] muestra la ' +
          'estabilidad del estimado frente a [supuestos alternativos].') + '</div>' },
        { t: 'box', k: 'warn', h: 'Lo que no es una fortaleza', x:
          '«Es el primer estudio en la región» no es una fortaleza metodológica. «Se utilizó un instrumento ' +
          'validado» es el mínimo exigible, no una fortaleza. «La muestra fue representativa» solo es fortaleza ' +
          'si el muestreo fue probabilístico y se puede demostrar.' }
      ]},
      { n: 5, titulo: 'Movimiento 5 · Limitaciones con dirección y con lo que se hizo', x: [
        { t: 'box', k: 'concept', h: 'Concepto del proceso', x:
          'Cada limitación se nombra con su término técnico, se declara la dirección esperada de la distorsión y ' +
          'se dice qué se hizo para acotarla. Ese es el formato de tres partes que distingue un párrafo de ' +
          'limitaciones útil de una lista defensiva.' },
        { t: 'box', k: 'write', h: 'Cómo se redacta', x:
          '<div class="tmpl">' + T.slots('En primer lugar, [sesgo con su nombre técnico], lo que tendería a ' +
          '[sobreestimar o subestimar] la asociación observada; para acotar su alcance, [medida tomada y su resultado]. ' +
          'En segundo lugar, [segunda limitación con el mismo formato].') + '</div>' },
        { t: 'box', k: 'warn', h: 'Las dos frases que anulan el párrafo', x:
          '«Sin embargo, estas limitaciones no invalidan los resultados.» y «A pesar de ello, el estudio ' +
          'constituye un aporte importante.» Una limitación que se declara y se neutraliza en la oración ' +
          'siguiente no cumple función alguna: deja ver que el autor la escribió porque se la pedían. Si la ' +
          'limitación es real, tiene consecuencias, y el párrafo debe decir cuáles.' },
        { t: 'box', k: 'mean', h: 'Qué limitaciones corresponden siempre', x:
          'En todo estudio observacional: confusión residual, con la variable concreta que falta. En todo ' +
          'transversal: ambigüedad temporal y causalidad inversa. En todo estudio con registros: dependencia de ' +
          'la calidad del registro y posible clasificación errónea. En todo estudio de un centro o una región: ' +
          'límite de la validez externa, con la población a la que no se extiende.' }
      ]},
      { n: 6, titulo: 'Movimiento 6 · Implicancias y conclusiones', x: [
        { t: 'box', k: 'concept', h: 'Concepto del proceso', x:
          'Dos o tres oraciones sobre qué hacer con el hallazgo, y la conclusión. La conclusión responde la ' +
          'pregunta del estudio con el lenguaje que el diseño soporta, y no dice nada más.' },
        { t: 'box', k: 'write', h: 'Cómo se redacta', x:
          '<div class="tmpl">' + T.slots('Estos hallazgos sugieren que [implicancia para la práctica o para la ' +
          'investigación, formulada como consecuencia del hallazgo y no como deseo]. La confirmación de estos ' +
          'resultados requeriría [diseño del estudio siguiente]. En conclusión, en [población], [exposición] ' +
          '[verbo admisible] [desenlace], [con la salvedad o el alcance que corresponda].') + '</div>' },
        { t: 'box', k: 'warn', h: 'Las conclusiones que un revisor elimina', x:
          '«Se recomienda implementar programas de educación en todos los establecimientos del país», cuando el ' +
          'estudio no evaluó ningún programa ni incluyó más de un hospital. «Se sugiere realizar más estudios», ' +
          'sin decir qué estudio ni con qué diseño. Y toda conclusión que use un verbo causal cuando el diseño no ' +
          'lo soporta, que es el motivo de rechazo editorial más frecuente entre los trabajos de iniciación.' }
      ]}
    ]},

    { t: 'h2', x: 'Generador: discusión en seis movimientos' },
    { t: 'gen', gen: {
      id: 'gendisc',
      titulo: 'Discusión, limitaciones y conclusiones',
      nota: 'Produce los seis movimientos en orden. Revise especialmente los movimientos 3 y 5: son los que más pesan en la evaluación y los que más se descuidan.',
      campos: [
        { id: 'pob', lb: 'Población del estudio', ancho: 2, ph: 'adultos con enfermedad renal crónica estadio 3 y diabetes tipo 2' },
        { id: 'hallazgo', lb: 'Hallazgo principal en prosa, sin cifras', t: 'textarea', ancho: 2, rows: 2,
          ph: 'el uso de inhibidores de SGLT2 se asoció con una reducción cercana a un tercio en el riesgo de hospitalización por insuficiencia cardíaca, asociación que se mantuvo tras el ajuste y en los análisis de sensibilidad' },
        { id: 'coincide', lb: 'Estudios que coinciden y en qué', t: 'textarea', ancho: 2, rows: 2,
          ph: 'los ensayos DAPA-CKD y EMPA-KIDNEY, que reportaron reducciones de magnitud comparable en poblaciones con enfermedad renal crónica' },
        { id: 'discrepa', lb: 'Estudios que discrepan', ancho: 2,
          ph: 'dos estudios observacionales realizados en cohortes de atención primaria europeas no observaron asociación' },
        { id: 'porquediscrepa', lb: 'Razón metodológica concreta de la discrepancia', t: 'textarea', ancho: 2, rows: 2,
          ph: 'esos estudios definieron el desenlace por códigos de egreso sin verificación clínica y tuvieron un seguimiento mediano inferior a 18 meses, insuficiente para acumular eventos' },
        { id: 'mecanismo', lb: 'Mecanismo plausible, con respaldo', t: 'textarea', ancho: 2, rows: 2,
          ph: 'la reducción de la precarga por efecto natriurético y la mejora de la eficiencia energética miocárdica, mecanismos descritos en estudios experimentales previos' },
        { id: 'alternativa', lb: 'Explicación alternativa a su propio hallazgo', t: 'textarea', ancho: 2, rows: 2,
          ph: 'el resultado podría reflejar confusión residual por adherencia general al tratamiento, dado que quienes reciben fármacos de prescripción reciente suelen tener mejor seguimiento clínico' },
        { id: 'comoalt', lb: 'Cómo exploró la explicación alternativa', ancho: 2,
          ph: 'se exploró mediante el ajuste por número de consultas anuales como indicador indirecto de seguimiento, con resultados estables' },
        { id: 'fort1', lb: 'Primera fortaleza, con su consecuencia para la validez', t: 'textarea', ancho: 2, rows: 2,
          ph: 'la definición de la exposición con información exclusivamente anterior a la fecha índice, lo que evita el sesgo de inmortalidad temporal frecuente en estudios con bases administrativas' },
        { id: 'fort2', lb: 'Segunda fortaleza', t: 'textarea', ancho: 2, rows: 2,
          ph: 'la verificación del desenlace por dos revisores independientes y ciegos a la exposición, lo que reduce la probabilidad de clasificación errónea diferencial' },
        { id: 'lim1', lb: 'Primera limitación con término técnico', ancho: 2,
          ph: 'persiste confusión residual por variables no registradas, en particular el nivel socioeconómico y la adherencia real' },
        { id: 'lim1d', lb: 'Dirección esperada de la primera', t: 'select', ancho: 2, ops: [
          ['sobreestimar', 'Sobreestimar la asociación'],
          ['subestimar', 'Subestimar la asociación'],
          ['distorsionar en dirección indeterminada', 'Dirección indeterminada']] },
        { id: 'lim1m', lb: 'Qué hizo para acotar la primera', ancho: 2,
          ph: 'se calculó el valor E, que resultó de 2,4, magnitud de asociación poco plausible para un confusor no medido en este contexto' },
        { id: 'lim2', lb: 'Segunda limitación', ancho: 2,
          ph: 'el desenlace dependió de la codificación administrativa, lo que admite clasificación errónea' },
        { id: 'lim2d', lb: 'Dirección esperada de la segunda', t: 'select', ancho: 2, ops: [
          ['subestimar', 'Subestimar la asociación'],
          ['sobreestimar', 'Sobreestimar la asociación'],
          ['distorsionar en dirección indeterminada', 'Dirección indeterminada']] },
        { id: 'lim2m', lb: 'Qué hizo para acotar la segunda', ancho: 2,
          ph: 'se verificó la codificación en una submuestra aleatoria del 10 %, con una concordancia del 94 %' },
        { id: 'externa', lb: 'Límite de la validez externa', ancho: 2,
          ph: 'los participantes provienen de dos hospitales del seguro social, de modo que los resultados no son extrapolables a población sin seguro ni al primer nivel de atención' },
        { id: 'implic', lb: 'Implicancia, como consecuencia del hallazgo', t: 'textarea', ancho: 2, rows: 2,
          ph: 'el hallazgo respalda considerar este tratamiento en pacientes con este perfil dentro del esquema de atención institucional, y aporta un parámetro local para el dimensionamiento de un estudio prospectivo' },
        { id: 'siguiente', lb: 'Qué estudio haría falta a continuación', ancho: 2,
          ph: 'un estudio prospectivo multicéntrico con verificación clínica del desenlace y medición de la adherencia' },
        { id: 'verbo', lb: 'Verbo de la conclusión', t: 'select', ancho: 2, ops: [
          ['se asoció con una menor frecuencia de', 'Se asoció con (observacional)'],
          ['redujo', 'Redujo (ensayo aleatorizado)'],
          ['mostró una prevalencia de', 'Mostró una prevalencia de (descriptivo)'],
          ['presentó una exactitud de', 'Presentó una exactitud de (diagnóstico)']] },
        { id: 'conclusion', lb: 'Desenlace y alcance de la conclusión', ancho: 2,
          ph: 'hospitalización por insuficiencia cardíaca, en condiciones de práctica habitual y con las limitaciones propias de un diseño observacional' }
      ],
      salida: [
        'En esta cohorte de {{pob}}, {{hallazgo}}.',
        'Estos resultados son consistentes con {{coincide}}. En cambio, {{discrepa}}. Esa diferencia podría atribuirse a que {{porquediscrepa}}.',
        'Una explicación plausible del hallazgo es {{mecanismo}}. Alternativamente, {{alternativa}}; esta posibilidad {{comoalt}}.',
        'El estudio presenta fortalezas que respaldan sus hallazgos. La primera es {{fort1}}. La segunda es {{fort2}}.',
        'Deben considerarse también sus limitaciones. En primer lugar, {{lim1}}, lo que tendería a {{lim1d}} la asociación estimada; para acotar su alcance, {{lim1m}}. En segundo lugar, {{lim2}}, lo que tendería a {{lim2d}} la asociación; al respecto, {{lim2m}}. Finalmente, en cuanto al alcance de los resultados, {{externa}}.',
        'Implicancias. {{implic}}. La confirmación de estos hallazgos requeriría {{siguiente}}.',
        'Conclusión. En {{pob}}, la exposición estudiada {{verbo}} {{conclusion}}.'
      ]
    }},

    { t: 'quiz', id: 'q-disc', x: [
      { q: 'Un párrafo de limitaciones termina con «sin embargo, estas limitaciones no invalidan los resultados obtenidos». ¿Qué efecto tiene esa frase?',
        ops: ['Tranquiliza al revisor', 'Anula el párrafo: deja ver que las limitaciones se escribieron porque se pedían, no porque se consideraran', 'Es obligatoria en la mayoría de las revistas', 'Mejora la claridad'],
        ok: 1, fb: 'Una limitación real tiene consecuencias, y el párrafo debe decir cuáles: la dirección esperada del sesgo y qué se hizo para acotarlo. Neutralizarla en la oración siguiente la convierte en un trámite y el revisor lo nota.' },
      { q: '¿Qué movimiento de la discusión es el que mejor demuestra dominio del tema?',
        ops: ['Repetir el hallazgo con sus cifras exactas', 'Enumerar las fortalezas del estudio', 'Explicar la discrepancia con estudios previos mediante una razón metodológica concreta, y plantear la explicación alternativa al propio hallazgo', 'Recomendar políticas públicas'],
        ok: 2, fb: 'Esos dos elementos, el tratamiento de la discrepancia con razones metodológicas precisas y el planteamiento de la explicación alternativa al propio hallazgo, son los que distinguen una discusión sólida. Son también los que la mayoría omite.' },
      { q: 'Un estudio transversal en un hospital concluye: «se recomienda implementar programas de educación en todos los establecimientos del país». ¿Qué problemas hay?',
        ops: ['Ninguno, es una recomendación razonable', 'El estudio no evaluó ningún programa y no incluyó más de un establecimiento: la recomendación excede el diseño y el alcance', 'Falta especificar el presupuesto', 'Debería ir en la introducción'],
        ok: 1, fb: 'Dos problemas acumulados. El estudio no evaluó la intervención que recomienda, de modo que no tiene evidencia sobre su efecto; y generaliza de un establecimiento a todo el país, lo que su muestra no soporta. Es una de las conclusiones que los editores eliminan con más frecuencia.' }
    ]}
  ],

  docente: {
    resumen: 'Sesión de 90 minutos. Producto: la discusión de cada estudiante en seis movimientos, con la explicación alternativa a su propio hallazgo redactada.',
    objetivos: [
      'Estructurar la discusión en seis movimientos y reconocer la función de cada uno.',
      'Explicar la discrepancia con estudios previos mediante razones metodológicas concretas.',
      'Plantear la explicación alternativa al propio hallazgo y examinarla.',
      'Redactar limitaciones con nombre técnico, dirección esperada y medida de acotamiento.',
      'Formular conclusiones que no excedan lo que el diseño permite afirmar.'
    ],
    pizarra: [
      { t: '¿Qué estudio encontró lo contrario que usted y por qué?', sm: 'Si no hay ninguno, probablemente no buscó. Si lo hay y no lo citó, el revisor lo conoce.' },
      { t: 'Deme una explicación alternativa a su propio hallazgo.', sm: 'El movimiento que más distingue una discusión sólida.' },
      { t: 'Su limitación es confusión residual. ¿Por cuál variable y hacia dónde empuja?', sm: 'Lleva del enunciado genérico a la limitación informativa.' },
      { t: 'Lea su conclusión. ¿Qué verbo usó y qué permite afirmar su diseño?', sm: 'Motivo frecuente de rechazo editorial.' },
      { t: '¿Recomienda algo que su estudio no evaluó?', sm: 'Las revistas eliminan esas recomendaciones.' }
    ],
    actividad: {
      titulo: 'El abogado del diablo',
      minutos: 30,
      consigna: 'Cada estudiante presenta su hallazgo principal en dos minutos. El grupo actúa como revisor y debe producir, por escrito, tres objeciones: una explicación alternativa al hallazgo que no sea la que el autor propone, una limitación que el autor no consideró, y una razón por la cual su conclusión podría exceder lo que el diseño permite afirmar. El autor responde a cada objeción, incorpora lo que corresponda a su discusión y entrega el párrafo corregido.'
    },
    errores: {
      titulo: 'Discusión con siete fallas',
      texto: 'Los resultados del presente estudio muestran que existe relación significativa entre la variable de estudio y el desenlace (OR 2,4; p = 0,000), lo cual coincide con lo reportado por Pérez (2019) y López (2020). Esto demuestra que la exposición es un factor de riesgo importante. Entre las fortalezas del estudio destaca que es el primero realizado en nuestra región y que se utilizó un instrumento validado. Entre las limitaciones se encuentran el diseño transversal y el tamaño de muestra, aunque estas no invalidan los hallazgos obtenidos. Se concluye que la exposición influye significativamente en el desenlace, por lo que se recomienda implementar estrategias de intervención a nivel nacional.',
      fallas: [
        'Repite las cifras que ya están en resultados en lugar de enunciar el hallazgo en prosa.',
        'Solo cita los estudios que coinciden: no hay tratamiento de la discrepancia.',
        'No propone ningún mecanismo ni ninguna explicación alternativa al propio hallazgo.',
        '«Es el primero en la región» y «se usó un instrumento validado» no son fortalezas metodológicas: el segundo es el mínimo exigible.',
        'Las limitaciones son genéricas, sin dirección esperada ni medida de acotamiento, y se neutralizan con la frase final.',
        '«Influye significativamente» es lenguaje causal en un diseño transversal, y confunde significación con magnitud.',
        'La recomendación nacional excede el alcance de un estudio de un centro que además no evaluó ninguna intervención.'
      ]
    },
    rubrica: [
      ['Hallazgo principal enunciado en prosa, sin repetir cifras', 4],
      ['Comparación con la literatura que incluye los estudios discrepantes', 4],
      ['Discrepancia explicada con razón metodológica concreta', 4],
      ['Explicación alternativa al propio hallazgo planteada y examinada', 4],
      ['Fortalezas con su consecuencia para la validez', 4],
      ['Limitaciones con nombre técnico, dirección y medida de acotamiento', 4],
      ['Conclusión con verbo admisible y alcance acorde a la muestra', 4]
    ]
  }
});
