# Planets At War · arte y sonido

## La idea
Novela gráfica de papel recortado. Planetas de círculos concéntricos, contornos de tinta y pocos colores planos. Todo se dibuja con código: no hay imágenes de terceros.

## Color
| Uso | Color |
|---|---|
| Noche, fondo | `#0a1220` |
| Coral, protagonista y acción | `#f0644b` |
| Turquesa, aliados y calma | `#5cc4c0` |
| Crema, papel y texto | `#f6e9d2` |
| Miel, botín y guía | `#f6c65b` |

Cada era tiene además cuatro colores propios en `ERAS` (`juego/src/datos.js`). Los colores que informan cambian con la paleta de visión y siempre van con una forma: nadie depende solo del color.

## Letra
Unbounded para títulos y Sofia Sans Semi Condensed para leer. En japonés, chino e hindi se usa la letra del equipo.

## Los estilos que conviven
| Dónde | Estilo |
|---|---|
| Portada, planetas y viñetas | Vectorial de papel |
| Incursión desde arriba | 3D con materiales y luz. En calidad baja, píxel |
| Incursión en primera persona | 3D con materiales y luz. En calidad baja, 3D por rayos |
| Naves | 3D de caras planas, con luz y paneles |
| Crónica | Texto |

Los une la paleta. Quien juega puede cambiar el estilo de dibujo: Papel, Tinta, Plano, Fanzine y Hielo.

## Los personajes nacen de una ilustración
El orden no se cambia: **ilustración → vectorial, píxel y 3D**. Para retocar una cara se toca solo el dibujo y cambian las cuatro versiones.
| Paso | Dónde | Qué sale |
|---|---|---|
| 1. Ilustración | `ROSTRO`, `Ilus.piel`, `Ilus.rasgos`, `Ilus.delante` en `ilustra.js` | Rostro a pincel, con ocho ánimos (`ANIMO`), parpadeo, mirada y boca que habla |
| 2. Vectorial | `busto` | Viñetas, campaña, tablero y ficha de la escuadra |
| 3. Píxel | `Sprites` en `sprites.js` | Se reduce el dibujo, se pasa a la paleta de cada quien y se le pone contorno. 32 × 32, cuatro lados, cuatro pasos, y retrato de 48 × 48 |
| 4. 3D | `Caras` en `ilustra.js` y `rostro()` en `figuras.js` | La misma cara, pintada en vivo sobre la cabeza modelada |

Lo que hace única a cada cara: Nahia, pecas, lunar y el lápiz de medir en el moño; Cabo, pantalla, curita y antena con resorte; Sool, tercer ojo y savia bajo la piel; Varek, cicatriz y ojeras de quien ya no duerme; Ilán, ceja en alto, monóculo y media sonrisa; Eco, dos memorias en un rostro partido.

## La luz
La luz sirve al papel, no lo reemplaza: contornos de tinta, planetas de círculos y figuras de píxel siguen ahí, ahora con volumen. Todo se calcula con código, sin imágenes. Si algo impide leer un rival, un disparo o un aviso, se baja la luz. La tabla de recursos está en `PLAN-VIVO.md`.

## Sonido
La música se genera al jugar: cada era tiene su escala, su tono y su velocidad. El combate agrega pulso. No hay archivos de audio.

## Lo que no se hace
Logos ajenos, neón morado, texto sobre lo que hay que mirar, sangre, ni un planeta igual a otro.

## El icono
Un planeta de seis anillos con dos mundos en la misma órbita. Sale de `tools/iconos-propios.mjs`.

## Si se encarga arte a una IA o a una persona
> Ilustración vectorial de papel recortado, novela gráfica de ciencia ficción serena. Planetas de círculos concéntricos desplazados. Contorno de tinta grueso. Paleta: azul noche #0a1220, coral #f0644b, turquesa #5cc4c0, crema #f6e9d2 y miel #f6c65b. Sin texto, sin logos, sin degradados brillantes y sin imitar a ningún artista ni juego.
