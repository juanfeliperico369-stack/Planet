# Planets At War · simulación de ganancias

> La arma `node tools/ganancias.mjs` con los supuestos de `tools/ganancias.json`. El detalle mes a mes está en `docs/ganancias.csv` y se abre en Excel. Es una simulación, no una promesa: el juego todavía no tiene ventas ni descargas medidas.

## La conclusión
- Una descarga de Android deja entre **US$ 0,019** y **US$ 0,092**. Con un anuncio por nivel y un solo pago de US$ 5, el dinero depende del **volumen** de descargas.
- En tres años queda, después de costos: **Prudente US$ 607 · Medio US$ 11.153 · Bueno US$ 104.798**.
- El plan de 2024 calculaba US$ 126.000 netos al año con 50.000 descargas y US$ 1 por jugador activo al mes. Con un anuncio por nivel y un solo pago, esa cifra **no es realista**: 50.000 descargas dejan unos pocos miles de dólares. Para acercarse a ella harían falta más de un millón de descargas o un éxito en PC.

## Tres escenarios a 36 meses (en dólares)
|  | Prudente | Medio | Bueno |
|---|---:|---:|---:|
| Descargas de móvil | 5.799 | 48.324 | 386.594 |
| Copias de PC | 275 | 2.402 | 17.158 |
| Anuncios | 24 | 628 | 13.917 |
| Desbloqueo de US$ 5 | 87 | 1.446 | 21.688 |
| Donaciones | 29 | 363 | 3.271 |
| PC (Steam y otras) | 1.064 | 9.313 | 66.519 |
| Costos | -597 | -597 | -597 |
| **Queda** | **607** | **11.153** | **104.798** |
| Año 1 / 2 / 3 | 358 / 149 / 100 | 6.345 / 2.635 / 2.173 | 61.739 / 23.454 / 19.605 |
| Mes en que se recupera lo gastado | 8 | 1 | 1 |

## Los supuestos
|  | Prudente | Medio | Bueno | De dónde sale |
|---|---:|---:|---:|---|
| Descargas de móvil en el mes 1 | 600 | 5.000 | 40.000 | Supuesto. No hay audiencia previa |
| Niveles que supera una persona, en promedio | 5 | 8 | 12 | Supuesto. Se mide en la prueba cerrada |
| Anuncios que sí llegan | 55,0 % | 65,0 % | 75,0 % | Supuesto: sin internet no hay anuncio |
| US$ por cada mil anuncios | 1,5 | 2,5 | 4,0 | Supuesto prudente para Latinoamérica. En EE. UU. un intersticial de iPhone llega a US$ 23 [1] |
| Personas que pagan el desbloqueo | 0,4 % | 0,8 % | 1,5 % | Supuesto. Muy por debajo de los promedios de AppsFlyer [2], que miden juegos con tienda agresiva |
| Visitas a la web en el mes 1 | 800 | 5.000 | 30.000 | Supuesto |
| Visitas que donan | 0,1 % | 0,2 % | 0,3 % | Supuesto |
| Copias de PC en su primer mes | 40 | 350 | 2.500 | Supuesto. El juego de pago mediano de 2026 en Steam vendió cerca de US$ 1.728 en total [3] |

Comunes: precio de PC US$ 9.99; 70 % de ese precio en promedio por las rebajas; 10 % de devoluciones; 12 % de impuestos a la venta; comisión de 15 % en móvil y 30 % en PC; las descargas caen 12 % cada mes hasta un piso de 12 %. Costos: US$ 45 al empezar, US$ 120 al entrar a PC (mes 7) y US$ 12 al mes. **No incluye** el sueldo del autor, la publicidad ni el impuesto de renta.

## Qué mueve la aguja
1. **Llegar a más gente.** Duplicar las descargas duplica todo lo del móvil. Subir el precio del desbloqueo casi no se nota.
2. **Que la gente llegue al nivel 10.** Es un anuncio más por nivel y es cuando alguien decide pagar.
3. **PC.** Una sola copia deja lo mismo que 90 descargas de móvil del escenario Medio.

## Fuentes
1. [Playio, eCPM de juegos 2026](https://blog.playio.co/mobile-game-ecpm-benchmarks-2026).
2. [AppsFlyer 2026, resumido por GameDev Reports](https://gamedevreports.substack.com/p/appsflyer-app-monetization-in-2026).
3. [Mezha, estadísticas de Steam 2026](https://mezha.ua/en/news/steam-games-statistics-315726/). Es una estimación hecha a partir de las reseñas.
