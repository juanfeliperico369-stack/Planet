# Planets At War · llaves, claves y secretos

> Aquí se dice **qué secretos existen, dónde se guardan y para qué sirven**. Los valores nunca se escriben en el repositorio, que es público.

| Secreto | Para qué | Dónde vive | Si se pierde o se filtra |
|---|---|---|---|
| Llave de firma de Android (`juegos-onezero.jks`) | Firma las APK y las AAB de los dos juegos | El autor la recibió en privado. Dos copias fuera de internet | **Perdida:** las APK ya instaladas no se podrán actualizar. **Filtrada:** pedir el cambio de llave en Play |
| Clave de esa llave (`firma.env`) | Abre la llave | Un gestor de contraseñas | Igual que la llave |
| Cuenta de Google Play | Publicar | El autor, con verificación en dos pasos | Recuperación de Google |
| Identificador de anuncios (AdMob) | Cobrar los anuncios | En la app cuando exista; no es secreto | Crear otro |
| Producto «todo» de Play | El desbloqueo de US$ 5 | La consola de Play | — |
| Enlace de donación | Recibir donaciones | `juego/juego.json`, campo `dona`; es público | Cambiarlo ahí |
| Cuentas de Steam, Epic y Apple | Publicar | El autor | — |

La huella pública (SHA‑256) del certificado, para comprobar que una APK es la auténtica:

`01:61:60:E5:40:4C:D2:83:93:EA:F2:89:87:E7:CF:31:AF:D3:E4:73:05:79:76:E3:E5:37:49:B5:67:46:45:E4`

## Compilar con firma
```bash
npm run construir
export JUEGO_LLAVE=/ruta/privada/juegos-onezero.jks
set -a; . /ruta/privada/firma.env; set +a      # JUEGO_CLAVE y JUEGO_ALIAS
gradle -p android assembleRelease bundleRelease
```
Sin esas variables compila igual, sin firmar.

## Conectar anuncios y compras
El juego ya llama a un puente opcional. Mientras no exista, muestra una tarjeta de la casa y no cobra nada. Para activarlo, `MainActivity` agrega un objeto llamado `Puente` con dos métodos:

| Método | Qué hace | Qué debe avisar |
|---|---|---|
| `anuncio()` | Muestra un intersticial | Al cerrarse: `window.finAnuncio()` |
| `comprar('todo')` | Abre el pago de US$ 5 | Al confirmarse el pago, el aviso que espera `juego/comun/nucleo.js` |

Hay que declarar los anuncios en la ficha de Play. Si la edad objetivo incluye menores de 13 años, solo se permiten redes aprobadas para familias y anuncios sin perfil. Lo más simple es declarar **13 años o más**.

## Reglas
- Un secreto que llegue a un commit se da por filtrado: se cambia, no basta con borrarlo.
- `.gitignore` ya excluye `*.jks`, `*.keystore`, `*.p12`, `llaves*` y `.env*`.
- Ninguna IA necesita la clave para programar. Solo se usa al firmar.
