# Computronic Lelo

Landing page profesional para **Computronic Lelo**, un negocio de servicios técnicos y digitales. Está diseñada con HTML, CSS y JavaScript puro, enfoque mobile-first y conversión directa a WhatsApp.

No incluye precios y no requiere compilación, dependencias ni base de datos.

## Estado de publicación

La landing está preparada para GitHub y Netlify:

- `index.html` está en la raíz.
- `styles.css`, `script.js`, favicon y portada social usan rutas relativas públicas.
- Todos los botones de WhatsApp toman el número `51969252343` desde una sola configuración.
- El diseño fue comprobado en celular, tablet y computadora, sin desbordamiento horizontal.
- Las secciones reservan espacio para que el menú fijo no tape sus títulos.
- No contiene precios ni rutas locales del equipo.

## Abrir localmente

Puedes abrir `index.html` directamente en el navegador. Para una prueba más fiel, inicia un servidor local desde la carpeta del proyecto:

```bash
python3 -m http.server 8000
```

Luego visita `http://localhost:8000`.

## Cambiar WhatsApp y datos del negocio

Abre `script.js` y edita el objeto `SITE_CONFIG` ubicado al inicio del archivo:

```js
const SITE_CONFIG = {
  businessName: "Computronic Lelo",
  whatsapp: {
    number: "51969252343",
    displayNumber: "969 252 343",
    message: "Mensaje que recibirá el cliente...",
  },
  social: {
    facebook: "",
    instagram: "",
    tiktok: "",
  },
};
```

El número debe incluir el código de país, sin `+`, espacios ni guiones. Para Perú se antepone `51`. Todos los botones usan automáticamente esta misma configuración.

## Publicar en GitHub

1. Crea un repositorio nuevo y vacío en GitHub.
2. Desde esta carpeta, inicia Git y guarda el proyecto:

```bash
git init
git add .
git commit -m "Publicar landing de Computronic Lelo"
git branch -M main
git remote add origin URL_DE_TU_REPOSITORIO
git push -u origin main
```

## Publicar en Netlify

1. Ingresa a [Netlify](https://www.netlify.com/) y elige **Add new site → Import an existing project**.
2. Conecta GitHub y selecciona el repositorio.
3. La configuración incluida en `netlify.toml` usa `.` como carpeta de publicación y no necesita comando de compilación.
4. Publica el sitio.
5. Cuando tengas la URL final, reemplaza `assets/og-cover.svg` en la etiqueta `og:image` de `index.html` por la URL absoluta, por ejemplo `https://tu-sitio.netlify.app/assets/og-cover.svg`.

Cada nuevo `git push` volverá a publicar automáticamente la página en Netlify.

## Estructura

```text
.
├── assets/
│   ├── favicon.svg
│   └── og-cover.svg
├── .gitignore
├── index.html
├── netlify.toml
├── styles.css
├── script.js
└── README.md
```

- `index.html`: contenido, estructura semántica y metadatos SEO.
- `styles.css`: identidad visual, animaciones y diseño responsive.
- `script.js`: configuración central, WhatsApp, menú y animaciones.
- `assets/`: favicon e imagen social preparada.
