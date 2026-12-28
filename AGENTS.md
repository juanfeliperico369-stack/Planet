# Instrucciones para agentes (Claude, Codex, Gemini, Antigravity, Cursor…) · Planets At War

> **Protocolo del autor (vale para toda IA y manda sobre lo viejo): `PROTOCOLO-AUTOR.md`.**

Lee en este orden:
1. `docs/RELEVO.md`: el prompt, el estado y lo que no se ha probado;
2. `docs/PLAN-VIVO.md`: cada pedido con su estado y las diez fases;
3. la skill `planets-at-war-desarrollo` (`.claude/skills/`, copia en `.agents/skills/`): el mapa del código y sus reglas;
4. `docs/BIBLIA.md`: el juego.

- **Comprobar:** `npm run construir && npm run prueba`. `npm run humo` y las pruebas largas, antes de publicar o cuando el autor lo pida.
- **Ramas:** nadie sube directo a `main`. Rama y PR. Nunca `push --force`. Nunca llaves ni datos personales.
- **`juego/comun/` es igual en este juego y en Duo Blaster:** si lo cambias, cópialo al otro repositorio.
- **Al terminar:** estados en el plan, una línea en `docs/BITACORA.md` y el relevo al día.
