# Último Curso

Abre `index.html` con doble clic para jugar. Todo son archivos normales: no hay que instalar nada.
Cambia un texto, guarda y recarga la página.

## Dónde está cada cosa

| Quiero cambiar... | Archivo |
|---|---|
| Caracteres y todas sus frases | `contenido/caracteres.js` |
| Talentos, su castigo y su escena | `contenido/talentos.js` (icono en `visual/iconos.js`) |
| Aptitudes y sus ventajas | `contenido/aptitudes.js` |
| Relaciones, historias entre dos, duelos | `contenido/relaciones.js` |
| Escenas y conversaciones de vida diaria | `contenido/vida.js` |
| Motivos del director | `contenido/motivos.js` |
| Armas y formas de matar | `contenido/asesinatos.js` |
| Textos de pistas y coartadas | `contenido/investigacion.js` |
| Discusiones de los juicios | `contenido/juicios.js` |
| Decisiones, marcas, señales antes del crimen y protagonista | `contenido/decisiones.js` |
| Mapas, zonas, peligros y la historia de fondo | `contenido/mapas.js` |
| Pistas que deja el cuerpo | `contenido/autopsia.js` |
| Directores | `contenido/directores.js` (dibujo en `visual/3-directores.js`) |
| Giros, topos, planes de partida, mensajes de muertos | `contenido/giros.js` |
| Datos de la ficha (mano, calzado, colonia...) | `contenido/rasgos.js` |
| Nombres del reparto de ejemplo | `contenido/reparto.js` |
| Reglas del juego | `motor/` (un archivo por fase) |
| Fondos, láminas y animaciones | `visual/` |
| Botones y pantallas | `app/`, `index.html` y `estilos.css` |

Cada archivo de `contenido/` empieza explicando sus campos.

## Cómo se escriben los textos

- `{A}` y `{B}` son personas, `{V}` es la víctima, `{K}` quien mata y `{H}` a quien se acusa.
- `cansad{A:o|a|e}` pone «cansado», «cansada» o «cansade» según la persona.
- `junt{AB:os|as|es}` concuerda con las dos.
- Los textos van entre comillas simples y separados por comas. Para un apóstrofo, `\'`.

## Ejemplos

**Una escena de vida diaria.** En `contenido/vida.js`, dentro de `Contenido.diario`:

```js
['{A} le esconde las gafas a {B}. {B} las lleva puestas.', -2, 'lo de las gafas'],
```

Es el texto, cuánto sube o baja la relación y cómo se recuerda después en el juicio.
En «Al grano» solo salen las que mueven la relación 2 puntos o más.

**Un carácter.** En `contenido/caracteres.js`, copia un bloque entero, cámbiale el identificador y los textos.
Aparece solo en el selector.

**Una forma de matar.** En `contenido/asesinatos.js`, dentro de `Contenido.metodos`:

```js
{
  causa: 'golpe en la cabeza',
  arma: 'una enciclopedia',
  como: '{K} tiró el tomo 4 desde el segundo piso. {V} estaba debajo.',
  caso: 'De la D a la F'
},
```

**Una señal antes del crimen.** En `contenido/decisiones.js`, dentro de `Contenido.senales`, añade una frase a `ve`:

```js
ve: ['Le ha cambiado a {V} la sal por azúcar. Dos veces.', ...],
```

`ve` es lo que se ve esa tarde, `dice` lo que contesta en el juicio y `confiesa` lo que suelta si era quien mató.

**Un mapa.** En `contenido/mapas.js`, copia un bloque de `Contenido.mapas`. Cada zona lleva nombre, fondo y su sitio en un plano de 12 x 8:

```js
{ n: 'la sala de espejos', d: 'pasillo', x: 0, y: 0, w: 4, h: 2 },
```

Las cinco primeras empiezan abiertas. En `historias` van los `id` de las tramas que pueden salir ahí.

**Una relación con edades.** En `contenido/relaciones.js`, `edad: { mayor: 27, dif: 6 }` pide que alguien tenga 27 o más y que se lleven 6 años. También valen `min` (los dos) y `max` (diferencia máxima).

**Un archivo nuevo.** Añádelo también a la lista de `<script>` del final de `index.html`.

## Comprobar y empaquetar (opcional, con Node.js)

- `node herramientas/comprobar.js` avisa si falta algún campo y juega 1000 partidas de prueba.
- `node herramientas/empaquetar.js` crea `Ultimo Curso.html`, con todo en un solo archivo.

Ese archivo se genera: no lo edites a mano, porque se sobrescribe.

## Créditos

Iconos de [game-icons.net](https://game-icons.net) (Lorc, Delapouite y colaboradores), licencia CC BY 3.0.
Tipografías Bowlby One y Rubik. Proyecto hecho por fans, sin relación con ninguna saga comercial.
