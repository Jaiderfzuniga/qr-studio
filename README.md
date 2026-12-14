# QR Studio

Generador de códigos QR con diseño. Pega un enlace, texto, tu WiFi, un WhatsApp o tu tarjeta de contacto, elige un estilo y descarga el QR listo para imprimir.

## Qué tiene

- **Contenido**: enlace, archivo o imagen, texto, WiFi, WhatsApp, **contacto** (vCard: el teléfono ofrece guardarlo), **correo**, **SMS**, **ubicación** (abre Google Maps) y **evento** (se agrega al calendario).
- **Comprueba que se pueda escanear**: después de dibujar cada diseño, la página lo lee como un teléfono y avisa «✓ Se puede escanear» o «✗ No se pudo escanear».
- **PDF para imprimir** en tamaño real (3 a 15 cm), uno solo o una **hoja llena de stickers** con guías de corte, en Carta o A4.
- **Mis diseños**: guarda tus colores, estilo, textos y logo para usarlos con un clic, y recuerda el último diseño. Se guardan solo en tu navegador.
- **Instalable como app** en el celular o el PC, y funciona **sin internet**.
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

## Seguridad

- **Página:** Content-Security-Policy que solo permite código propio y las fuentes de Google; sin scripts incrustados, plugins ni formularios externos. Todo se procesa en el navegador: el contenido de tus QR no se envía a ningún servidor.
- **Servidor local:** solo este PC puede subir archivos (los teléfonos de la red solo pueden abrirlos); bloquea subidas lanzadas por otras páginas web, DNS rebinding, rutas fuera de la carpeta, URLs mal formadas y archivos de más de 300 MB. Los archivos que podrían ejecutar código (HTML, SVG, JS) se descargan en vez de abrirse y el resto se sirve aislado (`sandbox`).
- **Publicación:** el workflow usa permisos mínimos y acciones fijadas por SHA.

## Mantener la web al día

Después de cambiar algo en tu PC, doble clic en `Publicar cambios.bat`: trae lo último de GitHub, guarda tus cambios, los sube y GitHub Pages publica la nueva versión en 1 o 2 minutos.

## Estructura

```
public/        página (HTML, CSS, JS) — es lo que se publica
server.js      servidor local para la subida de archivos
```

Usa [qr-code-styling](https://github.com/kozakdenys/qr-code-styling) (MIT) para dibujar el código y [jsQR](https://github.com/cozmo/jsQR) (Apache 2.0) para comprobar que se lea.
