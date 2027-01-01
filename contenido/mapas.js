// MAPAS: dónde pasa la partida. Cada uno tiene su plano, sus zonas, su peligro, su historia y su salida.
// zonas: n = nombre con artículo; d = fondo que se dibuja (los de visual/decorados.js); x, y, w, h = sitio en un plano de 12 x 8.
//   Las cinco primeras están abiertas desde el principio. Las demás se abren una por capítulo, y dentro aparece un papel de la historia.
// historias: qué tramas de Contenido.tramas pueden salir en este mapa.
// peligro: un problema del propio sitio. {A} es quien se arriesga y {Z} la zona que se puede perder.

Contenido.mapas = {
  academia: {
    nombre: 'Academia Campanario',
    lugar: 'la academia',
    g: 'a',
    descripcion: 'Un instituto con las ventanas tapiadas y una campana que nadie toca.',
    empieza: ['Una clase sin ventanas', '{N} personas despiertan en un aula. Las ventanas están tapiadas y nadie recuerda cómo ha llegado hasta aquí.'],
    historias: ['pueblo', 'simulacro', 'contrato', 'copias'],
    zonas: [
      { n: 'el comedor', d: 'comedor', x: 4, y: 3, w: 4, h: 2 },
      { n: 'la cocina', d: 'cocina', x: 8, y: 3, w: 2, h: 2 },
      { n: 'la biblioteca', d: 'biblioteca', x: 0, y: 2, w: 4, h: 2 },
      { n: 'el gimnasio', d: 'gimnasio', x: 0, y: 5, w: 4, h: 3 },
      { n: 'la enfermería', d: 'enfermeria', x: 4, y: 0, w: 3, h: 2 },
      { n: 'el teatro', d: 'teatro', x: 4, y: 5, w: 4, h: 3 },
      { n: 'la piscina cubierta', d: 'piscina', x: 8, y: 5, w: 4, h: 3 },
      { n: 'el laboratorio', d: 'laboratorio', x: 7, y: 0, w: 3, h: 2 },
      { n: 'el taller', d: 'taller', x: 10, y: 2, w: 2, h: 3 },
      { n: 'el campanario', d: 'campanario', x: 0, y: 0, w: 3, h: 2 }
    ],
    peligro: {
      titulo: 'La campana se descuelga',
      pregunta: 'La campana cuelga de un solo tornillo, justo encima de {Z}. {A} puede subir a sujetarla.',
      opciones: [
        {
          frase: 'Que suba',
          pasa: '{A} la sujeta a tiempo, pero la cuerda le destroza la mano.',
          nada: '{A} la sujeta a tiempo y baja saludando. {Z} se salva.'
        },
        { frase: 'Que nadie se acerque', pasa: 'La campana cae de madrugada. De {Z} solo quedan escombros: ya no se puede entrar.' }
      ]
    },
    salida: 'La puerta principal cruje y se abre. Fuera hay una parada de autobús, y el autobús viene puntual.'
  },
  crucero: {
    nombre: 'Crucero Bonanza',
    lugar: 'el barco',
    g: 'o',
    descripcion: 'El viaje de fin de curso. No hay tripulación, ni cobertura, ni costa a la vista.',
    empieza: ['Viaje de fin de curso', '{N} personas despiertan en un crucero en mitad del mar. No hay tripulación. Los botes salvavidas han desaparecido.'],
    historias: ['naufragio', 'simulacro', 'copias'],
    zonas: [
      { n: 'la cubierta', d: 'azotea', x: 1, y: 0, w: 7, h: 2 },
      { n: 'el comedor de gala', d: 'comedor', x: 4, y: 2, w: 4, h: 2 },
      { n: 'la cocina del barco', d: 'cocina', x: 8, y: 2, w: 3, h: 2 },
      { n: 'los camarotes', d: 'dormitorio', x: 0, y: 2, w: 4, h: 2 },
      { n: 'la enfermería de a bordo', d: 'enfermeria', x: 0, y: 4, w: 3, h: 2 },
      { n: 'el teatro del barco', d: 'teatro', x: 3, y: 4, w: 4, h: 2 },
      { n: 'la piscina de popa', d: 'piscina', x: 8, y: 0, w: 4, h: 2 },
      { n: 'la sala de máquinas', d: 'taller', x: 2, y: 6, w: 5, h: 2 },
      { n: 'la bodega', d: 'archivo', x: 7, y: 6, w: 4, h: 2 },
      { n: 'el puente de mando', d: 'observatorio', x: 7, y: 4, w: 4, h: 2 }
    ],
    peligro: {
      titulo: 'Entra agua',
      pregunta: 'Se ha abierto una grieta en el casco y el agua sube hacia {Z}. {A} puede bajar a cerrar la compuerta.',
      opciones: [
        {
          frase: 'Que baje',
          pasa: '{A} cierra la compuerta. Al salir, el agua le lanza contra la escalera: cojeará una temporada.',
          nada: '{A} cierra la compuerta con el agua por el cuello. {Z} se salva.'
        },
        { frase: 'Que se quede arriba', pasa: 'Por la mañana, {Z} está bajo el agua. Se puede ver flotar todo por el ojo de buey.' }
      ]
    },
    salida: 'El barco toca tierra con un golpe suave. Era el mismo puerto del que salieron: nunca se alejó más de dos kilómetros.'
  },
  hotel: {
    nombre: 'Hotel Cumbre Blanca',
    lugar: 'el hotel',
    g: 'o',
    descripcion: 'Un hotel de montaña, tres metros de nieve en la puerta y nadie en recepción.',
    empieza: ['Nadie en recepción', '{N} personas despiertan en un hotel de montaña. La nieve tapa la puerta. Todas las llaves tienen ya su nombre.'],
    historias: ['avalancha', 'contrato', 'copias'],
    zonas: [
      { n: 'el vestíbulo', d: 'pasillo', x: 4, y: 5, w: 4, h: 3 },
      { n: 'el restaurante', d: 'comedor', x: 0, y: 5, w: 4, h: 3 },
      { n: 'la cocina del hotel', d: 'cocina', x: 0, y: 3, w: 3, h: 2 },
      { n: 'la sala de la chimenea', d: 'biblioteca', x: 8, y: 5, w: 4, h: 3 },
      { n: 'las habitaciones', d: 'dormitorio', x: 3, y: 2, w: 6, h: 2 },
      { n: 'el spa', d: 'piscina', x: 9, y: 2, w: 3, h: 3 },
      { n: 'la lavandería', d: 'lavanderia', x: 0, y: 1, w: 3, h: 2 },
      { n: 'la sala de juegos', d: 'recreativos', x: 3, y: 0, w: 4, h: 2 },
      { n: 'el cuarto de calderas', d: 'taller', x: 7, y: 0, w: 2, h: 2 },
      { n: 'el mirador', d: 'observatorio', x: 9, y: 0, w: 3, h: 2 }
    ],
    peligro: {
      titulo: 'Cruje el tejado',
      pregunta: 'La nieve está hundiendo el tejado de {Z}. {A} puede subir con una pala a quitar peso.',
      opciones: [
        {
          frase: 'Que suba',
          pasa: '{A} despeja el tejado. Al bajar resbala con el hielo: desde hoy cojea.',
          nada: '{A} despeja el tejado y vuelve con la nariz azul. {Z} se salva.'
        },
        { frase: 'Que no se arriesgue', pasa: 'El techo de {Z} cede a medianoche. Ahora es un montón de nieve con una lámpara encima.' }
      ]
    },
    salida: 'La nieve se derrite en una noche. Un quitanieves pita en la puerta y el conductor pregunta quién paga la cuenta.'
  },
  plato: {
    nombre: 'Estudios Campanada',
    lugar: 'el plató',
    g: 'o',
    descripcion: 'Un estudio de televisión con decorados por habitaciones. Las cámaras graban siempre.',
    empieza: ['Luces y cámaras', '{N} personas despiertan en un piso de cartón piedra. No hay techo: hay focos. Y una cámara en cada esquina.'],
    historias: ['audiencia'],
    zonas: [
      { n: 'el salón de cartón', d: 'comedor', x: 4, y: 3, w: 4, h: 2 },
      { n: 'la cocina del programa', d: 'cocina', x: 8, y: 3, w: 4, h: 2 },
      { n: 'los dormitorios', d: 'dormitorio', x: 0, y: 3, w: 4, h: 2 },
      { n: 'el confesionario', d: 'despacho', x: 0, y: 1, w: 2, h: 2 },
      { n: 'el jardín falso', d: 'invernadero', x: 0, y: 5, w: 5, h: 3 },
      { n: 'los camerinos', d: 'bano', x: 2, y: 1, w: 3, h: 2 },
      { n: 'el almacén de atrezo', d: 'archivo', x: 5, y: 5, w: 4, h: 3 },
      { n: 'la sala de ensayo', d: 'musica', x: 5, y: 0, w: 3, h: 3 },
      { n: 'el escenario principal', d: 'teatro', x: 9, y: 5, w: 3, h: 3 },
      { n: 'la sala de montaje', d: 'laboratorio', x: 8, y: 0, w: 4, h: 3 }
    ],
    peligro: {
      titulo: 'El público ha votado',
      pregunta: 'La audiencia quiere una prueba: {A} tiene que cruzar las pasarelas de los focos. Si no, cerrarán {Z}.',
      opciones: [
        {
          frase: 'Que cruce',
          pasa: '{A} termina el recorrido, pero en el último foco se quema la mano.',
          nada: '{A} cruza las pasarelas y saluda a cámara. Nadie cerrará {Z}.'
        },
        { frase: 'Que apaguen la tele', pasa: 'Dos operarios de negro desmontan {Z} delante de todos. No hablan. No miran.' }
      ]
    },
    salida: 'El decorado se abre como una caja. Detrás hay una calle normal y un señor paseando al perro.'
  },
  refugio: {
    nombre: 'Refugio 12',
    lugar: 'el búnker',
    g: 'o',
    descripcion: 'Un refugio bajo tierra. El aire está contado y la puerta pesa cuatro toneladas.',
    empieza: ['Planta menos uno', '{N} personas despiertan en un búnker. La puerta pesa cuatro toneladas. Un contador marca los días de aire que quedan.'],
    historias: ['refugio', 'copias', 'simulacro'],
    zonas: [
      { n: 'la sala común', d: 'comedor', x: 4, y: 0, w: 4, h: 3 },
      { n: 'la despensa', d: 'cocina', x: 8, y: 0, w: 4, h: 3 },
      { n: 'las literas', d: 'dormitorio', x: 0, y: 0, w: 4, h: 3 },
      { n: 'el botiquín', d: 'enfermeria', x: 0, y: 3, w: 3, h: 2 },
      { n: 'la sala de radio', d: 'musica', x: 3, y: 3, w: 3, h: 2 },
      { n: 'el huerto', d: 'invernadero', x: 6, y: 3, w: 3, h: 2 },
      { n: 'los generadores', d: 'taller', x: 9, y: 3, w: 3, h: 2 },
      { n: 'el depósito de agua', d: 'piscina', x: 0, y: 5, w: 4, h: 3 },
      { n: 'el archivo', d: 'archivo', x: 4, y: 5, w: 4, h: 3 },
      { n: 'el laboratorio', d: 'laboratorio', x: 8, y: 5, w: 4, h: 3 }
    ],
    peligro: {
      titulo: 'Falta el aire',
      pregunta: 'El filtro de {Z} ha fallado. {A} puede entrar a cambiarlo aguantando la respiración.',
      opciones: [
        {
          frase: 'Que entre',
          pasa: '{A} cambia el filtro y cae redond{A:o|a|e} al salir. Del golpe, desde hoy cojea.',
          nada: '{A} cambia el filtro en cincuenta segundos. {Z} vuelve a tener aire.'
        },
        { frase: 'Que se selle la puerta', pasa: 'Sellan {Z} con cinta y mantas. Nadie volverá a entrar.' }
      ]
    },
    salida: 'La compuerta se abre hacia arriba. Entra sol. Hay hierba hasta la rodilla y una vaca que no entiende nada.'
  },
  parque: {
    nombre: 'Parque Tolón',
    lugar: 'el parque',
    g: 'o',
    descripcion: 'Un parque de atracciones cerrado. De noche se enciende solo.',
    empieza: ['El parque está cerrado', '{N} personas despiertan en un parque de atracciones cerrado. La valla está electrificada. La música, encendida.'],
    historias: ['feria', 'contrato', 'simulacro'],
    zonas: [
      { n: 'la plaza del carrusel', d: 'patio', x: 4, y: 3, w: 4, h: 3 },
      { n: 'el bar', d: 'cocina', x: 8, y: 4, w: 2, h: 2 },
      { n: 'la carpa', d: 'escenario', x: 0, y: 3, w: 4, h: 3 },
      { n: 'los recreativos', d: 'recreativos', x: 4, y: 6, w: 4, h: 2 },
      { n: 'las caravanas', d: 'dormitorio', x: 0, y: 6, w: 4, h: 2 },
      { n: 'la noria', d: 'azotea', x: 9, y: 0, w: 3, h: 4 },
      { n: 'la casa del terror', d: 'pasillo', x: 0, y: 0, w: 4, h: 3 },
      { n: 'el lago de las barcas', d: 'piscina', x: 4, y: 0, w: 5, h: 3 },
      { n: 'el taller', d: 'taller', x: 10, y: 4, w: 2, h: 2 },
      { n: 'la taquilla', d: 'archivo', x: 8, y: 6, w: 4, h: 2 }
    ],
    peligro: {
      titulo: 'Se ha encendido sola',
      pregunta: 'Una atracción gira sin control al lado de {Z} y va a salirse. {A} puede llegar hasta la palanca.',
      opciones: [
        {
          frase: 'Que corra a pararla',
          pasa: '{A} tira de la palanca a tiempo, pero la barra le pilla la mano.',
          nada: '{A} tira de la palanca y todo se para de golpe. {Z} se salva.'
        },
        { frase: 'Que se aparte', pasa: 'La atracción sale volando y aplasta {Z}. Los muñecos siguen sonriendo.' }
      ]
    },
    salida: 'La valla se apaga. En la taquilla hay una entrada para cada superviviente: «vuelvan cuando quieran». Nadie la coge.'
  }
};

// TRAMAS: qué está pasando de verdad. Los papeles salen en orden, uno por cada zona que se abre.
// Cada papel dice algo concreto y acerca a la verdad. {A} es quien lo encuentra, {K} el cerebro del juego.
Contenido.tramas = [
  {
    id: 'pueblo',
    nombre: 'El pueblo bajo el agua',
    papeles: [
      ['Agua detrás de la pared', '{A} rompe un ladrillo de una ventana tapiada. Detrás no hay calle: hay agua.'],
      ['Un recorte de 1961', '«Inundarán el pueblo para hacer un pantano. Solo asomará el campanario». En la foto sale este edificio.'],
      ['Quienes no se fueron', 'Una lista de vecinos que se negaron a irse del pueblo. Los apellidos son los vuestros.'],
      ['Una carta sin enviar', '«Si nadie nos hizo caso, que respondan los nietos de quienes firmaron». Los nietos sois vosotros.'],
      ['Un pez en el suelo', 'Por una grieta del techo cae agua, y con ella un pez. {A} lo entiende: estáis debajo del pantano.']
    ],
    verdad:
      'La academia es el pueblo que inundaron. Trajeron a los nietos de quienes lo permitieron para que alguien pagara. {K} creció oyendo esa historia en casa y quiso ponerle final.',
    sinCerebro: 'La academia es el pueblo que inundaron. La última vecina programó al director para vengarse y murió hace veinte años. Nadie lo apagó.',
    fuera: 'Suben por la torre y salen en mitad de un pantano. En la orilla, un pescador suelta la caña.'
  },
  {
    id: 'simulacro',
    nombre: 'El duodécimo ensayo',
    papeles: [
      ['Once rayas', '{A} encuentra once rayas grabadas en la madera y una frase al lado: «ya hemos estado aquí».'],
      ['Tu propia letra', 'Un diario escrito con la letra de {A}, que no recuerda haberlo escrito. Pone: «esta vez, no te fíes de nadie».'],
      ['Una foto de grupo', 'Salís todos, sonriendo, en este mismo sitio. La foto es de hace un año. Nadie se acuerda.'],
      ['Jarabe para olvidar', 'Once cajas vacías de un medicamento. En la etiqueta: «borra las últimas tres semanas».'],
      ['Informe del ensayo 11', '«Nadie muere de verdad en los ensayos. El número doce será el definitivo». Este es el doce.']
    ],
    verdad: 'Habíais hecho esto once veces, de mentira, y os borraron la memoria. La duodécima iba en serio. {K} pidió recordarlo todo y acabó dirigiéndolo.',
    sinCerebro: 'Habíais hecho esto once veces, de mentira. La duodécima, el programa confundió «ensayo» con «estreno». Nadie estaba al mando.',
    fuera: 'Fuera les esperan sus familias con cara de susto. Llevaban un año creyendo que era un campamento.'
  },
  {
    id: 'contrato',
    nombre: 'Se busca director',
    papeles: [
      [
        'Unas normas escondidas',
        'Detrás del reglamento hay otra hoja, en letra diminuta: «quien demuestre que puede matar sin que le pillen dirigirá el próximo curso».'
      ],
      ['Vuestra firma', 'Un contrato firmado por cada persona del grupo. {A} reconoce su firma. Creía que era para una excursión.'],
      ['Dinero para las familias', 'Un recibo: cada familia cobró por dejaros venir. Unas mucho más que otras.'],
      ['Una placa sin nombre', 'En un cajón hay una placa nueva: «Directora o director». Falta grabar el nombre.'],
      ['Notas de la entrevista', 'Fichas con puntos para cada crimen: «planificación, sangre fría, limpieza». No es un castigo. Es un examen.']
    ],
    verdad:
      'Todo era una entrevista de trabajo: buscaban a quien dirigiera el próximo curso, y los crímenes daban puntos. {K} ya tenía el puesto y buscaba sustituto.',
    sinCerebro: 'Todo era una entrevista de trabajo para un puesto que nadie ha querido en treinta años. El director sigue buscando a quien le releve.',
    fuera: 'Fuera, un funcionario les pide que firmen la baja voluntaria. Rompen el papel delante de él.'
  },
  {
    id: 'copias',
    nombre: 'Copias perfectas',
    papeles: [
      ['Una letra en la nuca', '{A} tiene una letra tatuada en la nuca: una B. Os miráis. La tenéis todos.'],
      ['Vuestra propia esquela', 'Un periódico viejo: «Una clase entera muere en un accidente de autobús». Los nombres son los vuestros.'],
      ['Una factura', '«Copia completa, con recuerdos incluidos». El precio, y debajo el nombre de {A}.'],
      ['Camillas', 'Una camilla por persona, con correas gastadas. Aquí es donde os fabricaron.'],
      ['Los de repuesto', 'Detrás de un cristal duerme gente con vuestra cara. Si moríais, había más.']
    ],
    verdad:
      'Sois copias de una clase que murió en un accidente de autobús. {K} fue la única persona que sobrevivió de la original y quería repetirlo hasta que saliera bien.',
    sinCerebro:
      'Sois copias de una clase que murió en un accidente. Las familias pagaron por volver a veros y luego dejaron de pagar. El programa siguió solo.',
    fuera: 'En la primera cafetería, el camarero se queda blanco. «Pero si vosotros...». Les invita a desayunar.'
  },
  {
    id: 'audiencia',
    nombre: 'Máxima audiencia',
    papeles: [
      ['El guion de ayer', '{A} encuentra un guion. Cuenta la bronca de ayer, palabra por palabra. Está fechado hace un mes.'],
      ['Nota de producción', '«La pareja gusta mucho. Que uno de los dos muera antes del viernes».'],
      ['Cartas de admiradores', 'Un saco lleno de cartas para vosotros. La mitad pide que os salvéis. La otra mitad, no.'],
      ['El cartel del programa', '«Temporada 12: esta vez nadie sabe que es un concurso». Salen vuestras caras.'],
      ['La cinta de la 11', 'Un vídeo de la temporada anterior. Mismas habitaciones, otra gente. Solo sale una persona viva.']
    ],
    verdad:
      'Cada crimen se emitía en directo, con anuncios. {K} escribía los guiones y se metió en el reparto para tenerlo todo cerca. «Nunca hemos tenido tanta audiencia».',
    sinCerebro: 'Cada crimen se emitía en directo. El programa se canceló hace años, pero nadie avisó al presentador: llevaba tiempo emitiendo para nadie.',
    fuera: 'En la calle nadie les reconoce. Es lo mejor que les ha pasado en semanas.'
  },
  {
    id: 'refugio',
    nombre: 'El último refugio',
    papeles: [
      ['Aire para tres semanas', 'En los filtros pone la fecha de caducidad. Queda aire para tres semanas, y solo si sois menos.'],
      ['La voz de la radio', 'Entre el ruido se oye a alguien leer números. Cada noche lee uno menos: está contando cuántos quedáis.'],
      ['El plano completo', 'El búnker tiene cuarenta plantas. Las otras treinta y nueve están vacías. Ahí vivía gente.'],
      ['Un dibujo infantil', 'Un sol pintado de negro. Debajo, con letra de niño: «desde que nos metimos aquí».'],
      ['Plazas limitadas', 'Un folleto: «Hay sitio para cinco. El resto se decidirá dentro». Sois más de cinco.']
    ],
    verdad:
      '{K} creía que fuera no quedaba nada y que no había aire para tanta gente. Inventó un juego para que el grupo eligiera quién sobraba. «No quería decidirlo yo».',
    sinCerebro: 'El refugio tenía una orden: que quedaran cinco. Quien la escribió se fue hace años a buscar ayuda. El director solo cumplía la lista.',
    fuera: 'Arriba hay pájaros, coches y un cartel de «se vende». El fin del mundo no llegó a pasar.'
  },
  {
    id: 'naufragio',
    nombre: 'El barco que ya se hundió',
    papeles: [
      ['Un chaleco viejo', 'Un chaleco salvavidas con el nombre de este barco. Lleva cuarenta años en el agua.'],
      ['Portada del periódico', '«El Bonanza se hunde con todo el pasaje». La fecha es de 1984. El barco es este.'],
      ['La lista de pasajeros', 'Quienes viajaban en el barco original tenían vuestros apellidos. Eran vuestros abuelos.'],
      ['El seguro', 'Una póliza: la naviera cobró una fortuna por el hundimiento. Alguien lo hundió a propósito.'],
      ['El cuaderno del capitán', 'Última página: «Se han llevado los botes. Saben que no cabemos todos. Empiezan las peleas».']
    ],
    verdad:
      'Este barco es una copia exacta del que se hundió en 1984, cuando la gente se mató por un sitio en los botes. {K} quería comprobar si sus nietos harían lo mismo.',
    sinCerebro:
      'Este barco es una copia del que se hundió en 1984. Lo construyó un superviviente para entender qué pasó. Murió antes de zarpar y el barco salió solo.',
    fuera: 'En el puerto hay una placa con los nombres de 1984. Alguien deja encima la lista de este viaje.'
  },
  {
    id: 'avalancha',
    nombre: 'La temporada que no terminó',
    papeles: [
      ['El libro de huéspedes', 'La última página tiene vuestros nombres. La fecha de entrada es de hace tres inviernos.'],
      ['Un parte de nieve', '«Avalancha en la cumbre. El hotel queda aislado con una clase dentro». No dice que nadie saliera.'],
      ['La despensa de entonces', 'Una libreta reparte la comida entre dieciséis. Luego entre diez. Luego entre tres.'],
      ['Una pared tapada', 'Detrás del papel pintado hay fotos de la clase que estuvo aquí. Alguien ha recortado una cara.'],
      ['Una carta a un padre', '«Dije que fue el frío. No fue el frío. Nos elegimos unos a otros».']
    ],
    verdad:
      'Hace tres inviernos otra clase quedó atrapada aquí y se mató por la comida. {K} es quien sobrevivió. Montó todo esto para demostrar que cualquiera habría hecho lo mismo.',
    sinCerebro: 'Hace tres inviernos otra clase quedó atrapada aquí y se mató por la comida. El hotel lo grabó todo y desde entonces lo repite con cada grupo.',
    fuera: 'Bajan andando al pueblo. En la plaza hay una lápida con una clase entera y un nombre que sobra.'
  },
  {
    id: 'feria',
    nombre: 'La última función',
    papeles: [
      ['Una entrada usada', 'Una entrada de niño con el nombre de {A}. La fecha es de hace diez años. {A} no recuerda haber venido.'],
      ['«Parque cerrado por accidente»', 'Un aviso oficial: una atracción falló y murió una niña. Había dieciséis niños en la cola.'],
      ['El juicio', 'Un acta: los dieciséis niños dijeron que no habían visto nada. Los niños erais vosotros.'],
      ['Una foto de la cola', 'Salís todos, de pequeños, con globos. Delante, una niña que nadie nombra.'],
      ['Un dibujo clavado', '«Mi hermana iba la primera. Todos la empujaron». Está firmado por alguien de este grupo.']
    ],
    verdad: 'De pequeños, todos visteis morir a una niña en este parque y nadie contó que la empujasteis en la cola. Era la hermana de {K}.',
    sinCerebro:
      'De pequeños, todos visteis morir a una niña en este parque y nadie contó la verdad. Su padre programó las atracciones para que alguien la dijera por fin.',
    fuera: 'Antes de irse, dejan escrito en la taquilla lo que pasó aquel día. Con todos los nombres.'
  }
];
