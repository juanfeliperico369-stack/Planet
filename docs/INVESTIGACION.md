# Planets At War · investigación

## Lo que se encontró
1. **Hay sitio para un juego espacial con historia, corto y sin internet en el celular.** Los grandes del género piden horas, conexión o un computador.
2. **Lo abierto demuestra que el género dura.** Endless Sky es gratis, de código abierto, y tiene más de 6.300 reseñas muy positivas en Steam [1].
3. **El anuncio después de una victoria molesta menos** que el que interrumpe. Por eso va solo al superar un nivel.
4. **La historia puede apoyarse en ciencia real**, y eso la hace más fuerte (abajo).

## Proyectos cercanos
| Proyecto | Qué hace bien | Qué se aprendió |
|---|---|---|
| [Endless Sky](https://github.com/endless-sky) (GPLv3) | Libertad y comercio | Un universo creíble sale de rutas y precios, no de gráficos |
| Naev (código abierto) | Facciones con intereses | Las potencias deben actuar aunque no las mires |
| [Planets of War](https://store.steampowered.com/app/656140) | Comparte parte del nombre | Hay que diferenciar logo y ficha |

De ellos **no se tomó código, arte ni texto**. Endless Sky es GPL: copiar una parte obligaría a abrir este juego.

## La ciencia de la historia
| Era | Lo real |
|---|---|
| 1 | La zona habitable se corre hacia afuera porque las estrellas brillan más al envejecer |
| 2 | Korycansky, Laughlin y Adams calcularon en 2001 cómo mover la órbita de la Tierra [2] |
| 3 | Los planetas gigantes probablemente migraron |
| 4 | El intercambio de carbono entre árboles se midió; cuánto se ayudan sigue en discusión |
| 5 | El límite de Roche |
| 6 | Stanislav Petrov dudó en 1983 |
| 7 | La luz cae con el cuadrado de la distancia |
| 8 | Los planetas errantes podrían guardar mares bajo el hielo |
| 9 | La Luna se aleja unos 3,8 cm por año |
| 10 | Jano y Epimeteo comparten órbita y se intercambian el carril cada cuatro años, más o menos |

## El mercado y el futuro
Está en `REPORTE-DE-ACTUALIDAD.md` y en `NEGOCIO-Y-LANZAMIENTO.md`.

## Personajes y mundo vivos (29‑dic)
| Lo que se aprendió | Cómo quedó en el juego |
|---|---|
| Pocas poses y curvas con física dan vida sin cientos de animaciones ([Animation Bootcamp, GDC](https://gdcvault.com/play/1020049/Animation-Bootcamp-An-Indie-Approach)) | Poses con muelles: anticipan, se pasan y se asientan |
| Un muelle de segundo orden se ajusta con frecuencia, freno y respuesta ([resumen](https://chemicalcrux.github.io/vrc-docs/docs/code/best.crux.animator-dynamics/sources/second-order-dynamics)) | `muelle()` en `vida.js` |
| El parpadeo cierra rápido y abre lento ([Disney Research](https://la.disneyresearch.com/wp-content/uploads/Modeling-and-Animating-Eye-Blinks-Paper.pdf)); los ojos van a saltos ([Eyes Alive](https://www.cis.upenn.edu/~badler/papers/EyesAlive.pdf)) | Párpados, mirada a saltos y cabeza que sigue a los ojos |
| La forma de moverse cuenta la personalidad ([EMOTE](https://www.cis.upenn.edu/~badler/siggraph00/emote.pdf), [PERFORM](https://www.cs.ucdavis.edu/~neff/papers/PERFORM_TOG.pdf)) | Una marcha y unos gestos por personaje |
| El viento, la hierba que se abre y los animales que reaccionan unen el mundo ([Ghost of Tsushima](https://blog.playstation.com/2021/01/12/how-stunning-visual-effects-bring-ghost-of-tsushima-to-life/), [su viento](https://gamedeveloper.com/design/using-vorticles-to-simulate-wind-in-i-ghost-of-tsushima-i-)) | Un solo viento mueve hierba, telas, clima y animales |
| Las criaturas convencen cuando existen para sí mismas ([Rain World](https://gamedeveloper.com/design/crafting-the-complex-chaotic-ecosystem-of-i-rain-world-i-)) | Rutinas propias en animales y máquinas |
| Tres reglas bastan para una bandada ([Reynolds, 1987](https://www.cs.princeton.edu/courses/archive/spr01/cs598b/papers/reynolds87.pdf)) | Aves, mariposas y mantas |
| Una cama continua y sonidos sueltos con tiempos al azar ([Eon Altar](https://www.gamedeveloper.com/audio/video-game-audio-under-the-hood-eon-altar-ambience-system)) | `AMBIENTE` en `vivo.js` |

De estas obras se tomaron ideas de método. No hay código, arte ni sonido de ellas.

## Lo que falta investigar
- La marca, con búsqueda formal en la SIC y en la oficina de Estados Unidos.
- Cuánta gente vuelve al día siguiente: no hay un dato público fiable para juegos independientes pequeños. Hay que medirlo.
- Unciv y FreeOrion como referencia de economía.

## Fuentes
1. [Endless Sky en Steam](https://store.steampowered.com/app/404410).
2. [Korycansky y otros, 2001](https://arxiv.org/abs/astro-ph/0102126).
