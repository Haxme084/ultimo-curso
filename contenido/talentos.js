// TALENTOS. Para añadir uno, copia un bloque. El icono va aparte, en visual/iconos.js, con el mismo identificador.
// tipo: solo sirve para filtrar la lista; no da ninguna ventaja (esas están en aptitudes.js).
// grupo: canon, clasicos, ingenio, raros o unicos. objeto: lo que puede dejarse olvidado. caso: título del juicio si es la víctima.
// investiga (opcional): título y texto de cómo ese talento descarta a {L} en un caso.
// Huecos: {A}, {B}, {C} son personas; {V} la víctima; {K} quien mata; {H} a quien se acusa.
// Género: {A:o|a|e} escribe la letra según sea él, ella o elle. {AB:os|as|es} concuerda con dos personas.

Contenido.talentos = {
  suerte: {
    nombre: 'Estudiante con Suerte',
    tipo: 'azar',
    grupo: 'canon',
    descripcion: 'Entró por sorteo. Le toca todo, hasta lo que no quiere.',
    objeto: 'un trébol plastificado',
    caso: 'El sorteo trucado',
    castigo: [
      'Todo al rojo',
      'Una ruleta gigante con {K} dentro de la bola. Hay treinta y siete casillas y Campano ha pintado treinta y seis de negro.'
    ],
    escena: '{A} saca la pajita larga. Otra vez. {B} revisa las demás: todas eran cortas, salvo la que tocaba {A}.'
  },
  programacion: {
    nombre: 'Programador{|a|e}',
    tipo: 'mente',
    grupo: 'canon',
    descripcion: 'Habla con las máquinas mejor que con las personas.',
    objeto: 'un USB con pegatinas',
    caso: 'Error 404: {V} no responde',
    castigo: [
      'Bucle infinito',
      '{K} corre por un pasillo que se reinicia cada vez que encuentra la salida. En la pared, una línea de código: «while (true)».'
    ],
    escena: '{A} arregla la puerta del comedor quitándole una coma. {B} pregunta dónde tenía la coma.'
  },
  delegado: {
    nombre: 'Delegad{o|a|e} de Clase',
    tipo: 'social',
    grupo: 'canon',
    descripcion: 'Correr por los pasillos es motivo de charla de cuarenta minutos.',
    objeto: 'un parte disciplinario',
    caso: 'Falta de asistencia',
    castigo: [
      'Parte de expulsión',
      'Campano pone un parte por cada norma que {K} ha roto. El montón de papeles llega al techo. Luego, el montón se cae.'
    ],
    escena: '{A} pasa lista por la noche, puerta por puerta. {B} contesta «presente» y duerme mejor.'
  },
  beisbol: {
    nombre: 'Estrella del Béisbol',
    tipo: 'deporte',
    grupo: 'canon',
    descripcion: 'Batea a ciegas y aún tiene tiempo de peinarse.',
    objeto: 'una bola firmada',
    caso: 'La última entrada',
    castigo: [
      'Bateo libre',
      '{K} con el bate, Campano con la máquina lanzapelotas. Las cien primeras las devuelve. La máquina llevaba cien mil.'
    ],
    escena: '{A} batea un panecillo de la cena hasta la otra punta. {B} lo caza al vuelo con la boca.'
  },
  motero: {
    nombre: 'Jef{e|a|e} de Banda Motera',
    tipo: 'sombra',
    grupo: 'canon',
    descripcion: 'Diez mil personas le siguen por carretera. Llora con los anuncios.',
    objeto: 'un guante de cuero',
    caso: 'Derrape sin retorno',
    castigo: [
      'La curva del diablo',
      '{K} da vueltas en moto dentro de una esfera de acero que cada vez es más pequeña. Campano hace de semáforo. Siempre en verde.'
    ],
    escena: '{A} arranca una moto sin ruedas solo para oírla. {B} cierra los ojos y jura que nota el viento.'
  },
  heredero: {
    nombre: 'Hereder{o|a|e} de una Fortuna',
    tipo: 'social',
    grupo: 'canon',
    descripcion: 'Te compra la casa solo para echarte de ella.',
    objeto: 'un gemelo de oro',
    caso: 'Herencia sin testamento',
    castigo: [
      'Lluvia de millones',
      'Por fin toda la fortuna es suya. Cae del techo, en monedas, en lingotes y en cajas fuertes. {K} pide cambio.'
    ],
    escena: '{A} ofrece a {B} comprar su litera. Y la pared. Y el silencio de {B} sobre lo de ayer.'
  },
  fanfic: {
    nombre: 'Autor{|a|e} de Fanfics',
    tipo: 'arte',
    grupo: 'canon',
    descripcion: 'Trescientos capítulos y los protas aún no se han dado la mano.',
    objeto: 'un cuaderno de bocetos',
    caso: 'Continuará... o no',
    castigo: [
      'Triángulo amoroso',
      '{K} cae dentro de su propia historia. Todos los personajes le piden explicaciones por el capítulo 212. Vienen con antorchas.'
    ],
    escena: '{A} ha escrito a toda la clase una boda. {B} sale casándose con el perchero. Hay segunda parte.'
  },
  natacion: {
    nombre: 'Nadador{|a|e}',
    tipo: 'deporte',
    grupo: 'canon',
    descripcion: 'Desayuna tres largos y seis dónuts.',
    objeto: 'unas gafas de piscina',
    caso: 'Aguas revueltas',
    castigo: [
      'Aguas abiertas',
      'Una piscina que se alarga con cada brazada. Al fondo suena música de violonchelo y asoma una aleta con birrete.'
    ],
    escena: '{A} cuenta los largos en sueños. {B}, en la litera de abajo, amanece con la almohada en la cabeza.'
  },
  literatura: {
    nombre: 'Escritor{|a|e}',
    tipo: 'arte',
    grupo: 'canon',
    descripcion: 'Hace llorar a medio país con una lista de la compra.',
    objeto: 'una pluma con la punta rota',
    caso: 'Punto y final',
    castigo: [
      'Bloqueo del escritor',
      'Una máquina de escribir gigante redacta la última página de {K}. Las teclas pesan una tonelada y Campano escribe deprisa.'
    ],
    escena: '{A} toma notas mientras {B} llora. «Sigue, sigue. ¿Con una ele o con dos?».'
  },
  idolo: {
    nombre: 'Ídolo Pop',
    tipo: 'escena',
    grupo: 'canon',
    descripcion: 'Llena estadios. Ensaya la sonrisa en el espejo.',
    objeto: 'una púa de recuerdo',
    caso: 'La última canción',
    castigo: [
      'Bis, bis, bis',
      'Un concierto en el que el público no deja de pedir otra. {K} lleva cuarenta horas cantando y Campano ha tirado la llave del camerino.'
    ],
    escena: '{A} ensaya la sonrisa del cartel. {B} le ve la de verdad, un segundo, y es otra cosa.'
  },
  videncia: {
    nombre: 'Vidente',
    tipo: 'azar',
    grupo: 'canon',
    descripcion: 'Acierta un 30 %, y te lo cobra al 100 %.',
    objeto: 'una carta del tarot',
    caso: 'Lo vio venir',
    castigo: [
      'El destino está escrito',
      'Tres puertas y {K} adivina cuál es la mala. Acierta. Campano, por fastidiar, cambia la mala por las tres.'
    ],
    escena: '{A} mira la palma de {B}, la cierra muy despacio y cambia de tema.',
    investiga: ['Una carta boca arriba', '{A} pone tres cartas delante de {L}. Sale el Sol. «Otra persona», dice.']
  },
  marcial: {
    nombre: 'Artista Marcial',
    tipo: 'deporte',
    grupo: 'canon',
    descripcion: 'Parte ladrillos con la mano y da abrazos que curan.',
    objeto: 'una venda de manos',
    caso: 'El último combate',
    castigo: [
      'Cien contra un{o|a|e}',
      'Cien muñecos de madera hacen cola para pelear. {K} tumba a noventa y nueve. El último es una excavadora.'
    ],
    escena: '{A} parte una tabla con la mano. {B} acababa de montarla. Era una estantería.'
  },
  poker: {
    nombre: 'Jugador{|a|e} de Póker',
    tipo: 'escena',
    grupo: 'canon',
    descripcion: 'Miente sin pestañear. Tampoco pestañea cuando dice la verdad.',
    objeto: 'una ficha de casino',
    caso: 'La última mano',
    castigo: [
      'All in',
      '{K} se juega la vida con escalera de color. Campano enseña cinco ases. En la mesa nadie protesta: la mesa es una trampilla.'
    ],
    escena: '{A} apuesta con {B} cuánto tardará en mentir. {B} dice que nunca miente. {A} recoge las fichas.',
    investiga: ['Cara de póker', '{A} mira a {L} a los ojos diez segundos. «No lleva nada».']
  },
  moda: {
    nombre: 'Icono de Moda',
    tipo: 'escena',
    grupo: 'canon',
    descripcion: 'Se pone una cortina y al día siguiente se agota en tiendas.',
    objeto: 'un pintalabios carísimo',
    caso: 'Pasado de moda',
    castigo: [
      'Pasarela sin fin',
      '{K} desfila entre flashes por una pasarela que se estrecha hasta ser un hilo. Campano, en primera fila, pone un tres.'
    ],
    escena: '{A} corta las cortinas y sale un abrigo precioso. {B} ya no tiene cortinas, pero qué abrigo.'
  },
  militar: {
    nombre: 'Militar',
    tipo: 'sombra',
    grupo: 'canon',
    descripcion: 'Sobrevivió a tres guerras y a un campamento de scouts.',
    objeto: 'una chapa de identificación',
    caso: 'Parte de bajas',
    castigo: [
      'Campo de minas',
      '{K} cruza el patio midiendo cada paso. Llega al otro lado sin un rasguño. El felpudo también era una mina.'
    ],
    escena: '{A} sabe cuántas salidas tiene cada cuarto. En el de {B} solo ha contado una, y lo dice.'
  },
  detective: {
    nombre: 'Detective',
    tipo: 'mente',
    grupo: 'canon',
    descripcion: 'Sabe qué has cenado mirándote los cordones.',
    objeto: 'una lupa con funda',
    caso: 'Caso abierto',
    castigo: [
      'Habitación cerrada',
      'Una sala sin puertas, una lupa y una pista: «la salida eres tú». El techo baja mientras {K} busca huellas. Todas son suyas.'
    ],
    escena: '{A} saluda a {B}: «has dormido mal, a la izquierda y en casa ajena». {B} se tapa con la bandeja.',
    investiga: ['Elemental', '{A} olfatea una suela y sonríe. {L}: descartado por barro. No explica más.']
  },
  esperanza: {
    nombre: 'Estudiante de la Esperanza',
    tipo: 'social',
    grupo: 'canon',
    descripcion: 'No es especial en nada, salvo en no rendirse nunca.',
    objeto: 'una chapa oxidada',
    caso: 'Lo último que se pierde',
    castigo: [
      'La última luz',
      'Un túnel con una luz al final. {K} corre hacia ella sin dudar. Es el faro de un tren y conduce Campano.'
    ],
    escena: '{A} planta un garbanzo en un algodón. {B} se ríe. Al tercer día, {B} le pone nombre al garbanzo.'
  },
  desesperacion: {
    nombre: 'Estudiante de la Desesperación',
    tipo: 'sombra',
    grupo: 'canon',
    descripcion: 'Se aburre de todo, y eso es malísimo para el resto.',
    objeto: 'una muñeca descosida',
    caso: 'El aburrimiento mata',
    castigo: [
      'Grandes éxitos',
      'Campano no se decide y pone todos los castigos seguidos, a doble velocidad. {K} se ríe hasta el penúltimo.'
    ],
    escena: '{A} suelta una carcajada al ver el menú de mañana. {B} decide no mirar el menú de mañana.'
  },
  asesinoserie: {
    nombre: 'Asesin{o|a|e} en Serie',
    tipo: 'sombra',
    grupo: 'canon',
    descripcion: 'Tiene dos caras y ninguna friega los platos.',
    objeto: 'unas tijeras plateadas',
    caso: 'Una cruz en la pared',
    castigo: [
      'Corta y pega',
      'Mil tijeras de papel cobran vida y recortan el mundo alrededor de {K}. Cuando paran, solo queda el hueco con su silueta.'
    ],
    escena: '{A} ordena los cubiertos por lo que podrían hacer. {B} come con las manos.'
  },
  incognita: {
    nombre: 'Estudiante de Talento Desconocido',
    tipo: 'azar',
    grupo: 'canon',
    descripcion: 'No recuerda su talento. Da bastante mal rollo.',
    objeto: 'un expediente tachado',
    caso: 'El caso en blanco',
    castigo: [
      'Datos insuficientes',
      'Una máquina intenta calcular el castigo perfecto para {K}. No encuentra datos. Ante la duda, marca «todas las anteriores».'
    ],
    escena: '{A} prueba un talento cada día por si es ese. Hoy tocaba ganchillo. {B} luce una bufanda imposible.'
  },
  reserva: {
    nombre: 'Estudiante de Reserva',
    tipo: 'social',
    grupo: 'canon',
    descripcion: 'Pagó una fortuna por sentarse en el banquillo.',
    objeto: 'un carné caducado',
    caso: 'Fuera de convocatoria',
    castigo: [
      'Banquillo eléctrico',
      '{K} espera su turno para salir al campo. El marcador avanza, el público corea su nombre y el banquillo empieza a chisporrotear.'
    ],
    escena: '{A} entrena aunque nadie le haya llamado. {B} se queda a mirar y aplaude bajito.'
  },
  impostor: {
    nombre: 'Impostor{|a|e}',
    tipo: 'escena',
    grupo: 'canon',
    descripcion: 'Puede ser cualquiera. Lleva años sin ser nadie.',
    objeto: 'una máscara sin usar',
    caso: '¿Quién era {V}?',
    castigo: [
      'Rueda de reconocimiento',
      'Doce personas idénticas a {K} en fila. Campano tiene que castigar a la auténtica. Como no la distingue, no arriesga: a las doce.'
    ],
    escena: '{A} ha contado tres infancias distintas. {B} le pide la cuarta, que se duerme mejor.'
  },
  gamer: {
    nombre: 'Gamer',
    tipo: 'mente',
    grupo: 'canon',
    descripcion: 'Se duerme de pie, pero jamás pierde una partida.',
    objeto: 'un cartucho soplado',
    caso: 'Fin de la partida',
    castigo: [
      'Última fase',
      '{K} salta entre plataformas de píxeles con tres vidas. El jefe final es Campano, mide veinte metros y ha quitado los puntos de guardado.'
    ],
    escena: '{A} guarda la partida antes de hablar con {B}. No hay partida. Lo hace por costumbre.'
  },
  entrenador: {
    nombre: 'Entrenador{|a|e} de Equipos',
    tipo: 'deporte',
    grupo: 'canon',
    descripcion: 'Grita consejos de vida a dos centímetros de tu cara.',
    objeto: 'un silbato abollado',
    caso: 'Tarjeta roja',
    castigo: [
      'Tanda de penaltis',
      '{K} de portero ante Campano y su balón de demolición. Para el primero. El segundo entra con portero incluido.'
    ],
    escena: '{A} ve jugar a {B} al futbolín y le diseña una carrera deportiva. {B} dimite a los diez minutos.'
  },
  animales: {
    nombre: 'Criador{|a|e} de Animales',
    tipo: 'cuidado',
    grupo: 'canon',
    descripcion: 'Tiene un hámster en la bufanda y un pacto con las sombras.',
    objeto: 'una bolsita de pipas',
    caso: 'El arca sin capitán',
    castigo: [
      'Estampida',
      'Una manada entera corre hacia {K}. Los animales frenan en seco al reconocerle. El camión que los traía, no.'
    ],
    escena: '{A} silba y salen cuatro ratones a formar. {B} firma la paz con los ratones.',
    investiga: ['El ratón testigo', '{A} interroga a un ratón con un trozo de queso. El ratón no huye de {L}.']
  },
  mecanica: {
    nombre: 'Mecánic{o|a|e}',
    tipo: 'oficio',
    grupo: 'canon',
    descripcion: 'Convierte una tostadora en un cohete. Tú querías tostadas.',
    objeto: 'una llave inglesa',
    caso: 'Fallo de motor',
    castigo: [
      'Pasar la ITV',
      '{K} avanza por la cinta de la inspección: frenos, luces, prensa hidráulica. Campano pega el adhesivo: «desfavorable».'
    ],
    escena: '{A} desmonta la cafetera de {B} y la deja mejor. Sobran dos piezas y nadie dice nada.'
  },
  yakuza: {
    nombre: 'Yakuza',
    tipo: 'sombra',
    grupo: 'canon',
    descripcion: 'Cara de crío, traje caro y gente que recoge sus recados.',
    objeto: 'un pañuelo de seda negro',
    caso: 'Deuda saldada',
    castigo: [
      'Ajuste de cuentas',
      '{K} se sienta a negociar con doce Campanos trajeados. Llega a un acuerdo excelente. El edificio era de la otra familia.'
    ],
    escena: '{A} le debe un favor a {B} por un chicle. Lo ha puesto por escrito. Con sello.'
  },
  espada: {
    nombre: 'Espadachín',
    tipo: 'sombra',
    grupo: 'canon',
    descripcion: 'Corta una mosca en dos y le pide perdón.',
    objeto: 'una funda de katana',
    caso: 'El filo de la noche',
    castigo: [
      'Mil cortes de papel',
      '{K} corta al vuelo todo lo que le lanzan: sandías, sillas, un piano. Al final le lanzan un imán y mil espadas detrás.'
    ],
    escena: '{A} parte una mosca en dos. {B} pregunta cuál de las dos mitades era la mosca.'
  },
  realeza: {
    nombre: 'Miembro de la Realeza',
    tipo: 'social',
    grupo: 'canon',
    descripcion: 'Nunca ha abierto una puerta por sí mism{o|a|e}.',
    objeto: 'un sello real',
    caso: 'La corona vacía',
    castigo: [
      'Jura de bandera',
      'La corona de {K} baja del cielo entre trompetas. Es de tamaño catedral. Campano sostiene el cojín.'
    ],
    escena: '{A} intenta freír un huevo por primera vez. {B} guía la operación desde el otro lado de la mesa.'
  },
  gimnasia: {
    nombre: 'Gimnasta',
    tipo: 'deporte',
    grupo: 'canon',
    descripcion: 'Cinco volteretas antes del desayuno. Doce después.',
    objeto: 'una cinta de competición',
    caso: 'Salto sin red',
    castigo: [
      'Potro desbocado',
      '{K} encadena un ejercicio perfecto sobre barras que se mueven. El jurado le da un diez. La colchoneta era un dibujo.'
    ],
    escena: '{A} baja las escaleras haciendo el pino. {B} sube a por lo que se le ha caído de los bolsillos.'
  },
  danza: {
    nombre: 'Bailarin{|a|e} Tradicional',
    tipo: 'arte',
    grupo: 'canon',
    descripcion: 'Baila con elegancia y contesta con mala leche.',
    objeto: 'un abanico roto',
    caso: 'El último compás',
    castigo: [
      'Danza de los abanicos',
      'Cien abanicos gigantes marcan el ritmo y levantan viento. {K} no pierde el paso. Pierde el suelo.'
    ],
    escena: '{A} baila sin música y {B} juraría que la oye.'
  },
  fotografia: {
    nombre: 'Fotógraf{o|a|e}',
    tipo: 'arte',
    grupo: 'canon',
    descripcion: 'No sale en ninguna foto porque siempre está detrás.',
    objeto: 'un carrete sin revelar',
    caso: 'Foto movida',
    castigo: [
      'Di «patata»',
      'El flash dura un segundo entero. Cuando se apaga, en la foto está {K}, y sale genial. En la sala ya no hay nadie.'
    ],
    escena: '{A} revela una foto de {B}. Al fondo, en el espejo, hay alguien que no recuerdan.',
    investiga: [
      'Al revelar',
      '{A} revela el carrete de anoche. Al fondo de una foto movida está {L}, con la hora detrás.'
    ]
  },
  enfermeria: {
    nombre: 'Enfermer{o|a|e}',
    tipo: 'cuidado',
    grupo: 'canon',
    descripcion: 'Pide perdón antes de pinchar, mientras pincha y después.',
    objeto: 'un rollo de venda',
    caso: 'Sin pulso',
    castigo: [
      'Lista de espera',
      '{K} coge número en una sala de espera infinita: el 9.000.000. Campano llama al 3 y se va a almorzar.'
    ],
    escena: '{A} venda a {B} un dedo sano «para practicar». Queda tan bien que nadie quiere quitárselo.',
    investiga: ['Pulso a pulso', '{A} le tomó el pulso a {L} a esa hora. Sesenta y dos. Dormido. Está apuntado.']
  },
  cocina: {
    nombre: 'Cociner{o|a|e}',
    tipo: 'cuidado',
    grupo: 'canon',
    descripcion: 'Te lee la vida por cómo pides los huevos.',
    objeto: 'una cuchara de madera',
    caso: 'Una mesa para nadie',
    castigo: [
      'Punto de cocción',
      '{K} despierta en una olla exprés con vistas. Campano sigue la receta al pie de la letra y silba cuando está al dente.'
    ],
    escena: '{A} hace cena para todos con una patata y un limón. {B} repite. Nadie entiende cómo.'
  },
  musica: {
    nombre: 'Músic{o|a|e} de Rock',
    tipo: 'arte',
    grupo: 'canon',
    descripcion: 'Toca tan alto que hay vecinos que se mudan felices.',
    objeto: 'una púa mordida',
    caso: 'Silencio en la sala',
    castigo: [
      'Prueba de sonido',
      'Amplificadores del tamaño de edificios y todo al once. {K} toca un acorde. Uno solo. El mejor de la historia, y el último.'
    ],
    escena: '{A} da un concierto a las dos de la madrugada. {B} sube a protestar y acaba en los coros.',
    investiga: [
      'Oído absoluto',
      '{A} oyó los pasos anoche: cuatro por cuatro. {L} camina a tres por cuatro, desde siempre.'
    ]
  },
  piano: {
    nombre: 'Pianista',
    tipo: 'arte',
    grupo: 'canon',
    descripcion: 'Medio mundo ha dormido gracias a sus nanas.',
    objeto: 'una partitura doblada',
    caso: 'Nota final',
    castigo: [
      'Escala mayor',
      '{K} corre por las teclas de un piano que se toca solo. En el último compás cae la tapa. Fortissimo.'
    ],
    escena: '{A} toca en la mesa, con los dedos, lo que no puede tocar. {B} pasa las páginas.',
    investiga: ['Oído de pianista', '{A} reconoce el crujido del suelo: un si bemol. Con el peso de {L} suena un la.']
  },
  aventura: {
    nombre: 'Aventurer{o|a|e}',
    tipo: 'deporte',
    grupo: 'canon',
    descripcion: 'Ha dado cuatro vueltas al mundo y ninguna explicación.',
    objeto: 'una brújula rota',
    caso: 'Sin mapa de vuelta',
    castigo: [
      'El templo maldito',
      '{K} esquiva dardos, fosos y la bola de piedra. Agarra el tesoro. Pone «gracias por venir» y pesa exactamente lo que sujetaba el techo.'
    ],
    escena: '{A} llama «expedición» a ir al baño. {B} vuelve con un mapa, una brújula y papel.'
  },
  robot: {
    nombre: 'Robot',
    tipo: 'mente',
    grupo: 'canon',
    descripcion: 'Tiene emociones de serie y la garantía caducada.',
    objeto: 'un tornillo suelto',
    caso: 'Batería agotada',
    castigo: [
      'Actualización obligatoria',
      '«No apague el equipo». {K} ve la barra avanzar al 99 % y quedarse ahí. Campano desenchufa para probar si así va.'
    ],
    escena: '{A} pide a {B} que le explique por qué llora. Toma nota. Por la noche, {A} lo intenta.'
  },
  tenis: {
    nombre: 'Tenista',
    tipo: 'deporte',
    grupo: 'canon',
    descripcion: 'Un saque suyo cuenta como arma en once países.',
    objeto: 'una muñequera sudada',
    caso: 'Juego, set y silencio',
    castigo: [
      'Bola de partido',
      'Peloteo eterno contra una pared que devuelve cada bola más grande. La última ya es del tamaño de un planeta. Entra. Era buena.'
    ],
    escena: '{A} devuelve todo lo que le tira {B}. Zapatilla incluida. Con efecto.'
  },
  servicio: {
    nombre: '{Mayordomo|Sirvienta|Asistente de Hogar}',
    tipo: 'cuidado',
    grupo: 'canon',
    descripcion: 'Lo que pidas, hecho. Hasta lo que no convenía hacer.',
    objeto: 'un guante blanco',
    caso: 'El servicio ha terminado',
    castigo: [
      'Limpieza general',
      '{K} limpia un salón que se ensucia solo. Lo deja impecable. Campano pasa el dedo, encuentra una mota y tira de la cadena.'
    ],
    escena: '{A} ya tiene la silla retirada antes de que {B} piense en sentarse. Da un poco de miedo.'
  },
  aikido: {
    nombre: 'Aikidoka',
    tipo: 'deporte',
    grupo: 'canon',
    descripcion: 'Te tumba con dos dedos y te da los buenos días.',
    objeto: 'un cinturón negro',
    caso: 'Caída libre',
    castigo: [
      'La fuerza del rival',
      '{K} aprovecha la fuerza de cada ataque. Le llega un tren, y lo desvía. Le llega una luna. Con la luna hay menos costumbre.'
    ],
    escena: '{B} intenta abrazar a {A} por la espalda. {B} está ahora en el suelo. Fue un reflejo.'
  },
  artista: {
    nombre: 'Artista',
    tipo: 'arte',
    grupo: 'canon',
    descripcion: 'Ve dioses en los churretones de la pared.',
    objeto: 'un pincel manchado',
    caso: 'Naturaleza muerta',
    castigo: [
      'Obra maestra',
      '{K} posa para un cuadro que se pinta solo. Con cada pincelada el lienzo gana color y {K} lo pierde. Lo cuelgan en el pasillo.'
    ],
    escena: '{A} pinta en la pared una ventana abierta. {B} se sienta debajo a tomar el fresco.'
  },
  infantil: {
    nombre: 'Cuidador{|a|e} Infantil',
    tipo: 'cuidado',
    grupo: 'canon',
    descripcion: 'Los niños le adoran. No tiene ni idea de por qué.',
    objeto: 'una pinza del pelo',
    caso: 'Nana de despedida',
    castigo: [
      'La hora del patio',
      'Doscientos bebés mecánicos lloran a la vez. {K} los duerme uno a uno. Al último le suena el despertador.'
    ],
    escena: '{A} propone un «a ver quién aguanta más en silencio». Con {B} funciona. Con {B} adulto y todo.'
  },
  sicario: {
    nombre: 'Asesin{o|a|e} a Sueldo',
    tipo: 'sombra',
    grupo: 'canon',
    descripcion: 'Cobra por adelantado y no deja reseñas.',
    objeto: 'un sobre sin remite',
    caso: 'Encargo cumplido',
    castigo: [
      'Trabajo pendiente',
      '{K} abre el sobre con su próximo objetivo: es su propia foto. Campano ha contratado a los mejores, y todos llegan puntuales.'
    ],
    escena: '{A} se sienta siempre de cara a la puerta. Hoy le ha dejado esa silla a {B}.'
  },
  supremo: {
    nombre: 'Líder Suprem{o|a|e}',
    tipo: 'escena',
    grupo: 'canon',
    descripcion: 'Dirige una organización secreta de diez mil miembros. O de diez.',
    objeto: 'una capa a cuadros',
    caso: 'Mentira piadosa',
    castigo: [
      'Golpe de Estado',
      '{K} da un discurso a su ejército. La ovación es enorme. Luego recuerda que lo del ejército era mentira: ¿quién aplaude entonces?'
    ],
    escena: '{A} dice a {B} diez mentiras y una verdad. {B} acierta. {A} cambia la verdad.'
  },
  antropologia: {
    nombre: 'Antropólog{o|a|e}',
    tipo: 'mente',
    grupo: 'canon',
    descripcion: 'Dice que la humanidad es hermosa. Lo dice demasiado cerca.',
    objeto: 'una máscara ritual',
    caso: 'Costumbres locales',
    castigo: [
      'Rito de paso',
      '{K} documenta una ceremonia desconocida: fuego, tambores, máscaras. Cuando entiende que el invitado de honor es {K}, aún toma nota.'
    ],
    escena: '{A} anota el ritual del desayuno: «disputan la tostada más quemada». {B} defiende la suya.'
  },
  inventos: {
    nombre: 'Inventor{|a|e}',
    tipo: 'oficio',
    grupo: 'canon',
    descripcion: 'Inventa hasta durmiendo. La mitad de las cosas explotan.',
    objeto: 'un prototipo humeante',
    caso: 'Patente pendiente',
    castigo: [
      'Prototipo número trece',
      'Campano prueba todos los inventos de {K} con {K}. Funcionan de maravilla. Ese era justo el problema.'
    ],
    escena: '{A} presenta un abrelatas a vapor. {B} tarda tres horas en abrir una lata, muy feliz.'
  },
  astronauta: {
    nombre: 'Astronauta',
    tipo: 'deporte',
    grupo: 'canon',
    descripcion: 'Falsificó los papeles para ir al espacio. Y fue.',
    objeto: 'un parche de misión',
    caso: 'Aquí no hay cobertura',
    castigo: [
      'Cuenta atrás',
      'Un cohete casero, un asiento de cuero y tres, dos, uno. {K} ve la Tierra entera por la ventanilla. Sonríe. No hay billete de vuelta.'
    ],
    escena: '{A} explica a {B} cómo se duerme sin gravedad. Esa noche {B} se ata a la cama.'
  },
  insectos: {
    nombre: 'Entomólog{o|a|e}',
    tipo: 'ciencia',
    grupo: 'canon',
    descripcion: 'Un caballero de dos metros que pide permiso a las hormigas.',
    objeto: 'un cazamariposas doblado',
    caso: 'Sin mariposas',
    castigo: [
      'Efecto mariposa',
      '{K} encuentra la mariposa que llevaba toda la vida buscando. Aletea una vez. Al otro lado del patio ya se está formando el huracán.'
    ],
    escena: '{A} presenta a {B} a una cucaracha. Se llama Maribel y viene mucho por aquí.',
    investiga: ['Declara la hormiga', '{A} sigue una fila de hormigas desde la escena. No pasan por el cuarto de {L}.']
  },
  magia: {
    nombre: 'Mag{o|a|e}',
    tipo: 'escena',
    grupo: 'canon',
    descripcion: 'No son trucos: es magia. No insistas.',
    objeto: 'una carta marcada',
    caso: 'El truco final',
    castigo: [
      'El baúl de las espadas',
      'Campano mete a {K} en un baúl, da tres vueltas y lo abre: vacío. Ovación. Nadie le ha enseñado la segunda parte del truco.'
    ],
    escena: '{A} saca una moneda de la oreja de {B}. Luego un reloj. Luego las llaves de {B}.'
  },
  cosplay: {
    nombre: 'Cosplayer',
    tipo: 'escena',
    grupo: 'canon',
    descripcion: 'Se transforma en cualquiera con pegamento y tres noches sin dormir.',
    objeto: 'una peluca azul',
    caso: 'Sin disfraz',
    castigo: [
      'Cambio de vestuario',
      '{K} cambia de traje cada segundo mientras el escenario también cambia: pirata, astronauta, dinosaurio. En el de «malo final», toca perder.'
    ],
    escena: '{A} baja a desayunar vestid{A:o|a|e} de {B}. {B} se sienta enfrente y se cae mal.'
  },
  supervivencia: {
    nombre: 'Superviviente',
    tipo: 'azar',
    grupo: 'canon',
    descripcion: 'Ya ha pasado por esto. No quiere hablar del tema.',
    objeto: 'un mapa con tachones',
    caso: 'Segunda edición',
    castigo: [
      'Otra ronda',
      '{K} despierta en un pupitre. Ventanas tapiadas. Campano saluda como si nada. Es la duodécima vez, y esta vez se acuerda de todas.'
    ],
    escena: '{A} tiene agua, mechero y una cuerda en cada bolsillo. {B} tiene un pañuelo. Usado.'
  },
  neuro: {
    nombre: 'Neurólog{o|a|e}',
    tipo: 'ciencia',
    grupo: 'canon',
    descripcion: 'Le interesa tu cabeza. Tú, regular.',
    objeto: 'una radiografía',
    caso: 'Laguna mental',
    castigo: [
      'Olvido selectivo',
      '{K} recorre su propia memoria, que es un hospital. Se van apagando las habitaciones. En la última no recuerda por qué corría.'
    ],
    escena: '{A} sabe qué va a decir {B} antes que {B}. Lo dice a la vez, para ahorrar.'
  },
  analisis: {
    nombre: 'Analista',
    tipo: 'mente',
    grupo: 'canon',
    descripcion: 'Ve venir las cosas y se aburre antes de que pasen.',
    objeto: 'una libreta de porcentajes',
    caso: 'Margen de error',
    castigo: [
      'El 0,01 %',
      '{K} calcula una probabilidad de sobrevivir del 99,99 %. Campano aplaude, le da la mano y saca el otro 0,01 % de detrás de la espalda.'
    ],
    escena: '{A} calcula que {B} tiene un 12 % de llegar al final. Redondea hacia arriba, por cariño.',
    investiga: ['Estadística', '{A} proyecta una tabla. «{L}: cero por ciento. Yo nunca pongo ceros».']
  },
  consejo: {
    nombre: 'President{e|a|e} del Consejo Escolar',
    tipo: 'social',
    grupo: 'canon',
    descripcion: 'Tiene un plan. Tiene un plan para el plan.',
    objeto: 'un acta sin firmar',
    caso: 'Moción de censura',
    castigo: [
      'Turno de palabra',
      '{K} defiende su vida ante mil Campanos con toga. Convence a novecientos noventa y nueve. El que falta es el que maneja la palanca.'
    ],
    escena: '{A} convoca un pleno para decidir el color de las servilletas. {B} presenta una moción de censura.'
  },
  reposteria: {
    nombre: 'Reposter{o|a|e}',
    tipo: 'cuidado',
    grupo: 'canon',
    descripcion: 'Te mira mal si no te acabas la tarta.',
    objeto: 'un molde de galletas',
    caso: 'Pastel envenenado',
    castigo: [
      'La guinda',
      '{K} corona una tarta de siete pisos. El séptimo queda precioso. El primero era de bizcocho y no estaba calculado para esto.'
    ],
    escena: '{A} deja un flan en la puerta de {B}. Sin nota. {B} tarda dos horas en atreverse.'
  },
  herreria: {
    nombre: 'Herrer{o|a|e}',
    tipo: 'oficio',
    grupo: 'canon',
    descripcion: 'Habla poco y golpea mucho. Con el martillo, normalmente.',
    objeto: 'un clavo forjado a mano',
    caso: 'Hierro frío',
    castigo: [
      'Al rojo vivo',
      '{K} forja a contrarreloj la llave de la salida. Le queda perfecta. La cerradura lleva todo el rato cayendo desde el techo.'
    ],
    escena: '{A} funde las cucharas viejas y le hace a {B} una llave. No abre nada. Todavía.'
  },
  farmacia: {
    nombre: 'Farmacéutic{o|a|e}',
    tipo: 'ciencia',
    grupo: 'canon',
    descripcion: 'Tiene una pastilla para cada cosa y otra para la anterior.',
    objeto: 'un blíster vacío',
    caso: 'Efectos secundarios',
    castigo: [
      'Lea el prospecto',
      '{K} tiene un minuto para leer un prospecto de tres kilómetros. En la última línea pone: «no leer en una habitación cerrada».'
    ],
    escena: '{A} identifica por el olor lo que lleva la sopa. Le pide a {B} que hoy pida ensalada.',
    investiga: [
      'Análisis de andar por casa',
      '{A} prueba tres gotas en un vaso. Lo que hay en la escena no es compatible con {L}.'
    ]
  },
  animacion: {
    nombre: 'Animador{|a|e}',
    tipo: 'arte',
    grupo: 'canon',
    descripcion: 'Vive a base de fideos. Veinticuatro dibujos por segundo.',
    objeto: 'un lápiz mordido',
    caso: 'Fotograma perdido',
    castigo: [
      'Goma de borrar',
      '{K} es un dibujo a lápiz que huye por el margen de la página. La goma es enorme, y Campano es muy perfeccionista.'
    ],
    escena: '{A} dibuja a {B} en la esquina de un cuaderno. Al pasar las hojas, el dibujo sale corriendo.'
  },
  boxeo: {
    nombre: 'Boxeador{|a|e}',
    tipo: 'deporte',
    grupo: 'canon',
    descripcion: 'Resuelve los conflictos en tres minutos, con descanso.',
    objeto: 'una venda de boxeo',
    caso: 'Lanzar la toalla',
    castigo: [
      'Decimotercer asalto',
      'Suena la campana, que es Campano. {K} esquiva, golpea y baila. El rival es una grúa con guantes y nunca se cansa.'
    ],
    escena: '{A} pelea contra su sombra. {B} arbitra y da el combate nulo.'
  },
  lucha: {
    nombre: 'Luchador{|a|e} Enmascarad{o|a|e}',
    tipo: 'deporte',
    grupo: 'canon',
    descripcion: 'No se quita la máscara ni para ducharse.',
    objeto: 'una máscara de lucha',
    caso: 'Sin máscara',
    castigo: [
      'Desde la tercera cuerda',
      'Campano sube a la tercera cuerda. Luego a la cuarta. A la vigésima ya no se le ve. {K} mira al cielo y ve crecer una sombra.'
    ],
    escena: '{A} se niega a comer sin máscara. {B} le hace un agujero a la máscara. Se hacen colegas.'
  },
  granja: {
    nombre: 'Granjer{o|a|e}',
    tipo: 'oficio',
    grupo: 'canon',
    descripcion: 'Madruga más que el gallo, y se lo restriega.',
    objeto: 'un puñado de semillas',
    caso: 'Mala cosecha',
    castigo: [
      'La cosechadora',
      'Un campo de trigo precioso al atardecer. {K} oye un motor. En una granja siempre hay un motor, y este viene cantando.'
    ],
    escena: '{A} se levanta a las cinco a ordeñar. No hay vacas. {B} le acerca un termo.'
  },
  terapia: {
    nombre: 'Terapeuta',
    tipo: 'cuidado',
    grupo: 'canon',
    descripcion: '«¿Y eso cómo te hace sentir?». Y ya estás llorando.',
    objeto: 'una caja de pañuelos',
    caso: 'Última sesión',
    castigo: [
      'Se acabó el tiempo',
      '{K} se tumba en el diván y habla de su infancia. Campano asiente, toma notas y mira el reloj. A los cincuenta minutos, el diván se pliega.'
    ],
    escena: '{A} pregunta «¿y eso cómo te hace sentir?». {B} contesta tres horas después, a oscuras.',
    investiga: ['Lo que no se dice', '{A} charla con {L} de su infancia. Sale con los ojos rojos y un nombre menos.']
  },
  botanica: {
    nombre: 'Botánic{o|a|e}',
    tipo: 'ciencia',
    grupo: 'canon',
    descripcion: 'Sus plantas tienen nombre. Algunas tienen dientes.',
    objeto: 'un esqueje en un vaso',
    caso: 'Raíces podridas',
    castigo: [
      'Hora del riego',
      '{K} riega un brote diminuto. El brote da las gracias, crece treinta metros y resulta ser carnívoro y muy agradecido.'
    ],
    escena: '{A} habla con un helecho. {B} jura que el helecho se ha girado.',
    investiga: [
      'La planta del pasillo',
      '{A} tiene una planta que se encoge si la rozan. La de la puerta de {L} sigue abierta.'
    ]
  },
  educfisica: {
    nombre: 'Prodigio de la Educación Física',
    tipo: 'deporte',
    grupo: 'canon',
    descripcion: 'Suspendió todo menos el test de Cooper.',
    objeto: 'una comba gastada',
    caso: 'Última vuelta',
    castigo: [
      'Course-Navette',
      'Pip. {K} corre. Pip. Cada vez más seguido. El nivel 21 no lo ha pasado nadie, y al otro lado de la línea ya no hay suelo.'
    ],
    escena: '{A} convierte el pasillo en un circuito. {B} lo termina en la enfermería, con medalla.'
  },
  teatro: {
    nombre: '{Actor|Actriz|Intérprete}',
    tipo: 'escena',
    grupo: 'canon',
    descripcion: 'Llora cuando quiere. También cuando no conviene.',
    objeto: 'un guion subrayado',
    caso: 'Muerte en escena',
    castigo: [
      'La última función',
      '{K} hace el papel de su vida. El público de cartón se pone en pie. El telón, de dos toneladas, baja antes de los saludos.'
    ],
    escena: '{A} muere en el comedor con gran realismo. {B} llama a todo el mundo. {A} saluda.'
  },
  abogacia: {
    nombre: 'Abogad{o|a|e}',
    tipo: 'social',
    grupo: 'clasicos',
    descripcion: 'Protesta incluso cuando va ganando.',
    objeto: 'una tarjeta de visita',
    caso: 'Visto para sentencia',
    castigo: [
      'Protesto, señoría',
      '{K} se defiende de todos los cargos y gana. Campano, muy deportivo, golpea con el mazo. El mazo tiene el tamaño de una furgoneta.'
    ],
    escena: '{A} defiende a {B} por haberse comido la última galleta. Consigue una indemnización.',
    investiga: [
      'Duda razonable',
      '{A} interroga a {L} veinte minutos. No hay una sola grieta, y {A} vive de las grietas.'
    ]
  },
  ladron: {
    nombre: 'Ladr{ón|ona|one} de Guante Blanco',
    tipo: 'sombra',
    grupo: 'clasicos',
    descripcion: 'Te roba el reloj y luego te dice la hora.',
    objeto: 'una ganzúa de plata',
    caso: 'Robo en grado de tentativa',
    castigo: [
      'El golpe perfecto',
      '{K} cruza los láseres, abre la caja fuerte y entra. Dentro hay una nota: «sabía que vendrías». La puerta es muy buena. Y muy gruesa.'
    ],
    escena: '{A} devuelve a {B} la cartera. {B} no sabía que le faltaba. Ni que llevara tanto.'
  },
  hacker: {
    nombre: 'Hacker',
    tipo: 'mente',
    grupo: 'clasicos',
    descripcion: 'Tu contraseña es el nombre de tu perro. Lo sabe.',
    objeto: 'un portátil tuneado',
    caso: 'Acceso denegado',
    castigo: [
      'Cortafuegos',
      '{K} salta el primer muro de fuego, y el segundo. Lo del cortafuegos no era una metáfora, y quedan diecisiete.'
    ],
    escena: '{A} entra en el sistema de megafonía y pone un pasodoble. {B} saca a bailar a la fregona.',
    investiga: [
      'Puerta trasera',
      '{A} se mete en las cámaras del pasillo. {L} sale en pantalla, lejos, a la hora exacta.'
    ]
  },
  espionaje: {
    nombre: 'Espía',
    tipo: 'sombra',
    grupo: 'clasicos',
    descripcion: 'Se llama de otra manera. También eso es mentira.',
    objeto: 'un micrófono diminuto',
    caso: 'Identidad quemada',
    castigo: [
      'Este mensaje se autodestruirá',
      '{K} recibe las instrucciones de su última misión. Al final, la frase de siempre. Nunca le habían dicho cómo de grande era el mensaje.'
    ],
    escena: '{A} se cruza con {B} y dice «el pato vuela bajo». {B} contesta «sí». Ahora comparten algo.',
    investiga: [
      'Micrófono propio',
      '{A} confiesa que había puesto micros. En la cinta de {L} solo hay una tele y un suspiro.'
    ]
  },
  forense: {
    nombre: 'Forense',
    tipo: 'ciencia',
    grupo: 'clasicos',
    descripcion: 'Los muertos le caen mejor. No interrumpen.',
    objeto: 'un guante de látex',
    caso: 'Causa desconocida',
    castigo: [
      'Informe definitivo',
      '{K} encuentra sobre la mesa su propia autopsia, firmada y con fecha de hoy. Todo correcto. Campano solo tiene que hacer que cuadre.'
    ],
    escena: '{A} mira a {B} dormir y calcula la hora exacta a la que se durmió. Se lo comenta en el desayuno.',
    investiga: ['La última cena', '{A} mira el cuerpo sin pestañear. La altura del golpe no encaja con {L}.']
  },
  cirugia: {
    nombre: 'Ciruj{ano|ana|ane}',
    tipo: 'ciencia',
    grupo: 'clasicos',
    descripcion: 'Pulso de acero y una letra que no entiende nadie.',
    objeto: 'una mascarilla usada',
    caso: 'Quirófano vacío',
    castigo: [
      'Operación',
      'El famoso juego de las pinzas, pero dentro. {K} saca el hueso de la risa sin rozar los bordes. Campano estornuda.'
    ],
    escena: '{A} trocea el pollo de {B} con once cortes perfectos. {B} se come el pollo de otra persona.'
  },
  marionetas: {
    nombre: 'Titiriter{o|a|e}',
    tipo: 'escena',
    grupo: 'clasicos',
    descripcion: 'Habla por sus muñecos. Ellos no siempre están de acuerdo.',
    objeto: 'un hilo cortado',
    caso: 'Sin hilos',
    castigo: [
      'Teatrillo de hilos',
      'Ahora el muñeco es {K} y tira de los hilos Campano, que lo está viendo por primera vez y no sabe para qué sirve cada uno.'
    ],
    escena: '{A} hace que un calcetín pida perdón por {A}. {B} perdona al calcetín.'
  },
  circo: {
    nombre: 'Payas{o|a|e}',
    tipo: 'escena',
    grupo: 'clasicos',
    descripcion: 'Hace reír a todos y no se ríe con nadie.',
    objeto: 'una nariz roja',
    caso: 'La broma ya no hace gracia',
    castigo: [
      'El hombre bala',
      '{K} entra en el cañón entre aplausos. Sale volando con una pirueta perfecta. La red está en la siguiente ciudad.'
    ],
    escena: '{A} se tropieza adrede delante de {B}. {B} tenía un día malísimo. {A} se tropieza otras seis veces.'
  },
  relojeria: {
    nombre: 'Relojer{o|a|e}',
    tipo: 'oficio',
    grupo: 'clasicos',
    descripcion: 'Llega siempre a la hora exacta, y suspira si tú no.',
    objeto: 'un engranaje diminuto',
    caso: 'La hora parada',
    castigo: [
      'Las doce en punto',
      '{K} corre por la esfera de un reloj gigante esquivando las agujas. Aguanta hasta las doce menos un segundo.'
    ],
    escena: '{A} sabe que el reloj del comedor atrasa nueve segundos. {B} vive esos nueve segundos como un regalo.',
    investiga: [
      'Nueve segundos',
      '{A} sabe cuánto atrasa cada reloj de la casa. Con la hora corregida, {L} queda fuera.'
    ]
  },
  arqueologia: {
    nombre: 'Arqueólog{o|a|e}',
    tipo: 'mente',
    grupo: 'clasicos',
    descripcion: 'Prefiere lo que lleva muerto tres mil años.',
    objeto: 'un pincel de excavación',
    caso: 'Bajo tierra',
    castigo: [
      'Pieza de museo',
      'Dentro de mil años alguien encontrará a {K} en perfecto estado. Campano ya ha puesto la vitrina y el cartelito.'
    ],
    escena: '{A} excava el fondo del sofá con un pincel. Aparecen el mando y un diente. {B} reconoce el mando.',
    investiga: ['Capas de polvo', '{A} lee el polvo del suelo con un pincel. La última capa es anterior a {L}.']
  },
  bomberos: {
    nombre: 'Bomber{o|a|e}',
    tipo: 'cuidado',
    grupo: 'clasicos',
    descripcion: 'Corre hacia donde los demás salen corriendo.',
    objeto: 'un casco abollado',
    caso: 'Cenizas',
    castigo: [
      'Salida de emergencia',
      '{K} saca a doce muñecos de un edificio en llamas. Vuelve a entrar a por el gato. El gato era Campano y ya había salido.'
    ],
    escena: '{A} sube a por {B}, que solo quería bajar una caja. Bajan los tres.'
  },
  peluqueria: {
    nombre: 'Peluquer{o|a|e}',
    tipo: 'oficio',
    grupo: 'clasicos',
    descripcion: '«Solo las puntas», dijiste. Qué inocencia.',
    objeto: 'un peine de púas finas',
    caso: 'Corte limpio',
    castigo: [
      'Solo las puntas',
      '{K} se sienta en el sillón. Campano enciende una máquina que se usa para esquilar ovejas de ocho en ocho.'
    ],
    escena: '{A} corta el pelo a {B} y le oye contar su vida. Se pasa un poco con las patillas y con las preguntas.',
    investiga: ['Un pelo', '{A} mira a contraluz un cabello de la escena. «{L}, libre. Este lleva otro corte».']
  },
  perfumes: {
    nombre: 'Perfumista',
    tipo: 'ciencia',
    grupo: 'clasicos',
    descripcion: 'Sabe con quién has estado por cómo hueles.',
    objeto: 'un frasco de muestra',
    caso: 'Rastro de jazmín',
    castigo: [
      'Notas de fondo',
      'Una sala de cristal se llena de aromas: rosa, cuero, lluvia. {K} los reconoce todos. El último no lo había olido nunca, y duerme.'
    ],
    escena: '{A} huele a {B} y dice: «lluvia, lápiz y una carta vieja». {B} no le había hablado de la carta.',
    investiga: [
      'Memoria de nariz',
      '{A} huele la ropa de la víctima. No hay ni rastro de {L}, y {A} lo notaría a tres salas.'
    ]
  },
  abejas: {
    nombre: 'Apicultor{|a|e}',
    tipo: 'oficio',
    grupo: 'clasicos',
    descripcion: 'Le pican tres al día. Las llama por su nombre.',
    objeto: 'un tarro de miel',
    caso: 'Miel amarga',
    castigo: [
      'La reina ha hablado',
      'Un enjambre dibuja en el aire una flecha. La flecha señala a {K}. Campano ha estado tarareando la canción equivocada.'
    ],
    escena: '{A} presta a {B} su traje de apicultor para ir al baño de noche. Funciona. Nadie se acerca.'
  },
  ajedrez: {
    nombre: 'Ajedrecista',
    tipo: 'mente',
    grupo: 'clasicos',
    descripcion: 'Te gana en ocho jugadas y te explica en cuál la liaste.',
    objeto: 'un peón blanco',
    caso: 'Jaque a {V}',
    castigo: [
      'Jaque mate',
      '{K} es el rey en un tablero del tamaño de una plaza. Le toca mover, y todas las casillas están amenazadas. Campano come torre.'
    ],
    escena: '{A} juega contra {B} sin mirar el tablero. {B} mueve una pieza a escondidas. «Ese alfil no».',
    investiga: ['Seis jugadas antes', '{A} recoloca la noche con fichas. {L} es una torre: no podía salir en diagonal.']
  },
  arqueria: {
    nombre: 'Arquer{o|a|e}',
    tipo: 'deporte',
    grupo: 'clasicos',
    descripcion: 'Acierta a una manzana a cien metros. La manzana opina distinto.',
    objeto: 'una pluma de flecha',
    caso: 'Diana',
    castigo: [
      'El arte de no fallar',
      '{K} dispara al centro exacto de la diana. La diana dispara también, y ha ido a clase de lo mismo.'
    ],
    escena: '{A} apaga la luz de un flechazo. {B} pregunta cómo la encienden mañana.'
  },
  patinaje: {
    nombre: 'Patinador{|a|e} sobre Hielo',
    tipo: 'deporte',
    grupo: 'clasicos',
    descripcion: 'Se desliza por la vida. Por las aceras, no tanto.',
    objeto: 'un cordón de patín',
    caso: 'Hielo fino',
    castigo: [
      'Triple axel',
      'Un programa precioso sobre un lago helado. Con cada salto, una grieta. En el último, el jurado levanta paletas y {K} ya no está.'
    ],
    escena: '{A} encera el pasillo «sin querer». {B} llega al comedor antes que nadie y de espaldas.'
  },
  dj: {
    nombre: 'DJ',
    tipo: 'arte',
    grupo: 'clasicos',
    descripcion: 'Hace bailar a los muebles.',
    objeto: 'un vinilo rayado',
    caso: 'Se cortó la música',
    castigo: [
      'Sube el bajo',
      'Los graves hacen temblar la sala. {K} sube un poco más, y otro poco. El edificio también tenía ritmo, pero no tanto.'
    ],
    escena: '{A} mezcla los ronquidos de {B} con la caldera. Es un temazo.'
  },
  cine: {
    nombre: 'Director{|a|e} de Cine',
    tipo: 'arte',
    grupo: 'clasicos',
    descripcion: 'Repite la toma hasta que llueva como a él le gusta.',
    objeto: 'una claqueta',
    caso: 'Escena eliminada',
    castigo: [
      'Toma 4.782',
      '«¡Corten!», grita Campano. {K} repite la caída desde el tejado. Otra vez. Los dobles se han ido a casa.'
    ],
    escena: '{A} pide a {B} que repita el bostezo, pero con más verdad. Siete tomas.'
  },
  periodismo: {
    nombre: 'Periodista',
    tipo: 'mente',
    grupo: 'clasicos',
    descripcion: 'Pregunta lo que nadie quiere contestar, y a la hora de comer.',
    objeto: 'una grabadora',
    caso: 'Última hora',
    castigo: [
      'Primera plana',
      '{K} consigue la exclusiva del siglo. La rotativa arranca con {K} dentro. Mañana saldrá en todos los periódicos, a cinco columnas.'
    ],
    escena: '{A} publica a mano «La Campana Diaria». Exclusiva de hoy: {B} come con guantes.',
    investiga: ['Dos fuentes', '{A} contrasta la historia de {L} con tres personas que no se hablan. Coinciden.']
  },
  filosofia: {
    nombre: 'Filósof{o|a|e}',
    tipo: 'mente',
    grupo: 'clasicos',
    descripcion: 'Responde a todo con otra pregunta. ¿O no?',
    objeto: 'un libro lleno de notas',
    caso: '¿Existía {V}?',
    castigo: [
      'El dilema del tranvía',
      'Una vía con cinco personas y otra con una. {K} duda, razona, escribe un ensayo. El tranvía no ha leído a nadie y ya llega.'
    ],
    escena: '{A} pregunta a {B} si una puerta que no se abre es una puerta. {B} empuja la pared toda la tarde.'
  },
  matematicas: {
    nombre: 'Matemátic{o|a|e}',
    tipo: 'mente',
    grupo: 'clasicos',
    descripcion: 'Vio belleza en una integral y ya no volvió.',
    objeto: 'una tiza partida',
    caso: 'Suma cero',
    castigo: [
      'Error de signo',
      '{K} tiene un minuto para resolver la pizarra entera, y la resuelve. Campano había copiado mal un signo. Pequeño, pero estructural.'
    ],
    escena: '{A} demuestra en la servilleta que {B} tiene razón. {B} pide que se la firme.',
    investiga: ['Trayectorias', '{A} llena un espejo de números. Desde donde estaba {L}, el golpe es imposible.']
  },
  tatuajes: {
    nombre: 'Tatuador{|a|e}',
    tipo: 'arte',
    grupo: 'clasicos',
    descripcion: 'Te cuenta tu propia vida mientras te la dibuja en el brazo.',
    objeto: 'un bote de tinta',
    caso: 'Tinta seca',
    castigo: [
      'Para siempre',
      'Un dragón tatuado se despereza en el brazo de {K}, bosteza y sale a cenar. Lleva toda la vida viendo el mismo menú.'
    ],
    escena: '{A} dibuja a {B} una brújula en la muñeca. Apunta a la cocina.'
  },
  flores: {
    nombre: 'Florista',
    tipo: 'cuidado',
    grupo: 'clasicos',
    descripcion: 'Dice «lo siento» en catorce flores distintas.',
    objeto: 'un pétalo prensado',
    caso: 'Corona de flores',
    castigo: [
      'Ramo de despedida',
      '{K} camina por un campo de girasoles. Uno a uno, se giran a mirarle. Luego cierran filas, con mucho respeto.'
    ],
    escena: '{A} deja a {B} un ramo hecho de servilletas. Cada flor significa algo. Una da miedo.'
  },
  enterrador: {
    nombre: 'Enterrador{|a|e}',
    tipo: 'oficio',
    grupo: 'clasicos',
    descripcion: 'Muy buena gente. Siempre te mira como midiéndote.',
    objeto: 'una cinta métrica',
    caso: 'Hecho a medida',
    castigo: [
      'Descanso eterno',
      '{K} llega puntual al trabajo. El hoyo es de su talla, la lápida lleva su nombre y Campano le tiende la pala: «venga, que tú sabes».'
    ],
    escena: '{A} mide a {B} «por curiosidad». {B} se encoge cuatro centímetros.'
  },
  pirateria: {
    nombre: 'Pirata',
    tipo: 'sombra',
    grupo: 'clasicos',
    descripcion: 'En pleno siglo XXI, sí. Y le va de miedo.',
    objeto: 'una moneda antigua',
    caso: 'Tesoro hundido',
    castigo: [
      'Por la borda',
      '{K} avanza por la tabla con mucha dignidad. Debajo no hay mar: hay un cocodrilo con reloj, y es la hora.'
    ],
    escena: '{A} entierra los postres en el patio y dibuja un mapa. {B} lleva tres días cavando.'
  },
  medium: {
    nombre: 'Médium',
    tipo: 'azar',
    grupo: 'clasicos',
    descripcion: 'Habla con los del otro barrio. Suelen llamar en la siesta.',
    objeto: 'una vela consumida',
    caso: 'Desde el otro lado',
    castigo: [
      'Sesión espiritista',
      '«¿Hay alguien ahí?», pregunta {K}. Contestan todos a la vez. Llevan siglos esperando a que alguien les abra la puerta.'
    ],
    escena: '{A} pone un cubierto de más. «Es para quien se sienta al lado de {B}». Al lado de {B} no hay nadie.',
    investiga: ['Una voz detrás', '{A} pone la mano en la mesa fría. «Dice que {L}, no. Que le dejéis en paz».']
  },
  submarinismo: {
    nombre: 'Buz{o|a|e}',
    tipo: 'deporte',
    grupo: 'clasicos',
    descripcion: 'Más tranquil{o|a|e} a cuarenta metros que en una boda.',
    objeto: 'un tubo de bucear',
    caso: 'A pulmón',
    castigo: [
      'Presión social',
      '{K} baja a por la llave que brilla en el fondo. La coge. Al mirar arriba, la superficie es un puntito, y se está alejando.'
    ],
    escena: '{A} aguanta la respiración en los pasillos donde huele raro. {B} ha empezado a imitarle.'
  },
  ajusticia: {
    nombre: 'Juez{|a|e}',
    tipo: 'social',
    grupo: 'clasicos',
    descripcion: 'Dicta sentencia hasta en el parchís.',
    objeto: 'una balanza de bolsillo',
    caso: 'Pena máxima',
    castigo: [
      'Justicia ciega',
      '{K} sube a un platillo de la balanza. En el otro, Campano pone sus pecados. Hay que ir a buscar más cosas para compensar. Un piano, por ejemplo.'
    ],
    escena: '{A} dicta sentencia sobre la ventana: abierta los pares, cerrada los impares. {B} recurre.'
  },
  magnate: {
    nombre: 'Vendedor{|a|e} de Humo',
    tipo: 'social',
    grupo: 'clasicos',
    descripcion: 'Te vende tu propio coche. Y sales contento.',
    objeto: 'un contrato con letra pequeña',
    caso: 'Estafa piramidal',
    castigo: [
      'Letra pequeña',
      '{K} firma un contrato para salvarse. La letra pequeña mide dos milímetros, tiene cuatro mil páginas y cae toda a la vez.'
    ],
    escena: '{A} vende a {B} una participación del pasillo. {B} ya cobra peaje.'
  },
  cunado: {
    nombre: 'Cuñad{o|a|e}',
    tipo: 'social',
    grupo: 'ingenio',
    descripcion: 'Eso te lo hacía él por la mitad, y mejor.',
    objeto: 'un palillo mordido',
    caso: 'Ya lo decía yo',
    castigo: [
      'Eso está chupado',
      '{K} explica a Campano cómo se monta bien un castigo. Campano toma nota de todo, da las gracias y lo aplica. Funciona de lujo.'
    ],
    escena: '{A} le explica a {B} cómo hay que respirar. Su primo respiraba mejor y más barato.'
  },
  oposiciones: {
    nombre: 'Opositor{|a|e}',
    tipo: 'mente',
    grupo: 'ingenio',
    descripcion: 'Lleva seis años estudiando. Sale solo a comprar subrayadores.',
    objeto: 'un subrayador seco',
    caso: 'Plaza desierta',
    castigo: [
      'Tema 74',
      '«Cante el tema 74», dice el tribunal. El temario de {K} acababa en el 73. Se oye abrirse una trampilla, también con plaza fija.'
    ],
    escena: '{A} recita el tema 43 mientras friega. {B} se lo sabe ya mejor que nadie y no quiere saberlo.'
  },
  becario: {
    nombre: 'Becari{o|a|e}',
    tipo: 'oficio',
    grupo: 'ingenio',
    descripcion: 'Tres másteres. Hace fotocopias. Le pagan en experiencia.',
    objeto: 'un café para otro',
    caso: 'Contrato en prácticas',
    castigo: [
      'Horas extra',
      '{K} lleva nueve cafés por un pasillo en cuesta. Llega sin derramar ni uno. «Era descafeinado», dice Campano, y tira de la palanca.'
    ],
    escena: '{A} trae los cafés sin que nadie se lo pida. {B} le trae uno a {A}. A {A} se le escapa una lágrima.'
  },
  tuna: {
    nombre: 'Tun{o|a|e}',
    tipo: 'arte',
    grupo: 'ingenio',
    descripcion: 'Aparece en tu boda. Nadie le ha llamado. No se va.',
    objeto: 'una cinta de colores',
    caso: 'Clavelitos marchitos',
    castigo: [
      'La ronda',
      '{K} canta bajo un balcón. Tiran un cubo de agua. Luego una maceta. Luego el balcón, que tenía tanto criterio como el resto.'
    ],
    escena: '{A} ronda a {B} bajo la ventana tapiada. {B} tira un clavel. Luego, la maceta.'
  },
  camarero: {
    nombre: 'Camarer{o|a|e}',
    tipo: 'cuidado',
    grupo: 'ingenio',
    descripcion: 'Recuerda doce comandas y ninguna sonrisa.',
    objeto: 'una bandeja abollada',
    caso: 'La cuenta, por favor',
    castigo: [
      'Mesa para mil',
      'Una terraza en agosto y {K} sin compañeros. Mil Campanos levantan la mano a la vez para pedir la cuenta. Por separado.'
    ],
    escena: '{A} se acuerda de lo que pidió cada cual el primer día. También de lo que pidieron quienes ya no están.'
  },
  siesta: {
    nombre: 'Dormil{ón|ona|one}',
    tipo: 'azar',
    grupo: 'ingenio',
    descripcion: 'Duerme en cualquier parte. En los juicios, también.',
    objeto: 'un antifaz',
    caso: 'No le despertéis',
    castigo: [
      'Cinco minutitos más',
      'La cama es perfecta: la temperatura, el lado frío de la almohada. {K} cierra los ojos. Es una cama plegable, y se pliega.'
    ],
    escena: '{A} se queda frit{A:o|a|e} de pie, en mitad de un abrazo. {B} no se atreve a moverse.'
  },
  procrastinar: {
    nombre: 'Procrastinador{|a|e}',
    tipo: 'azar',
    grupo: 'ingenio',
    descripcion: 'Iba a tener un talento, pero lo deja para el lunes.',
    objeto: 'una lista de tareas en blanco',
    caso: 'Mañana lo resolvemos',
    castigo: [
      'Último minuto',
      '{K} tiene una semana entera para desactivar la bomba. A falta de un minuto, abre el manual. Está en alemán.'
    ],
    escena: '{A} promete contarle algo importante a {B}. «Mañana». Ya van nueve mañanas.'
  },
  croquetas: {
    nombre: 'Abuel{o|a|e} Honorari{o|a|e}',
    tipo: 'cuidado',
    grupo: 'ingenio',
    descripcion: '«¿Has comido?». No importa lo que respondas.',
    objeto: 'un táper con tapa',
    caso: 'El plato que se enfría',
    castigo: [
      'Come, que estás en los huesos',
      '{K} sirve platos sin parar a un Campano que nunca se llena. «¿Repites?», pregunta por costumbre. Campano mira a {K} y dice que sí.'
    ],
    escena: '{A} mira a {B}, dice «estás en los huesos» y aparecen doce croquetas.'
  },
  aparcar: {
    nombre: 'Gorrilla',
    tipo: 'azar',
    grupo: 'ingenio',
    descripcion: 'Te encuentra sitio en el centro un sábado. Brujería.',
    objeto: 'un chaleco reflectante',
    caso: 'Doble fila',
    castigo: [
      'Dale, dale, dale',
      '{K} dirige la maniobra de un camión con mucho arte: «dale, dale, dale». Se ha puesto en el único punto ciego. «Dale».'
    ],
    escena: '{A} dirige el tráfico del pasillo con una gorra. {B} le da una moneda por si acaso.'
  },
  cotilla: {
    nombre: 'Cotilla del Portal',
    tipo: 'mente',
    grupo: 'ingenio',
    descripcion: 'Vio algo. No quiere decir nada, pero vio algo.',
    objeto: 'una mirilla suelta',
    caso: 'Lo vio todo',
    castigo: [
      'Tras la cortina',
      '{K} aparta la cortina para mirar. Detrás hay otra. Detrás de la número cien está Campano, que también estaba mirando.'
    ],
    escena: '{A} sabe que {B} se levantó a las 4:10, se sirvió agua y suspiró. Dos veces.',
    investiga: ['Fuentes propias', '{A} tenía la oreja en la pared adecuada. {L} roncaba. «Como un tractor, el pobre».']
  },
  testigo: {
    nombre: 'Testigo Profesional',
    tipo: 'mente',
    grupo: 'ingenio',
    descripcion: 'Pasaba por allí. Siempre pasa por allí.',
    objeto: 'un resguardo con la hora',
    caso: 'Pasaba por aquí',
    castigo: [
      'Testigo protegido',
      'A {K} le dan identidad nueva, casa nueva y cara nueva. Tan nuevas que nadie vuelve a encontrar a {K}. Ni {K}.'
    ],
    escena: '{A} describe a {B} lo que pasó en el comedor. {A} no estaba en el comedor. Acierta en todo.'
  },
  figurante: {
    nombre: 'Figurante',
    tipo: 'escena',
    grupo: 'ingenio',
    descripcion: 'Persona n.º 3 que cruza la calle. Lo borda.',
    objeto: 'un bocadillo de rodaje',
    caso: 'Sin frase',
    castigo: [
      'Al fondo a la derecha',
      '{K} cruza la escena por detrás mientras pasa todo lo importante. Nadie grita «corten». La explosión iba en el plano de {K}.'
    ],
    escena: '{A} cruza por detrás de {B} con una bandeja. Lleva una hora haciéndolo. Nadie le ha visto.',
    investiga: [
      'Nadie mira al figurante',
      '{A} llevaba toda la noche pasando por el fondo. Vio a {L}, lejos. A {A} no le vio nadie.'
    ]
  },
  casamentero: {
    nombre: 'Celestin{o|a|e}',
    tipo: 'social',
    grupo: 'ingenio',
    descripcion: 'Ha montado siete bodas. Tres eran suyas.',
    objeto: 'una lista de invitados',
    caso: 'Hasta que la muerte',
    castigo: [
      'Lluvia de arroz',
      'Suenan campanas de boda. Cae el arroz, primero a puñados, luego a sacos, luego a camiones. {K} grita «¡vivan los novios!» hasta que no se oye.'
    ],
    escena: '{A} sienta a {B} junto a la persona adecuada. Apaga una vela. Se va silbando.'
  },
  speedrun: {
    nombre: 'Speedrunner',
    tipo: 'mente',
    grupo: 'ingenio',
    descripcion: 'Se pasó este juego en 14 minutos. Dice que hay un atajo.',
    objeto: 'un cronómetro',
    caso: 'Récord personal',
    castigo: [
      'Cualquier porcentaje',
      '{K} atraviesa una pared por el sitio exacto y se salta medio castigo. Récord mundial. Al otro lado, el juego no tenía nada programado.'
    ],
    escena: '{A} cena en cuarenta segundos. {B} le pide la revancha y acaba en la enfermería.'
  },
  streaming: {
    nombre: 'Streamer',
    tipo: 'escena',
    grupo: 'ingenio',
    descripcion: 'Saluda a las cámaras de vigilancia. Le pide a la gente que se suscriba.',
    objeto: 'un aro de luz',
    caso: 'Fin de la emisión',
    castigo: [
      'Tiempo de conexión',
      'El chat decide qué le pasa a {K}. Hay un millón de personas votando y han abierto una encuesta con cuatro opciones malísimas.'
    ],
    escena: '{A} saluda a sus espectadores. No hay conexión. {B} saluda también, por educación.'
  },
  memes: {
    nombre: 'Memer{o|a|e}',
    tipo: 'social',
    grupo: 'ingenio',
    descripcion: 'Solo se comunica con referencias. Tú no las pillas.',
    objeto: 'un móvil sin batería',
    caso: 'Ya no es gracioso',
    castigo: [
      'Se ha hecho viral',
      '{K} se convierte en imagen, y la gente la comparte. Con cada copia hay menos píxeles. A la semana es una mancha cuadrada. Al mes, pasa de moda.'
    ],
    escena: '{A} le pone a {B} un cartel en la espalda. Es tan bueno que {B} decide dejárselo.'
  },
  coleccion: {
    nombre: 'Coleccionista',
    tipo: 'mente',
    grupo: 'ingenio',
    descripcion: 'Le falta uno. Siempre le falta uno.',
    objeto: 'un cromo repetido',
    caso: 'El cromo que faltaba',
    castigo: [
      'En su caja original',
      '{K} encuentra por fin la figura que le faltaba. Es de {K}. Campano la mete en su blíster, la precinta y no piensa abrirla nunca.'
    ],
    escena: '{A} colecciona cosas que {B} tira. Ya tiene medio {B}, más o menos.'
  },
  quejas: {
    nombre: 'Quejica Profesional',
    tipo: 'social',
    grupo: 'ingenio',
    descripcion: 'Ha pedido la hoja de reclamaciones de este juego.',
    objeto: 'una hoja de reclamaciones',
    caso: 'Atención al cliente',
    castigo: [
      'Su llamada es importante',
      '{K} espera al teléfono. Suena la musiquita. Es la persona número uno en la cola desde hace nueve años y han empezado a tapiar la cabina.'
    ],
    escena: '{A} pone una reclamación por la mazmorra: «humedad, ambiente hostil». {B} la firma también.'
  },
  regateo: {
    nombre: 'Regateador{|a|e}',
    tipo: 'social',
    grupo: 'ingenio',
    descripcion: 'Le devolvieron dinero al comprar un pan.',
    objeto: 'un tique arrugado',
    caso: 'Dos por uno',
    castigo: [
      'Precio final',
      '{K} negocia su castigo: de cien años baja a cincuenta, a diez, a cinco segundos. «Hecho», dice Campano. Son cinco segundos intensísimos.'
    ],
    escena: '{A} consigue dos postres por uno. {B} no sabe cómo ha acabado dando los suyos.'
  },
  spoilers: {
    nombre: 'Destripador{|a|e} de Finales',
    tipo: 'mente',
    grupo: 'ingenio',
    descripcion: 'Mata el protagonista. Perdón.',
    objeto: 'una entrada de cine',
    caso: 'No me lo cuentes',
    castigo: [
      'El final alternativo',
      '{K} anuncia en voz alta cómo termina su castigo, con pelos y señales. Campano, dolidísimo, improvisa uno mucho peor.'
    ],
    escena: '{A} mira a {B}, abre la boca y se calla. {B} no duerme esa noche.'
  },
  riesgo: {
    nombre: 'Especialista de Riesgo',
    tipo: 'deporte',
    grupo: 'ingenio',
    descripcion: 'Salta desde un sexto y pide repetir por si acaso.',
    objeto: 'una rodillera quemada',
    caso: 'Sin doble',
    castigo: [
      'Esta sale en los créditos',
      'Moto, rampa, aro de fuego y doce autobuses. {K} los cruza todos y aterriza de pie. Saluda. Un tiesto cae del segundo piso.'
    ],
    escena: '{A} baja al comedor por fuera del edificio. No hay fuera del edificio. {B} prefiere no preguntar.'
  },
  arbitraje: {
    nombre: 'Árbitr{o|a|e}',
    tipo: 'social',
    grupo: 'ingenio',
    descripcion: 'Todo el mundo le odia. Suele tener razón.',
    objeto: 'una tarjeta amarilla',
    caso: 'Fuera de juego',
    castigo: [
      'Revisión del VAR',
      'Campano revisa la jugada a cámara lenta. {K} estaba bien colocado... por la uña del pie. Se anula {K}.'
    ],
    escena: '{A} saca tarjeta amarilla a {B} por suspirar. {B} protesta. Roja.'
  },
  narracion: {
    nombre: 'Narrador{|a|e} Deportiv{o|a|e}',
    tipo: 'escena',
    grupo: 'ingenio',
    descripcion: 'Narra su desayuno. ¡Y la moja, la moja, LA MOJA!',
    objeto: 'un auricular con cable',
    caso: 'Minuto noventa',
    castigo: [
      '¡Gooool de Campano!',
      '{K} narra en directo un cometa que se acerca a la grada. Le pone tanta emoción que no cae en que es la grada de prensa.'
    ],
    escena: '{A} narra cómo {B} unta la mantequilla: «¡se perfila, se perfila...!». Aplaude todo el comedor.'
  },
  mus: {
    nombre: 'Maestr{o|a|e} del Mus',
    tipo: 'escena',
    grupo: 'ingenio',
    descripcion: 'Te guiña un ojo y ya has perdido la paga.',
    objeto: 'una piedra de amarraco',
    caso: 'Órdago',
    castigo: [
      'Órdago a la grande',
      '{K} lanza el órdago con dos reyes y una sonrisa. Campano lo acepta. Tenía cuatro, y mucho tiempo libre para ensayar las señas.'
    ],
    escena: '{A} guiña un ojo. {B} se ruboriza. {A} llevaba duples.'
  },
  domingo: {
    nombre: 'Dominguer{o|a|e}',
    tipo: 'azar',
    grupo: 'ingenio',
    descripcion: 'Nevera, sombrilla y a las ocho ya hay sitio pillado.',
    objeto: 'una chancla',
    caso: 'Operación retorno',
    castigo: [
      'Retenciones de 40 kilómetros',
      '{K} vuelve de la playa. El atasco no se mueve. Cae la noche, pasan las estaciones, y un cartel luminoso dice: «casi».'
    ],
    escena: '{A} monta mesa, nevera y sombrilla en el pasillo. {B} llega y pregunta si ya está el arroz.'
  },
  tortilla: {
    nombre: 'Tortiller{o|a|e} de Patatas',
    tipo: 'cuidado',
    grupo: 'ingenio',
    descripcion: 'Con cebolla. Y no hay más que hablar.',
    objeto: 'una espumadera',
    caso: 'Sin cebolla',
    castigo: [
      'La vuelta',
      'El momento crítico: darle la vuelta. Campano pone el plato, coge aire y gira la muñeca. {K} iba en la sartén.'
    ],
    escena: '{A} pregunta a {B}: «¿con o sin cebolla?». Desde entonces la clase duerme en dos alas.'
  },
  pringado: {
    nombre: 'Pringad{o|a|e} Oficial',
    tipo: 'azar',
    grupo: 'ingenio',
    descripcion: 'Si algo puede salir mal, ya le ha salido.',
    objeto: 'un paraguas roto',
    caso: 'Tenía que pasarle',
    castigo: [
      'La ley de Murphy',
      'Una tostada, una escalera, un gato y un piano. {K} se salva de los cuatro por los pelos. Se para a celebrarlo sobre la equis.'
    ],
    escena: 'A {A} le toca recoger. Otra vez. {B} se queda a ayudar, y es la primera vez que pasa.'
  },
  prota: {
    nombre: 'Protagonista',
    tipo: 'escena',
    grupo: 'ingenio',
    descripcion: 'Le empieza a sonar música de fondo cuando habla.',
    objeto: 'un mechón rebelde',
    caso: 'Y se acabó la trama',
    castigo: [
      'El poder de la amistad',
      '{K} recuerda a sus amigos, se le ilumina el pelo y se levanta por tercera vez. Campano lleva seis capítulos cargando el rayo.'
    ],
    escena: '{A} mira por la ventana con viento en el pelo. No hay viento. {B} busca el ventilador.'
  },
  mudanzas: {
    nombre: 'Repartidor{|a|e}',
    tipo: 'deporte',
    grupo: 'ingenio',
    descripcion: '«Estuve en su casa y no había nadie». Mentira.',
    objeto: 'un aviso de entrega',
    caso: 'Paquete no entregado',
    castigo: [
      'Entrega fallida',
      'Campano precinta una caja con {K} dentro y la manda por correo. Consta como entregada. Un vecino la recogió. No se sabe qué vecino.'
    ],
    escena: '{A} sube un piano por la escalera con {B} encima, tocando.'
  },
  museo: {
    nombre: 'Guardia de Museo',
    tipo: 'cuidado',
    grupo: 'ingenio',
    descripcion: 'No toques. No toques. Que no toques.',
    objeto: 'un manojo de llaves',
    caso: 'Pieza robada',
    castigo: [
      'No tocar',
      '{K} pasa la noche en un museo donde los cuadros miran. A las tres estornuda uno. A las cuatro falta un marco, y es justo de su talla.'
    ],
    escena: '{A} no deja a {B} acercarse a menos de un metro de la tostadora. Es del siglo pasado.',
    investiga: ['Ronda nocturna', '{A} hizo su ronda por costumbre. A esa hora, la puerta de {L} tenía el pelo puesto.']
  },
  gatos: {
    nombre: 'Traductor{|a|e} de Gatos',
    tipo: 'cuidado',
    grupo: 'raros',
    descripcion: 'Dice que casi todos insultan.',
    objeto: 'un ratón de trapo',
    caso: 'Siete vidas, ninguna libre',
    castigo: [
      'Siete vidas',
      '{K} gasta la primera, la segunda y la tercera en el mismo pasillo. A la séptima, un gato gigante le empuja de la mesa sin dejar de mirarle.'
    ],
    escena: '{A} traduce a {B} un maullido lejano: «dice que no abráis el sótano».',
    investiga: [
      'Traducción simultánea',
      'Un gato se frota contra {L}. «No ha sido», traduce {A}. «Dice que huele a siesta».'
    ]
  },
  patos: {
    nombre: 'Entrenador{|a|e} de Patos de Goma',
    tipo: 'azar',
    grupo: 'raros',
    descripcion: 'Cuatrocientos patos. Todos con nombre y apellidos.',
    objeto: 'un pato de goma tuerto',
    caso: 'Cuac en la bañera',
    castigo: [
      'Hora del baño',
      'Una bañera del tamaño de un embalse. Los patos de {K} forman en cuña, muy serios, y Campano quita el tapón.'
    ],
    escena: '{A} pone a desfilar doce patos de goma. {B} juraría que ayer eran once.'
  },
  ascensores: {
    nombre: 'Crític{o|a|e} de Ascensores',
    tipo: 'mente',
    grupo: 'raros',
    descripcion: '«Correcto, pero le falta alma en el tercero».',
    objeto: 'un botón del sexto',
    caso: 'Entre dos plantas',
    castigo: ['Bajando', '{K} puntúa el trayecto: luz, un ocho; música, un nueve. Frenada, sin datos.'],
    escena: '{A} da dos estrellas al ascensor: «trayecto frío, música previsible». {B} sube por la escalera.'
  },
  ovejas: {
    nombre: 'Contador{|a|e} de Ovejas',
    tipo: 'mente',
    grupo: 'raros',
    descripcion: 'Va por la 41.302. No le hagas perder la cuenta.',
    objeto: 'un cencerro',
    caso: 'Se perdió una oveja',
    castigo: [
      'La que faltaba',
      'Las ovejas saltan la valla de una en una. {K} las cuenta. La última pesa ocho toneladas y ha cogido carrerilla.'
    ],
    escena: '{A} duerme a {B} contando ovejas. Hoy falta una. {A} no lo dice.'
  },
  calcetines: {
    nombre: 'Detective de Calcetines Perdidos',
    tipo: 'mente',
    grupo: 'raros',
    descripcion: 'Sabe adónde van. No te va a gustar.',
    objeto: 'un calcetín desparejado',
    caso: 'Desparejado',
    castigo: [
      'Centrifugado',
      '{K} por fin entra en la lavadora y encuentra la otra dimensión. Está llena de calcetines. Campano cierra y pone algodón a sesenta grados.'
    ],
    escena: '{A} devuelve a {B} un calcetín que perdió a los nueve años. No acepta preguntas.'
  },
  paraguas: {
    nombre: 'Vendedor{|a|e} de Paraguas',
    tipo: 'social',
    grupo: 'raros',
    descripcion: 'Reza por que llueva. Y llueve.',
    objeto: 'un paraguas que no abre',
    caso: 'Chaparrón',
    castigo: [
      'Lluvia de pianos',
      'El pronóstico anuncia chubascos dispersos de pianos. {K} abre el paraguas con mucha fe en el producto.'
    ],
    escena: '{A} vende a {B} un paraguas. Dentro de un edificio. A la hora gotea el techo.'
  },
  equilibrio: {
    nombre: 'Equilibrista',
    tipo: 'deporte',
    grupo: 'raros',
    descripcion: 'Camina por un alambre. Tropieza en las alfombras.',
    objeto: 'una zapatilla de esparto',
    caso: 'En la cuerda floja',
    castigo: [
      'El último paso',
      '{K} cruza entre dos torres con los ojos vendados. Llega al final. Las torres, que también hacían equilibrios, no.'
    ],
    escena: '{A} cruza el comedor por encima de las lámparas. {B} le pasa la sal.'
  },
  escapismo: {
    nombre: 'Escapista',
    tipo: 'escena',
    grupo: 'raros',
    descripcion: 'Sale de cualquier sitio, sobre todo de las comidas familiares.',
    objeto: 'unas esposas abiertas',
    caso: 'Sin escapatoria',
    castigo: [
      'Caja dentro de caja',
      '{K} se libra de las esposas, del saco y del baúl. Fuera hay otro baúl. Campano tenía muchos baúles.'
    ],
    escena: '{A} sale de una camisa de fuerza en ocho segundos. {B} sigue intentando salir del jersey.'
  },
  cuchillos: {
    nombre: 'Lanzador{|a|e} de Cuchillos',
    tipo: 'sombra',
    grupo: 'raros',
    descripcion: 'Se afeita a cuatro metros de distancia.',
    objeto: 'un cuchillo sin filo',
    caso: 'Al milímetro',
    castigo: [
      'Cambio de papeles',
      '{K} se coloca en la diana giratoria y Campano, con los ojos vendados, elige cubertería.'
    ],
    escena: '{A} pela una manzana desde el otro lado de la mesa. La manzana la sujetaba {B}.'
  },
  trileros: {
    nombre: 'Triler{o|a|e}',
    tipo: 'escena',
    grupo: 'raros',
    descripcion: '¿Dónde está la bolita? En tu cartera ya no hay nada.',
    objeto: 'un cubilete',
    caso: 'Bajo el cubilete',
    castigo: [
      '¿Dónde está la bolita?',
      'Tres cubiletes gigantes, y {K} es la bolita. Campano los mueve fatal. Se le olvida en cuál está y golpea los tres.'
    ],
    escena: '{A} esconde una bolita bajo tres tazas. {B} levanta las tres. La bolita está en el zapato de {B}.'
  },
  falsificar: {
    nombre: 'Falsificador{|a|e}',
    tipo: 'arte',
    grupo: 'raros',
    descripcion: 'Este talento también es falso.',
    objeto: 'un sello de caucho',
    caso: 'Firma ilegible',
    castigo: [
      'Copia no autorizada',
      'Campano compara a {K} con el original. No hay original. Lo pasa por la trituradora de documentos, por protocolo.'
    ],
    escena: '{A} firma como {B} mejor que {B}. {B} le pide que le firme también las postales.'
  },
  contrabando: {
    nombre: 'Contrabandista',
    tipo: 'sombra',
    grupo: 'raros',
    descripcion: 'Lo que necesites. No preguntes de dónde sale.',
    objeto: 'una etiqueta de aduanas',
    caso: 'Doble fondo',
    castigo: [
      'Algo que declarar',
      '{K} pasa por el escáner de la aduana. Pita. Pasa otra vez. Pita. El barril en el que acaba no lleva billete de vuelta.'
    ],
    escena: '{A} pasa a {B} una onza de chocolate dentro de un libro hueco. «Tú no me has visto».'
  },
  ninja: {
    nombre: 'Ninja',
    tipo: 'sombra',
    grupo: 'raros',
    descripcion: 'Nadie le ha visto llegar. Lleva aquí desde el martes.',
    objeto: 'una estrella de acero',
    caso: 'Sin hacer ruido',
    castigo: [
      'El suelo crujiente',
      '{K} cruza una sala a oscuras sin que suene una tabla. A un metro del final le ruge la tripa.'
    ],
    escena: '{A} lleva toda la tarde en el techo. {B} mira hacia arriba y dice «baja a cenar».'
  },
  vaquero: {
    nombre: 'Vaquer{o|a|e}',
    tipo: 'sombra',
    grupo: 'raros',
    descripcion: 'Entra en los sitios a cámara lenta.',
    objeto: 'una espuela',
    caso: 'A las doce en punto',
    castigo: [
      'Duelo al sol',
      'Calle desierta, un matojo rodando. {K} desenfunda primero. Campano trae un cañón de barco.'
    ],
    escena: '{A} ata a {B} a la silla con un solo giro de muñeca. Solo quería enseñarle el nudo.'
  },
  vikingo: {
    nombre: 'Vikin{go|ga|gue}',
    tipo: 'deporte',
    grupo: 'raros',
    descripcion: 'Desayuna hidromiel y grita de alegría.',
    objeto: 'un cuerno para beber',
    caso: 'El último banquete',
    castigo: [
      'Rumbo al salón',
      'Un barco precioso, velas al viento, antorchas en la orilla. {K} canta a pleno pulmón. Es su propio funeral y está quedando de lujo.'
    ],
    escena: '{A} brinda con la sopa y rompe el cuenco contra la frente. {B} brinda con agua, por prudencia.'
  },
  correos: {
    nombre: 'Carter{o|a|e}',
    tipo: 'social',
    grupo: 'raros',
    descripcion: 'Ha leído tus postales. Dice que escribes bien.',
    objeto: 'un sello sin matar',
    caso: 'Devuelto al remitente',
    castigo: [
      'Certificado urgente',
      '{K} reparte una carta en cada puerta de una calle infinita. La última lleva su nombre y dentro hace tic, tac.'
    ],
    escena: '{A} reparte cartas que no ha mandado nadie. La de {B} pone: «ánimo».'
  },
  faro: {
    nombre: 'Farer{o|a|e}',
    tipo: 'cuidado',
    grupo: 'raros',
    descripcion: 'Vive sol{o|a|e} y conversa de maravilla con la niebla.',
    objeto: 'un farol de aceite',
    caso: 'Se apagó el faro',
    castigo: [
      'Tormenta perfecta',
      '{K} mantiene la luz encendida toda la noche. Gracias a eso, el petrolero de Campano la ve clarísima y va directo.'
    ],
    escena: '{A} deja una luz en la ventana tapiada, por si hay alguien en el mar. {B} ayuda a darle cuerda.'
  },
  trenes: {
    nombre: 'Maquinista',
    tipo: 'oficio',
    grupo: 'raros',
    descripcion: 'Llega tarde y te lo anuncia con mucha elegancia.',
    objeto: 'un billete picado',
    caso: 'Próxima parada, ninguna',
    castigo: [
      'Fin de trayecto',
      '{K} lleva los mandos y el freno responde. Lo que no responde es la vía: Campano la estaba dibujando y se le ha acabado la tiza.'
    ],
    escena: '{A} anuncia la cena con tres minutos de retraso y pide disculpas a {B} por megafonía.'
  },
  mineria: {
    nombre: 'Miner{o|a|e}',
    tipo: 'oficio',
    grupo: 'raros',
    descripcion: 'Ve en la oscuridad y come bocatas del tamaño de su brazo.',
    objeto: 'un casco con linterna',
    caso: 'Bajo la montaña',
    castigo: [
      'La veta madre',
      '{K} encuentra la mayor pepita de la historia. Al sacarla se oye un crujido. Sostenía la montaña.'
    ],
    escena: '{A} apoya la oreja en la pared: «detrás hay hueco». {B} golpea. Alguien devuelve el golpe.'
  },
  tejados: {
    nombre: 'Deshollinador{|a|e}',
    tipo: 'oficio',
    grupo: 'raros',
    descripcion: 'Trae suerte si le tocas. Y hollín.',
    objeto: 'un cepillo tiznado',
    caso: 'Humo blanco',
    castigo: [
      'Limpieza de tiro',
      '{K} baja por una chimenea que se estrecha. Arriba, Campano prueba el fuelle nuevo.'
    ],
    escena: '{A} sale de la chimenea hech{A:o|a|e} un carbón. {B} le toca el hombro para tener suerte.'
  },
  vino: {
    nombre: 'Sumiller',
    tipo: 'cuidado',
    grupo: 'raros',
    descripcion: 'Notas de roble, cereza y cuñado.',
    objeto: 'un corcho',
    caso: 'Posos en la copa',
    castigo: [
      'Gran reserva',
      '{K} cae en una barrica y Campano la sella con cera. «Ábrase dentro de cuarenta años», pone la etiqueta. Promete mucho.'
    ],
    escena: '{A} cata el agua del grifo: «notas de óxido, final melancólico». {B} pide una copa.'
  },
  queso: {
    nombre: 'Maestr{o|a|e} Queser{o|a|e}',
    tipo: 'cuidado',
    grupo: 'raros',
    descripcion: 'Su cuarto huele a triunfo.',
    objeto: 'una corteza de manchego',
    caso: 'Curado',
    castigo: [
      'La rueda',
      'Un queso de seis toneladas baja rodando por la colina. {K} corre delante. Reconoce el aroma: es de los suyos. Orgullo y pánico.'
    ],
    escena: '{A} guarda algo en un armario. «Necesita tiempo». {B} nota que el armario necesita ventana.'
  },
  pulpo: {
    nombre: 'Pulper{o|a|e}',
    tipo: 'cuidado',
    grupo: 'raros',
    descripcion: 'Con pimentón y sin discusiones.',
    objeto: 'unas tijeras de pulpo',
    caso: 'Ocho coartadas',
    castigo: [
      'Venganza gallega',
      'Una olla de cobre, agua hirviendo y un pulpo de veinte metros con gorro de chef. «Se le asusta tres veces», lee en la receta.'
    ],
    escena: '{A} sirve el pulpo en plato de madera o no lo sirve. {B} ha serrado una mesa.'
  },
  pesca: {
    nombre: 'Pescador{|a|e}',
    tipo: 'deporte',
    grupo: 'raros',
    descripcion: 'Era así de grande. Bueno, así.',
    objeto: 'un anzuelo oxidado',
    caso: 'El que se escapó',
    castigo: [
      'Pica, pica',
      '{K} tira de la caña. Tira mucho. Al otro lado del sedal, bajo el agua, Campano también está pescando.'
    ],
    escena: '{A} lanza el sedal al desagüe. Pica algo. {A} y {B} deciden de común acuerdo cortar el hilo.'
  },
  lenador: {
    nombre: 'Leñador{|a|e}',
    tipo: 'oficio',
    grupo: 'raros',
    descripcion: 'Abraza árboles. Luego los tala. Es complicado.',
    objeto: 'un puñado de serrín',
    caso: 'Tronco común',
    castigo: [
      '¡Árbol va!',
      '{K} tala el último árbol del bosque con un corte de libro. Cae hacia donde calculó. Los demás árboles, que estaban mirando, también.'
    ],
    escena: '{A} abraza un perchero de roble y le pide perdón. {B} se quita el sombrero.'
  },
  polar: {
    nombre: 'Explorador{|a|e} Polar',
    tipo: 'deporte',
    grupo: 'raros',
    descripcion: 'En manga corta a cuatro grados. «Hace bueno».',
    objeto: 'un guante congelado',
    caso: 'Bajo cero otra vez',
    castigo: [
      'El último iglú',
      '{K} aguanta la ventisca, planta la bandera y saluda. Campano sube la calefacción del iceberg.'
    ],
    escena: '{A} duerme con la ventana del congelador abierta. {B} amanece con escarcha en las cejas.'
  },
  volcanes: {
    nombre: 'Volcanólog{o|a|e}',
    tipo: 'ciencia',
    grupo: 'raros',
    descripcion: 'Se acerca un poquito más. Y otro poquito.',
    objeto: 'una piedra templada',
    caso: 'Magma en las venas',
    castigo: [
      'Muestra de campo',
      '{K} se asoma al cráter para tomar una muestra. El cráter se asoma también, por educación.'
    ],
    escena: '{A} toca el suelo y frunce el ceño. {B} pregunta. «Nada. Duerme vestido, tú».'
  },
  alquimia: {
    nombre: 'Alquimista',
    tipo: 'ciencia',
    grupo: 'raros',
    descripcion: 'Buscaba oro. Encontró una sopa buenísima.',
    objeto: 'un frasco sin etiqueta',
    caso: 'Todo lo que brilla',
    castigo: [
      'Piedra filosofal',
      'Por fin funciona: todo lo que toca {K} se vuelve oro. El suelo, la silla, la llave de la puerta. {K} se rasca la nariz.'
    ],
    escena: '{A} convierte una cuchara en otra cuchara. {B} jura que esta brilla más.'
  },
  fosiles: {
    nombre: 'Cazador{|a|e} de Fósiles',
    tipo: 'mente',
    grupo: 'raros',
    descripcion: 'Sabe de qué murió un dinosaurio, no qué día es.',
    objeto: 'un diente enorme',
    caso: 'Extinguido',
    castigo: [
      'Sesenta y cinco millones',
      '{K} viaja al Cretácico y es el día más feliz de su vida. Mira al cielo: qué estrella tan bonita, y qué deprisa crece.'
    ],
    escena: '{A} encuentra en la sopa un hueso de hace cien millones de años. {B} devuelve la sopa.'
  },
  hipnosis: {
    nombre: 'Hipnotista',
    tipo: 'escena',
    grupo: 'raros',
    descripcion: 'Mira el péndulo. Ahora friega los platos.',
    objeto: 'un reloj de cadena',
    caso: 'Cuando cuente tres',
    castigo: [
      'Tres, dos, uno',
      '{K} hipnotiza a Campano. Lo consigue. Campano cree que es un tren de mercancías y se lo toma muy en serio.'
    ],
    escena: '{A} chasquea los dedos y {B} se despierta. {B} no recuerda haberse dormido, ni de quién es esta gallina.'
  },
  tiempo: {
    nombre: 'Viajer{o|a|e} del Tiempo',
    tipo: 'azar',
    grupo: 'raros',
    descripcion: 'Viene del jueves que viene. No quiere hablar de ello.',
    objeto: 'un periódico de mañana',
    caso: 'Murió ayer, morirá mañana',
    castigo: [
      'Paradoja',
      '{K} vuelve cinco minutos atrás para salvarse. Allí ya hay otra versión de {K} con la misma idea. Y otra. El pasillo no da para tanta gente.'
    ],
    escena: '{A} le da el pésame a {B}. Mira el reloj. «Ah, perdón. Aún no».',
    investiga: ['Ya lo he vivido', '{A} bosteza. «{L}, no. La vez anterior perdimos medio día con eso».']
  },
  alien: {
    nombre: 'Extraterrestre de Incógnito',
    tipo: 'azar',
    grupo: 'raros',
    descripcion: 'Come fresas con piel y con caja. Todo normal.',
    objeto: 'una antena doblada',
    caso: 'No era de aquí',
    castigo: [
      'Teléfono, mi casa',
      'Una luz verde baja a por {K}. Sube despacio, se despide con la mano. A mitad de camino, a la nave le caduca el aparcamiento.'
    ],
    escena: '{A} saluda al microondas en su idioma. {B} se ríe hasta que el microondas contesta.'
  },
  vampiro: {
    nombre: 'Vampir{o|a|e} de Postín',
    tipo: 'sombra',
    grupo: 'raros',
    descripcion: 'Solo sale de noche. Dice que por el cutis.',
    objeto: 'una capa con naftalina',
    caso: 'Sin reflejo',
    castigo: [
      'Amanece, que no es poco',
      'Campano abre la persiana. Dos mil focos solares a la vez. {K} insiste en que lo suyo era solo estética.'
    ],
    escena: '{A} esquiva el espejo del pasillo. {B} mira el espejo y luego cena mucho ajo.'
  },
  escondite: {
    nombre: 'Campe{ón|ona|one} de Escondite',
    tipo: 'sombra',
    grupo: 'raros',
    descripcion: 'Aún hay gente buscándole desde 2009.',
    objeto: 'una lista de escondrijos',
    caso: 'Por mí y por todos',
    castigo: [
      'Cien, voy',
      '{K} encuentra el escondite perfecto. Campano cuenta hasta cien, se aburre y tapia la casa.'
    ],
    escena: '{A} lleva desde el martes escondid{A:o|a|e}. {B} le había dicho «cuenta hasta diez» y se olvidó.'
  },
  excusas: {
    nombre: 'Doctor{|a|e} en Excusas',
    tipo: 'social',
    grupo: 'raros',
    descripcion: 'El perro se comió sus deberes, y luego al perro se lo comió otro perro.',
    objeto: 'un justificante médico',
    caso: 'No fue culpa suya',
    castigo: [
      'Falta justificada',
      '{K} presenta ciento doce excusas por escrito. Campano acepta todas. Se había equivocado de aula y castiga igual.'
    ],
    escena: '{A} llega tarde porque «el pasillo estaba más largo». {B} lo mide. Estaba más largo.'
  },
  sujetavelas: {
    nombre: 'Sujetavelas',
    tipo: 'cuidado',
    grupo: 'raros',
    descripcion: 'Tres son multitud, y el tercero siempre es quien lleva el postre.',
    objeto: 'una vela derretida',
    caso: 'Mesa para tres',
    castigo: [
      'A dos velas',
      'Una cena romántica entre dos grúas. {K} aguanta el candelabro, sonríe y se aparta. Las grúas se dan un abrazo. No se aparta lo bastante.'
    ],
    escena: '{A} cena entre dos que se miran. {B} le hace sitio en otra mesa. Se acaba la vela.'
  },
  imaginario: {
    nombre: 'Amig{o|a|e} Imaginari{o|a|e}',
    tipo: 'azar',
    grupo: 'raros',
    descripcion: '¿Seguro que lo ven los demás?',
    objeto: 'un dibujo a ceras',
    caso: '¿De quién hablamos?',
    castigo: [
      'Hacerse mayor',
      'Un niño cumple diez años y sopla las velas. {K} le aplaude desde el fondo de la sala, cada vez más transparente.'
    ],
    escena: '{B} le habla a {A} y el resto pregunta con quién habla. Solo es un juego. ¿No?'
  },
  npc: {
    nombre: 'Personaje Secundario',
    tipo: 'escena',
    grupo: 'raros',
    descripcion: '«Buen día, viajero». Es lo único que dice los martes.',
    objeto: 'un pergamino con una misión',
    caso: 'Misión secundaria',
    castigo: [
      'Diálogo agotado',
      '{K} repite su frase. Campano pulsa el botón muy rápido para saltársela. Se salta también a {K}.'
    ],
    escena: '{A} repite «bonito día para explorar». {B} se lo pregunta tres veces y a la cuarta recibe una llave.'
  },
  conspiracion: {
    nombre: 'Conspiranoic{o|a|e}',
    tipo: 'mente',
    grupo: 'raros',
    descripcion: 'Nada es casualidad. Ni este texto.',
    objeto: 'un gorro de papel de aluminio',
    caso: 'La verdad está ahí fuera',
    castigo: [
      'Hilo rojo',
      '{K} une todas las fotos de la pared con hilo rojo y ¡tenía razón en todo! Justo entonces tiran del hilo.'
    ],
    escena: '{A} une fotos con hilo rojo. En el centro está el yogur. {B} deja de comer yogur.'
  },
  setas: {
    nombre: 'Cazador{|a|e} de Setas',
    tipo: 'ciencia',
    grupo: 'raros',
    descripcion: 'Tiene un sitio secreto. Se lo llevará a la tumba.',
    objeto: 'una cesta de mimbre',
    caso: 'El sitio secreto',
    castigo: [
      'Comestible con reservas',
      'Un bosque de setas gigantes. {K} las reconoce todas: buena, buena, venenosa, buena. La que pisa es de las que explotan.'
    ],
    escena: '{A} huele una seta y la tira muy lejos. {B} ya se había comido dos. «¿De qué color ves la pared?».'
  },
  gaita: {
    nombre: 'Gaiter{o|a|e}',
    tipo: 'arte',
    grupo: 'raros',
    descripcion: 'Practica a las siete. De la mañana.',
    objeto: 'una boquilla de gaita',
    caso: 'Se quedó sin aire',
    castigo: [
      'Muñeira final',
      '{K} sopla y la gaita se hincha. Y se hincha. Y se eleva. Campano, abajo, busca un alfiler.'
    ],
    escena: '{A} saca la gaita. {B} también la saca: por la ventana, si la hubiera.'
  },
  rebano: {
    nombre: 'Pastor{|a|e}',
    tipo: 'cuidado',
    grupo: 'raros',
    descripcion: 'Silba y vienen. Las ovejas y la mitad de la clase.',
    objeto: 'una flauta de caña',
    caso: 'Descarriad{o|a|e}',
    castigo: [
      'El lobo',
      'Tanto gritar «que viene el lobo». Hoy {K} no ha dicho nada y ha venido con toda la familia.'
    ],
    escena: '{A} silba en el pasillo y media clase vuelve a su cuarto sin saber por qué. {B} bala.'
  },
  flamenco: {
    nombre: 'Bailaor{|a|e}',
    tipo: 'arte',
    grupo: 'raros',
    descripcion: 'Zapatea en el piso de arriba. Con mucho sentimiento.',
    objeto: 'un volante de lunares',
    caso: 'Quejío',
    castigo: [
      'Por soleá',
      '{K} taconea sobre un tablao que cruje a compás. Un remate, otro, y el último atraviesa las tres plantas. Olé.'
    ],
    escena: '{A} taconea una pena de hace años. {B} no entiende la letra y se le ponen los pelos de punta.'
  },
  tomates: {
    nombre: 'Tirador{|a|e} de Tomates',
    tipo: 'deporte',
    grupo: 'raros',
    descripcion: 'Entrena todo el año para un miércoles de agosto.',
    objeto: 'una camiseta rosa que era blanca',
    caso: 'Salsa sospechosa',
    castigo: [
      'La gran tomatina',
      'Ciento veinte camiones de tomate y {K} en medio de la calle. Los primeros noventa los disfruta.'
    ],
    escena: '{A} lanza un tomate y acierta al retrato del director. {B} pide que le enseñe a fallar así.'
  },
  globos: {
    nombre: 'Globofléxic{o|a|e}',
    tipo: 'arte',
    grupo: 'raros',
    descripcion: 'Te hace un perro. Te hace una espada. Te hace un perro con espada.',
    objeto: 'un globo pinchado',
    caso: 'Se desinfló',
    castigo: [
      'Más aire',
      '{K} hace un globo de su tamaño, y luego uno de verdad grande. Se agarra a él. Campano hace un pájaro con el pico muy fino.'
    ],
    escena: '{A} le hace a {B} un perro con un globo. Por la noche el perro cambia de sitio.'
  },
  piruletas: {
    nombre: 'Catador{|a|e} de Chuches',
    tipo: 'cuidado',
    grupo: 'raros',
    descripcion: 'Doce caries y ningún arrepentimiento.',
    objeto: 'un palo de piruleta',
    caso: 'Dulce despedida',
    castigo: [
      'Río de caramelo',
      '{K} navega por un río de caramelo líquido en una barca de regaliz. Hace un sol espléndido. La barca empieza a ablandarse.'
    ],
    escena: '{A} muerde un caramelo: «fresa, lote del 98, tristeza». {B} escupe el suyo.'
  },
  cometas: {
    nombre: 'Volador{|a|e} de Cometas',
    tipo: 'azar',
    grupo: 'raros',
    descripcion: 'Siempre mira hacia arriba. Así va.',
    objeto: 'un carrete de hilo',
    caso: 'Hilo cortado',
    castigo: [
      'Viento a favor',
      'Una racha tremenda y {K} no suelta la cuerda. Nadie había volado tan alto. Campano enrolla el carrete y cierra el parque.'
    ],
    escena: '{A} vuela una cometa en un pasillo sin aire. {B} moja el dedo y nota la corriente. Viene de la pared.'
  },
  peonza: {
    nombre: 'Leyenda del Patio',
    tipo: 'deporte',
    grupo: 'raros',
    descripcion: 'Nadie le ha ganado a la peonza, a las chapas ni a la goma.',
    objeto: 'una canica de la suerte',
    caso: 'Fin del recreo',
    castigo: [
      'Partida a muerte',
      'Una peonza de cuarenta metros gira en el patio. {K} la salta, la esquiva y la dirige. El problema es cuando empieza a cabecear.'
    ],
    escena: '{A} hace girar una peonza que no se para. {B} se va a dormir. Por la mañana sigue girando.'
  },
  canicas: {
    nombre: '{Rey|Reina|Realeza} de las Chapas',
    tipo: 'azar',
    grupo: 'raros',
    descripcion: 'Te cambió una chapa por tu merienda. Saliste perdiendo.',
    objeto: 'una chapa abollada',
    caso: 'Todo o nada',
    castigo: [
      'Gua',
      'Canicas del tamaño de autobuses ruedan cuesta abajo hacia un agujero. En el agujero está {K} y lleva puesta la número uno.'
    ],
    escena: '{A} le gana a {B} las chapas, los cromos y un riñón simbólico.'
  },
  ranas: {
    nombre: 'Criador{|a|e} de Ranas',
    tipo: 'ciencia',
    grupo: 'raros',
    descripcion: 'Ha besado a unas cuantas. Ninguna era príncipe.',
    objeto: 'un tarro con agujeros',
    caso: 'Charco revuelto',
    castigo: [
      'El beso',
      'Una rana gigante con corona espera su beso. {K} cierra los ojos y pone morritos. La rana abre la boca. Mucho.'
    ],
    escena: '{A} ha puesto una rana en la bañera de {B} «para que no esté sola». Se refería a la bañera.'
  },
  aranas: {
    nombre: 'Tejedor{|a|e}',
    tipo: 'oficio',
    grupo: 'raros',
    descripcion: 'Te hace un jersey con lo que pille. Mejor no saber con qué.',
    objeto: 'una madeja negra',
    caso: 'Tela de araña',
    castigo: [
      'El último punto',
      '{K} teje su propia salida, una escala larguísima. Campano encuentra un cabo suelto y no puede resistirse a tirar.'
    ],
    escena: '{A} teje un jersey finísimo. {B} pregunta de dónde sale el hilo. {A} mira al rincón del techo.'
  },
  lobos: {
    nombre: 'Licántrop{o|a|e} en Prácticas',
    tipo: 'sombra',
    grupo: 'raros',
    descripcion: 'Luna llena, mal pelo y peor humor.',
    objeto: 'un mechón gris',
    caso: 'Noche de luna llena',
    castigo: [
      'Bola de plata',
      '{K} aúlla a la luna. La luna es una bola de demolición de plata que Campano llevaba meses puliendo.'
    ],
    escena: '{A} pregunta a {B} en qué fase está la luna. Se ata el pie a la cama, silbando.'
  },
  osos: {
    nombre: 'Domador{|a|e} de Osos',
    tipo: 'deporte',
    grupo: 'raros',
    descripcion: 'El oso opina que es al revés.',
    objeto: 'un tarro de miel vacío',
    caso: 'Abrazo de oso',
    castigo: [
      'Número principal',
      'El oso monta en bici, salta el aro y saluda. Ahora le toca a {K}. El oso saca el látigo y una silla.'
    ],
    escena: '{A} le habla al peluche de {B} con mucho respeto. El peluche parece más sentado que antes.'
  },
  momias: {
    nombre: 'Restaurador{|a|e} de Momias',
    tipo: 'arte',
    grupo: 'raros',
    descripcion: 'Buenas manos, conversación escasa.',
    objeto: 'un trozo de lino',
    caso: 'Vendaje completo',
    castigo: ['La maldición', '{K} lee en voz alta la inscripción para ver qué pone. Pone: «no leer en voz alta».'],
    escena: '{A} repara con rollo de papel el esqueleto de la enfermería. {B} le debe ahora un saludo cada mañana.'
  },
  calabazas: {
    nombre: 'Prodigio de Halloween',
    tipo: 'escena',
    grupo: 'raros',
    descripcion: 'Vive en octubre. El resto del año, espera.',
    objeto: 'una vela naranja',
    caso: 'Truco',
    castigo: [
      'Trato',
      'Mil niños disfrazados llaman a la puerta y {K} se ha quedado sin caramelos. Se hace el silencio más largo de la noche.'
    ],
    escena: '{A} talla la cara de {B} en una calabaza. Sale más favorecid{B:o|a|e} que en las fotos.'
  },
  bufon: {
    nombre: 'Buf{ón|ona|one}',
    tipo: 'escena',
    grupo: 'raros',
    descripcion: 'Es quien dice la verdad. Con cascabeles.',
    objeto: 'un cascabel',
    caso: 'Nadie se rio',
    castigo: [
      'Hacer gracia al rey',
      '{K} cuenta el mejor chiste de su vida. Campano se ríe tanto que se apoya en la palanca.'
    ],
    escena: '{A} se ríe del director a la cara y vive para contarlo. {B} le pide el truco. «Que se crea que es broma».'
  },
  ajedrezvivo: {
    nombre: 'Reina del Drama',
    tipo: 'escena',
    grupo: 'raros',
    descripcion: 'Se ofende en tres actos.',
    objeto: 'un pañuelo empapado',
    caso: 'Muerte en tres actos',
    castigo: [
      'Aplauso final',
      '{K} se desmaya sobre un sofá. Precioso. Repite para la cámara dos. El sofá era del atrezo, y el suelo de detrás también.'
    ],
    escena: '{A} se desmaya sobre el diván. {B} trae el diván. Llevaba toda la semana cargando con él.'
  },
  pedida: {
    nombre: 'Organizador{|a|e} de Bodas',
    tipo: 'social',
    grupo: 'raros',
    descripcion: 'Ha hecho llorar a novias, novios y floristas.',
    objeto: 'un anillo sin dueño',
    caso: 'Hasta que la muerte nos separe',
    castigo: [
      'Tirar el ramo',
      'Dos mil invitados quieren coger el ramo. {K} lo lleva en la mano. Suena el pistoletazo de salida.'
    ],
    escena: '{A} ya tiene fecha, menú y mantelería. Solo falta que {B} conozca a alguien.'
  },
  tesoros: {
    nombre: 'Buscador{|a|e} de Gangas',
    tipo: 'social',
    grupo: 'raros',
    descripcion: 'Entró a por leche y salió con un piano.',
    objeto: 'un vale caducado',
    caso: 'Precio de saldo',
    castigo: [
      'Segundas rebajas',
      'Las puertas se abren a las nueve. {K} está en primera fila. Detrás, ocho mil personas y un único jersey a mitad de precio.'
    ],
    escena: '{A} encuentra en la basura justo lo que {B} había perdido. Le pide un 30 %.'
  },
  camas: {
    nombre: 'Probador{|a|e} de Colchones',
    tipo: 'azar',
    grupo: 'raros',
    descripcion: 'Lleva once horas trabajando y aún no ha abierto los ojos.',
    objeto: 'una pluma de almohada',
    caso: 'Sueño profundo',
    castigo: [
      'Muelles',
      '{K} salta en el colchón más caro del mundo. Muy buen rebote. El techo también es de primera calidad.'
    ],
    escena: '{A} prueba las camas de toda la planta. La de {B} tiene algo duro debajo. {A} no dice qué.'
  },
  karaoke: {
    nombre: '{Rey|Reina|Realeza} del Karaoke',
    tipo: 'escena',
    grupo: 'raros',
    descripcion: 'Solo se sabe el estribillo. Lo borda.',
    objeto: 'un mando pegajoso',
    caso: 'La canción que no acabó',
    castigo: [
      'Puntuación perfecta',
      '{K} necesita un cien para salvarse. Saca un cien. La máquina, emocionada, sube el volumen hasta romper el edificio.'
    ],
    escena: '{A} canta la misma balada cada noche. {B} ya llora en el segundo verso. De cansancio, dice.'
  },
  lluvia: {
    nombre: 'Persona del Tiempo',
    tipo: 'ciencia',
    grupo: 'raros',
    descripcion: 'Se equivoca siempre, pero con mapas.',
    objeto: 'un puntero láser',
    caso: 'Cielos despejados',
    castigo: [
      'Alerta roja',
      '{K} anuncia sol en toda la península. A su espalda, en el mapa, un tornado de cartón empieza a soplar de verdad.'
    ],
    escena: '{A} anuncia «nubes y un disgusto por la tarde». {B} se guarda el paraguas. Falta el disgusto.'
  },
  castillos: {
    nombre: 'Arquitect{o|a|e} de Arena',
    tipo: 'arte',
    grupo: 'raros',
    descripcion: 'Obras maestras con fecha de caducidad: la marea.',
    objeto: 'una pala de plástico',
    caso: 'Marea alta',
    castigo: [
      'Pleamar',
      '{K} vive en su castillo de arena, con torres, foso y lámparas. A las seis y doce, según la tabla de Campano, sube el mar.'
    ],
    escena: '{A} levanta un castillo con el arenero. {B} encuentra en el foso una reproducción exacta de la clase.'
  },
  espejos: {
    nombre: 'Doble de Alguien',
    tipo: 'escena',
    grupo: 'raros',
    descripcion: 'Se parece muchísimo a alguien. No recuerdas a quién.',
    objeto: 'un espejo de mano',
    caso: 'Cara conocida',
    castigo: [
      'Al otro lado',
      '{K} saluda a su reflejo. El reflejo no saluda. Luego sale del espejo, ficha y se queda con el puesto.'
    ],
    escena: '{A} imita a {B} gesto a gesto. Al rato, es {B} quien va medio segundo por detrás.'
  },
  loros: {
    nombre: 'Profesor{|a|e} de Loros',
    tipo: 'social',
    grupo: 'unicos',
    descripcion: 'Ha enseñado a hablar a treinta loros. Los treinta le critican.',
    objeto: 'una pluma verde',
    caso: 'Lo último que repitió',
    castigo: [
      'Repite conmigo',
      'Cien loros repiten la última frase de {K}, cada vez más alto. {K} intenta corregirles la gramática. La onda sonora no atiende a razones.'
    ],
    escena: '{A} enseña a un loro a decir el nombre de {B}. El loro lo dice a las tres de la mañana. Solo a esa hora.',
    investiga: [
      'El loro repite',
      'El loro de {A} repite lo que oyó anoche. Son las oraciones de {L} antes de dormir, enteras.'
    ]
  },
  caracoles: {
    nombre: 'Jinete de Caracoles',
    tipo: 'azar',
    grupo: 'unicos',
    descripcion: 'Nunca ha ganado una carrera. Tampoco ha terminado ninguna.',
    objeto: 'un dorsal con baba',
    caso: 'Llegó tarde a su muerte',
    castigo: [
      'La recta final',
      '{K} compite contra una apisonadora. La apisonadora va lentísima. El caracol, también. Es el castigo más largo del curso.'
    ],
    escena: '{A} reta a {B} a una carrera. Salieron el lunes. Va ganando {B}, pero por poco.'
  },
  erizos: {
    nombre: 'Abrazador{|a|e} de Erizos',
    tipo: 'cuidado',
    grupo: 'unicos',
    descripcion: 'Quiere a quien nadie se atreve a tocar.',
    objeto: 'unos guantes agujereados',
    caso: 'El último abrazo',
    castigo: [
      'Abrazo de grupo',
      'Trescientos erizos del tamaño de un sofá quieren dar las gracias. {K} abre los brazos. Llora de emoción, al principio.'
    ],
    escena: '{A} abraza a {B} con cuidado, como quien sabe dónde están las púas.'
  },
  flamencos: {
    nombre: 'Doble de Flamencos',
    tipo: 'deporte',
    grupo: 'unicos',
    descripcion: 'Aguanta nueve horas a la pata coja. No le preguntes para qué.',
    objeto: 'una media rosa',
    caso: 'Perdió el equilibrio',
    castigo: [
      'A la pata coja',
      '{K} en un poste sobre el vacío. Un pie, dos horas, tres días. Cuando por fin va a batir el récord, Campano le saca a bailar.'
    ],
    escena: '{A} come, lee y discute a la pata coja. {B} ha empezado a hacerlo sin darse cuenta.'
  },
  pinguinos: {
    nombre: 'Etiqueta de Pingüinos',
    tipo: 'cuidado',
    grupo: 'unicos',
    descripcion: 'Enseña protocolo a aves. Se lo toman más en serio que la gente.',
    objeto: 'una pajarita mojada',
    caso: 'Traje de etiqueta',
    castigo: [
      'Cena en el iceberg',
      '{K} sirve una cena de gala para doscientos pingüinos sobre un iceberg. Todo perfecto hasta el flambeado.'
    ],
    escena: '{A} corrige a {B} la pajarita. {B} no lleva pajarita. Ahora sí.'
  },
  kraken: {
    nombre: 'Buscador{|a|e} del Kraken',
    tipo: 'mente',
    grupo: 'unicos',
    descripcion: 'Lleva quince años navegando. Cree que le está evitando.',
    objeto: 'un mapa con una mancha',
    caso: 'Se lo tragó el mar',
    castigo: [
      'Encantado de conocerle',
      'Después de quince años, el kraken sale a la superficie, se coloca las gafas y saca una carpeta: él también llevaba quince años buscando a {K}.'
    ],
    escena: '{A} enseña a {B} una mancha de tinta. «Es su firma». {B} juraría que ayer era más pequeña.'
  },
  unicornio: {
    nombre: 'Testigo de Unicornio',
    tipo: 'azar',
    grupo: 'unicos',
    descripcion: 'Lo vio. Con purpurina y todo. Nadie le cree.',
    objeto: 'un pelo de colores',
    caso: 'Nadie le creyó',
    castigo: [
      'Era verdad',
      'Aparece el unicornio, galopando bajo un arcoíris. {K} grita «¡os lo dije!». El unicornio baja la cabeza y apunta.'
    ],
    escena: '{A} se lo cuenta a {B} por décima vez. Hoy {B} no se ríe. Hoy {B} pregunta de qué color era la crin.'
  },
  gong: {
    nombre: 'Golpeador{|a|e} de Gong',
    tipo: 'arte',
    grupo: 'unicos',
    descripcion: 'Un solo golpe por concierto. Ensaya once meses.',
    objeto: 'una maza forrada',
    caso: 'Un solo golpe',
    castigo: [
      'El solo',
      '{K} espera su nota durante una sinfonía de nueve horas. Llega el momento, levanta la maza y el gong, que gira, golpea primero.'
    ],
    escena: '{A} levanta la maza, respira y la baja. «Hoy no». {B} llevaba tres horas con los oídos tapados.'
  },
  barba: {
    nombre: 'Custodi{o|a|e} de la Barba',
    tipo: 'escena',
    grupo: 'unicos',
    descripcion: 'Es postiza. Tiene su propio seguro y su propio asiento.',
    objeto: 'un peine minúsculo',
    caso: 'Por los pelos',
    castigo: [
      'Crecimiento acelerado',
      'La barba crece un metro por segundo. {K} la peina con dignidad mientras llena la sala, el pasillo y el ascensor.'
    ],
    escena: '{A} le presta la barba a {B} para una reunión importante. Vuelven los dos muy serios.'
  },
  puzles: {
    nombre: 'Puzler{o|a|e} sin la Última Pieza',
    tipo: 'mente',
    grupo: 'unicos',
    descripcion: 'Cinco mil piezas. Falta una. Siempre una.',
    objeto: 'una pieza de cielo',
    caso: 'La pieza que faltaba',
    castigo: [
      'Encajar',
      '{K} completa el puzle más grande del mundo. Falta una pieza con forma humana, con los brazos así. Campano ya trae el pegamento.'
    ],
    escena: '{A} termina el puzle y falta una pieza. {B} la lleva en la suela. Lo confiesa a los tres días.',
    investiga: [
      'La pieza que no encaja',
      '{A} une los trozos de lo que se rompió. La mano que lo sujetaba era más grande que la de {L}.'
    ]
  },
  laberintos: {
    nombre: 'Arquitect{o|a|e} de Laberintos',
    tipo: 'mente',
    grupo: 'unicos',
    descripcion: 'No sabe salir de un centro comercial.',
    objeto: 'un ovillo de lana',
    caso: 'Callejón sin salida',
    castigo: [
      'Obra propia',
      '{K} despierta en su mejor laberinto. Reconoce cada esquina. Recuerda también por qué dibujó un minotauro en el centro.'
    ],
    escena: '{A} dibuja a {B} cómo ir al baño. {B} aparece en el sótano. «Ah, entonces está bien hecho».'
  },
  bumeran: {
    nombre: 'Lanzador{|a|e} de Búmeran',
    tipo: 'deporte',
    grupo: 'unicos',
    descripcion: 'Lo lanzó en 2019. Sigue mirando al cielo.',
    objeto: 'una venda en la frente',
    caso: 'Todo vuelve',
    castigo: [
      'Todo vuelve',
      'Aquel búmeran de 2019 regresa por fin. Ha dado la vuelta al mundo ochenta y una veces y ha ido cogiendo cosas por el camino.'
    ],
    escena: '{A} mira el cielo pintado y le dice a {B}: «agáchate, por si es hoy».'
  },
  avioncitos: {
    nombre: 'Ingenier{o|a|e} de Aviones de Papel',
    tipo: 'ciencia',
    grupo: 'unicos',
    descripcion: 'Trescientos diseños. Uno de ellos cruzó una frontera.',
    objeto: 'un folio con pliegues',
    caso: 'Vuelo cancelado',
    castigo: [
      'Clase turista',
      '{K} pilota un avión de papel de tamaño real. Despega de maravilla. Campano avisa por megafonía: «se esperan chubascos».'
    ],
    escena: '{A} lanza un avión con una nota de {B} por una rendija. Cae al otro lado. Se oye a alguien leerla.'
  },
  anonimos: {
    nombre: 'Autor{|a|e} de Anónimos',
    tipo: 'sombra',
    grupo: 'unicos',
    descripcion: 'Recorta letras de revistas con un gusto exquisito.',
    objeto: 'unas tijeritas y pegamento',
    caso: 'Sin firma',
    castigo: [
      'Acuse de recibo',
      'Todas las cartas anónimas que ha escrito {K} vuelven a la vez, con respuesta. Son muchas. Y algunas vienen con sello de plomo.'
    ],
    escena: '{B} recibe un anónimo precioso, con letras de revista: «come más fruta». Mira a {A}. {A} silba.'
  },
  rencores: {
    nombre: 'Archiver{o|a|e} de Rencores',
    tipo: 'mente',
    grupo: 'unicos',
    descripcion: '«El 4 de marzo no me saludaste». Tiene índice.',
    objeto: 'una ficha con fecha',
    caso: 'No lo olvidó',
    castigo: [
      'Prescripción',
      '{K} recorre un archivo con todo lo que no ha perdonado. Los cajones se van abriendo. Nunca había notado que pesaran tanto.'
    ],
    escena: '{A} saca la ficha de {B}: tres faltas leves y una que prescribe el martes. {B} se porta bien hasta el martes.',
    investiga: [
      'Consultar el archivo',
      '{A} busca a {L} en sus fichas. «Me debe una disculpa y dos euros. Pero esto no».'
    ]
  },
  muebles: {
    nombre: 'Montador{|a|e} de Muebles Suecos',
    tipo: 'oficio',
    grupo: 'unicos',
    descripcion: 'Siempre le sobran tres tornillos. Siempre.',
    objeto: 'una llave allen',
    caso: 'Sobraba un tornillo',
    castigo: [
      'Paso 47',
      '{K} monta su propia salida siguiendo las instrucciones. Queda preciosa y firme. Sobra un tornillo. Campano lo encuentra y pregunta: «¿y este?».'
    ],
    escena: '{A} monta una silla para {B}. Aguanta. Sobra un tornillo. {B} no vuelve a sentarse tranquil{B:o|a|e}.'
  },
  miedo: {
    nombre: 'Cuentacuentos de Terror',
    tipo: 'escena',
    grupo: 'unicos',
    descripcion: 'Cada historia acaba con «y estaba detrás de ti».',
    objeto: 'una linterna sin pilas',
    caso: 'Y estaba detrás',
    castigo: [
      'La de la curva',
      '{K} cuenta la mejor historia de su vida, linterna bajo la barbilla. Llega al final. Por primera vez, se gira.'
    ],
    escena: '{A} cuenta un cuento a oscuras. Al encender la luz, {B} está en el regazo de la persona equivocada.'
  },
  aspiradoras: {
    nombre: 'Domador{|a|e} de Aspiradoras',
    tipo: 'oficio',
    grupo: 'unicos',
    descripcion: 'Su robot aspirador tiene nombre, cama y opiniones.',
    objeto: 'un filtro de repuesto',
    caso: 'Ni una mota',
    castigo: [
      'Modo turbo',
      'Una aspiradora del tamaño de una catedral se pone en marcha. {K} le habla con cariño. Se acuerda de él. Por eso le deja para el final.'
    ],
    escena: '{A} presenta a {B} a su aspiradora. «Le caes bien». La aspiradora se come el calcetín de {B}.'
  },
  sabanas: {
    nombre: 'Doblador{|a|e} de Sábanas Bajeras',
    tipo: 'oficio',
    grupo: 'unicos',
    descripcion: 'La única persona viva que sabe hacerlo.',
    objeto: 'una esquina de goma',
    caso: 'Entre sábanas',
    castigo: [
      'Esquina con esquina',
      '{K} dobla una sábana bajera del tamaño de un campo de fútbol. Encaja la última esquina. Estaba dentro.'
    ],
    escena: '{A} dobla la bajera de {B} en un rectángulo perfecto. {B} llama a la gente para que lo vea.'
  },
  segundon: {
    nombre: 'Eterno Segundo Puesto',
    tipo: 'deporte',
    grupo: 'unicos',
    descripcion: 'Plata en todo. En esto también, seguramente.',
    objeto: 'una medalla de plata',
    caso: 'Por fin primer{o|a|e}',
    castigo: [
      'El más difícil todavía',
      'Hoy {K} va en cabeza. ¡Va a ganar! Cruza la meta con los brazos en alto. Era una carrera de eliminación.'
    ],
    escena: '{A} queda segund{A:o|a|e} en la cola del desayuno. Solo estaban {A} y {B}.'
  },
  colarse: {
    nombre: 'Maestr{o|a|e} en Colarse',
    tipo: 'sombra',
    grupo: 'unicos',
    descripcion: 'Ha estado en dos bodas reales y un lanzamiento espacial.',
    objeto: 'una acreditación falsa',
    caso: 'No estaba en la lista',
    castigo: [
      'Aforo completo',
      '{K} se cuela en la sala de castigos sin que nadie se lo pida, por costumbre. El castigo de hoy era para un maniquí.'
    ],
    escena: '{A} sale del despacho del director con un canapé. {B} pregunta cómo ha entrado. «Saludando».'
  },
  comodin: {
    nombre: 'Comodín',
    tipo: 'azar',
    grupo: 'unicos',
    descripcion: 'Vale para todo. No destaca en nada.',
    objeto: 'un naipe doblado',
    caso: 'La carta que sobraba',
    castigo: [
      'Barajar y dar',
      '{K} cae en una baraja gigante. Campano mezcla, corta, mezcla otra vez. Es malísimo barajando y se le caen todas.'
    ],
    escena: 'Falta gente para todo y {A} vale para todo. {B} le pregunta qué le gusta. Es la primera vez que se lo preguntan.'
  },
  paredes: {
    nombre: 'Confidente de Paredes',
    tipo: 'cuidado',
    grupo: 'unicos',
    descripcion: 'Las paredes oyen. Cuando les pregunta, también hablan.',
    objeto: 'un trozo de yeso',
    caso: 'Las paredes lo vieron',
    castigo: [
      'Entre cuatro',
      'Las cuatro paredes se acercan despacio. {K} les pregunta qué les pasa. Solo querían un abrazo.'
    ],
    escena: '{A} apoya la frente en el tabique y asiente. «Dice que {B} lloró anoche». {B} cambia de habitación.',
    investiga: ['Lo dicen las paredes', '{A} acerca la oreja al tabique de {L}. «Dice que no se ha movido de aquí».']
  },
  vampiros: {
    nombre: 'Cazavampiros sin Trabajo',
    tipo: 'sombra',
    grupo: 'unicos',
    descripcion: 'Aún no ha visto ninguno. Señal de que lo hace bien.',
    objeto: 'un diente de ajo',
    caso: 'Estaca de repuesto',
    castigo: [
      'Invitación a cenar',
      '{K} cruza el castillo con ajo, estaca y espejo. Dentro no hay vampiros. Hay un cocinero italiano encantado con el ajo.'
    ],
    escena: '{A} cuelga ajos en la puerta de {B}. Gratis. {B} no ha visto vampiros, así que funciona.'
  },
  espectador: {
    nombre: 'Espectador{|a|e} Profesional',
    tipo: 'azar',
    grupo: 'unicos',
    descripcion: 'Ve venir el drama y busca asiento.',
    objeto: 'un cartón de palomitas',
    caso: 'En primera fila',
    castigo: [
      'Cine en cuatro dimensiones',
      'Butaca perfecta y palomitas grandes. La película va de un tren que se sale de la vía. «Qué realismo», dice {K}.'
    ],
    escena: '{A} se sienta con un cuenco de palomitas delante de {B}. «Tú haz como si nada». Algo va a pasar.'
  },
  helados: {
    nombre: 'Helader{o|a|e} de Invierno',
    tipo: 'cuidado',
    grupo: 'unicos',
    descripcion: 'Vende cucuruchos en diciembre. Y se los compran.',
    objeto: 'una tarrina vacía',
    caso: 'Se derritió',
    castigo: [
      'Doble de todo',
      'Un cucurucho de veinte plantas empieza a inclinarse. {K} calcula el sabor por la sombra: pistacho. Al menos es pistacho.'
    ],
    escena: '{A} vende a {B} un helado de caldo. {B} repite. Ninguno está orgulloso.'
  },
  rapido: {
    nombre: 'Comedor{|a|e} a Contrarreloj',
    tipo: 'deporte',
    grupo: 'unicos',
    descripcion: 'Cuarenta y dos gambas por minuto. Le han vetado en tres bufés.',
    objeto: 'un babero firmado',
    caso: 'Última cena',
    castigo: [
      'Bufé libre',
      'Una cinta de sushi que acelera. {K} se pone el babero. Plato doscientos, trescientos... En el mil, la cinta trae una cinta.'
    ],
    escena: '{A} se come el menú de la semana el lunes. {B} le pasa un folleto sobre el martes.'
  },
  posos: {
    nombre: 'Lector{|a|e} de Posos',
    tipo: 'azar',
    grupo: 'unicos',
    descripcion: 'En tu taza sale un viaje. O una mancha.',
    objeto: 'una taza desconchada',
    caso: 'Estaba en el fondo',
    castigo: [
      'Hora del té',
      '{K} lee su futuro en una taza del tamaño de una piscina. «Veo agua caliente», anuncia. Acierta.'
    ],
    escena: '{A} lee la taza de {B}: «un viaje». {B} sonríe. «Corto», añade {A}.',
    investiga: [
      'En el fondo de la taza',
      '{A} lee la taza de la víctima. «Aquí sale quién se sentó enfrente. Y no es {L}».'
    ]
  },
  supersticion: {
    nombre: 'Supersticios{o|a|e} de Guardia',
    tipo: 'azar',
    grupo: 'unicos',
    descripcion: 'Martes, gato, escalera. Hoy no sale.',
    objeto: 'un salero',
    caso: 'Martes y trece',
    castigo: [
      'Mal fario',
      'Trece gatos negros, trece espejos, trece escaleras. {K} los sortea todos sin un fallo. Al final, con alivio, abre el paraguas bajo techo.'
    ],
    escena: '{A} tira sal por encima del hombro. Le da en el ojo a {B}. «¿Ves? Mala suerte».'
  },
  problemas: {
    nombre: 'Imán de Problemas',
    tipo: 'azar',
    grupo: 'unicos',
    descripcion: 'Entró a por pan y salió como testigo protegido.',
    objeto: 'una multa arrugada',
    caso: 'No fue a buscarlo',
    castigo: [
      'Campo magnético',
      'Campano enciende un imán gigante y se aparta. De toda la academia salen volando cucharas, somieres y una caja fuerte. {K} saluda con la mano.'
    ],
    escena: '{A} entra a por agua y sale con un ojo morado, una deuda y una paloma. {B} se queda la paloma.'
  },
  enchufes: {
    nombre: 'Apagador{|a|e} de Luces',
    tipo: 'cuidado',
    grupo: 'unicos',
    descripcion: '«¿Esto es un árbol de Navidad o qué?».',
    objeto: 'un enchufe múltiple',
    caso: 'Se fundió',
    castigo: [
      'La última bombilla',
      'Un pasillo con un millón de luces encendidas. {K} no lo soporta y las apaga una a una. Con la última, desaparece también el pasillo.'
    ],
    escena: '{A} apaga la luz con {B} dentro. «¿Esto qué es, un casino?». {B} se ducha a oscuras.',
    investiga: [
      'Consumo eléctrico',
      '{A} sabe qué luz estaba encendida y cuánto. En el cuarto de {L}, lámpara y libro. Toda la noche.'
    ]
  },
  clon: {
    nombre: 'Copia de Seguridad',
    tipo: 'ciencia',
    grupo: 'unicos',
    descripcion: 'Hay otro igual en algún sitio. Espera que esté bien.',
    objeto: 'una etiqueta que pone «B»',
    caso: 'Había dos',
    castigo: [
      'Vaciar la papelera',
      '«¿Seguro que quiere eliminar este archivo?», pregunta una voz. {K} grita que no. Campano lleva cascos.'
    ],
    escena: '{A} saluda a {B} por el pasillo dos veces seguidas. En direcciones opuestas.'
  },
  dientes: {
    nombre: 'Ratoncit{o|a|e} Pérez en Funciones',
    tipo: 'sombra',
    grupo: 'unicos',
    descripcion: 'Entra de noche en tu cuarto. Deja un euro.',
    objeto: 'una bolsita de terciopelo',
    caso: 'Debajo de la almohada',
    castigo: [
      'Pieza suelta',
      'Una boca gigante bosteza. {K} entra a por la muela del juicio. Nunca mejor dicho. La boca se duerme.'
    ],
    escena: '{B} pierde una muela y amanece con un euro bajo la almohada. {A} tiene ojeras y purpurina.',
    investiga: [
      'Molde dental',
      'Hay un mordisco en la manzana de la escena. {A} lo mira y descarta a {L}: «esas muelas las conozco».'
    ]
  },
  acampada: {
    nombre: 'Campista de Salón',
    tipo: 'azar',
    grupo: 'unicos',
    descripcion: 'Monta la tienda en cualquier moqueta.',
    objeto: 'una piqueta torcida',
    caso: 'Cerró la cremallera',
    castigo: [
      'Noche al raso',
      '{K} monta la tienda en la cima de una montaña preciosa. La montaña respira. Luego ronca. Luego se da la vuelta.'
    ],
    escena: '{A} monta la tienda en el salón. {B} lleva una linterna. A las once ya cantan todos.'
  },
  submarino: {
    nombre: 'Capit{án|ana|ane} de Submarino de Bolsillo',
    tipo: 'oficio',
    grupo: 'unicos',
    descripcion: 'Lo construyó en una bañera. Pasó tres días en la bañera.',
    objeto: 'un periscopio de cartón',
    caso: 'Por debajo de la superficie',
    castigo: [
      'Inmersión',
      'El submarino funciona a la perfección y baja y baja. {K} busca la palanca de subir. Estaba en la lista de pendientes.'
    ],
    escena: '{A} invita a {B} a su submarino. Es la bañera con una sábana. Ven dos ballenas.'
  },
  cosquillas: {
    nombre: 'Expert{o|a|e} en Cosquillas',
    tipo: 'escena',
    grupo: 'unicos',
    descripcion: 'Arma no letal. En teoría.',
    objeto: 'una pluma larga',
    caso: 'Murió de risa',
    castigo: [
      'La última carcajada',
      'Mil plumas mecánicas bajan del techo. {K} aguanta la risa cuarenta minutos, récord absoluto. Y entonces le tocan el pie.'
    ],
    escena: '{A} levanta una pluma. {B} confiesa lo de la mermelada, lo del jarrón y lo de 2014.'
  },
  guardaespaldas: {
    nombre: 'Guardaespaldas',
    tipo: 'cuidado',
    grupo: 'unicos',
    descripcion: 'Se pone delante. De las balas, de las fotos y del bufé.',
    objeto: 'unas gafas de sol',
    caso: 'Le faltó un paso',
    castigo: [
      'A la espalda',
      '{K} protege a una estatua de ataques cada vez más absurdos: tomates, sillas, un piano. La estatua sale sin un rasguño y se va sin despedirse.'
    ],
    escena: '{A} prueba la comida de {B}, abre la puerta de {B} y mira mal al peluche de {B}.',
    investiga: ['Perímetro', '{A} tenía controlado el pasillo de {L}. Por ahí no salió ni el aire.']
  },
  ventriloquia: {
    nombre: 'Ventrílocu{o|a|e}',
    tipo: 'escena',
    grupo: 'unicos',
    descripcion: 'Su muñeco es más simpático. Y lo sabe.',
    objeto: 'una boca de madera',
    caso: '¿Quién hablaba?',
    castigo: [
      'Cambio de voz',
      'El muñeco se sienta en la silla. {K}, en sus rodillas. «Hoy digo yo lo que pasa», dice el muñeco, y nadie le ve mover los labios.'
    ],
    escena: '{A} pide perdón a {B} sin mover los labios. Parece que lo dice el perchero. {B} perdona al perchero.'
  },
  ultimapagina: {
    nombre: 'Lector{|a|e} de la Última Página',
    tipo: 'mente',
    grupo: 'unicos',
    descripcion: 'Empieza los libros por el final. Las personas también.',
    objeto: 'un marcapáginas',
    caso: 'Fin',
    castigo: [
      'Colorín colorado',
      '{K} abre el libro de su vida por la última página. Está en blanco. Campano, con un rotulador: «perdón, perdón, es que iba tarde».'
    ],
    escena: '{A} sabe cómo acaba el libro de {B}. Le aprieta la mano. «Tú disfruta del medio».'
  },
  sereno: {
    nombre: 'Seren{o|a|e}',
    tipo: 'cuidado',
    grupo: 'unicos',
    descripcion: 'Son las tres y sin novedad. De momento.',
    objeto: 'un manojo de llaves viejas',
    caso: 'Las tres y con novedad',
    castigo: [
      'Cierre de puertas',
      '{K} cierra mil puertas antes de que salga lo que hay detrás. Novecientas noventa y nueve. Detrás de la última hay un espejo.'
    ],
    escena: '{A} pasa con el farol y da las tres. {B} se ha acostumbrado a no dormirse hasta oírlo.',
    investiga: ['Las tres y sereno', '{A} pasó con el farol por la puerta de {L} justo entonces. «Roncaba. Lo apunté».']
  },
  genio: {
    nombre: 'Genio en Paro',
    tipo: 'azar',
    grupo: 'unicos',
    descripcion: 'Concede deseos, pero con letra pequeña.',
    objeto: 'una lámpara abollada',
    caso: 'El tercer deseo',
    castigo: [
      'Cuidado con lo que pides',
      '{K} se concede un deseo: «salir volando de aquí». Lo borda. No había especificado nada sobre aterrizar.'
    ],
    escena: '{A} concede un deseo a {B}. {B} pide postre. «Postre, ¿cuál?», dice {A}. «No, que luego reclamáis».'
  },
  deseos: {
    nombre: 'Recoge-monedas de Fuente',
    tipo: 'sombra',
    grupo: 'unicos',
    descripcion: 'Se lleva tus deseos en calderilla.',
    objeto: 'una moneda mojada',
    caso: 'Un deseo sin cumplir',
    castigo: [
      'Devolución',
      'Todas las monedas que {K} sacó de las fuentes vuelven, con los deseos dentro. Hay uno repetido muchas veces: «que pille a quien me robó la moneda».'
    ],
    escena: '{A} invita a {B} a un refresco con monedas mojadas. En una pone «que apruebe Lucía».'
  },
  cables: {
    nombre: 'Desenredador{|a|e} de Cables',
    tipo: 'oficio',
    grupo: 'unicos',
    descripcion: 'Auriculares, luces, relaciones. Todo lo suelta.',
    objeto: 'un nudo imposible',
    caso: 'Cabos sueltos',
    castigo: [
      'El nudo gordiano',
      '{K} deshace un nudo de cable de diez kilómetros. Queda solo un tirón. Campano corre a enchufarlo.'
    ],
    escena: '{A} desenreda en cuatro segundos los cascos de {B}. Luego le mira y pregunta qué más tiene hecho un nudo.'
  },
  paracaidas: {
    nombre: 'Paracaidista sin Avión',
    tipo: 'deporte',
    grupo: 'unicos',
    descripcion: 'Salta de sitios bajísimos con muchísima fe.',
    objeto: 'una hebilla',
    caso: 'Tiró de la anilla',
    castigo: [
      'Mochila equivocada',
      '{K} salta desde lo más alto, tira de la anilla y sale un bocadillo, un cuaderno y un impermeable. Era la mochila del cole.'
    ],
    escena: '{A} salta desde la litera de arriba. {B} le anota un nueve. Aterrizaje regular.'
  },
  llanto: {
    nombre: 'Plañider{o|a|e} a Domicilio',
    tipo: 'escena',
    grupo: 'unicos',
    descripcion: 'Llora en entierros ajenos. Cobra por lágrima.',
    objeto: 'un pañuelo de encaje',
    caso: 'Nadie le lloró',
    castigo: [
      'Llorar a mares',
      '{K} llora su propio funeral con tanto oficio que el nivel sube: tobillos, cintura, lámparas. El público de cartón flota y aplaude.'
    ],
    escena: '{A} llora por {B} para que {B} no tenga que hacerlo. Hoy no le cobra.'
  },
  dardos: {
    nombre: 'Puntería Inútil',
    tipo: 'deporte',
    grupo: 'unicos',
    descripcion: 'Acierta siempre. Nunca a lo que quería.',
    objeto: 'un dardo sin punta',
    caso: 'Daño colateral',
    castigo: [
      'Tiro al blanco',
      '{K} lanza a la diana y da en el pulsador de al lado. Y en el del otro lado. Con el tercero abre la trampilla. La suya.'
    ],
    escena: '{A} apunta a la diana y acierta en la foto del director. Apunta al director y acierta en la diana. {B} toma medidas.'
  },
  vendavales: {
    nombre: 'Ala Delta Human{o|a|e}',
    tipo: 'deporte',
    grupo: 'unicos',
    descripcion: 'Un día de viento desapareció y volvió con acento.',
    objeto: 'una tela rasgada',
    caso: 'Se lo llevó el viento',
    castigo: [
      'Corriente de aire',
      'Campano enchufa el ventilador. {K} extiende los brazos y planea de maravilla. Campano busca el botón de apagar. Encuentra el de «más».'
    ],
    escena: 'Hay corriente en el pasillo. {A} abre los brazos. {B} le sujeta de un tobillo, por si acaso.'
  },
  ecos: {
    nombre: 'Coleccionista de Ecos',
    tipo: 'arte',
    grupo: 'unicos',
    descripcion: 'Los guarda en botes. Algunos contestan.',
    objeto: 'un bote vacío',
    caso: 'Su voz sigue ahí',
    castigo: [
      'Último eco',
      '{K} grita en un cañón para oírse. Le responde su voz. Luego otra. Luego una que dice algo que {K} no ha dicho: «corre».'
    ],
    escena: '{A} abre un bote junto al oído de {B}. Dentro se oye el primer día, todos riéndose.',
    investiga: ['Un bote de anoche', '{A} abre un bote con el eco del pasillo. Se oye a {L} reírse en la otra punta.']
  },
  ahorro: {
    nombre: 'Recortador{|a|e} de Cupones',
    tipo: 'social',
    grupo: 'unicos',
    descripcion: 'Le deben dinero los supermercados.',
    objeto: 'un cupón del 2x1',
    caso: 'Oferta de última hora',
    castigo: [
      'Dos por uno',
      '{K} presenta un cupón de «indulto gratis». Es válido. Campano lo sella. Caducaba a las doce y son las doce y uno.'
    ],
    escena: '{A} tiene un cupón para el postre de {B}. {B} no sabe quién lo emitió. Es válido.'
  },
  relevo: {
    nombre: 'Suplente de Todo',
    tipo: 'social',
    grupo: 'unicos',
    descripcion: 'Ha sido rey tres días, portero dos y astronauta una tarde.',
    objeto: 'un chaleco reversible',
    caso: 'Le tocaba salir',
    castigo: [
      'Cambio',
      '«Sale el verdugo, entra {K}», anuncian por megafonía. {K} se coloca la capucha, lee la hoja y ve su nombre en las dos casillas.'
    ],
    escena: '{B} no quiere bajar al comedor. {A} baja por {B}, contesta por {B} y trae un plato para {B}.'
  }
};
