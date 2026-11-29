# QR Studio

Generador de códigos QR con diseño. Pega un enlace, texto, tu WiFi o un WhatsApp, elige un estilo y descarga el QR listo para imprimir.

## Qué tiene

- **27 estilos**: Mi marca (Escudo Digital, Papel, Panel diagonal, Identificar, Proteger, Recuperar, Holograma), Elegante (Mármol y oro, Noir de lujo, Oro rosa, Esmeralda, Botánico, Art Déco, Dorado clásico), Juego, Anime, Minimalista, Cyberpunk, Vaporwave, Terror, Graffiti, Galaxia y Hacker.
- Título, subtítulo, 19 tipografías, forma de puntos y esquinas, colores, degradado y logo en el centro.
- **Animación al crear según el estilo**: barrido diagonal, escaneo holográfico, destello dorado, lluvia de pétalos, pop kawaii, impacto manga, glitch, píxel a píxel, hiperespacio, pergamino, parpadeo de terror, spray y lluvia de código.
- Descarga en PNG, **video animado** (MP4/WebM, ideal para estados y redes), el QR solo en SVG o copiar al portapapeles.
- Aviso cuando los colores tienen poco contraste y el QR podría no leerse.
- Modo claro y oscuro.

## Usarlo en línea

Abre **https://jaiderfzuniga.github.io/qr-studio/**. Todo funciona en el navegador, menos la subida directa de archivos: para un archivo, súbelo a Drive o Dropbox y pega el enlace.

## Usarlo en tu PC (con subida de archivos)

Necesitas [Node.js](https://nodejs.org) 18 o superior.

```bash
npm start
```

O doble clic en `Iniciar QR Studio.bat` en Windows. Se abre en http://localhost:5190.

En la versión local puedes arrastrar cualquier archivo (PDF, Word, imagen, video…): se guarda en `uploads/` y el QR lo abre desde cualquier teléfono conectado a tu misma red WiFi mientras el programa esté abierto.

## Mantener la web al día

Después de cambiar algo en tu PC, doble clic en `Publicar cambios.bat`: trae lo último de GitHub, guarda tus cambios, los sube y GitHub Pages publica la nueva versión en 1 o 2 minutos.

## Estructura

```
public/        página (HTML, CSS, JS) — es lo que se publica
server.js      servidor local para la subida de archivos
```

Usa [qr-code-styling](https://github.com/kozakdenys/qr-code-styling) (MIT) para dibujar el código.
