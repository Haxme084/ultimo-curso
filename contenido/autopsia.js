// AUTOPSIA: el cuerpo y la escena dicen cómo es quien mató. Casi todo el caso se resuelve con esto y las fichas.
// Para cada dato de la ficha hay una pista según cómo fue la muerte:
//   cerca = golpes y armas blancas; veneno = comida, bebida y envenenamientos; trampa = caídas, aplastamientos, explosiones...
// Cada pista es [de dónde sale, texto]. Tiene que entenderse a la primera.

Contenido.autopsia = {
  mano: {
    cerca: {
      zurda: ['La herida', 'El golpe vino de frente y le dio en el lado derecho. Quien mató usa la mano izquierda: es una persona zurda.'],
      diestra: ['La herida', 'El golpe vino de frente y le dio en el lado izquierdo. Quien mató usa la mano derecha: es una persona diestra.']
    },
    veneno: {
      zurda: ['El vaso', 'Lo sirvieron con la mano izquierda: las huellas están en ese lado. Persona zurda.'],
      diestra: ['El vaso', 'Lo sirvieron con la mano derecha: las huellas están en ese lado. Persona diestra.']
    },
    trampa: {
      zurda: ['El nudo', 'La cuerda está atada al revés de lo normal, como lo hace una persona zurda.'],
      diestra: ['El nudo', 'La cuerda está atada como lo hace una persona diestra.']
    }
  },
  pie: {
    cerca: {
      pequeño: ['La sangre', 'Alguien pisó el charco. La huella es de un calzado pequeño.'],
      mediano: ['La sangre', 'Alguien pisó el charco. La huella es de un calzado mediano.'],
      grande: ['La sangre', 'Alguien pisó el charco. La huella es de un calzado grande.']
    },
    veneno: {
      pequeño: ['El suelo', 'Se derramó un poco y alguien lo pisó. Calzado pequeño.'],
      mediano: ['El suelo', 'Se derramó un poco y alguien lo pisó. Calzado mediano.'],
      grande: ['El suelo', 'Se derramó un poco y alguien lo pisó. Calzado grande.']
    },
    trampa: {
      pequeño: ['El polvo', 'Junto a la trampa hay pisadas de un calzado pequeño.'],
      mediano: ['El polvo', 'Junto a la trampa hay pisadas de un calzado mediano.'],
      grande: ['El polvo', 'Junto a la trampa hay pisadas de un calzado grande.']
    }
  },
  col: {
    cerca: {
      cítrica: ['La ropa', 'Hubo forcejeo: la ropa de la víctima huele a colonia cítrica, y no era suya.'],
      'de madera': ['La ropa', 'Hubo forcejeo: la ropa de la víctima huele a colonia de madera, y no era suya.'],
      'de rosas': ['La ropa', 'Hubo forcejeo: la ropa de la víctima huele a colonia de rosas, y no era suya.']
    },
    veneno: {
      cítrica: ['La servilleta', 'La servilleta que le dieron huele a colonia cítrica.'],
      'de madera': ['La servilleta', 'La servilleta que le dieron huele a colonia de madera.'],
      'de rosas': ['La servilleta', 'La servilleta que le dieron huele a colonia de rosas.']
    },
    trampa: {
      cítrica: ['El trapo', 'Limpiaron la trampa con un trapo que huele a colonia cítrica.'],
      'de madera': ['El trapo', 'Limpiaron la trampa con un trapo que huele a colonia de madera.'],
      'de rosas': ['El trapo', 'Limpiaron la trampa con un trapo que huele a colonia de rosas.']
    }
  },
  sue: {
    cerca: {
      madruga: ['La hora', 'Preparó el arma al amanecer, cuando solo está en pie quien madruga.'],
      trasnocha: ['La hora', 'Preparó el arma a las cuatro, cuando solo está en pie quien trasnocha.']
    },
    veneno: {
      madruga: ['La hora', 'El veneno tarda doce horas en soltarse. Lo prepararon al amanecer: alguien que madruga.'],
      trasnocha: ['La hora', 'El veneno tarda doce horas en soltarse. Lo prepararon de madrugada: alguien que trasnocha.']
    },
    trampa: {
      madruga: ['La hora', 'La trampa se montó al amanecer. Solo estaba en pie quien madruga.'],
      trasnocha: ['La hora', 'La trampa se montó a las cuatro de la mañana. Solo estaba en pie quien trasnocha.']
    }
  },
  ali: {
    cerca: {
      'los gatos': ['Las uñas', 'La víctima arañó un brazo lleno de ronchas. Había pelo de gato en el cuarto: alergia a los gatos.'],
      'el polen': ['Las uñas', 'La víctima arañó un brazo lleno de ronchas. Había flores en el cuarto: alergia al polen.'],
      'el marisco': ['Las uñas', 'La víctima arañó un brazo lleno de ronchas. Habían cenado gambas: alergia al marisco.']
    },
    veneno: {
      'los gatos': ['El mantel', 'Quien sirvió estornudó encima. Había un gato debajo de la mesa: alergia a los gatos.'],
      'el polen': ['El mantel', 'Quien sirvió estornudó encima. Había un ramo en la mesa: alergia al polen.'],
      'el marisco': ['El mantel', 'Quien sirvió usó guantes para no tocar las gambas: alergia al marisco.']
    },
    trampa: {
      'los gatos': ['Un pañuelo', 'Montó la trampa estornudando. Solo hay pelo de gato alrededor: alergia a los gatos.'],
      'el polen': ['Un pañuelo', 'Montó la trampa estornudando. Solo hay flores alrededor: alergia al polen.'],
      'el marisco': ['Un pañuelo', 'Montó la trampa rascándose. Al lado hay restos de marisco: alergia al marisco.']
    }
  },
  lla: {
    cerca: {
      azul: ['El puño', 'La víctima le arrancó un trozo de llavero. Es azul.'],
      verde: ['El puño', 'La víctima le arrancó un trozo de llavero. Es verde.'],
      dorado: ['El puño', 'La víctima le arrancó un trozo de llavero. Es dorado.']
    },
    veneno: {
      azul: ['La bandeja', 'Rayaron la bandeja con un llavero. La pintura es azul.'],
      verde: ['La bandeja', 'Rayaron la bandeja con un llavero. La pintura es verde.'],
      dorado: ['La bandeja', 'Rayaron la bandeja con un llavero. La pintura es dorada.']
    },
    trampa: {
      azul: ['Un arañazo', 'Usó su llavero para apretar un tornillo. Ha dejado pintura azul.'],
      verde: ['Un arañazo', 'Usó su llavero para apretar un tornillo. Ha dejado pintura verde.'],
      dorado: ['Un arañazo', 'Usó su llavero para apretar un tornillo. Ha dejado pintura dorada.']
    }
  },
  ala: {
    cerca: {
      'ala norte': ['El rastro', 'Las gotas de sangre van hacia los dormitorios del ala norte y no vuelven.'],
      'ala sur': ['El rastro', 'Las gotas de sangre van hacia los dormitorios del ala sur y no vuelven.']
    },
    veneno: {
      'ala norte': ['El frasco', 'El veneno es matarratas. Solo se reparte en el ala norte.'],
      'ala sur': ['El frasco', 'El veneno es matarratas. Solo se reparte en el ala sur.']
    },
    trampa: {
      'ala norte': ['La cuerda', 'La trampa está hecha con cuerda de las cortinas del ala norte.'],
      'ala sur': ['La cuerda', 'La trampa está hecha con cuerda de las cortinas del ala sur.']
    }
  },
  mer: {
    cerca: {
      dulce: ['La espera', 'Quien mató esperó un buen rato y comió algo: hay un envoltorio de merienda dulce.'],
      salado: ['La espera', 'Quien mató esperó un buen rato y comió algo: hay un envoltorio de merienda salada.']
    },
    veneno: {
      dulce: ['El sabor', 'Tapó el sabor del veneno con algo de su propia merienda: dulce.'],
      salado: ['El sabor', 'Tapó el sabor del veneno con algo de su propia merienda: salado.']
    },
    trampa: {
      dulce: ['Las migas', 'Montó la trampa mientras merendaba. Las migas son de algo dulce.'],
      salado: ['Las migas', 'Montó la trampa mientras merendaba. Las migas son de algo salado.']
    }
  }
};
