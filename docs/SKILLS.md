# Planets At War · skills y cómo instalarlas en cada IA

| Skill | Para qué |
|---|---|
| `planets-at-war-desarrollo` | El mapa del código, las reglas y las pruebas de este juego |
| `plan-vivo-y-relevo` | La forma de trabajar del autor |
| `motor-city-diseno-ui` | Revisar pantallas y portadas |
| `motor-city-qa-playwright` | Pruebas en navegador móvil |
| `motor-city-web-moderna` | Plataforma web moderna |

Están en `.claude/skills/` y copiadas en `.agents/skills/`.

- **Claude Code:** las lee solas del repositorio. Para todos tus proyectos: `mkdir -p ~/.claude/skills && cp -r .claude/skills/* ~/.claude/skills/`
- **Codex (ChatGPT):** lee `AGENTS.md` y `.agents/skills/`. Para todos: `mkdir -p ~/.codex/skills && cp -r .agents/skills/* ~/.codex/skills/`
- **Gemini CLI y Antigravity:** leen `AGENTS.md` y `.agents/skills/`. Para todos: `mkdir -p ~/.gemini/skills && cp -r .agents/skills/* ~/.gemini/skills/`
- **Cursor:** lee `AGENTS.md`. Si no toma la skill, pídele que abra `.agents/skills/planets-at-war-desarrollo/SKILL.md`.
- **Claude, ChatGPT o Gemini en la web:** sube `PROTOCOLO-AUTOR.md` y el `SKILL.md` a los archivos del Proyecto o Gem.

Una skill se edita en `.claude/skills/` y se copia a `.agents/skills/`.
