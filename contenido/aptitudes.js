// APTITUDES: cómo se le da la vida a cada cual, sin relación con su talento. Cada persona tiene dos.
// Aquí están todas las ventajas y desventajas del juego. Para añadir una, copia un bloque y cambia textos y números.
// efectos (1 es lo normal): pistas = encuentra más o menos; matar = facilidad para matar; victima = facilidad para que le maten;
//   sospecha = facilidad para parecer culpable; convence = cuánto baja los fallos de la clase (menos de 1 ayuda);
//   mentir = se suma a la probabilidad de que la clase falle si mata; amistad = se suma al caer bien; calma = suaviza las broncas;
//   suerte: true = una vez por partida se libra de morir.
// opuesta: no puede tocarle a la misma persona. descarta: [título, pista] que libra a quien tiene esta aptitud, porque el crimen no le pega.
// investiga: [título, texto] de cómo {A} descarta a {L}. vida: escenas de {A} con {B}.

Contenido.aptitudes = {
  observador: {
    nombre: 'Observador{|a|e}',
    descripcion: 'Ve lo que nadie mira.',
    opuesta: 'despistado',
    efectos: { pistas: 2.4 },
    investiga: ['Un detalle mínimo', '{A} señala los cordones de {L}: llevan el mismo nudo desde ayer por la tarde. No se ha calzado en toda la noche.'],
    vida: ['{A} nota que {B} se ha cambiado la raya del pelo, el reloj de muñeca y de opinión.', '{A} avisa: «hoy hay una silla menos». Nadie lo había visto. {B} las cuenta. Hay una menos.']
  },
  despistado: {
    nombre: 'Despistad{o|a|e}',
    descripcion: 'Busca las gafas con las gafas puestas.',
    opuesta: 'observador',
    efectos: { pistas: 0.35, sospecha: 1.8 },
    descarta: ['Ni un cabo suelto', 'Quien lo hizo no olvidó ni un detalle: limpió, cerró y devolvió la llave a su clavo. Alguien despistado habría dejado la llave puesta.'],
    vida: [
      '{A} lleva media hora hablando con {B}. Creía que era otra persona. {B} ya no sabe cómo decírselo.',
      '{A} sale a buscar sal y vuelve con una escoba. {B} ya había puesto la sopa de {A} lejos del borde.'
    ]
  },
  manitas: {
    nombre: 'Manitas',
    descripcion: 'Con un clip y cinta te arregla la caldera.',
    opuesta: 'torpe',
    efectos: { sospecha: 1.4 },
    investiga: ['Quién montó esto', '{A} desmonta el mecanismo de la escena. «Está hecho al revés de como lo haría {L}. Le he visto poner una bombilla».'],
    vida: ['{A} arregla la cama de {B} con una cuchara. Ahora la cama también hace café, más o menos.', '{B} rompe un grifo. {A} lo arregla. {B} rompe otro, para ver cómo lo hace.']
  },
  torpe: {
    nombre: 'Torpe',
    descripcion: 'Si hay un escalón, lo encuentra con la cara.',
    opuesta: 'manitas',
    efectos: { victima: 1.3, sospecha: 1.3 },
    descarta: ['Ni una copa rota', 'Había que cruzar a oscuras una sala llena de copas, y no hay ni una rota. Alguien torpe habría despertado a toda la planta.'],
    vida: ['{A} saluda a {B} y tira un jarrón, una lámpara y a {B}.', '{A} se ofrece a fregar los platos. {B} trae la escoba antes de que empiece.']
  },
  mentiroso: {
    nombre: 'Miente muy bien',
    descripcion: 'Te vende tu propia camiseta.',
    opuesta: 'transparente',
    efectos: { mentir: 0.07 },
    vida: ['{A} le cuenta a {B} que de pequeñ{A:o|a|e} vivió en un faro. {B} llora. No había faro.', '{A} gana al mentiroso sin mirar las cartas. {B} revisa la baraja. Ni siquiera estaban jugando.']
  },
  transparente: {
    nombre: 'Se le nota todo',
    descripcion: 'Cara de póker: ninguna.',
    opuesta: 'mentiroso',
    efectos: { mentir: -0.05 },
    descarta: ['Cenó como si nada', 'Anoche quien mató cenó con todo el mundo, sonrió y repitió postre. Alguien a quien se le nota todo no habría pasado del primer plato.'],
    vida: ['{B} le pregunta a {A} si le gusta su regalo. {A} dice que sí. {B} ya ha ido a cambiarlo.', '{A} intenta guardar una sorpresa para {B}. Se pone color tomate cada vez que le ve.']
  },
  carismatico: {
    nombre: 'Carismátic{o|a|e}',
    descripcion: 'La gente le da la razón antes de que hable.',
    efectos: { convence: 0.65, amistad: 0.2 },
    vida: ['{A} propone cenar a las cinco de la tarde. {B} ya está poniendo la mesa y no sabe por qué.', '{A} dice «seguidme». Le siguen nueve personas. Iba al baño. {B} abría la fila.']
  },
  encantador: {
    nombre: 'Cae bien a todo el mundo',
    descripcion: 'Hasta la máquina de café le da dos.',
    opuesta: 'borde',
    efectos: { amistad: 0.5 },
    vida: [
      '{A} conoce el nombre de la madre de {B}, su postre favorito y su número de pie. Nunca se lo ha preguntado: surgió.',
      '{B} estaba de mal humor. {A} pasa por su lado. {B} ya no se acuerda de por qué.'
    ]
  },
  borde: {
    nombre: 'Borde sin querer',
    descripcion: 'No es lo que dice. Bueno, también.',
    opuesta: 'encantador',
    efectos: { amistad: -0.4 },
    descarta: ['Una invitación encantadora', 'La víctima guardaba la invitación: cariñosa, educada, con posdata. Alguien que es borde sin querer no escribe eso ni con ayuda.'],
    vida: [
      '«Hoy tienes mejor cara», le dice {A} a {B}. «Ayer parecías un cuadro. Un bodegón». Lo decía con cariño.',
      '{A} ensaya con {B} cómo dar los buenos días. Van por el intento doce y sigue sonando a desahucio.'
    ]
  },
  escurridizo: {
    nombre: 'Escurridiz{o|a|e}',
    descripcion: 'Estaba aquí hace un segundo.',
    efectos: { victima: 0.45 },
    descarta: ['Se dejó ver', 'Tres cámaras, dos pisadas y una puerta abierta. Se escapó haciendo muchísimo ruido. Alguien escurridizo no deja ni la sombra.'],
    vida: ['{B} entra en un cuarto detrás de {A}. El cuarto está vacío. {A} le saluda desde el pasillo.', 'Toca fregar. {A} estaba en la silla. Ahora en la silla hay un jersey. {B} friega.']
  },
  sangreFria: {
    nombre: 'Sangre fría',
    descripcion: 'El incendio, para después del café.',
    opuesta: 'aprensivo',
    efectos: { matar: 1.4, pistas: 1.3 },
    vida: ['Se cae media estantería junto a {A}. {A} pasa la página. {B} grita por l{AB:os|as|es} dos.', '{B} ve una sombra y chilla. {A} le pregunta a la sombra si quiere algo de la cocina.']
  },
  aprensivo: {
    nombre: 'Aprensiv{o|a|e}',
    descripcion: 'Ve una gota de sangre y pide una silla.',
    opuesta: 'sangreFria',
    efectos: { matar: 0.55 },
    descarta: ['Se quedó a ordenar', 'Quien lo hizo se quedó un buen rato junto al cuerpo, ordenando la habitación. Alguien aprensivo se habría caído redondo en la puerta.'],
    vida: ['{B} se hace un corte con un folio. Hay que tumbar a {A}.', '{A} pela un tomate con los ojos cerrados. {B} le canta por si ayuda.']
  },
  suertudo: {
    nombre: 'Con suerte',
    descripcion: 'Se cae y encuentra dinero.',
    opuesta: 'gafe',
    efectos: { suerte: true },
    vida: [
      '{A} tropieza y un ladrillo cae justo donde estaba. {A} se agacha: hay una moneda. {B} se pone el casco.',
      '{B} lleva tres días con la máquina de gancho. {A} se apoya en ella. Salen dos peluches.'
    ]
  },
  gafe: {
    nombre: 'Gafe',
    descripcion: 'La tostada, siempre por el otro lado.',
    opuesta: 'suertudo',
    efectos: { victima: 1.15, sospecha: 2 },
    descarta: ['Todo a la primera', 'La cerradura cedió al primer intento, la luz se fue justo entonces y nadie pasó por allí. A alguien gafe no le sale así ni en sueños.'],
    vida: ['{A} dice «qué tranquilidad». {B} mira al techo. El techo gotea. Encima de {A}.', '{A} se sienta en la única silla rota. {B} se la cambia. Ahora la rota es la otra.']
  },
  memorion: {
    nombre: 'Memoria de elefante',
    descripcion: 'Sabe qué cenaste hace nueve martes.',
    opuesta: 'olvidadizo',
    efectos: { pistas: 1.7 },
    investiga: ['Palabra por palabra', '{A} repite de memoria todo lo que dijo {L} anoche y a qué hora. No queda ni un hueco de cinco minutos.'],
    vida: [
      '«Eso lo dijiste el día dos, con la boca llena», le recuerda {A} a {B}. {B} no lo recordaba. Era verdad.',
      '{A} recita la lista de la clase al revés para que {B} se duerma. {B} se la ha aprendido.'
    ]
  },
  olvidadizo: {
    nombre: 'Olvidadiz{o|a|e}',
    descripcion: 'Te va a contar algo. Iba. ¿El qué?',
    opuesta: 'memorion',
    efectos: { pistas: 0.6 },
    descarta: ['Semanas de plan', 'En la escena hay un plan escrito con tres semanas de pasos, horas y turnos, cumplido al pie de la letra. Alguien olvidadizo no pasa del segundo día.'],
    vida: [
      '{A} le presenta a {B} a una persona encantadora. Es {B}. Se cayeron igual de bien la otra vez.',
      '{A} escribe en su mano «decírselo a {B}». {B} espera tres días. {A} se ha lavado las manos.'
    ]
  },
  buenOido: {
    nombre: 'Buen oído',
    descripcion: 'Oye una galleta a dos plantas.',
    efectos: { pistas: 1.5 },
    investiga: ['Lo que se oyó', '{A} estuvo en vela. «A esa hora, {L} estaba sonándose la nariz. En su cuarto. Once veces».'],
    vida: ['{B} abre un caramelo muy despacio en el baño. «¿Me das uno?», dice {A} desde el patio.', '{A} sabe quién viene por cómo arrastra los pies. «Es {B}. Y viene con pena».']
  },
  logico: {
    nombre: 'Ata cabos',
    descripcion: 'Dos y dos son cuatro. Y un culpable.',
    efectos: { pistas: 1.9 },
    investiga: ['Por eliminación', '{A} dibuja tres flechas en una servilleta. «Si {L} hubiera sido, tendría que haber estado aquí y allí. Y allí hay testigos».'],
    descarta: ['Un plan sin pies ni cabeza', 'Movieron el reloj hacia atrás, dejaron la nota fuera del sobre y cerraron una puerta sin pared. Alguien que ata cabos no se contradice tanto.'],
    vida: [
      '{A} deduce que {B} ha llorado, ha comido queso y va a pedirle un favor. Acierta las tres.',
      '{B} pierde un pendiente. {A} hace cuatro preguntas y abre el cajón de los calcetines. Ahí está.'
    ]
  },
  pacificador: {
    nombre: 'Pone paz',
    descripcion: 'Separa peleas con un bocadillo.',
    efectos: { calma: 0.6, matar: 0.8 },
    vida: ['Hay bronca en el comedor. {A} se sienta en medio y parte una tarta. {B} ya no sabe de qué iba.', '{A} hace que {B} escriba lo que le molesta y lo lea en alto. Era el hilo musical.']
  },
  forzudo: {
    nombre: 'Muy fuerte',
    descripcion: 'Abre botes. Y puertas. Y puertas sin querer.',
    efectos: { victima: 0.65, sospecha: 1.3 },
    descarta: ['Lo movió con un carrito', 'Arrastraron un mueble de veinte kilos con un carrito, dos cuerdas y muchas paradas. Alguien muy fuerte lo habría levantado con una mano.'],
    vida: ['{B} no puede abrir el bote. {A} lo abre. Ahora {B} no puede cerrarlo, porque ya no hay bote.', '{A} abraza a {B}. Algo cruje. «Era la espalda», dice {B}. «Gracias».']
  }
};

// Escenas de «el talento no lo es todo». {T} es el talento de {A}, en minúscula.
Contenido.noTodoEsTalento = [
  'Que {A} sea {T} no quiere decir que sepa freír un huevo. {B} abre la ventana. No hay ventana.',
  '{A} ({T}) lleva diez minutos empujando una puerta. {B} le señala el cartel: «tirar».',
  '{B} esperaba que alguien así no leyera. {A}, {T}, le presta tres libros y le cuenta cuál le hizo llorar.',
  '{A} resuelve de cabeza la cuenta que se le atascaba a {B}. «¿No eras {T}?». «Y antes tenía una frutería».',
  'Todo el mundo da por hecho que {A} sabe de todo. {A} es {T}. Lo demás lo lleva regular, y hoy le ha tocado coser.',
  '{B} le pide a {A} que haga algo de lo suyo. «Hoy no», dice {A}. «Hoy solo quiero jugar al parchís». Pierde. Encantad{A:o|a|e}.',
  '{A} se presenta siempre como {T}. A {B} le cuenta lo otro: que quería ser cartero y que aún le da rabia.',
  '{A} ha escrito una carta preciosa. {B} no se esperaba esa letra, ni esas palabras, ni que fuera para la cocinera que no existe.',
  '{B} tiene miedo del examen. {A}, {T}, se sienta a explicarle quebrados con una pizza imaginaria. Lo entiende a la primera.',
  '{A} puede con lo suyo y con nada más: se ha perdido otra vez camino del baño. {B} le dibuja flechas.',
  '«¿Cómo puedes ser {T} y no saber atarte una corbata?», pregunta {B}. {A} se lo pregunta cada mañana.',
  '{A} se pasa la tarde arreglando una radio por gusto. Nadie lo sabía. {B} se sienta a pasarle tornillos.',
  '{A} baila fatal, cocina peor y escucha como nadie. {B} ya ha venido tres veces esta semana.',
  '{B} le gana a {A} justo en lo suyo. Una vez. {A} pide que se lo cuente a todo el mundo, de lo bonito que ha sido.'
];
