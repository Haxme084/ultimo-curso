// JUICIOS: discusiones, acusaciones y derrumbes.
// Huecos: {A}, {B}, {C} son personas; {V} la víctima; {K} quien mata; {H} a quien se acusa.
// Género: {A:o|a|e} escribe la letra según sea él, ella o elle. {AB:os|as|es} concuerda con dos personas.

// Lo que se le dice a quien confiesa cuando la víctima no tenía a nadie cerca.
Contenido.nadieLoConocia = [
  '«¿Por eso? ¿Por ESO?».',
  '«Nadie de aquí conocía bien a {V}. Y ahora ya es tarde».',
  '«Me sentaba a su lado y no sé ni de dónde era. ¿Tú lo sabías?».',
  '«Desayunaste con nosotros. Repetiste tostada».',
  '«Dilo. Su nombre. Dilo por lo menos».',
  '«¿Cuánto tiempo llevabas pensándolo mientras nos dabas los buenos días?».',
  '«Tenía planes. Me los contó en la cola del baño. Eran planes buenos».',
  '«Ayudaste a buscar pistas. Me sujetaste la linterna».',
  '«No llores. Ahora no te toca llorar a ti».',
  '«Podías haber llamado a mi puerta. A cualquiera de estas puertas».'
];

// Lo que dice quien acusaba cuando la pista falsa queda aclarada.
Contenido.fueraDeLista = [
  '«Vale. Te creo. Perdona».',
  '«Podías haber empezado por ahí».',
  '«Entonces alguien quería que te mirásemos a ti».',
  '«Te tacho. Y lo siento».',
  '«Pues hemos perdido media hora. Seguimos».',
  '«De acuerdo. Pero guárdame un sitio en tu lista de gente que pide perdón».',
  '«Si no has sido tú, quien fue se está riendo».',
  '«Una persona menos. Seguid hablando».'
];

Contenido.gritosJuicio = [
  '¡Eso no cuadra!',
  '¡Quieto todo el mundo!',
  '¡Un momento!',
  '¡Pensad un poco!',
  '¡Lo tenemos delante!',
  '¡Escuchadme!',
  '¡Ahí está el fallo!',
  '¡Repite eso!',
  '¡Ya lo veo!',
  '¡No puede ser casualidad!',
  '¡Dadme un segundo!',
  '¡Tachad ese nombre!',
  '¡Espera, espera!',
  '¡Y nadie lo había visto!'
];

Contenido.cuentan = {
  uno: [
    'Solo queda un nombre.',
    'Y eso nos deja con una sola persona.',
    'Nadie más encaja. Una persona.',
    'Ya no hay a quién más mirar.'
  ],
  mas: [
    'Quedan {n} nombres posibles.',
    'La lista baja a {n}.',
    'Seguimos siendo {n} bajo sospecha.',
    '{n} personas. Alguna está sudando.',
    'Bien: ahora son {n}.'
  ]
};

Contenido.yaReñian = [
  '«Vale, nos llevábamos a matar. ¡Es una forma de hablar!».',
  '«Le odiaba, sí. Con cariño. Con horario».',
  '«Iba a hacer las paces hoy. Hoy, ¿me oyes?».',
  '«Odiar cansa. Yo por las noches descansaba».',
  '«Si matara a toda la gente que me cae mal, no habría juicio. No quedaría público».',
  '«Me daba vida discutir con esa persona. ¿Quién me discute ahora?».',
  '«Le deseé un catarro. ¡Un catarro!».'
];

Contenido.viejasRencillas = [
  ['{H} y {V}, punto por punto', '«Desde {t}, {H} no podía ni ver a {V}. ¿O me lo he inventado?».'],
  ['Cuentas pendientes', '«¿Nadie va a mencionar {t}? Vale. Lo menciono yo. Mira, {H}».'],
  ['Viejas heridas', '«{t}. Con eso empezó todo entre {H} y {V}. Y mirad cómo ha acabado».'],
  ['Te oímos', '«Tú dijiste que {V} te las pagaría, {H}. Por {t}. Te oímos todos».']
];

Contenido.sacanLaCara = [
  '«{H} ladra mucho, pero no muerde. Pongo la mano en el fuego».',
  '«Si {H} quisiera matar a alguien, lo avisaría por escrito».',
  '«He visto a {H} sacar una araña con un vaso para no pisarla. Pensadlo».',
  '«Estuve con {H} anoche hasta tarde. Se quejó mucho. No mató a nadie».'
];

Contenido.quitanHierro = [
  '«Todos hemos discutido con alguien. Si eso cuenta, no salimos nadie».',
  '«Yo también le tenía manía. Apuntadme a mí, ya que estáis».',
  '«Una cosa es no aguantarse y otra es esto».',
  '«En esta sala no hay dos personas que se lleven bien. Mirad alrededor».'
];

Contenido.nadieHabla = [
  '«¿Hay alguien que quiera decir algo?». Todos miran al suelo.',
  '«Comías al lado de mi plato. Me pasabas el pan».',
  '«¿Ni un “lo siento”? ¿Nada?».',
  '«Yo quería que no fueras tú. Habría firmado por cualquier otra persona».',
  '«Me enseñaste a atarme los cordones con una mano. ¿Qué hago ahora con eso?».',
  '«No entiendo nada. Explícamelo como si no te conociera. Es que ya no te conozco».',
  '«¿Dormiste? Después. ¿Pudiste dormir?».',
  '«Ayer dijiste que mañana harías tortilla. Ayer. Ya lo habías hecho».'
];

// Últimas palabras. {Q} es su ser querido.
Contenido.ultimasPalabras = [
  '«¿Quién le va a decir a {Q} que no vuelvo?».',
  '«Decidle a {Q} que fue un accidente. Aunque no se lo crea».',
  '«Hay una carta para {Q} debajo de mi colchón. No la leáis. Bueno, leedla».',
  '«No le contéis esto a {Q}. Inventaos algo bonito. Sois buenos en eso».',
  '«Dormí perfectamente. Eso es lo que no me perdono».',
  '«Si alguien sale, que llame a {Q}. Que diga que comía bien».',
  '«Solo quería verle la cara a {Q} una vez más. ¿Es tan raro?».',
  '«Ya está. No me miréis así. Miradme como ayer, un momento».'
];

Contenido.casoAbierto = [
  ['No era', 'La persona castigada era inocente. El director se encoge de hombros: «El caso queda abierto. Quien lo hizo sigue cenando con vosotros».']
];

// Castigos para quien no tiene talento.
Contenido.castigos = {
  general: [
    ['Hora del recreo', '{K} aparece en un patio gigante. El tobogán no se acaba nunca, el balancín pesa toneladas y Campano toca el final del recreo.'],
    ['El último autobús', '{K} corre detrás de un autobús escolar que siempre arranca un metro antes. Cuando por fin sube, no conduce nadie.'],
    ['Matrícula de deshonor', 'Un sello de caucho del tamaño de una casa cae una y otra vez sobre el patio. {K} esquiva seis. Eran siete.'],
    ['Objetos perdidos', '{K} cae en una caja infinita entre paraguas y mochilas. Campano cierra la tapa y escribe «nadie lo reclama».'],
    ['Pasillo de los lunes', 'Un pasillo lleno de despertadores. Cada vez que {K} apaga uno, el suelo se encoge un metro.'],
    ['Simulacro de incendio', '{K} sigue las flechas de salida. Todas llevan a la misma puerta, y la puerta está pintada.'],
    ['La foto de clase', 'Todo el mundo fuera menos {K}. «Sonríe», dice Campano. El flas no se apaga. Cuando se ve algo, en la foto ya no hay nadie.'],
    ['Examen sorpresa', '{K} contesta la última pregunta a una décima del final. El papel se dobla solo en forma de avión. A {K} le toca ventanilla.'],
    ['Deberes atrasados', 'Una montaña de cuadernos llega hasta el techo. {K} hace el primero. Se añaden dos. {K} hace dos. Se añaden ocho.'],
    ['Comedor escolar', '{K} tiene que acabarse el plato. El plato es hondo. Muy hondo. Baja por él con una linterna.'],
    ['Tutoría', 'Una silla pequeñita, una mesa enorme y Campano con gafas. «Estoy muy decepcionado». Lo repite más alto. Las paredes vibran. Más alto.'],
    ['El perchero', 'Un perchero de percheros, hasta donde alcanza la vista. {K} busca su abrigo. Está en el último. En el último hay también un interruptor.']
  ]
};
