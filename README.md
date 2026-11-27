# Calendario de adviento para Alba

Web estática con 24 puertas que se desbloquean solas, una cada día del 1 al 24 de diciembre. Sin build y sin dependencias.

## Personalizarlo
- Edita solo `contenido.js`: nombres, año y lo que hay detrás de cada puerta (texto, foto, enlace, emoji).
- Las fotos van en `fotos/` (p. ej. `fotos/04.jpg`). Si una foto no existe, simplemente no se muestra.

## Probar en local
```bash
python -m http.server 5180 --bind 127.0.0.1
```
Direcciones útiles (solo funcionan en tu ordenador; publicadas no hacen nada):
- `http://127.0.0.1:5180/?revisar`: los 24 días abiertos en una cuadrícula para repasarlo todo. No marca nada como abierto.
- `http://127.0.0.1:5180/?hoy=2026-12-10`: simula otra fecha. Añade `&portada` para ver siempre la puerta de entrada (normalmente sale una vez por sesión).

Las puertas abiertas se guardan en el `localStorage` de cada navegador y de cada dirección: lo que abras probando en local no afecta a la web publicada.

## Publicado
- Repositorio: `AlejandroPD05/calendario-alba` (público), servido con GitHub Pages desde `main`.
- Dirección: `https://alejandropd05.github.io/calendario-alba/`.
- Para actualizarlo, haz `git push`; Pages lo vuelve a publicar en un par de minutos. Si cambias `app.js`, `decor.js`, `contenido.js` o `estilos.css`, sube su `?v=` en `index.html` para que los navegadores no usen la versión anterior.

Todo el contenido está en `contenido.js`: quien tenga el enlace (o vea el repositorio) puede leer los días por adelantado si mira el código.
