// DECISIONES: una por capítulo. La tomas tú o, si solo miras, la persona protagonista.
// Huecos: {A}, {B}, {C} son personas; {T} es un texto. Género: {A:o|a|e}.
// Cada opción: frase (lo que se elige) y pasa (lo que ocurre). Lo que cambia en la partida está en motor/7-decisiones.js.

Contenido.decisiones = {
  aviso: {
    titulo: 'Un mal presentimiento',
    pregunta: '{A} no se quita de la cabeza que a {B} le va a pasar algo esta noche. ¿Hace algo o lo deja estar?',
    opciones: [
      {
        frase: 'Que {B} duerma en su cuarto',
        pasa: '{B} arrastra el colchón hasta el cuarto de {A}. A las tres, alguien prueba el pomo. Luego, pasos que se alejan.',
        nada: '{B} arrastra el colchón hasta el cuarto de {A}. No pasa nada en toda la noche. Al menos, no en ese cuarto.'
      },
      {
        frase: 'Que no le meta miedo',
        pasa: '{A} se calla y se queda escuchando el pasillo hasta que amanece.'
      }
    ]
  },
  secreto: {
    titulo: 'Una cena para contarlo',
    pregunta: '{A} ha descubierto lo que esconde {B}. Tiene a toda la clase delante y el postre sin servir.',
    opciones: [
      {
        frase: 'Que lo cuente',
        pasa: '{A} lo suelta todo. {B} recoge su plato y cena en el pasillo. Desde hoy, hay quien cierra la puerta cuando pasa.'
      },
      {
        frase: 'Que se lo guarde',
        pasa: '{A} pide el flan y no dice nada. {B}, que lo había visto todo, le deja media galleta en la almohada. Le debe una.'
      }
    ]
  },
  paz: {
    titulo: 'Tres folios de disculpa',
    pregunta: '{A} quiere hacer las paces con {B}. Lo ha escrito todo. Le sudan las manos.',
    opciones: [
      {
        frase: 'Que se los dé hoy',
        pasa: '{B} los lee enteros, corrige una falta y le hace sitio en la mesa.',
        nada: '{B} los lee en voz alta, con vocecita, delante de todo el comedor.'
      },
      {
        frase: 'Que espere a mañana',
        pasa: '{A} dobla los folios y se los guarda. Mañana, seguro.'
      }
    ],
    pendiente: 'En el bolsillo de {A} siguen los tres folios para {B}. Iban a ser para mañana.'
  },
  flechazo: {
    titulo: 'Lo que no se dice',
    pregunta: '{A} está colad{A:o|a|e} por {B}. {B} está con {C}. {A} ya no puede más.',
    opciones: [
      {
        frase: 'Que se lo diga',
        pasa: '{B} tarda mucho en contestar. Esa noche, {C} duerme en otro cuarto.'
      },
      {
        frase: 'Que se lo trague',
        pasa: '{A} les desea suerte. Luego se pasa una hora fregando el mismo plato, sin dejar de mirar a {C}.'
      }
    ]
  },
  cerradura: {
    titulo: 'Una sola cerradura buena',
    pregunta: 'Solo hay un cuarto que cierre de verdad. Lo quieren {A} y {B}, y solo cabe una cama.',
    opciones: [
      { frase: 'Para {A}', pasa: '{A} echa la llave dos veces. {B} se va al cuarto del pestillo roto y no da las buenas noches.' },
      { frase: 'Para {B}', pasa: '{B} echa la llave dos veces. {A} se va al cuarto del pestillo roto y no da las buenas noches.' }
    ]
  },
  trato: {
    titulo: 'Campano hace una oferta',
    pregunta: 'Una pista sobre el cerebro del juego. El precio: que {A} baje descalz{A:o|a|e} a buscarla al foso de los cristales.',
    opciones: [
      { frase: 'Que baje', pasa: '{A} baja, sube cojeando y tira el papel encima de la mesa. «Más vale que sirva».' },
      { frase: 'Que ni se le ocurra', pasa: 'Campano se come la pista. Literalmente. {B} le pone a {A} unos calcetines, por si acaso.' }
    ]
  },
  cuchillo: {
    titulo: 'Un cuchillo para la fruta',
    pregunta: 'Fue {B} quien señaló a {C} en el juicio. {A} no lo ha olvidado, y acaba de pedir un cuchillo «para la fruta».',
    opciones: [
      { frase: 'Que alguien se lo quite', pasa: '{A} lo suelta sin pelear. Llora por fin, y en el hombro menos pensado: el de {B}.' },
      { frase: 'Que coma en paz', pasa: '{A} pela una manzana entera, en una sola tira, sin apartar los ojos de {B}.' }
    ]
  },
  ventana: {
    titulo: 'La ventana del baño',
    pregunta: '{A} y {B} creen que la ventana del baño se abre. Quieren probar esta noche.',
    opciones: [
      {
        frase: 'Que lo intenten',
        pasa: 'No se abre. Pero detrás del marco había un papel doblado, y lleva ahí mucho tiempo.',
        nada: 'El cristal estalla y {A} se abre la mano. {B} se la venda con su camiseta. Detrás de la ventana solo hay ladrillo.'
      },
      { frase: 'Que se queden', pasa: '{A} y {B} se pasan la noche contándose lo primero que harán fuera. Quedan en hacerlo junt{AB:os|as|es}.' }
    ]
  },
  registro: {
    titulo: 'Una sospecha sin pruebas',
    pregunta: '{A} jura que {B} le pasa información al director. No puede demostrarlo. Su cuarto está abierto.',
    opciones: [
      {
        frase: 'Que lo registre',
        pasa: '{A} levanta el colchón. Debajo hay un transmisor encendido.',
        nada: 'No hay nada. Solo una foto de {A} y {B} riéndose, pegada en la pared. {B} está en la puerta, mirándole.'
      },
      { frase: 'Que lo deje', pasa: '{A} cierra la puerta. A la mañana siguiente, {B} le ha guardado sitio en el desayuno.' }
    ]
  }
};

// MARCAS: lo que le queda a una persona para el resto de la partida. Se ve en su ficha.
// texto: lo que pone ({n} es el capítulo; {X}, otra persona). descarta: pista que la libra de un crimen, con {L}.
Contenido.marcas = {
  cojera: {
    texto: 'Cojea desde el capítulo {n}',
    descarta: ['Bajó corriendo', 'Quien mató bajó las escaleras de tres en tres. {L} cojea desde el capítulo {n}: necesita la barandilla hasta para subir una.']
  },
  mano: {
    texto: 'Lleva una mano vendada desde el capítulo {n}',
    descarta: ['A dos manos', 'Para hacer esto hacían falta las dos manos. {L} lleva una vendada desde el capítulo {n} y no puede ni abrir un bote.']
  },
  luz: {
    texto: 'Duerme con la luz encendida desde que no está {X}',
    descarta: ['Una luz que no se apagó', 'Desde que falta {X}, {L} duerme con la luz encendida. Anoche se vio su sombra en la cama hasta que amaneció.']
  },
  senal: { texto: 'Media clase no se fía desde el capítulo {n}' },
  deuda: { texto: 'Le debe una a {X}' },
  culpa: { texto: 'Pudo avisar a {X} y se calló' }
};

// SEÑALES: lo que se ve antes de un crimen, según el motivo de quien lo planea. También las dan personas inocentes con motivos parecidos.
// porque: cómo se llama ese motivo al acusar. ve: lo que se le ve hacer. dice: lo que contesta en el juicio (vale para quien mató y para quien no).
// confiesa: lo que dice al derrumbarse si era quien mató.
// Huecos: {K} quien da la señal, {V} a quien se la tiene jurada, {X} otra persona, {t} un recuerdo que comparten.
Contenido.senales = {
  empeno: {
    porque: 'Por algo que escondía',
    ve: [
      'Esconde algo en cuanto entra {V}. Las dos veces.',
      'Le pide a {V} que no vuelva a tocar sus cosas.',
      'Echa la llave de su cuarto. {V} ya había mirado dentro.'
    ],
    dice: ['«Lo que yo esconda no ha matado a nadie».', '«{V} sabía lo mío. Y me guardaba el secreto, aunque no os lo creáis».'],
    confiesa: [
      '«Llevo desde el primer día escondiéndolo. Un minuto más y lo sabía todo el mundo».',
      '«Preferí que me odiarais por esto a que supierais lo otro. Ahora sabéis las dos cosas».'
    ]
  },
  arco: {
    porque: 'Por lo que había entre los dos',
    ve: [
      'Espera a que {V} se quede a solas. Luego no se atreve a hablar.',
      'Le ha escrito algo a {V} y lo ha roto en trozos muy pequeños.',
      'Deja de hablar cuando entra {V}. Lo nota todo el comedor.'
    ],
    dice: ['«Lo mío con {V} era complicado. Complicado no es un delito».', '«Teníamos una conversación a medias. Ya no la voy a tener».'],
    confiesa: ['«No tenéis ni idea de lo que había entre {V} y yo».', '«Si me hubiera dado igual, {V} estaría aquí. Ese es el problema: que no me daba igual».']
  },
  rencor: {
    porque: 'Por una rencilla vieja',
    ve: [
      'Se cruza con {V} en el pasillo. No se aparta nadie.',
      'Ha apuntado el nombre de {V} y lo ha subrayado tres veces.',
      'Brinda por todo el mundo. Por {V}, no.'
    ],
    cita: ['Sigue sin perdonarle a {V} {t}.', 'Vuelve a sacarle a {V} {t}, delante de todo el comedor.'],
    dice: ['«Le tenía ganas. Ganas de ganarle una discusión».', '«Si matara a todos los que me caen mal, aquí no quedaba nadie».'],
    confiesa: [
      '«Empezó por una tontería. Y cada día era un poco menos tontería».',
      '«Tenía una lista de razones. Anoche la leí entera y no me convenció ninguna. Ya era tarde».'
    ]
  },
  venganza: {
    porque: 'Por venganza',
    ve: [
      'Sigue hablando de {X}. Cada vez que lo hace, mira a {V}.',
      'Ha puesto la foto de {X} en el sitio de {V}.',
      'Le pregunta a {V} si duerme bien desde lo de {X}.'
    ],
    dice: ['«Le odié por lo de {X}, sí. Matarle no me lo devolvía».', '«Quería que pidiera perdón. Nada más».'],
    confiesa: ['«Lo hice por {X}. Y {X} me habría parado, que es lo peor».', '«Pensé que después dormiría. No he dormido».']
  },
  tapar: {
    porque: 'Para tapar otro crimen',
    ve: ['Cambia de tema cuando {V} habla del caso que quedó abierto.', 'Le pregunta a {V} qué recuerda de la otra noche. Luego se lo vuelve a preguntar.'],
    dice: ['«{V} veía culpables por todas partes. A ti también te miraba».', '«El otro caso es otro caso».'],
    confiesa: ['«La segunda vez es más fácil. Eso no te lo dice nadie».', '«Con uno bastaba. Siempre piensas que con uno basta».']
  },
  motivo: {
    porque: 'Por lo que anunció el director',
    ve: [
      'Desde el anuncio de Campano, no le quita ojo a {V}.',
      'Ha releído tres veces el anuncio del director. Luego ha preguntado dónde duerme {V}.',
      'Hace cuentas en una servilleta. Arriba pone {V}.'
    ],
    dice: ['«El anuncio nos volvió locos a todos. No solo a mí».', '«Lo pensé. Lo pensasteis todos. Que levante la mano quien no».'],
    confiesa: ['«El director no me obligó. Solo dejó la puerta abierta y yo entré».', '«Lo del anuncio era verdad, ¿no? Decidme que por lo menos era verdad».']
  },
  pillado: {
    porque: 'Para callar a un testigo',
    ve: ['Le ruega algo a {V} en voz baja. {V} niega con la cabeza.', '{V} le ha pillado donde no debía estar. Le pide que no lo cuente.'],
    dice: ['«{V} me pilló, vale. Me dijo que se lo pensaría».', '«Iba a contarlo yo antes. Hoy mismo».'],
    confiesa: ['«Me dijo que se lo pensaría. Le di toda la cena para pensárselo».', '«Solo tenía que callarse un día. Uno».']
  },
  envidia: {
    porque: 'Por envidia',
    ve: ['Aplaude a {V} la última, y flojito.', 'Oye que {V} lo hace mejor. Sonríe con la boca y nada más.'],
    dice: ['«Era mejor que yo. Se lo iba a decir algún día».', '«¿Envidia? Claro. Por eso le miraba tanto: para aprender».'],
    confiesa: ['«Siempre aplaudíais a {V}. Siempre. ¿Nadie se dio cuenta de quién no aplaudía?».', '«Creía que sin {V} me veríais. Pues ya me estáis viendo».']
  },
  broma: {
    porque: 'Una broma que salió mal',
    ve: ['Prepara un susto para {V}. Se ríe antes de tiempo.', 'Pide harina, una cuerda y que nadie avise a {V}.'],
    dice: ['«Siempre le gastaba bromas. Se reía. Casi siempre».', '«La broma era para hoy. No la llegué a hacer».'],
    confiesa: ['«Era una broma. Tenía preparado el “¡te lo has creído!”. Lo tenía en la punta de la lengua».', '«Estuve un rato esperando a que se riera».']
  },
  topo: {
    porque: 'Por un chantaje del director',
    ve: ['Recibe un sobre de Campano. Lo abre, mira a {V} y lo quema.', 'Vuelve del despacho del director con mala cara. Evita sentarse con {V}.'],
    dice: ['«El director escribe a mucha gente».', '«No puedo decir lo que ponía el sobre. No insistáis».'],
    confiesa: ['«Me dio a elegir. ¿Sabéis lo que es que te den a elegir eso?».', '«Obedecí en todo. Desde el principio. Y mirad de qué ha servido».']
  },
  nota: {
    porque: 'Por una nota falsa',
    ve: [
      'Encuentra una nota bajo la puerta. Desde entonces no le da la espalda a {V}.',
      'Enseña una nota con el nombre de {V} y pregunta si alguien conoce la letra.'
    ],
    dice: ['«La nota decía que venía a por mí. Ya no sé qué creer».', '«Alguien me escribió esa nota. Buscad a quien escribe».'],
    confiesa: [
      '«La nota era mentira, ¿verdad? Decidme que no. Decidme que venía a por mí».',
      '«Alguien me escribió eso sabiendo lo que iba a hacer. Me conocía mejor que yo».'
    ]
  },
  trampa: {
    porque: 'En defensa propia',
    ve: ['{V} le cita a solas después de cenar. Dice que sí y se guarda un tenedor.', 'Pregunta a tres personas si {V} es de fiar.'],
    dice: ['«Me citó a solas. No me gustó, y no fui».', '«Tenía más miedo yo de {V} que {V} de mí».'],
    confiesa: [
      '«Vino a matarme. Podía haberlo contado. Me dio vergüenza seguir de pie».',
      '«Tenía razón yo. Era en defensa propia. ¿Por qué no lo dije? ¿Por qué no lo dije?».'
    ]
  },
  error: {
    porque: 'Iba a por otra persona',
    ve: [
      'Discute con {X}. {V} está al lado y se lleva la mitad de los gritos.',
      'Pregunta dónde duerme {X}. Le contestan que se ha cambiado el cuarto con {V}.'
    ],
    dice: ['«Con {V} no tenía nada. Preguntad a quien queráis».', '«Mi problema era con {X}. Y ahí sigue, tan tranquil{X:o|a|e}».'],
    confiesa: ['«No era {V}. Tenía que haber sido {X}. Encendí la luz y no era».', '«Le pedí perdón. Ya no me oía. Ni siquiera tenía nada en su contra».']
  },
  duo: {
    porque: 'Un plan de dos',
    ve: ['Habla en voz baja con {C}. Se callan cuando pasa {V}.', 'Sincroniza el reloj con {C}. Dicen que es para el desayuno.'],
    dice: ['«Estuve con {C}. Hablando. De cosas».', '«¿Ahora no se puede tener amigos? {C}, díselo».'],
    confiesa: ['«A medias suena mejor. “Lo hacemos a medias”. Luego solo hay un par de manos».', '«En el plan éramos dos. En el cuarto estaba yo».']
  },
  proteger: {
    porque: 'Por proteger a alguien',
    ve: ['Se cambia de sitio para quedar entre {X} y {V}.', 'Le ha oído algo a {V} sobre {X}. Ya no deja a {X} a solas.'],
    dice: ['«Solo quería que nadie tocase a {X}».', '«{V} decía cosas de {X}. Se dicen muchas cosas aquí».'],
    confiesa: ['«{X} está a salvo. Me da igual cómo me miréis mientras {X} esté a salvo».', '«Igual era un farol. Lo de {X} no me lo podía jugar».']
  },
  celos: {
    porque: 'Por celos',
    ve: ['Mira a {X}. {X} mira a {V}. Se va sin cenar.', 'Ha contado las veces que {X} ha dicho hoy el nombre de {V}: veintidós.'],
    dice: ['«Me gusta {X}. Ya está, ya lo he dicho. ¿Contentos?».', '«{X} era feliz con {V}. Me dolía, pero me valía».'],
    confiesa: ['«{X} nunca me iba a mirar así. Ahora tampoco».', '«Pensé en todo menos en la cara que iba a poner {X}».']
  },
  socios: {
    porque: 'Un socio que se echó atrás',
    ve: ['Discute a susurros con {V}. «Dijiste que sí», se le oye.', 'Le devuelve a {V} un plano doblado. {V} no lo quiere coger.'],
    dice: ['«{V} y yo teníamos un plan. De fuga. No preguntéis más».', '«Se echó atrás y punto. Hizo bien».'],
    confiesa: [
      '«Lo planeamos los dos. Solo que {V} tenía conciencia y yo tenía prisa».',
      '«Dijo que iba a contarlo. Yo habría hecho lo mismo. Eso es lo que me asustó».'
    ]
  }
};

// La persona protagonista lleva un cuaderno. Si muere o mata, alguien lo recoge.
Contenido.protagonista = {
  empieza: [
    'En el pupitre de {P} hay un cuaderno en blanco. Decide apuntarlo todo, para contárselo a {Q} cuando salga.',
    '{P} encuentra un cuaderno y escribe en la primera página: «si alguien lee esto, que se lo lleve a {Q}».'
  ],
  pagina: '{B} abre el cuaderno de {P} para repasar la noche. Están los pasos de toda la clase. Los de {P}, no: falta la página.',
  relevo: {
    crimen: '{P} dejó la última página a medias. {B} la lee, coge el boli y sigue en la línea siguiente.',
    castigo: 'El cuaderno de {P} lo contaba todo menos una cosa. {B} arranca la primera hoja y empieza de nuevo.',
    juicio: 'Lo último que escribió {P} fue «no he sido yo». {B} lo lee tarde. Se queda el cuaderno para que no vuelva a pasar.',
    fuga: '{P} dejó el cuaderno encima de la cama. «Os toca», pone. {B} es quien lo recoge.',
    otro: '{B} encuentra el cuaderno de {P} abierto por la página de hoy. Alguien tiene que escribir lo que ha pasado.'
  }
};

// Cuando quien llora compartía un recuerdo con la víctima. {t} es ese recuerdo.
Contenido.llantoConRecuerdo = {
  bien: [
    '{A} le cuenta a quien quiera oírle {t}. Lo cuenta en presente.',
    '«Ayer mismo hablamos de {t}», dice {A}. Nadie sabe qué contestar.',
    '{A} pide que recuerden a {V} por {t}, y no por esto.',
    'Alguien menciona {t} sin darse cuenta. {A} sale de la habitación.'
  ],
  mal: [
    '{A} seguía sin perdonarle a {V} {t}. Se da cuenta de que ahora da igual.',
    '«Lo último que le eché en cara fue {t}», repite {A}. «Fue eso».',
    '{A} tenía preparada la respuesta por {t}. Ya no hay a quién dársela.'
  ]
};
