# 🛍️ Lilo Celis Importaciones | Productos con estilo

Nueva versión del sitio de **Lilo Celis**, ahora como **Lilo Celis Importaciones**:
escaparate juvenil y de alto impacto (tema claro "Aurora") para un catálogo de
productos de importación (juguetes, hogar, cocina, juegos y movilidad).
100% en español y totalmente responsive.

> **Sin carrito ni pasarela de pagos.** El único canal de contacto y conversión
> es WhatsApp: **+57 315 298 5298**, con mensaje predefinido que incluye el
> nombre exacto de cada producto. Incluye la sección **«Vende Conmigo»** para
> distribuidores y revendedores.

Reutiliza íntegramente la arquitectura del proyecto original `lilo-celis-web`
(mismos `app.js`, `styles.css`, panel admin y lógica de stock).

---

## 🚀 Cómo verla

No necesita compilación. Basta con abrir `index.html` en el navegador, o servir
la carpeta con cualquier servidor estático:

```bash
# Opción 1: simplemente abre index.html con doble clic
# Opción 2: servidor local (recomendado)
npx serve .        # o: python -m http.server 8080
```

## 📁 Estructura

```
lilo-celis-importaciones/
├── index.html            # Página (aviso "Nuevos Productos", hero, catálogo, Vende Conmigo, footer)
├── css/styles.css        # Estilos tema claro "Aurora" + componentes nuevos, responsive
├── js/products-data.js   # 📦 Catálogo de 19 productos (edita aquí)
├── js/app.js             # Lógica: filtros, modal, stock, WhatsApp, panel admin, chip "Nuevo"
└── images/               # 19 fotos de productos con nombres SEO
```

## 📦 Gestionar el catálogo (productos)

Todo el catálogo vive en **`js/products-data.js`**. Cada producto tiene:

```js
{
  id: "p01",
  nombre: "Lápiz de impresión 3D",
  categoria: "juguetes",          // juguetes | hogar | cocina | juegos | movilidad
  imagen: "images/lapiz-impresion-3d.jpg",
  precio: "$ 65.000",             // visible en tarjeta y modal (null = "por consultar")
  alt: "Texto alternativo descriptivo (SEO)",
  descripcion: "Copia breve de marketing...",
  tags: ["creativo", "tecnología", "regalo"],
  nuevo: true,                    // muestra el chip "🆕 Nuevo"
  disponible: true                // estado inicial: true / false
}
```

## 🟢 Gestión de stock (Disponible / Agotado)

1. **Panel de administración (recomendado):** abre la página y agrega `#admin`
   a la URL (o toca «⚙️ Admin» en el footer). PIN por defecto: **1234**.
   Marca cada producto con un interruptor, cambia el PIN, restaura el stock
   original o **Exporta JSON**.
2. **Editar el archivo:** cambia `disponible: true` → `false` en
   `js/products-data.js` y vuelve a publicar (estado igual para todos).
3. **LocalStorage:** los cambios del panel se guardan con la clave `lilo_stock_v1`.

## 🤝 "Vende Conmigo"

El botón del menú, la sección `#vende` y el CTA final abren WhatsApp con el
mensaje para distribuidores. Para cambiar el texto, edita los enlaces
`wa.me/573152985298?text=...` en `index.html`.

## 🛠 Tecnologías

HTML5 · CSS3 (variables, grid, animaciones) · JavaScript vanilla (sin
dependencias ni build). 100% estático: GitHub Pages, QwenWork Pages, Netlify,
Vercel o cualquier hosting.
