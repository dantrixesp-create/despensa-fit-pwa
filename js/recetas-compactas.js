/* ==========================================================================
   DESPENSA FIT - MICRO-ARCHIVO: RECETAS COMPACTAS (1 LÍNEA POR RECETA)
   Formato:
   [id, titulo, modo, tiempo, dif, enfoque, desc, electros, coccion, alternativa, fuenteNom, fuenteQuery, ings, conds, pasos]
   ========================================================================== */

(() => {
  'use strict';

  const FALLBACK_IMG =
    typeof IMAGEN_FALLBACK_RECETA !== 'undefined'
      ? IMAGEN_FALLBACK_RECETA
      : 'data:image/svg+xml;utf8,' +
        encodeURIComponent(
          `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">` +
            `<rect width="800" height="500" fill="#EAE3D5"/>` +
            `<text x="400" y="260" font-family="Arial,sans-serif" font-size="34" font-weight="800" text-anchor="middle" fill="#1F6F50">Despensa Fit</text>` +
          `</svg>`
        );

  const FILAS_RECETAS = [
    // ---------- MODO DÉFICIT (8) ----------
    [
      'pollo-limon-airfryer-brocoli',
      'Pechuga de pollo al limón con brócoli',
      'deficit', '18 min', 'Fácil', 'Alta proteína',
      'Pollo jugoso por dentro y dorado por fuera con brócoli al punto en un solo ciclo.',
      ['airfryer', 'horno'],
      'Airfryer 190 °C · 14 min (girar a mitad)',
      'Horno 200 °C con calor arriba/abajo · 22 min en bandeja con papel vegetal',
      'Vitónica', 'vitonica pechuga pollo limon airfryer brocoli',
      [['pollo', 180, 'g'], ['brocoli', 180, 'g']],
      ['1 cdta de aceite de oliva', 'Zumo de ½ limón', 'Ajo en polvo', 'Pimienta negra', 'Sal'],
      [
        'Corta la pechuga en dados de 2-3 cm y separa el brócoli en ramilletes pequeños.',
        'Mezcla todo en un bol con el aceite, limón, ajo en polvo, sal y pimienta.',
        'Precalienta la airfryer a 190 °C durante 2 min. Cocina 7 min, sacude la cesta y cocina otros 7 min hasta dorar.'
      ]
    ],
    [
      'merluza-microondas-espinacas',
      'Merluza al papillote con espinacas y cherry',
      'deficit', '10 min', 'Fácil', 'Cena ligera',
      'Pescado blanco tierno en su propio jugo sin manchar sartenes ni añadir apenas grasa.',
      ['microondas', 'horno'],
      'Microondas 800 W · 4 min 30 s (estuche de silicona o plato tapado)',
      'Horno 190 °C · 15 min envuelta en papel de horno bien cerrado',
      'Directo al Paladar', 'directo al paladar merluza papillote microondas espinacas',
      [['merluza', 180, 'g'], ['espinacas', 80, 'g'], ['tomate', 80, 'g', 'cherry']],
      ['1 cdta de aceite de oliva', 'Sal y pimienta', 'Orégano o eneldo', 'Rodaja de limón'],
      [
        'Coloca las espinacas en el fondo del recipiente apto para microondas y los tomates partidos por la mitad.',
        'Pon el lomo de merluza encima, añade limón, sal, especias y un hilo de aceite.',
        'Tapa (dejando una rendija si usas film) y cocina a 800 W durante 4 min 30 s. Deja reposar 1 min tapado.'
      ]
    ],
    [
      'revuelto-claras-gambas-espinacas',
      'Revuelto proteico de claras, gambas y espinacas',
      'deficit', '8 min', 'Fácil', 'Muy baja kcal',
      'Volumen alto y proteína pura ideal para noches con hambre o post-entreno.',
      ['sarten'],
      'Sartén a fuego medio · 5-6 min removiendo suave',
      'Microondas 750 W · 2 min 30 s removiendo cada 45 segundos',
      'Vitónica', 'vitonica revuelto claras gambas espinacas',
      [['claras', 200, 'ml'], ['huevos', 1, 'ud'], ['gambas', 100, 'g', 'peladas'], ['espinacas', 60, 'g']],
      ['1 cdta de aceite de oliva', 'Ajo en polvo', 'Sal y pimienta'],
      [
        'Saltea las gambas y las espinacas en sartén caliente a fuego medio-alto durante 2 min hasta que reduzcan.',
        'Bate el huevo entero con las claras, sal y ajo en polvo.',
        'Baja a fuego medio, vierte la mezcla y remueve suavemente 2-3 min hasta que cuaje jugoso.'
      ]
    ],
    [
      'ensalada-templada-lentejas-atun-feta',
      'Ensalada templada de lentejas, atún y feta',
      'deficit', '5 min', 'Fácil', 'Saciedad alta',
      'Comida completa sin fuego, rica en fibra y proteína para llevar en tupper.',
      ['sin-coccion'],
      'Sin cocción (o 45 s de microondas si la prefieres templada)',
      'Sartén 2 min si quieres saltear el tomate y la cebolla antes',
      'Directo al Paladar', 'directo al paladar ensalada lentejas atun feta',
      [['lentejas', 180, 'g', 'cocidas'], ['atun', 1, 'lata', 'al natural'], ['queso-feta', 35, 'g'], ['pepino', 80, 'g'], ['tomate', 100, 'g']],
      ['1 cda de aceite de oliva', 'Vinagre de manzana o limón', 'Sal y orégano'],
      [
        'Enjuaga bien las lentejas cocidas y escúrrelas.',
        'Corta el pepino y el tomate en dados pequeños y desmenuza el atún y el feta.',
        'Aliña con aceite, vinagre, sal y orégano. Mezcla y sirve fría o dale 45 s de microondas.'
      ]
    ],
    [
      'sandwich-integral-pavo-aguacate-huevo',
      'Sándwich tostado de pavo, aguacate y huevo',
      'deficit', '9 min', 'Fácil', 'Rápido y limpio',
      'Crujiente por fuera, cremoso por dentro y con buena proteína para cenar en 10 minutos.',
      ['sandwichera', 'sarten'],
      'Sandwichera caliente · 3-4 min hasta marcar bien el pan',
      'Sartén a fuego medio · 2 min por lado aplastando con espátula',
      'Bon Viveur', 'bon viveur sandwich pavo aguacate huevo',
      [['pan-integral', 2, 'rebanadas'], ['pavo', 80, 'g', '90%+ carne'], ['aguacate', 40, 'g'], ['huevos', 1, 'ud']],
      ['Pimienta negra', 'Pizca de sal', 'Ajo en polvo'],
      [
        'Haz el huevo a la plancha o revuelto en 2 min con un toque de sal y pimienta.',
        'Machaca el aguacate sobre una rebanada, coloca el pavo y el huevo encima.',
        'Cierra el sándwich y tuesta en sandwichera 3-4 min hasta que quede crujiente.'
      ]
    ],
    [
      'tofu-crujiente-airfryer-verduras',
      'Tofu crujiente en airfryer con calabacín',
      'deficit', '20 min', 'Fácil', 'Proteína vegetal',
      'Textura exterior crujiente sin freír, ideal para variar de la carne.',
      ['airfryer', 'sarten'],
      'Airfryer 200 °C · 15 min agitando a los 8 min',
      'Sartén antiadherente fuego medio-alto · 10-12 min hasta dorar todas las caras',
      'Directo al Paladar', 'directo al paladar tofu crujiente airfryer',
      [['tofu', 180, 'g', 'firme'], ['calabacin', 150, 'g'], ['pimiento', 80, 'g']],
      ['1 cda de salsa de soja', '1 cdta de aceite de oliva', 'Pimentón dulce', 'Ajo en polvo'],
      [
        'Seca bien el tofu con papel de cocina y córtalo en cubos.',
        'Alíñalo con soja, pimentón, ajo en polvo y aceite; añade el calabacín y pimiento troceados.',
        'Cocina en airfryer a 200 °C durante 15 min moviendo la cesta a mitad de tiempo.'
      ]
    ],
    [
      'wrap-lechuga-pollo-yogur',
      'Wrap ligero de pollo, yogur y pepino',
      'deficit', '12 min', 'Fácil', 'Fresco y saciante',
      'Salsa casera ligera con yogur que sustituye a la mayonesa con mucha menos kcal.',
      ['sarten', 'sin-coccion'],
      'Sartén 6 min (o sin cocción si usas pollo ya hecho)',
      'Airfryer 190 °C · 10 min para hacer el pollo en tiras',
      'Vitónica', 'vitonica wrap pollo yogur pepino',
      [['tortilla-trigo', 1, 'ud'], ['pollo', 140, 'g'], ['yogur-griego', 60, 'g', 'natural 0%'], ['pepino', 60, 'g'], ['lechuga', 50, 'g']],
      ['Zumo de limón', 'Sal y pimienta', 'Comino o curry suave'],
      [
        'Salpimenta el pollo en tiras y cocínalo en sartén a fuego medio-alto 6 min hasta dorar.',
        'Mezcla el yogur con limón, sal y especias para crear la salsa fresca.',
        'Unta la tortilla, añade lechuga, pepino fino y pollo, enrolla bien y dora 1 min opcional en sartén.'
      ]
    ],
    [
      'bol-cottage-manzana-canela',
      'Bol de queso cottage, manzana y nueces',
      'deficit', '4 min', 'Fácil', 'Merienda 5 min',
      'Dulce natural, textura cremosa y proteína de digestión lenta para aguantar hasta la cena.',
      ['sin-coccion'],
      'Sin cocción (opcional manzana 90 s al microondas con canela)',
      'Sartén 3 min para templar la manzana con canela',
      'Vitónica', 'vitonica queso cottage manzana canela nueces',
      [['queso-fresco', 180, 'g', 'cottage'], ['manzana', 1, 'ud'], ['frutos-secos', 15, 'g', 'nueces']],
      ['Canela en polvo', 'Chorrito de esencia de vainilla'],
      [
        'Pon el queso cottage en un bol amplio.',
        'Trocea la manzana en cubos pequeños (si la prefieres blanda, dale 90 s a 800 W con canela).',
        'Añade las nueces picadas por encima y espolvorea canela al gusto.'
      ]
    ],

    // ---------- MODO CALÓRICO (8) ----------
    [
      'pasta-pollo-cremosa-queso-champis',
      'Pasta cremosa con pollo, champiñones y queso',
      'calorico', '22 min', 'Fácil', 'Energía y masa',
      'Plato denso y cremoso usando leche y queso en vez de nata pesada.',
      ['olla', 'sarten'],
      'Olla hirviendo 9-10 min + sartén fuego medio 8 min',
      'Microondas 800 W · 11 min para la pasta si no tienes olla',
      'Directo al Paladar', 'directo al paladar pasta cremosa pollo champinones',
      [['pasta', 110, 'g'], ['pollo', 170, 'g'], ['champinones', 120, 'g'], ['leche', 100, 'ml'], ['queso-rallado', 45, 'g']],
      ['1 cda de aceite de oliva', 'Ajo en polvo', 'Sal y pimienta', 'Orégano'],
      [
        'Cuece la pasta en agua hirviendo con sal 9-10 min (al dente) y reserva un vasito de agua de cocción.',
        'Saltea el pollo y los champiñones en sartén a fuego medio-alto 7 min hasta que doren.',
        'Baja a fuego suave, añade leche y queso rallado, remueve hasta espesar y mezcla con la pasta.'
      ]
    ],
    [
      'boniato-asado-ternera-aguacate',
      'Boniato asado relleno de ternera y aguacate',
      'calorico', '25 min', 'Fácil', 'Pre/Post entreno',
      'Carbohidrato limpio de gran sabor combinado con proteína y grasas buenas.',
      ['airfryer', 'microondas', 'horno'],
      'Airfryer 200 °C · 22 min (o 8 min en microondas a 800 W)',
      'Horno 200 °C · 35-40 min partido por la mitad con papel vegetal',
      'Vitónica', 'vitonica boniato relleno ternera aguacate',
      [['boniato', 250, 'g'], ['ternera', 160, 'g', 'picada'], ['aguacate', 60, 'g']],
      ['1 cda de aceite de oliva', 'Pimentón dulce', 'Sal y pimienta'],
      [
        'Pincha el boniato varias veces y cocínalo en microondas 8 min (a 800 W) o en airfryer a 200 °C 22 min.',
        'Mientras tanto, cocina la carne picada en sartén a fuego medio-alto 6 min con pimentón, sal y pimienta.',
        'Abre el boniato por la mitad, rellena con la carne caliente y corona con aguacate en láminas.'
      ]
    ],
    [
      'batido-hipercalorico-avena-platano-cacahuete',
      'Batido energético de avena, plátano y cacahuete',
      'calorico', '4 min', 'Fácil', 'Superávit rápido',
      'Calorías limpias fáciles de tomar cuando cuesta llegar a los requerimientos del día.',
      ['batidora'],
      'Batidora a potencia alta · 45-60 s hasta textura lisa',
      'Sin batidora: machaca el plátano y usa harina de avena en shaker 30 s',
      'Vitónica', 'vitonica batido calorico avena platano cacahuete',
      [['leche', 300, 'ml'], ['avena', 70, 'g'], ['platano', 1, 'ud', 'maduro'], ['crema-cacahuete', 30, 'g'], ['proteina-polvo', 30, 'g']],
      ['Canela al gusto', '2 cubitos de hielo (opcional)'],
      [
        'Añade la leche primero al vaso de la batidora para que la avena no se pegue al fondo.',
        'Incorpora la avena, el plátano troceado, la crema de cacahuete y la proteína.',
        'Tritura 45-60 s a máxima velocidad y bebe al momento.'
      ]
    ],
    [
      'arroz-gambas-huevo-soja',
      'Arroz tres delicias casero con gambas y huevo',
      'calorico', '15 min', 'Fácil', 'Rápido en wok',
      'Inspirado en el clásico oriental pero con más proteína real y aceite controlado.',
      ['sarten', 'olla'],
      'Sartén / wok fuego alto · 6-8 min salteando sin parar',
      'Microondas 2 min para vasito de arroz + tortilla fina en sartén',
      'Directo al Paladar', 'directo al paladar arroz tres delicias gambas',
      [['arroz', 100, 'g', 'en crudo o 1 vasito'], ['gambas', 140, 'g'], ['huevos', 2, 'uds'], ['zanahoria', 60, 'g'], ['maiz', 50, 'g']],
      ['1 cda de aceite de oliva', '2 cdas de salsa de soja', 'Pimienta'],
      [
        'Cuece el arroz (12 min en olla o 1 min en vasito de microondas) y deja templar.',
        'Cuaja los huevos en sartén como revuelto y resérvalos; saltea gambas y zanahoria en dados 4 min.',
        'Añade arroz, maíz, huevo y soja. Saltea a fuego vivo 2 min y sirve.'
      ]
    ],
    [
      'tostadas-jamon-serrano-aguacate-huevos',
      'Tostadas completas con jamón, aguacate y huevos',
      'calorico', '10 min', 'Fácil', 'Desayuno fuerte',
      'Combinación clásica mediterránea para empezar días exigentes o de entreno.',
      ['sarten', 'sandwichera'],
      'Tostadora/sandwichera 3 min + sartén fuego medio 4 min',
      'Horno o airfryer 190 °C · 4 min para tostar el pan',
      'Bon Viveur', 'bon viveur tostada aguacate jamon huevo',
      [['pan-integral', 2, 'rebanadas', 'grandes'], ['jamon-serrano', 60, 'g'], ['aguacate', 80, 'g'], ['huevos', 2, 'uds'], ['tomate', 60, 'g']],
      ['1 cda de aceite de oliva virgen extra', 'Pimienta negra'],
      [
        'Tuesta las rebanadas de pan 3 min hasta que crujan.',
        'Haz los huevos a la plancha en sartén tapada a fuego medio 3-4 min para yema jugosa.',
        'Unta tomate rallado o en rodajas, aguacate machacado, jamón serrano y corona con los huevos.'
      ]
    ],
    [
      'quinoa-salmon-aguacate-edamame',
      'Bol energético de quinoa, salmón y aguacate',
      'calorico', '20 min', 'Media', 'Grasas y proteína',
      'Plato completo de perfil nutricional sobresaliente con energía sostenida.',
      ['olla', 'airfryer', 'sarten'],
      'Olla 14 min (quinoa) + airfryer 190 °C · 11 min (salmón)',
      'Sartén a fuego medio · 3 min por lado para el salmón',
      'Directo al Paladar', 'directo al paladar bol quinoa salmon aguacate',
      [['quinoa', 90, 'g'], ['salmon', 160, 'g'], ['aguacate', 70, 'g'], ['pepino', 60, 'g']],
      ['1 cda de aceite de oliva', '1 cda de salsa de soja', 'Sal y sésamo opcional'],
      [
        'Lava la quinoa bajo el grifo y cuécela en el doble de agua 14 min a fuego medio-bajo.',
        'Cocina el salmón salpimentado en airfryer a 190 °C durante 11 min.',
        'Monta el bol con la base de quinoa, el salmón lasqueado, aguacate y pepino en dados.'
      ]
    ],
    [
      'tortilla-patata-express-micro-sarten',
      'Tortilla de patata jugosa express',
      'calorico', '18 min', 'Fácil', 'Clásico español',
      'Textura casi de bar sin freír en medio litro de aceite gracias al truco del microondas.',
      ['microondas', 'sarten'],
      'Microondas 800 W · 8 min (patata) + sartén fuego medio · 2 min por lado',
      'Airfryer 190 °C · 14 min para pochar la patata antes de cuajar en sartén',
      'Directo al Paladar', 'directo al paladar tortilla patata microondas',
      [['patata', 280, 'g'], ['huevos', 3, 'uds'], ['cebolla', 60, 'g', 'opcional']],
      ['1 cda de aceite de oliva', 'Sal al gusto'],
      [
        'Lamina la patata y la cebolla finas en un bol, añade sal y 1 cda de aceite. Tapa y cocina 8 min a 800 W.',
        'Bate los huevos con sal y mezcla la patata aún caliente dejando reposar 2 min.',
        'Cuaja en sartén antiadherente a fuego medio: 1 min 30 s - 2 min por cada lado para dejarla jugosa.'
      ]
    ],
    [
      'porridge-avena-cacao-cacahuete',
      'Gachas proteicas de avena, cacao y cacahuete',
      'calorico', '7 min', 'Fácil', 'Desayuno saciante',
      'Cremoso, caliente y con todo lo necesario antes de entrenar.',
      ['microondas', 'olla'],
      'Microondas 750 W · 2 min 30 s (remover a la mitad)',
      'Cazo u olla a fuego bajo · 5 min removiendo sin parar',
      'Vitónica', 'vitonica porridge avena cacao cacahuete',
      [['avena', 65, 'g'], ['bebida-avena', 240, 'ml'], ['cacao-puro', 10, 'g'], ['crema-cacahuete', 20, 'g'], ['platano', 1, 'ud']],
      ['Canela', 'Pizca de sal (realza el cacao)'],
      [
        'Mezcla avena, bebida vegetal, cacao y pizca de sal en un bol grande.',
        'Calienta en microondas 1 min 30 s, remueve y dale 1 min más hasta espesar.',
        'Remueve vigorosamente y decora con plátano en rodajas y la crema de cacahuete.'
      ]
    ],

    // ---------- MODO CAPRICHO (8) ----------
    [
      'mugcake-chocolate-proteico',
      'Mugcake de chocolate fundido en 2 minutos',
      'capricho', '4 min', 'Fácil', 'Antojo rápido',
      'Bizcochito esponjoso individual que calma el ansia de dulce en tiempo récord.',
      ['microondas'],
      'Microondas 800 W · 1 min 30 s - 1 min 45 s (no pasarse para que quede jugoso)',
      'Airfryer 170 °C · 10 min en molde apto',
      'Directo al Paladar', 'directo al paladar mugcake chocolate microondas',
      [['avena', 40, 'g', 'molida o harina'], ['huevos', 1, 'ud'], ['leche', 50, 'ml'], ['cacao-puro', 10, 'g'], ['chocolate-negro', 15, 'g', '1 onza']],
      ['½ cdta de levadura', 'Edulcorante o 1 cdta de miel'],
      [
        'Bate en una taza grande la harina de avena, cacao, levadura, leche, huevo y endulzante.',
        'Hunde la onza de chocolate negro en el centro de la masa.',
        'Cocina a 800 W durante 1 min 30 s. Deja templar 1 min y disfruta templado.'
      ]
    ],
    [
      'nachos-fit-carne-queso-aguacate',
      'Nachos caseros con ternera, queso y aguacate',
      'capricho', '16 min', 'Fácil', 'Cena de finde',
      'Versión casera de los nachos crujientes sin aceite de palma ni salsas cargadas.',
      ['airfryer', 'horno'],
      'Airfryer 190 °C · 5 min (triángulos) + 3 min gratinar queso',
      'Horno 200 °C · 8 min tostar triángulos + 4 min gratinar',
      'Directo al Paladar', 'directo al paladar nachos saludables horno carne',
      [['tortilla-trigo', 2, 'uds'], ['ternera', 120, 'g', 'picada'], ['queso-rallado', 50, 'g'], ['aguacate', 60, 'g'], ['tomate', 60, 'g']],
      ['Pimentón dulce', 'Comino', 'Sal y pimienta', 'Zumo de lima o limón'],
      [
        'Corta las tortillas en triángulos y tuéstalos 5 min a 190 °C en airfryer hasta quedar crujientes.',
        'Saltea la ternera en sartén 5 min con comino, pimentón y sal.',
        'Reparte carne y queso sobre los nachos, gratina 3 min a 190 °C y remata con tomate y aguacate.'
      ]
    ],
    [
      'panini-integral-atun-mozzarella',
      'Panini crujiente de atún, tomate y mozzarella',
      'capricho', '12 min', 'Fácil', 'Capricho salado',
      'El clásico de congelador hecho en casa con pan real y más proteína.',
      ['airfryer', 'horno', 'sandwichera'],
      'Airfryer 190 °C · 6-7 min hasta burbujear el queso',
      'Horno 200 °C con grill · 9 min en rejilla media',
      'Bon Viveur', 'bon viveur panini atun queso horno',
      [['pan-integral', 2, 'rebanadas', 'gruesas'], ['atun', 1, 'lata'], ['tomate-triturado', 40, 'g'], ['queso-rallado', 45, 'g', 'mozzarella']],
      ['Orégano seco', 'Ajo en polvo', 'Chorrito de aceite de oliva'],
      [
        'Extiende el tomate triturado con orégano y ajo en polvo sobre las rebanadas de pan.',
        'Reparte el atún escurrido y cubre con mozzarella rallada.',
        'Hornea en airfryer a 190 °C durante 6-7 min hasta que el queso funda y dore.'
      ]
    ],
    [
      'patatas-gajo-especiadas-airfryer',
      'Patatas gajo crujientes estilo deluxe',
      'capricho', '22 min', 'Fácil', 'Acompañamiento top',
      'Crujientes con una sola cucharada de aceite frente a la fritura tradicional.',
      ['airfryer', 'horno'],
      'Airfryer 200 °C · 18-20 min removiendo cada 6 min',
      'Horno 210 °C · 30 min bien separadas en bandeja',
      'Directo al Paladar', 'directo al paladar patatas gajo airfryer deluxe',
      [['patata', 300, 'g'], ['yogur-griego', 60, 'g', 'para salsa dip']],
      ['1 cda de aceite de oliva', 'Pimentón dulce', 'Ajo y cebolla en polvo', 'Sal y orégano'],
      [
        'Corta las patatas lavadas en gajos uniformes y sécalas bien con papel.',
        'Mézclalas con el aceite y todas las especias en un bol.',
        'Cocina a 200 °C en airfryer 18-20 min sacudiendo dos veces. Sirve con salsa de yogur y ajo.'
      ]
    ],
    [
      'manzana-asada-crujiente-avena',
      'Manzana asada estilo crumble de avena',
      'capricho', '14 min', 'Fácil', 'Postre templado',
      'Huele a pastelería de otoño y se hace en pocos minutos.',
      ['airfryer', 'horno', 'microondas'],
      'Airfryer 180 °C · 12 min',
      'Microondas 800 W · 4 min 30 s tapada (menos crujiente pero súper tierna)',
      'Directo al Paladar', 'directo al paladar crumble manzana avena',
      [['manzana', 1, 'ud'], ['avena', 35, 'g'], ['yogur-griego', 70, 'g'], ['miel', 10, 'g']],
      ['Canela abundante', '1 cdta de aceite o mantequilla'],
      [
        'Corta la manzana en láminas o cubos y ponla en un recipiente apto con canela.',
        'Mezcla la avena con miel, canela y una cdta de aceite, y reparte por encima.',
        'Asa 12 min a 180 °C en airfryer y sirve con una cucharada de yogur frío.'
      ]
    ],
    [
      'helado-expres-platano-cacao',
      'Helado cremoso de plátano, cacao y cacahuete',
      'capricho', '5 min', 'Fácil', 'Postre helado',
      'Textura de heladería usando fruta congelada sin nata ni azúcar refinado.',
      ['batidora'],
      'Batidora / picadora · 2 min a pulsos hasta cremoso',
      'Sin batidora: deja el plátano 10 min fuera y machaca con tenedor en crema',
      'Directo al Paladar', 'directo al paladar helado platano cacao',
      [['platano', 2, 'uds', 'congelados en rodajas'], ['cacao-puro', 12, 'g'], ['crema-cacahuete', 15, 'g'], ['leche', 30, 'ml']],
      ['Pizca de sal', 'Opcional virutas de chocolate negro'],
      [
        'Saca las rodajas de plátano congelado 3 min antes para no forzar las cuchillas.',
        'Tritura con cacao, crema de cacahuete y un chorrito mínimo de leche a pulsos.',
        'Cuando tenga textura de helado suave, sirve al momento.'
      ]
    ],
    [
      'quesadilla-pavo-queso-champis',
      'Quesadilla crujiente de pavo, queso y champiñones',
      'capricho', '10 min', 'Fácil', 'Cena de 10 min',
      'Dorada y fundente por dentro, perfecta para cualquier noche sin ganas de cocinar.',
      ['sarten', 'sandwichera'],
      'Sartén a fuego medio · 2 min 30 s por lado',
      'Sandwichera cerrada · 3 min sin necesidad de dar la vuelta',
      'Bon Viveur', 'bon viveur quesadilla pavo queso champinones',
      [['tortilla-trigo', 1, 'ud', 'grande'], ['pavo', 70, 'g'], ['queso-rallado', 45, 'g'], ['champinones', 60, 'g']],
      ['Orégano', 'Pimienta negra', 'Pizca de aceite para saltear'],
      [
        'Saltea los champiñones laminados 3 min en sartén hasta que pierdan el agua.',
        'Rellena la mitad de la tortilla con queso, pavo y champiñones, espolvorea orégano y dóblala.',
        'Tuesta a fuego medio 2 min 30 s por lado hasta que quede dorada y el queso fundido.'
      ]
    ],
    [
      'tostada-francesa-proteica-fresas',
      'Tostadas francesas proteicas con fresas',
      'capricho', '10 min', 'Fácil', 'Brunch de finde',
      'Tipo torrija rápida con aroma a canela y vainilla para desayunar como en cafetería.',
      ['sarten'],
      'Sartén antiadherente fuego medio-bajo · 2 min por lado',
      'Airfryer 180 °C · 7 min (girando a los 4 min)',
      'Vitónica', 'vitonica tostadas francesas proteicas',
      [['pan-integral', 2, 'rebanadas', 'gruesas'], ['huevos', 1, 'ud'], ['leche', 70, 'ml'], ['fresas', 100, 'g'], ['miel', 10, 'g']],
      ['Canela en polvo', 'Esencia de vainilla'],
      [
        'Bate en un plato hondo el huevo, la leche, vainilla y canela.',
        'Empapa cada rebanada de pan 15-20 s por lado sin que se rompa.',
        'Dora en sartén a fuego medio-bajo 2 min por lado. Sirve con fresas frescas y un hilo de miel.'
      ]
    ]
  ];

  window.CATALOGO_RECETAS_COMPACTAS = FILAS_RECETAS.map((f) => {
    const [
      id, titulo, modo, tiempo, dificultad, enfoque, descripcion,
      electrodomesticos, coccion, alternativaCoccion, fuenteNombre, fuenteQuery,
      ingsRaw, condimentos, pasos
    ] = f;

    return {
      id,
      titulo,
      modo,
      tiempo,
      dificultad,
      enfoque,
      descripcion,
      imagen: FALLBACK_IMG,
      electrodomesticos,
      coccion,
      alternativaCoccion,
      fuenteNombre,
      fuenteUrl: `https://www.google.com/search?q=${encodeURIComponent(fuenteQuery)}`,
      youtubeBusqueda: `${titulo} receta facil paso a paso`,
      ingredientes: ingsRaw.map((item) => ({
        id: item[0],
        cantidad: item[1],
        unidad: item[2],
        ...(item[3] ? { nota: item[3] } : {})
      })),
      condimentos,
      pasos
    };
  });
})();