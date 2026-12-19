/* ==========================================================================
   DESPENSA FIT - MICRO-ARCHIVO: RECETAS MODO DÉFICIT
   ========================================================================== */

const RECETAS_DEFICIT = [
  {
    id: 'tortitas-avena-platano',
    titulo: 'Tortitas esponjosas de avena, plátano y claras',
    modo: 'deficit',
    tiempo: '12 min',
    dificultad: 'Fácil',
    enfoque: 'Desayuno / Pre-entreno',
    descripcion: 'Clásico fitness saciante, sin azúcares añadidos y con textura muy esponjosa gracias al batido de claras.',
    imagen: 'https://www.themealdb.com/images/media/meals/rwuyqx1511383174.jpg',
    ingredientes: [
      { id: 'avena', cantidad: 60, unidad: 'g', nota: 'en copos o harina' },
      { id: 'platano', cantidad: 1, unidad: 'unidad', nota: 'maduro' },
      { id: 'claras_huevo', cantidad: 150, unidad: 'ml', nota: 'aprox. 4 claras' },
      { id: 'huevo', cantidad: 1, unidad: 'unidad' }
    ],
    condimentos: [
      '1 cdta de levadura química (polvo de hornear)',
      'Canela en polvo al gusto',
      'Unas gotas de esencia de vainilla o edulcorante líquido',
      'Unas gotas de AOVE para engrasar la sartén'
    ],
    pasos: [
      'Introduce en el vaso de la batidora la avena, el plátano troceado, el huevo entero, las claras, la levadura y la canela.',
      'Tritura durante 30 segundos hasta obtener una masa homogénea y sin grumos. Deja reposar 2 minutos para que espese.',
      'Calienta una sartén antiadherente a fuego medio con una gota de aceite repartida con papel de cocina.',
      'Vierte un cucharón de masa. Cuando salgan burbujitas en la superficie (unos 90 segundos), dales la vuelta con cuidado y cocina 1 minuto más.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'tortitas avena platano claras fitness receta'
  },
  {
    id: 'bol-queso-batido-frutos-rojos',
    titulo: 'Bol cremoso de queso batido 0% con frutos rojos y cacahuete',
    modo: 'deficit',
    tiempo: '5 min',
    dificultad: 'Muy fácil',
    enfoque: 'Alta proteína · Sin fogones',
    descripcion: 'Merienda lista en 5 minutos con más de 30 g de proteína, muy saciante y con el toque crujiente de las semillas.',
    imagen: 'https://www.themealdb.com/images/media/meals/vrspxv1511722107.jpg',
    ingredientes: [
      { id: 'queso_fresco_batido', cantidad: 250, unidad: 'g' },
      { id: 'frutos_rojos', cantidad: 100, unidad: 'g', nota: 'frescos o congelados' },
      { id: 'crema_cacahuete', cantidad: 15, unidad: 'g', nota: '1 cucharada' },
      { id: 'semillas_chia', cantidad: 10, unidad: 'g' }
    ],
    condimentos: [
      'Canela en polvo',
      'Edulcorante al gusto (opcional)'
    ],
    pasos: [
      'Coloca el queso fresco batido 0% en un bol amplio y remuévelo con una cuchara para darle textura cremosa.',
      'Si usas frutos rojos congelados, dales 30 segundos en el microondas para que suelten su jugo natural.',
      'Añade los frutos rojos por encima, espolvorea las semillas de chía y corona con el hilo de crema de cacahuete y canela.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'bowl queso fresco batido frutos rojos fitness'
  },
  {
    id: 'tostadas-aguacate-huevo-pavo',
    titulo: 'Tostadas crujientes de aguacate, huevo a la plancha y pavo',
    modo: 'deficit',
    tiempo: '10 min',
    dificultad: 'Fácil',
    enfoque: 'Grasas saludables + Proteína',
    descripcion: 'Combinación equilibrada y muy rápida para desayunar o cenar ligero sin pasar hambre.',
    imagen: 'https://www.themealdb.com/images/media/meals/utxryw1511721587.jpg',
    ingredientes: [
      { id: 'pan_integral', cantidad: 2, unidad: 'rebanadas' },
      { id: 'aguacate', cantidad: 0.5, unidad: 'unidad', nota: 'maduro' },
      { id: 'huevo', cantidad: 2, unidad: 'unidades' },
      { id: 'pavo', cantidad: 60, unidad: 'g', nota: 'lonchas +90% carne' }
    ],
    condimentos: [
      'Sal en escamas o sal fina',
      'Pimienta negra recién molida',
      'Ajo en polvo y unas gotas de limón',
      'Spray o gotas de AOVE'
    ],
    pasos: [
      'Tuesta las rebanadas de pan integral hasta que queden bien crujientes.',
      'Mientras tanto, machaca el aguacate con un tenedor junto con una pizca de sal, ajo en polvo y unas gotas de limón para que no se oxide.',
      'Haz los huevos a la plancha en una sartén antiadherente con unas gotas de aceite y tapa 1 minuto para que cuaje la clara dejando la yema jugosa.',
      'Unta el aguacate sobre las tostadas, coloca encima las lonchas de pavo y corona con los huevos y pimienta negra.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'tostadas aguacate huevo pavo desayuno saludable'
  },
  {
    id: 'revuelto-claras-espinacas-champinones',
    titulo: 'Revuelto jugoso de claras y huevo con espinacas y champiñones',
    modo: 'deficit',
    tiempo: '12 min',
    dificultad: 'Fácil',
    enfoque: 'Cena ligera · Muy bajo en calorías',
    descripcion: 'Plato de gran volumen y poquísimas calorías ideal para cenas en etapa de definición.',
    imagen: 'https://www.themealdb.com/images/media/meals/g373701551450225.jpg',
    ingredientes: [
      { id: 'claras_huevo', cantidad: 200, unidad: 'ml' },
      { id: 'huevo', cantidad: 1, unidad: 'unidad' },
      { id: 'espinacas', cantidad: 80, unidad: 'g', nota: 'frescas' },
      { id: 'champinones', cantidad: 100, unidad: 'g', nota: 'laminados' }
    ],
    condimentos: [
      'Sal y pimienta negra',
      'Ajo en polvo o 1 diente de ajo picado',
      '1 cdta de AOVE'
    ],
    pasos: [
      'Saltea los champiñones laminados en una sartén con una cucharadita de aceite y ajo en polvo durante 4 minutos hasta que pierdan el agua.',
      'Incorpora las espinacas frescas y remueve 1 minuto hasta que reduzcan su volumen.',
      'Bate ligeramente el huevo entero junto con las claras y una pizca de sal.',
      'Vierte la mezcla en la sartén a fuego medio-bajo y remueve suavemente con espátula hasta que cuaje sin quedarse seco.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'revuelto claras espinacas champinones cena ligera'
  },
  {
    id: 'wrap-pollo-yogur-aguacate',
    titulo: 'Wrap ligero de pollo a la plancha con salsa de yogur griego',
    modo: 'deficit',
    tiempo: '15 min',
    dificultad: 'Fácil',
    enfoque: 'Comida / Cena completa',
    descripcion: 'Sustituye las salsas comerciales calóricas por una salsa cremosa de yogur griego especiado.',
    imagen: 'https://www.themealdb.com/images/media/meals/ypxvwv1505333929.jpg',
    ingredientes: [
      { id: 'tortillas_trigo', cantidad: 2, unidad: 'unidades', nota: 'integrales o normales' },
      { id: 'pollo', cantidad: 180, unidad: 'g', nota: 'pechuga en tiras' },
      { id: 'yogur_griego', cantidad: 60, unidad: 'g', nota: 'natural ligero' },
      { id: 'lechuga', cantidad: 50, unidad: 'g' },
      { id: 'tomate', cantidad: 1, unidad: 'unidad' }
    ],
    condimentos: [
      'Pimentón dulce, comino y ajo en polvo para el pollo',
      'Zumo de limón, sal y pimienta para la salsa',
      '1 cdta de AOVE'
    ],
    pasos: [
      'Sazona las tiras de pollo con sal, pimienta, pimentón dulce y ajo en polvo, y dóralas a fuego fuerte en la sartén durante 5-6 minutos.',
      'Prepara la salsa mezclando el yogur griego con un chorrito de limón, sal, pimienta y una pizca de ajo en polvo.',
      'Calienta las tortillas de trigo 15 segundos vuelta y vuelta en la sartén para que estén flexibles.',
      'Unta la salsa de yogur en el centro, añade la lechuga, el tomate en dados y el pollo caliente, enrolla doblando los bordes y sirve.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'wrap pollo salsa yogur saludable receta'
  },
  {
    id: 'ensalada-garbanzos-atun-huevo',
    titulo: 'Ensalada completa de garbanzos, atún y huevo cocido',
    modo: 'deficit',
    tiempo: '10 min',
    dificultad: 'Muy fácil',
    enfoque: 'Tupper / Sin cocinar',
    descripcion: 'Receta de rescate lista en minutos usando bote de legumbres cocidas y conservas.',
    imagen: 'https://www.themealdb.com/images/media/meals/k29viq1585565980.jpg',
    ingredientes: [
      { id: 'legumbres', cantidad: 200, unidad: 'g', nota: 'garbanzos cocidos escurridos' },
      { id: 'atun', cantidad: 2, unidad: 'latas', nota: 'al natural escurridas' },
      { id: 'huevo', cantidad: 2, unidad: 'unidades', nota: 'cocidos' },
      { id: 'tomate', cantidad: 1, unidad: 'unidad' },
      { id: 'cebolla', cantidad: 0.5, unidad: 'unidad', nota: 'morada o dulce' }
    ],
    condimentos: [
      '1 cda de AOVE',
      'Vinagre de manzana o limón',
      'Sal, pimienta y orégano'
    ],
    pasos: [
      'Cuece los huevos en agua hirviendo durante 10 minutos (o usa huevos ya cocidos) y pélalos bajo agua fría.',
      'Enjuaga bien los garbanzos cocidos bajo el grifo hasta que dejen de hacer espuma y escúrrelos.',
      'Pica el tomate, la cebolla y los huevos cocidos en dados medianos.',
      'Mezcla todo en un bol junto con el atún desmigado y aliña con AOVE, vinagre, sal y orégano.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'ensalada garbanzos atun huevo saludable'
  },
  {
    id: 'arroz-salteado-pollo-verduras',
    titulo: 'Salteado rápido de arroz con dados de pollo y verduras',
    modo: 'deficit',
    tiempo: '15 min',
    dificultad: 'Fácil',
    enfoque: 'Post-entreno equilibrado',
    descripcion: 'Ideal para aprovechar vasitos de arroz cocido o arroz sobrante de otro día con máximo sabor.',
    imagen: 'https://www.themealdb.com/images/media/meals/1529444830.jpg',
    ingredientes: [
      { id: 'arroz', cantidad: 125, unidad: 'g', nota: 'cocido (1 vasito)' },
      { id: 'pollo', cantidad: 180, unidad: 'g', nota: 'en dados pequeños' },
      { id: 'pimiento', cantidad: 0.5, unidad: 'unidad' },
      { id: 'zanahoria', cantidad: 1, unidad: 'unidad' },
      { id: 'cebolla', cantidad: 0.5, unidad: 'unidad' }
    ],
    condimentos: [
      '1-2 cdas de salsa de soja baja en sal',
      'Jengibre o ajo en polvo',
      '1 cdta de AOVE'
    ],
    pasos: [
      'Corta la cebolla, el pimiento y la zanahoria en tiras o dados pequeños.',
      'Saltea las verduras a fuego medio-alto en una sartén amplia con una cucharadita de aceite durante 4-5 minutos hasta que queden al dente.',
      'Añade los dados de pollo salpimentados y cocina 5 minutos más hasta que estén dorados.',
      'Incorpora el arroz cocido y la salsa de soja, saltea 2 minutos a fuego vivo integrando todo y sirve.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'arroz salteado pollo verduras fitness facil'
  },
  {
    id: 'salmon-horno-patata-brocoli',
    titulo: 'Salmón al horno o airfryer con patata asada y brócoli',
    modo: 'deficit',
    tiempo: '22 min',
    dificultad: 'Fácil',
    enfoque: 'Omega-3 · Plato único',
    descripcion: 'Se cocina prácticamente solo en bandeja de horno o freidora de aire sin manchar sartenes.',
    imagen: 'https://www.themealdb.com/images/media/meals/1548772327.jpg',
    ingredientes: [
      { id: 'salmon', cantidad: 180, unidad: 'g', nota: '1 lomo limpio' },
      { id: 'patata', cantidad: 200, unidad: 'g', nota: 'cortada en rodajas finas' },
      { id: 'brocoli', cantidad: 150, unidad: 'g', nota: 'en arbolitos' },
      { id: 'limon_lima', cantidad: 0.5, unidad: 'unidad' }
    ],
    condimentos: [
      'Sal, pimienta negra y eneldo u orégano',
      'Ajo en polvo',
      '1 cda de AOVE'
    ],
    pasos: [
      'Precalienta el horno a 200 °C (o la airfryer a 190 °C). Corta la patata en rodajas finas para que se haga rápido.',
      'Coloca las patatas y los arbolitos de brócoli con un toque de aceite, sal y ajo en polvo y hornea 10 minutos.',
      'Añade el lomo de salmón salpimentado con unas rodajas de limón encima y cocina todo junto 10-12 minutos más hasta que el salmón quede jugoso por dentro.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'salmon con patatas y brocoli al horno airfryer'
  },
  {
    id: 'pizza-fit-tortilla-trigo',
    titulo: 'Pizza rápida crujiente sobre tortilla de trigo con atún',
    modo: 'deficit',
    tiempo: '12 min',
    dificultad: 'Muy fácil',
    enfoque: 'Antojo saludable',
    descripcion: 'Base fina y crujiente con mucho menos aporte calórico que una masa tradicional.',
    imagen: 'https://www.themealdb.com/images/media/meals/x0lk931587671540.jpg',
    ingredientes: [
      { id: 'tortillas_trigo', cantidad: 1, unidad: 'unidad', nota: 'tamaño grande' },
      { id: 'tomate', cantidad: 60, unidad: 'g', nota: 'triturado natural' },
      { id: 'atun', cantidad: 1, unidad: 'lata', nota: 'al natural escurrida' },
      { id: 'mozzarella', cantidad: 45, unidad: 'g', nota: 'rallada light' },
      { id: 'champinones', cantidad: 50, unidad: 'g', nota: 'laminados finos' }
    ],
    condimentos: [
      'Orégano seco abundante',
      'Sal y ajo en polvo'
    ],
    pasos: [
      'Coloca la tortilla de trigo sobre papel de horno o en la cesta de la airfryer.',
      'Extiende el tomate triturado dejando 1 cm libre en los bordes y espolvorea sal, ajo en polvo y orégano.',
      'Reparte por encima la mozzarella rallada, el atún bien escurrido y los champiñones laminados muy finos.',
      'Hornea o cocina en airfryer a 190 °C durante 7-8 minutos hasta que el borde esté dorado y el queso fundido.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'pizza fit tortilla trigo airfryer atun'
  },
  {
    id: 'hamburguesa-casera-ternera-patata',
    titulo: 'Hamburguesa magra de ternera con patatas gajo especiadas',
    modo: 'deficit',
    tiempo: '25 min',
    dificultad: 'Fácil',
    enfoque: 'Comida saciante sin ultraprocesados',
    descripcion: 'Disfruta de burger con patatas caseras asadas controlando totalmente las grasas.',
    imagen: 'https://www.themealdb.com/images/media/meals/urzj1d1587670726.jpg',
    ingredientes: [
      { id: 'ternera', cantidad: 160, unidad: 'g', nota: 'carne picada magra' },
      { id: 'pan_integral', cantidad: 1, unidad: 'panecillo', nota: 'tipo thins o mollete' },
      { id: 'patata', cantidad: 200, unidad: 'g', nota: 'cortada en gajos' },
      { id: 'tomate', cantidad: 2, unidad: 'rodajas' },
      { id: 'lechuga', cantidad: 30, unidad: 'g' }
    ],
    condimentos: [
      'Pimentón dulce, ajo en polvo, sal y pimienta',
      '1 cdta de AOVE',
      'Mostaza al gusto (muy baja en calorías)'
    ],
    pasos: [
      'Corta la patata lavada en gajos, mézclala con 1 cucharadita de aceite, sal y pimentón, y cocínala en airfryer u horno a 200 °C durante 18-20 minutos.',
      'Da forma a la carne picada salpimentada sin aplastarla demasiado para que quede jugosa.',
      'Cocina la hamburguesa a la plancha bien caliente 3 minutos por cada lado.',
      'Tuesta ligeramente el pan, unta un toque de mostaza y monta con la lechuga, el tomate y la carne.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'hamburguesa casera saludable patatas airfryer'
  },
  {
    id: 'calabacin-relleno-atun-queso',
    titulo: 'Calabacín asado relleno de atún, tomate y mozzarella',
    modo: 'deficit',
    tiempo: '25 min',
    dificultad: 'Media',
    enfoque: 'Cena ligera alta en proteína',
    descripcion: 'Barquitas de calabacín muy sabrosas que llenan muchísimo con muy pocas calorías.',
    imagen: 'https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg',
    ingredientes: [
      { id: 'calabacin', cantidad: 1, unidad: 'unidad', nota: 'grande' },
      { id: 'atun', cantidad: 2, unidad: 'latas', nota: 'al natural escurridas' },
      { id: 'tomate', cantidad: 100, unidad: 'g', nota: 'triturado' },
      { id: 'cebolla', cantidad: 0.5, unidad: 'unidad', nota: 'picada fina' },
      { id: 'mozzarella', cantidad: 40, unidad: 'g', nota: 'rallada light' }
    ],
    condimentos: [
      'Sal, pimienta negra y orégano',
      '1 cdta de AOVE'
    ],
    pasos: [
      'Parte el calabacín por la mitad a lo largo, hazle unos cortes superficiales en la pulpa y cocínalo 6 minutos en el microondas tapado (o 12 min en airfryer) hasta que esté tierno.',
      'Vacía la pulpa con una cuchara sin romper la piel y pícala.',
      'Pocha la cebolla y la pulpa del calabacín en una sartén con una gota de aceite 4 minutos; añade el atún escurrido, el tomate triturado y orégano.',
      'Rellena las barquitas con la mezcla, cubre con la mozzarella rallada y gratina 5 minutos hasta que dore.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'calabacin relleno atun queso saludable'
  },
  {
    id: 'poke-bowl-salmon-arroz-aguacate',
    titulo: 'Poke bowl casero de salmón, arroz, aguacate y pepino',
    modo: 'deficit',
    tiempo: '15 min',
    dificultad: 'Fácil',
    enfoque: 'Comida fresca completa',
    descripcion: 'Versión casera rápida y económica del clásico poke bowl japonés.',
    imagen: 'https://www.themealdb.com/images/media/meals/xxyupu1468262513.jpg',
    ingredientes: [
      { id: 'salmon', cantidad: 150, unidad: 'g', nota: 'ahumado o fresco en dados' },
      { id: 'arroz', cantidad: 125, unidad: 'g', nota: 'cocido' },
      { id: 'aguacate', cantidad: 0.5, unidad: 'unidad' },
      { id: 'pepino', cantidad: 0.5, unidad: 'unidad' },
      { id: 'zanahoria', cantidad: 1, unidad: 'unidad', nota: 'rallada' }
    ],
    condimentos: [
      '1 cda de salsa de soja',
      'Zumo de lima o limón',
      'Semillas de sésamo (opcional)'
    ],
    pasos: [
      'Coloca el arroz cocido templado o frío como base en un bol amplio.',
      'Si usas salmón fresco, márcalo 2 minutos en sartén o úsalo previamente congelado 48h en dados marinados con soja y lima.',
      'Corta el pepino en medias lunas y el aguacate en láminas.',
      'Dispón todos los ingredientes por secciones sobre el arroz y aliña con la salsa de soja y unas gotas de lima.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'poke bowl salmon casero saludable facil'
  },
  {
    id: 'mousse-proteica-cacao-queso-batido',
    titulo: 'Mousse cremosa de cacao puro y queso fresco batido',
    modo: 'deficit',
    tiempo: '5 min',
    dificultad: 'Muy fácil',
    enfoque: 'Postre proteico sin azúcar',
    descripcion: 'Quita el antojo de dulce nocturno con textura densa tipo natillas de chocolate.',
    imagen: 'https://www.themealdb.com/images/media/meals/yypvst1511386427.jpg',
    ingredientes: [
      { id: 'queso_fresco_batido', cantidad: 200, unidad: 'g' },
      { id: 'cacao_puro', cantidad: 15, unidad: 'g', nota: '1 cda colmada desgrasado' },
      { id: 'proteina_polvo', cantidad: 20, unidad: 'g', nota: 'chocolate o vainilla (opcional)' },
      { id: 'frutos_rojos', cantidad: 50, unidad: 'g', nota: 'para decorar' }
    ],
    condimentos: [
      'Edulcorante líquido al gusto',
      '1 chorrito de leche o agua si queda muy espeso'
    ],
    pasos: [
      'Pon el queso fresco batido en un cuenco y tamiza encima el cacao puro en polvo para evitar grumos.',
      'Añade la proteína en polvo y unas gotas de edulcorante.',
      'Remueve despacio al principio y luego bate con cuchara durante 1 minuto hasta lograr una crema brillante y uniforme.',
      'Decora con unos frutos rojos frescos y disfruta frío.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'mousse chocolate proteica queso batido cacao'
  },
  {
    id: 'merluza-langostinos-espinacas',
    titulo: 'Merluza con langostinos al ajillo sobre cama de espinacas',
    modo: 'deficit',
    tiempo: '15 min',
    dificultad: 'Fácil',
    enfoque: 'Proteína limpia · Cena rápida',
    descripcion: 'Plato ligero de pescado y marisco listo en una sola sartén en un cuarto de hora.',
    imagen: 'https://www.themealdb.com/images/media/meals/1520084413.jpg',
    ingredientes: [
      { id: 'merluza', cantidad: 180, unidad: 'g', nota: 'lomo sin espinas' },
      { id: 'langostinos', cantidad: 100, unidad: 'g', nota: 'pelados' },
      { id: 'espinacas', cantidad: 100, unidad: 'g', nota: 'frescas' },
      { id: 'limon_lima', cantidad: 0.5, unidad: 'unidad' }
    ],
    condimentos: [
      '2 dientes de ajo laminados o ajo en polvo',
      'Perejil picado, sal y pimienta negra',
      '1 cda de AOVE'
    ],
    pasos: [
      'Dora el ajo laminado en una sartén amplia con el aceite de oliva sin que llegue a quemarse.',
      'Añade el lomo de merluza salpimentado y cocina 3 minutos por cada lado a fuego medio.',
      'En los últimos 2 minutos incorpora los langostinos pelados y las espinacas frescas alrededor del pescado.',
      'Exprime unas gotas de limón, espolvorea perejil y sirve caliente.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'merluza con langostinos a la plancha facil'
  },
  {
    id: 'tacos-pollo-desmenuzado-aguacate',
    titulo: 'Tacos saludables de pollo jugoso con pico de gallo y aguacate',
    modo: 'deficit',
    tiempo: '18 min',
    dificultad: 'Fácil',
    enfoque: 'Comida / Cena sabrosa',
    descripcion: 'Todo el sabor mexicano en formato limpio y alto en proteína.',
    imagen: 'https://www.themealdb.com/images/media/meals/qtuwxu1468233098.jpg',
    ingredientes: [
      { id: 'tortillas_trigo', cantidad: 2, unidad: 'unidades', nota: 'pequeñas' },
      { id: 'pollo', cantidad: 180, unidad: 'g', nota: 'pechuga' },
      { id: 'tomate', cantidad: 1, unidad: 'unidad', nota: 'en cubitos' },
      { id: 'cebolla', cantidad: 0.5, unidad: 'unidad', nota: 'morada picada' },
      { id: 'aguacate', cantidad: 0.5, unidad: 'unidad' }
    ],
    condimentos: [
      'Comino, pimentón dulce, ajo en polvo y sal',
      'Zumo de lima o limón',
      'Cilantro o perejil fresco'
    ],
    pasos: [
      'Cuece o haz a la plancha la pechuga de pollo entera sazonada con comino, pimentón y sal durante 10 minutos; después desmenúzala con dos tenedores.',
      'Mezcla el tomate picado, la cebolla morada, el zumo de lima, una pizca de sal y cilantro para hacer un pico de gallo fresco.',
      'Calienta las tortillas en la sartén 15 segundos por lado.',
      'Rellena cada taco con el pollo desmenuzado, el pico de gallo y láminas de aguacate.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'tacos de pollo desmenuzado saludables receta'
  },
  {
    id: 'salteado-tofu-verduras-arroz',
    titulo: 'Wok proteico de tofu dorado con brócoli, pimiento y arroz',
    modo: 'deficit',
    tiempo: '18 min',
    dificultad: 'Fácil',
    enfoque: 'Proteína vegetal completa',
    descripcion: 'Tofu bien sellado por fuera y tierno por dentro salteado con verduras crujientes.',
    imagen: 'https://www.themealdb.com/images/media/meals/1529446137.jpg',
    ingredientes: [
      { id: 'tofu', cantidad: 180, unidad: 'g', nota: 'firme escurrido' },
      { id: 'brocoli', cantidad: 120, unidad: 'g' },
      { id: 'pimiento', cantidad: 0.5, unidad: 'unidad' },
      { id: 'arroz', cantidad: 125, unidad: 'g', nota: 'cocido' }
    ],
    condimentos: [
      '2 cdas de salsa de soja',
      'Ajo en polvo y jengibre',
      '1 cda de AOVE'
    ],
    pasos: [
      'Seca bien el bloque de tofu con papel de cocina para quitar el exceso de agua y córtalo en cubos.',
      'Dora los cubos de tofu a fuego medio-alto con el aceite durante 5 minutos hasta que tengan costra dorada y resérvalos.',
      'En la misma sartén saltea el brócoli en arbolitos pequeños y el pimiento 5 minutos con un chorrito de agua para que enternezcan.',
      'Devuelve el tofu, añade el arroz cocido y la salsa de soja, saltea 2 minutos y sirve.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'tofu salteado con verduras y arroz facil'
  }
];