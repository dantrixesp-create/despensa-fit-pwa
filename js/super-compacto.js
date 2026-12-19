/* ==========================================================================
   DESPENSA FIT - MICRO-ARCHIVO: CATÁLOGO COMPACTO (1 LÍNEA POR PRODUCTO)
   Formato:
   [cadena, cat, ingId, nombre, formato, precio, tagSalud, [kcal,prot,hc,azucar,grasa,sal], letra, veredicto, tags]
   ========================================================================== */

(() => {
  'use strict';

  const FILAS_EXTRA = [
    // ---------- MERCADONA ----------
    ['mercadona', 'meriendas', null, 'Yogur +Proteínas natural Hacendado', '4x125 g', 1.65, '10 g proteína · Sin azúcar añadido', [52, 10, 3.3, 3.3, 0.2, 0.1], 'A', 'Lácteo muy limpio: proteína alta y prácticamente sin grasa ni azúcar añadido.', 'yogur proteico hacendado natural'],
    ['mercadona', 'meriendas', null, 'Mousse +Proteínas chocolate Hacendado', '200 g', 1.45, '20 g proteína · Edulcorado', [76, 10, 4.9, 4.1, 1.5, 0.12], 'B', 'Buen capricho proteico para merendar, aunque lleva edulcorantes y espesantes.', 'mousse proteica chocolate mercadona'],
    ['mercadona', 'meriendas', 'queso-batido', 'Queso fresco batido 0% Hacendado', '500 g', 1.40, '8 g proteína · Muy saciante', [46, 8, 3.5, 3.5, 0.2, 0.1], 'A', 'Básico estrella: baratísimo, mucha proteína y cero trampas.', 'queso batido mercadona 0%'],
    ['mercadona', 'proteinas', 'claras', 'Claras de huevo líquidas Hacendado', '1 L', 2.40, '11 g proteína · 0% grasa', [49, 11, 0.7, 0.7, 0.1, 0.42], 'A', 'Proteína pura a gran precio para tortitas, revueltos y cenas rápidas.', 'claras huevo pasteurizadas'],
    ['mercadona', 'proteinas', 'atun', 'Atún al natural Hacendado (pack 6)', '6x60 g', 4.35, '24 g proteína · Sin aceite', [103, 24, 0, 0, 0.8, 1.0], 'A', 'Muy buena fuente proteica; solo vigila un poco la sal total del día.', 'atun natural conserva lata'],
    ['mercadona', 'proteinas', null, 'Pechuga de pavo 92% Hacendado', '150 g', 2.35, '21 g proteína · 92% carne', [98, 21, 1.2, 0.8, 1.0, 1.8], 'B', 'Mucho mejor que los fiambres del 50%, aunque como todo embutido va alto de sal.', 'pavo fiambre 92 lonchas'],
    ['mercadona', 'proteinas', null, 'Pechuga de pavo 55% en lonchas', '200 g', 1.65, 'Ojo: solo 55% pavo real', [86, 11, 6.0, 2.2, 1.5, 2.1], 'D', 'Ejemplo clásico de marketing: mucho almidón, agua y sal para lo poco de pavo que lleva.', 'pavo barato fiambre marketing'],
    ['mercadona', 'hidratos', 'avena', 'Copos de avena finos Hacendado', '500 g', 1.15, '100% integral · Energía lenta', [372, 14, 59, 1.2, 7.0, 0.02], 'A', 'Carbohidrato de libro: un único ingrediente y excelente relación calidad-precio.', 'avena copos desayuno'],
    ['mercadona', 'hidratos', null, 'Tortitas de maíz con sal Hacendado', '120 g', 1.25, 'Snack ligero · Bajo en grasa', [382, 7.5, 79, 0.8, 2.5, 1.1], 'C', 'Útil para matar el gusanillo, pero sacia poco y tiene bastante sal.', 'tortitas maiz snack'],
    ['mercadona', 'grasas', null, 'Crema de cacahuete 100% Hacendado', '500 g', 3.10, '100% cacahuete · Sin palma', [612, 27, 8.5, 4.5, 50, 0.01], 'A', 'Grasa saludable de verdad sin aceites añadidos; ojo solo con el tamaño de la cucharada.', 'crema cacahuete 100'],

    // ---------- LIDL ----------
    ['lidl', 'meriendas', null, 'Skyr natural Milbona', '500 g', 1.75, '11 g proteína · Sin azúcar añadido', [62, 11, 4.0, 4.0, 0.2, 0.12], 'A', 'Uno de los mejores lácteos del mercado por proteína, textura y precio.', 'skyr lidl milbona natural'],
    ['lidl', 'meriendas', null, 'Pudding proteico vainilla Milbona', '200 g', 1.19, '20 g proteína · Bajo en grasa', [78, 10, 5.2, 4.3, 1.6, 0.15], 'B', 'Buen sustituto de natillas industriales si buscas más proteína y menos azúcar.', 'pudding proteico vainilla lidl'],
    ['lidl', 'meriendas', null, 'Kéfir natural suave Milbona', '500 g', 1.49, 'Fermentos vivos · Sin azúcar', [56, 3.4, 4.0, 4.0, 3.0, 0.1], 'A', 'Buen aliado digestivo para desayunos o meriendas con fruta.', 'kefir lidl natural'],
    ['lidl', 'proteinas', null, 'Salmón ahumado en lonchas Ocean Sea', '100 g', 3.49, 'Omega-3 · Alta proteína', [195, 22, 0.5, 0.5, 11.5, 2.8], 'B', 'Muy buena proteína y grasas saludables, pero lleva bastante sal por ser ahumado.', 'salmon ahumado lidl'],
    ['lidl', 'proteinas', null, 'Tacos de pechuga de pollo al natural', '2x125 g', 2.85, '99% pollo · Listo para abrir', [109, 23, 0.5, 0.5, 1.5, 1.1], 'A', 'Atajo comodísimo para ensaladas o cenas en 2 minutos.', 'pollo tacos lidl'],
    ['lidl', 'hidratos', 'pan-integral', 'Pan de centeno alemán Tastino', '500 g', 1.49, '100% integral · Muy saciante', [218, 5.6, 39, 3.2, 1.5, 1.1], 'A', 'Mucho más saciante y limpio que el pan de molde blanco de súper.', 'pan centeno integral lidl'],
    ['lidl', 'hidratos', null, 'Barrita de cereales chocolate comercial', '6x25 g', 1.59, 'Ojo: alto en azúcar y procesado', [445, 5.5, 67, 29, 16, 0.6], 'E', 'Aunque se venda como snack deportivo, nutricionalmente es casi una galleta.', 'barrita cereales azucar'],
    ['lidl', 'grasas', null, 'Anacardos al natural Alesto', '200 g', 2.79, 'Sin freír · Sin sal añadida', [580, 18, 27, 5.5, 44, 0.02], 'A', 'Snack denso y real; un puñado pequeño aporta energía sostenida.', 'anacardos natural alesto lidl'],

    // ---------- DIA ----------
    ['dia', 'meriendas', null, 'Yogur griego ligero Dia', '6x125 g', 1.85, 'Cremoso · Menos grasa', [68, 4.8, 5.2, 5.2, 2.8, 0.12], 'A', 'Buena base para mezclar con avena, fruta o cacao puro.', 'yogur griego ligero dia'],
    ['dia', 'meriendas', null, 'Batido proteico chocolate Dia', '330 ml', 1.59, '25 g proteína · Sin azúcar añadido', [60, 7.6, 4.8, 4.2, 0.8, 0.18], 'B', 'Cómodo para llevar fuera de casa, aunque siempre mejor comida real cuando puedas.', 'batido proteina dia'],
    ['dia', 'proteinas', 'huevos', 'Huevos camperos talla L Dia', '12 uds', 3.15, 'Proteína completa · Vitamina D', [143, 12.6, 0.7, 0.7, 9.5, 0.35], 'A', 'De los alimentos más completos y económicos que existen.', 'huevos camperos dia'],
    ['dia', 'proteinas', 'atun', 'Caballa al natural en lata Dia', '120 g', 1.35, 'Omega-3 · Muy económica', [142, 21, 0, 0, 6.5, 0.9], 'A', 'Alternativa excelente y más barata que el atún en algunas épocas.', 'caballa natural conserva dia'],
    ['dia', 'hidratos', 'arroz', 'Arroz integral redondo Dia', '1 kg', 1.55, 'Más fibra · Cocción 25 min', [354, 7.6, 73, 0.8, 2.2, 0.01], 'A', 'Básico barato con fibra real para comidas completas.', 'arroz integral dia'],
    ['dia', 'hidratos', null, 'Galletas digestivas integrales Dia', '400 g', 1.45, 'Ojo: azúcar y grasa de palma', [482, 7.0, 64, 18, 21, 0.8], 'D', 'La palabra “digestive” o “integral” no las convierte en saludables.', 'galletas digestive dia'],
    ['dia', 'grasas', 'aguacate', 'Guacamole fresco 95% aguacate Dia', '200 g', 1.99, '95% aguacate real · Sin espesantes', [158, 2.0, 3.8, 0.8, 14, 0.9], 'B', 'Buen atajo para tostadas; solo revisa la sal si lo usas a diario.', 'guacamole dia aguacate'],

    // ---------- CARREFOUR ----------
    ['carrefour', 'meriendas', null, 'Yogur natural 0% Carrefour', '8x125 g', 1.89, '100% natural · Sin azúcar añadido', [40, 4.4, 4.8, 4.8, 0.1, 0.12], 'A', 'Sin rodeos: leche, fermentos y precio imbatible por unidad.', 'yogur natural 0 carrefour'],
    ['carrefour', 'meriendas', null, 'Cottage cheese natural Carrefour', '200 g', 1.55, '12 g proteína · Muy versátil', [98, 12, 3.0, 2.8, 4.0, 0.65], 'A', 'Brutal en tostadas saladas con pavo o en versión dulce con fruta.', 'queso cottage carrefour'],
    ['carrefour', 'proteinas', null, 'Jamón cocido extra 90% Carrefour', '200 g', 2.65, '90% carne · Sin gluten', [106, 19, 1.5, 1.0, 2.5, 1.9], 'B', 'Opción decente para bocadillos rápidos, vigilando la sal.', 'jamon cocido extra carrefour'],
    ['carrefour', 'proteinas', null, 'Salchichas de pavo económicas', '400 g', 1.89, 'Ojo: ultraprocesado cárnico', [218, 11, 4.5, 1.8, 17, 2.3], 'E', 'Que ponga “de pavo” no las hace sanas: poca carne real y mucha grasa y sal.', 'salchichas pavo ultraprocesado'],
    ['carrefour', 'hidratos', 'pasta', 'Pasta integral 100% Carrefour', '500 g', 1.19, 'Más fibra · Saciedad alta', [348, 13, 66, 3.2, 2.0, 0.02], 'A', 'Excelente sustituto de la pasta blanca con buen aporte de proteína vegetal.', 'pasta integral carrefour'],
    ['carrefour', 'hidratos', null, 'Pan de molde 100% integral', '600 g', 1.55, 'Harina integral real', [252, 9.5, 42, 4.8, 3.5, 1.1], 'B', 'Cumple muy bien si es 100% integral; evita los que mezclan harina blanca.', 'pan molde integral carrefour'],
    ['carrefour', 'grasas', null, 'Mix de frutos secos al natural', '200 g', 2.89, 'Sin sal · Sin aceite añadido', [605, 19, 10, 4.2, 52, 0.01], 'A', 'Muy buena calidad nutricional si controlas el puñado.', 'frutos secos mix natural carrefour'],

    // ---------- SPAR ----------
    ['spar', 'meriendas', null, 'Yogur natural griego Spar', '4x125 g', 1.59, 'Textura densa · Sin azúcar añadido', [118, 4.0, 4.5, 4.5, 9.5, 0.1], 'B', 'Más calórico que el 0%, pero muy saciante y sin azúcar añadido.', 'yogur griego spar'],
    ['spar', 'proteinas', 'atun', 'Atún claro al natural Spar', '3x80 g', 2.95, '24 g proteína · Fácil de llevar', [105, 24, 0, 0, 0.9, 1.0], 'A', 'Práctico y limpio para salir del paso en cenas o ensaladas.', 'atun natural spar'],
    ['spar', 'proteinas', null, 'Lomo embuchado lonchas Spar', '100 g', 2.69, '32 g proteína · Curado', [205, 32, 0.8, 0.5, 8.0, 3.4], 'C', 'Mucha proteína, pero un contenido de sal muy elevado para diario.', 'lomo embuchado spar'],
    ['spar', 'hidratos', null, 'Biscottes integrales Spar', '250 g', 1.35, 'Crujientes · Buen desayuno', [388, 12, 68, 3.8, 5.2, 1.2], 'B', 'Comodín práctico para tostadas rápidas cuando no tienes pan fresco.', 'biscottes integrales spar'],
    ['spar', 'grasas', null, 'Nueces peladas naturales Spar', '150 g', 2.55, 'Ricas en omega-3 vegetal', [654, 15, 7.0, 2.6, 65, 0.01], 'A', 'Energía limpia y grasas excelentes para acompañar yogur o ensalada.', 'nueces peladas spar'],

    // ---------- ALCAMPO ----------
    ['alcampo', 'meriendas', null, 'Queso fresco batido desnatado Auchan', '500 g', 1.35, '8 g proteína · Muy económico', [45, 8, 3.4, 3.4, 0.1, 0.1], 'A', 'Mismo perfil que el de Mercadona y suele salir algún céntimo más barato.', 'queso batido alcampo auchan'],
    ['alcampo', 'meriendas', null, 'Yogur con frutas 0% edulcorado', '4x125 g', 1.49, 'Ojo: fruta mínima y edulcorantes', [48, 3.8, 6.2, 5.5, 0.2, 0.12], 'C', 'No engorda mucho, pero lleva poca fruta real; mejor yogur natural + fruta.', 'yogur frutas 0 alcampo'],
    ['alcampo', 'proteinas', 'pollo', 'Pechuga de pollo fileteada Auchan', '500 g', 3.79, '22 g proteína · 0% procesado', [110, 22, 0, 0, 2.0, 0.12], 'A', 'La base perfecta para casi cualquier comida o cena fit.', 'pechuga pollo alcampo'],
    ['alcampo', 'hidratos', 'arroz', 'Arroz basmati Auchan', '1 kg', 1.85, 'Aromático · Sin aditivos', [350, 8.0, 77, 0.4, 0.6, 0.01], 'A', 'Muy buen carbohidrato para combinar con pollo, ternera o salmón.', 'arroz basmati alcampo'],
    ['alcampo', 'grasas', null, 'Aceite de oliva virgen extra Auchan', '1 L', 6.95, 'Grasa monoinsaturada real', [884, 0, 0, 0, 100, 0], 'A', 'La mejor grasa de cocina; simplemente mide la cucharada.', 'aove aceite oliva alcampo']
  ];

  window.CATALOGO_SUPER_COMPACTO = FILAS_EXTRA.map((f, i) => {
    const [supermercado, categoriaSuper, ingredienteId, nombre, formato, precio, etiquetaSalud, m, nutriHonesto, veredicto, tags] = f;
    return {
      id: `cmp-${supermercado}-${i + 1}`,
      ingredienteId,
      categoriaSuper,
      supermercado,
      nombre,
      formato,
      precio,
      precioUnidad: '',
      etiquetaSalud,
      nutriHonesto,
      veredicto,
      nutricion: {
        kcal: m[0],
        prot: m[1],
        hc: m[2],
        azucar: m[3],
        grasa: m[4],
        sal: m[5]
      },
      etiquetasBusqueda: [nombre, ...(tags ? tags.split(' ') : [])]
    };
  });
})();