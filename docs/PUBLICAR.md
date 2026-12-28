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
`dist/pago/index.html` es la versión sin anuncios ni tienda. Para Steam falta envolverla en un ejecutable propio (Electron o Tauri) y conectar los logros. **No está hecho.** Los ZIP de la página abren el juego en una ventana del navegador del equipo: sirven para la web, no para Steam.

## Cada versión nueva
1. Sube `version` en `package.json`.
2. `npm run construir && npm run prueba && npm run humo`.
3. Compila y firma Android (`LLAVES-Y-SECRETOS.md`), copia la APK a `web/descargas/` y vuelve a construir.
4. `npm run documentos`, la bitácora y el relevo.
