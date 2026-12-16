# Objetivos específicos · Río Elqui / Vicuña

Lámina interactiva (`index.html`) que explica de una vez los ocho objetivos específicos del estudio geomático del tramo urbano del río Elqui: título, logo INACAP, 8 miniaturas-ícono animadas (SVG, ssets/iconos.js) en grilla 4×2 con su objetivo, fondo blanco para convivir con diapositivas blancas, y música ambiental suave. `recorrido.html` es la vista detallada, un objetivo a la vez.

## Uso
- Abrir `index.html` (doble clic) o publicar la carpeta con GitHub Pages.
- Cada ícono se mueve solo; clic en una tarjeta la amplía. **Recorrer los 8 objetivos** los destaca uno tras otro con música.
- Enlace directo a un objetivo: `index.html#4` (útil para incrustar o enlazar desde una PPT).

| Tecla | Acción |
|---|---|
| ← → | Objetivo anterior / siguiente |
| Espacio | Recorrido automático |
| A | Miniatura animada / fija |
| R | Reiniciar animación |
| F | Pantalla completa del visor |
| M | Música on/off |
| V | Modo voz (baja la música para hablar) |

## Música
Se sintetiza en el navegador con Web Audio (`assets/musica.js`), sin archivos de audio. Es una pieza **original** de estilo contemplativo (órgano suave + arpegio + eco); cada objetivo cambia el acorde. Volumen bajo por defecto, control de volumen y botón **Voz** que la baja aún más.
No incluye música de películas: el repositorio no distribuye material con derechos de autor.

## Estructura
`index.html` · `assets/` (estilos, datos, música, lógica) · `img/` (miniaturas fijas y río) · `video/` (animaciones canvas de cada miniatura).


