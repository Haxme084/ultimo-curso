// CARACTERES. Cada bloque es un carácter completo: para añadir otro, copia uno entero y cambia los textos.
// amistad: facilidad para hacer amigos (-0.5 a 0.5). peligro: facilidad para matar si hay motivo (1 es lo normal).
// alCambiar: pregunta y respuesta cuando alguien pasa a tener este carácter por un giro (opcional).
// Huecos: {A}, {B}, {C} son personas; {V} la víctima; {K} quien mata; {H} a quien se acusa.
// Género: {A:o|a|e} escribe la letra según sea él, ella o elle. {AB:os|as|es} concuerda con dos personas.

Contenido.caracteres = {
  optimista: {
    nombre: 'Optimista',
    descripcion: 'Todo va a salir bien. Lo dice cada vez más bajito.',
    amistad: 0.5,
    peligro: 0.8,
    niega: [
      '«Venga, que esto tiene arreglo. Os habéis equivocado y ya está, ¿no? ¿No?».',
      '«Os queda una bala y la estáis gastando conmigo. Con lo bien que íbamos».',
      '«Mañana nos reiremos de esto. ¿Verdad que nos reiremos?».',
      '«Yo os creo a todos. ¿Por qué nadie me cree a mí?».'
    ],
    acusa: [
      '«Ojalá me equivoque, de verdad. Pero creo que has sido tú».',
      '«He buscado otra explicación toda la noche. Una bonita. No la hay».',
      '«Dime que me equivoco y te pido perdón de rodillas».',
      '«Tú me caías genial. Todavía me caes bien, y eso es lo peor».'
    ],
    defiende: [
      '«¡Que no pasa nada, que lo aclaramos! Yo no he sido».',
      '«¡Eh, eh! Con calma, que aquí cabemos todos».',
      '«Se me olvidó ahí. Soy así de desastre, preguntad por ahí».',
      '«Mirad el lado bueno: una pista menos».'
    ],
    derrumbe: [
      'Sigue sonriendo, pero ya no le llega a los ojos. «Pensaba que luego podríamos seguir como antes. Qué idiota, ¿eh?».',
      '«Lo hice por salir. Por el sol, por mi casa, por un café malo de máquina. ¿Tan raro es querer eso?».',
      '«Le pedí perdón antes. Creo que eso no se cuenta, ¿no?».'
    ],
    anteMuerte: [
      '«Ayer hicimos planes. Planes tontos. Con fecha y todo».',
      '«Voy a poner la mesa para todos. Para todos, he dicho».'
    ],
    vidaDiaria: [
      '{A} cuelga un cartel de «quedan 0 días sin sonreír». {B} le explica que está mal redactado.',
      '{A} da los buenos días a {B} con confeti hecho a mano. Son las seis.',
      '{A} ha hecho una lista de cosas buenas de estar aquí. {B} la lee: «uno, el pan. Dos, (pendiente)».',
      '{A} enseña a {B} a saltar en los charcos de la gotera.'
    ],
    nota: [
      '«¡Ya verás qué bien sale todo! Ven a las once. ¡Va a ser genial!»',
      '«No te preocupes, que mañana nos reímos de esto. ¡Ánimo!»'
    ]
  },
  frio: {
    nombre: 'Frí{o|a|e}',
    descripcion: 'Calcula hasta los abrazos.',
    amistad: -0.3,
    peligro: 1.3,
    niega: [
      '«Vuestra teoría tiene tres fallos. Dejo que los busquéis».',
      '«Adelante, votad. Será instructivo ver cuánto tardáis en arrepentiros».',
      '«La probabilidad de que sea yo es baja. No nula. Baja».',
      '«Estáis sumando emociones. Así no sale nunca».'
    ],
    acusa: [
      '«Descarto a los demás y quedas tú. No es personal, es una resta».',
      '«Cuatro datos, una persona. Lo demás es ruido».',
      '«Te concedo el mérito del plan. El resto te lo quito».',
      '«No me mires así. Yo solo leo lo que hay escrito».'
    ],
    defiende: [
      '«Si hubiera sido yo, no habríais encontrado nada».',
      '«Irrelevante. Siguiente».',
      '«Si dejara algo, sería a propósito. Y no lo sería».',
      '«Apuntadlo. Y debajo, apuntad que no significa nada».'
    ],
    derrumbe: [
      'Se coloca las mangas con calma. «Fallé en un detalle. Uno. Lo demás era perfecto». Le tiembla el botón entre los dedos.',
      '«Hice las cuentas: una vida contra la mía. Salía a cuenta». Se queda callad{K:o|a|e}. «Me dejé algo fuera de la ecuación».',
      '«Había una variable que no medí». Mira la silla vacía. «Le gustaba el té con limón. No sé por qué sé eso».'
    ],
    anteMuerte: [
      'Anota la hora. Borra la hora. Cierra la libreta.',
      '«Hay que seguir un orden. Primero...». No sabe qué va primero.'
    ],
    vidaDiaria: [
      '{A} le dice a {B} «no me caes mal». En su idioma, eso es una declaración de amor.',
      '{A} cronometra cuánto tarda {B} en contar una anécdota. Le entrega un informe.',
      '{A} felicita a {B} por su cumpleaños con un apretón de manos y un recibo.',
      '{A} ha memorizado cómo le gusta el café a {B}. «Es información útil», se excusa.'
    ],
    nota: [
      '«A las once. Cuatro minutos. Sin preguntas»',
      '«Procedimiento: entra, cierra, siéntate. Es lo más eficiente»'
    ],
    alCambiar: [
      '«¿Todo este tiempo fingías?».',
      '«Sonreía porque erais felices cuando sonreía. Hoy no me quedan fuerzas para dos».'
    ]
  },
  chulo: {
    nombre: 'Chul{o|a|e}',
    descripcion: 'Va sobrad{o|a|e}. Hasta para pedir perdón.',
    amistad: -0.4,
    peligro: 1.2,
    niega: [
      '«¿Yo? Por favor. Si lo hubiera hecho yo, os habríais enterado tarde y mal».',
      '«¿Ese es vuestro mejor intento? Mi abuela acusa con más arte».',
      '«Cuando salga de aquí, os firmo la foto del ridículo».',
      '«Me halagáis. Pero no».'
    ],
    acusa: [
      '«Se te ve el plumero desde el desayuno. Canta y acabamos antes».',
      '«Has durado más de lo que pensaba. No mucho más».',
      '«Baja la barbilla, que te la estás pisando».',
      '«Jaque. Y mate. Y a la ducha».'
    ],
    defiende: [
      '«Qué mona la acusación. ¿La has hecho tú sol{K:o|a|e}?».',
      '«Perdona, ¿me hablas a mí? Es que no veía a nadie a la altura».',
      '«¿Y qué? Todo lo mío está en todas partes. Dejo huella».',
      '«Sigue, sigue, que te está quedando una acusación monísima».'
    ],
    derrumbe: [
      'Aplaude despacio. «Muy bien, Sherlocks». Al quinto aplauso ya no le salen las palmas.',
      '«¡Os he tenido tres días dando palos de ciego! ¡Reconocedlo!». Nadie lo reconoce. «Reconocedlo, por favor».',
      '«Nunca he perdido. ¿Cómo se hace esto?». Nadie le enseña.'
    ],
    anteMuerte: ['«Se lo dije. Le dije que conmigo no le pasaba nada».', 'Se pone las gafas de sol. Dentro. De noche.'],
    vidaDiaria: [
      '{A} firma autógrafos sin que nadie los pida. {B} pide uno para calzar la mesa.',
      '{A} apuesta a que levanta a {B} con un brazo. Hoy {A} lleva cabestrillo.',
      '{A} se mira en la cuchara. {B} se mira en la otra cara. {A} dice que así se hace todo: al revés que {B}.',
      '{A} llega tarde y espera a que {B} aplauda. {B} aplaude muy despacio.'
    ],
    nota: [
      '«Ven si te atreves. Trae algo para taparte la cara de la envidia»',
      '«De nada por citarte. No se lo ofrezco a cualquiera»'
    ]
  },
  bromista: {
    nombre: 'Bromista',
    descripcion: 'Un chiste por minuto. Con la que está cayendo.',
    amistad: 0.3,
    peligro: 0.9,
    niega: [
      '«Je. Muy buena. ¿Y la cámara oculta?». No se ríe nadie.',
      '«Asesino, yo. Si no mato ni el tiempo».',
      '«¿Podemos pausar? Me he dejado la coartada en el otro pantalón».',
      '«Reíos. Por favor. Que alguien se ría».'
    ],
    acusa: [
      '«Toc, toc. ¿Quién es? El asesino. O sea, tú».',
      '«¿Sabéis cuál es el colmo de un asesino? Este. Mirad qué cara».',
      '«Por una vez voy en serio, y no me gusta nada cómo suena».',
      '«Te doy una pista: eres tú».'
    ],
    defiende: [
      '«Culpable de hacer chistes malos, señoría. De lo otro, no».',
      '«Lo dejé ahí para que os entretuvierais. De nada».',
      '«¡Ese no es mío! Bueno, sí. Pero no de esa manera».',
      '«Señoría, mi cliente es idiota, no culpable».'
    ],
    derrumbe: [
      'Empieza un chiste. Se le olvida el final. Es la primera vez que le pasa.',
      '«Os reíais conmigo. Todos los días. ¿Cómo no os disteis cuenta de que era para no gritar?».',
      '«Tenía un chiste para este momento. Era buenísimo». No lo cuenta.'
    ],
    anteMuerte: [
      'Abre la boca para decir algo gracioso. La cierra.',
      '«Se reía de mis chistes malos. De los buenos, no. Solo de los malos».'
    ],
    vidaDiaria: [
      '{A} pone film transparente en la puerta de {B}. Entra el director. Todos fingen no estar.',
      '{A} cambia el azúcar por sal. {B} se lo bebe sin pestañear, y ahora quien tiene miedo es {A}.',
      '{A} vende entradas para ver a {B} dormir. Se agotan.',
      '{A} se hace pasar por el eco de {B} durante toda la tarde.'
    ],
    nota: ['«¿Qué hace una víctima a las once? ¡Venir! Je. Ya lo pillarás»', '«Toc, toc. ¿Quién es? Ven y lo ves»']
  },
  miedica: {
    nombre: 'Miedica',
    descripcion: 'Duerme con la silla atrancando la puerta.',
    amistad: 0.1,
    peligro: 1,
    niega: [
      '«¡N-no! ¡Yo no! ¡Yo estaba debajo de la cama! ¡Toda la noche!».',
      '«¡Si me mareo con el kétchup! ¡Preguntad en la cocina!».',
      '«Por favor, otra vez no me miréis todos a la vez».',
      '«Y-yo grité más que nadie. ¡Eso tiene que contar!».'
    ],
    acusa: [
      '«N-no me mates por decirlo, pero... creo que has sido tú».',
      '«Ll-llevo un rato sin querer decirlo. Eres tú. Ya está. Me siento».',
      '«Me tiemblan las piernas, pero la lista no: solo quedas tú».',
      '«¿P-puedo acusarte desde detrás de esta silla?».'
    ],
    defiende: [
      '«¡Que me da miedo hasta la oscuridad! ¿Cómo voy a hacer yo eso?».',
      '«¡Se me cayó al correr! ¡Yo siempre corro!».',
      '«¡No sé, no sé, no sé! ¿Tiene que ser ahora?».',
      '«Yo no voy ahí de noche. Ni de día. Ni en foto».'
    ],
    derrumbe: [
      '«Tenía miedo. Tenía tanto miedo que pensé que, si era yo, al menos dejaría de esperar». Se abraza las rodillas.',
      'No grita. Eso es lo que impresiona: lleva todo el curso gritando y ahora está en calma. «Ya está. Ya no puede pasar nada peor».',
      '«Creí que, si lo hacía, el miedo se iría con alguien. Se ha quedado conmigo».'
    ],
    anteMuerte: [
      'Se esconde bajo la mesa. Alguien se mete debajo también, a hacerle compañía.',
      '«Era la única persona que me acompañaba al baño por la noche».'
    ],
    vidaDiaria: [
      '{A} grita al ver una sombra. Es la suya. {B} la ahuyenta con una escoba, por solidaridad.',
      '{A} duerme con cascabeles en el pomo. {B} tose fuera y se despierta toda la planta.',
      '{A} pide a {B} que mire debajo de la cama. {B} mira. «Hay alguien». Era un espejo.',
      '{A} ha dibujado salidas de emergencia en todas las paredes.'
    ],
    nota: [
      '«V-ven, por favor, pero no hagas ruido. ¿Has oído eso? No, nada. Ven»',
      '«¿Y si nos pillan? Ay. Ay, ay. Date prisa»'
    ],
    alCambiar: [
      '«Creía que no te daba miedo nada».',
      '«Si se me nota, soy el siguiente. Me lo enseñó mi padre. Era un cobarde muy ruidoso».'
    ]
  },
  leal: {
    nombre: 'Leal',
    descripcion: 'Por los suyos, lo que sea. Lo que sea.',
    amistad: 0.4,
    peligro: 1.1,
    niega: [
      '«Miradme a la cara y repetidlo. Os he cubierto las espaldas a todos».',
      '«Si hubiera sido yo, os lo habría dicho esta mañana».',
      '«Votad lo que queráis. Mañana seguiré haciendo la cena».',
      '«No me defiendo. Me conocéis».'
    ],
    acusa: [
      '«Te he defendido hasta hoy. No me lo pongas más difícil».',
      '«Te di mi palabra de que te escucharía. Ya te he escuchado».',
      '«Lo digo yo para que no tenga que decirlo otra persona».',
      '«Habría cargado con casi cualquier cosa por ti. Con esto no».'
    ],
    defiende: [
      '«Preguntad a quien queráis. Yo no traiciono a nadie».',
      '«Fui a comprobar que todo el mundo estuviera bien. Llegué tarde».',
      '«Si dudáis de mí, registrad mi cuarto. Está abierto. Siempre está abierto».',
      '«Presté eso hace dos días. No diré a quién hasta que esté seguro».'
    ],
    derrumbe: [
      '«Os lo juré el primer día: que cuidaría de vosotros». Se quita la insignia de la clase y la deja en la mesa.',
      '«No pido perdón, porque sé lo que he hecho. Solo os pido que no os rompáis entre vosotros».',
      '«Elegí a uno de los míos antes que a otro. No sabía que se pudiera hacer eso y seguir de pie».'
    ],
    anteMuerte: ['Cubre el cuerpo con su chaqueta. No la va a pedir.', '«Me tocaba a mí la guardia. Me tocaba a mí».'],
    vidaDiaria: [
      '{A} se come una bronca que era de {B}. Cuando {B} pregunta por qué, se encoge de hombros.',
      '{A} monta guardia toda la noche ante la puerta de {B}. {B} dormía en otro cuarto.',
      '{A} le guarda a {B} la primera tostada. Lleva haciéndolo desde el segundo día.',
      '{A} miente por {B} sin saber por qué hace falta mentir. Ya se lo contará.'
    ],
    nota: [
      '«Te doy mi palabra de que no te pasará nada. Yo nunca fallo a los míos»',
      '«Ven. Por ti he dado la cara siempre»'
    ],
    alCambiar: [
      '«¿Por qué nunca dijiste nada?».',
      '«Porque cada vez que digo que alguien me importa, lo pierdo. He pensado que igual callado...».'
    ]
  },
  desconfiado: {
    nombre: 'Desconfiad{o|a|e}',
    descripcion: 'Prueba la sopa el último. Por si acaso.',
    amistad: -0.4,
    peligro: 1.2,
    niega: [
      '«Lo sabía. Sabía que os ibais a poner de acuerdo contra mí».',
      '«Sabía que acabaríais conmigo. Lo tengo apuntado. Con fecha».',
      '«¿Quién ha empezado esto? Ese. Apuntad a ese».',
      '«Qué casualidad. Justo yo. Justo hoy».'
    ],
    acusa: [
      '«Te tengo fichad{H:o|a|e} desde el primer día. Mira por dónde».',
      '«Te sigo desde el segundo día. Hoy me das la razón y no me alegra».',
      '«Esperé a que te equivocaras. Has tardado, pero ya está».',
      '«No me fío de nadie. De ti, menos que de nadie».'
    ],
    defiende: [
      '«¿Y quién ha puesto eso ahí, eh? Qué casualidad que lo encuentres tú».',
      '«Eso lo ha puesto alguien ahí. Y sé cuál de vosotros».',
      '«No contesto sin saber para qué lo preguntas».',
      '«Me lo robaron. Lo denuncié. A mí, pero lo denuncié».'
    ],
    derrumbe: [
      '«Todos ibais a hacerlo. Yo solo fui más rápid{K:o|a|e}». Mira una por una todas las caras. No encuentra ninguna que le dé la razón.',
      'Saca una libreta con sospechas de cada cual. Hay cuarenta páginas. En ninguna pone que alguien pudiera apreciarle.',
      '«Tanto miedo a que me traicionarais y he sido yo. Yo. No me había vigilado a mí».'
    ],
    anteMuerte: [
      '«De esa persona sí me fiaba. Un poco. Los martes».',
      'Comprueba dos veces que es verdad. Luego una tercera.'
    ],
    vidaDiaria: [
      '{A} huele la sopa, la remueve, la mira al trasluz y se la cambia a {B}.',
      '{A} pone un pelo en su cajón para saber si {B} lo abre. Ahora discuten por un pelo.',
      '{A} pide a {B} que pruebe primero la silla.',
      '{A} marca con tiza el marco de su puerta. {B} borra la marca sin querer. Hay consecuencias.'
    ],
    nota: [
      '«Ven sin decírselo a nadie. Y no uses el ascensor: lo escuchan»',
      '«Trae la nota contigo. No quiero que quede por ahí. Sé lo que hacéis con las notas»'
    ]
  },
  dramatico: {
    nombre: 'Dramátic{o|a|e}',
    descripcion: 'Se desmaya con público, nunca sin él.',
    amistad: 0,
    peligro: 1,
    niega: [
      '«¡Yo! ¡Acusad{K:o|a|e} yo! ¡Con lo que he llorado en ese funeral!».',
      '«¡Apuntadme con el dedo! ¡Más arriba, que dé la luz!».',
      '«¡Yo, que lloré en los anuncios de turrón! ¡YO!».',
      '«Ante esta infamia solo me queda el silencio». Habla doce minutos.'
    ],
    acusa: [
      '«¡Tú! ¡Sí, tú! ¡Que alguien apague la luz, que no puedo ni mirarte!».',
      '«¡Ahí está! ¡La mano que apagó una luz!».',
      '«He soñado este momento. En mi sueño llovía».',
      '«¡Mírame! ¡Mírame y dime que no has sido tú!».'
    ],
    defiende: [
      '«¡Me clavas un puñal! ¡Metafórico, que conste en acta!».',
      '«¡Me clavaría un puñal antes que...! Vale, mal ejemplo».',
      '«¡Una prenda mía! ¡En la escena! ¡Qué poco gusto!».',
      '«Estoy herid{K:o|a|e}. Por dentro. Que conste en acta».'
    ],
    derrumbe: [
      'Se lleva la mano a la frente, da dos pasos, busca dónde caerse. Entonces mira la silla vacía y se le olvida actuar.',
      '«Tenía un discurso preparado. Era precioso». Rompe el papel. «No sirve para esto».',
      'No hay gritos ni manos a la frente. «Perdón», dice, y es lo más corto que ha dicho en la vida.'
    ],
    anteMuerte: [
      'Va a gritar. No le sale. Se sienta en el suelo sin elegir postura.',
      '«Esta vez no estoy haciendo teatro. ¿Cómo se nota eso?».'
    ],
    vidaDiaria: [
      '{A} se despide de {B} «para siempre» y se va al baño.',
      '{A} narra en voz alta su propia tristeza. {B} le pide que baje el volumen.',
      '{A} sube la escalera llorando y baja a por el pañuelo para subir otra vez.',
      '{A} redacta su epitafio. {B} le dice que no cabe en una lápida. «Pues dos lápidas».'
    ],
    nota: [
      '«¡Ven, o mi corazón se romperá en mil pedazos contra el suelo de la biblioteca!»',
      '«Esta noche, todo termina. ¡Todo! Trae un pañuelo»'
    ],
    alCambiar: [
      '«No es por el pan, ¿verdad?».',
      '«Lo compraba mi abuelo. Los domingos. No sé por qué me acuerdo hoy, hace nueve años que no me acordaba».'
    ]
  },
  empollon: {
    nombre: 'Empoll{ón|ona|one}',
    descripcion: 'Corrige a Campano. En rojo.',
    amistad: -0.1,
    peligro: 0.9,
    niega: [
      '«Objeción: confundís correlación con causalidad. Es de primero».',
      '«Error de bulto. Os falta la premisa dos».',
      '«Puedo rebatirlo en siete puntos. El primero es que no».',
      '«Suspensos. Todos. Menos quien se ha callado».'
    ],
    acusa: [
      '«He hecho un esquema. Tres colores. En todos sales tú».',
      '«Queda demostrado. Ojalá la demostración no tuviera nombre».',
      '«He repasado las cuentas tres veces buscando mi error».',
      '«Es la única respuesta que no tacho».'
    ],
    defiende: [
      '«Científicamente imposible. Puedo aportar bibliografía».',
      '«Lo uso para subrayar. Hay cuatro iguales en la papelería».',
      '«Correlación no implica culpa. Está en cualquier manual».',
      '«Define “sospechoso”. No, define bien».'
    ],
    derrumbe: [
      '«Era un nueve y medio. El plan. Le puse un nueve y medio». Se quita las gafas aunque nunca ha llevado gafas.',
      'Recita el reglamento en voz baja, artículo por artículo, buscando una excepción. Llega al final. Vuelve a empezar.',
      '«Saqué un diez en todo. En todo». Se quita las gafas. «Nadie me dijo que esto también se aprobaba o se suspendía».'
    ],
    anteMuerte: [
      '«El cuerpo humano tiene... No. Hoy no».',
      'Recoloca los libros que dejó a medias. Marca la página con un dedo y no sabe qué hacer con el dedo.'
    ],
    vidaDiaria: [
      '{A} da a {B} tres datos sobre las medusas. No había medusas en la conversación.',
      '{A} hace un gráfico de la convivencia. {B} aparece como «valor atípico».',
      '{A} subraya el menú. {B} pregunta qué entra para el examen.',
      '{A} corrige el cartel de «Prohibido salir»: le faltaba un sujeto.'
    ],
    nota: [
      '«Nota: “a las 23.00” se escribe con punto, no con coma. Ven puntual»',
      '«Como decía el clásico, y cito de memoria... Bueno, tú ven»'
    ]
  },
  impulsivo: {
    nombre: 'Impulsiv{o|a|e}',
    descripcion: 'Primero grita. Luego, ya si eso, pregunta.',
    amistad: -0.2,
    peligro: 1.4,
    niega: [
      '«¡Repítemelo a la cara! ¡Venga! ¡Que me lo repitas!».',
      '«¡QUE NO! ¿En qué idioma lo queréis? ¡QUE NO!».',
      '«¡Repítelo aquí fuera! ¡Ah, que no hay fuera! ¡PUES AQUÍ!».',
      '«Me cabreo por todo, sí. ¡Por eso no me cabe un plan!».'
    ],
    acusa: [
      '«¡Has sido tú, leche! ¡Que se te nota!».',
      '«¡Tú! ¡Y como lo niegues, tiro el atril!».',
      '«Me da igual el orden de las pistas. ¡Eres TÚ!».',
      '«¡Mira que te avisé! ¡Te dije que te quedaras en la cama!».'
    ],
    defiende: [
      '«¡Me estás calentando! ¡Yo no he tocado a nadie!».',
      '«¡Pues claro que es mío! ¡Y qué!».',
      '«¡Lo lancé! ¡Lanzo cosas! ¡Es lo que hago!».',
      '«¡Otra vez yo! ¡Siempre yo! ¡Un día de estos...! No, hoy no».'
    ],
    derrumbe: [
      'Le da un puñetazo al atril. Y otro. Al tercero se para y se mira la mano. «Fue así. Fue un segundo. Un segundo así».',
      '«¡No quería! ¡No quería, leche, no quería!». Se queda sin voz antes que sin ganas de gritar.',
      '«Fueron dos segundos. ¿Me oyes? Dos segundos. Y ahora dura para siempre».'
    ],
    anteMuerte: [
      'Rompe una silla. Luego la arregla. Luego se sienta en ella y se le rompe debajo.',
      '«¿QUIÉN? ¡Decidme QUIÉN!». Nadie contesta. «¿Quién?», repite, muy bajo.'
    ],
    vidaDiaria: [
      '{A} le pega un puñetazo a la máquina de café. Sale café. {B} aplaude.',
      '{A} se pica con {B} a ver quién come más guindilla. Nadie gana. Nadie.',
      '{A} intenta abrir la puerta con la cabeza. {B} trae hielo y otra idea.',
      '{A} gana un pulso a {B}, a la mesa y a la pared.'
    ],
    nota: [
      '«¡VEN YA! ¡No pienso repetirlo! ¡QUE VENGAS!»',
      '«¡Me tienes hasta el moño! ¡A las once y sin excusas!»'
    ],
    alCambiar: [
      '«¿Y el miedo?».',
      '«Se lo llevó quien murió. Era mi compañía en el miedo. Ahora solo queda la otra mitad».'
    ]
  },
  misterioso: {
    nombre: 'Misterios{o|a|e}',
    descripcion: 'Contesta con frases de galleta de la suerte.',
    amistad: -0.2,
    peligro: 1.2,
    niega: [
      '«La verdad es una puerta. Vosotros estáis llamando a la pared».',
      '«La pregunta no es si he sido yo. Es por qué lo preguntáis ahora».',
      '«Hay tres puertas. Habéis abierto la pintada».',
      'Sonríe. No dice ni sí ni no. Le cae peor a todo el mundo.'
    ],
    acusa: [
      '«Hay una sombra detrás de ti. Se te parece mucho».',
      '«Te vi antes de que lo hicieras. Ojalá supiera explicarlo».',
      '«El agua siempre encuentra el hueco. Te ha encontrado».',
      '«Ya puedes dejar de contar los pasos».'
    ],
    defiende: [
      '«Quien señala con prisa, esconde algo en la otra mano».',
      '«Lo dejé donde debía estar. No donde pensáis».',
      '«Todo lo que se pierde quiere volver».',
      '«No me pertenece. Yo le pertenezco a eso». «¿A un cepillo?». «A un cepillo».'
    ],
    derrumbe: [
      'Por primera vez habla claro: «Sí. Fui yo. No hay más misterio que ese». Da más miedo que todas sus frases.',
      '«Dejé una pista a propósito. Quería que alguien me parase». Nadie la había visto.',
      '«No había ningún misterio. Nunca lo hubo. Tenía miedo y me callaba».'
    ],
    anteMuerte: [
      'Deja una vela apagada junto a la puerta. «No le gustaba la luz».',
      '«Me preguntó mi nombre completo. Nadie más lo hizo».'
    ],
    vidaDiaria: [
      '{A} le deja a {B} una nota: «cuidado con el tercero». {B} ya ni sube al tercero, ni come el tercer plato.',
      '{A} aparece detrás de una cortina. {B} pregunta desde cuándo está ahí. «¿Desde cuándo hay cortina?».',
      '{A} saluda a {B} por su segundo apellido. {B} no lo había dicho.',
      '{A} baja a cenar por una escalera que no está en los planos.'
    ],
    nota: [
      '«Donde la luz se cansa. Cuando el agua calle. Ya sabes»',
      '«Te espera quien siempre ha estado detrás de la tercera cortina»'
    ],
    alCambiar: ['«Cuéntame uno malo. Anda».', '«Los chistes eran para ver quién se reía. Ya sé lo que quería saber».']
  },
  liante: {
    nombre: 'Liante',
    descripcion: 'Dice una mentira y te mira a ver qué cara pones.',
    amistad: -0.3,
    peligro: 1.2,
    niega: [
      '«Vale, me habéis pillado. O no. ¿Y si os digo que lo vi todo?».',
      '«¿Y si os digo que fue... a ver... ese?».',
      '«Os propongo un trato: me creéis hoy y mañana os digo la verdad».',
      '«Por una vez que no miento. ¡Por una!».'
    ],
    acusa: [
      '«Yo no digo nada. Solo digo que pregunten por ti en la lavandería».',
      '«De mentir sé un rato. Y lo tuyo ha sido de aficionados».',
      '«Hoy me toca decir la verdad. Qué sensación tan rara. Eres tú».',
      '«Se lía mejor cuando no sudas. Consejo profesional. Tarde».'
    ],
    defiende: [
      '«Es mío, sí. Lo dejé yo ahí. Era broma. ¿O no era broma?».',
      '«Eso lo puse yo, sí. Para culpar a otro. ¡No a mí!».',
      '«A ver, técnicamente lo vendí».',
      '«¿Y si resulta que tiene gracia? ¿No? Vale».'
    ],
    derrumbe: [
      'Cuenta tres versiones distintas y en todas llora de verdad. La cuarta la cuenta sin adornos, y es la buena.',
      '«Os he mentido tanto que ahora no me creeríais ni la hora. Fui yo. ¿Veis? Ni eso suena a verdad».',
      '«Empezó siendo una mentira pequeña. Os juro que era pequeñísima».'
    ],
    anteMuerte: [
      '«Le debía una verdad. Se la iba a dar el viernes».',
      'Por primera vez nadie sabe si está fingiendo. No está fingiendo.'
    ],
    vidaDiaria: [
      '{A} le cuenta a {B} que alguien le critica. Es mentira. Mañana será verdad.',
      '{A} se inventa un cumpleaños para que haya tarta. {B} cae y le regala su reloj.',
      '{A} vende a {B} el número de habitación de {B}.',
      '{A} ha convencido a media clase de que hoy es jueves. {B} duda. Era martes.'
    ],
    nota: [
      '«Me ha dicho alguien que hablas mal de mí. Ven y te digo quién. Igual eres tú»',
      '«Te conviene venir. Te cuento una cosa de otra persona. O dos»'
    ]
  },
  buenazo: {
    nombre: 'Buenaz{o|a|e}',
    descripcion: 'Pide perdón a las sillas cuando tropieza.',
    amistad: 0.6,
    peligro: 0.6,
    niega: [
      '«Yo... no quiero que os enfadéis. Pero no he sido. Creo que no he sido».',
      '«Si os quedáis más tranquilos, votadme. Pero no he sido».',
      '«No me enfado. Yo también sospecharía. Bueno, no. No lo haría».',
      '«¿Queréis agua? Estáis muy nerviosos. No he sido yo».'
    ],
    acusa: [
      '«Perdona, perdona, de verdad. Pero es que las pruebas dicen que tú...».',
      '«Perdóname. Eres tú. Perdóname, de verdad».',
      '«Te llevaré la cena igual, si nos dejan. Pero has sido tú».',
      '«Me duele más a mí. Bueno, no. A quien más le duele ya no está».'
    ],
    defiende: [
      '«¿Mío? Ay, sí. Se me caería. Lo siento muchísimo».',
      '«Se lo dejé a quien lo necesitaba. No pregunté para qué».',
      '«Seguro que tiene explicación. Yo os ayudo a buscarla».',
      '«Ay, lo estaba buscando. Gracias. Ah, que es una acusación».'
    ],
    derrumbe: [
      '«Le preparé el desayuno esa mañana. Con la tostada como le gustaba». No consigue decir nada más.',
      'Pide perdón a cada persona de la sala, por su nombre. También a la que falta.',
      '«Solo me enfadé una vez en la vida. Una». Enseña las manos, como si fueran de otra persona.'
    ],
    anteMuerte: [
      'Hace café para quince. Son menos. Lo bebe todo.',
      '«Ayer no me dio tiempo a preguntarle qué tal. Pensé: mañana».'
    ],
    vidaDiaria: [
      '{A} pide perdón a {B} por si acaso. {B} aún no sabe por qué, y ya le ha perdonado.',
      '{A} da su postre a {B}. {B} da el suyo a {A}. Se comen cada uno el del otro, tan contentos.',
      '{A} sujeta la puerta a {B}. Y al siguiente. Lleva allí una hora.',
      '{A} presta su manta, su almohada y sus calcetines. {B} le encuentra durmiendo en el suelo, encantad{A:o|a|e}.'
    ],
    nota: [
      '«Perdona que te moleste. ¿Podrías venir? Si no puedes, no pasa nada. Perdona»',
      '«He hecho bizcocho. Ven cuando quieras. Te guardo el trozo grande»'
    ],
    alCambiar: [
      '«¿Por qué los devuelves ahora?».',
      '«Porque quien me pidió perdón ayer está muerto. No quiero que me pase al revés».'
    ]
  },
  cotilla: {
    nombre: 'Cotilla',
    descripcion: 'Se entera de las cosas antes de que pasen.',
    amistad: 0.1,
    peligro: 0.9,
    niega: [
      '«Uy, uy, uy. Si os cuento yo lo que sé de los demás, no salimos de aquí».',
      '«¿Yo? Si lo supiera, ya os lo habría contado a todos. Dos veces».',
      '«De mí se dicen muchas cosas. Las digo yo casi todas».',
      '«Os habéis equivocado de puerta. Y sé qué hay detrás de cada una».'
    ],
    acusa: [
      '«A mí no me gusta hablar, pero te vieron. Y no te digo quién. Vale, fui yo».',
      '«Lo sé por tres fuentes, y una es el conserje. No tenemos conserje».',
      '«Me has dejado sin dormir, hij{H:o|a|e}. Porque lo oí».',
      '«Lo cuento una sola vez. Bueno, dos. Eres tú».'
    ],
    defiende: [
      '«Eso se lo presté a media clase, y la otra media me lo cogió».',
      '«Estaba ahí escuchando. ¡Como siempre! ¡Es mi sitio!».',
      '«¿Quieres hablar de objetos? Hablemos de lo que hay en TU cajón».',
      '«Eso me lo dejé al salir corriendo a contarlo».'
    ],
    derrumbe: [
      '«Sabía los secretos de todo el mundo. Nadie me preguntó nunca por el mío».',
      'Por una vez no tiene nada que contar. Se queda mirando al suelo mientras los demás cuchichean.',
      '«Sabía todo de todos, y nadie me preguntó nunca cómo estaba yo».'
    ],
    anteMuerte: ['«No me enteré. Yo. No me enteré».', 'Por una vez tiene una noticia y no se la cuenta a nadie.'],
    vidaDiaria: [
      '{A} sabe quién se lía con quién en tres plantas a la redonda. {B} pide el listado.',
      '{A} pega la oreja a la puerta. Al otro lado, {B} tiene la suya pegada también.',
      '{A} tiene un mapa con quién se sienta con quién. {B} le pasa novedades a cambio de no salir.',
      '{A} tose para que {B} sepa que le está escuchando. Por educación.'
    ],
    nota: [
      '«No te lo vas a creer. NO te lo vas a creer. Ven y te lo cuento con detalles»',
      '«Sé lo tuyo. Sé lo de todos. Ven, que por escrito no luce»'
    ],
    alCambiar: [
      '«¡Si no decías ni pío!».',
      '«Hice una apuesta conmigo: callar hasta que alguien me preguntara cómo estaba. Nadie preguntó. Me he cansado».'
    ]
  },
  bocazas: {
    nombre: 'Bocazas',
    descripcion: 'Lo piensa y ya lo ha dicho. O al revés.',
    amistad: -0.3,
    peligro: 1,
    niega: [
      '«¡Pero si yo ni sabía que la había palmado con eso! Digo... con lo que fuera».',
      '«¡Que no, leñe! ¡Si yo hubiera sido, se me habría escapado en el desayuno!».',
      '«Anda que si fuera yo iba a estar aquí callad{K:o|a|e}. Mírame. No me callo».',
      '«He dicho muchas burradas, pero hacerlas, ninguna».'
    ],
    acusa: [
      '«Lo digo o reviento: has sido tú, y además te huele el aliento».',
      '«Lo suelto y ya: ha sido este cachito de pan».',
      '«Iba a callármelo. Je. No. Eres tú».',
      '«Se te nota en la cara, en las manos y en los calcetines».'
    ],
    defiende: [
      '«¿Mío? Pues claro. ¿Y qué? ¿Desde cuándo es delito ser un desastre?».',
      '«¡Ahí va, si lo estaba buscando! Uy. ¿Eso me lo tenía que callar?».',
      '«Estuve allí, sí. ¡A las seis! ¡No, a las ocho! ¿Cuál os viene bien?».',
      '«Lo tenía yo y se lo dejé a... Uy. Nada. A nadie».'
    ],
    derrumbe: [
      '«Se lo dije. Le dije: no te metas. Y se metió. Y yo...». Por fin una frase que no termina.',
      'Abre la boca para soltar una de las suyas. La cierra. Todos habrían preferido la burrada.',
      '«Lo he dicho todo siempre. Y justo esto no supe contarlo antes de hacerlo».'
    ],
    anteMuerte: [
      '«Le dije una tontería anoche. La última cosa que le dije fue una tontería».',
      'No dice nada. Es lo que más miedo da de toda la mañana.'
    ],
    vidaDiaria: [
      '{A} felicita a {B} por el embarazo. No hay embarazo. Había comido lentejas.',
      '{A} cuenta la sorpresa que le preparaban a {B}. Delante de {B}. Con detalles.',
      '{A} guarda un secreto de {B} durante nueve minutos. Récord personal.',
      '{A} dice en voz alta la contraseña nueva de {B}. «¿Era esa? ¿La he dicho bien?».'
    ],
    nota: [
      '«Ven a las once, que te voy a... uy. Nada. Una sorpresa. Una cosa normal»',
      '«No le digas a nadie que te he citado para... Bueno, que vengas, leñe»'
    ]
  },
  pasota: {
    nombre: 'Pasota',
    descripcion: 'Le da igual todo. O eso dice.',
    amistad: 0,
    peligro: 0.9,
    niega: [
      '«Pues vale. Pues he sido yo, pues no. ¿Falta mucho?».',
      '«Paso». «No puedes pasar». «Pues no he sido».',
      '«¿Tengo pinta de haberme levantado a hacer algo?».',
      '«Lo que digáis. Pero que no».'
    ],
    acusa: [
      '«Has sido tú, ¿no? Venga, dilo, que tengo sueño».',
      '«Me daba pereza decirlo, pero es que está clarísimo».',
      '«Eres tú. ¿Podemos cenar?».',
      '«Por mí no lo habría dicho. Por quien falta, sí».'
    ],
    defiende: [
      '«Buah. Lo perdí el martes. No me iba a poner a buscarlo».',
      '«Se me caería. No lo recogí. Me conocéis».',
      '«Ah, eso. Ya».',
      '«¿Sigue oliendo? Entonces es mío».'
    ],
    derrumbe: [
      '«Me daba igual todo. Ese era mi truco». Se limpia la cara con la manga. «Ha dejado de funcionar».',
      'Bosteza. Es un bostezo falso y todos lo notan. «¿Podemos acabar ya? Por favor».',
      '«Me daba igual todo. Es lo que os decía. Era más fácil que deciros lo otro».'
    ],
    anteMuerte: [
      'Se levanta. Nadie le había visto levantarse tan rápido. No llega a ninguna parte.',
      '«Yo es que... nada». Y se queda ahí, sin el «nada».'
    ],
    vidaDiaria: [
      'Se declara un incendio en la papelera. {A} se calienta las manos. {B} grita por los dos.',
      '{B} le abre su corazón a {A} durante una hora. {A} contesta: «ya ves».',
      '{A} lleva tres días con la misma postura. {B} le quita el polvo.',
      '{B} pide ayuda a {A}. {A} levanta un pulgar. Desde el suelo.'
    ],
    nota: ['«Ven. O no. Me da igual. Mejor ven»', '«A las once o así. Si te acuerdas. Ya ves»']
  },
  celoso: {
    nombre: 'Celos{o|a|e}',
    descripcion: 'Cuenta con quién hablas. Y cuánto.',
    amistad: -0.2,
    peligro: 1.3,
    niega: [
      '«¿Por qué me preguntáis a mí y a los demás no? ¿Qué tienen los demás?».',
      '«Yo solo miro. Mirar no mata a nadie».',
      '«Claro, a mí. Siempre a mí lo malo y a otros lo bueno».',
      '«¿Se lo habéis preguntado igual de serio al resto? Ya me parecía».'
    ],
    acusa: [
      '«Te reías con todo el mundo menos conmigo. Empecé a fijarme. Y vi esto».',
      '«Sé con quién cenaste, con quién hablaste y a quién mataste».',
      '«Llevo una libreta con tus horarios. Por una vez, me lo agradecerán».',
      '«Pensaba que escondías a otra persona. Escondías un cadáver».'
    ],
    defiende: [
      '«Se lo di yo. Para que pensara en mí. ¿Ahora también es delito regalar?».',
      '«Estaba ahí porque quería ver quién más estaba ahí».',
      '«¿Y tú cómo sabes que es mío? ¿Me miras? ¿Desde cuándo me miras?».',
      '«No era para la víctima. Era para quien hablaba con la víctima».'
    ],
    derrumbe: [
      '«Solo quería que alguien me eligiera antes que a nadie». Mira alrededor. «Ya me habéis elegido».',
      '«Tenía tanto miedo de que me cambiarais por otro que os he quitado a uno».',
      '«Ni siquiera le odiaba. Le tocaba ser quien se reía con vosotros».'
    ],
    anteMuerte: [
      '«¿Quién estaba a su lado al final? ¿Por qué no estaba yo?».',
      'Cuenta a quién abraza cada cual. A {A} le toca el último abrazo, y es largo.'
    ],
    vidaDiaria: [
      '{A} pregunta a {B} con quién ha desayunado. {B} ha desayunado con {A}.',
      '{A} se ofende porque {B} ha dicho «hola» con más ganas a otra persona.',
      '{A} se ha sentado entre {B} y todo el mundo.',
      '{A} encuentra un pelo en la chaqueta de {B}. Es de {A}. Aun así pide explicaciones.'
    ],
    nota: [
      '«Ven. Pero ven sin nadie. Sé que ibas a venir con alguien»',
      '«¿Con quién estabas a las nueve? Da igual. A las once estás conmigo»'
    ],
    alCambiar: [
      '«¿Desde cuándo te importa tanto?».',
      '«Desde que empezaron a faltar personas. Cada vez somos menos para querernos. Hago cuentas».'
    ]
  },
  mandon: {
    nombre: 'Mand{ón|ona|one}',
    descripcion: 'Ha hecho turnos. Tú friegas.',
    amistad: -0.3,
    peligro: 1,
    niega: [
      '«Este juicio está fatal organizado. Empezad otra vez y sin mí en la lista».',
      '«Denegado. Siguiente punto del orden del día».',
      '«Si hubiera sido yo, habría turnos para encontrar el cuerpo».',
      '«He dicho que no. Y cuando digo no, se apunta un no».'
    ],
    acusa: [
      '«Tú. Atril. Centro. Confiesa. Por ese orden».',
      '«Te asigné el pasillo sur. Has cambiado de turno para matar. Eso son dos faltas».',
      '«Que nadie hable. Hablo yo. Has sido tú. Ya podéis hablar».',
      '«He delegado en todo este curso. Esta acusación no la delego».'
    ],
    defiende: [
      '«Lo dejé ahí para que alguien lo recogiera. Había un cartel».',
      '«Estaba supervisando. Alguien tiene que supervisar».',
      '«Presenta la queja por escrito y te contesto el jueves».',
      '«Ese objeto está en el inventario. El inventario lo hice yo. A las seis».'
    ],
    derrumbe: [
      '«Nadie me hacía caso. Ni una vez. Y cuando por fin algo salió como yo quería, fue esto».',
      '«Yo me encargaba de que no os pasara nada». Dobla la lista de turnos. «Sobra un turno. Lo he dejado yo vacío».',
      '«¿Quién va a hacer ahora los horarios?». Nadie contesta. «Hacedlos. Por favor. Os vais a olvidar de comer».'
    ],
    anteMuerte: [
      '«Que alguien traiga una manta. Y alguien, agua. Y alguien que me diga qué tengo que hacer yo».',
      'Tacha un nombre del turno de cocina. Luego vuelve a escribirlo.'
    ],
    vidaDiaria: [
      '{A} ha puesto a {B} en el turno de descansar. Con hora de inicio.',
      '{A} silba. {B} se pone en fila. No había fila. Ahora sí.',
      '{A} corrige cómo sujeta {B} la escoba. Es la tercera escoba.',
      '{A} convoca una reunión para decidir cuándo son las reuniones. {B} trae galletas.'
    ],
    nota: [
      '«A las once. Puntual. Trae bolígrafo. No preguntes para qué es el bolígrafo»',
      '«Instrucciones: uno, ven. Dos, no comentes la uno»'
    ]
  },
  ingenuo: {
    nombre: 'Ingenu{o|a|e}',
    descripcion: 'Se lo cree todo. Incluso esto.',
    amistad: 0.5,
    peligro: 0.6,
    niega: [
      '«¿De verdad creéis que he sido yo? ¿Y si tenéis razón y no me he enterado?».',
      '«Yo no he sido. Me lo ha dicho todo el mundo esta mañana».',
      '«Si digo que no, me creéis, ¿verdad? Es que así funciona».',
      '«Pero si yo pensaba que estaba durmiendo. Le tapé».'
    ],
    acusa: [
      '«Me dijiste que era mermelada. Yo se lo he dicho a todos. Que era mermelada».',
      '«Seguro que hay una explicación. Dila. La que sea. Me la creo».',
      '«Es que no puedes haber sido tú, porque nos llevamos bien. ¿O era al revés?».',
      '«Me pediste que te guardara el secreto y luego me explicaste cuál. ¿Eso se podía contar?».'
    ],
    defiende: [
      '«Un señor me dijo que lo dejara ahí. Bueno, el señor eras tú».',
      '«¡Ay, lo encontrasteis! ¡Gracias! ¿Por qué ponéis esa cara?».',
      '«Pensaba que era un juego. ¿No era un juego?».',
      '«Me lo cambiaron por una piedra de la suerte. Miradla. ¿A que da suerte?».'
    ],
    derrumbe: [
      '«Me dijo el director que si lo hacía se iban todos a casa. Todos. Y pensé: qué bien». Mira la puerta. «¿No se abre?».',
      '«¿Se va a despertar? Cuando acabe el juicio. ¿Se despierta?». Nadie sabe cómo decírselo.',
      '«Yo no sabía que se podía ser malo sin querer».'
    ],
    anteMuerte: [
      '«¿Y mañana ya estará mejor?». Lo pregunta una vez. Entiende la respuesta en las caras.',
      'Le deja al lado un vaso de agua, por si tiene sed cuando se levante.'
    ],
    vidaDiaria: [
      '{B} le dice a {A} que el pasillo se acaba si corres mucho. {A} vuelve al rato, feliz: «¡casi!».',
      '{A} firma cuatro hojas que le da {B}. Ahora le debe un riñón y un yogur.',
      '{A} saluda a las cámaras por su nombre. {B} se los había inventado. Alguna ya contesta.',
      '{A} lleva toda la tarde buscando la llave inglesa para zurdos. {B} empieza a sentirse mal.'
    ],
    nota: [
      '«Me han dicho que tienes una sorpresa para mí. ¿Es a las once? ¡Ya voy yo con otra!»',
      '«Ven, que el director me ha prometido que no va a pasar nada malo»'
    ],
    alCambiar: [
      '«¿Así, sin más?».',
      '«Uno de la lista se murió antes de que le perdonara. No quiero que me pase con el resto».'
    ]
  },
  rencoroso: {
    nombre: 'Rencoros{o|a|e}',
    descripcion: 'Perdona, pero no olvida. Y no perdona.',
    amistad: -0.5,
    peligro: 1.3,
    niega: [
      '«No he sido. Y esto que me estáis haciendo me lo voy a acordar».',
      '«Tengo una lista, sí. La víctima estaba la sexta. Nunca me salto el orden».',
      '«Apuntad mi nombre. Yo ya he apuntado los vuestros».',
      '«Si fuera por rencor, habría empezado por ti».'
    ],
    acusa: [
      '«El día cuatro me quitaste la silla. Desde entonces no te pierdo de vista. Y anoche te vi».',
      '«Te la tenía guardada. No sabía que iba a ser tan grande».',
      '«Esto no es por lo del postre. Bueno, un poco. Pero sobre todo es porque has sido tú».',
      '«A mí no se me olvida nada. Ni la hora a la que volviste».'
    ],
    defiende: [
      '«Eso me lo robaste tú en la segunda semana. Devuélvemelo y luego hablamos».',
      '«Ya me acusaste una vez por un yogur. Sigo esperando la disculpa».',
      '«Estuve ahí, mirando su puerta con odio. Solo con odio. El odio no deja huellas».',
      '«¿Otra vez tú? Muy bien. Página nueva».'
    ],
    derrumbe: [
      '«Me llamó por otro nombre el primer día. Se rio. Y lo guardé. Y lo guardé. Y ya no sabía dónde guardarlo».',
      'Saca la lista y la rompe. «Estaba tachando nombres y ahora no me siento mejor ni con uno menos».',
      '«Hoy me había pedido perdón. Esta mañana. Le dije que me lo pensaría».'
    ],
    anteMuerte: [
      'Busca el nombre en su lista. Arranca la hoja entera y se la mete en el bolsillo.',
      '«Me debía una disculpa. Ya no la quiero. Que se la quede».'
    ],
    vidaDiaria: [
      '{A} le recuerda a {B} lo del pan. {B} no sabe qué es lo del pan. Eso lo empeora.',
      '{A} le devuelve a {B} un favor de hace dos semanas. El favor viene frío y sin sal.',
      '«No, si no estoy enfadad{A:o|a|e}», dice {A}. {B} empieza a repasar todo lo que ha hecho desde marzo.',
      '{A} celebra el aniversario de la primera bronca con {B}. Hay una vela.'
    ],
    nota: [
      '«Sabes perfectamente qué me hiciste. Ven y te lo recuerdo por orden»',
      '«No he olvidado lo del martes. A las once lo hablamos»'
    ],
    alCambiar: [
      '«Tú antes perdonabas todo».',
      '«Por eso sé la cuenta exacta. Nadie lleva mejor las cuentas que quien no las cobraba».'
    ]
  },
  perfeccionista: {
    nombre: 'Perfeccionista',
    descripcion: 'Ese cuadro está torcido. Ese también.',
    amistad: -0.1,
    peligro: 1.1,
    niega: [
      '«¿Dejar el arma ahí, en diagonal? Me ofende hasta la hipótesis».',
      '«Yo habría limpiado. Y fregado. Y cambiado la cortina».',
      '«El crimen está mal hecho. Fijaos en los bordes. No es mío».',
      '«No voy a contestar a una pregunta con dos negaciones».'
    ],
    acusa: [
      '«Nadie coloca una alfombra así por accidente. La has movido. Cuatro centímetros».',
      '«Tu coartada es casi perfecta. Casi. Se me va el ojo al casi».',
      '«He ordenado las pistas por tamaño, color y fecha. En las tres salidas estás tú».',
      '«Te falta un botón. Ayer no te faltaba. No he podido pensar en otra cosa».'
    ],
    defiende: [
      '«Imposible. Yo lo guardo en su funda, la funda en su caja y la caja en mi mesilla».',
      '«Estaba recto cuando lo dejé. Alguien lo ha torcido y luego lo ha llamado prueba».',
      '«Limpié, sí. Limpio cuando duermo mal. Mirad el pasillo: duermo fatal».',
      '«Repite la acusación, pero ahora con un orden».'
    ],
    derrumbe: [
      '«Lo repasé cuarenta veces. Cuarenta. Y en ninguna me paré a pensar que era una persona».',
      'Endereza el micrófono del atril. Le tiembla la mano y lo vuelve a torcer. Lo deja así.',
      '«Un fallo. Solo cometí un fallo. Fue hacerlo».'
    ],
    anteMuerte: [
      'Le coloca el cuello de la camisa. «Así. Así está bien. Así le gustaba».',
      'No puede dejar de alinear los zapatos de la entrada. Hay un par de más.'
    ],
    vidaDiaria: [
      '{A} dobla la servilleta de {B}. {B} la usa. {A} tiene que salir a tomar el aire.',
      '{A} ha vuelto a hacer la cama de {B}. {B} seguía dentro.',
      '{A} tarda una hora en cortar una tarta en partes iguales. {B} coge la de la esquina y la muerde.',
      '{A} descubre una baldosa al revés. {B} se ofrece a taparla con el pie. Lleva ahí desde la cena.'
    ],
    nota: [
      '«A las 23:00. No a las 22:58 ni a las 23:02. Límpiate los zapatos»',
      '«Cuarta versión de esta nota. Las otras tres tenían mal el margen. Ven»'
    ]
  },
  supersticioso: {
    nombre: 'Supersticios{o|a|e}',
    descripcion: 'Hoy no sale. Hoy es capicúa.',
    amistad: 0,
    peligro: 0.9,
    niega: [
      '«¿Matar en martes? ¿Con luna menguante? ¿Estáis locos?».',
      '«Yo toco madera antes de coger un cuchillo para untar. Imaginad».',
      '«Que se me caiga un espejo encima si miento». Todo el mundo mira el techo.',
      '«Me habéis señalado con la izquierda. Repetid, que así no vale».'
    ],
    acusa: [
      '«La sal se derramó hacia ti. Tres veces. Yo no puedo hacer más».',
      '«He tirado una moneda, las cartas y un zapato. Todo cae de tu lado. Y además están las pruebas».',
      '«Tienes el mal de ojo. En los dos. De mirar lo que hiciste».',
      '«Las velas se apagan cuando pasas. Anoche se apagaron en su puerta».'
    ],
    defiende: [
      '«Es un amuleto. Se deja cerca de quien quieres proteger. Ya, no funcionó».',
      '«Di trece vueltas al pasillo. Trece no, doce y media. Por eso me visteis tanto».',
      '«¡No lo toques con la mano! ¡Ahora tenemos que dar todos tres saltos!».',
      '«Crucé por ahí para no pasar bajo la escalera. La escalera tiene la culpa».'
    ],
    derrumbe: [
      '«Me salió la carta de la Muerte y pensé que, si la gastaba en alguien, no me tocaría a mí».',
      'Se quita los amuletos, uno por uno. Hay once. «Ninguno avisaba de esto».',
      '«Toqué madera antes de hacerlo». Se mira los nudillos. «Como si eso sirviera de algo».'
    ],
    anteMuerte: [
      'Para todos los relojes. Dice que así no se pierde por el camino.',
      '«Le dije que no pusiera el sombrero en la cama. Se lo dije».'
    ],
    vidaDiaria: [
      '{A} tira sal por encima del hombro. Cena {B}, que estaba detrás, muy salado.',
      '{A} no deja que {B} abra el paraguas dentro. Gotea el techo. Se mojan con dignidad.',
      '{A} le cuelga a {B} una ristra de ajos. «Por si acaso». «¿Por si acaso qué?». «Mejor no saberlo».',
      '{A} cuenta los pasos hasta la puerta. Salen trece. Vuelve a la cama y lo intenta otra vez.'
    ],
    nota: [
      '«Ven por la puerta derecha y con el pie derecho. Por la izquierda no respondo»',
      '«Anoche soñé contigo y con agua. Tenemos que hablar antes de las doce»'
    ]
  },
  competitivo: {
    nombre: 'Competitiv{o|a|e}',
    descripcion: 'Ha ganado a respirar. Nadie más jugaba.',
    amistad: -0.2,
    peligro: 1.2,
    niega: [
      '«Si hubiera sido yo, ya os habría contado en cuánto tiempo».',
      '«¿Me acusáis? Perfecto. A ver quién aguanta más».',
      '«Esto lo gano. No sé cómo, pero esto lo gano».',
      '«Hasta la mentira os la hago mejor. Pero no estoy mintiendo».'
    ],
    acusa: [
      '«Cuatro pistas. Yo he encontrado cinco. Y la quinta eres tú».',
      '«Gano yo. Habrías jurado que no te pillaba nadie».',
      '«Te saco dos minutos de ventaja en esto. Los suficientes».',
      '«Última ronda. Tú mientes, yo acierto».'
    ],
    defiende: [
      '«Pasé por ahí entrenando. Once segundos. Pregúntame cuál es mi récord».',
      '«Llegué antes que tú a la escena. ¿Eso te escuece?».',
      '«Se me cayó en la carrera. Gané, por cierto».',
      '«Acúsame mejor. Venga. Otra vez. Con más ganas».'
    ],
    derrumbe: [
      '«Creía que salir de aquí era ganar». Mira el recuento. «No hay podio. ¿Por qué no hay podio?».',
      '«Me ganó a las damas. Ayer. Se rio y me dio la mano. Y yo se la apreté demasiado».',
      '«He quedado primero. Primero de una lista en la que nadie quería estar».'
    ],
    anteMuerte: [
      '«Íbamos tres a dos. Me tocaba remontar».',
      'Hace flexiones hasta que no puede más. Luego se queda en el suelo, sin contar.'
    ],
    vidaDiaria: [
      '{A} acaba de fregar antes que {B}. {B} no sabía que fuera una carrera. Ahora quiere la revancha.',
      '{A} bosteza más fuerte que {B}. Lo celebra con los brazos en alto.',
      '{A} reta a {B} a ver quién se duerme antes. Siguen despiertos a las seis.',
      '{B} cuenta una desgracia. {A} tiene una peor. {B} saca otra. Empiezan a puntuarse.'
    ],
    nota: [
      '«A las once. A ver quién llega antes. Yo ya estoy»',
      '«Te reto. No te digo a qué. ¿O es que te da miedo perder?»'
    ]
  },
  nostalgico: {
    nombre: 'Nostálgic{o|a|e}',
    descripcion: 'Echa de menos hasta el lunes pasado.',
    amistad: 0.3,
    peligro: 0.8,
    niega: [
      '«Antes no desconfiábamos así. ¿Os acordáis? La primera semana éramos tan amables».',
      '«Guardo un recuerdo de cada persona de aquí. ¿Por qué iba a querer uno menos?».',
      '«Esto me recuerda a cuando me acusaron en el pueblo. Tampoco fui yo. Qué verano».',
      '«Echo de menos hace diez minutos, cuando no me mirabais».'
    ],
    acusa: [
      '«El primer día me prestaste un lápiz. Me he acordado toda la noche. Y luego he visto las pruebas».',
      '«Prefería cuando no lo sabía. Hace una hora. Era mejor época».',
      '«Con lo que tú eras. Eras de sentarte al lado de quien estaba solo».',
      '«Tengo una foto de todos. Ahora, cuando la mire, sabré quién eres».'
    ],
    defiende: [
      '«Lo dejé ahí de recuerdo. Dejo cosas en los sitios donde he estado bien».',
      '«Fui a mirar la pared donde apuntábamos las partidas. Voy todas las noches».',
      '«Es de mi abuelo. Huele a su casa. No, no me lo voy a quitar del cuello».',
      '«Estuve ahí, sí. Hace una semana nos reímos mucho en ese cuarto».'
    ],
    derrumbe: [
      '«Quería volver. No sé a dónde. A antes». Se sienta. «Antes estaba aquí, con vosotros».',
      '«Ayer a esta hora estábamos jugando a las cartas. Ya lo echo de menos y fui yo quien lo estropeó».',
      '«Era su risa. Se reía como alguien que perdí. No soporté que siguiera».'
    ],
    anteMuerte: [
      'Guarda la servilleta que usó en la última cena. La dobla igual que la dobló.',
      '«Hace un rato aún era ayer», dice. Se queda pensando en eso.'
    ],
    vidaDiaria: [
      '{A} le enseña a {B} una piedra del patio. «De cuando éramos dieciséis».',
      '{A} cuenta cómo era el desayuno los primeros días. {B} estaba. {B} se emociona igualmente.',
      '{A} tararea la sintonía de un programa que ya no existe. {B} sabe la segunda voz.',
      '{A} guarda el calendario del mes pasado. {B} ve que lo ha colgado encima del nuevo.'
    ],
    nota: [
      '«¿Te acuerdas de dónde hablamos la primera noche? Ven allí. Como entonces»',
      '«Ven. Quiero que sea como al principio, aunque sea un rato»'
    ],
    alCambiar: [
      '«¿Qué miras ahí?».',
      '«La cama de al lado. Anoche había alguien respirando en ella y yo me quejaba del ruido».'
    ]
  },
  sarcastico: {
    nombre: 'Sarcástic{o|a|e}',
    descripcion: 'Qué descripción tan útil. Gracias.',
    amistad: -0.2,
    peligro: 1,
    niega: [
      '«Sí, claro, y también hundí el Titanic. Con esta mano».',
      '«Bravo. Dieciséis cerebros y ha salido esto».',
      '«Confieso: soy culpable de haberos sobrevalorado».',
      '«Oh, no. Me habéis pillado. Nótese el temblor».'
    ],
    acusa: [
      '«Enhorabuena. Has conseguido que por un día no haga un comentario gracioso».',
      '«A ver, lumbrera: la próxima vez, no dejes la cara en la escena del crimen».',
      '«Seguro que es casualidad. Como todo lo tuyo desde el martes».',
      '«Aplausos, por favor, para quien pensó que esto no se notaba».'
    ],
    defiende: [
      '«Ah, pues sí, es mío. Lo dejé para que tuvierais algo que hacer».',
      '«Me parece precioso que penséis que madrugo».',
      '«Estaba paseando. Ya sabéis, por las vistas».',
      '«Qué bien. Una prueba. Enmarcadla».'
    ],
    derrumbe: [
      '«Vaya. Esta vez no se me ocurre nada». Espera. Sigue sin ocurrírsele nada.',
      '«Era más fácil reírme de vosotros que deciros que me gustaba estar aquí. Pues mirad. Mirad qué bien me ha salido».',
      '«Muy buena mi actuación, ¿eh?». Se le rompe la voz en la última sílaba. «Un diez».'
    ],
    anteMuerte: [
      '«Genial. Estupendo. Maravilloso». Da una patada a la papelera en cada palabra.',
      'Empieza un comentario. Se tapa la boca con la mano. La deja ahí.'
    ],
    vidaDiaria: [
      '«Qué peinado tan valiente», dice {A}. {B} tarda dos horas en darse cuenta.',
      '{B} pregunta si queda café. «No, lo estoy sujetando para que no se caiga la taza», dice {A}.',
      '{A} aplaude a {B} por encontrar la puerta. {B} saluda.',
      '{A} felicita el cumpleaños a {B} «por otro año de intentarlo». Luego le da un regalo buenísimo y lo niega.'
    ],
    nota: [
      '«Ven a las once. O no, que se te ve ocupadísimo mirando a la pared»',
      '«Te invito a una charla fascinante. Trae almohada»'
    ],
    alCambiar: [
      '«¿Y tus amuletos?».',
      '«Le di el mejor a quien ya sabes. Lo llevaba puesto cuando le encontraron».'
    ]
  },
  hiperactivo: {
    nombre: 'Hiperactiv{o|a|e}',
    descripcion: 'No se ha sentado desde el martes.',
    amistad: 0.2,
    peligro: 1,
    niega: [
      '«¡No no no no! ¿Podemos votar ya? ¿Puedo ir corriendo a votar?».',
      '«¿Cuándo iba a hacerlo? ¡Si a esa hora estaba en seis sitios!».',
      '«Espera, ¿qué? Me he perdido. Ah, no. ¡Que no!».',
      '«¡Registradme! ¡Rápido! ¡Que me aburro!».'
    ],
    acusa: [
      '«¡Lo tengo lo tengo lo tengo! ¡Eres tú! ¡Siguiente!».',
      '«He recorrido la academia nueve veces esta noche y a ti te he visto en la única puerta que no debías».',
      '«¡Calla, que se me va! ¡El vaso, la llave, el pasillo, TÚ!».',
      '«Iba a decirlo antes, pero he visto una mosca. Has sido tú».'
    ],
    defiende: [
      '«¡Se me cae todo! ¡Mira! ¡Mira, otra vez!».',
      '«¿Ahí? Sí. ¿Y allí? También. ¿Dónde no estuve? ¡Buena pregunta!».',
      '«Lo cogí, lo solté, lo volví a coger y vi un pájaro. ¿Había un pájaro?».',
      '«¿Puedo defenderme de pie? ¿Y andando? ¿Y desde allí?».'
    ],
    derrumbe: [
      'No mueve ni un dedo. Nadie le había visto así nunca.',
      '«No lo pensé. Nunca pienso. Voy. Y esa vez también fui».',
      '«Si paro, lo oigo. No me hagáis parar. Por favor, no me hagáis parar».'
    ],
    anteMuerte: [
      'Da vueltas a la sala hasta marearse. Al final alguien se pone a andar a su lado.',
      '«¿Y ahora qué hacemos? ¿Qué hacemos? Dadme algo que hacer».'
    ],
    vidaDiaria: [
      '{A} ha subido, bajado y vuelto a subir mientras {B} buscaba la otra zapatilla.',
      '{A} empieza a contarle a {B} cuatro historias a la vez. {B} solo quiere saber cómo acaba la del burro.',
      '{A} friega, barre, tiende y despierta a {B}. Son las cinco.',
      '{B} sienta a {A} en una silla. La silla ha recorrido ya medio pasillo.'
    ],
    nota: [
      '«¡Ven ven ven! A las once. O a las diez. ¿Ahora? ¡Ven ahora!»',
      '«Tengo que contarte una cosa y otra y otra. ¡Corre!»'
    ]
  },
  solitario: {
    nombre: 'Solitari{o|a|e}',
    descripcion: 'Está bien así. Lo repite mucho.',
    amistad: -0.4,
    peligro: 1,
    niega: [
      '«No he hablado con nadie en tres días. Eso incluye a la víctima».',
      '«Estaba a solas. Siempre estoy a solas. No tengo quien lo jure».',
      '«Podéis votarme. No se notará mucho la diferencia».',
      '«No».'
    ],
    acusa: [
      '«Desde la mesa del fondo se ve todo. Nadie mira hacia allí. Yo te vi».',
      '«No me gusta hablar delante de gente. Así que lo diré una vez. Tú».',
      '«Pensaste que no había nadie. Siempre pensáis que no hay nadie. Era yo».',
      '«Me he levantado de mi silla para decir esto. Sabéis lo que me cuesta».'
    ],
    defiende: [
      '«Es mío. No se lo presto a nadie. No me lo pide nadie».',
      '«Voy ahí porque no va nadie. Iba».',
      '«Preferiría no explicarlo. Me gusta ese sitio y ahora iréis todos».',
      '«Ya». Es toda la defensa. Se sienta.'
    ],
    derrumbe: [
      '«Se sentaba en mi mesa sin preguntar. Todos los días. Yo le decía que se fuera». Traga saliva. «Nunca se iba».',
      '«Creía que no necesitaba a nadie. Lo he comprobado de la peor forma».',
      '«Es la primera vez que me miráis todos a la vez».'
    ],
    anteMuerte: [
      'Come en la mesa del centro por primera vez. En el sitio que ha quedado libre.',
      '«Era la única persona que llamaba a mi puerta. Le abría una de cada cinco».'
    ],
    vidaDiaria: [
      '{A} come a solas en la mesa del fondo. {B} se sienta a dos sillas. Mañana, a una.',
      '{A} cuelga un «no molestar». {B} dibuja debajo una cara triste. {A} dibuja una contenta.',
      '{B} habla sin parar durante una hora. {A} dice «sí». {B} cree que ha sido su mejor conversación.',
      '{A} se va de la fiesta a los diez minutos. {B} le lleva tarta. Se quedan en la puerta, sin decir nada.'
    ],
    nota: [
      '«Donde no va nadie. A las once. No hace falta que hables»',
      '«Ven. No te acostumbres»'
    ],
    alCambiar: [
      '«¿Te ha pasado algo?».',
      '«Corría para no estar en ningún sitio cuando pasara. Y pasó igual. Ya no me sale correr».'
    ]
  },
  sonador: {
    nombre: 'Soñador{|a|e}',
    descripcion: 'Está en las nubes. Allí hay cobertura.',
    amistad: 0.3,
    peligro: 0.7,
    niega: [
      '«Perdona, estaba pensando en ballenas. ¿De qué se me acusa?».',
      '«Si cierro los ojos, esto es una playa y vosotros sois gaviotas enfadadas».',
      '«Yo no he sido. En el sueño tampoco».',
      '«¿Anoche? Estaba volando sobre un pueblo sin tejados. Ah, despierto. En mi cama».'
    ],
    acusa: [
      '«Anoche soñé un pasillo y alguien al final. Hoy he visto que el pasillo existe. Y el alguien eres tú».',
      '«Te imaginaba mejor persona. Te quedaba bien».',
      '«He construido nueve finales para esta historia. En ninguno quería que fueras tú».',
      '«Baja un momento de donde estés. Tenemos que hablar del suelo y de quién está en él».'
    ],
    defiende: [
      '«Lo dejé ahí para que diera sombra. Era una sombra muy bonita».',
      '«Me perdí. Me pierdo mucho. El pasillo parecía un río».',
      '«Eso es de otra vida. De la de ayer».',
      '«¿Un arma? Yo pensé que era un instrumento».'
    ],
    derrumbe: [
      '«Creí que era un sueño. Lo juro. Me pellizqué después». Enseña el brazo. «Después».',
      '«Me prometieron una ventana. Solo una. Quería ver si el cielo seguía siendo como me acordaba».',
      '«Me inventé que no dolía. Me lo inventé tan bien que me lo creí».'
    ],
    anteMuerte: [
      '«Hoy ha salido antes que nadie. Por arriba». Mira al techo un buen rato.',
      'Le cuenta al oído un final distinto. Uno en el que llegan todos.'
    ],
    vidaDiaria: [
      '{A} pone nombre a las goteras. {B} ya sabe que la del comedor se llama Ernesto.',
      '{A} le describe a {B} la casa que van a tener. Tiene tobogán. {B} pregunta por la cocina. También tobogán.',
      '{A} se queda mirando una cuchara. {B} mira también. Se ve un techo muy lejano.',
      '{A} sale a pasear por un mapa pegado en la pared. Vuelve cansad{A:o|a|e}. {B} le pide una postal.'
    ],
    nota: [
      '«Esta noche el pasillo parece el mar. Ven a verlo antes de que baje»',
      '«He soñado que venías. Solo falta que lo hagas»'
    ],
    alCambiar: [
      '«Estaba torcido y no lo has tocado».',
      '«Lo enderecé cada noche y cada mañana faltaba alguien. He pensado que igual el cuadro no era».'
    ]
  }
};
