// Datos de productos para poblar Firestore (también usados como fallback local)
// Ejecutá src/firebase/seedProducts.js una sola vez para subir estos productos a tu base de datos

export const mockProducts = [
  // ── REMERAS ──────────────────────────────────────────────────
  {
    id: "rem-001",
    name: "Remera Oversize Essential",
    price: 4500,
    stock: 20,
    category: "remeras",
    description:
      "Corte oversize con caída perfecta. Confeccionada en algodón peinado 180 g/m². El básico que no puede faltar en ningún guardarropa cápsula.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
  },
  {
    id: "rem-002",
    name: "Remera Manga Larga Minimalista",
    price: 5200,
    stock: 15,
    category: "remeras",
    description:
      "Silueta relaxed en algodón lycra. Manga larga con terminaciones al bies. Versátil para todas las temporadas.",
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
  },
  {
    id: "rem-003",
    name: "Remera Crop Estructurada",
    price: 3800,
    stock: 10,
    category: "remeras",
    description:
      "Diseño crop de largo midi con hombros levemente pronunciados. Tejido compacto anti-pilling. Ideal para combinar con pantalones de tiro alto.",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
  },
  {
    id: "rem-004",
    name: "Remera Básica Premium",
    price: 4000,
    stock: 25,
    category: "remeras",
    description:
      "El clásico redefinido. Algodón supima de origen peruano, suavidad superior. Corte recto con costuras reforzadas.",
    image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600&q=80",
  },

  // ── PANTALONES ───────────────────────────────────────────────
  {
    id: "pan-001",
    name: "Pantalón Wide Leg Fluido",
    price: 8900,
    stock: 12,
    category: "pantalones",
    description:
      "Tejido viscosa con caída sedosa. Pierna ancha de tiro alto, cintura elástica forrada. Silueta arquitectónica y cómoda.",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80",
  },
  {
    id: "pan-002",
    name: "Jean Mom Fit Vintage",
    price: 7500,
    stock: 8,
    category: "pantalones",
    description:
      "Denim 100% algodón stone-washed. Tiro alto con cintura en fruncido, pierna recta levemente cónica. El pantalón de colección permanente.",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80",
  },
  {
    id: "pan-003",
    name: "Pantalón Cargo Oversize",
    price: 9200,
    stock: 5,
    category: "pantalones",
    description:
      "Gabardina técnica con bolsillos de parche laterales. Doble tiro ajustable, bajo con velcro. Estética utility-fashion.",
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80",
  },
  {
    id: "pan-004",
    name: "Pantalón Palazzo Satinado",
    price: 10500,
    stock: 7,
    category: "pantalones",
    description:
      "Seda italiana con acabado satinado. Palazzo de pierna ultra-ancha y tiro bajo. Para ocasiones donde la elegancia es imprescindible.",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80",
  },

  // ── ACCESORIOS ───────────────────────────────────────────────
  {
    id: "acc-001",
    name: "Bolso Tote Canvas",
    price: 6800,
    stock: 18,
    category: "accesorios",
    description:
      "Canvas 100% algodón natural sin blanquear. Asas largas reforzadas. Interior con bolsillo con cierre. Capacidad 15 litros.",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",
  },
  {
    id: "acc-002",
    name: "Cinturón Cuero Clásico",
    price: 3200,
    stock: 22,
    category: "accesorios",
    description:
      "Cuero bovino curtido al vegetal. Hebilla de latón envejecido. Talle ajustable. El accesorio que define el look.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
  },
  {
    id: "acc-003",
    name: "Gorra Estructurada",
    price: 2800,
    stock: 30,
    category: "accesorios",
    description:
      "Six panel en gabardina cotton-twill. Visera curvada, cierre trasero de metal ajustable. Logo bordado en tono.",
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&q=80",
  },
  {
    id: "acc-004",
    name: "Bufanda Lana Merino",
    price: 4100,
    stock: 14,
    category: "accesorios",
    description:
      "Lana merino extrafina 18.5 microns. Tejido en punto jersey doble faz. 180 × 30 cm. Suave, cálida, sin picazón.",
    image: "https://images.unsplash.com/photo-1601924638867-3a6de6b7a500?w=600&q=80",
  },
]
