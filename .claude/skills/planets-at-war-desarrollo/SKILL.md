---
name: planets-at-war-desarrollo
description: Trabajar en Planets At War (repositorio Planet), el juego de estrategia, rol y acción espacial en un solo HTML. Cubre el mapa del código, las eras y misiones, la economía, la incursión y el vuelo, los textos en nueve lenguas, el guardado, las pruebas, Android y su relación con Duo Blaster. Úsala antes de cambiar cualquier archivo de ese repositorio.
---
# Planets At War: cómo se trabaja
JavaScript plano que `tools/construir.mjs` une en un solo HTML, en el orden de `guiones` en `juego/juego.json`. Sin librerías ni `import`: todo comparte un mismo ámbito.

## Reglas del código
- Un nombre de primer nivel no se repite en ningún archivo. Si se repite, el juego no arranca.
- El azar que debe repetirse usa `Azar(semilla)`; nunca `Math.random` en un nivel.
- Todo texto visible sale de `T('clave')`. La clave va en `claves.txt` y su texto en las nueve lenguas, en la misma posición y con los mismos `{0}`. No uses `|` dentro de un texto.
- No supongas el género de quien juega.
- El texto ajeno entra con `append` o `textContent`; `html:` es solo para íconos propios.
- `juego/comun/` es igual en Duo Blaster. Cambia los dos.

## Dónde se cambia cada cosa
| Quiero | Archivo |
|---|---|
| Una era, arma, edificio, avance o cosmético | `juego/src/datos.js` |
| Precios, producción, potencias y premios | `juego/src/estado.js` |
| Incursión, cenital o en primera persona | `juego/src/suelo.js` |
| Naves, averías, maniobra evasiva y escuadrillas | `juego/src/vuelo.js` |
| Abordaje y puestos de la tripulación | `juego/src/abordaje.js` |
| **Espacio abierto:** reglas (`S.abi`, se prueban en Node) | `juego/src/abierto.js` |
| Vuelo libre, carta, botón de acción (`Acto`) y transiciones (`Paso`) | `juego/src/espacio.js` |
| Superficie, nave por dentro, estación: `this.usa(clave,x,y,nombre,acción)` pone una cosa que se usa | `juego/src/lugares.js` |
| Personaje, gente, máquinas y objetos en 3D | `juego/src/cuerpos.js` |
| Naves, torretas y cabina por dentro en 3D | `juego/src/naves.js` |
| Expedición, retos por código y Aula | `juego/src/rutas.js` (reglas) y `juego/src/expedicion.js` (pantallas) |
| **Caras: la ilustración manda.** Rasgos, piel, ánimos (`ANIMO`) y su paso al 3D (`Caras`) | `juego/src/ilustra.js` |
| **El puente con las otras historias** (`docs/PUENTE.md`): seis objetos; nunca nombran otro juego ni hacen falta | `juego/src/piezas.js`, textos `pz…` |
| Sprites de píxel sacados de la ilustración | `juego/src/sprites.js` |
| Personajes: medidas, trajes, pelo y armas | `juego/src/figuras.js` |
| Personajes: marcha, gestos, ánimo y caras (`Cuerpos.emo(u,'feliz',2)`) | `juego/src/vida.js` |
| Vehículos, carreras y obras: reglas (Node) y mundo. El vehículo montado es `this.carro3` (`this.mon` son las monedas de La Grieta) | `juego/src/carreras.js`, `juego/src/vehiculos.js` |
| Mares: `pisa('mar')`, clase `Mar`, paletas con clave de texto para no alargar `ERAS` | `juego/src/mares.js` |
| Mundo vivo: viento, animales, clima, sonido del lugar, frases (`this.dice(u,k)`), mantas y convoy | `juego/src/vivo.js`. No puede cambiar las reglas: `humo` lo revisa |
| Reglas de Las Anclas y La Grieta (niveles, equipo, premios) | `juego/src/progreso.js` |
| Salas, oleadas y botín de los dos modos | `juego/src/salas.js` |
| Combate de cada modo y sus pantallas | `juego/src/anclas.js`, `grieta.js` y `modos.js` |
| **Compañía en Las Anclas:** controles por persona, red directa por código y regalos | `juego/src/juntos.js`; se prueba con `JUNTOS=1 node tools/humo.mjs` |
| Viñetas y planetas | `juego/src/dibujo.js` |
| Menús | `juego/src/pantallas.js` |

## La luz
`juego/comun/luz.js` es el motor (igual en los dos juegos) y `juego/src/luz3d.js` lo usa. `Luz.lista()` dice si se puede; si no, se ve el dibujo clásico, que nunca se borra. Si cambias un dibujo que informa, cámbialo en los dos. Comprueba con `npm run luz [carpeta]`, que también guarda capturas.

**Los cuerpos** son modelos 3D con huesos, nunca siluetas con grosor: el autor lo pidió así. `Forma.masa`, `torno`, `tubo` y `cano` hacen las piezas; `hueso` y `dobla` las mueven. Miran hacia +z y miden una unidad de alto. `figura` (píxeles) queda solo para el dibujo clásico.

## Guardado
Llave `planetsatwar.v4`. Se agregan campos con valor por defecto; nunca se borran ni cambian de sentido. Una partida importada se limpia antes de usarse.

## Comprobar
`npm run construir && npm run prueba`. `npm run humo` antes de publicar; `LIBRE=cel:2 node tools/humo.mjs` corre solo una parte del espacio abierto. Si cambias vida, daño u oleadas de Las Anclas o La Grieta: `node tools/dificultad-modos.mjs`.

## Lo que no se negocia
No hay menú de modos: todo es un lugar del mundo libre (`mundo()`, `lugaresDe()`). Sin internet, nada que se pague da ventaja, ninguna ciencia inventada presentada como real, y sin material ajeno.
