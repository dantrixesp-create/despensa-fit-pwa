/* ==========================================================================
   DESPENSA FIT - UNIFICADOR DEL CATÁLOGO DE RECETAS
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
    `${receta.titulo || ''} ${receta.descripcion || ''} ${(receta.pasos || []).join(' ')}`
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

const CATALOGO_RECETAS = [
  ...(typeof RECETAS_DEFICIT !== 'undefined' ? RECETAS_DEFICIT : []),
  ...(typeof RECETAS_CALORICO !== 'undefined' ? RECETAS_CALORICO : []),
  ...(typeof RECETAS_CAPRICHO !== 'undefined' ? RECETAS_CAPRICHO : []),
  ...(Array.isArray(window.CATALOGO_RECETAS_COMPACTAS) ? window.CATALOGO_RECETAS_COMPACTAS : [])
].map((receta) => ({
  ...receta,
  imagen: receta.imagen || IMAGEN_FALLBACK_RECETA,
  electrodomesticos: inferirElectrodomesticos(receta),
  fuenteUrl:
    receta.fuenteUrl ||
    `https://www.google.com/search?q=${encodeURIComponent(`${receta.titulo || ''} receta saludable`)}`,
  fuenteNombre: receta.fuenteNombre || 'Referencia nutricional',
  youtubeBusqueda:
    receta.youtubeBusqueda || `${receta.titulo || ''} receta facil paso a paso`
}));

function obtenerRecetasPorModo(modo) {
  if (!modo || modo === 'todos') return CATALOGO_RECETAS;
  return CATALOGO_RECETAS.filter((r) => r.modo === modo);
}