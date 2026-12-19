/* ==========================================================================
   DESPENSA FIT - PUENTE UNIFICADOR DE SUPERMERCADOS + LOGOS OFICIALES
   ========================================================================== */

function crearSvgLogoFallback(texto, bg, fg, borde = '') {
  const strokeAttr = borde ? ` stroke="${borde}" stroke-width="4"` : '';
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 52">` +
      `<rect x="2" y="2" width="176" height="48" rx="12" fill="${bg}"${strokeAttr}/>` +
      `<text x="90" y="33" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="21" text-anchor="middle" fill="${fg}">${texto}</text>` +
    `</svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

const CADENAS_SUPERMERCADO = {
  mercadona: {
    id: 'mercadona',
    nombre: 'Mercadona',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Mercadona_logo.svg/320px-Mercadona_logo.svg.png',
    logoFallback: crearSvgLogoFallback('MERCADONA', '#008A45', '#FFFFFF')
  },
  lidl: {
    id: 'lidl',
    nombre: 'Lidl',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Lidl-Logo.svg/240px-Lidl-Logo.svg.png',
    logoFallback: crearSvgLogoFallback('LIDL', '#0050AA', '#FFF000', '#E60A14')
  },
  dia: {
    id: 'dia',
    nombre: 'Dia',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Dia_Logo.svg/240px-Dia_Logo.svg.png',
    logoFallback: crearSvgLogoFallback('DIA', '#E30613', '#FFFFFF')
  },
  carrefour: {
    id: 'carrefour',
    nombre: 'Carrefour',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Carrefour_logo.svg/320px-Carrefour_logo.svg.png',
    logoFallback: crearSvgLogoFallback('Carrefour', '#FFFFFF', '#004E9E', '#E30613')
  },
  spar: {
    id: 'spar',
    nombre: 'Spar',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Spar_logo.svg/320px-Spar_logo.svg.png',
    logoFallback: crearSvgLogoFallback('SPAR', '#007A3D', '#FFFFFF', '#E30613')
  },
  alcampo: {
    id: 'alcampo',
    nombre: 'Alcampo',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Alcampo_logo.svg/320px-Alcampo_logo.svg.png',
    logoFallback: crearSvgLogoFallback('Alcampo', '#E30613', '#FFFFFF')
  }
};

const CATALOGO_SUPERMERCADOS_BASE = [
  ...(typeof PRODUCTOS_MERCADONA !== 'undefined' ? PRODUCTOS_MERCADONA : []),
  ...(typeof PRODUCTOS_LIDL !== 'undefined' ? PRODUCTOS_LIDL : []),
  ...(typeof PRODUCTOS_DIA !== 'undefined' ? PRODUCTOS_DIA : []),
  ...(typeof PRODUCTOS_CARREFOUR !== 'undefined' ? PRODUCTOS_CARREFOUR : []),
  ...(typeof PRODUCTOS_SPAR !== 'undefined' ? PRODUCTOS_SPAR : []),
  ...(typeof PRODUCTOS_ALCAMPO !== 'undefined' ? PRODUCTOS_ALCAMPO : []),
  ...(Array.isArray(window.CATALOGO_SUPER_COMPACTO) ? window.CATALOGO_SUPER_COMPACTO : [])
];

function buscarEnSupermercados({
  productosExtra = [],
  filtros = [],
  cadena = 'todos',
  categoria = 'todos',
  textoBusqueda = ''
} = {}) {
  let resultados = [...CATALOGO_SUPERMERCADOS_BASE, ...productosExtra];

  if (cadena && cadena !== 'todos') {
    resultados = resultados.filter((prod) => prod.supermercado === cadena);
  }

  if (categoria && categoria !== 'todos') {
    resultados = resultados.filter((prod) => prod.categoriaSuper === categoria);
  }

  const terminoLibre = normalizarTexto(textoBusqueda);
  if (terminoLibre) {
    resultados = resultados.filter((prod) => {
      const enNombre = normalizarTexto(prod.nombre).includes(terminoLibre);
      const enSalud = normalizarTexto(prod.etiquetaSalud).includes(terminoLibre);
      const enTags = (prod.etiquetasBusqueda || []).some((tag) =>
        normalizarTexto(tag).includes(terminoLibre)
      );
      return enNombre || enSalud || enTags;
    });
  }

  if (filtros.length > 0) {
    resultados = resultados.filter((prod) => {
      return filtros.some((filtro) => {
        if (filtro.id && prod.ingredienteId === filtro.id) return true;

        const termino = normalizarTexto(filtro.nombre);
        if (!termino) return false;

        const enNombre = normalizarTexto(prod.nombre).includes(termino);
        const enTags = (prod.etiquetasBusqueda || []).some((tag) =>
          normalizarTexto(tag).includes(termino)
        );
        return enNombre || enTags;
      });
    });
  }

  resultados.sort((a, b) => a.precio - b.precio);
  return resultados;
}