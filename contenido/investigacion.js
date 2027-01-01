// INVESTIGACIÓN: textos de las pruebas. Las reglas están en motor/9-pistas.js.
// Huecos: {A}, {B}, {C} son personas; {V} la víctima; {K} quien mata; {H} a quien se acusa.
// Género: {A:o|a|e} escribe la letra según sea él, ella o elle. {AB:os|as|es} concuerda con dos personas.

// Coartadas de varias personas. {L} son sus nombres.
Contenido.coartadas = [
  ['Un récord absurdo', '{L} estaban batiendo el récord de gente metida en una cabina. Hay acta y hay un hombro dislocado.'],
  [
    'Atrapados con la música',
    '{L} se quedaron encerrados en el ascensor con el hilo musical. Salieron tarareando y sin ganas de matar a nadie más que al ascensor.'
  ],
  ['El turno de la sopa', '{L} estaban en la cocina removiendo una olla que no se podía dejar sola. La olla está perfecta. Alguien más que ellos lo jura.'],
  ['Pelea de almohadas', '{L} salen en el parte de daños de la planta tres: «pelea de almohadas, cuarenta minutos, sin supervivientes entre las almohadas».'],
  ['Castigados', 'El director tenía a {L} copiando «no se corre por el pasillo». Tiene las hojas. Las ha corregido.'],
  ['Un parto de hámster', '{L} asistieron al parto de un hámster en el laboratorio. Nacieron seis. Uno se llama como el director.'],
  ['Función privada', '{L} representaban en el teatro una obra sin público. El apuntador los oyó enteros. Lo lamenta.'],
  ['La partida eterna', '{L} llevaban cinco horas con el mismo juego de mesa. Nadie se levantó: el que se levanta, pierde.'],
  ['Bajo la misma manta', '{L} durmieron en el pasillo porque había una araña en el cuarto. La araña también tiene coartada.'],
  ['Concurso de tuppers', '{L} participaban en un concurso de encajar tuppers con sus tapas. Seguían sin lograrlo cuando sonó la alarma.'],
  ['Una mudanza inútil', '{L} subían un sofá por la escalera. A la hora del crimen estaban atascados en el rellano. Siguen atascados.'],
  ['Clases de canto', 'A {L} se les oyó ensayar en la sala de música. Habría sido mejor coartada no oírles.'],
  ['En la misma foto', '{L} aparecen en el fotomatón del pasillo: cuatro tiras, misma hora impresa, peores caras cada vez.'],
  ['La cola de la ducha', '{L} discutían por la ducha. Lo sabe toda la planta, porque se oyó a quién le tocaba y a quién no.'],
  ['Hipo en cadena', '{L} estaban en la enfermería con un ataque de hipo contagioso. Se les oía desde la otra ala, a compás.'],
  ['El puzle', '{L} terminaban un puzle de cielo azul. Dos mil piezas. Nadie deja a medias una cosa así para matar.'],
  ['Limpieza de estanque', '{L} limpiaban el estanque a esa hora. Huelen todavía. Nadie ha pedido más pruebas.'],
  ['Sesión de espiritismo', '{L} hablaban con un espíritu en el desván. El espíritu confirma la coartada con tres golpes.'],
  ['Un juicio en miniatura', '{L} estaban juzgando a quien se comió el queso. El acta tiene nueve páginas y la hora en cada una.'],
  ['Presos del yoga', '{L} se quedaron bloqueados en una postura de yoga. Hubo que desmontarlos con cuidado a la mañana siguiente.'],
  ['La guerra del termostato', '{L} se pasaron la noche subiendo y bajando el termostato. El aparato lo apunta todo, con retintín.'],
  ['Tintes caseros', '{L} tenían la cabeza llena de tinte y cuarenta minutos de espera. Hay una toalla verde que lo demuestra.']
];

// Coartadas de una sola persona.
Contenido.coartadasSolo = [
  '{L} dormía en la enfermería con una alarma en el dedo. La alarma no sonó: no se movió de allí.',
  '{L} se había quedado con la cabeza metida entre dos barrotes. Tardaron hasta el amanecer.',
  '{L} daba un recital de flauta dulce. Hubo testigos. Habrían preferido no serlo.',
  '{L} tenía las dos manos escayoladas en yeso por una apuesta. Aún se lo están quitando.',
  '{L} se pasó la noche colgad{L:o|a|e} de la lámpara, con público y una red.',
  '{L} había perdido las gafas y estaba hablando con un perchero. El perchero no habla, pero quien pasaba sí.'
];

// Pistas que son una trampa: [título, texto, lo que le dicen en el juicio, la verdad que cuenta entonces]. {Q} es otra persona.
Contenido.pistasFalsas = [
  [
    'Un objeto olvidado',
    'Junto al cuerpo hay {obj}. Es de {H}.',
    '«Esto estaba junto al cuerpo: {obj}. ¿Te suena, {H}?».',
    '«Se lo presté a {V} el martes. Pensaba pedírselo hoy». Se lo devuelven al acabar. No lo quiere.'
  ],
  [
    'Le vieron correr',
    'Alguien vio a {H} cruzar el pasillo a la carrera, en calcetines.',
    '«¿De qué huías anoche en calcetines, {H}?».',
    '«Había quedado con {Q} y llegaba tarde». {Q} se pone de pie: es verdad. Ahora lo sabe toda la clase.'
  ],
  [
    'Una discusión',
    'Anoche se oyó a {H} gritar «¡es la última vez!». No se oyó a quién se lo decía.',
    '«¿La última vez de qué, {H}? ¿Y a quién?».',
    '«Se lo decía a {Q}. Me roba la cena. Todas las noches es la última vez». {Q} asiente con la boca llena.'
  ],
  [
    'Ropa recién lavada',
    '{H} ha lavado su ropa a las cuatro de la mañana.',
    '«¿Quién lava ropa a las cuatro de la mañana, {H}?».',
    '«{Q} tuvo una pesadilla y me tiró encima el vaso de agua. No lo conté porque me lo pidió».'
  ],
  [
    'Una lista',
    'En la papelera hay una lista con nombres tachados y la letra de {H}. El primero es el de la víctima.',
    '«Explícanos esta lista, {H}. Despacio».',
    '«Es la gente a la que tenía que pedir perdón. Tacho a quien ya se lo he pedido». {V} estaba en la lista, con el nombre ya tachado.'
  ],
  [
    'Un vendaje nuevo',
    '{H} ha amanecido con la mano vendada. Dice que fue un abrelatas. Nadie ha visto el abrelatas.',
    '«¿Nos enseñas qué hay debajo de esa venda, {H}?».',
    '«Le di un puñetazo a la pared. No quería que {Q} me viera así». {Q} ya lo sabía. Le había dejado hielo en la puerta.'
  ],
  [
    'Debía dinero',
    'En la libreta de la víctima, {H} debe cuatrocientos euros, tres postres y una disculpa.',
    '«Cuatrocientos motivos, {H}. Y tres postres».',
    '«Se lo devolví anoche. Mirad en su cajón». Están los cuatrocientos euros y una disculpa por escrito.'
  ],
  [
    'Un dibujo inquietante',
    'En el cuaderno de {H} hay un dibujo de la escena. Casi igual. Está fechado hace una semana.',
    '«Dibujaste esto antes de que pasara, {H}. ¿Cómo se hace eso?».',
    '«Lo soñé. Se lo conté a {V} y nos reímos». {Q} lo confirma: lo contó en el desayuno, y nadie hizo caso.'
  ],
  [
    'Cama vacía',
    'A las dos, la cama de {H} estaba hecha con dos almohadas dentro.',
    '«Había dos almohadas haciendo de ti, {H}. ¿Dónde estaba el original?».',
    '«Dormí en el cuarto de {Q}. Pensad lo que queráis». {Q} se mira los zapatos. Es que sí.'
  ],
  [
    'Sabía la contraseña',
    'La taquilla de la víctima está abierta sin forzar. Solo {H} se sabía la clave.',
    '«Tú tenías la clave, {H}. Nadie más».',
    '«Me la dio por si le pasaba algo». Dentro de la taquilla hay una carta para cada persona de la clase.'
  ],
  [
    'Una amenaza de broma',
    'En el espejo del baño pone «mañana no te levantas». {H} dice que era para el despertador.',
    '«¿Con quién hablabas en el espejo, {H}? Y no digas que con el despertador».',
    '«Me lo digo a mí. Llevo tres noches sin dormir y {Q} lo sabe». {Q} saca la cuenta de las horas.'
  ],
  [
    'Ha desayunado dos veces',
    '{H} ha desayunado por dos. No parece muy afectad{H:o|a|e}.',
    '«A mí no me entraba nada y tú repetiste, {H}».',
    '«El segundo desayuno era el de {V}. Se lo había guardado yo. No sabía qué hacer con él».'
  ],
  [
    'Bajo el colchón',
    'Debajo del colchón de {H} está la cartera de la víctima. Intacta. Demasiado intacta.',
    '«¿Y esto debajo de tu colchón, {H}?».',
    '«Me la dio anoche. Me dijo que tenía miedo de alguien y no me quiso decir de quién».'
  ],
  [
    'Un testigo borroso',
    'Alguien sin gafas jura haber visto a {H}. No es muy de fiar.',
    '«Te han visto, {H}. Regular, pero te han visto».',
    '«Era yo, sí. Le estaba dejando una nota a {Q} en la puerta». {Q} la saca del bolsillo. La llevaba encima.'
  ]
];

Contenido.registros = [
  ['El registro de las puertas', 'El crimen fue a las {H}. Cada puerta apunta cuándo se abre y cuándo se cierra.', 'fuera de {a} a {b}'],
  [
    'El podómetro del curso',
    'El crimen fue a las {H}. El director nos puso una pulsera que cuenta pasos. Esto es lo que se movió cada cual.',
    'andando de {a} a {b}'
  ],
  ['Luces apagadas', 'El crimen fue a las {H}. El contador dice cuándo estuvo vacío cada cuarto.', 'vacío de {a} a {b}'],
  ['La libreta del sereno', 'El crimen fue a las {H}. Alguien se entretuvo en apuntar qué camas estaban sin nadie.', 'sin nadie de {a} a {b}']
];

Contenido.enganos = [
  [
    'La campana de la verdad',
    'Se apaga la luz. «Todo el mundo tocará la campana. Cuando la toque quien mató, sonará». No suena. Al encender, alguien pide ver las manos. La campana estaba untada de hollín.',
    'manos negras',
    'manos limpias',
    'solo quien tenía miedo de que sonara no la tocó'
  ],
  [
    'El palito que crece',
    'Cada cual duerme con un palito de diez centímetros. «El de quien mató crecerá dos esta noche». Por la mañana se miden. Los palitos no crecen.',
    '10 cm',
    '8 cm',
    'quien mató recortó su palito para que no se notara que crecía'
  ],
  [
    'El suero de la verdad',
    'Un vaso por cabeza. «Es suero de la verdad: quien mató no podrá callar». Era agua con azúcar. Luego se miran los vasos y la maceta de al lado, que está encharcada.',
    'vaso bebido',
    'vaso lleno de agua del grifo',
    'quien mató tiró el suyo a la maceta y lo rellenó del grifo'
  ]
];

Contenido.cifrados = {
  numeros: ['Una fila de números', 'La víctima dejó números en el margen de un libro. En la primera página pone: «A = 1, B = 2, C = 3...». Aquí no hay Ñ.'],
  reves: ['Escrito en el vaho', 'En el espejo, con el dedo, hay un nombre. La víctima lo escribió desde el otro lado del cristal.'],
  vocales: ['Una máquina rota', 'A la máquina de escribir no le funcionan las vocales. La víctima lo intentó igual.'],
  salto: ['La letra de al lado', '«No me fío: he puesto siempre la letra que va después». La nota lleva una sola palabra. Aquí no hay Ñ.'],
  orden: ['Sopa de letras', 'La víctima colocó unas letras de la sopa al borde del plato. Alguien chocó con la mesa y se han mezclado.'],
  silabas: ['Un papel masticado', 'La víctima se tragó medio papel. Del nombre quedan las puntas.']
};

Contenido.fotosRotas = {
  trozo: ['Un trozo de foto', 'La víctima tenía en el puño un trozo de foto rota. Solo se ve una tira.'],
  pixel: ['Cámara del pasillo', 'La cámara del pasillo es del siglo pasado. Graba a cuatro píxeles por cabeza.'],
  negativo: ['Un negativo', 'En la cámara de la víctima quedaba una foto sin revelar. Está en negativo.']
};

Contenido.restos = [
  ['serrín', 'una maqueta de madera'],
  ['harina', 'un delantal de cocina'],
  ['tinta verde', 'una pluma cargada'],
  ['plumas', 'un cojín descosido'],
  ['cera', 'tres velas gastadas'],
  ['arena fina', 'un reloj de arena rajado'],
  ['purpurina', 'una tarjeta de cumpleaños'],
  ['hilo azul', 'una bufanda a medio hacer'],
  ['tierra húmeda', 'una maceta pequeña'],
  ['azúcar glas', 'medio bollo'],
  ['virutas de lápiz', 'un sacapuntas'],
  ['cristalitos', 'unas gafas rotas'],
  ['confeti', 'una fiambrera de confeti'],
  ['polvo de tiza', 'una tiza mordida'],
  ['pegamento seco', 'un avión de maqueta'],
  ['migas de pan', 'un bocadillo empezado']
];

Contenido.motes = [
  '«campeón»',
  '«bicho»',
  '«jefa»',
  '«lentejita»',
  '«terremoto»',
  '«vecino»',
  '«su majestad»',
  '«calcetines»',
  '«doctor»',
  '«pulga»',
  '«capitán»',
  '«tostada»',
  '«sombra»',
  '«sardina»',
  '«profe»',
  '«relámpago»',
  '«cariño»',
  '«grillo»'
];

Contenido.deManoEnMano = [
  'la llave de la taquilla',
  'la linterna',
  'el martillo de la caja de herramientas',
  'la copia de la llave maestra',
  'los guantes de fregar',
  'el mechero'
];

Contenido.cebos = [
  [
    'Un secreto distinto para cada cual',
    'Un aviso con trampa: a cada sospechoso se le cuenta que hay una prueba escondida, pero en un sitio diferente. Por la mañana solo han forzado uno: {X}.',
    ['la taquilla 3', 'la taquilla 9', 'la taquilla 14', 'la taquilla 21']
  ],
  [
    'La cámara que no existe',
    'A cada sospechoso se le dice en voz baja dónde hay una cámara oculta. No hay ninguna. Alguien ha roto a golpes {X}.',
    ['el cuadro del ciervo', 'el reloj de pared', 'el jarrón azul', 'el busto del fundador']
  ]
];

// [lo que dice quien miente, el hecho que lo desmiente, la explicación].
Contenido.mentiras = [
  [
    '«Estuve leyendo en mi cama hasta la una, con la lámpara puesta».',
    'Hubo un apagón en todos los dormitorios de once a dos.',
    'Nadie lee a oscuras. En los dormitorios no había luz.'
  ],
  ['«Me duché antes de dormir. Media hora de agua calentita».', 'La caldera lleva estropeada desde el mediodía.', 'Llevamos todo el día sin agua caliente.'],
  [
    '«Bajé en ascensor a por agua y me volví a la cama».',
    'El ascensor estuvo parado toda la noche entre dos plantas.',
    'El ascensor no se movió. ¿En cuál bajaste?'
  ],
  [
    '«Estaba viendo la película del salón. El final es buenísimo».',
    'El vídeo del salón se rompió a los diez minutos.',
    'Nadie ha visto ese final. Ni siquiera tú.'
  ],
  ['«Oí las campanadas de medianoche desde mi cuarto».', 'El reloj de la torre está parado desde ayer.', 'No hubo campanadas.'],
  [
    '«Me hice un café en la máquina del pasillo. Dos, de hecho».',
    'La máquina de café está vacía y precintada desde por la mañana.',
    'De esa máquina no salió ni agua.'
  ],
  [
    '«Salí a mirar la lluvia por la cúpula de la azotea».',
    'La puerta de la azotea amaneció con el candado puesto y lleno de polvo.',
    'Por esa puerta no pasa nadie desde hace días.'
  ],
  [
    '«Fui a la enfermería a por una tirita. Estaba todo en orden».',
    'La enfermería está patas arriba: alguien volcó el armario por la tarde.',
    'Si hubieras ido, habrías visto el desastre.'
  ],
  ['«Estuve lavando mi ropa. La saqué limpia y seca a la una».', 'Las secadoras no tienen enchufe: el director se los llevó.', '¿Seca con qué?'],
  [
    '«Jugué una partida en los recreativos. Batí el récord».',
    'En la tabla de récords, la última puntuación es de hace tres días.',
    'La máquina no miente. Tú, sí.'
  ],
  ['«Me quedé tocando el piano, muy bajito, para no molestar».', 'Al piano le faltan todas las cuerdas.', 'Un piano sin cuerdas es una mesa.'],
  [
    '«Escribí en mi diario y cerré los ojos. Mirad, tiene la fecha de anoche».',
    'La tinta del diario todavía mancha los dedos.',
    'Esa página está escrita hace diez minutos.'
  ],
  ['«Llamé a la puerta de la biblioteca y me volví: no había nadie».', 'La biblioteca no tiene puerta. La quitaron el lunes.', '¿A qué puerta llamaste?'],
  [
    '«Di de comer a los peces del invernadero, como cada noche».',
    'El estanque está vacío: los peces llevan dos días en la bañera del segundo.',
    'Ahí ya no hay peces.'
  ],
  [
    '«Me crucé con el director en el pasillo y me mandó a dormir».',
    'El director pasó la noche fuera, cambiándose las pilas.',
    'El director no estaba. No te mandó nadie.'
  ],
  ['«Estuve haciendo flexiones en el gimnasio. Solo se oía el marcador».', 'El gimnasio está encerado y sin una sola huella.', 'Nadie pisó ese suelo.'],
  ['«Estuve horneando galletas. Salieron doradas».', 'El horno lleva dos días sin puerta.', '¿Galletas al aire libre?'],
  ['«Me quedé mirando la luna por la claraboya».', 'Anoche la claraboya estaba pintada de negro. Aún gotea.', 'Ahí no se veía ni la pintura.'],
  ['«Jugué al billar hasta las tantas. Metí la negra».', 'La bola negra apareció ayer por la tarde en la sopa.', 'La negra estaba en la sopa.'],
  [
    '«Oí el discurso del director entero, desde la cama».',
    'El altavoz de los dormitorios estaba relleno de pan.',
    'Nadie oyó ese discurso. Alguien lo rellenó de pan.'
  ],
  [
    '«Le di las buenas noches a la estatua del vestíbulo, como siempre».',
    'La estatua se la llevaron a limpiar antes de cenar.',
    'Le diste las buenas noches a un hueco.'
  ],
  ['«Estuve con el telescopio. Saturno se veía precioso».', 'El telescopio tiene la tapa soldada. Es de adorno.', 'Viste la tapa. De cerca.'],
  ['«Me peiné frente al espejo grande. Tardé una hora».', 'El espejo grande lleva tapado con una sábana desde el funeral.', '¿Te peinaste con una sábana?'],
  [
    '«Bajé a bañarme. El agua estaba estupenda».',
    'A la piscina le habían echado gelatina. De limón. No se hundía nadie.',
    'Ahí no se bañaba nadie. Se rebotaba.'
  ],
  [
    '«Me comí las sobras de la nevera. Lentejas, buenísimas».',
    'Las lentejas se acabaron el lunes. Hubo una pelea.',
    'Todos recordamos la pelea de las lentejas.'
  ],
  ['«Encendí la chimenea y me quedé leyendo».', 'La chimenea está pintada en la pared.', 'Es un dibujo.'],
  ['«Estuve regando el invernadero con la manguera larga».', 'La manguera larga es lo que sujeta la puerta del almacén.', 'Esa manguera no se ha movido.'],
  ['«Me quedé dormid{K:o|a|e} oyendo al canario».', 'El canario es de peluche. Lleva pilas. Sin pilas.', 'El canario no ha cantado en su vida.']
];

// Lo que dice el resto.
Contenido.verdades = [
  '«Dormí como un tronco. No oí ni un ruido».',
  '«Me levanté una vez, al baño. Bueno, dos».',
  '«Estuve dándole vueltas a la cabeza y contando grietas del techo».',
  '«Tenía la puerta atrancada con la cómoda. Preguntad a la cómoda».',
  '«Me desperté con un golpe y me tapé con la manta. Lo siento».',
  '«Estuve hablando sol{A:o|a|e}. Es que no contesta nadie más».',
  '«Cené tarde y me sentó mal. No doy más detalles».',
  '«Lloré un rato. Luego se me pasó y me dormí».',
  '«Escuché pasos, pero aquí siempre se escuchan pasos».',
  '«Me puse tapones. Roncan mucho en la de al lado».',
  '«No tengo coartada. Tampoco tengo fuerzas».',
  '«Estaba haciendo la maleta. Ya sé que no podemos irnos».',
  '«Jugué al solitario y perdí. Con eso os lo digo todo».',
  '«Me quedé en el suelo del baño, que está fresquito».',
  '«Estuve arreglando mi lámpara y ahora tengo dos lámparas rotas».',
  '«Hablé con mi almohada. Ganó ella».',
  '«Me despertó un calambre y salté a la pata coja. Lo oiría alguien».',
  '«Escribí una carta. La rompí. La volví a escribir».',
  '«Nada. De verdad. Nada. Una noche horrorosa de normal».',
  '«Conté hasta mil por no pensar. Me perdí por el seiscientos».',
  '«Tenía turno de despertarme a las tres. No sonó».',
  '«Me probé toda la ropa. No me vale nada. Gracias por preguntar».',
  '«Estuve practicando mi cara de inocente. Por si acaso. Ahora me arrepiento de decirlo».',
  '«Cosí un botón. El mismo botón. Seis veces».',
  '«Dormí en la bañera. Cada cual tiene sus cosas».',
  '«Mirando la puerta. Toda la noche mirando la puerta».'
];

Contenido.deslices = [
  '«Pobre {V}. Morir así, con {W}, no se lo deseo a nadie».',
  '«¿Quién usaría {W} para algo tan horrible?».',
  '«Yo ni siquiera sabía que hubiera {W} en este sitio».',
  '«Hay que tener sangre fría para levantar {W} contra alguien como {V}».',
  '«Pues {W} estaba en su sitio ayer, ¿eh? Lo digo por ayudar».',
  '«Nunca más voy a poder mirar {W} sin acordarme».',
  '«¿Y no sufrió? Porque con {W}... Bueno. Digo yo».',
  '«Lo de {W} me parece de muy mal gusto».',
  '«Que alguien quite de ahí {W}, por favor, que da cosa».'
];

Contenido.lamentos = [
  '«No me lo creo. Ayer estaba aquí sentad{V:o|a|e}».',
  '«¿Alguien ha avisado a su familia? Ah, ya. No podemos».',
  '«No quiero verlo. Contádmelo y ya está».',
  '«Que me perdone, pero solo pienso en quién será el siguiente».',
  '«Me debía una revancha. Qué tontería, ¿no?».',
  '«¿Cómo ha sido? Que alguien me diga cómo ha sido».',
  '«No puede ser casualidad que fuera anoche».',
  '«Le presté un libro. Ya no me importa el libro».',
  '«¿Podemos abrir una ventana? Ah. No».',
  '«No sé qué hacer con las manos».',
  '«Yo quería haberme disculpado hoy».',
  '«Que nadie toque su taza. Por favor».',
  '«Me acaba de dar hambre y me siento fatal por eso».',
  '«¿Por qué no gritó? ¿O gritó y pensé que era la tele?».',
  '«Esto no estaba pasando hace cinco minutos».'
];

Contenido.manoQueEscribe = { zurda: 'izquierda', diestra: 'derecha' };
