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
| Incursión desde arriba | Pixel con volumen y luz. En calidad baja, pixel plano |
| Incursión en primera persona | 3D con materiales y luz. En calidad baja, 3D por rayos |
| Naves | 3D de caras planas, con luz y paneles |
| Crónica | Texto |

Los une la paleta. Quien juega puede cambiar el estilo de dibujo: Papel, Tinta, Plano, Fanzine y Hielo.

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
