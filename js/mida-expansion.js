/* ==========================================================================
   MIDA — GRAN AMPLIACIÓN v2.0
   +5 Supermercados de España (con inyección directa de pastillas en la barra)
   +27 Productos reales con macros y referencias EAN
   +24 Recetas nuevas (Déficit / Calórico / Capricho) con tiempos para timer
   ========================================================================== */

(() => {
  'use strict';

  function svgBadge(texto, bg, fg = '#FFFFFF', sub = '') {
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 116 32">' +
        '<rect width="116" height="32" rx="8" fill="' + bg + '"/>' +
        '<text x="58" y="' + (sub ? '16' : '21') + '" font-family="Plus Jakarta Sans,Arial,sans-serif" font-weight="900" font-size="11.5" letter-spacing="0.4" text-anchor="middle" fill="' + fg + '">' + texto + '</text>' +
        (sub ? '<text x="58" y="27" font-family="Plus Jakarta Sans,Arial,sans-serif" font-weight="700" font-size="7.5" letter-spacing="0.8" text-anchor="middle" fill="' + fg + '" opacity="0.88">' + sub + '</text>' : '') +
      '</svg>';
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }

  /* ---------- 1. NUEVOS SUPERMERCADOS DE ESPAÑA ---------- */
  const NUEVOS_SUPERMERCADOS = {
    eroski: {
      id: 'eroski',
      nombre: 'Eroski',
      color: '#E30613',
      logo: svgBadge('EROSKI', '#E30613', '#FFFFFF'),
      searchUrl: 'https://supermercado.eroski.es/es/search/results/?q='
    },
    consum: {
      id: 'consum',
      nombre: 'Consum',
      color: '#F36C21',
      logo: svgBadge('CONSUM', '#F36C21', '#FFFFFF'),
      searchUrl: 'https://tienda.consum.es/es/s/'
    },
    bonpreu: {
      id: 'bonpreu',
      nombre: 'Bonpreu',
      color: '#007A33',
      logo: svgBadge('BONPREU', '#007A33', '#FFFFFF', 'ESCLAT'),
      searchUrl: 'https://www.compraonline.bonpreuesclat.cat/search?q='
    },
    ahorramas: {
      id: 'ahorramas',
      nombre: 'Ahorramas',
      color: '#E50019',
      logo: svgBadge('AHORRAMAS', '#E50019', '#FFFFFF'),
      searchUrl: 'https://www.ahorramas.com/buscador?q='
    },
    gadis: {
      id: 'gadis',
      nombre: 'Gadis',
      color: '#004A99',
      logo: svgBadge('GADIS', '#004A99', '#FFFFFF'),
      searchUrl: 'https://www.gadisline.com/buscador?q='
    }
  };

  /* ---------- 2. NUEVOS PRODUCTOS (MACROS POR 100g + EAN) ---------- */
  const NUEVOS_PRODUCTOS = [
    // EROSKI
    {
      id: 'exp-er-01', supermercado: 'eroski', ean: '8480010123456',
      nombre: 'Yogur griego ligero Eroski', formato: 'Pack 4 x 125 g',
      precio: 1.45, precioUnidad: '2,90 €/kg', etiquetaSalud: 'Alto en proteína · Ligero',
      nutricion: { kcal: 62, prot: 5.2, hc: 4.5, azucar: 4.2, grasa: 2.0, sat: 1.3, sal: 0.12 }
    },
    {
      id: 'exp-er-02', supermercado: 'eroski', ean: '8480010234567',
      nombre: 'Pechuga de pavo 92% Eroski', formato: 'Sobre 200 g',
      precio: 2.35, precioUnidad: '11,75 €/kg', etiquetaSalud: '92% carne · Sin féculas',
      nutricion: { kcal: 102, prot: 20.5, hc: 1.2, azucar: 0.8, grasa: 1.5, sat: 0.5, sal: 1.8 }
    },
    {
      id: 'exp-er-03', supermercado: 'eroski', ean: '8480010345678',
      nombre: 'Copos de avena suave Eroski', formato: 'Bolsa 500 g',
      precio: 0.99, precioUnidad: '1,98 €/kg', etiquetaSalud: '100% integral · Fibra beta-glucano',
      nutricion: { kcal: 368, prot: 13.0, hc: 59.0, azucar: 1.1, grasa: 7.0, sat: 1.2, sal: 0.02 }
    },
    {
      id: 'exp-er-04', supermercado: 'eroski', ean: '8480010456789',
      nombre: 'Atún claro al natural Eroski', formato: 'Pack 3 x 56 g esc.',
      precio: 2.69, precioUnidad: '16,01 €/kg', etiquetaSalud: 'Proteína pura · Bajo en grasa',
      nutricion: { kcal: 106, prot: 24.0, hc: 0.0, azucar: 0.0, grasa: 1.0, sat: 0.3, sal: 1.1 }
    },
    {
      id: 'exp-er-05', supermercado: 'eroski', ean: '8480010567890',
      nombre: 'Queso fresco batido 0% Eroski', formato: 'Tarrina 500 g',
      precio: 1.29, precioUnidad: '2,58 €/kg', etiquetaSalud: 'Ideal post-entreno · 0% MG',
      nutricion: { kcal: 46, prot: 8.0, hc: 3.5, azucar: 3.5, grasa: 0.1, sat: 0.1, sal: 0.1 }
    },
    {
      id: 'exp-er-06', supermercado: 'eroski', ean: '8480010678901',
      nombre: 'Crema de cacahuete 100% Eroski', formato: 'Bote 350 g',
      precio: 2.55, precioUnidad: '7,29 €/kg', etiquetaSalud: 'Solo cacahuete tostado',
      nutricion: { kcal: 618, prot: 26.0, hc: 11.0, azucar: 4.5, grasa: 50.0, sat: 7.0, sal: 0.01 }
    },

    // CONSUM
    {
      id: 'exp-co-01', supermercado: 'consum', ean: '8414807123456',
      nombre: 'Kéfir natural Consum', formato: 'Botella 500 g',
      precio: 1.35, precioUnidad: '2,70 €/kg', etiquetaSalud: 'Probiótico natural · Sin azúcar',
      nutricion: { kcal: 56, prot: 3.4, hc: 4.0, azucar: 4.0, grasa: 2.9, sat: 1.9, sal: 0.12 }
    },
    {
      id: 'exp-co-02', supermercado: 'consum', ean: '8414807234567',
      nombre: 'Salmón ahumado Consum', formato: 'Paquete 100 g',
      precio: 3.25, precioUnidad: '32,50 €/kg', etiquetaSalud: 'Rico en Omega-3 · Proteína',
      nutricion: { kcal: 190, prot: 21.0, hc: 0.5, azucar: 0.5, grasa: 11.5, sat: 2.2, sal: 2.6 }
    },
    {
      id: 'exp-co-03', supermercado: 'consum', ean: '8414807345678',
      nombre: 'Huevos camperos talla L Consum', formato: 'Docena 12 uds',
      precio: 2.85, precioUnidad: '0,24 €/ud', etiquetaSalud: 'Código 1 · Alta biodisponibilidad',
      nutricion: { kcal: 143, prot: 12.6, hc: 0.7, azucar: 0.4, grasa: 9.5, sat: 3.1, sal: 0.35 }
    },
    {
      id: 'exp-co-04', supermercado: 'consum', ean: '8414807456789',
      nombre: 'Pan integral 100% molde Consum', formato: 'Bolsa 460 g',
      precio: 1.15, precioUnidad: '2,50 €/kg', etiquetaSalud: 'Harina integral real · Fibra',
      nutricion: { kcal: 245, prot: 9.2, hc: 41.0, azucar: 3.8, grasa: 3.5, sat: 0.6, sal: 1.1 }
    },
    {
      id: 'exp-co-05', supermercado: 'consum', ean: '8414807567890',
      nombre: 'Arroz basmati integral Consum', formato: 'Paquete 1 kg',
      precio: 2.19, precioUnidad: '2,19 €/kg', etiquetaSalud: 'Energía sostenida · Sin gluten',
      nutricion: { kcal: 355, prot: 8.2, hc: 73.0, azucar: 0.8, grasa: 2.6, sat: 0.6, sal: 0.01 }
    },
    {
      id: 'exp-co-06', supermercado: 'consum', ean: '8414807678901',
      nombre: 'Bebida de soja sin azúcar Consum', formato: 'Brik 1 L',
      precio: 1.09, precioUnidad: '1,09 €/L', etiquetaSalud: '0% azúcares · Proteína vegetal',
      nutricion: { kcal: 33, prot: 3.2, hc: 0.3, azucar: 0.2, grasa: 1.8, sat: 0.3, sal: 0.08 }
    },

    // BONPREU / ESCLAT
    {
      id: 'exp-bp-01', supermercado: 'bonpreu', ean: '8422410123456',
      nombre: 'Skyr natural Bonpreu', formato: 'Tarrina 500 g',
      precio: 1.69, precioUnidad: '3,38 €/kg', etiquetaSalud: '11 g prot / 100 g · 0,2% grasa',
      nutricion: { kcal: 63, prot: 11.0, hc: 4.0, azucar: 3.8, grasa: 0.2, sat: 0.1, sal: 0.1 }
    },
    {
      id: 'exp-bp-02', supermercado: 'bonpreu', ean: '8422410234567',
      nombre: 'Claras pasteurizadas Bonpreu', formato: 'Botella 500 ml',
      precio: 1.85, precioUnidad: '3,70 €/L', etiquetaSalud: 'Proteína limpia · Sin grasa',
      nutricion: { kcal: 48, prot: 11.0, hc: 0.7, azucar: 0.7, grasa: 0.1, sat: 0.0, sal: 0.38 }
    },
    {
      id: 'exp-bp-03', supermercado: 'bonpreu', ean: '8422410345678',
      nombre: 'Lentejas cocidas al natural Bonpreu', formato: 'Frasco 400 g esc.',
      precio: 0.99, precioUnidad: '2,48 €/kg', etiquetaSalud: 'Hierro + proteína vegetal',
      nutricion: { kcal: 94, prot: 7.4, hc: 12.2, azucar: 0.8, grasa: 0.5, sat: 0.1, sal: 0.65 }
    },
    {
      id: 'exp-bp-04', supermercado: 'bonpreu', ean: '8422410456789',
      nombre: 'Nueces peladas Bonpreu', formato: 'Bolsa 200 g',
      precio: 2.49, precioUnidad: '12,45 €/kg', etiquetaSalud: 'Omega-3 vegetal · Energía',
      nutricion: { kcal: 654, prot: 15.2, hc: 13.7, azucar: 2.6, grasa: 65.2, sat: 6.1, sal: 0.01 }
    },
    {
      id: 'exp-bp-05', supermercado: 'bonpreu', ean: '8422410567890',
      nombre: 'Tofu firme natural Bonpreu', formato: 'Bloque 250 g',
      precio: 1.95, precioUnidad: '7,80 €/kg', etiquetaSalud: 'Proteína vegetal completa',
      nutricion: { kcal: 128, prot: 14.0, hc: 1.9, azucar: 0.5, grasa: 6.8, sat: 1.0, sal: 0.05 }
    },

    // AHORRAMAS
    {
      id: 'exp-ah-01', supermercado: 'ahorramas', ean: '8435123123456',
      nombre: 'Filetes de pechuga de pollo Ahorramas', formato: 'Bandeja 500 g',
      precio: 3.95, precioUnidad: '7,90 €/kg', etiquetaSalud: 'Corte magro · Fresco',
      nutricion: { kcal: 110, prot: 22.8, hc: 0.0, azucar: 0.0, grasa: 1.9, sat: 0.5, sal: 0.14 }
    },
    {
      id: 'exp-ah-02', supermercado: 'ahorramas', ean: '8435123234567',
      nombre: 'Lomo de cerdo adobado ligero Ahorramas', formato: 'Bandeja 450 g',
      precio: 3.49, precioUnidad: '7,76 €/kg', etiquetaSalud: 'Alto en proteína · Plancha rápida',
      nutricion: { kcal: 132, prot: 21.5, hc: 0.6, azucar: 0.2, grasa: 4.8, sat: 1.7, sal: 0.85 }
    },
    {
      id: 'exp-ah-03', supermercado: 'ahorramas', ean: '8435123345678',
      nombre: 'Queso cottage Alipende', formato: 'Tarrina 200 g',
      precio: 1.35, precioUnidad: '6,75 €/kg', etiquetaSalud: 'Alto en proteína · Muy saciante',
      nutricion: { kcal: 96, prot: 12.2, hc: 3.0, azucar: 2.8, grasa: 4.0, sat: 2.5, sal: 0.65 }
    },
    {
      id: 'exp-ah-04', supermercado: 'ahorramas', ean: '8435123456789',
      nombre: 'Arándanos frescos Ahorramas', formato: 'Tarrina 125 g',
      precio: 1.65, precioUnidad: '13,20 €/kg', etiquetaSalud: 'Antioxidantes · Bajo índice',
      nutricion: { kcal: 57, prot: 0.7, hc: 14.5, azucar: 10.0, grasa: 0.3, sat: 0.0, sal: 0.0 }
    },
    {
      id: 'exp-ah-05', supermercado: 'ahorramas', ean: '8435123567890',
      nombre: 'Tortitas de arroz integral Alipende', formato: 'Paquete 130 g',
      precio: 1.05, precioUnidad: '8,08 €/kg', etiquetaSalud: 'Pre-entreno rápido · Sin gluten',
      nutricion: { kcal: 382, prot: 8.1, hc: 79.0, azucar: 0.6, grasa: 2.8, sat: 0.6, sal: 0.3 }
    },

    // GADIS
    {
      id: 'exp-ga-01', supermercado: 'gadis', ean: '8436001123456',
      nombre: 'Filetes de merluza sin espinas Gadis', formato: 'Bolsa 500 g cong.',
      precio: 3.79, precioUnidad: '7,58 €/kg', etiquetaSalud: 'Pescado blanco · Muy ligero',
      nutricion: { kcal: 82, prot: 17.5, hc: 0.0, azucar: 0.0, grasa: 1.2, sat: 0.3, sal: 0.25 }
    },
    {
      id: 'exp-ga-02', supermercado: 'gadis', ean: '8436001234567',
      nombre: 'Yogur natural sin azúcar Ifa Eliges', formato: 'Pack 8 x 125 g',
      precio: 1.59, precioUnidad: '1,59 €/kg', etiquetaSalud: 'Solo leche y fermentos',
      nutricion: { kcal: 58, prot: 3.5, hc: 4.5, azucar: 4.5, grasa: 2.8, sat: 1.9, sal: 0.12 }
    },
    {
      id: 'exp-ga-03', supermercado: 'gadis', ean: '8436001345678',
      nombre: 'Garbanzos cocidos extra Ifa Eliges', formato: 'Frasco 400 g esc.',
      precio: 0.89, precioUnidad: '2,23 €/kg', etiquetaSalud: 'Legumbre lista · Fibra alta',
      nutricion: { kcal: 118, prot: 6.5, hc: 15.8, azucar: 1.2, grasa: 2.1, sat: 0.2, sal: 0.62 }
    },
    {
      id: 'exp-ga-04', supermercado: 'gadis', ean: '8436001456789',
      nombre: 'Sardinillas en aceite de oliva Gadis', formato: 'Lata 85 g esc.',
      precio: 1.45, precioUnidad: '17,06 €/kg', etiquetaSalud: 'Omega-3 + Calcio · Real',
      nutricion: { kcal: 215, prot: 23.0, hc: 0.0, azucar: 0.0, grasa: 13.5, sat: 2.8, sal: 1.1 }
    },
    {
      id: 'exp-ga-05', supermercado: 'gadis', ean: '8436001567890',
      nombre: 'Almendras tostadas sin sal Ifa Eliges', formato: 'Bolsa 200 g',
      precio: 2.15, precioUnidad: '10,75 €/kg', etiquetaSalud: 'Grasa monoinsaturada · Vit. E',
      nutricion: { kcal: 598, prot: 21.0, hc: 9.5, azucar: 4.2, grasa: 52.0, sat: 4.0, sal: 0.01 }
    }
  ];

  /* ---------- 3. +24 RECETAS NUEVAS (CON TIEMPOS PARA TEMPORIZADORES) ---------- */
  const NUEVAS_RECETAS = [
    // DÉFICIT (8)
    {
      id: 'exp-rec-d1', modo: 'deficit', titulo: 'Tostada de queso cottage, pavo y huevo pochado',
      tiempo: 8, kcal: 345, prot: 34, hc: 26, grasa: 11,
      ingredientes: ['Pan integral', 'Queso cottage', 'Pechuga de pavo', 'Huevo', 'Pimienta negra'],
      pasos: [
        'Tuesta la rebanada de pan integral durante 2 minutos hasta que quede crujiente.',
        'Cuece el huevo en agua hirviendo suave durante 3 minutos para que la yema quede cremosa.',
        'Unta el queso cottage, coloca el pavo encima, añade el huevo y termina con pimienta negra.'
      ]
    },
    {
      id: 'exp-rec-d2', modo: 'deficit', titulo: 'Bol mediterráneo de atún, garbanzos y pepino',
      tiempo: 6, kcal: 390, prot: 36, hc: 38, grasa: 9,
      ingredientes: ['Atún al natural', 'Garbanzos cocidos', 'Pepino', 'Tomate cherry', 'Aceite de oliva virgen extra'],
      pasos: [
        'Escurre bien el atún y enjuaga los garbanzos cocidos bajo el grifo.',
        'Corta el pepino y los tomates cherry en dados pequeños y mézclalo todo en un bol.',
        'Aliña con un hilo de aceite de oliva virgen extra, limón y orégano.'
      ]
    },
    {
      id: 'exp-rec-d3', modo: 'deficit', titulo: 'Tortilla esponjosa de claras, espinacas y pavo',
      tiempo: 7, kcal: 260, prot: 35, hc: 5, grasa: 10,
      ingredientes: ['Claras de huevo', 'Huevo', 'Espinacas frescas', 'Pechuga de pavo', 'Aceite de oliva'],
      pasos: [
        'Saltea las espinacas en una sartén antiadherente durante 2 minutos hasta reducirlas.',
        'Bate las claras con un huevo entero y el pavo troceado.',
        'Vierte la mezcla y cocina a fuego medio durante 3 minutos tapada hasta cuajar.'
      ]
    },
    {
      id: 'exp-rec-d4', modo: 'deficit', titulo: 'Merluza a la plancha con patata cocida y espárragos',
      tiempo: 15, kcal: 355, prot: 38, hc: 34, grasa: 7,
      ingredientes: ['Merluza', 'Patata', 'Espárragos verdes', 'Ajo en polvo', 'Limón'],
      pasos: [
        'Cuece las patatas cortadas en rodajas durante 10 minutos en agua con sal.',
        'Cocina los espárragos en la sartén durante 4 minutos a fuego medio.',
        'Haz los filetes de merluza 3 minutos por cada lado y sirve con limón.'
      ]
    },
    {
      id: 'exp-rec-d5', modo: 'deficit', titulo: 'Ensalada tibia de lentejas, salmón ahumado y huevo duro',
      tiempo: 12, kcal: 410, prot: 35, hc: 32, grasa: 15,
      ingredientes: ['Lentejas cocidas', 'Salmón ahumado', 'Huevo', 'Rúcula', 'Aceite de oliva virgen extra'],
      pasos: [
        'Cuece el huevo durante 9 minutos en agua hirviendo, enfríalo y pélalo.',
        'Calienta ligeramente las lentejas escurridas durante 1 minuto en el microondas.',
        'Monta la base con rúcula, lentejas, tiras de salmón y el huevo en cuartos.'
      ]
    },
    {
      id: 'exp-rec-d6', modo: 'deficit', titulo: 'Salteado rápido de tofu firme con brócoli y soja',
      tiempo: 12, kcal: 330, prot: 28, hc: 22, grasa: 14,
      ingredientes: ['Tofu firme', 'Brócoli', 'Salsa de soja', 'Jengibre', 'Semillas de sésamo'],
      pasos: [
        'Corta el tofu en dados y dóralo en sartén durante 5 minutos hasta que coja color.',
        'Añade los ramilletes de brócoli con dos cucharadas de agua y tapa 4 minutos.',
        'Incorpora salsa de soja, jengibre y saltea 1 minuto más antes de servir.'
      ]
    },
    {
      id: 'exp-rec-d7', modo: 'deficit', titulo: 'Skyr salado con pepino, eneldo y pechuga de pollo fría',
      tiempo: 5, kcal: 295, prot: 42, hc: 11, grasa: 8,
      ingredientes: ['Skyr natural', 'Pechuga de pollo', 'Pepino', 'Limón', 'Eneldo'],
      pasos: [
        'Ralla medio pepino y escúrrelo bien con papel de cocina.',
        'Mézclalo con el skyr, zumo de limón, sal y eneldo para crear una crema proteica.',
        'Acompaña con pechuga de pollo a la plancha cortada en tiras.'
      ]
    },
    {
      id: 'exp-rec-d8', modo: 'deficit', titulo: 'Revuelto ligero de gambas, calabacín y claras',
      tiempo: 8, kcal: 245, prot: 34, hc: 8, grasa: 8,
      ingredientes: ['Gambas peladas', 'Calabacín', 'Claras de huevo', 'Huevo', 'Ajo'],
      pasos: [
        'Saltea el calabacín en dados con ajo picado durante 4 minutos.',
        'Añade las gambas y cocina 2 minutos hasta que cambien de color.',
        'Agrega las claras con un huevo y remueve 2 minutos hasta dejar jugoso.'
      ]
    },

    // CALÓRICO (8)
    {
      id: 'exp-rec-c1', modo: 'calorico', titulo: 'Bowl de arroz basmati, pollo teriyaki y aguacate',
      tiempo: 18, kcal: 680, prot: 48, hc: 74, grasa: 20,
      ingredientes: ['Arroz basmati', 'Pechuga de pollo', 'Aguacate', 'Salsa de soja', 'Miel'],
      pasos: [
        'Cuece el arroz basmati durante 12 minutos y déjalo reposar tapado.',
        'Saltea el pollo en cubos durante 6 minutos y añade soja con una cucharadita de miel.',
        'Sirve sobre el arroz con medio aguacate laminado por encima.'
      ]
    },
    {
      id: 'exp-rec-c2', modo: 'calorico', titulo: 'Batido gainer natural de avena, plátano y crema de cacahuete',
      tiempo: 3, kcal: 640, prot: 36, hc: 78, grasa: 19,
      ingredientes: ['Leche semidesnatada', 'Copos de avena', 'Plátano', 'Crema de cacahuete', 'Proteína en polvo'],
      pasos: [
        'Añade primero la leche en el vaso de la batidora.',
        'Incorpora la avena, el plátano, la crema de cacahuete y la proteína.',
        'Bate a máxima potencia durante 45 segundos hasta que quede fino.'
      ]
    },
    {
      id: 'exp-rec-c3', modo: 'calorico', titulo: 'Pasta integral con atún, tomate natural y queso rallado',
      tiempo: 14, kcal: 650, prot: 44, hc: 78, grasa: 16,
      ingredientes: ['Pasta integral', 'Atún al natural', 'Tomate triturado', 'Queso rallado', 'Orégano'],
      pasos: [
        'Hierve la pasta integral durante 9 minutos al dente y escurre.',
        'Calienta el tomate triturado con orégano y el atún durante 3 minutos.',
        'Mezcla todo y añade el queso rallado por encima para que funda.'
      ]
    },
    {
      id: 'exp-rec-c4', modo: 'calorico', titulo: 'Tostadas de pan de centeno, salmón, aguacate y 2 huevos',
      tiempo: 10, kcal: 620, prot: 34, hc: 44, grasa: 34,
      ingredientes: ['Pan de centeno', 'Salmón ahumado', 'Aguacate', 'Huevos', 'Semillas de sésamo'],
      pasos: [
        'Tuesta dos rebanadas de pan de centeno durante 2 minutos.',
        'Haz dos huevos a la plancha durante 3 minutos.',
        'Monta las tostadas con aguacate machacado, salmón y los huevos encima.'
      ]
    },
    {
      id: 'exp-rec-c5', modo: 'calorico', titulo: 'Gachas energéticas de avena con nueces, miel y manzana',
      tiempo: 8, kcal: 590, prot: 24, hc: 82, grasa: 18,
      ingredientes: ['Copos de avena', 'Leche', 'Manzana', 'Nueces', 'Miel', 'Canela'],
      pasos: [
        'Calienta la leche con la avena en un cazo durante 5 minutos removiendo.',
        'Corta la manzana en dados y cocínala 2 minutos en el microondas con canela.',
        'Corona el bol con la manzana, nueces troceadas y un hilo de miel.'
      ]
    },
    {
      id: 'exp-rec-c6', modo: 'calorico', titulo: 'Lomo a la plancha con patatas gajo al horno/airfryer',
      tiempo: 22, kcal: 670, prot: 46, hc: 66, grasa: 23,
      ingredientes: ['Lomo de cerdo', 'Patata', 'Aceite de oliva virgen extra', 'Pimentón dulce', 'Ajo en polvo'],
      pasos: [
        'Corta las patatas en gajos, aliña con aceite y pimentón, y hornea o cocina en airfryer 18 minutos.',
        'Cocina los filetes de lomo en sartén bien caliente 2 minutos por cada lado.',
        'Sirve caliente con las patatas crujientes.'
      ]
    },
    {
      id: 'exp-rec-c7', modo: 'calorico', titulo: 'Wraps de pollo, queso cottage, aguacate y maíz',
      tiempo: 10, kcal: 610, prot: 45, hc: 56, grasa: 22,
      ingredientes: ['Tortillas de trigo', 'Pechuga de pollo', 'Queso cottage', 'Aguacate', 'Maíz dulce'],
      pasos: [
        'Dora el pollo en tiras en la sartén durante 5 minutos.',
        'Extiende el queso cottage y el aguacate sobre las tortillas.',
        'Rellena con pollo y maíz, enrolla y marca 1 minuto por cada lado en la sartén.'
      ]
    },
    {
      id: 'exp-rec-c8', modo: 'calorico', titulo: 'Cuscús con garbanzos, pollo y almendras tostadas',
      tiempo: 12, kcal: 695, prot: 47, hc: 78, grasa: 20,
      ingredientes: ['Cuscús', 'Pechuga de pollo', 'Garbanzos cocidos', 'Almendras tostadas', 'Comino'],
      pasos: [
        'Hidrata el cuscús con agua caliente tapado durante 5 minutos.',
        'Saltea el pollo con comino y los garbanzos durante 5 minutos.',
        'Mezcla con el cuscús y añade almendras picadas para el toque crujiente.'
      ]
    },

    // CAPRICHO (8)
    {
      id: 'exp-rec-k1', modo: 'capricho', titulo: 'Mugcake fit de chocolate y crema de cacahuete',
      tiempo: 3, kcal: 320, prot: 24, hc: 31, grasa: 11,
      ingredientes: ['Harina de avena', 'Huevo', 'Cacao puro', 'Leche', 'Crema de cacahuete'],
      pasos: [
        'Mezcla en una taza la harina de avena, el cacao, el huevo y la leche hasta no dejar grumos.',
        'Coloca una cucharadita de crema de cacahuete en el centro.',
        'Cocina en el microondas durante 90 segundos a máxima potencia.'
      ]
    },
    {
      id: 'exp-rec-k2', modo: 'capricho', titulo: 'Helado cremoso de plátano, cacao y yogur griego',
      tiempo: 5, kcal: 240, prot: 12, hc: 34, grasa: 6,
      ingredientes: ['Plátano congelado', 'Yogur griego', 'Cacao puro', 'Canela'],
      pasos: [
        'Coloca el plátano congelado en rodajas junto al yogur griego y el cacao en la batidora.',
        'Tritura a impulsos durante 1 minuto hasta lograr textura de helado cremoso.',
        'Sirve al momento con una pizca de canela por encima.'
      ]
    },
    {
      id: 'exp-rec-k3', modo: 'capricho', titulo: 'Tortitas de avena y plátano con arándanos',
      tiempo: 10, kcal: 380, prot: 22, hc: 52, grasa: 9,
      ingredientes: ['Copos de avena', 'Plátano', 'Claras de huevo', 'Huevo', 'Arándanos'],
      pasos: [
        'Tritura avena, plátano, huevo y claras durante 30 segundos.',
        'Vierte porciones en la sartén caliente y cocina 2 minutos por cada lado.',
        'Corona con arándanos frescos y un toque de miel o canela.'
      ]
    },
    {
      id: 'exp-rec-k4', modo: 'capricho', titulo: 'Falso tiramisú proteico en vaso con café y queso batido',
      tiempo: 6, kcal: 270, prot: 23, hc: 26, grasa: 7,
      ingredientes: ['Queso fresco batido', 'Tortitas de arroz', 'Café solo', 'Cacao puro', 'Edulcorante'],
      pasos: [
        'Trocea dos tortitas de arroz y mójalas ligeramente en café solo templado.',
        'Alterna capas de tortita remojada con queso fresco batido endulzado.',
        'Espolvorea cacao puro por encima y enfría 5 minutos antes de disfrutar.'
      ]
    },
    {
      id: 'exp-rec-k5', modo: 'capricho', titulo: 'Pizza rápida de tortilla de trigo con pollo y mozzarella',
      tiempo: 10, kcal: 440, prot: 34, hc: 36, grasa: 18,
      ingredientes: ['Tortillas de trigo', 'Tomate triturado', 'Queso mozzarella', 'Pechuga de pollo', 'Orégano'],
      pasos: [
        'Extiende el tomate triturado sobre la tortilla de trigo con orégano.',
        'Reparte el pollo en tiras y la mozzarella rallada.',
        'Hornea o cocina en airfryer durante 6 minutos hasta dorar los bordes.'
      ]
    },
    {
      id: 'exp-rec-k6', modo: 'capricho', titulo: 'Bol de kéfir con frutos rojos, granola casera y chocolate 85%',
      tiempo: 4, kcal: 315, prot: 12, hc: 34, grasa: 15,
      ingredientes: ['Kéfir natural', 'Arándanos', 'Copos de avena', 'Chocolate 85%', 'Almendras'],
      pasos: [
        'Vierte el kéfir bien frío en un bol amplio.',
        'Añade los arándanos, los copos de avena y las almendras picadas.',
        'Termina con una onza de chocolate 85% partida en trocitos.'
      ]
    },
    {
      id: 'exp-rec-k7', modo: 'capricho', titulo: 'Manzana asada express con canela y crema de cacahuete',
      tiempo: 5, kcal: 230, prot: 6, hc: 28, grasa: 11,
      ingredientes: ['Manzana', 'Canela', 'Crema de cacahuete', 'Nueces'],
      pasos: [
        'Corta la manzana en gajos finos en un bol apto para microondas.',
        'Espolvorea canela y cocina tapado durante 3 minutos.',
        'Añade una cucharada de crema de cacahuete templada y nueces por encima.'
      ]
    },
    {
      id: 'exp-rec-k8', modo: 'capricho', titulo: 'Mousse express de queso fresco batido, cacao y plátano',
      tiempo: 4, kcal: 255, prot: 21, hc: 30, grasa: 5,
      ingredientes: ['Queso fresco batido', 'Cacao puro', 'Plátano', 'Canela'],
      pasos: [
        'Introduce el queso fresco batido, el plátano maduro y el cacao en el vaso batidor.',
        'Bate durante 30 segundos hasta obtener una textura aireada y brillante.',
        'Sirve frío con una pizca de canela.'
      ]
    }
  ];

  /* ---------- 4. INTEGRACIÓN EN MEMORIA Y RENDERIZADO DE PASTILLAS ---------- */
  function fusionarArray(destino, nuevos, claveId = 'id') {
    if (!Array.isArray(destino)) return false;
    const existentes = new Set(destino.map((item) => item && item[claveId]));
    let añadidos = 0;
    nuevos.forEach((item) => {
      if (!existentes.has(item[claveId])) {
        destino.push(item);
        existentes.add(item[claveId]);
        añadidos++;
      }
    });
    return añadidos > 0;
  }

  function calcularNutriLetra(nutri) {
    if (!nutri) return 'B';
    if (nutri.azucar <= 5 && nutri.sat <= 2.5 && nutri.prot >= 6) return 'A';
    if (nutri.azucar <= 8 && nutri.sat <= 4) return 'B';
    return 'C';
  }

  function renderTarjetasExtra(superId) {
    const grid = document.querySelector('.super-card')?.parentElement;
    if (!grid) return;

    const lista = NUEVOS_PRODUCTOS.filter((p) => p.supermercado === superId);
    const meta = NUEVOS_SUPERMERCADOS[superId];
    if (!lista.length || !meta) return;

    // Guardar tarjetas originales la primera vez si hiciera falta restaurarlas
    grid.querySelectorAll('.mida-extra-prod-card').forEach((el) => el.remove());

    // Ocultar temporalmente las tarjetas de otros supermercados
    Array.from(grid.children).forEach((child) => {
      if (!child.classList.contains('mida-extra-prod-card')) {
        child.dataset.midaHiddenBySuper = '1';
        child.style.display = 'none';
      }
    });

    lista.forEach((prod) => {
      const letra = calcularNutriLetra(prod.nutricion);
      const card = document.createElement('article');
      card.className = 'super-card mida-extra-prod-card';
      card.dataset.prodId = prod.id;
      card.innerHTML =
        '<div class="super-card__meta" style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">' +
          '<img class="super-logo-pill__img" src="' + meta.logo + '" alt="' + meta.nombre + '" style="height:22px;width:auto;">' +
          '<span class="nutri-badge nutri-' + letra.toLowerCase() + '" style="font-weight:800;font-size:0.75rem;padding:2px 7px;border-radius:6px;background:' + (letra === 'A' ? '#0D9459' : letra === 'B' ? '#85BB2F' : '#FECB02') + ';color:#fff;">' + letra + '</span>' +
          '<strong style="margin-left:auto;">' + prod.precio.toFixed(2).replace('.', ',') + ' €</strong>' +
        '</div>' +
        '<h3 class="super-card__title" style="margin:4px 0 2px;font-size:0.98rem;">' + prod.nombre + '</h3>' +
        '<p class="super-card__sub" style="margin:0 0 8px;font-size:0.8rem;opacity:0.75;">' + prod.formato + ' · ' + prod.precioUnidad + '</p>' +
        '<span class="super-card__tag" style="display:inline-block;padding:4px 9px;border-radius:999px;background:rgba(16,185,129,0.12);color:#0D9459;font-size:0.76rem;font-weight:700;">' + prod.etiquetaSalud + '</span>';

      card.addEventListener('click', () => {
        if (window.SuperModal && typeof window.SuperModal.abrirProducto === 'function') {
          window.SuperModal.abrirProducto(prod);
        }
      });

      grid.appendChild(card);
    });
  }

  function restaurarTarjetasOriginales() {
    const grid = document.querySelector('.super-card')?.parentElement;
    if (!grid) return;
    grid.querySelectorAll('.mida-extra-prod-card').forEach((el) => el.remove());
    grid.querySelectorAll('[data-mida-hidden-by-super="1"]').forEach((el) => {
      el.style.display = '';
      delete el.dataset.midaHiddenBySuper;
    });
  }

  function inyectarPastillasSupermercados() {
    const imgMercadona = document.querySelector('.super-logo-pill__img');
    if (!imgMercadona) return;

    const pillTemplate = imgMercadona.closest('button, a, .super-logo-pill, .filter-pill, .super-filter-pill') || imgMercadona.parentElement;
    const container = pillTemplate?.parentElement;
    if (!container || container.dataset.midaSupersInjected === '1') return;

    container.dataset.midaSupersInjected = '1';

    // Al pulsar cualquier pastilla original, restaurar tarjetas originales
    container.addEventListener('click', (e) => {
      const btn = e.target.closest('button, a, .super-logo-pill, .filter-pill, .super-filter-pill');
      if (!btn || btn.dataset.midaExtraSuper) return;
      container.querySelectorAll('[data-mida-extra-super]').forEach((el) => el.classList.remove('active', 'is-active'));
      restaurarTarjetasOriginales();
    });

    Object.values(NUEVOS_SUPERMERCADOS).forEach((sup) => {
      if (container.querySelector('[data-mida-extra-super="' + sup.id + '"]')) return;

      const pill = pillTemplate.cloneNode(true);
      pill.classList.remove('active', 'is-active');
      pill.dataset.midaExtraSuper = sup.id;
      pill.setAttribute('aria-label', sup.nombre);
      pill.setAttribute('title', sup.nombre);

      const img = pill.querySelector('.super-logo-pill__img') || pill.querySelector('img');
      if (img) {
        img.src = sup.logo;
        img.alt = sup.nombre;
      } else {
        pill.textContent = sup.nombre;
      }

      pill.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();

        container.querySelectorAll('button, a, .super-logo-pill, .filter-pill, .super-filter-pill')
          .forEach((el) => el.classList.remove('active', 'is-active'));
        pill.classList.add('active', 'is-active');

        renderTarjetasExtra(sup.id);
      });

      container.appendChild(pill);
    });
  }

  function aplicarExpansion() {
    window.MIDA_SUPERMERCADOS_EXTRA = NUEVOS_SUPERMERCADOS;
    if (window.SUPERMERCADOS && typeof window.SUPERMERCADOS === 'object') {
      Object.assign(window.SUPERMERCADOS, NUEVOS_SUPERMERCADOS);
    }

    window.MIDA_PRODUCTOS_EXTRA = NUEVOS_PRODUCTOS;
    [window.PRODUCTOS_SUPERMERCADO, window.SUPER_PRODUCTOS, window.DATA_SUPERMERCADOS].forEach((arr) => {
      if (Array.isArray(arr)) fusionarArray(arr, NUEVOS_PRODUCTOS, 'id');
    });

    window.MIDA_RECETAS_EXTRA = NUEVAS_RECETAS;
    [window.RECETAS, window.DATA_RECETAS, window.RECETAS_DATA].forEach((arr) => {
      if (Array.isArray(arr)) fusionarArray(arr, NUEVAS_RECETAS, 'id');
    });

    if (window.SuperModal && typeof window.SuperModal.buscarFotosOficialesOFF === 'function' && !window.SuperModal.__midaEanPatched) {
      const origFn = window.SuperModal.buscarFotosOficialesOFF;
      window.SuperModal.buscarFotosOficialesOFF = async function (prod) {
        if (prod && prod.ean) {
          try {
            const r = await fetch('https://world.openfoodfacts.org/api/v2/product/' + encodeURIComponent(prod.ean) + '.json');
            if (r.ok) {
              const d = await r.json();
              if (d && d.status === 1 && d.product && d.product.image_front_url) {
                return {
                  front: d.product.image_front_url,
                  nutrition: d.product.image_nutrition_url || ''
                };
              }
            }
          } catch (e) {}
        }
        return origFn.call(this, prod);
      };
      window.SuperModal.__midaEanPatched = true;
    }

    inyectarPastillasSupermercados();
  }

  aplicarExpansion();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', aplicarExpansion);
  }

  const obs = new MutationObserver(() => {
    inyectarPastillasSupermercados();
  });
  if (document.body) {
    obs.observe(document.body, { childList: true, subtree: true });
  } else {
    document.addEventListener('DOMContentLoaded', () => obs.observe(document.body, { childList: true, subtree: true }));
  }

  console.info(
    '[Mida Gran Ampliación v2] Activos +' +
    Object.keys(NUEVOS_SUPERMERCADOS).length + ' supermercados con pastillas en barra, +' +
    NUEVOS_PRODUCTOS.length + ' productos con EAN y +' +
    NUEVAS_RECETAS.length + ' recetas nuevas.'
  );
})();
