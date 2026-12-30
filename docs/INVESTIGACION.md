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

## Mundo abierto y referencias del autor (30‑dic)
Son las referencias que nombra el documento original. Se leyeron artículos, reseñas, guías y charlas de sus autores; **no se pudieron ver videos de partidas**. Solo se tomaron ideas de método.

| Referencia | Lo que enseña | Cómo quedó aquí |
|---|---|---|
| No Man's Sky | Del espacio al suelo sin cortes; mirar y nombrar es jugar ([charla](https://gdcvault.com/play/1024265/Continuous-World-Generation-in-No), [guía](https://gamerguides.com/no-mans-sky/guide/walkthrough/tips-and-tricks/how-to-use-the-analysis-visor)) | Aterrizaje seguido y bitácora con nombres |
| Starfield | Viajar por menús achica el espacio ([crítica](https://www.pcgamer.com/starfields-over-reliance-on-fast-travel-makes-it-feel-tiny-but-its-just-part-of-a-larger-problem)) | La carta no teletransporta: la nave va sola y puedes tomar el mando |
| Stellaris | Las anomalías valen por la decisión ([diario](https://admin-forum.paradoxplaza.com/forum/developer-diary/dev-diary-7-science-ships-surveys-and-anomalies.889570/post-20167029)) | Señales con dos salidas y costo |
| EVE Online | Más riesgo, más premio, y lo perdido importa ([análisis](https://www.engadget.com/2012-05-13-eve-evolved-risk-vs-reward-in-lowsec.html)) | Peligro de 0 a 5. La carga se queda donde caíste, pero se recupera |
| Minecraft | Conseguir el material con tus manos | Rocas y vetas |
| Stardew Valley | Metas de distinta duración que se cruzan ([análisis](https://medium.com/super-jump/what-makes-a-game-about-mundane-chores-hopelessly-addictive-ab136266ebcf)) | Encargos cortos y largos; una charla por ciclo |
| Doom | Con poca vida, avanzar es la salida ([entrevista](https://www.gamedeveloper.com/design/the-aggressive-resource-management-of-i-doom-eternal-i-)) | El remate con el impulso |
| Soul Knight | Un trato raro en mitad de la partida ([reseña](https://www.gamezebo.com/reviews/soul-knight-review-gotta-shoot-em-all/)) | La estatua de La Grieta |
| Age of History | El mapa se mueve sin ti ([ficha](https://store.steampowered.com/app/2772750/Age_of_History_3)) | Patrullas y convoyes según quién manda |
| Star Wars: Squadrons | Repartir la energía es la mitad del pilotaje ([análisis](https://uploadvr.com/star-wars-squadrons-power-management/)) | Motores, armas o escudos |
| Star Trek: Resurgence | La nave es su gente ([reseña](https://rpgsite.net/review/14239-star-trek-resurgence-review)) | Nave que se camina, tripulación que conversa y saludo a otras naves |

## Lo que falta investigar
- La marca, con búsqueda formal en la SIC y en la oficina de Estados Unidos.
- Cuánta gente vuelve al día siguiente: no hay un dato público fiable para juegos independientes pequeños. Hay que medirlo.
- Unciv y FreeOrion como referencia de economía.

## Fuentes
1. [Endless Sky en Steam](https://store.steampowered.com/app/404410).
2. [Korycansky y otros, 2001](https://arxiv.org/abs/astro-ph/0102126).

## Tres referencias para la 8.0.0 (30‑dic)
El autor pidió mirarlas y ver el juego en movimiento. **No se pudieron ver videos** y Google Play devolvió páginas vacías: lo de abajo sale de fichas, guías y reseñas escritas. Solo se tomaron ideas de mecánica; ni nombres, ni arte, ni textos, ni niveles.

| Juego | Qué hace bien | Cómo quedó aquí |
|---|---|---|
| [Space Crew](https://store.steampowered.com/app/1176710/Space_Crew_Legendary_Edition/) ([Wikipedia](https://en.wikipedia.org/wiki/Space_Crew)) | La tripulación tiene puestos y hay que moverla cuando algo falla | Tres puestos (motores, armas, escudos). La confianza que ya ganabas conversando mejora cada uno |
| | Averías en pleno combate | Un golpe fuerte daña un sistema. Quien está en el puesto lo repara, y más rápido si le envías energía |
| | Los enemigos suben a bordo | La lanzadera se pega al casco y la pelea sigue a pie, en tu propia nave |
| | Ruta corta y peligrosa, o larga y segura | Al saltar a un sistema de peligro 3 o más: directo, con emboscada y mejor paga, o en silencio, y pasa un ciclo |
| [1945 Air Force](https://apps.apple.com/app/1460632826) | Oleadas en formación que se leen de un vistazo | Escuadrillas de tres o cinco. Tumbarla completa pronto devuelve escudo y turbo |

**Lo que se dejó por fuera a propósito:** la muerte permanente de la tripulación (aquí perder nunca borra nada), la energía para poder jugar, los cofres pagados y las mejoras compradas.

## De dónde sale la estética Vigilia
El autor nombró *Stellaris*, *Eve Online*, *No Man's Sky*, *Zelda* y *Sky*. Se tomaron principios, no imágenes: escala (algo enorme y quieto junto a algo pequeño), aire entre lo cercano y lo lejano, un solo acento de color por escena, sombras de color en vez de negro, y silencio en la pantalla.
