// GIROS, sorpresas y trama de fondo.
// Huecos: {A}, {B}, {C} son personas; {V} la víctima; {K} quien mata; {H} a quien se acusa.
// Género: {A:o|a|e} escribe la letra según sea él, ella o elle. {AB:os|as|es} concuerda con dos personas.

// Planes de partida: [nombre, explicación].
Contenido.guiones = {
  azar: ['Sorpresa', 'Cada partida, un plan distinto.'],
  clasico: ['Clásico', 'Un crimen, un juicio, un castigo. Quizá una noche rara por el camino.'],
  sangre: ['Baño de sangre', 'Una noche se apagan las luces y empieza una cadena de muertes. De golpe, media clase.'],
  rencillas: ['Cuentas pendientes', 'Muchos se conocían de antes, y no para bien.'],
  pasiones: ['Hormonas y cuchillos', 'Líos, celos y puertas mal cerradas. Los motivos salen solos.'],
  topera: ['Casa de topos', 'Hay más de una persona mintiendo. Puede que hasta sin saberlo.'],
  motin: ['El motín', 'La clase se rebela contra el director. Sale regular.'],
  fuga: ['La gran fuga', 'Alguien encuentra una salida. No todo el mundo cree que haya llegado lejos.'],
  tranquilo: ['Curso tranquilo', 'Pocos crímenes y muchos supervivientes. Más vida diaria y más salseo.'],
  cascada: ['Nadie es quien dice', 'Talentos falsos, caracteres que cambian y muertos con sorpresas.']
};

// La verdad detrás de la academia.
Contenido.tramas = [
  {
    nombre: 'El pueblo bajo el agua',
    papeles: [
      ['Un ladrillo suelto', 'Detrás de la ventana tapiada no hay calle. Hay presión. La pared está fría y suda.'],
      ['Un recorte de 1961', '«El pantano cubrirá el pueblo en primavera. Solo asomará el campanario». La foto es de esta torre.'],
      ['Una lista de vecinos', 'Hay familias que se negaron a irse. Los apellidos os suenan: son los vuestros.'],
      ['Una carta sin enviar', '«Si no nos escuchan ahora, que nos escuchen nuestros nietos. La campana llamará».'],
      ['Un pez en el pasillo', 'Vivo. Dando coletazos. La grieta del techo gotea desde el martes.']
    ],
    verdad: 'La academia es el pueblo que ahogaron, y la clase son los nietos de quienes firmaron o callaron. {K} se crio con esa historia. «Yo solo toqué la campana».',
    sinCerebro: 'La academia es un pueblo hundido. La última vecina programó a Campano para que nadie olvidara. Murió hace veinte años, y él siguió pasando lista.',
    fuera: 'Suben por la torre y salen a la superficie de un pantano. Al amanecer, en la orilla, hay un señor pescando que no se cree nada.'
  },
  {
    nombre: 'Máxima audiencia',
    papeles: [
      ['Una luz roja', 'Las cámaras tienen piloto. Se enciende justo antes de que pase algo importante. Antes.'],
      ['Un guion en la basura', '«Discuten en el comedor (mejorar)». La escena ocurrió ayer, palabra por palabra.'],
      ['Una nota de producción', '«La trama romántica funciona. La del comedor, no. Subid la tensión para el jueves».'],
      ['Cartas de fans', 'Un saco entero. Hay un club que os odia y otro que ha elegido vuestro próximo peinado.'],
      ['Un cartel', '«Temporada 12. Esta vez, tú decides quién muere».']
    ],
    verdad: 'Cada crimen se ha emitido en directo, con anuncios. {K} escribía los guiones y también quería salir en pantalla. «La audiencia nunca fue tan alta. ¿Eso no os emociona?».',
    sinCerebro: 'El programa se canceló hace años. Nadie avisó a Campano, que sigue emitiendo cada noche para cero espectadores.',
    fuera: 'Fuera hay un plató vacío, un letrero de «aplausos» y un guardia de seguridad que pide un autógrafo.'
  },
  {
    nombre: 'La duodécima vez',
    papeles: [
      ['Una marca en el pupitre', 'Alguien grabó once rayas. La madera está gastada en el mismo sitio donde apoyas tú la mano.'],
      ['Un diario', 'La letra es tuya. No recuerdas haberlo escrito. «Si lees esto, vuelve a no fiarte».'],
      ['Una foto de clase', 'Estáis todos, sonriendo, en este patio. La fecha es de hace cuatro años.'],
      ['Un frasco vacío', 'Etiqueta: «Olvido. Una cucharada antes de empezar el curso». Hay once cajas.'],
      ['Una cicatriz', 'Médicamente curada hace tres cursos. ¿Quién te la hizo? La persona de al lado aparta la mirada.']
    ],
    verdad: 'Habéis jugado once veces y once veces os han borrado la memoria. {K} es la única persona que pidió recordar. «Al principio quería salvaros. Eso fue por la cuarta».',
    sinCerebro: 'Habéis jugado once veces. Firmasteis para olvidar algo que hicisteis juntos, y Campano solo cumple el contrato.',
    fuera: 'Fuera les esperan once cumpleaños perdidos, la compra sin hacer y un mundo que ha cambiado de móvil tres veces.'
  },
  {
    nombre: 'El refugio',
    papeles: [
      ['Aire filtrado', 'El aire huele a nuevo. Demasiado. Los filtros tienen fecha de caducidad y faltan tres semanas.'],
      ['Una radio', 'Solo hay estática. A las 03:14, una voz lee números. Cada noche lee uno menos.'],
      ['Un plano', 'La academia tiene cuarenta plantas hacia abajo. Vosotros vivís en la primera.'],
      ['Un mural infantil', 'El sol está pintado de negro. Debajo, con letra de niño: «así era».'],
      ['Un folleto', '«Refugio Campanario. Plazas limitadas. Selección natural garantizada».']
    ],
    verdad: 'Fuera se acabó todo, o eso creía {K}: no había comida para tanta gente y diseñó un juego para que eligierais vosotros quién sobraba. «No quería que me tocara decidir».',
    sinCerebro: 'Era un refugio. Los adultos se fueron a buscar ayuda y dejaron a Campano al cargo. Nadie le explicó qué significaba «reducir gastos».',
    fuera: 'Abren la compuerta con miedo. Hay hierba. Hay pájaros. El fin del mundo terminó hace años y nadie fue a avisar.'
  },
  {
    nombre: 'Los originales',
    papeles: [
      ['Un número en la nuca', 'Todos lleváis uno, muy pequeño. El tuyo acaba en B.'],
      ['Una camilla de más', 'Hay una por persona. Las sábanas están dobladas, las correas gastadas.'],
      ['Una esquela', 'Es la tuya. Con foto y todo. Dice que te querían mucho y que fue rápido.'],
      ['Una factura', '«Copia completa, talento incluido. Memoria hasta los veinte. Garantía: un curso».'],
      ['Una puerta con ojo de buey', 'Al otro lado duerme gente. Duerme gente con vuestra cara.']
    ],
    verdad:
      'Sois copias de una clase que murió en un accidente de autobús. {K} era la única superviviente de la original y quería entender por qué. «Cada vez os hago mejor. Y cada vez acabáis igual».',
    sinCerebro: 'Sois copias de una clase que murió en un accidente. Las familias pagaron, luego dejaron de pagar, y Campano sigue impartiendo el curso.',
    fuera: 'Salen a la calle con una vida prestada. En la primera cafetería, el camarero se queda blanco: «pero si tú...».'
  },
  {
    nombre: 'El contrato',
    papeles: [
      ['Letra pequeña', 'Bajo el reglamento hay otro, a tamaño hormiga. Hace falta una lupa y no tener miedo.'],
      ['Una firma', 'Es vuestra firma. Con sangre no: con boli Bic. Da más rabia.'],
      ['Una transferencia', 'Cada familia cobró. No todas la misma cantidad. Mejor no comparar.'],
      ['Un sobre cerrado', '«Abrir solo si pregunta por qué». Dentro, una hoja: «¿Por qué no?».'],
      ['Una silla en el despacho', 'Tiene una placa con el nombre del próximo director. Está en blanco y huele a pintura.']
    ],
    verdad: 'La academia busca a quien la dirija el curso que viene, y los crímenes son la entrevista. {K} ya había conseguido el puesto. «Solo necesitaba a mi sustituto».',
    sinCerebro: 'La academia busca director nuevo desde hace décadas. Campano ha rechazado a todo el mundo, y empieza a sospechar que no quiere jubilarse.',
    fuera: 'Fuera, un funcionario les entrega un justificante de haber estado encerrados. Falta un sello. Hay que volver mañana.'
  }
];

Contenido.topos = [
  {
    id: 'chantaje',
    nombre: 'Topo a la fuerza',
    indicio: 'Alguien ha dejado una bandeja vacía en el despacho del director. Con una nota: «gracias por lo de ayer».',
    titulo: 'Había un topo',
    revelacion: '{T} le pasaba información a Campano desde el primer día. No lo niega. «Tenía a {Q}», dice. «¿Qué habríais hecho?».',
    explica: ['«Podrías habérmelo contado».', '«Me enseñó su foto con la puerta de casa al fondo. Era de esa misma mañana. ¿Qué te iba a contar?».'],
    afinidad: -2,
    final: '{T} abre la caja fuerte del despacho a la primera. De algo tenía que servir.'
  },
  {
    id: 'sinsaberlo',
    nombre: 'Topo sin saberlo',
    indicio: 'El director sabe lo que se dijo anoche en un cuarto cerrado. Con chistes incluidos.',
    titulo: 'El micro estaba dentro',
    revelacion: 'A {T} le pitan los oídos cada vez que habla el director. Le miran una muela: hay un micrófono. {T} llora. Llevaba semanas delatando a todo el mundo sin saberlo.',
    explica: ['«No ha sido culpa tuya».', '«Te conté lo de tu hermano aquí mismo. Te lo conté y él lo oyó. Dime otra vez que no es culpa mía».'],
    afinidad: 1,
    final: 'La muela de {T} aún emite. La usan para engañar a la sala de control.'
  },
  {
    id: 'fan',
    nombre: 'Topo voluntario',
    indicio: 'En la taquilla de alguien hay un póster del director. Firmado. Con un corazón.',
    titulo: 'Club de fans',
    revelacion: '{T} no tiene excusa ni la busca: ayuda a Campano porque le parece divertido. «¿Qué? Vosotros coleccionáis imanes».',
    explica: ['«¿Pero por qué?».', '«Porque él me eligió a mí. Nadie me había elegido para nada. Ya sé cómo suena».'],
    afinidad: -4,
    final: '{T} pide quedarse. Nadie insiste.'
  },
  {
    id: 'doble',
    nombre: 'Agente doble',
    indicio: 'Los informes del director están llenos de datos falsos. Alguien le miente con mucho cariño.',
    titulo: 'Jugaba para los dos',
    revelacion: '{T} era el topo de Campano. Y le ha contado cien trolas seguidas: planos inventados, amistades falsas, un hermano gemelo. Jugaba con la clase desde el principio.',
    explica: ['«¿Y cómo sé que ahora dices la verdad?».', '«No lo sabes. Por eso te guardé esto». Le da la lista completa de mentiras, numerada.'],
    afinidad: 3,
    final: 'Gracias a los planos falsos de {T}, el director ha tapiado la puerta equivocada.'
  },
  {
    id: 'policia',
    nombre: 'Policía de incógnito',
    indicio: 'Alguien ha dejado una placa en el fondo de la cisterna. No es de plástico.',
    titulo: 'Placa y pijama',
    revelacion: '{T} no es estudiante: es policía y se infiltró para encontrar al cerebro. Se quedó sin refuerzos, sin plan y sin pijama limpio.',
    explica: ['«Pudiste sacarnos de aquí».', '«Pedí refuerzos el primer día. Me contestó el director. Con mi clave. Hay alguien de los míos dentro».'],
    afinidad: 2,
    final: 'El último informe de {T} sí llegó fuera. Hay sirenas, muy lejos.'
  },
  {
    id: 'actor',
    nombre: 'Actor contratado',
    indicio: 'Aparece una nómina a nombre de «Alumno 7». Con pluses por nocturnidad.',
    titulo: 'Le pagaban por horas',
    revelacion: '{T} cobra. Contestó a un anuncio: «se buscan intérpretes, buen ambiente». Creía que las muertes eran de mentira. Ha dejado de creerlo.',
    explica: ['«¿Ni siquiera eres así de verdad?».', '«El papel decía “antipático, muere en el tercero”. Lo cambié el día que me guardaste postre».'],
    afinidad: -1,
    final: '{T} pregunta si alguien sabe a quién se le reclama un finiquito.'
  },
  {
    id: 'familia',
    nombre: 'Familia del cerebro',
    indicio: 'En una foto del despacho hay dos niños en la playa. Una de las caras está recortada.',
    titulo: 'La cara recortada',
    revelacion: 'La cara que faltaba en la foto es la de {T}. Sabe quién dirige todo esto: es de su familia. No va a decir el nombre. «Es que sigue siendo de mi familia».',
    explica: ['«Di el nombre».', '«Me enseñó a montar en bici. No puedo. Pregúntame mañana. Por favor, pregúntame mañana».'],
    afinidad: -2,
    final: '{T} y {MM} se reconocen sin decir nada. La foto era de los dos.'
  },
  {
    id: 'falso',
    nombre: 'Falso topo',
    indicio: 'Alguien deja notas acusando a {T}. Con flechas. Muchas flechas.',
    titulo: 'El topo que no era',
    revelacion: 'Toda la clase señala a {T}: tiene un transmisor en la maleta. Pero la maleta la hizo {U}. El topo era quien más gritaba «¡topo!».',
    explica: ['«Te llamé de todo».', '«Ya. Lo peor es que me lo creí un rato. Pensé: igual soy yo y no me acuerdo».'],
    afinidad: 2,
    final: '{U} pide perdón a {T}. {T} le hace esperar un poco.',
    culpaAOtro: true
  },
  {
    id: 'dormido',
    nombre: 'Topo dormido',
    indicio: 'A las tres de la mañana alguien camina por el pasillo con los ojos cerrados y va dejando informes.',
    titulo: 'Informes a medianoche',
    revelacion: '{T} redacta informes dormid{T:o|a|e}. Con letra perfecta y numerados. Despiert{T:o|a|e} no se acuerda de nada. La hipnosis venía en el contrato.',
    explica: ['«¿Qué soñabas?».', '«Que estaba en clase y un profesor muy amable me pedía que le contara mi día».'],
    afinidad: 0,
    final: 'Dormid{T:o|a|e}, {T} dicta la contraseña de la última puerta.'
  },
  {
    id: 'arrepentido',
    nombre: 'Topo arrepentido',
    indicio: 'Bajo la puerta de todos aparece la misma nota: «lo siento mucho». Sin firma.',
    titulo: 'Se levanta en la cena',
    revelacion: '{T} se pone en pie en mitad de la cena. «El topo soy yo. Lo dejo hoy». Deja el transmisor en la sopera. Nadie cena sopa.',
    explica: ['«¿Qué ha cambiado?».', '«Ayer me pidió un informe sobre ti. Empecé a escribirlo y me salía una carta».'],
    afinidad: 1,
    final: 'El transmisor de la sopera sigue funcionando. Por ahí entra la voz de fuera.'
  }
];

// [de qué caracteres, a cuál, título, texto].
Contenido.girosCaracter = [
  [
    ['ingenuo', 'sonador'],
    'rencoroso',
    'Ya no se lo cree',
    '{A} descubre que llevaban semanas tomándole el pelo. Con lo de la llave, con lo del riñón, con todo. Sonríe, saca un cuaderno nuevo y pregunta cómo se escribe cada nombre.'
  ],
  [['mandon', 'perfeccionista'], 'sonador', 'Que se quede torcido', '{A} mira el cuadro torcido del pasillo y no lo toca. Se sienta debajo. «¿Habéis visto qué bonita es la pared?».'],
  [['solitario'], 'celoso', 'Ahora no quiere irse', '{A}, que comía en la mesa del fondo, lleva tres días sin separarse del grupo. Pregunta quién se va, con quién y cuándo vuelve.'],
  [['sarcastico', 'competitivo'], 'nostalgico', 'Sin segundas', '{A} dice algo bonito de la primera semana. Todos esperan el chiste. No hay chiste. {A} tampoco sabe dónde se ha metido.'],
  [['hiperactivo'], 'solitario', 'Se ha parado', '{A} lleva una hora sentad{A:o|a|e} en el mismo escalón. Nadie le había visto las manos quietas. Pide, por favor, que no se siente nadie al lado.'],
  [['rencoroso', 'celoso'], 'ingenuo', 'Cuenta nueva', '{A} quema la lista. Delante de todos. «Ya está. Empezamos de cero. ¿Qué tal? Me llamo {A}».'],
  [['supersticioso', 'nostalgico'], 'sarcastico', 'Se acabó la fe', '{A} tira los amuletos y las fotos al cubo. «Qué bien han funcionado, ¿eh?». Aplaude muy despacio.'],
  [['optimista', 'buenazo', 'leal'], 'frio', 'Se le cae la sonrisa', '{A} deja de sonreír a mitad de una frase. «Qué cansancio, de verdad». Habla con otra voz. La de siempre era la falsa.'],
  [['miedica'], 'impulsivo', 'Se acabó el miedo', '{A} abre su puerta de una patada. «He dormido cuatro horas en nueve días. Ya no me queda miedo. Me queda mala leche».'],
  [['chulo', 'bocazas'], 'miedica', 'Se le oye llorar', 'Pillan a {A} hablando con el espejo: «tú puedes, tú puedes, tú puedes». Le tiemblan hasta las pestañas. Todo era fachada.'],
  [['pasota'], 'leal', 'Le importaba', '{A}, a quien todo le daba igual, ha tapiado su puerta con fotos de la clase. Sabe el cumpleaños de todo el mundo.'],
  [['bromista'], 'misterioso', 'El último chiste', '{A} ya no cuenta chistes. Mira a la gente y sonríe, como si supiera el final. Daban menos miedo los chistes.'],
  [['frio', 'empollon', 'desconfiado'], 'dramatico', 'Se rompe el hielo', '{A} se echa a llorar porque se ha acabado el pan. No era por el pan. Llevaba desde el primer día sin llorar.'],
  [['liante', 'cotilla'], 'buenazo', 'Dice la verdad', '{A} devuelve, uno a uno, todos los objetos que había robado. Con disculpa y lacito. Hay cosas que nadie había echado en falta.'],
  [['impulsivo'], 'frio', 'Demasiada calma', '{A} no ha gritado en todo el día. Habla bajito y lo mide todo. Quien le conoce ha empezado a sentarse cerca de la puerta.'],
  [['misterioso'], 'cotilla', 'Resulta que habla', '{A} rompe su silencio y no hay quien lo pare. Llevaba tres semanas guardándose opiniones sobre todo el mundo.'],
  [['dramatico'], 'leal', 'Sin público', '{A} cuida de los heridos toda la noche y no se lo cuenta a nadie. No estaba actuando.']
];

// [id, título, texto]. {O} es el talento falso y {R} el de verdad.
Contenido.girosTalento = [
  ['falso', 'Talento falso', '{A} no es {O}. Nunca lo fue. En su expediente, bajo una pegatina, pone lo que es en realidad: {R}.'],
  ['doble', 'Tenía dos', 'Todo el mundo conoce a {A} por ser {O}. Lo que nadie sabía es que fuera de aquí cobraba por otra cosa: {R}.'],
  ['despierta', 'Le sale solo', '{A} coge un objeto ajeno y sabe usarlo a la perfección. No lo ha hecho en su vida. O eso creía: {R}.'],
  ['cambio', 'Expedientes cambiados', 'Alguien cambió las fichas el primer día. {A} no era {O}. Su sitio en esta academia era otro: {R}.']
];

// Por qué lo escondía: [pregunta, respuesta].
Contenido.porTalento = {
  falso: [
    ['«¿Por qué no me lo dijiste a mí?».', '«Porque con el otro talento me dejaban sentarme con vosotros».'],
    ['«¿Desde cuándo mientes?».', '«Desde que vi lo que les pasaba a quienes tienen el mío. Los buscan. No para felicitarlos».'],
    ['«¿De qué tenías miedo?».', '«De que me pidierais que lo usara. La última vez alguien salió herido».'],
    ['«¿Te daba vergüenza?».', '«En mi casa no se podía nombrar. Me salía mejor inventar uno que dar lástima».'],
    ['«Nos habría venido bien saberlo».', '«Por eso me callé. El director elige primero a quien es útil».'],
    ['«¿Quién más lo sabía?».', '«Nadie. Bueno, una persona. Ya no está, así que pensé: ahora o nunca».']
  ],
  doble: [
    ['«¿Dos? ¿Y te callas uno?».', '«Uno lo elegí yo. El otro me lo enseñaron a golpes. Adivina cuál os conté».'],
    ['«¿Cobrabas por eso?».', '«Pagaba la residencia de mi abuela. No lo hacía por gusto».'],
    ['«¿Por qué ahora?».', '«Porque anoche me hizo falta. Y me dio miedo lo bien que se me sigue dando».'],
    ['«¿Lo sabe el director?».', '«Me trajo por ese. El otro le da igual. Quería ver cuánto aguantaba sin usarlo».']
  ],
  despierta: [
    ['«¿Cómo has sabido hacer eso?».', '«Mis manos se acuerdan. Yo no. Alguien me borró una parte».'],
    ['«Me estás asustando».', '«Yo me asusto más. Lo sé hacer, y no sé a quién se lo he hecho».'],
    ['«¿Quién te enseñó?».', '«Mi madre tarareaba mientras lo hacía. Acabo de acordarme de la canción».']
  ],
  cambio: [
    ['«Entonces, ¿de quién es la plaza?».', '«De alguien que no quería venir. Creo que la cambió para librarse. Yo habría hecho lo mismo».'],
    ['«¿Lo sabías?».', '«Desde el segundo día. Pero nadie me había presentado nunca por algo tan bonito, y me dejé llevar».'],
    ['«¿Quién cambió las fichas?».', '«Alguien que me conocía. Quería que el director buscara en el sitio equivocado. Me estaba protegiendo».']
  ]
};

// Muertos que de pronto importan: [título, texto, efecto].
Contenido.fantasmas = [
  ['Una carta de {X}', 'Bajo la baldosa suelta de {X} hay una carta: «Si leéis esto, ya no estoy. Sé algo de quien manda». Lo que sabía cabe en una línea.', 'pista'],
  ['La llave de {X}', 'La chaqueta de {X} tiene un bolsillo cosido. Dentro hay una llave que no abre ninguna puerta de esta planta. De momento.', 'llave'],
  ['{X} ya había estado aquí', 'Aparece una orla de hace años. {X} sale en la segunda fila, con la misma edad. Al pie: «única persona que no quiso irse».', 'nada'],
  ['La grabación de {X}', '{X} grababa todas las noches. En la última cinta se oye su puerta, unos pasos y un «ah, eres tú» dicho con alivio.', 'nada'],
  ['Lo que hacía {X} de noche', 'No eran paseos. {X} llevaba semanas excavando un túnel con una cuchara. Faltan dos metros. Alguien coge la cuchara.', 'llave'],
  ['{X} y {Y}', '{Y} se queda blanc{Y:o|a|e} al ver la foto de la cartera de {X}: es de su propia casa. {X} era de su familia y no encontró el momento de decírselo.', 'amigo'],
  ['El cuaderno de {X}', '{X} apuntaba quién mentía y cuándo. Hay una página dedicada al cerebro, con una sola observación subrayada tres veces.', 'pista'],
  ['{X} no cayó por casualidad', 'En el despacho hay una lista de alumnos con una cruz. La de {X} está puesta antes de empezar el curso. Alguien quería que no llegara al final.', 'nada'],
  ['El plan de {X}', '{X} dejó escrito, paso a paso, cómo apagar la megafonía. Falta el último paso. {Y} cree saber cuál es.', 'llave'],
  ['Cumpleaños de {X}', 'Hoy habría cumplido años. En su taquilla hay regalos para toda la clase, envueltos y con nombre. Los había hecho a mano.', 'amigo'],
  ['La voz de {X}', 'A las 03:14, por megafonía, se oye a {X}: «no comáis del segundo plato». Era una grabación programada. Hoy, el segundo plato lo prueba el cubo de la basura.', 'nada'],
  ['Quien votó por {X}', '{X} pudo salvarse. El director le ofreció irse el segundo día, a cambio de un nombre. Aquí está el papel, en blanco y firmado.', 'amigo']
];

Contenido.motin = [
  ['Se acabó', '{A} se sube a la mesa del comedor. «¿Cuántos somos nosotros? ¿Cuántos directores hay? Pues eso». {B} y {C} se levantan. Luego, casi todos.'],
  ['A por él', 'Sillas, sartenes, un extintor y {A} al frente. Durante once minutos, parece que van a ganar. Campano sale volando por una ventana pintada.']
];

Contenido.fuga = [
  ['La salida', '{A} encuentra un conducto que huele a calle. Solo cabe una persona, y muy justa. «Vuelvo con ayuda», dice. Nadie sabe si creerle.'],
  ['Un golpe al otro lado', 'Se oye correr a {A} por el conducto. Se oye un portazo. Luego nada. El director silba y dice que no tiene ni idea de qué le hablan.']
];

Contenido.vuelve = [
  'La puerta se abre desde fuera',
  'La puerta principal cruje antes de que nadie la toque. Al otro lado, con barro hasta las orejas y una barra de hierro, está {A}. «He tardado porque había atasco».'
];

Contenido.banquete = [
  ['Cena de gala', 'Mantel blanco, velas y siete platos. En los postres, el director sonríe: «Todos habéis tomado veneno. Hay antídoto para todos menos para una persona. Buen provecho».'],
  ['El último vaso', '{A} mira el último vaso y se lo pone en la mano a {B}. «Bebe, que se calienta». {B} no se da cuenta hasta que ya ha bebido.']
];

Contenido.finales = {
  esperanza: ['Se abre la puerta', 'Voto unánime. La alarma se apaga y la puerta principal cruje.'],
  sacrificio: [
    'Alguien tiene que sujetar la puerta',
    'La salida solo sigue abierta si alguien aguanta la palanca, y la palanca está dentro. {S} sonríe: «Tirad, que se escapa el calor». Y la sujeta hasta que pasa todo el mundo.'
  ],
  desesperacion: ['Nadie sale', 'Puede más el miedo a lo que haya fuera. La puerta vuelve a cerrarse. Campano reparte horarios nuevos: el curso empieza el lunes.']
};
