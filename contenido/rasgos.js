// RASGOS de la ficha. Cada partida usa cuatro. v: valores posibles; f: cómo sale en la ficha; p: [título, texto] de la pista;
// p2: la misma pista contada de otra forma; fr: cómo se dice en el juicio; mm: pista sobre el cerebro; s: resumen de esa pista.
const RASGOS = {
  mano: {
    v: ['diestra', 'zurda'],
    f: x => x,
    p: ['Una nota a medio borrar', x => `La nota que citó a la víctima está escrita con la mano ${Contenido.manoQueEscribe[x]}.`],
    fr: x => `la nota la escribió una persona ${x}`,
    mm: [
      'El panel de control',
      x => `Se cuela una imagen de la sala de control. Quien maneja los mandos usa la mano ${Contenido.manoQueEscribe[x]}.`
    ],
    s: x => `Es una persona ${x}.`
  },
  pie: {
    v: ['pequeño', 'mediano', 'grande'],
    f: x => 'calzado ' + x,
    p: ['Huellas en el polvo', x => `Hay pisadas que salen de la escena. Son de un calzado ${x}.`],
    fr: x => `las huellas son de un calzado ${x}`,
    mm: ['Pisadas tras la pared', x => `Detrás de un muro falso hay pisadas de calzado ${x}. Acaban en una puerta sin pomo.`],
    s: x => `Usa calzado ${x}.`
  },
  col: {
    v: ['cítrica', 'de madera', 'de rosas'],
    f: x => 'colonia ' + x,
    p: ['Un olor en el aire', x => `En la escena todavía huele a colonia ${x}.`],
    fr: x => `la escena olía a colonia ${x}`,
    mm: ['Un pañuelo perfumado', x => `En la sala de máquinas hay un pañuelo que huele a colonia ${x}.`],
    s: x => `Usa colonia ${x}.`
  },
  sue: {
    v: ['madruga', 'trasnocha'],
    f: x => x,
    p: [
      'La hora del plan',
      x =>
        x === 'madruga'
          ? 'Alguien lo preparó todo al amanecer, a una hora en la que solo está en pie quien madruga.'
          : 'Todo se preparó pasadas las tres. Solo podía estar en pie alguien que trasnocha.'
    ],
    fr: x => `el plan lo preparó alguien que ${x}`,
    mm: [
      'El registro de la megafonía',
      x =>
        `Los mensajes del director se graban siempre ${x === 'madruga' ? 'antes del amanecer. Quien los graba madruga' : 'de madrugada. Quien los graba trasnocha'}.`
    ],
    s: x => alta1(x) + '.'
  },
  ali: {
    v: ['los gatos', 'el polen', 'el marisco'],
    f: x => 'alergia: ' + x,
    p: [
      'Un pañuelo usado',
      x =>
        `Quien lo hizo estornudó sin parar: en el cuarto había restos de ${{ 'los gatos': 'pelo de gato', 'el polen': 'polen', 'el marisco': 'marisco' }[x]}. Es alergia, seguro.`
    ],
    fr: x => `buscamos a alguien con alergia a ${x}`.replace(' a el ', ' al '),
    mm: ['Una receta médica', x => `En el despacho hay un antihistamínico para la alergia a ${x}. No es del director.`],
    s: x => `Tiene alergia a ${x}.`
  },
  lla: {
    v: ['azul', 'verde', 'dorado'],
    f: x => 'llavero ' + x,
    p: ['Algo que brilla', x => `Un trocito de esmalte ${x} en el suelo: es de un llavero de dormitorio.`],
    fr: x => `el esmalte es de un llavero ${x}`,
    mm: ['La llave maestra', x => `Una copia de la llave maestra cuelga de una anilla con esmalte ${x}.`],
    s: x => `Tiene el llavero ${x}.`
  },
  ala: {
    v: ['ala norte', 'ala sur'],
    f: x => x,
    p: ['El registro de puertas', x => `A la hora del crimen solo se abrió una puerta de dormitorio, y fue en el ${x}.`],
    fr: x => `la puerta que se abrió es del ${x}`,
    mm: ['El cable suelto', x => `Un cable de la megafonía acaba en un dormitorio del ${x}.`],
    s: x => `Duerme en el ${x}.`
  },
  mer: {
    v: ['dulce', 'salado'],
    f: x => 'merienda ' + x,
    p: ['Migas', x => `Alguien picó algo ${x} mientras esperaba. Hasta para eso hay que tener estómago.`],
    fr: x => `quien esperó allí merienda ${x}`,
    mm: ['Un plato junto al micrófono', x => `En la sala de control hay restos de una merienda. Algo ${x}.`],
    s: x => `Merienda ${x}.`
  }
};
