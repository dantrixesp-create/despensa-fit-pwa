/* ==========================================================================
   DESPENSA FIT - MICRO-ARCHIVO: MERCADONA (HACENDADO)
   ========================================================================== */

const PRODUCTOS_MERCADONA = [
  {
    id: 'merc-queso-batido-500',
    ingredienteId: 'queso_fresco_batido',
    categoriaSuper: 'meriendas',
    supermercado: 'mercadona',
    nombre: 'Queso fresco batido desnatado 0% MG Hacendado',
    formato: 'Tarrina 500 g',
    precio: 1.10,
    precioUnidad: '2,20 €/kg',
    etiquetaSalud: '0% grasa · 8 g prot/100g · Merienda top',
    etiquetasBusqueda: ['queso batido', 'quark', 'merienda', 'postre', 'yogur']
  },
  {
    id: 'merc-yogur-proteinas-pack4',
    ingredienteId: 'yogur_proteico',
    categoriaSuper: 'meriendas',
    supermercado: 'mercadona',
    nombre: 'Yogur +Proteínas natural Hacendado (Pack 4)',
    formato: '4 x 120 g (480 g)',
    precio: 1.35,
    precioUnidad: '2,81 €/kg',
    etiquetaSalud: '48 g proteína por pack · Sin azúcares añadidos',
    etiquetasBusqueda: ['yogur proteico', 'merienda', 'postre', 'proteinas']
  },
  {
    id: 'merc-yogur-proteinas-sabores',
    ingredienteId: 'yogur_proteico',
    categoriaSuper: 'meriendas',
    supermercado: 'mercadona',
    nombre: 'Yogur +Proteínas fresa o arándanos Hacendado (Pack 4)',
    formato: '4 x 120 g (480 g)',
    precio: 1.60,
    precioUnidad: '3,33 €/kg',
    etiquetaSalud: '40 g proteína por pack · Bajo en grasa',
    etiquetasBusqueda: ['yogur proteico', 'merienda', 'fresa', 'arandanos']
  },
  {
    id: 'merc-kefir-natural-500',
    ingredienteId: 'yogur_griego',
    categoriaSuper: 'meriendas',
    supermercado: 'mercadona',
    nombre: 'Kéfir natural suave Hacendado',
    formato: 'Bote 500 g',
    precio: 1.45,
    precioUnidad: '2,90 €/kg',
    etiquetaSalud: 'Probiótico natural · Sin azúcares añadidos',
    etiquetasBusqueda: ['kefir', 'yogur', 'merienda', 'desayuno']
  },
  {
    id: 'merc-claras-300',
    ingredienteId: 'claras_huevo',
    categoriaSuper: 'proteinas',
    supermercado: 'mercadona',
    nombre: 'Claras de huevo líquidas pasteurizadas Hacendado',
    formato: 'Botella 300 ml (9 claras)',
    precio: 1.70,
    precioUnidad: '5,67 €/L',
    etiquetaSalud: 'Proteína pura · 0% grasa',
    etiquetasBusqueda: ['claras', 'huevo', 'tortitas', 'revuelto']
  },
  {
    id: 'merc-claras-1l',
    ingredienteId: 'claras_huevo',
    categoriaSuper: 'proteinas',
    supermercado: 'mercadona',
    nombre: 'Claras de huevo líquidas pasteurizadas Hacendado',
    formato: 'Botella 1 L (30 claras)',
    precio: 2.75,
    precioUnidad: '2,75 €/L',
    etiquetaSalud: 'Formato ahorro · Proteína pura',
    etiquetasBusqueda: ['claras', 'huevo', 'tortitas']
  },
  {
    id: 'merc-pavo-lonchas-92',
    ingredienteId: 'pavo',
    categoriaSuper: 'proteinas',
    supermercado: 'mercadona',
    nombre: 'Pechuga de pavo en lonchas finas 92% carne Hacendado',
    formato: 'Pack 200 g',
    precio: 2.35,
    precioUnidad: '11,75 €/kg',
    etiquetaSalud: '92% carne · Bajo en grasa · Sin féculas',
    etiquetasBusqueda: ['pavo', 'fiambre', 'merienda', 'bocadillo', 'tostadas']
  },
  {
    id: 'merc-atun-natural-pack6',
    ingredienteId: 'atun',
    categoriaSuper: 'proteinas',
    supermercado: 'mercadona',
    nombre: 'Atún claro al natural Hacendado (Pack 6 latas)',
    formato: '6 x 60 g escurrido',
    precio: 4.35,
    precioUnidad: '12,08 €/kg',
    etiquetaSalud: 'Alto en proteína · Sin aceite añadido',
    etiquetasBusqueda: ['atun', 'lata', 'ensalada', 'cena']
  },
  {
    id: 'merc-copos-avena-500',
    ingredienteId: 'avena',
    categoriaSuper: 'hidratos',
    supermercado: 'mercadona',
    nombre: 'Copos de avena suaves integral Hacendado',
    formato: 'Paquete 500 g',
    precio: 0.95,
    precioUnidad: '1,90 €/kg',
    etiquetaSalud: '100% grano entero · Hidrato lento',
    etiquetasBusqueda: ['avena', 'copos', 'desayuno', 'merienda', 'porridge']
  },
  {
    id: 'merc-tortitas-maiz-130',
    ingredienteId: 'tortitas_arroz_maiz',
    categoriaSuper: 'hidratos',
    supermercado: 'mercadona',
    nombre: 'Tortitas de maíz Hacendado',
    formato: 'Paquete 130 g',
    precio: 1.15,
    precioUnidad: '8,85 €/kg',
    etiquetaSalud: '29 kcal por tortita · Buen procesado',
    etiquetasBusqueda: ['tortitas', 'maiz', 'snack', 'merienda']
  },
  {
    id: 'merc-pan-100-integral',
    ingredienteId: 'pan_integral',
    categoriaSuper: 'hidratos',
    supermercado: 'mercadona',
    nombre: 'Pan de molde 100% integral familiar Hacendado',
    formato: 'Bolsa 680 g',
    precio: 1.35,
    precioUnidad: '1,99 €/kg',
    etiquetaSalud: 'Harina 100% integral · Alto en fibra',
    etiquetasBusqueda: ['pan', 'integral', 'tostadas', 'merienda']
  },
  {
    id: 'merc-crema-cacahuete-100',
    ingredienteId: 'crema_cacahuete',
    categoriaSuper: 'grasas',
    supermercado: 'mercadona',
    nombre: 'Crema de cacahuete 100% Hacendado',
    formato: 'Tarro 500 g',
    precio: 2.95,
    precioUnidad: '5,90 €/kg',
    etiquetaSalud: '100% cacahuete tostado · Sin aceites ni azúcar',
    etiquetasBusqueda: ['crema cacahuete', 'mantequilla cacahuete', 'merienda']
  },
  {
    id: 'merc-guacamole-95',
    ingredienteId: 'aguacate',
    categoriaSuper: 'grasas',
    supermercado: 'mercadona',
    nombre: 'Guacamole fresco 95% aguacate Hacendado',
    formato: 'Tarrina 200 g',
    precio: 1.85,
    precioUnidad: '9,25 €/kg',
    etiquetaSalud: '95% aguacate fresco · Grasas saludables',
    etiquetasBusqueda: ['aguacate', 'guacamole', 'tostadas', 'dip']
  },
  {
    id: 'merc-chocolate-85',
    ingredienteId: 'chocolate_negro',
    categoriaSuper: 'grasas',
    supermercado: 'mercadona',
    nombre: 'Chocolate negro 85% cacao Hacendado',
    formato: 'Tableta 100 g',
    precio: 1.45,
    precioUnidad: '14,50 €/kg',
    etiquetaSalud: 'Alto porcentaje cacao · Muy bajo en azúcar',
    etiquetasBusqueda: ['chocolate', 'negro', '85%', 'capricho', 'merienda']
  }
];