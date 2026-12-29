# Planets At War · cómo se publica

## La web
1. Unir la rama de trabajo a `main` por PR.
2. En GitHub: Settings → Pages → Source: **GitHub Actions**.
3. El flujo `.github/workflows/pruebas.yml` prueba, arma y publica. Queda en https://juanfeliperico369-stack.github.io/Planet/

## Google Play
1. Sube el `.aab` firmado, no la APK.
2. **Seguridad de los datos:** no recoge ni comparte nada. Cambia si se conectan anuncios.
3. **Clasificación de contenido:** violencia leve contra máquinas, sin sangre. Trata la guerra y el desplazamiento con tono sereno.
4. La política de privacidad es `privacidad.html` de la página.
5. Prueba cerrada: 12 personas durante 14 días seguidos si la cuenta es personal y nueva.
6. Las imágenes de la ficha salen de `web/arte/`.

## iPhone
El juego ya se puede agregar a la pantalla de inicio desde Safari. Para la App Store se envuelve `dist/tienda/index.html` en un WKWebView con Xcode. **No está hecho**: necesita un Mac y la cuenta de Apple.

## Steam, Epic, GOG, Microsoft y Amazon
`npm run construir && npm run pc` arma el programa propio de PC con la versión de pago, sin anuncios ni tienda. Sale en `dist/pc/`, un ZIP por sistema: Windows (normal y ARM), Linux y Steam Deck, y Mac (Apple e Intel). Para armar uno solo: `npm run pc -- windows`.

`npm run pc-prueba` abre el programa de verdad y revisa que guarde, recupere la partida y no salga a internet. El flujo «Equipos» de GitHub lo hace en Windows, Mac (Apple) y Linux. **Windows ARM y Mac Intel se arman, pero no se han abierto.**

- **Nunca se publican en la página ni se suben al repositorio.** Es lo que se vende.
- **Partida en la nube de Steam:** en Steamworks, Auto-Cloud, archivo `partida.json` en `%APPDATA%\Planets At War` (Windows), `~/.config/Planets At War` (Linux) o `~/Library/Application Support/Planets At War` (Mac).
- **Windows sin firma** muestra un aviso azul fuera de Steam. Dentro de Steam no. Un certificado propio se compra aparte.
- **Mac** pide firma y notarización de Apple (cuenta de US$ 99 al año). Sin eso, el sistema bloquea la primera apertura.
- **Falta:** las cuentas del autor y los logros de Steam, que necesitan el número de aplicación que da Steam.
- Los ZIP pequeños de la página son la versión gratis y abren en el navegador del equipo.

## Cada versión nueva
1. Sube `version` en `package.json`.
2. `npm run construir && npm run prueba && npm run humo`.
3. Compila y firma Android (`LLAVES-Y-SECRETOS.md`), copia la APK a `web/descargas/` y vuelve a construir.
4. `npm run documentos`, la bitácora y el relevo.
