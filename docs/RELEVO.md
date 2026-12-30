# Planets At War · relevo
*Al día: 30 de diciembre de 2026 · versión 8.1.0*

> El historial hasta la 4.3.0 está en `docs/ENTREGA-IA-CENTRAL.md`. Desde la 5.0.0 el desarrollo sigue aquí, con la IA central.

## 0. Prompt para la IA que sigue
Copia esto:

> Continúas **Planets At War**, de Juan Felipe Rico Vieira (Infinite Tree / OneZero), en `juanfeliperico369-stack/Planet`. Lee `docs/RELEVO.md`, `docs/PLAN-VIVO.md` y la skill `planets-at-war-desarrollo`. Su juego hermano es Duo Blaster (`juanfeliperico369-stack/Duo`) y comparten `juego/comun/`.
> El autor quiere tres cosas siempre: (1) versiones completas, nunca demos; (2) diseño original: se investiga, no se copia, y no entra material ajeno; (3) que sea divertido, atractivo, intuitivo y profundo.
> No hay menú de modos y no se vuelve a poner: todo se alcanza volando o caminando. Lo que pide servidores no se hace; las alternativas están en `docs/CUMPLIMIENTO.md`.
> La historia es madura y seria, no para niños. Antes de tocar un eco de otro juego, lee `docs/PUENTE.md`: cada historia se entiende sola.
> Trabaja con poco chat y casi sin capturas. Comprueba con `npm run construir && npm run prueba`; las pruebas largas, solo cuando él las pida. Anota cada pedido con su estado en el plan vivo.
> Nadie sube directo a `main`, nunca `push --force`, nunca llaves ni datos personales. No finjas anuncios, ventas ni pruebas que no se hicieron.
> Empieza por: `docs/PREGUNTAS-PENDIENTES.md` y la primera tarea sin terminar de `docs/PLAN-VIVO.md`.

## 1. Estado
| Parte | Estado |
|---|---|
| Juego: un solo mundo con cien niveles, historia, espacio abierto, naves a la deriva, Anclas (también en compañía) y Grietas | Completo |
| Nueve lenguas | Escritas y completas. Falta revisión nativa |
| Página oficial en español e inglés | Lista. Sale sola con cada cambio en `main` |
| Android | APK y AAB firmadas. **Sin probar en un teléfono real** |
| PC (ZIP para Windows, macOS y Linux) | Lista. **Sin probar en esos sistemas** |
| Programa de PC de pago | Listo con `npm run pc`. Abierto y revisado por máquina en Windows, Mac (Apple) y Linux. Sin abrir: Windows ARM y Mac Intel |
| iPhone | Sin empaquetar (`PUBLICAR.md`) |
| Anuncios y compras | El puente existe. Faltan las cuentas del autor |

## 2. Lo comprobado
- `npm run prueba`: todo en orden en nueve lenguas, economía y cien niveles.
- `npm run humo` (30‑dic, por partes; `TRIPULA=1` recorre averías, rutas y abordaje): sin errores en celular y PC simulados. En los niveles 20, 45 y 62 ese recorrido se corta a los 63 segundos sin terminar; no hay error, y el piloto de `npm run dificultad` sí los supera.
- `node tools/dificultad.mjs 2`: ningún nivel sin superar; entre 94 % y 100 % según la era.
- `npm run luz`: las diez eras, todos los cuerpos, las naves, los dos modos y el hangar, sin fallas, y el juego se recupera si el equipo suelta la tarjeta gráfica. Se corre por software.
- `npm run luz-tiempo`: En una tarjeta de Apple virtual (la que presta GitHub) va entre 56 y 60 cuadros por segundo en las cuatro escenas, en tamaño de celular y en 1920 × 1080, con los tres niveles; una sola toma bajó a 35, justo la primera, mientras se preparaban los sombreadores. **Falta un celular real.**
- **Espacio abierto:** un recorrido por máquina mina, investiga, saluda, pelea, salta, aterriza, cae, recupera, conversa, vende y cobra, en celular, en PC y con el dibujo clásico. `LIBRE=cel:1 node tools/humo.mjs` corre una parte (vista `cel`, `clasico` o `pc`; parte 1 a 4) en unos 20 segundos; `SOLO='tierra|nave' npm run luz` dibuja solo esas escenas.
- **En compañía:** `JUNTOS=1 node tools/humo.mjs` baja con tres personas (teclado, flechas y mando simulado) y conecta dos navegadores por código: mapa igual, movimiento, habilidades, pausa, premio, regalo, segunda bajada y desconexión. Unos 25 segundos.
- **No comprobado:** dos teléfonos por wifi, teléfonos reales, mandos reales, iPhone, y la dificultad con gente de verdad.

## 3. Comandos
| Comando | Qué hace | Tarda |
|---|---|---|
| `npm run construir` | Arma `dist/` | 1 s |
| `npm run prueba` | Textos, guardado, equilibrio y niveles | Unos segundos |
| `npm run humo` | Abre el juego en Chromium y recorre las pantallas | Menos de 1 min |
| `node tools/dificultad-modos.mjs [anclas\|grieta] [semillas]` | Un piloto juega Las Anclas y La Grieta sin dibujar | 1 a 3 min |
| `npm run luz` | Dibuja escenas reales con el motor de luz y revisa que no falle | Menos de 1 min |
| `npm run pc` | Arma los programas de PC de pago en `dist/pc/` | 15 s por sistema |
| `npm run pc-prueba` | Abre el de Linux y lo revisa | 20 s |
| `npm run luz-tiempo` | Mide cada nivel de luz en este equipo | 1 min |
| `npm run documentos` | Ganancias y todo el proyecto en `dist/todo-el-proyecto.html` | 1 s |
| `node tools/iconos.mjs` | Iconos y láminas de la página | 20 s |

## 4. El mapa
| Ruta | Qué hay |
|---|---|
| `juego/comun/` | Núcleo, audio, control, ajustes y estilo. **Es igual en los dos juegos**: si cambia aquí, se copia allá |
| `juego/src/datos.js` | Eras, misiones, armas, ciencia, edificios y cosméticos |
| `juego/src/estado.js` | Partida, economía, potencias y premios |
| `juego/src/suelo.js` | Incursiones a pie, desde arriba y en primera persona |
| `juego/src/abierto.js` | Reglas del espacio abierto, sin pantalla: bodega, peligro, señales, bitácora y encargos (`S.abi`) |
| `juego/src/espacio.js` | Vuelo libre, carta, acción según el lugar y transiciones |
| `juego/src/lugares.js` | Superficie, nave por dentro, estación, taller y tablero |
| `juego/comun/luz.js` | Motor de luz: materiales, resplandor, oclusión, ACES, etalonaje. Igual en los dos juegos |
| `juego/src/luz3d.js` | Cielo, mundo a pie y vuelo en 3D con ese motor |
| `juego/src/vuelo.js` | Misiones en nave |
| `juego/src/cuerpos.js` | Piezas, máquinas, guardianes y objetos en 3D |
| `juego/src/figuras.js` | Los personajes: medidas del esqueleto, piel, trajes, caras y armas |
| `juego/src/vida.js` | Cómo se mueven y sienten: marcha, muelles, gestos, ánimo y caras (`Cuerpos.heroe`, `Cuerpos.emo`) |
| `juego/src/carreras.js` | Reglas de vehículos, pistas, medallas y obras, sin pantalla (`S.abi.ve/vk/ca/ob/ta`) |
| `juego/src/vehiculos.js` | Montar, conducir, taladrar, construir y correr; modelos de los vehículos |
| `juego/src/mares.js` | Los mares: paletas `m0`–`m6`, clase `Mar`, aire, corriente y registro (`S.abi.ma`) |
| `juego/comun/qr.js` | Códigos QR propios para invitar por wifi. Igual en los dos juegos |
| `juego/src/vivo.js` | El mundo vivo: viento, animales, clima, sonido del lugar, frases con su voz, rutina de las máquinas, mantas y convoy |
| `juego/src/naves.js` | Naves, nodriza, torretas y cabina en 3D |
| `juego/src/rutas.js`, `expedicion.js` | Expedición, códigos y Aula: reglas y pantallas |
| `juego/src/progreso.js` | Reglas de los dos modos: niveles, equipo, premios, habilidades y validación |
| `juego/src/salas.js` | Lo que comparten: salas que se cierran, oleadas, zonas, botín |
| `juego/src/anclas.js`, `grieta.js` | El combate de cada modo |
| `juego/src/juntos.js` | Compañía en Las Anclas: controles por persona (`ManoPad`, `ManoFlechas`, `ManoRed`), red directa (`Red`), `AnclasInv` y regalos |
| `juego/src/modos.js` | Sus pantallas: elegir, escuadra, premio, piso siguiente |
| `juego/src/pixel.js`, `dibujo.js` | Sprites en pixel, viñetas y planetas |
| `juego/src/pantallas.js` | Menús, planeta, galaxia, ciencia, hangar y crónica |
| `juego/textos/` | `claves.txt` y un archivo por lengua, alineados por posición |
| `web/` | La página, el arte y la APK |
| `pc/` | El programa de PC. Igual en los dos juegos |
| `android/` | La app |

## 5. Cuidados
- `juego/comun/qr.js` hace el código QR sin librerías. En la app de Android no se pide permiso de cámara: se lee con la cámara del teléfono y se pega el texto. El botón «Leer con la cámara» solo sale en navegadores con `BarcodeDetector`.
- El flujo «Equipos» de GitHub (`equipos.yml`) abre el programa en Windows, Mac y Linux y mide la luz. Corre solo cuando cambia `pc/`, sus herramientas o `luz.js`, y no deja archivos para descargar.
- `dist/pago`, `dist/tienda`, `dist/pc` y el compendio no van en la página: `pruebas.yml` los quita antes de publicar.
- El dibujo clásico no se borra: es el respaldo cuando no hay WebGL2, cuando la tarjeta falla o cuando la persona elige calidad baja. Lo que informa se dibuja en los dos.
- La partida vive en `planetsatwar.v4`. No cambies la llave ni borres campos: se agregan con valor por defecto.
- Una línea de texto nueva va en `claves.txt` y en las nueve lenguas; la prueba falla si falta una.
- La política de contenido bloquea toda conexión. Es a propósito.
- La app de Android pide el permiso de internet solo para esa conexión directa; sin él, el wifi no sirve.
- La red (`juntos.js`) es WebRTC sin servidores: la política de contenido sigue bloqueando lo demás. Todo mensaje pasa por `sanaFoto`, `sanaVa` o su propia prueba; si agregas un campo, agrégale su control. Si cambia el formato, sube `VRED`.
- Lo que entra de afuera (partidas importadas) se valida antes de usarse.
