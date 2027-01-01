// ASESINATOS: causa, arma, cómo se hizo ({K} mata a {V} en {L}) y título del caso.

// Para la noche de baño de sangre solo se usan golpes y armas blancas.
Contenido.metodos = [
  {
    causa: 'golpe en la cabeza',
    arma: 'un trofeo de bronce',
    como: '{K} sacó un trofeo de bronce de la vitrina y esperó detrás de la puerta. Un golpe. Luego lo limpió y lo devolvió a su sitio, pero al revés.',
    caso: 'El trofeo del revés'
  },
  {
    causa: 'golpe en la cabeza',
    arma: 'un extintor',
    como: '{K} citó a {V} con la excusa de una fuga de humo. Llevaba un extintor en las manos y a nadie le extrañó.',
    caso: 'Humo sin fuego'
  },
  {
    causa: 'golpe en la cabeza',
    arma: 'un busto del fundador',
    como: '{K} empujó el busto del fundador desde el piso de arriba. Abajo, justo en su sombra, {V} leía una nota que decía «espérame aquí».',
    caso: 'La mirada del fundador'
  },
  {
    causa: 'golpe en la cabeza',
    arma: 'una sartén de hierro',
    como: '{K} escondió una sartén bajo la chaqueta. Se le notaba, y hasta hicieron bromas con ello en la cena.',
    caso: 'La sartén por el mango'
  },
  {
    causa: 'golpe en la cabeza',
    arma: 'un jamón congelado',
    como: '{K} usó un jamón congelado. Después lo puso al horno y se lo sirvió a toda la clase. Estaba buenísimo.',
    caso: 'El arma desaparecida'
  },
  {
    causa: 'herida de arma blanca',
    arma: 'un abrecartas',
    como: '{K} le entregó a {V} un sobre vacío y, mientras lo miraba al trasluz, usó el abrecartas.',
    caso: 'Carta sin remite'
  },
  {
    causa: 'herida de arma blanca',
    arma: 'un cuchillo de cocina',
    como: '{K} cogió un cuchillo de la cocina y colocó otro del comedor en su hueco. Nadie contó los cuchillos hasta el día siguiente.',
    caso: 'El hueco del cajón'
  },
  {
    causa: 'herida de arma blanca',
    arma: 'unas tijeras de podar',
    como: '{K} esperó a que se cortara la luz. Tenía contados los once pasos y unas tijeras de podar en la mano.',
    caso: 'Once pasos a oscuras'
  },
  {
    causa: 'herida de arma blanca',
    arma: 'un carámbano',
    como: '{K} arrancó un carámbano del congelador. Cuando encontraron a {V}, el arma ya era un charco.',
    caso: 'El charco'
  },
  {
    causa: 'envenenamiento',
    arma: 'una taza de té',
    como: '{K} cambió las tazas en un descuido. {V} brindó, dio las gracias y se lo bebió de un trago.',
    caso: 'La taza cambiada'
  },
  {
    causa: 'envenenamiento',
    arma: 'una tarta de cumpleaños',
    como: '{K} envenenó un solo trozo de tarta: el que llevaba la guinda. Sabía que {V} siempre pide la guinda.',
    caso: 'La guinda'
  },
  {
    causa: 'envenenamiento',
    arma: 'unas gominolas',
    como: '{K} dejó una bolsa de gominolas con una nota de «invito yo». Conocía el punto débil de {V}.',
    caso: 'Dulces sueños'
  },
  {
    causa: 'electrocución',
    arma: 'un micrófono manipulado',
    como: '{K} manipuló el micrófono y convenció a {V} para probar el sonido. «Uno, dos...». No hubo tres.',
    caso: 'Uno, dos'
  },
  {
    causa: 'aplastamiento',
    arma: 'una estantería',
    como: '{K} aflojó los tornillos de una estantería y dejó en la balda de abajo lo que {V} llevaba días buscando.',
    caso: 'La última balda'
  },
  {
    causa: 'aplastamiento',
    arma: 'un foco del techo',
    como: '{K} marcó una equis en el suelo con cinta y pidió a {V} que posara ahí. Justo encima colgaba un foco de cuarenta kilos.',
    caso: 'Bajo los focos'
  },
  {
    causa: 'aplastamiento',
    arma: 'una armadura',
    como: '{K} se metió dentro de la armadura de {L}. Cuando pasó {V}, la dejó caer entera.',
    caso: 'La armadura vacía'
  },
  {
    causa: 'disparo de flecha',
    arma: 'una ballesta de atrezo',
    como: '{K} cambió las flechas de goma por otras de verdad. La ballesta estaba atada al pomo: {V} solo tuvo que abrir la puerta.',
    caso: 'La puerta que dispara'
  },
  {
    causa: 'caída provocada',
    arma: 'una barandilla aflojada',
    como: '{K} aflojó la barandilla de {L} y llamó a {V} desde abajo. {V} se asomó para contestar.',
    caso: 'Asómate un momento'
  },
  {
    causa: 'congelación',
    arma: 'la cámara frigorífica',
    como: '{K} pidió a {V} que fuera a por helado y echó el pestillo de la cámara. Subió la música para no oír los golpes.',
    caso: 'Bajo cero'
  },
  {
    causa: 'herida de arma blanca',
    arma: 'una katana de exposición',
    como: '{K} cambió la katana de la vitrina por una de plástico. {V} fue la única persona en notar que faltaba la buena.',
    caso: 'La vitrina falsa'
  },
  {
    causa: 'herida de arma blanca',
    arma: 'una navaja',
    como: '{K} le pidió a {V} ayuda para abrir una lata. La navaja ya estaba abierta. La lata, no.',
    caso: 'La lata cerrada'
  },
  {
    causa: 'herida de arma blanca',
    arma: 'un hacha de incendios',
    como: '{K} rompió el cristal de «en caso de emergencia» con un pañuelo para no hacer ruido. {V} oyó el pañuelo caer.',
    caso: 'En caso de emergencia'
  },
  {
    causa: 'herida de arma blanca',
    arma: 'un bisturí',
    como: '{K} se puso una bata, una mascarilla y llamó a {V} para una revisión. No es que supiera mucho de medicina.',
    caso: 'La revisión'
  },
  {
    causa: 'herida de arma blanca',
    arma: 'un florete',
    como: '{K} le quitó la punta de goma al florete antes del duelo de broma. {V} saludó con una reverencia.',
    caso: 'Tocado'
  },
  {
    causa: 'herida de arma blanca',
    arma: 'un cuchillo jamonero',
    como: '{K} se ofreció a cortar unas lonchas a medianoche. {V} se acercó con el pan.',
    caso: 'Cinco jotas'
  },
  {
    causa: 'herida de arma blanca',
    arma: 'una daga de atrezo',
    como: '{K} sabía que en el teatro hay dos dagas iguales y que una no se dobla. {V} ensayaba la escena final.',
    caso: 'La daga que no se dobla'
  },
  {
    causa: 'herida de arma blanca',
    arma: 'un trozo de espejo',
    como: '{K} rompió el espejo del baño y esperó. {V} entró a ver qué había pasado y solo vio su propio reflejo, a trozos.',
    caso: 'Siete años de mala suerte'
  },
  {
    causa: 'herida de arma blanca',
    arma: 'una guadaña',
    como: '{K} se disfrazó de la Muerte para dar un susto. La guadaña era del cobertizo, y el susto, solo el principio.',
    caso: 'La Muerte llama dos veces'
  },
  {
    causa: 'herida de arma blanca',
    arma: 'un punzón de hielo',
    como: '{K} preparó dos granizados. Uno era para {V}. El punzón, también.',
    caso: 'Granizado de limón'
  },
  {
    causa: 'herida de arma blanca',
    arma: 'una lanza del museo',
    como: '{K} aflojó el brazo de la estatua del guerrero. Un hilo, un tropiezo y la estatua hizo lo que llevaba siglos queriendo hacer.',
    caso: 'El guerrero de piedra'
  },
  {
    causa: 'herida de arma blanca',
    arma: 'unas agujas de tejer',
    como: '{K} llevaba toda la semana tejiendo una bufanda para {V}. La terminó esa misma noche.',
    caso: 'Punto del revés'
  },
  {
    causa: 'herida de arma blanca',
    arma: 'una sierra de calar',
    como: '{K} serró las patas del escenario y dejó la sierra donde {V} iba a caer.',
    caso: 'Cae el telón'
  },
  {
    causa: 'herida de arma blanca',
    arma: 'un sacacorchos',
    como: '{K} brindó con {V} por los buenos tiempos. El corcho no salía. «Acércate y me ayudas».',
    caso: 'Por los buenos tiempos'
  },
  {
    causa: 'golpe en la cabeza',
    arma: 'una bola de bolos',
    como: '{K} dejó una bola de bolos en lo alto de la escalera y llamó a {V} desde abajo. La física se ocupó del resto.',
    caso: 'Pleno'
  },
  {
    causa: 'golpe en la cabeza',
    arma: 'un diccionario',
    como: '{K} eligió el tomo más gordo, de la A a la Z. {V} estaba buscando la palabra «confianza».',
    caso: 'En una palabra'
  },
  {
    causa: 'golpe en la cabeza',
    arma: 'una guitarra eléctrica',
    como: '{K} desenchufó el amplificador y levantó la guitarra. {V} creyó que era parte del concierto.',
    caso: 'La nota más grave'
  },
  {
    causa: 'envenenamiento',
    arma: 'una sopa de letras',
    como: '{K} puso veneno en la sopa de letras. En el plato de {V} quedaron cinco letras flotando. No decían nada.',
    caso: 'Sopa de letras'
  },
  {
    causa: 'envenenamiento',
    arma: 'un pintalabios',
    como: '{K} cambió el bálsamo labial de {V} por otro igual. {V} se lo pone siempre antes de hablar en público.',
    caso: 'Últimas palabras'
  },
  {
    causa: 'electrocución',
    arma: 'una tostadora',
    como: '{K} peló el cable de la tostadora y dejó la última rebanada dentro. {V} siempre madruga para pillar la última rebanada.',
    caso: 'Pan tostado'
  },
  {
    causa: 'aplastamiento',
    arma: 'una lámpara de araña',
    como: '{K} desgastó la cadena de la lámpara durante tres noches. Solo faltaba que {V} se sentara en su sitio de siempre.',
    caso: 'El sitio de siempre'
  },
  {
    causa: 'aplastamiento',
    arma: 'una máquina de refrescos',
    como: '{K} calzó mal la máquina de refrescos y le puso el refresco favorito a {V} atascado en el cristal.',
    caso: 'Se ha atascado'
  },
  {
    causa: 'disparo de flecha',
    arma: 'un arco de competición',
    como: '{K} se apostó en la grada. {V} sostenía la diana: «venga, a que no aciertas».',
    caso: 'A que no aciertas'
  },
  {
    causa: 'caída provocada',
    arma: 'una trampilla del teatro',
    como: '{K} abrió la trampilla justo cuando {V} pisaba la marca para saludar.',
    caso: 'El saludo'
  },
  {
    causa: 'golpe en la cabeza',
    arma: 'una piñata rellena de canicas',
    como: '{K} organizó una piñata para animar el ambiente y la llenó de canicas. Cortó la cuerda cuando {V} se puso debajo con los ojos vendados.',
    caso: 'Dale, dale, dale'
  },
  {
    causa: 'golpe en la cabeza',
    arma: 'un queso curado',
    como: '{K} dejó rodar un queso de treinta kilos por la rampa de las cocinas. {V} estaba abajo atándose los zapatos.',
    caso: 'Muy curado'
  },
  {
    causa: 'golpe en la cabeza',
    arma: 'un globo terráqueo',
    como: '{K} desenroscó el globo terráqueo del soporte. {V} buscaba un país que no existe.',
    caso: 'Se le cayó el mundo'
  },
  {
    causa: 'golpe en la cabeza',
    arma: 'una campana de mano',
    como: '{K} llamó a cenar con la campana. Solo a {V}. Solo una vez.',
    caso: 'A cenar'
  },
  {
    causa: 'golpe en la cabeza',
    arma: 'un barril de sidra',
    como: '{K} quitó la cuña del barril en lo alto de la bodega. {V} oyó un ruido simpático, como de verbena.',
    caso: 'La verbena'
  },
  {
    causa: 'golpe en la cabeza',
    arma: 'una figurita de la suerte',
    como: '{K} metió la figurita de la suerte en un calcetín. A {V} le habían dicho que esa figurita daba suerte a quien la tocara.',
    caso: 'Siete veces suerte'
  },
  {
    causa: 'aplastamiento',
    arma: 'un piano colgado',
    como: '{K} convenció a todos de que subir el piano con una cuerda era buena idea. La cuerda la eligió {K}. El sitio, {V}.',
    caso: 'Concierto en caída mayor'
  },
  {
    causa: 'aplastamiento',
    arma: 'un letrero luminoso',
    como: '{K} aflojó la letra «S» del letrero de SALIDA. {V} se pasaba las tardes sentad{V:o|a|e} justo debajo, mirándola.',
    caso: 'Salida de emergencia'
  },
  {
    causa: 'aplastamiento',
    arma: 'un archivador con ruedas',
    como: '{K} soltó el freno del archivador en el pasillo en cuesta. Dentro iban las fichas de toda la clase. {V} murió bajo su propio expediente.',
    caso: 'Expediente académico'
  },
  {
    causa: 'aplastamiento',
    arma: 'la mesa del banquete',
    como: '{K} serró tres patas de la mesa de roble. La cuarta la sostenía {V} sin saberlo, con la rodilla, desde el primer plato.',
    caso: 'La cuarta pata'
  },
  {
    causa: 'aplastamiento',
    arma: 'una torre de libros',
    como: '{K} levantó una torre con los tomos de la biblioteca y puso el que quería {V} en la base.',
    caso: 'El tomo que faltaba'
  },
  {
    causa: 'aplastamiento',
    arma: 'un decorado de castillo',
    como: '{K} empujó el decorado del segundo acto. {V} había calculado que la ventana le caería encima, como en las películas. La ventana estaba pintada.',
    caso: 'Segundo acto'
  },
  {
    causa: 'electrocución',
    arma: 'una máquina de bailar',
    como: '{K} cambió el cableado de la máquina de baile y subió la dificultad. {V} iba a por el récord.',
    caso: 'Combo perfecto'
  },
  {
    causa: 'electrocución',
    arma: 'unas luces de Navidad',
    como: '{K} adelantó la Navidad: llenó la barandilla de luces peladas. {V} solo quería tocarlas para ver si eran de verdad.',
    caso: 'Blanca Navidad'
  },
  {
    causa: 'electrocución',
    arma: 'un timbre de puerta',
    como: '{K} puso un timbre nuevo en su propia puerta. {V} era la única persona que llamaba antes de entrar.',
    caso: 'Llame antes de entrar'
  },
  {
    causa: 'envenenamiento',
    arma: 'un sello de correos',
    como: '{K} le regaló a {V} un sello para escribir a casa. Estaba envenenado por detrás. La carta nunca se echó.',
    caso: 'Franqueo pagado'
  },
  {
    causa: 'envenenamiento',
    arma: 'una caja de bombones con mapa',
    como: '{K} cambió el papelito que dice de qué es cada bombón. {V} eligió el de avellana.',
    caso: 'No era avellana'
  },
  {
    causa: 'envenenamiento',
    arma: 'unas páginas pegadas',
    como: '{K} untó las esquinas de una novela de misterio. {V} se chupa el dedo para pasar las páginas. Murió a una página de saber quién era el asesino.',
    caso: 'A falta de una página'
  },
  {
    causa: 'envenenamiento',
    arma: 'una seta muy bonita',
    como: '{K} adornó la ensalada de {V} con una seta roja con lunares. Todo el mundo dijo «qué mona». Nadie dijo nada más.',
    caso: 'Qué mona'
  },
  {
    causa: 'envenenamiento',
    arma: 'la boquilla de una trompeta',
    como: '{K} untó la boquilla y pidió a {V} un toque de diana. Sonó media nota.',
    caso: 'Toque de silencio'
  },
  {
    causa: 'disparo de flecha',
    arma: 'una máquina de pelotas',
    como: '{K} cargó la lanzadora de pelotas de tenis con dardos y la puso en «modo campeón». {V} pidió que subiera la velocidad.',
    caso: 'Juego, set y partido'
  },
  {
    causa: 'disparo de flecha',
    arma: 'un reloj de cuco',
    como: '{K} cambió el cuco por un virote con muelle. A las doce en punto, {V} levantó la vista para verlo salir.',
    caso: 'Cu-cú'
  },
  {
    causa: 'caída provocada',
    arma: 'un suelo encerado',
    como: '{K} enceró los últimos tres metros del pasillo, justo los que llevan a la escalera. {V} llegó tarde a cenar, como siempre, corriendo.',
    caso: 'Recién encerado'
  },
  {
    causa: 'caída provocada',
    arma: 'una puerta que no daba a nada',
    como: '{K} cambió el cartel de «biblioteca» por el de una puerta que da al hueco del montacargas. {V} entró leyendo.',
    caso: 'Se ruega silencio'
  },
  {
    causa: 'caída provocada',
    arma: 'un trampolín',
    como: '{K} vació la piscina por la noche y apagó las luces. {V} se bañaba siempre a oscuras porque le relajaba.',
    caso: 'La piscina vacía'
  },
  {
    causa: 'caída provocada',
    arma: 'una escalera de atrezo',
    como: '{K} sustituyó la escalera de verdad por la del decorado, de cartón piedra. Aguantó seis peldaños. {V} necesitaba siete.',
    caso: 'El séptimo peldaño'
  },
  {
    causa: 'ahogamiento',
    arma: 'una fuente de chocolate',
    como: '{K} tiró un anillo al fondo de la fuente de chocolate. {V} metió la cabeza para buscarlo.',
    caso: 'Con churros'
  },
  {
    causa: 'ahogamiento',
    arma: 'el pilón de manzanas',
    como: '{K} retó a {V} a coger manzanas con la boca, manos a la espalda. {V} llevaba tres. La cuarta estaba clavada al fondo.',
    caso: 'La cuarta manzana'
  },
  {
    causa: 'picaduras',
    arma: 'una colmena en una caja de regalo',
    como: '{K} envolvió una colmena con un lazo. «Ábrelo cuando no haya nadie», le dijo a {V}. {V} notó que el regalo ronroneaba.',
    caso: 'El regalo que zumba'
  },
  {
    causa: 'explosión',
    arma: 'unos fuegos artificiales',
    como: '{K} escondió los cohetes de la fiesta dentro de la chimenea falsa. {V} propuso encenderla «para crear ambiente».',
    caso: 'Noche de fiesta'
  },
  {
    causa: 'explosión',
    arma: 'una tarta con sorpresa',
    como: '{K} contó las velas: una no era una vela. {V} pidió un deseo y sopló con todas sus ganas. No se apagó.',
    caso: 'Pide un deseo'
  },
  {
    causa: 'atropello',
    arma: 'un carrito de golf',
    como: '{K} había aprendido a conducir el carrito en dos días. El pasillo norte mide ochenta metros y tiene una sola puerta. La de {V}.',
    caso: 'Hoyo en uno'
  },
  {
    causa: 'atropello',
    arma: 'una vagoneta de la mina',
    como: '{K} cambió la aguja de las vías. {V} esperaba la vagoneta en el andén equivocado, con la merienda en la mano.',
    caso: 'Próxima parada'
  },
  {
    causa: 'congelación',
    arma: 'una escultura de hielo',
    como: '{K} posó a {V} como modelo para una escultura de hielo, y siguió echando agua cuando ya no hacía falta.',
    caso: 'Muy quieto'
  },
  {
    causa: 'herida de arma blanca',
    arma: 'una cometa con hilo de acero',
    como: '{K} tensó el hilo de la cometa a la altura justa del pasillo. {V} salió corriendo a ver cómo volaba.',
    caso: 'El hilo'
  },
  {
    causa: 'herida de arma blanca',
    arma: 'una aguja de tocadiscos gigante',
    como: '{K} puso la canción favorita de {V} en el tocadiscos del museo, que mide tres metros, y giró la manivela al revés.',
    caso: 'La canción favorita'
  }
];

// Noche de baño de sangre: por qué {K} mata a {V}. {X} es la víctima anterior.
Contenido.banoDeSangre = {
  primero: [
    'Se va la luz. {K} oye pasos y golpea sin mirar. Era {V}, que venía a buscarle.',
    'En el pasillo, {V} grita «¡se acabó!» y {K} entiende otra cosa.',
    '{K} llevaba tres noches afilando algo «por si acaso». El acaso fue {V}.',
    '{V} intentó quitarle la linterna a {K}. Solo había una linterna.'
  ],
  venganza: [
    '{K} encuentra a {X} en el suelo y a {V} con las manos manchadas. No pregunta.',
    '{K} había prometido cuidar de {X}. Persigue a {V} por dos plantas.',
    '{V} dice que lo de {X} fue sin querer. {K} dice que lo suyo no.'
  ],
  miedo: [
    '{K} ve a {V} salir corriendo de una habitación en la que ya no respira nadie, y decide no arriesgarse.',
    '{V} viene hacia {K} con los brazos abiertos. A oscuras, un abrazo y un ataque se parecen mucho.',
    '{K} se encierra. {V} golpea la puerta pidiendo ayuda. {K} abre, pero no para ayudar.'
  ]
};

Contenido.descubrimientos = [
  '{A} abre la puerta de {L}. {B} pregunta qué pasa. {C} ya ha empezado a gritar.',
  'La luz de {L} parpadea. {A} es quien entra primero. Detrás, {B} y {C} se quedan sin voz.',
  '{A} iba a buscar algo a {L}. {B} y {C} oyen caer la bandeja.',
  'Demasiado silencio en el desayuno. {A}, {B} y {C} salen a buscar a quien falta y acaban en {L}.',
  'La puerta de {L} no abre bien. Algo la atranca por dentro. {A}, {B} y {C} empujan a la vez.',
  '{A} cuenta a la gente en el desayuno. Cuenta otra vez. {B} ya se ha levantado. {C} no quiere ir a {L}, y es justo donde van.',
  'Una música suave sale de {L}. {A} empuja la puerta. {B} apaga la música. {C} pregunta quién la había puesto.',
  '{A} sigue a un gato hasta {L}. {B} y {C} siguen a {A}. El gato se sienta y espera a que miren.',
  '«¿Oléis eso?», dice {A}. {B} dice que no. {C} ya está abriendo {L}.',
  '{A}, {B} y {C} llegan a {L} riéndose de algo. Ninguno recordará después de qué.',
  'Hay un zapato en mitad del pasillo. Luego otro. {A} los recoge. {B} y {C} ven dónde termina el camino: {L}.',
  '{A} apuesta a que {L} está vacío. {B} acepta la apuesta. {C} enciende la luz. Nadie cobra.',
  'A {A} le tocaba limpiar {L}. {B} y {C} oyen caer el cubo y luego nada más.',
  'Una nota en el tablón dice «id a {L}». {A} cree que es una fiesta. {B} trae globos. {C} los suelta al entrar.',
  '{A} llama a la puerta de {L} por educación. {B} se asoma. {C} cierra los ojos antes que nadie.',
  'Las luces de toda la planta guían hasta {L}, una tras otra. {A} dice que es bonito. Deja de decirlo.',
  '{A}, {B} y {C} jugaban al escondite. Encuentran a alguien en {L}. No estaba jugando.'
];
