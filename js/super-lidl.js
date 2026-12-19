/* ==========================================================================
   DESPENSA FIT - MICRO-ARCHIVO: LIDL (MILBONA / DULANO / CROWNFIELD)
   ========================================================================== */

const PRODUCTOS_LIDL = [
  {
    id: 'lidl-yogur-proteina-200',
    ingredienteId: 'yogur_proteico',
    categoriaSuper: 'meriendas',
    supermercado: 'lidl',
    nombre: 'Yogur High Protein fresa / arándanos / melocotón Milbona',
    formato: 'Tarrina 200 g',
    precio: 0.99,
    precioUnidad: '4,95 €/kg',
    etiquetaSalud: '20 g proteína por envase · 0% grasa · Merienda top',
    etiquetasBusqueda: ['yogur proteico', 'milbona', 'merienda', 'postre']
  },
  {
    id: 'lidl-quark-proteico-200',
    ingredienteId: 'queso_fresco_batido',
    categoriaSuper: 'meriendas',
    supermercado: 'lidl',
    nombre: 'Quark High Protein natural / vainilla Milbona',
    formato: 'Tarrina 200 g',
    precio: 1.19,
    precioUnidad: '5,95 €/kg',
    etiquetaSalud: '25 g proteína por envase · Textura densa',
    etiquetasBusqueda: ['quark', 'queso batido', 'milbona', 'merienda']
  },
  {
    id: 'lidl-skyr-natural-450',
    ingredienteId: 'yogur_griego',
    categoriaSuper: 'meriendas',
    supermercado: 'lidl',
    nombre: 'Skyr estilo islandés natural Milbona',
    formato: 'Tarrina 450 g',
    precio: 1.59,
    precioUnidad: '3,53 €/kg',
    etiquetaSalud: '11 g prot/100g · 0,2% grasa · Muy saciante',
    etiquetasBusqueda: ['skyr', 'yogur', 'milbona', 'merienda', 'desayuno']
  },
  {
    id: 'lidl-queso-cottage-200',
    ingredienteId: 'queso_cottage',
    categoriaSuper: 'meriendas',
    supermercado: 'lidl',
    nombre: 'Queso Cottage natural Milbona',
    formato: 'Tarrina 200 g',
    precio: 1.19,
    precioUnidad: '5,95 €/kg',
    etiquetaSalud: '13 g prot/100g · Ideal para tostadas',
    etiquetasBusqueda: ['cottage', 'queso', 'tostadas', 'merienda']
  },
  {
    id: 'lidl-pavo-dulano-95',
    ingredienteId: 'pavo',
    categoriaSuper: 'proteinas',
    supermercado: 'lidl',
    nombre: 'Pechuga de pavo braseada 95% carne Dulano',
    formato: 'Pack 150 g',
    precio: 1.99,
    precioUnidad: '13,27 €/kg',
    etiquetaSalud: '95% pechuga de pavo · Buen procesado',
    etiquetasBusqueda: ['pavo', 'dulano', 'fiambre', 'merienda', 'bocadillo']
  },
  {
    id: 'lidl-atun-natural-nixe',
    ingredienteId: 'atun',
    categoriaSuper: 'proteinas',
    supermercado: 'lidl',
    nombre: 'Atún claro al natural Nixe (Pack 3 latas)',
    formato: '3 x 56 g escurrido',
    precio: 2.39,
    precioUnidad: '14,23 €/kg',
    etiquetaSalud: 'Proteína limpia · Sin aceite',
    etiquetasBusqueda: ['atun', 'nixe', 'lata', 'ensalada']
  },
  {
    id: 'lidl-salmon-ahumado-100',
    ingredienteId: 'salmon',
    categoriaSuper: 'proteinas',
    supermercado: 'lidl',
    nombre: 'Salmón ahumado noruego Ocean Sea',
    formato: 'Sobre 100 g',
    precio: 2.99,
    precioUnidad: '29,90 €/kg',
    etiquetaSalud: 'Omega-3 + 22 g proteína · Listo para tomar',
    etiquetasBusqueda: ['salmon', 'ahumado', 'tostadas', 'cena']
  },
  {
    id: 'lidl-copos-avena-500',
    ingredienteId: 'avena',
    categoriaSuper: 'hidratos',
    supermercado: 'lidl',
    nombre: 'Copos de avena finos Crownfield',
    formato: 'Paquete 500 g',
    precio: 0.89,
    precioUnidad: '1,78 €/kg',
    etiquetaSalud: '100% integral · Muy económico',
    etiquetasBusqueda: ['avena', 'crownfield', 'copos', 'desayuno']
  },
  {
    id: 'lidl-tortitas-arroz-130',
    ingredienteId: 'tortitas_arroz_maiz',
    categoriaSuper: 'hidratos',
    supermercado: 'lidl',
    nombre: 'Tortitas de arroz integral con sal marina Crownfield',
    formato: 'Paquete 130 g',
    precio: 1.09,
    precioUnidad: '8,38 €/kg',
    etiquetaSalud: 'Snack ligero crujiente · Sin aditivos',
    etiquetasBusqueda: ['tortitas', 'arroz', 'snack', 'merienda']
  },
  {
    id: 'lidl-pan-centeno-500',
    ingredienteId: 'pan_integral',
    categoriaSuper: 'hidratos',
    supermercado: 'lidl',
    nombre: 'Pan de centeno y semillas Tastino',
    formato: 'Paquete 500 g',
    precio: 1.29,
    precioUnidad: '2,58 €/kg',
    etiquetaSalud: 'Grano entero · Muy saciante para tostadas',
    etiquetasBusqueda: ['pan', 'centeno', 'integral', 'tostadas']
  },
  {
    id: 'lidl-crema-cacahuete-100',
    ingredienteId: 'crema_cacahuete',
    categoriaSuper: 'grasas',
    supermercado: 'lidl',
    nombre: 'Crema de cacahuete 100% Maribel',
    formato: 'Tarro 350 g',
    precio: 2.29,
    precioUnidad: '6,54 €/kg',
    etiquetaSalud: '100% cacahuete · Sin aceite de palma ni azúcar',
    etiquetasBusqueda: ['crema cacahuete', 'maribel', 'merienda']
  },
  {
    id: 'lidl-chocolate-85-jdgross',
    ingredienteId: 'chocolate_negro',
    categoriaSuper: 'grasas',
    supermercado: 'lidl',
    nombre: 'Chocolate negro 85% cacao J.D. Gross',
    formato: 'Tableta 125 g',
    precio: 1.69,
    precioUnidad: '13,52 €/kg',
    etiquetaSalud: 'Cacao intenso · Bajo en azúcares',
    etiquetasBusqueda: ['chocolate', 'negro', '85%', 'merienda']
  }
];