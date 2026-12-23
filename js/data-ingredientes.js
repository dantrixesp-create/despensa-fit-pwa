/* ==========================================================================
   DESPENSA FIT - CATÁLOGO DE INGREDIENTES Y ELECTRODOMÉSTICOS
   (Con integración nativa de window.MIDA_INGREDIENTES)
   ========================================================================== */

const CATALOGO_INGREDIENTES = [
  {
    id: 'proteinas',
    nombre: 'Proteínas, carnes y pescados',
    icono: '🥩',
    abiertaPorDefecto: false,
    items: [
      { id: 'pollo', nombre: 'Pechuga de pollo', icono: '🍗', alias: ['pollo', 'pechuga', 'filete de pollo'] },
      { id: 'pavo', nombre: 'Pechuga de pavo', icono: '🦃', alias: ['pavo', 'lonchas pavo', 'fiambre pavo'] },
      { id: 'ternera', nombre: 'Carne picada / ternera', icono: '🥩', alias: ['ternera', 'carne', 'picada', 'hamburguesa'] },
      { id: 'lomo', nombre: 'Lomo de cerdo', icono: '🍖', alias: ['lomo', 'cerdo', 'cinta de lomo'] },
      { id: 'jamon-serrano', nombre: 'Jamón serrano / cocido', icono: '🥓', alias: ['jamon', 'serrano', 'cocido', 'york'] },
      { id: 'huevos', nombre: 'Huevos', icono: '🥚', alias: ['huevo', 'huevos'] },
      { id: 'claras', nombre: 'Claras de huevo', icono: '🤍', alias: ['clara', 'claras', 'pasteurizadas'] },
      { id: 'atun', nombre: 'Atún en lata', icono: '🐟', alias: ['atun', 'lata', 'caballa', 'melva'] },
      { id: 'salmon', nombre: 'Salmón', icono: '🍣', alias: ['salmon', 'salmón', 'ahumado'] },
      { id: 'merluza', nombre: 'Merluza / pescado blanco', icono: '🐠', alias: ['merluza', 'bacalao', 'pescado blanco'] },
      { id: 'gambas', nombre: 'Gambas / langostinos', icono: '🦐', alias: ['gambas', 'langostinos', 'camarones'] },
      { id: 'tofu', nombre: 'Tofu firme', icono: '🧊', alias: ['tofu', 'soja'] }
    ]
  },
  {
    id: 'lacteos',
    nombre: 'Lácteos, quesos y bebidas',
    icono: '🥛',
    abiertaPorDefecto: false,
    items: [
      { id: 'queso-batido', nombre: 'Queso fresco batido', icono: '🥣', alias: ['queso batido', 'batido 0', 'desnatado'] },
      { id: 'yogur-griego', nombre: 'Yogur griego / natural', icono: '🍦', alias: ['yogur', 'griego', 'skyr', 'natural', 'kefir'] },
      { id: 'leche', nombre: 'Leche', icono: '🥛', alias: ['leche', 'semidesnatada', 'desnatada', 'bebida vegetal'] },
      { id: 'bebida-avena', nombre: 'Bebida de avena / almendra', icono: '🌾', alias: ['leche avena', 'bebida vegetal', 'almendra', 'soja'] },
      { id: 'queso-rallado', nombre: 'Queso rallado / mozzarella', icono: '🧀', alias: ['queso', 'mozzarella', 'rallado', 'cheddar'] },
      { id: 'queso-fresco', nombre: 'Queso fresco / cottage', icono: '🧀', alias: ['queso fresco', 'burgos', 'cottage', 'ricotta'] },
      { id: 'queso-feta', nombre: 'Queso feta', icono: '🧀', alias: ['feta'] },
      { id: 'proteina-polvo', nombre: 'Proteína en polvo (Whey)', icono: '💪', alias: ['whey', 'proteina', 'scoop'] }
    ]
  },
  {
    id: 'hidratos',
    nombre: 'Hidratos, panes y cereales',
    icono: '🌾',
    abiertaPorDefecto: false,
    items: [
      { id: 'avena', nombre: 'Copos de avena', icono: '🌾', alias: ['avena', 'copos', 'harina de avena'] },
      { id: 'arroz', nombre: 'Arroz blanco / integral', icono: '🍚', alias: ['arroz', 'basmati', 'vasito'] },
      { id: 'pasta', nombre: 'Pasta', icono: '🍝', alias: ['pasta', 'macarrones', 'espaguetis', 'fusilli'] },
      { id: 'patata', nombre: 'Patata', icono: '🥔', alias: ['patata', 'patatas', 'papa'] },
      { id: 'boniato', nombre: 'Boniato / batata', icono: '🍠', alias: ['boniato', 'batata', 'camote'] },
      { id: 'pan-integral', nombre: 'Pan integral / tostadas', icono: '🍞', alias: ['pan', 'tostada', 'molde', 'centeno'] },
      { id: 'tortilla-trigo', nombre: 'Tortilla de trigo / wrap', icono: '🌯', alias: ['tortilla', 'wrap', 'fajita', 'piadina'] },
      { id: 'quinoa', nombre: 'Quinoa / cuscús', icono: '🥗', alias: ['quinoa', 'cuscus', 'couscous'] },
      { id: 'granola', nombre: 'Granola / muesli', icono: '🥣', alias: ['granola', 'muesli', 'cereales'] },
      { id: 'lentejas', nombre: 'Lentejas / garbanzos', icono: '🫘', alias: ['lentejas', 'garbanzos', 'legumbre', 'alubias'] }
    ]
  },
  {
    id: 'verduras',
    nombre: 'Verduras y hortalizas',
    icono: '🥦',
    abiertaPorDefecto: false,
    items: [
      { id: 'calabacin', nombre: 'Calabacín', icono: '🥒', alias: ['calabacin'] },
      { id: 'brocoli', nombre: 'Brócoli', icono: '🥦', alias: ['brocoli'] },
      { id: 'espinacas', nombre: 'Espinacas', icono: '🍃', alias: ['espinacas', 'espinaca'] },
      { id: 'tomate', nombre: 'Tomate / cherry', icono: '🍅', alias: ['tomate', 'cherry', 'tomates'] },
      { id: 'tomate-triturado', nombre: 'Tomate triturado / frito', icono: '🥫', alias: ['salsa tomate', 'tomate triturado', 'passata'] },
      { id: 'cebolla', nombre: 'Cebolla', icono: '🧅', alias: ['cebolla', 'cebolleta', 'morada'] },
      { id: 'pimiento', nombre: 'Pimiento', icono: '🫑', alias: ['pimiento', 'rojo', 'verde'] },
      { id: 'zanahoria', nombre: 'Zanahoria', icono: '🥕', alias: ['zanahoria'] },
      { id: 'champinones', nombre: 'Champiñones / setas', icono: '🍄', alias: ['champiñones', 'champinon', 'setas'] },
      { id: 'pepino', nombre: 'Pepino', icono: '🥒', alias: ['pepino'] },
      { id: 'lechuga', nombre: 'Lechuga / mezcla verde', icono: '🥬', alias: ['lechuga', 'rucula', 'canonigos', 'ensalada'] },
      { id: 'maiz', nombre: 'Maíz dulce', icono: '🌽', alias: ['maiz', 'elote'] }
    ]
  },
  {
    id: 'frutas-grasas',
    nombre: 'Frutas, frutos secos y grasas',
    icono: '🥑',
    abiertaPorDefecto: false,
    items: [
      { id: 'aguacate', nombre: 'Aguacate', icono: '🥑', alias: ['aguacate', 'guacamole'] },
      { id: 'platano', nombre: 'Plátano', icono: '🍌', alias: ['platano', 'banana'] },
      { id: 'fresas', nombre: 'Fresas', icono: '🍓', alias: ['fresa', 'fresas'] },
      { id: 'frutos-rojos', nombre: 'Frutos rojos / arándanos', icono: '🫐', alias: ['arandanos', 'frambuesas', 'frutos rojos', 'moras'] },
      { id: 'manzana', nombre: 'Manzana', icono: '🍎', alias: ['manzana'] },
      { id: 'crema-cacahuete', nombre: 'Crema de cacahuete', icono: '🥜', alias: ['cacahuete', 'crema cacahuete', 'peanut butter'] },
      { id: 'frutos-secos', nombre: 'Nueces / almendras', icono: '🌰', alias: ['nueces', 'almendras', 'anacardos', 'frutos secos'] },
      { id: 'chia', nombre: 'Semillas de chía / lino', icono: '🌱', alias: ['chia', 'lino', 'semillas'] },
      { id: 'cacao-puro', nombre: 'Cacao puro en polvo', icono: '🍫', alias: ['cacao', 'chocolate puro', 'valor'] },
      { id: 'chocolate-negro', nombre: 'Chocolate negro (+70%)', icono: '🍫', alias: ['chocolate', 'negro', 'pepitas'] },
      { id: 'miel', nombre: 'Miel / sirope sin azúcar', icono: '🍯', alias: ['miel', 'sirope', 'agave'] }
    ]
  }
];

/* ------------------------------------------------------------------------
   CATÁLOGO DE ELECTRODOMÉSTICOS (FILTRO DEL RECETARIO)
   ------------------------------------------------------------------------ */
const ELECTRODOMESTICOS_CATALOGO = [
  { id: 'sin-coccion', nombre: 'Sin fuego', icono: '🥗' },
  { id: 'sarten', nombre: 'Sartén', icono: '🍳' },
  { id: 'microondas', nombre: 'Microondas', icono: '⚡' },
  { id: 'airfryer', nombre: 'Airfryer', icono: '💨' },
  { id: 'horno', nombre: 'Horno', icono: '🔥' },
  { id: 'sandwichera', nombre: 'Sandwichera', icono: '🥪' },
  { id: 'batidora', nombre: 'Batidora', icono: '🌀' },
  { id: 'olla', nombre: 'Olla / cazo', icono: '🍲' }
];

/* ------------------------------------------------------------------------
   UTILIDADES DE BÚSQUEDA Y NORMALIZACIÓN
   ------------------------------------------------------------------------ */
function normalizarTexto(texto) {
  return String(texto || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function slugifyIngrediente(texto) {
  return normalizarTexto(texto)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function coincideIngredienteConBusqueda(item, terminoNormalizado) {
  if (!terminoNormalizado) return true;
  if (normalizarTexto(item.nombre).includes(terminoNormalizado)) return true;
  if (normalizarTexto(item.id).includes(terminoNormalizado)) return true;
  return (item.alias || []).some((al) =>
    normalizarTexto(al).includes(terminoNormalizado)
  );
}

function obtenerIngredientePorId(id) {
  for (const cat of CATALOGO_INGREDIENTES) {
    const found = cat.items.find((i) => i.id === id);
    if (found) return found;
  }
  return { id, nombre: id, icono: '🍽️' };
}

function buscarIngredienteIdPorNombre(nombre) {
  const norm = normalizarTexto(nombre);
  if (!norm) return '';
  for (const cat of CATALOGO_INGREDIENTES) {
    for (const item of cat.items) {
      if (normalizarTexto(item.nombre) === norm || item.id === norm) return item.id;
      if ((item.alias || []).some((al) => norm.includes(normalizarTexto(al)))) return item.id;
    }
  }
  return slugifyIngrediente(nombre);
}

/* ------------------------------------------------------------------------
   FUSIÓN NATIVA DE window.MIDA_INGREDIENTES (+54)
   ------------------------------------------------------------------------ */
(function integrarMegaIngredientes() {
  if (!Array.isArray(window.MIDA_INGREDIENTES) || window.MIDA_INGREDIENTES.length === 0) return;

  const mapaCategoria = (rawCat) => {
    const c = normalizarTexto(rawCat);
    if (/(prote|carne|pescad|huevo|marisc)/.test(c)) return 'proteinas';
    if (/(lact|ques|leche|yogur|bebida)/.test(c)) return 'lacteos';
    if (/(hidrat|pan|cereal|pasta|arroz|legum)/.test(c)) return 'hidratos';
    if (/(verdur|hortal)/.test(c)) return 'verduras';
    return 'frutas-grasas';
  };

  window.MIDA_INGREDIENTES.forEach((raw) => {
    const nombre = typeof raw === 'string' ? raw : raw?.nombre;
    if (!nombre) return;
    const norm = normalizarTexto(nombre);

    const yaExiste = CATALOGO_INGREDIENTES.some((cat) =>
      cat.items.some((item) =>
        normalizarTexto(item.nombre) === norm ||
        (item.alias || []).some((al) => normalizarTexto(al) === norm)
      )
    );
    if (yaExiste) return;

    const catId = mapaCategoria(raw?.categoria || '');
    const cat = CATALOGO_INGREDIENTES.find((x) => x.id === catId) || CATALOGO_INGREDIENTES[0];
    cat.items.push({
      id: raw?.id || slugifyIngrediente(nombre),
      nombre: nombre,
      icono: raw?.icono || '🍽️',
      alias: Array.isArray(raw?.alias) && raw.alias.length > 0 ? raw.alias : [nombre]
    });
  });
})();
