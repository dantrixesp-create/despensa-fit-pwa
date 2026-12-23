/* ==========================================================================
   DESPENSA FIT - UNIFICADOR DEL CATÁLOGO DE RECETAS
   (Con integración nativa de window.MIDA_MEGA_RECETAS)
   ========================================================================== */

const IMAGEN_FALLBACK_RECETA =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">` +
      `<rect width="800" height="500" fill="#EAE3D5"/>` +
      `<circle cx="400" cy="215" r="78" fill="#1F6F50" opacity="0.14"/>` +
      `<text x="400" y="230" font-family="Arial,sans-serif" font-size="42" font-weight="900" text-anchor="middle" fill="#154E38">DF</text>` +
      `<text x="400" y="325" font-family="Arial,sans-serif" font-size="24" font-weight="700" text-anchor="middle" fill="#57534E">Despensa Fit</text>` +
    `</svg>`
  );

function inferirElectrodomesticos(receta) {
  if (Array.isArray(receta.electrodomesticos) && receta.electrodomesticos.length > 0) {
    return receta.electrodomesticos;
  }

  const txt = normalizarTexto(
    `${receta.titulo || ''} ${receta.metodo || ''} ${receta.descripcion || ''} ${(receta.pasos || []).join(' ')}`
  );
  const encontrados = new Set();

  if (txt.includes('airfryer') || txt.includes('freidora de aire')) encontrados.add('airfryer');
  if (txt.includes('horno') || txt.includes('hornea')) encontrados.add('horno');
  if (txt.includes('microondas')) encontrados.add('microondas');
  if (txt.includes('sarten') || txt.includes('plancha') || txt.includes('saltea') || txt.includes('wok')) {
    encontrados.add('sarten');
  }
  if (txt.includes('sandwichera') || txt.includes('tostadora')) encontrados.add('sandwichera');
  if (txt.includes('batidora') || txt.includes('tritura') || txt.includes('licuadora')) {
    encontrados.add('batidora');
  }
  if (txt.includes('olla') || txt.includes('cazo') || txt.includes('cuece') || txt.includes('hervir')) {
    encontrados.add('olla');
  }

  if (encontrados.size === 0) encontrados.add('sin-coccion');
  return Array.from(encontrados);
}

function adaptarMegaReceta(r, idx) {
  const ingList = Array.isArray(r.ingredientes)
    ? r.ingredientes.map((ing) => {
        if (typeof ing === 'string') {
          const id = (typeof buscarIngredienteIdPorNombre === 'function')
            ? buscarIngredienteIdPorNombre(ing)
            : normalizarTexto(ing).replace(/[^a-z0-9]+/g, '-');
          return { id, cantidad: 1, unidad: 'porción', nota: ing };
        }
        return ing;
      })
    : [];

  const tiempoStr = typeof r.tiempo === 'number' ? `${r.tiempo} min` : (r.tiempo || '10 min');
  const macrosTxt = (r.kcal || r.prot)
    ? `${r.kcal || 0} kcal · ${r.prot || 0}g P · ${r.hc || 0}g HC · ${r.grasa || 0}g G`
    : 'Equilibrada';

  return {
    id: r.id || `mega-rec-${idx}`,
    titulo: r.titulo || 'Receta saludable',
    modo: r.modo || 'deficit',
    tiempo: tiempoStr,
    dificultad: r.dificultad || 'Fácil',
    enfoque: r.enfoque || macrosTxt,
    descripcion: r.descripcion || (r.sensacion ? `${r.sensacion}. ${macrosTxt}.` : macrosTxt),
    imagen: r.imagen || IMAGEN_FALLBACK_RECETA,
    ingredientes: ingList,
    condimentos: Array.isArray(r.condimentos) ? r.condimentos : ['Sal, pimienta y especias al gusto'],
    pasos: Array.isArray(r.pasos) ? r.pasos : [],
    electrodomesticos: inferirElectrodomesticos(r),
    fuenteUrl:
      r.fuenteUrl ||
      `https://www.google.com/search?q=${encodeURIComponent(`${r.titulo || ''} receta saludable`)}`,
    fuenteNombre: r.fuenteNombre || 'Referencia nutricional',
    youtubeBusqueda: r.youtubeBusqueda || `${r.titulo || ''} receta facil paso a paso`
  };
}

const _MEGA_RECETAS_ADAPTADAS = Array.isArray(window.MIDA_MEGA_RECETAS)
  ? window.MIDA_MEGA_RECETAS.map(adaptarMegaReceta)
  : [];

const _TITULOS_VISTOS = new Set();
const CATALOGO_RECETAS = [
  ...(typeof RECETAS_DEFICIT !== 'undefined' ? RECETAS_DEFICIT : []),
  ...(typeof RECETAS_CALORICO !== 'undefined' ? RECETAS_CALORICO : []),
  ...(typeof RECETAS_CAPRICHO !== 'undefined' ? RECETAS_CAPRICHO : []),
  ...(Array.isArray(window.CATALOGO_RECETAS_COMPACTAS) ? window.CATALOGO_RECETAS_COMPACTAS : []),
  ..._MEGA_RECETAS_ADAPTADAS
]
  .map((receta) => ({
    ...receta,
    imagen: receta.imagen || IMAGEN_FALLBACK_RECETA,
    electrodomesticos: inferirElectrodomesticos(receta),
    fuenteUrl:
      receta.fuenteUrl ||
      `https://www.google.com/search?q=${encodeURIComponent(`${receta.titulo || ''} receta saludable`)}`,
    fuenteNombre: receta.fuenteNombre || 'Referencia nutricional',
    youtubeBusqueda:
      receta.youtubeBusqueda || `${receta.titulo || ''} receta facil paso a paso`
  }))
  .filter((receta) => {
    const key = normalizarTexto(receta.titulo || receta.id);
    if (!key || _TITULOS_VISTOS.has(key)) return false;
    _TITULOS_VISTOS.add(key);
    return true;
  });

function obtenerRecetasPorModo(modo) {
  if (!modo || modo === 'todos') return CATALOGO_RECETAS;
  return CATALOGO_RECETAS.filter((r) => r.modo === modo);
}
