# Planets At War · entrega a la IA central
*29 de diciembre de 2026 · versión 4.3.0 · La IA de apoyo que hizo este trabajo para aquí y cierra.*

El autor pidió parar, entregar lo hecho y estabilizar. Este archivo dice qué se hizo, qué está comprobado y qué falta. **Nada de lo pendiente se empezó.** El juego hermano tiene su propia entrega en `juanfeliperico369-stack/Duo`, en este mismo archivo.

## 1. Qué debe hacer la IA central
1. Verificar esta entrega contra el código. Las sospechas están marcadas como sospechas.
2. Resolver o descartar los pendientes de la sección 4, en ese orden.
3. Pasar la auditoría de `docs/PROMPT-AUDITORIA.md`. **Nunca se ha hecho**, y la fase 10 (estabilización total) depende de ella.
4. No agregar funciones hasta cerrar eso.

## 2. Qué se hizo
| Versión | PR | Qué trajo |
|---|---|---|
| 4.0.0 | #1 | El juego completo a partir de la V3 del autor: cien niveles, diez eras, tres finales, economía, vuelo, incursión en dos vistas, expedición, nueve lenguas, página, app de Android y documentos |
| 4.0.1 | #2 | Dificultad medida con un piloto automático y equilibrada |
| 4.1.0 | #3 | Motor de luz propio en WebGL2, con el dibujo clásico como respaldo |
| Programa de PC | #4 a #7 | Programa de PC con la versión de pago, revisión en equipos de GitHub y medida de la luz. La página dejó de publicar por error la versión de pago |
| 4.2.0 | #8 | Personaje, gente, máquinas, guardianes y objetos en 3D; expedición con rutas, retos y códigos; Aula; modo «Solo la historia» |
| 4.3.0 | #9 | Naves, nodriza, torretas y cabina en 3D; nivel a pie por sectores |

Todo entró por la rama `claude/happy-turing-9860l9`. Los PR los abrió y los unió esta misma IA cuando pasaba la prueba `comprobar`: **ninguna otra IA ni persona revisó el código antes de unirlo.** No quedan PR abiertos ni cambios sin subir en este repositorio.

- **Código:** `juego/src/`: `luz3d.js` (mundo y vuelo en 3D), `cuerpos.js` (personaje, gente y máquinas), `naves.js` (naves y cabina), `suelo.js` y `vuelo.js` (reglas y dibujo clásico), `rutas.js` y `expedicion.js`, `pantallas.js`. `juego/comun/` es el núcleo.
- **Documentos:** `RELEVO.md` (cómo seguir), `PLAN-VIVO.md` (cada pedido con su estado), `BIBLIA.md` (el juego), `BITACORA.md` (la historia).
- **Página:** https://juanfeliperico369-stack.github.io/Planet/

## 3. Qué está comprobado
| Qué | Resultado | Dónde se revisó |
|---|---|---|
| `npm run prueba` | En orden | 4.3.0 final |
| `npm run humo` | Limpio. El piloto no terminó a tiempo el nivel 62 | 4.3.0, antes de sumar escenas a `luz.mjs`, los documentos y la APK |
| `npm run luz` | En orden, con tres escenas nuevas (carguero, torretas y núcleo) | 4.3.0, por software |
| Sectores contra nivel completo | Imagen idéntica en cuatro escenas. El guion de comparación no quedó en el repositorio | 4.3.0, por software |
| Flujo «Equipos» | Windows, Linux y Mac con chip de Apple, en verde | 4.3.0, máquinas virtuales |
| Página y APK pública | La página trae la 4.3.0; la APK es igual a la del repositorio | 29‑dic |

**Nunca se ha probado:** un celular real, iPhone, mandos reales, Windows ARM ni Mac con Intel. Nadie nativo ha revisado las ocho lenguas distintas del español. Ninguna persona ha dado su opinión de la dificultad.

## 4. Qué falta o hay que revisar
1. **La nave nodriza perdió fluidez con la 4.3.0.** Misión 20, en el Mac virtual de GitHub, tamaño de celular. Es una sola toma por versión y esas máquinas varían; hay que repetirla antes de concluir.

   | Escena | Nivel de luz | 4.2.0 | 4.3.0 |
   |---|---|---|---|
   | Nodriza, celular | 2 | 60 | 34 |
   | Nodriza, celular | 3 | 60 | 38 |
   | Primera persona, 1920 × 1080 | 1 / 2 / 3 | 42 / 39 / 43 | 32 / 42 / 33 |
   | Desde arriba, 1920 × 1080 | 3 | 50 | 45 |

   El modelo nuevo multiplicó los vértices: la escena de la nodriza pasó de unos 36.000 a 201.000 por cuadro, y un vuelo común de 31.000 a 85.000. Por dónde empezar: bajar `Forma.fino` en `Naves.malla`, simplificar las ventanas y planchas de `Naves.nodriza`, o partirla en sectores.
2. **A pie se dibuja menos, pero no está demostrado que vaya más rápido.** Los vértices bajaron de 368.000 a 179.000 en primera persona y de 382.000 a 245.000 desde arriba. Los cuadros por segundo de la tabla no muestran una mejora.
3. **Posible fuga de memoria en el hangar (sospecha, sin medir).** `hangar()` crea una nave nueva cada vez que se abre y no se ve quién suelta su malla (`Vitrina` en `cuerpos.js`, `Naves.malla` en `naves.js`).
4. **Sobra código en `Naves.nucleo`:** la línea `F.punta(0,0,0,0,0,3,…)` agrega triángulos sin tamaño. No se ve, pero no sirve.
5. **Los niveles 2, 20 y 62** pueden quedar sin terminar con el piloto automático. Falta que los juegue una persona.
6. **Documentos atrasados:** en `RELEVO.md` faltan `cuerpos.js`, `naves.js`, `rutas.js` y `expedicion.js` en el mapa, dice 26 escenas de luz y trae medidas de fluidez viejas.
7. **Pedidos a medias:** el mundo abierto es una galaxia por mapa, no un mundo continuo; no hay cooperativo dentro de este juego; las expansiones son solo propuestas.

## 5. Lo que depende del autor
- Probarlo en un celular real y anotar lo que falle.
- Confirmar que guarda la llave de firma de Android, que se le entregó el 28 de diciembre. No está en el repositorio. Sin ella no se puede actualizar la app; quien compile debe pedírsela a él y **nunca** subirla.
- Cuentas de Google Play, Steam y Apple, red de anuncios y enlace de donación. El juego ya tiene el puente, pero hoy no cobra ni muestra anuncios de terceros.
- Registro en la DNDA y consulta de marca en la SIC.
- Decidir si el código se muda a un repositorio privado antes de vender la versión de PC (`ARCHIVO-PRIVADO.md`). Hoy el código es público, y con él cualquiera puede armar esa versión.
- Las demás preguntas están en `PREGUNTAS-PENDIENTES.md`.

## 6. Pendiente en otro repositorio
En `juanfeliperico369-stack/Todo`, el PR #7 (skills de los dos juegos) sigue abierto y sus copias ya están atrasadas: conviene traer las de aquí antes de unirlo. La página de `Todo` no se publica: la última ejecución falló porque la protección del entorno no permite `main`, y eso lo cambia el autor en los ajustes. Los PR #2 y #4 son de otras sesiones.

## 7. Reglas que no se pueden romper
- La partida vive en `planetsatwar.v4`: se agregan campos, no se borran.
- `juego/comun/`, los `.cjs` de `pc/` y `construir`, `pc`, `pc-prueba` y `luz-tiempo` de `tools/` son iguales en los dos juegos. Hoy coinciden; un cambio va en ambos.
- Un solo HTML, sin librerías ni internet. El dibujo clásico no se borra: es el respaldo.
- Nadie sube directo a `main`, nunca `push --force`, nunca llaves ni datos personales.
- La versión de pago (`dist/pago`, `dist/pc`) no se publica ni se sube.

## 8. Cómo comprobarlo
```bash
npm run construir && npm run prueba   # menos de un minuto
npm run humo                          # recorre las pantallas en Chromium
npm run luz                           # escenas del motor de luz
```
Los cuadros por segundo de verdad se miden con `npm run luz-tiempo` en un equipo con tarjeta gráfica, o lanzando «Equipos» en Actions.
