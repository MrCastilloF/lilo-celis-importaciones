/* ============================================================
   LILO CELIS IMPORTACIONES — Catálogo de productos
   ------------------------------------------------------------
   EDITA AQUÍ los datos de cada producto:
   - id          : identificador único (no repetir)
   - nombre      : nombre comercial
   - categoria   : "juguetes" | "hogar" | "cocina" | "juegos" | "movilidad"
   - imagen      : ruta de la foto dentro del proyecto
   - precio      : texto visible (ej. "$ 65.000"); null = "por consultar"
   - alt         : texto alternativo descriptivo (SEO/accesibilidad)
   - descripcion : copia breve de marketing
   - tags        : etiquetas de estilo
   - disponible  : estado inicial true (Disponible) / false (Agotado)
   - nuevo       : true muestra el chip "🆕 Nuevo" en la ficha

   NOTA: los cambios de disponibilidad hechos desde el panel de
   administración (#admin) se guardan en LocalStorage del navegador
   y tienen prioridad sobre este archivo. Usa el panel →
   «Restaurar stock original» para volver a este estado.
   ============================================================ */

window.LILO_PRODUCTOS = [
  /* ---------------- Juguetes ---------------- */
  {
    id: "p01",
    nombre: "Lápiz de impresión 3D",
    categoria: "juguetes",
    imagen: "images/lapiz-impresion-3d.jpg",
    precio: "$ 65.000",
    alt: "Lápiz de impresión 3D recargable con filamentos de colores para crear figuras",
    descripcion: "¡Dibuja en el aire y crea tus propias figuras 3D! Recargable, fácil de usar e incluye filamentos de colores para dar rienda suelta a la imaginación.",
    tags: ["creativo", "tecnología", "regalo"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p02",
    nombre: "Moto eléctrica infantil estilo Harley",
    categoria: "juguetes",
    imagen: "images/moto-electrica-infantil.jpg",
    precio: "$ 350.000",
    alt: "Moto eléctrica para niños estilo Harley con luces y sonido, batería recargable",
    descripcion: "Aventura sobre ruedas para los más pequeños: luces, sonido y batería recargable. Un regalo que no van a olvidar.",
    tags: ["exterior", "eléctrico", "niños"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p03",
    nombre: "Casa de muñecas Dream Villa",
    categoria: "juguetes",
    imagen: "images/casa-munecas-dream-villa.jpg",
    precio: "$ 170.000",
    alt: "Casa de muñecas de varios pisos con muebles, piscina y accesorios en tonos rosados",
    descripcion: "El hogar de ensueño hecho realidad: múltiples habitaciones, muebles y accesorios para horas de juego e imaginación.",
    tags: ["muñecas", "imaginación", "set completo"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p04",
    nombre: "Megáfono de burbujas sonoro",
    categoria: "juguetes",
    imagen: "images/megafono-burbujas-sonoro.jpg",
    precio: "$ 80.000",
    alt: "Megáfono juguete que lanza burbujas con luces y sonido",
    descripcion: "¡Diversión a lo grande! Lanza cientos de burbujas con luces y sonido. Perfecto para el parque y las fiestas.",
    tags: ["aire libre", "luces", "diversión"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p05",
    nombre: "Cámara infantil con impresora",
    categoria: "juguetes",
    imagen: "images/camara-infantil-impresora.jpg",
    precio: "$ 95.000",
    alt: "Cámara digital infantil rosa con forma de gato e impresora instantánea de fotos",
    descripcion: "Captura e imprime tus mejores momentos al instante. Diseño tierno, resistente y súper fácil de usar para pequeñas fotógrafas.",
    tags: ["fotografía", "impresión", "regalo"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p06",
    nombre: "Casa Dream Castle para armar",
    categoria: "juguetes",
    imagen: "images/casa-dream-castle.jpg",
    precio: "$ 80.000",
    alt: "Castillo de juguete desarmable de dos pisos con muñeca y mascotas incluidas",
    descripcion: "Construye tu propio castillo de ensueño. Set con muñeca, mascotas y accesorios para jugar, armar y decorar.",
    tags: ["construcción", "muñecas", "creatividad"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p07",
    nombre: "Perro robot inteligente RC",
    categoria: "juguetes",
    imagen: "images/perro-robot-inteligente.jpg",
    precio: "$ 220.000",
    alt: "Perro robot de control remoto con luces LED, cámara y efectos",
    descripcion: "Tu nueva mascota tecnológica: se mueve, obedece comandos, tiene luces y trucos. Diversión e interacción garantizadas.",
    tags: ["robots", "tecnología", "interactivo"],
    nuevo: true,
    disponible: true
  },
  /* ---------------- Hogar & Organización ---------------- */
  {
    id: "p08",
    nombre: "Mesita de noche redonda 3 niveles",
    categoria: "hogar",
    imagen: "images/mesita-noche-redonda.jpg",
    precio: "$ 220.000",
    alt: "Mesita de noche organizadora redonda de tres niveles con detalles en madera",
    descripcion: "Ordena tu espacio con estilo. Tres niveles para tener todo a la mano, ideal para el cuarto o la sala.",
    tags: ["muebles", "organización", "decoración"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p09",
    nombre: "Organizador 2 cajones",
    categoria: "hogar",
    imagen: "images/organizador-2-cajones.jpg",
    precio: "$ 150.000",
    alt: "Mueble organizador compacto de dos cajones con estructura y superficie de madera",
    descripcion: "Compacto y funcional: perfecto para espacios pequeños. Mantiene todo en su lugar sin sacrificar estilo.",
    tags: ["minimalista", "almacenamiento", "hogar"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p10",
    nombre: "Organizador vertical 5 cajones",
    categoria: "hogar",
    imagen: "images/organizador-5-cajones.jpg",
    precio: "$ 295.000",
    alt: "Mueble organizador vertical de cinco niveles con cajones de tela y acabado en madera",
    descripcion: "Maximiza tu almacenamiento hacia arriba. Cinco cajones resistentes para ropa, zapatos o lo que necesites ordenar.",
    tags: ["almacenamiento", "vertical", "dormitorio"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p11",
    nombre: "Organizador vertical 4 cajones",
    categoria: "hogar",
    imagen: "images/organizador-vertical-4-cajones.jpg",
    precio: "$ 195.000",
    alt: "Torre organizadora delgada de cuatro cajones con diseño moderno",
    descripcion: "Delgado, moderno y práctico. Guarda ropa o documentos ocupando un mínimo de espacio.",
    tags: ["oficina", "orden", "moderno"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p12",
    nombre: "Cómoda ancha 5 cajones",
    categoria: "hogar",
    imagen: "images/comoda-5-cajones.jpg",
    precio: "$ 320.000",
    alt: "Cómoda baja y ancha con cinco cajones de tela y superficie de madera clara",
    descripcion: "Amplio almacenamiento con diseño moderno y estable. La aliada perfecta para tener tu habitación impecable.",
    tags: ["espacioso", "dormitorio", "estable"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p13",
    nombre: "Organizador de maquillaje giratorio 360°",
    categoria: "hogar",
    imagen: "images/organizador-maquillaje-giratorio.jpg",
    precio: "$ 55.000",
    alt: "Organizador cilíndrico de cosméticos con rotación de 360 grados y tapa transparente",
    descripcion: "Tu vanidad, organizada y siempre a la mano. Gira 360° y protege tus brochas y maquillaje con su tapa.",
    tags: ["belleza", "vanidad", "360°"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p14",
    nombre: "Organizador mixto repisas y cajones",
    categoria: "hogar",
    imagen: "images/organizador-mixto-repisas.jpg",
    precio: "$ 235.000",
    alt: "Mueble combinado con repisas abiertas y tres cajones de tela",
    descripcion: "Lo mejor de dos mundos: exhibe lo que amas en sus repisas y esconde el desorden en sus cajones.",
    tags: ["mixto", "funcional", "decoración"],
    nuevo: true,
    disponible: true
  },
  /* ---------------- Cocina & Bienestar ---------------- */
  {
    id: "p15",
    nombre: "Termo de acero 1000 ml",
    categoria: "cocina",
    imagen: "images/termo-acero-1000ml.jpg",
    precio: "$ 55.000",
    alt: "Termo de acero inoxidable de un litro con tapa hermética y estuche",
    descripcion: "Mantén tus bebidas frías o calientes por más tiempo. Un litro de capacidad, tapa hermética y estuche incluido.",
    tags: ["acero", "viaje", "1000ml"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p16",
    nombre: "Cafetera prensa francesa",
    categoria: "cocina",
    imagen: "images/cafetera-prensa-francesa.jpg",
    precio: "$ 45.000",
    alt: "Cafetera de prensa francesa de vidrio con filtro de acero inoxidable",
    descripcion: "Prepara café como un barista, sin electricidad. Vidrio de calidad y filtro de acero para el mejor sabor.",
    tags: ["café", "manual", "sin energía"],
    nuevo: true,
    disponible: true
  },
  /* ---------------- Juegos ---------------- */
  {
    id: "p17",
    nombre: "Mesa de billar familiar",
    categoria: "juegos",
    imagen: "images/mesa-billar-familiar.jpg",
    precio: "$ 195.000",
    alt: "Mesa de billar tamaño familiar de madera con paño verde para jugar en casa",
    descripcion: "Tardes de juego garantizadas para toda la familia. Tamaño compacto, se instala fácil y trae todo para empezar.",
    tags: ["familia", "madera", "entretenimiento"],
    nuevo: true,
    disponible: true
  },
  {
    id: "p18",
    nombre: "Mesa de billar madera premium",
    categoria: "juegos",
    imagen: "images/mesa-billar-madera.jpg",
    precio: "$ 195.000",
    alt: "Mesa de billar de madera robusta con bolas y tacos listos para jugar",
    descripcion: "Un clásico que nunca pasa de moda. Acabado en madera y accesorios incluidos para partidas emocionantes.",
    tags: ["clásico", "premium", "recreación"],
    nuevo: true,
    disponible: true
  },
  /* ---------------- Movilidad ---------------- */
  {
    id: "p19",
    nombre: "Monopatín eléctrico plegable",
    categoria: "movilidad",
    imagen: "images/monopatin-electrico-plegable.jpg",
    precio: "$ 750.000",
    alt: "Monopatín eléctrico plegable con luces LED y batería de larga duración",
    descripcion: "Muévete con estilo: plegable, con luces LED y batería de larga duración. Tu ciudad, sin tráfico y sin esfuerzo.",
    tags: ["eléctrico", "plegable", "urbano"],
    nuevo: true,
    disponible: true
  }
];
