# Planets At War · el archivo privado

Los repositorios son públicos. Hay cosas que deben vivir aparte, en un repositorio privado o en un disco del autor.

## Qué va en lo privado
| Carpeta | Qué guarda |
|---|---|
| `llaves/` | La llave de firma y su clave. Mejor en un gestor de contraseñas que en Git |
| `derechos/` | Certificados de la DNDA, radicados de la SIC, el ZIP que se registró y sus huellas |
| `pruebas/` | Conversaciones con las IA exportadas, documentos originales de 2024, capturas con fecha |
| `cuentas/` | Qué cuentas existen y con qué correo. Sin contraseñas |
| `finanzas/` | Facturas, reportes de las tiendas, impuestos |
| `personas/` | Correos de quienes prueban el juego. Se borran cuando ya no hagan falta |

## Qué se queda público
La página, el juego, las APK, la historia, el plan vivo y las reglas de trabajo.

## Si mudas el código a un repositorio privado
1. Crea el repositorio privado y sube la historia completa con `git push --mirror`. La historia es prueba de autoría: no se reescribe.
2. Deja en el público solo el contenido de `dist/`, el README y el aviso de derechos.
3. GitHub Pages en un repositorio privado pide un plan de pago; por eso la página se queda en el público.
4. Lo que ya fue público puede tener copias. Pasarlo a privado protege lo nuevo, no borra lo viejo.

**Revisar antes de publicar cualquier cosa:** que no tenga correos, teléfonos, cédula, direcciones ni claves.
