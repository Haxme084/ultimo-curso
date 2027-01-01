// RELACIONES: lo que une a la gente, cómo evoluciona y qué hay debajo.
// Huecos: {A}, {B}, {C} son personas; {V} la víctima; {K} quien mata; {H} a quien se acusa.
// Género: {A:o|a|e} escribe la letra según sea él, ella o elle. {AB:os|as|es} concuerda con dos personas.

// Se conocían de antes. {A} es la persona mayor de las dos. edad: min (las dos), mayor (una), dif (años de diferencia), max (diferencia máxima).
// Solo cuenta si las edades importan. fondo: la verdad que sale más tarde. No cambies el orden: las partidas lo usan; añade al final.
Contenido.previas = [
  {
    que: 'Amistad de la infancia',
    edad: { max: 4 },
    como: 'Crecieron en la misma calle y se saben el teléfono de casa del otro.',
    afinidad: 5,
    fondo: 'De niños rompieron algo juntos y solo castigaron a {A}. {B} nunca lo confesó. Lleva quince años siendo muy buena persona con {A} por eso.'
  },
  {
    que: 'Primos',
    como: 'Comparten abuela, veranos y una bronca por una herencia de tres sillas.',
    afinidad: 3,
    familia: true,
    fondo: 'La bronca de las sillas era mentira. {A} renunció a la herencia para que {B} pudiera estudiar, y prefirió que le tomara por avaricios{A:o|a|e}.'
  },
  {
    que: 'Ex',
    edad: { max: 12 },
    como: 'Lo dejaron hace un año. Por mensaje. Con faltas de ortografía.',
    afinidad: -3,
    romance: true,
    fondo: '{A} no rompió por falta de amor. Alguien le amenazó con hacer daño a {B}. El mensaje con faltas lo escribió temblando.'
  },
  {
    que: 'Compartían piso',
    edad: { min: 20 },
    como: 'Dos años de convivencia. Aún se deben la factura del gas.',
    afinidad: 1,
    fondo: 'El gas lo pagó {A}. También el alquiler de tres meses, cuando {B} se quedó sin trabajo. {B} cree que fue un error del banco.'
  },
  {
    que: 'Rivales',
    edad: { max: 3 },
    como: 'Llevan desde los doce años quedando segundo por culpa del otro.',
    afinidad: -3,
    fondo: '{A} se dejó ganar una vez, la que de verdad contaba. {B} lo sabe desde el primer día y no se lo perdona.'
  },
  {
    que: 'Amigos por internet',
    como: 'Hablaron tres años cada noche. Aquí se han visto la cara por primera vez.',
    afinidad: 4,
    fondo: '{A} no era quien decía ser en aquellas charlas. Lo único verdadero era el cariño. {B} ya se había dado cuenta al tercer mes.'
  },
  {
    que: 'Deuda pendiente',
    como: 'Uno le debe dinero al otro. No se ponen de acuerdo en cuál.',
    afinidad: -2,
    fondo: 'El dinero era para un entierro. {A} se lo dejó a {B} sin preguntar, y desde entonces finge que no se acuerda de la cantidad.'
  },
  {
    que: 'Un verano',
    edad: { max: 4 },
    como: 'Se conocieron en un campamento y no volvieron a escribirse. Hasta hoy.',
    afinidad: 3,
    romance: true,
    fondo: '{A} sí escribió. Cuarenta cartas. Alguien en casa de {B} las guardaba en un cajón.'
  },
  {
    que: 'Jefe y becario',
    edad: { mayor: 27, dif: 6 },
    como: '{A} era quien firmaba los contratos. {B} hacía los cafés.',
    afinidad: -2,
    fondo: 'El proyecto que hizo famos{A:o|a|e} a {A} era de {B}. Los dos lo saben. Esperan a que lo diga el otro.'
  },
  {
    que: 'Una noche rara',
    como: 'Coincidieron en un ascensor averiado seis horas. No hablan de ello.',
    afinidad: 2,
    fondo: 'En aquel ascensor había una tercera persona. {A} y {B} se prometieron no decirlo.'
  },
  {
    que: 'Hermanos',
    edad: { max: 15 },
    como: 'Mismos padres, misma habitación toda la vida. {A} apuntó a {B} a este viaje sin avisar.',
    afinidad: 4,
    familia: true,
    fondo: '{A} inscribió a {B} para alejarle de alguien peligroso de fuera. Pensaba que aquí estaría a salvo.'
  },
  {
    que: 'Mellizos',
    edad: { max: 0 },
    como: 'Nacieron con once minutos de diferencia y todavía discuten quién llegó primero.',
    afinidad: 6,
    familia: true,
    fondo: 'Cada vez que uno ha mentido, el otro lo ha notado en la tripa. A {A} le duele la tripa desde el lunes.'
  },
  {
    que: 'Hermanastros',
    edad: { max: 15 },
    como: 'Se conocieron en una boda que ninguno quería. Les sentaron juntos.',
    afinidad: -2,
    familia: true,
    fondo: '{A} guarda la corbata que {B} le prestó en aquella boda. Es lo primero que le prestó alguien de esa casa.'
  },
  {
    que: 'Ex que siguen quedando',
    edad: { min: 18 },
    como: 'Rompieron tres veces. La última fue ayer, o eso creen.',
    afinidad: 2,
    romance: true,
    fondo: 'Nunca es {A} quien llama. Lo cuenta siempre al revés para que no dé pena.'
  },
  {
    que: 'Compañeros de atraco',
    edad: { min: 22 },
    como: 'Un trabajo, hace años. Salió bien. Uno de los dos no cobró.',
    afinidad: -1,
    fondo: 'Quien no cobró fue {A}. Le dio su parte a la familia del vigilante. {B} acaba de enterarse.'
  },
  {
    que: 'Médico y paciente',
    edad: { mayor: 28 },
    como: '{A} le salvó la vida a {B} en un hospital. No le ha contado lo que vio en el informe.',
    afinidad: 3,
    fondo: 'El informe decía que a {B} le quedaba poco. Era de otra persona. {A} se dio cuenta ayer y no sabe cómo contarlo.'
  },
  {
    que: 'Testigos de lo mismo',
    edad: { min: 18 },
    como: 'Vieron un accidente y declararon cosas distintas.',
    afinidad: -3,
    fondo: '{A} mintió para proteger a {B}: era {B} quien conducía.'
  },
  {
    que: 'Comprometidos',
    edad: { min: 24 },
    como: 'Se casaban en primavera. Ya estaban pagadas las croquetas.',
    afinidad: 6,
    romance: true,
    fondo: '{A} llevaba dos meses buscando la forma de aplazar la boda. Aquí dentro ha dejado de querer aplazarla.'
  },
  {
    que: 'El casi',
    edad: { max: 12 },
    como: 'Hubo un tren, una estación y uno de los dos no apareció.',
    afinidad: 1,
    romance: true,
    fondo: '{A} sí fue a la estación. Vio a {B} tan feliz con su maleta que no se atrevió a subir.'
  },
  {
    que: 'Tutor y tutelado',
    edad: { mayor: 32, dif: 12 },
    como: '{A} se hizo cargo de {B} cuando no quedaba nadie más.',
    afinidad: 5,
    familia: true,
    fondo: '{A} conoció a la familia de {B} mucho antes de aquello. Y tuvo algo que ver con que faltara.'
  },
  {
    que: 'Le copió el examen',
    edad: { max: 3 },
    como: '{B} copió el examen de {A}. Castigaron a {A}.',
    afinidad: -3,
    fondo: 'Quien se chivó fue {A}, sin querer. Prefirió cargar con el castigo a confesarlo.'
  },
  {
    que: 'Mismo equipo',
    edad: { max: 4 },
    como: 'Jugaron tres años juntos. {A} falló el último penalti y {B} no le ha vuelto a pasar el balón.',
    afinidad: -1,
    fondo: '{A} falló a propósito. El otro equipo tenía ingresada a su entrenadora.'
  },
  {
    que: 'Vecinos de arriba y abajo',
    como: 'Se conocen por los golpes en el techo. Nunca se habían visto la cara.',
    afinidad: 1,
    fondo: 'Cuando los padres de {B} gritaban, {A} ponía la música alta para que {B} no los oyera.'
  },
  {
    que: 'El mismo autobús',
    como: 'Cogieron el mismo autobús cuatro años. Se saben los horarios, no los nombres.',
    afinidad: 2,
    fondo: '{A} se bajaba tres paradas después de la suya para no acabar la conversación.'
  },
  {
    que: 'Dejaron de hablarse',
    edad: { max: 3 },
    como: 'Eran inseparables hasta que {A} se cambió de grupo. Nadie explicó nada.',
    afinidad: -3,
    fondo: '{A} se fue porque amenazaron con ir a por {B} si seguían juntos.'
  },
  {
    que: 'Le daba clases',
    como: '{A} le daba clases particulares a {B}. Aprobó. No le dio las gracias.',
    afinidad: 1,
    fondo: '{B} suspendía a propósito para que no se acabaran las clases.'
  },
  {
    que: 'Elecciones de clase',
    edad: { max: 3 },
    como: '{A} y {B} se presentaron a delegado. Ganó {A} por un voto.',
    afinidad: -2,
    fondo: 'El voto que decidió las elecciones fue el de {B}. Votó a {A}.'
  },
  {
    que: 'Le mentía por internet',
    edad: { max: 6 },
    como: '{A} habló seis meses con {B} con un nombre falso. {B} acaba de atar cabos.',
    afinidad: -3,
    fondo: 'Empezó como una broma. {A} siguió porque era la única persona que le escuchaba.'
  }
];

// Historias entre dos personas que avanzan un paso por capítulo.
// pasos: [texto, estado de la relación, afinidad, 1 si pasan a ser pareja]. «LIO» pone una escena de romance al azar.
// asesino: A o B si el motivo solo tiene sentido con esa persona matando. siMuere: lo que hace {F}, quien queda.
Contenido.arcos = [
  {
    nombre: 'Rivales con respeto',
    caracteres: ['chulo', 'impulsivo', 'empollon', 'frio', 'competitivo'],
    pasos: [
      ['{A} y {B} compiten por todo: quién come antes, quién duerme menos, quién respira mejor.', 'Rivales', -1.5],
      ['{A} se cae en plena carrera contra {B}. {B} podría ganar. {B} vuelve a por {A}.', 'Rivales que se respetan', 2],
      ['«Si alguien va a matarte, que sepas que me va a sentar fatal», le dice {A} a {B}. Es lo más bonito que ha dicho en su vida.', 'Rivales inseparables', 3]
    ],
    fondo: '{A} empezó a competir con {B} el día que le oyó decir que, sin alguien a quien ganar, no se levantaría de la cama.',
    siMuere: '«Me debía la revancha», repite {F}. «Me debía la revancha».',
    motivo: '{K} y {V} llevaban todo el curso compitiendo. Esa noche {V} dijo que ganaría también a esto. {K} no supo perder.'
  },
  {
    nombre: 'Uña y carne que se tuerce',
    caracteres: ['leal', 'desconfiado', 'liante', 'celoso'],
    pasos: [
      ['{A} y {B} no se separan ni para lavarse los dientes.', 'Inseparables', 4],
      ['{B} encuentra una nota de {A} con una lista de personas prescindibles. {B} sale en ella, con interrogante.', 'Amistad con dudas', -3],
      ['{A} jura que la lista no era suya. {B} asiente. Desde entonces cierra con llave.', 'Amistad rota', -4]
    ],
    fondo: 'La lista era de {A}, sí. Pero no de quién sobraba: de a quién había que esconder primero si empezaban las muertes.',
    siMuere: '{F} saca la nota arrugada. «Nunca le pregunté. Me dio miedo la respuesta».',
    motivo: '{K} encontró su nombre en una lista escrita por {V}, su mejor amistad. Llevaba días esperando el golpe y prefirió darlo primero.',
    asesino: 'B'
  },
  {
    nombre: 'Rollo sin compromiso',
    romance: true,
    pasos: [
      ['LIO', 'Rollo', 2],
      ['«Esto es solo un rollo», dice {A}. «Totalmente», dice {B}. Llevan media hora de la mano.', 'Rollo que ya no es solo rollo', 2],
      ['LIO', 'Pareja, aunque lo nieguen', 3, 1]
    ],
    fondo: '{A} repetía que no era nada porque la última vez que dijo que era algo se quedó esperando en un aeropuerto.',
    siMuere: '«Le dije que no significaba nada», susurra {F}. «Se lo dije anoche mismo».',
    motivo: 'Para {V} era un rollo. Para {K}, no. {V} se burló delante de todos, y {K} se guardó la vergüenza hasta la noche.'
  },
  {
    nombre: 'Se odian con ganas',
    romance: true,
    pasos: [
      ['{A} y {B} discuten tan cerca que alguien podría malinterpretarlo. Todo el mundo lo malinterpreta.', 'Bronca con chispas', -2],
      ['«No te soporto», dice {A}. «Ni yo a ti», dice {B}. Y se besan. Y siguen discutiendo.', 'Amor y portazos', 4],
      ['LIO', 'Pareja a gritos', 4, 1]
    ],
    fondo: 'Gritaban para no tener que decirlo bajito.',
    siMuere: '{F} grita al cuerpo que se levante, que no ha terminado de discutir.',
    motivo: '{K} y {V} rompieron por cuarta vez en una semana. {V} contó por ahí cosas que eran solo de los dos.'
  },
  {
    nombre: 'Quien enseña y quien aprende',
    caracteres: ['empollon', 'leal', 'miedica', 'buenazo', 'perfeccionista'],
    pasos: [
      ['{A} toma a {B} bajo su ala. {B} no lo había pedido, pero trae cuaderno.', 'Maestría y aprendiz', 2],
      ['{B} supera a {A} por primera vez. {A} aplaude medio segundo tarde.', 'Aprendiz aventajado', 1],
      ['«Ya no me necesitas», dice {A}. «Ya», dice {B}, y se queda.', 'Como familia', 3]
    ],
    fondo: '{A} tuvo otro aprendiz. Le exigió demasiado. A {B} no le ha levantado la voz ni una vez, y ahora se sabe por qué.',
    siMuere: '{F} abre el cuaderno por la última lección. Está a medias.',
    motivo: '{V} le había enseñado todo a {K} y pensaba contar de quién eran las ideas en realidad. {K} no iba a volver a ser nadie.',
    asesino: 'B'
  },
  {
    nombre: 'Una deuda',
    caracteres: ['liante', 'chulo', 'bocazas', 'rencoroso'],
    pasos: [
      ['{A} le salva el pellejo a {B} y le recuerda que ahora le debe una. Se lo recuerda cada hora.', 'Favor pendiente', 0],
      ['{A} quiere cobrarse el favor y no dice cómo. {B} empieza a hacer cuentas.', 'Deuda que pesa', -3],
      ['{B} paga. Nadie sabe con qué. {A} ya no presume de nada.', 'Cuenta saldada, de aquella manera', -2]
    ],
    fondo: '{A} recordaba el favor cada hora porque le daba miedo que, sin deuda, {B} dejara de hablarle.',
    siMuere: '«Estamos en paz», dice {F}, y suena a cualquier cosa menos a paz.',
    motivo: '{V} quiso cobrarse el favor que le debía {K}: que mintiera en el próximo juicio. {K} se cansó de deber.',
    asesino: 'B'
  },
  {
    nombre: 'Un secreto a medias',
    caracteres: ['cotilla', 'misterioso', 'frio', 'solitario'],
    pasos: [
      ['{A} y {B} encuentran algo detrás de un cuadro y acuerdan no contarlo.', 'Comparten un secreto', 2],
      ['{B} quiere hablar. {A} le recuerda lo que prometieron. Lo recuerda muy cerca de su oído.', 'Secreto incómodo', -2],
      ['El hueco de detrás del cuadro está vacío. {A} y {B} se miran. Ha sido uno de l{AB:os|as|es} dos.', 'Ya no se fían', -3]
    ],
    fondo: 'El hueco lo vació {A}. La última página llevaba el nombre de {B}, y prefirió que le tomaran por traidor{A:|a|e}.',
    siMuere: '«Lo que encontramos era una lista de fechas», confiesa por fin {F}. «Y hoy era una».',
    motivo: '{K} y {V} habían encontrado la agenda del director con el día de hoy marcado. {V} iba a contarlo y {K} salía en ella.'
  },
  {
    nombre: 'Amor no correspondido',
    romance: true,
    pasos: [
      ['{A} mira a {B}. {B} mira el postre. {A} querría ser el postre.', 'Le gusta, y no se entera', 1],
      ['{A} se declara con un discurso de tres folios. {B} contesta: «ostras».', 'Un «ostras» por respuesta', 0],
      ['{B} le pide a {A} que siga sentándose a su lado. «Pero así, como siempre». Duele y ayuda.', 'Amistad con herida', 2]
    ],
    fondo: '{B} dijo «ostras» porque iba a decir que sí, y a la última persona a la que se lo dijo la enterró en un mes.',
    siMuere: '«Iba a decirle que sí», dice {F}. «Me lo pensé mucho y era que sí».',
    motivo: '{K} se declaró y {V} leyó la carta en voz alta en el comedor. Hubo risas. {K} también se rio. Esa noche, no.',
    asesino: 'A'
  },
  {
    nombre: 'El fan número uno',
    caracteres: ['optimista', 'chulo', 'dramatico', 'ingenuo'],
    pasos: [
      ['{A} es fan de {B} desde el primer día. Lleva una libreta con sus frases. {B} no recuerda haber dicho ninguna.', 'Fan declarad{A:o|a|e}', 2],
      ['{A} empieza a vestirse como {B}. Y a peinarse como {B}. {B} cierra la puerta con silla.', 'Fan inquietante', -2],
      ['{A} descubre que {B} también tiene miedo. Rompe la libreta. Ahora sí se hacen amig{AB:os|as|es}.', 'Amistad sin pedestal', 3]
    ],
    fondo: '{A} no admiraba a {B}: copiaba a alguien seguro porque había olvidado cómo era ser {A}.',
    siMuere: '{F} lee en voz alta la última frase de la libreta. No era de nadie. Era suya.',
    motivo: '{K} quería ser como {V}. Descubrió que {V} se reía de su libreta con todo el mundo. Ya no quedaba nadie a quien parecerse.',
    asesino: 'A'
  },
  {
    nombre: 'Lucha por el mando',
    caracteres: ['chulo', 'impulsivo', 'empollon', 'leal', 'mandon'],
    pasos: [
      ['{A} organiza turnos. {B} organiza otros turnos. Hay quien friega dos veces.', 'Pelean por mandar', -2],
      ['Media clase sigue a {A} y la otra media a {B}. En el comedor hay una línea de cinta.', 'Dos bandos', -3],
      ['{A} y {B} quitan la cinta del suelo a la vez, sin mirarse. Mandan a medias y funciona.', 'Mando compartido', 4]
    ],
    fondo: '{B} quería mandar porque, en el último grupo que dejó en manos de otro, no volvió nadie.',
    siMuere: '{F} mira los dos turnos colgados en la pared y no sabe cuál quitar.',
    motivo: '{K} y {V} se disputaban el mando. La clase votó, ganó {V}, y {K} pidió la revancha a solas.'
  },
  {
    nombre: 'Le protege sin decirlo',
    caracteres: ['leal', 'miedica', 'misterioso', 'solitario'],
    pasos: [
      ['Alguien deja comida en la puerta de {B} cada noche. {A} siempre pasa por allí «de casualidad».', 'Le cuida a escondidas', 1],
      ['{B} pilla a {A} dejando la bandeja. No dicen nada. Se sientan en el suelo a compartirla.', 'Se cuidan', 3],
      ['«¿Por qué yo?», pregunta {B}. «Porque te pareces a alguien que no pude cuidar», dice {A}.', 'Promesa de cuidado', 3]
    ],
    fondo: '{A} tenía una persona a su cargo. Se distrajo un minuto. Lleva seis años contando ese minuto.',
    siMuere: 'Esa noche {F} deja una bandeja en la puerta de siempre. Por la mañana sigue ahí.',
    motivo: '{K} creyó que {V} quería hacer daño a la persona que cuidaba. Lo comprobó tarde y mal.',
    asesino: 'A'
  },
  {
    nombre: 'Amistad por interés',
    caracteres: ['liante', 'frio', 'cotilla', 'ingenuo'],
    pasos: [
      ['{A} se vuelve encantador{A:|a|e} con {B} de la noche a la mañana. {B} está feliz. El resto, no tanto.', 'Amistad repentina', 2],
      ['{B} escucha a {A} decir por el pasillo que le está «trabajando». Se lo calla.', 'Se deja engañar', -3],
      ['{B} le da a {A} información falsa a propósito. {A} la usa y hace el ridículo. Empate.', 'Se utilizan mutuamente', -1]
    ],
    fondo: '{A} se acercó a {B} por encargo del director. Dejó de pasar informes a la segunda semana.',
    siMuere: '«Al final sí éramos amig{AB:os|as|es}», dice {F}. No parece que se lo crea ni {F}.',
    motivo: '{V} usaba a {K} desde el primer día. {K} lo sabía, y esperó a que {V} se fiara del todo.',
    asesino: 'B'
  },
  {
    nombre: 'Hermanos de trinchera',
    caracteres: ['pasota', 'bromista', 'bocazas', 'impulsivo', 'hiperactivo'],
    pasos: [
      ['A {A} y a {B} les castigan a fregar el gimnasio. Acaban patinando con las bayetas.', 'Compinches', 2],
      ['{A} y {B} tienen un plan. Nadie quiere saber cuál. Huele a pegamento.', 'Cómplices de fechorías', 2],
      ['Explota el plan. Literalmente. {A} y {B}, sin cejas, se chocan la mano.', 'Inseparables y sin cejas', 3]
    ],
    fondo: 'Las explosiones tapaban el ruido: {A} y {B} llevaban semanas abriendo un agujero en el gimnasio.',
    siMuere: '{F} se pinta unas cejas torcidas antes de bajar al juicio. «Se habría reído».',
    motivo: 'El último plan de {K} y {V} salió mal de verdad. {V} iba a cargar con ello, y luego dijo que no.'
  },
  {
    nombre: 'Fe perdida',
    caracteres: ['desconfiado', 'frio', 'misterioso', 'empollon', 'celoso'],
    pasos: [
      ['{A} pregunta a {B} dónde estaba anoche. {B} dice «durmiendo». {A} había llamado a su puerta.', 'Le ha pillado una mentira', -2],
      ['{A} sigue a {B} por los pasillos. {B} da tres vueltas a la misma planta para que se maree.', 'Le vigila', -2],
      ['{B} se planta: iba cada noche a llorar al invernadero. {A} no sabe dónde meterse.', 'Desconfianza con remordimientos', 3]
    ],
    fondo: '{A} no sospechaba de {B} por nada que hubiera hecho. {B} silbaba la misma canción que quien le traicionó.',
    siMuere: '«Le tuve vigilad{F:o|a|e} todo el curso», dice {F}, «y miré para otro lado justo ayer».',
    motivo: '{K} estaba convencid{K:o|a|e} de que {V} era el cerebro del juego. Tenía pruebas, fotos, hilos rojos. No tenía razón.',
    asesino: 'A'
  },
  {
    nombre: 'El robo amable',
    caracteres: ['liante', 'cotilla', 'leal', 'nostalgico'],
    pasos: [
      ['A {B} le desaparecen cosas pequeñas: un botón, un lápiz, media goma. {A} niega con demasiada energía.', 'Le quita cosas', -1],
      ['{B} registra el cuarto de {A}. En una caja están todas sus cosas, limpias y con etiqueta.', 'Ladrón y víctima', -3],
      ['«Cada noche te levantas y las tiras a la basura», dice {A}. «Dormid{B:o|a|e}. Yo solo las recojo».', 'Le guarda lo que pierde', 5]
    ],
    fondo: '{A} no robaba: {B} tiraba sus recuerdos en sueños y {A} los rescataba del cubo.',
    siMuere: '{F} abre la caja de las cosas pequeñas. Hay una etiqueta nueva, con la fecha de hoy.',
    motivo: '{K} encontró sus cosas en una caja de {V} y pensó en lo peor. {V} intentó explicarlo. {K} no dejó que acabara.',
    asesino: 'B'
  },
  {
    nombre: 'Cartas con otra firma',
    romance: true,
    pasos: [
      ['{B} recibe cartas preciosas sin firma. Cree que son de otra persona. {A} las echa por debajo de la puerta.', 'Le escribe a escondidas', 1],
      ['{B} le pide a {A} que le ayude a contestarlas. {A} dicta las respuestas a sus propias cartas.', 'Se contesta sol{A:o|a|e}', 1],
      ['{B} reconoce la forma de hacer la «g». «Eres un desastre», le dice, y no le suelta la manga.', 'Cartas con remite', 3],
      ['LIO', 'Pareja por correspondencia', 3, 1]
    ],
    fondo: '{A} no firmaba porque ya había perdido a alguien por decirlo a tiempo.',
    siMuere: '{F} desliza una carta por debajo de la puerta de siempre. Por la costumbre.',
    motivo: '{V} se rio de las cartas de {K} sin saber de quién eran. {K} se las había aprendido de memoria.',
    asesino: 'A'
  },
  {
    nombre: 'La promesa a un muerto',
    caracteres: ['frio', 'leal', 'misterioso', 'solitario'],
    pasos: [
      ['{A} trata a {B} como si fuera de cristal. {B} no le conoce de nada.', 'Una atención rara', 1],
      ['{B} exige saber qué quiere. {A} contesta: «que llegues a fin de mes». Suena a amenaza.', 'Protección sospechosa', -2],
      ['{A} enseña una foto: {B}, de pequeñ{B:o|a|e}, en brazos de alguien. «Me pidió que te buscara. Tardé demasiado».', 'Una promesa cumplida', 5]
    ],
    fondo: '{A} se apuntó al curso solo para encontrar a {B}. Conoció a su familia en un hospital, la última noche.',
    siMuere: '«Se lo prometí a una persona y le he fallado dos veces», dice {F}.',
    motivo: '{K} descubrió que {V} llevaba años siguiéndole. Nadie le explicó a tiempo que era para protegerle.',
    asesino: 'B'
  },
  {
    nombre: 'Uno finge estar bien',
    caracteres: ['optimista', 'bromista', 'dramatico', 'miedica', 'sarcastico'],
    pasos: [
      ['{A} se ríe de todo. {B} nota que se ríe siempre un segundo tarde.', 'Se ha dado cuenta', 1],
      ['{B} pregunta «¿qué te pasa?». {A} contesta con tres chistes seguidos y se va.', 'Le esquiva', -1],
      ['{A} se sienta al lado de {B} a las cuatro de la mañana. «No me pasa nada», dice, y se lo cuenta todo.', 'Su persona de las cuatro', 4]
    ],
    fondo: '{A} no duerme desde que llegó: oye por megafonía una voz de su casa. Nadie más la oye.',
    siMuere: '{F} pone dos tazas a las cuatro de la mañana. Se bebe las dos.',
    motivo: '{K} le contó a {V} lo que no le había contado a nadie. Al día siguiente, {V} lo usó para hacer reír a la mesa.',
    asesino: 'A'
  },
  {
    nombre: 'Sabotaje por cariño',
    caracteres: ['liante', 'desconfiado', 'leal', 'perfeccionista'],
    pasos: [
      ['{A} ha roto el plan de fuga de {B}. A propósito. Ni se esconde.', 'Le ha saboteado', -3],
      ['{B} monta otro plan. {A} lo rompe también. Se odian con mucha organización.', 'Guerra de planos', -3],
      ['Por el conducto que {B} quería usar cae una reja de media tonelada. {A} lo había medido. «De nada», dice.', 'Le debe la vida', 6]
    ],
    fondo: '{A} sabía que la salida era una trampa, pero contarlo habría delatado a la persona que se lo dijo.',
    siMuere: '{F} recoge los planos rotos y los pega con celo. Todos llevaban la misma nota: «por aquí no».',
    motivo: '{V} rompió tres veces la salida de {K}. {K} creyó que quería dejarle dentro. Quería justo lo contrario.',
    asesino: 'B'
  },
  {
    nombre: 'El parecido',
    caracteres: ['frio', 'impulsivo', 'dramatico', 'nostalgico'],
    pasos: [
      ['{A} no puede mirar a {B} a la cara. Literalmente: se tapa.', 'No le mira', -1],
      ['{B} le acorrala: «¿qué te he hecho yo?». {A} dice un nombre que no es el de {B}.', 'Le llama por otro nombre', 0],
      ['{A} le cuenta quién era la persona a la que se parece. {B} escucha y deja que le mire todo lo que necesite.', 'Le deja mirar', 3]
    ],
    fondo: '{B} tiene la cara de la persona a la que {A} no pudo pedir perdón.',
    siMuere: '«Ya es la segunda vez que le pierdo», dice {F}.',
    motivo: 'Cada vez que {K} miraba a {V} veía a otra persona. Esa noche, medio a oscuras, no distinguió a cuál de las dos odiaba.',
    asesino: 'A'
  },
  {
    nombre: 'Compañeros de mentira',
    caracteres: ['liante', 'bocazas', 'bromista', 'sonador'],
    pasos: [
      ['{A} cuenta una trola enorme en la cena. {B} la sostiene sin pestañear. Ni se conocían.', 'Cómplices de trola', 2],
      ['La trola crece. Ya hay una boda, un juicio y un loro. {A} y {B} se reúnen para cuadrar versiones.', 'Socios de ficción', 2],
      ['{B} le pregunta a {A} qué parte era verdad. {A} tarda. «La del loro no. Las demás, casi todas».', 'La única persona que lo sabe', 3]
    ],
    fondo: '{A} inventó la historia para contar la suya sin que nadie le tuviera lástima.',
    siMuere: '{F} cuenta la trola entera una vez más, haciendo las dos voces.',
    motivo: '{V} quiso contar cuánto había de verdad en la mentira que compartía con {K}. Había demasiado.'
  },
  {
    nombre: 'Cuida de su enemigo',
    caracteres: ['buenazo', 'frio', 'impulsivo', 'rencoroso'],
    pasos: [
      ['{A} y {B} se insultan en el desayuno, la comida y la cena. Puntualísimos.', 'Enemigos con horario', -3],
      ['{B} cae con fiebre. {A} le lleva caldo y le insulta cucharada a cucharada.', 'Enemigo de cabecera', 3],
      ['{B} se cura. Vuelven a insultarse, pero {A} sigue sirviéndole el caldo.', 'Odio con cariño', 3]
    ],
    fondo: '{A} insulta a quien le importa: en su casa, las palabras bonitas venían siempre antes de una despedida.',
    siMuere: '{F} deja un cuenco de caldo en la puerta. «Imbécil», le dice al cuenco. Le tiembla la voz.',
    motivo: '{K} y {V} se insultaban a diario y nadie le daba importancia. Una noche, {V} dijo la única cosa que no se podía decir.'
  },
  {
    nombre: 'El mismo sueño roto',
    caracteres: ['empollon', 'chulo', 'dramatico', 'frio', 'competitivo'],
    pasos: [
      ['{A} y {B} descubren que se presentaron a la misma prueba hace años. Había una sola plaza.', 'La misma plaza', -2],
      ['La plaza fue para {B}. {A} felicita con los dientes apretados.', 'Envidia educada', -2],
      ['{B} confiesa que renunció a la semana: no lo soportó. {A} se queda sin enemigo y no sabe dónde poner las manos.', 'Dos personas que perdieron', 4]
    ],
    fondo: 'El jurado había elegido a {A}. {B} vio la carta equivocada y nunca lo dijo.',
    siMuere: '«Nunca le dije que lo habría hecho igual de mal», dice {F}.',
    motivo: '{K} supo que la plaza era suya y que {V} lo había callado. Una vida entera, explicada en una frase.',
    asesino: 'A'
  },
  {
    nombre: 'Quien guarda la puerta',
    caracteres: ['miedica', 'leal', 'desconfiado', 'supersticioso'],
    pasos: [
      ['{A} no duerme si {B} no cierra primero. {B} cierra dos veces para que le oiga.', 'Un ritual raro', 2],
      ['Una noche {B} se olvida. {A} amanece en el pasillo, sentad{A:o|a|e} contra su puerta.', 'Le guarda la puerta', 2],
      ['«¿De qué me guardas?», pregunta {B}. «De mí», dice {A}. «Camino dormid{A:o|a|e}. Y no siempre voy a beber agua».', 'Con llave y con cariño', 1]
    ],
    fondo: '{A} se despertó una vez con las manos de otra persona en las suyas y sangre de nadie. Desde entonces pide que le cierren.',
    siMuere: '{F} cierra dos veces la puerta vacía.',
    motivo: '{K} caminaba en sueños y {V} no cerró con llave. Despertó con el ruido y ya era tarde. Lo que hizo después, lo hizo despiert{K:o|a|e}.',
    asesino: 'A'
  },
  {
    nombre: 'Amor de tres meses a plazos',
    romance: true,
    caracteres: ['frio', 'chulo', 'desconfiado', 'sarcastico'],
    pasos: [
      ['{A} le propone a {B} fingir que son pareja, «por estrategia». Redactan un contrato.', 'Pareja de mentira', 1],
      ['LIO', 'Pareja de mentira, muy bien ensayada', 3],
      ['{B} revisa el contrato: venció hace una semana. Nadie lo había dicho.', 'Contrato vencido', 3, 1]
    ],
    fondo: '{A} propuso el trato porque no sabía pedir compañía sin una cláusula de salida.',
    siMuere: '{F} firma la renovación del contrato. Deja el hueco de al lado.',
    motivo: '{K} se había creído el contrato. {V} enseñó las cláusulas a todo el mundo para echarse unas risas.'
  },
  {
    nombre: 'La voz que le manda',
    caracteres: ['miedica', 'misterioso', 'buenazo', 'ingenuo'],
    pasos: [
      ['{A} le hace a {B} recados rarísimos sin explicar nada. {B} lleva tres días moviendo la misma maceta.', 'Obedece sin preguntar', 0],
      ['{B} pregunta por qué. {A} dice: «porque el director me pone a prueba y, si no lo haces, pagas tú».', 'Rehén sin saberlo', -1],
      ['{B} sigue moviendo la maceta. Cada vez un poco más lejos de la cámara. {A} se da cuenta y sonríe por primera vez.', 'Un plan entre dos', 4]
    ],
    fondo: 'El director usaba a {A} para medir cuánta gente obedece sin preguntar. {A} ponía resultados falsos.',
    siMuere: '{F} mueve la maceta una última vez. Detrás había una cámara apagada.',
    motivo: '{V} le daba órdenes raras a {K}. {K} creyó que era el director quien hablaba por su boca, y quiso que se callara.',
    asesino: 'B'
  }
];

// Lo que mueve a alguien en secreto: primero se ve el indicio y luego la verdad.
Contenido.empenos = [
  {
    id: 'comida',
    titulo: 'La comida que faltaba',
    indicio: 'Falta comida cada noche y las migas llegan hasta la puerta de {A}. Cuando le preguntan, {A} se enfada.',
    verdad:
      '{B} sigue el rastro. {A} no se come nada: lo guarda, contado por días, para el momento en que el director cierre la cocina. Hay una ración por persona.',
    afinidad: 3,
    motivo: '{V} encontró la comida escondida de {K} y empezó a repartirla a su antojo. {K} llevaba semanas pasando hambre para que hubiera para todos.',
    siMuere: 'Detrás de la cama de {A} hay comida repartida en bolsas con vuestros nombres. Para sí solo había guardado una galleta.'
  },
  {
    id: 'hija',
    edad: { min: 28 },
    titulo: 'Un cumpleaños',
    indicio: '{A} pregunta cada día qué fecha es. Está esperando un día concreto y no quiere decir cuál.',
    verdad: 'El martes cumple años su hija. {A} no había contado que tenía una hija. {B} organiza una tarta para alguien que no la va a probar.',
    afinidad: 3,
    motivo:
      'Faltaban tres días para el cumpleaños de la hija de {K}, y le había prometido estar. Para salir tenía que morir alguien. {V} era quien dormía más cerca.',
    siMuere: 'En el calendario de {A} solo hay un día marcado. Al lado, un dibujo con cera de alguien muy pequeño.'
  },
  {
    id: 'enfermo',
    titulo: 'Las pastillas',
    indicio: '{A} tose a escondidas y dice que es un resfriado. Alguien ha visto sangre en su pañuelo.',
    verdad: '{B} encuentra los botes vacíos. A {A} le queda poco tiempo, con academia o sin ella. Por eso se ofrece siempre a entrar primero.',
    afinidad: 3,
    motivo: 'A {K} le quedaban semanas. Quería gastarlas fuera, viendo el mar. {V} tenía toda la vida por delante, y {K} no se lo supo perdonar.',
    siMuere: 'El informe médico de {A} decía «tres semanas». Eligió pasarlas haciendo reír en el desayuno.'
  },
  {
    id: 'venganza',
    titulo: 'El apellido',
    indicio: '{A} ya conocía el apellido de {B} antes de llegar. No se lo ha contado a nadie.',
    verdad:
      'La familia de {B} arruinó a la de {A}. {A} entró para vengarse. Lleva semanas desayunando enfrente y ya no le sale odiar. «Podrías haber sido peor persona», le reprocha.',
    afinidad: 2,
    motivo: 'La familia de {V} arruinó a la de {K}. {K} entró a este curso para eso. Dudó muchas veces. Esa noche, no.',
    siMuere: 'En el cuaderno de {A} hay un plan de venganza contra la familia de {B}. En la última hoja: «no puedo. Me guarda sitio».'
  },
  {
    id: 'escritor',
    titulo: 'Notas al margen',
    indicio: '{A} apunta en un cuaderno todo lo que hacéis. Si alguien se acerca, lo cierra.',
    verdad: '{B} lee el cuaderno. No son informes: {A} escribe una historia en la que todos salen vivos.',
    afinidad: 4,
    motivo: '{V} leyó en alto el cuaderno de {K}, con vocecita. Era el único sitio donde {K} tenía a todo el mundo a salvo.',
    siMuere: 'En el cuaderno de {A}, la clase entera llega viva al verano. {A} se había dejado para el final y no le dio tiempo.'
  },
  {
    id: 'culpa',
    titulo: 'Dos camas hechas',
    indicio: '{A} prepara cada mañana una cama de más. Dice que es costumbre. Miente.',
    verdad: 'Esa cama es de otra persona: {A} se coló en el grupo con su plaza y le salvó sin querer. {B} le ayuda a hacerla.',
    afinidad: 2,
    motivo: '{V} descubrió que {K} ocupaba la plaza de otra persona e iba a contárselo al director.',
    siMuere: 'La plaza de {A} estaba a otro nombre. Alguien, ahí fuera, está vivo por eso y no lo sabe.'
  },
  {
    id: 'prueba',
    titulo: 'Once pestillos',
    indicio: '{A} ha puesto cerrojos por fuera en las puertas de los demás. No explica por qué.',
    verdad: '«Si algún día pierdo la cabeza, quiero que podáis encerraros», explica {A}. Le da la llave maestra a {B}.',
    afinidad: 2,
    motivo: '{K} había avisado de que a veces perdía el control y pidió que se encerraran de noche. {V} se rio y dejó la puerta abierta.',
    siMuere: '{A} había puesto un pestillo en cada puerta menos en la suya.'
  },
  {
    id: 'mascota',
    titulo: 'El ruido del armario',
    indicio: 'Se oyen arañazos dentro del armario de {A}. Dice que son las tuberías. Por ahí no pasan tuberías.',
    verdad: 'En el armario hay un gatito. Entró por un conducto, así que existe una salida, aunque muy pequeña. {B} le pone nombre: Recreo.',
    afinidad: 3,
    motivo: '{V} quería meter al gatito de {K} por el conducto con un mensaje atado. Por ahí hay aspas. Discutieron a gritos y {K} perdió la cabeza.',
    siMuere: 'En el armario de {A} hay un gatito dormido encima de su chaqueta. Toda la clase se turna para cuidarlo.'
  },
  {
    id: 'mapa',
    titulo: 'Paseos contados',
    indicio: '{A} recorre los pasillos de noche contando pasos. Busca algo y no quiere ayuda.',
    verdad: '{A} está midiendo el edificio: por dentro es más pequeño que por fuera. Falta una habitación. {B} se ofrece a buscarla.',
    afinidad: 2,
    motivo: '{K} había encontrado la habitación secreta. {V} también, y pensaba escaparse por allí sin avisar a nadie.',
    siMuere: 'El plano de {A} está casi terminado. Falta una habitación, y al lado pone: «aquí vive alguien».'
  },
  {
    id: 'lengua',
    titulo: 'Una palabra por día',
    indicio: 'Cuando se cansa, {A} suelta palabras en otro idioma. Dice que las ha oído en una película.',
    verdad:
      '{A} aprendió el idioma de la clase en el avión. Lleva semanas riéndose de chistes que no entiende para no estar sol{A:o|a|e}. {B} empieza a explicárselos.',
    afinidad: 3,
    motivo: '{K} entendió mal una frase de {V}, en un idioma que no es el suyo. La entendió como una amenaza de muerte.',
    siMuere: 'Bajo la almohada de {A} hay una libreta con palabras: «colega», «movida», «quédate».'
  },
  {
    id: 'promesa',
    titulo: 'No levanta la mano',
    indicio: 'A {A} le empujan y no se defiende. Esconde los puños en los bolsillos, como si tuviera miedo de sí mism{A:o|a|e}.',
    verdad: '{A} hizo daño a alguien una vez. Mucho. Prometió no volver a cerrar el puño. {B} se pone delante la siguiente vez que alguien le empuja.',
    afinidad: 3,
    motivo: '{K} había prometido no volver a pegar a nadie. {V} se pasó días provocándole para ver si aguantaba.',
    siMuere: '{A} no se defendió. Había hecho una promesa y la cumplió hasta el final.'
  },
  {
    id: 'ganar',
    titulo: 'Premio en efectivo',
    indicio: '{A} pregunta demasiado por el dinero que se lleva quien se gradúa.',
    verdad: 'No es avaricia: {A} debe el tratamiento de un hermano. Cada euro tiene nombre. {B} le firma un papel: «si salgo yo, la mitad es suya».',
    afinidad: 2,
    motivo: '{K} tenía una cifra apuntada en el brazo: lo que costaba curar a su hermano. {V} se rio de la cifra.',
    siMuere: 'En la cartera de {A} solo hay una factura de hospital y una foto de alguien con la misma nariz.'
  },
  {
    id: 'nombre',
    titulo: 'No contesta a la primera',
    indicio: 'Cuando llaman a {A} por su nombre, tarda en darse la vuelta. Como si no fuera el suyo.',
    verdad: 'No se llama así. Huyó de una casa con otro nombre y lleva tres años ensayando este. {B} le pregunta cuál prefiere. «Este. Este lo elegí yo».',
    afinidad: 3,
    motivo: '{V} llamó a {K} por su nombre de antes. Solo una persona en el mundo lo sabía, y {K} huyó de ella.',
    siMuere: 'En el forro de la chaqueta de {A} hay otro nombre cosido y descosido muchas veces.'
  },
  {
    id: 'maestro',
    titulo: 'Castigo en la pizarra',
    indicio: '{A} escribe cada noche la misma frase en una pared y la borra antes de que nadie la lea.',
    verdad: 'La frase es «no fue culpa mía». {A} perdió a alguien y no se lo perdona. {B} se pone a escribirla a su lado.',
    afinidad: 3,
    motivo: '{K} se culpaba de una muerte antigua y escribía cada noche «no fue culpa mía». {V} lo borró y escribió «sí lo fue».',
    siMuere: 'La pizarra amanece llena: cien veces «no fue culpa mía». La última, con letra tranquila.'
  },
  {
    id: 'espera',
    titulo: 'El teléfono sin línea',
    indicio: '{A} se sienta cada tarde junto a un teléfono roto, como si fuera a sonar.',
    verdad: '{A} no cogió la última llamada de su madre. {B} coge otro teléfono roto, se va a la esquina y le dice: «¿sí? ¿quién es?».',
    afinidad: 4,
    motivo: '{K} esperaba junto a un teléfono roto la llamada que perdió de su madre. {V} lo tiró a la basura por ordenar.',
    siMuere: 'En el cuarto de {A} siguen el teléfono roto y una nota: «si llama mamá, decidle que lo siento».'
  },
  {
    id: 'bando',
    edad: { min: 23 },
    titulo: 'Apuesta contra sí',
    indicio: '{A} vota siempre lo contrario que el resto. Nunca dice por qué.',
    verdad: '{A} fue jurado y condenó a una persona inocente por seguir a la mayoría. Desde entonces siempre vota que no. {B} lo entiende por fin.',
    afinidad: 2,
    motivo: '{K} pidió que se repitiera una votación. {V} se burló y le llamó «la persona que sobra», como ya le habían llamado antes.',
    siMuere: '{A} guardaba la papeleta de un juicio antiguo en el que condenó a alguien inocente.'
  }
];

// Líos a tres, en tres pasos.
Contenido.trios = [
  [
    '{A} está con {B}. {A} también está con {C}. {B} y {C} se acaban de cruzar en la puerta de {A}.',
    '{B} y {C} se sientan junt{BC:os|as|es}, comparan mensajes y dejan a {A} a la vez y con la misma frase.',
    '{A} pide perdón. {B} y {C} están en la lavandería. No le abren. Se oye el centrifugado.'
  ]
];

// Terceros que toman partido: [texto, afinidad de C con B, afinidad de C con A].
Contenido.tomanPartido = [
  ['{C} deja de sentarse con {B}. No le ha hecho nada. Se lo hizo a {A}.', -3, 0],
  ['{C} obliga a {A} y a {B} a cenar en la misma mesa. Se sienta en medio con los codos abiertos. Nadie muere. Casi.', 0, 1],
  ['{C} escucha por fin la versión de {B}. No es la que le había contado {A}.', 2, -2],
  ['{A} le pide a {C} que elija. {C} dice que no se elige entre personas. {A} se levanta de la mesa.', 1, -3],
  ['{C} le lleva una nota de {A} a {B} y una de {B} a {A}. Las dos dicen lo mismo. {C} se ríe por el pasillo.', 1, 1],
  ['{C} le miente a {A}: dice que {B} ha pedido perdón. Luego le miente a {B}. Funciona durante dos días.', 0, -1],
  ['{B} se entera de que {C} repite lo que {A} va diciendo. Ahora hay dos personas con las que no se habla.', -4, 0],
  ['{C} se harta: «arregladlo o me voy yo». Se va {C}. {A} y {B} se quedan mirándose, sin público.', -1, -1]
];

// Reacción a una muerte según lo que les unía.
Contenido.llantoVictima = {
  pareja: [
    '{A} se tumba junto a {V} y le coloca el pelo, como cada mañana. Hay que levantarle entre tres.',
    '«Dijo que volvía en cinco minutos», repite {A}. Lleva una hora repitiéndolo. Nadie le dice que pare.',
    '{A} no llora. Se pone el jersey de {V} del revés, para que el olor quede por dentro.',
    '{A} se ríe. Es una risa horrible. «Anoche discutimos por la manta. ¡Por la MANTA!».',
    '{A} empieza a dar masajes, a soplar, a contar. Lleva contando once minutos. Alguien le sujeta las manos.',
    '«Íbamos a salir juntos», dice {A}. «Ya teníamos elegido el sofá. Era feísimo».',
    '{A} le quita a {V} un hilo de la manga y se lo ata en el dedo.',
    '{A} pregunta a todo el mundo, uno a uno, muy educad{A:o|a|e}, si han sido. Da más miedo que los gritos.',
    '{A} se queda en la puerta. No entra. «Si no lo veo, está durmiendo».',
    '«Me dijo “te quiero” y le contesté “ya”. Ya. ¿Quién contesta “ya”?».',
    '{A} le canta al oído lo que le cantaba por las noches. Se equivoca de estrofa y vuelve a empezar.',
    '{A} exige que le cambien por {V}. Se lo dice al director. Se lo dice al techo. Se lo dice al suelo.'
  ],
  familia: [
    '«¿Qué le digo yo a mamá?», pregunta {A}. Lo pregunta de verdad. Espera que alguien lo sepa.',
    '{A} se sienta en el suelo con {V} y le ata los cordones. Siempre se los dejaba sueltos.',
    '«Me pidieron que le cuidara», dice {A}. «Solo eso. Era lo único que me habían pedido».',
    '{A} llama a {V} por el mote de cuando eran críos. Nadie lo conocía. No contesta.',
    '{A} no deja que nadie más toque nada. «Es de mi familia. Lo recojo yo».',
    '«Toda la vida compartiendo cuarto», susurra {A}. «Y anoche le cerré la puerta».',
    '{A} se mira las manos: son iguales que las de {V}. Las esconde en los bolsillos.',
    '{A} le cuenta al cuerpo que va a cuidar del perro. Que no se preocupe por el perro.'
  ],
  amigo: [
    '{A} saca dos vasos, como siempre. Guarda uno. Lo vuelve a sacar.',
    '«Le debía una cena», dice {A}. «Una buena. Con mantel».',
    '{A} se queda con el último chiste de {V} a medias. Nadie más se sabe el final.',
    '{A} se sienta fuera, en el pasillo, con la espalda en la puerta. «Me quedo aquí por si acaso». ¿Por si acaso qué?',
    '«Ayer me dijo que tenía un mal presentimiento y le dije que cenara más», cuenta {A}.',
    '{A} recoge las cosas de {V} en una caja. Le tiembla la cinta adhesiva.',
    '{A} da un puñetazo a la pared, pide perdón a la pared y se echa a llorar contra ella.',
    '«Nos reíamos de este sitio», dice {A}. «Era lo que hacíamos. Reírnos. ¿Y ahora qué?».',
    '{A} repasa en voz alta la última conversación, buscando el momento en que pudo cambiarla.',
    '{A} quiere decir unas palabras. Se levanta. Se le olvidan. Se vuelve a sentar. Valen igual.'
  ],
  enemigo: [
    '{A} no soportaba a {V}. Por eso nadie entiende que lleve una hora fuera, mirando la pared.',
    '«No voy a fingir que me caía bien», dice {A}. Luego tarda mucho en soltar el pomo.',
    '{A} ensaya la cara de pena en el espejo. Al tercer intento ya no está ensayando.',
    '«Le dije que ojalá se muriera», dice {A}. «Se lo dije el martes. Delante de todos». Todos se acordaban.',
    '{A} ya no tiene a quién llevarle la contraria. Discute con la silla vacía y pierde.',
    '«Mejor», suelta {A}. Nadie contesta. «No quería decir eso». Sí quería. Ya no.',
    '{A} deja en la puerta algo que le había quitado a {V}. Tarde, pero lo deja.'
  ],
  ex: [
    '{A} dice que hacía mucho que no eran nada. Lo dice con la foto de {V} en la mano.',
    '«Nunca le devolví las llaves de casa», dice {A}. Las saca del bolsillo. Las llevaba encima.',
    '«Se acabó hace siglos», insiste {A}. Nadie se lo había preguntado.',
    '{A} recuerda en voz alta cómo tomaba {V} el café. Se calla al ver que todo el mundo escucha.'
  ],
  rival: [
    '«Me debía la revancha», dice {A}. Coloca las fichas de {V} y juega por los dos.',
    '{A} mira el marcador que llevaban. Empate. Se va a quedar en empate.'
  ]
};

// Reacción cuando quien muere era la persona culpable.
Contenido.llantoCulpable = {
  pareja: [
    '«Era un asesino y era mi persona favorita», dice {A}. «Las dos cosas. Explicadme cómo se hace eso».',
    '{A} no mira el castigo. Lo oye entero con los ojos cerrados y los puños llenos de su ropa.',
    '«Me preparó el desayuno después de hacerlo», dice {A}. «Me preguntó si quería más tostadas».',
    '{A} deja de llevar el jersey de {V}. A los diez minutos vuelve a por él.',
    '{A} se encara con la clase: «¿Contentos?». Nadie lo está. {A} tampoco quería una respuesta.'
  ],
  familia: [
    '«En casa no va a entenderlo nadie», dice {A}. «Diré que fue un accidente. Diré que fueron dos».',
    '{A} pide perdón a cada persona de la clase, en nombre de {V}. Nadie se lo había pedido.',
    '«Yo sabía cuándo mentía desde los cinco años», dice {A}. «Lo supe en el desayuno. No dije nada».'
  ],
  amigo: [
    '{A} tacha el nombre de {V} de la pared. Luego intenta borrar la tachadura.',
    '«Me reía con esa persona», dice {A}. «¿Eso en qué me convierte?».',
    '{A} guarda la silla de {V}. Guarda también la de quien mató. No sabe ponerlas lejos.',
    '«No le voy a perdonar», dice {A}. «Le voy a echar de menos. Que no es lo mismo».'
  ],
  enemigo: ['«Lo sabía», dice {A}. Lo dice una vez, y se da cuenta de que no le gusta cómo suena.', '{A} esperaba sentir algo parecido a ganar.']
};

// Reacción cuando condenan a alguien inocente.
Contenido.llantoInocente = [
  '{A} se planta delante del ascensor. «No ha sido. NO HA SIDO». Le apartan con cuidado, y eso es lo peor.',
  '«Habéis votado vosotros», dice {A}, y va mirando a cada cual. Hay quien mira al suelo. {A} toma nota de quién.',
  '{A} guarda la papeleta con el nombre de {V}. «La enseñaré cuando salga la verdad».'
];

// Capítulo siguiente: quien perdió a alguien.
Contenido.luto = {
  pareja: [
    '{A} pone la alarma a la hora de {V}. La deja sonar entera.',
    '{A} duerme en la cama de {V}. Hay un hueco con su forma. {A} se acuesta al lado del hueco.',
    '{A} ha empezado a hacer preguntas a todo el mundo y a apuntar las respuestas. Nadie se atreve a mentirle.',
    '{B} se sienta con {A} a comer. {A} ha servido tres platos. {B} no dice nada y come del tercero.',
    '«Anoche hablé contigo», le dice {A} a la pared del cuarto de {V}. {B}, que pasaba por allí, baja la voz del pasillo entero.'
  ],
  familia: [
    '{A} escribe a casa una carta sobre {V}. Lleva nueve borradores. Todos empiezan por «estamos bien».',
    '{A} lleva puestos los zapatos de {V}. Le quedan grandes. Dice que así va acompañad{A:o|a|e}.',
    '{B} encuentra a {A} riñendo a una foto: «te dije que no fueras sol{V:o|a|e}».'
  ],
  amigo: [
    '{A} se sienta donde se sentaba {V}. «No quiero que se siente otro». {B} asiente.',
    '{A} sigue contándole el día a {V}, en voz baja. Hoy le cuenta que {B} ha vuelto a quemar el arroz.',
    '{A} y {B} brindan por {V} con agua del grifo. «Habría dicho que sabe a tubería». Sabe a tubería.'
  ]
};

// Títulos de esas escenas.
Contenido.titulosDuelo = {
  pareja: ['Media cama vacía', 'Iban a salir juntos', 'Sigue llamando a su puerta', 'Le coge la mano', 'La otra mitad', 'Lo que iban a ser'],
  familia: ['De la misma sangre', 'Una llamada a casa', 'El mismo apellido'],
  amigo: [
    'Una silla menos',
    'Lo que quedó a medias',
    'Nadie más se reía así',
    'Le guardaba sitio',
    'Todavía le espera',
    'Se queda sin su gente',
    'No sabe a quién contárselo'
  ],
  enemigo: ['Sin nadie a quien odiar', 'Lo que dijo el martes', 'Demasiado tarde para pelear'],
  ex: ['Lo que fueron', 'Nunca lo arreglaron', 'Las llaves de casa'],
  rival: ['Empate para siempre', 'Sin revancha']
};
