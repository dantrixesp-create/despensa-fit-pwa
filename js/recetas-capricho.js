/* ==========================================================================
   DESPENSA FIT - MICRO-ARCHIVO: RECETAS MODO CAPRICHO
   ========================================================================== */

const RECETAS_CAPRICHO = [
  {
    id: 'mugcake-chocolate-avellanas',
    titulo: 'Mugcake jugoso de chocolate con corazón fundido en 2 minutos',
    modo: 'capricho',
    tiempo: '5 min',
    dificultad: 'Muy fácil',
    enfoque: 'Capricho dulce exprés',
    descripcion: 'Bizcocho individual caliente con centro cremoso de cacao y avellanas listo en el microondas.',
    imagen: 'https://www.themealdb.com/images/media/meals/twspvx1511784937.jpg',
    ingredientes: [
      { id: 'harina_trigo', cantidad: 35, unidad: 'g', nota: '3 cdas soperas' },
      { id: 'huevo', cantidad: 1, unidad: 'unidad' },
      { id: 'leche', cantidad: 30, unidad: 'ml', nota: '2 cdas' },
      { id: 'cacao_puro', cantidad: 10, unidad: 'g', nota: '1 cda' },
      { id: 'nocilla_crema_avellanas', cantidad: 20, unidad: 'g', nota: '1 cda colmada' }
    ],
    condimentos: [
      '1/2 cdta de levadura química',
      'Azúcar, miel o edulcorante al gusto',
      '1 cdta de aceite suave o mantequilla derretida'
    ],
    pasos: [
      'En una taza grande apta para microondas, bate el huevo con la leche y el endulzante.',
      'Añade la harina, el cacao puro y la levadura; mezcla con un tenedor hasta que no haya grumos.',
      'Hunde la cucharada de crema de cacao y avellanas justo en el centro de la masa sin que toque el fondo.',
      'Cocina en el microondas a máxima potencia (800W) durante 1 minuto y 15 segundos. Deja reposar 1 minuto antes de comer.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'mugcake chocolate nutella microondas facil'
  },
  {
    id: 'tostadas-francesas-platano-miel',
    titulo: 'Tostadas francesas caramelizadas con plátano y miel',
    modo: 'capricho',
    tiempo: '12 min',
    dificultad: 'Fácil',
    enfoque: 'Desayuno de fin de semana',
    descripcion: 'Tiernas por dentro, doradas por fuera y bañadas en miel templada con plátano.',
    imagen: 'https://www.themealdb.com/images/media/meals/rwuyqx1511383174.jpg',
    ingredientes: [
      { id: 'pan_integral', cantidad: 2, unidad: 'rebanadas', nota: 'gruesas o tipo brioche' },
      { id: 'huevo', cantidad: 1, unidad: 'unidad' },
      { id: 'leche', cantidad: 80, unidad: 'ml' },
      { id: 'platano', cantidad: 1, unidad: 'unidad' },
      { id: 'miel', cantidad: 15, unidad: 'g', nota: '1 cda' }
    ],
    condimentos: [
      'Canela en polvo y esencia de vainilla',
      '1 nuez de mantequilla o AOVE para la sartén'
    ],
    pasos: [
      'Bate en un plato hondo el huevo, la leche, la canela y la vainilla.',
      'Empapa las rebanadas de pan 15 segundos por cada lado para que absorban la mezcla sin romperse.',
      'Dóralas en una sartén a fuego medio durante 2-3 minutos por cada lado hasta que caramelicen.',
      'Sirve con el plátano en rodajas por encima y un hilo generoso de miel.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'tostadas francesas french toast platano miel'
  },
  {
    id: 'pasta-cremosa-pollo-bacon-queso',
    titulo: 'Pasta cremosa con pollo, taquitos de bacon y queso fundido',
    modo: 'capricho',
    tiempo: '20 min',
    dificultad: 'Fácil',
    enfoque: 'Alta energía · Comida contundente',
    descripcion: 'Plato de pasta ultra cremoso y reconfortante con mucha proteína y sabor.',
    imagen: 'https://www.themealdb.com/images/media/meals/syqypv1486981727.jpg',
    ingredientes: [
      { id: 'pasta', cantidad: 110, unidad: 'g', nota: 'en seco' },
      { id: 'pollo', cantidad: 150, unidad: 'g', nota: 'en dados' },
      { id: 'bacon_taquitos', cantidad: 50, unidad: 'g' },
      { id: 'nata_cocinar', cantidad: 100, unidad: 'ml', nota: 'o leche evaporada' },
      { id: 'mozzarella', cantidad: 40, unidad: 'g', nota: 'queso rallado' }
    ],
    condimentos: [
      'Sal, pimienta negra abundante y nuez moscada',
      'Ajo en polvo'
    ],
    pasos: [
      'Cuece la pasta en abundante agua hirviendo con sal según el tiempo del paquete y reserva medio vaso del agua de cocción.',
      'Mientras tanto, saltea los taquitos de bacon en una sartén sin aceite hasta que suelten su grasa y doren; añade el pollo salpimentado y cocina 5 minutos.',
      'Baja el fuego, vierte la nata de cocinar (o leche evaporada) y el queso rallado removiendo hasta crear una salsa ligada.',
      'Añade la pasta escurrida y un chorrito del agua de cocción, mezcla 1 minuto y sirve con pimienta negra.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'pasta cremosa pollo bacon queso receta facil'
  },
  {
    id: 'cheesecake-vaso-galletas',
    titulo: 'Vasito rápido de tarta de queso cremosa con galletas',
    modo: 'capricho',
    tiempo: '8 min',
    dificultad: 'Muy fácil',
    enfoque: 'Postre sin horno',
    descripcion: 'Todo el sabor de una tarta de queso fría montada en vaso en menos de 10 minutos.',
    imagen: 'https://www.themealdb.com/images/media/meals/qtqwwu1511792650.jpg',
    ingredientes: [
      { id: 'queso_crema', cantidad: 100, unidad: 'g' },
      { id: 'yogur_griego', cantidad: 100, unidad: 'g' },
      { id: 'galletas_maria', cantidad: 4, unidad: 'unidades', nota: 'Lotus, Digestive o María' },
      { id: 'mermelada_light', cantidad: 30, unidad: 'g', nota: 'de fresa o frutos rojos' }
    ],
    condimentos: [
      'Esencia de vainilla',
      'Edulcorante o miel al gusto'
    ],
    pasos: [
      'Tritura las galletas con las manos o dentro de una bolsita hasta dejarlas en migas gruesas y ponlas en la base del vaso.',
      'Bate con varillas o tenedor el queso crema a temperatura ambiente con el yogur griego, la vainilla y el endulzante hasta obtener una crema lisa.',
      'Vierte la crema sobre la base de galleta y corona con una capa de mermelada.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'tarta de queso en vaso sin horno facil rapida'
  },
  {
    id: 'quesadilla-xxl-ternera-queso',
    titulo: 'Quesadilla crujiente de ternera picada, queso fundido y aguacate',
    modo: 'capricho',
    tiempo: '15 min',
    dificultad: 'Fácil',
    enfoque: 'Cena de capricho salada',
    descripcion: 'Dorada en sartén con doble capa de queso fundido y relleno jugoso de ternera.',
    imagen: 'https://www.themealdb.com/images/media/meals/qtuwxu1468233098.jpg',
    ingredientes: [
      { id: 'tortillas_trigo', cantidad: 2, unidad: 'unidades', nota: 'grandes' },
      { id: 'ternera', cantidad: 150, unidad: 'g', nota: 'carne picada' },
      { id: 'mozzarella', cantidad: 70, unidad: 'g', nota: 'queso rallado para fundir' },
      { id: 'cebolla', cantidad: 0.5, unidad: 'unidad' },
      { id: 'aguacate', cantidad: 0.5, unidad: 'unidad' }
    ],
    condimentos: [
      'Comino, pimentón, ajo en polvo, sal y pimienta',
      '1 cdta de AOVE'
    ],
    pasos: [
      'Sofríe la cebolla picada 3 minutos y añade la carne picada de ternera con sal, comino y pimentón hasta que esté bien cocinada.',
      'Pon una tortilla en una sartén amplia a fuego medio, cubre con la mitad del queso rallado, la carne y el resto del queso.',
      'Tapa con la segunda tortilla, presiona ligeramente con una espátula y dora 2 minutos por cada lado hasta que quede crujiente.',
      'Corta en 4 triángulos y sirve con aguacate laminado por encima.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'quesadilla carne picada queso aguacate facil'
  },
  {
    id: 'brownie-cremoso-platano-chocolate',
    titulo: 'Brownie húmedo de plátano, cacao puro y trozos de chocolate',
    modo: 'capricho',
    tiempo: '25 min',
    dificultad: 'Fácil',
    enfoque: 'Repostería casera',
    descripcion: 'Textura densa y chocolatosa usando plátano maduro para mantenerlo jugoso.',
    imagen: 'https://www.themealdb.com/images/media/meals/qxutws1486978099.jpg',
    ingredientes: [
      { id: 'platano', cantidad: 2, unidad: 'unidades', nota: 'muy maduros' },
      { id: 'huevo', cantidad: 2, unidad: 'unidades' },
      { id: 'avena', cantidad: 60, unidad: 'g', nota: 'molida o harina de avena' },
      { id: 'cacao_puro', cantidad: 25, unidad: 'g' },
      { id: 'chocolate_negro', cantidad: 30, unidad: 'g', nota: 'picado en trocitos' }
    ],
    condimentos: [
      '1 cdta de levadura química',
      'Pizca de sal y esencia de vainilla'
    ],
    pasos: [
      'Tritura los plátanos maduros junto con los huevos y la vainilla hasta lograr una crema sin grumos.',
      'Incorpora la harina de avena, el cacao puro, la levadura y una pizca de sal; mezcla suavemente.',
      'Vierte en un molde pequeño forrado con papel de horno, reparte los trozos de chocolate negro por encima y hornea a 180 °C durante 18-20 minutos (o 14 min en airfryer a 165 °C).'
    ],
    youtubeId: '',
    youtubeBusqueda: 'brownie platano cacao chocolate negro facil'
  },
  {
    id: 'bocadillo-serrano-queso-fresco-tomate',
    titulo: 'Bocadillo crujiente de jamón serrano, queso fresco y tomate',
    modo: 'capricho',
    tiempo: '6 min',
    dificultad: 'Muy fácil',
    enfoque: 'Clásico español',
    descripcion: 'Sencillo, rápido y con ingredientes reales de toda la vida.',
    imagen: 'https://www.themealdb.com/images/media/meals/kcv6hj1598733479.jpg',
    ingredientes: [
      { id: 'pan_integral', cantidad: 1, unidad: 'panecillo', nota: 'chapata o barra crujiente' },
      { id: 'lomo_embuchado', cantidad: 70, unidad: 'g', nota: 'lonchas de jamón serrano' },
      { id: 'queso_fresco', cantidad: 60, unidad: 'g', nota: 'en lonchas' },
      { id: 'tomate', cantidad: 1, unidad: 'unidad', nota: 'maduro' }
    ],
    condimentos: [
      '1 cda de AOVE',
      'Orégano y pizca de sal'
    ],
    pasos: [
      'Abre el pan por la mitad y tuéstalo ligeramente para que aguante jugoso.',
      'Ralla o unta el tomate maduro sobre ambas caras del pan y añade un chorrito de aceite de oliva virgen extra.',
      'Coloca las lonchas de queso fresco, espolvorea un toque de orégano y corona con el jamón serrano.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'bocadillo jamon serrano queso fresco tomate aceite'
  },
  {
    id: 'crepes-dulces-crema-cacahuete-fresas',
    titulo: 'Crepes caseros con crema de cacao, cacahuete y fresas',
    modo: 'capricho',
    tiempo: '15 min',
    dificultad: 'Fácil',
    enfoque: 'Merienda dulce',
    descripcion: 'Crepes finos hechos al momento con contraste dulce y fresco de las fresas.',
    imagen: 'https://www.themealdb.com/images/media/meals/urtpqw1487341253.jpg',
    ingredientes: [
      { id: 'harina_trigo', cantidad: 60, unidad: 'g' },
      { id: 'huevo', cantidad: 1, unidad: 'unidad' },
      { id: 'leche', cantidad: 130, unidad: 'ml' },
      { id: 'nocilla_crema_avellanas', cantidad: 20, unidad: 'g' },
      { id: 'frutos_rojos', cantidad: 80, unidad: 'g', nota: 'fresas laminadas' }
    ],
    condimentos: [
      'Pizca de sal y esencia de vainilla',
      'Gotas de aceite o mantequilla para engrasar'
    ],
    pasos: [
      'Bate el huevo, la leche, la harina, una pizca de sal y vainilla hasta que quede una masa líquida y sin grumos.',
      'Engrasa ligeramente una sartén antiadherente caliente y vierte un cucharón girando la sartén para extender una capa muy fina.',
      'Cocina 1 minuto por cada lado hasta que se despeguen los bordes.',
      'Unta la crema de cacao en caliente para que se funda, añade las fresas laminadas y dobla en triángulo.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'crepes caseros faciles nutella fresas receta'
  },
  {
    id: 'patatas-gratinadas-bacon-mozzarella',
    titulo: 'Patatas asadas cargadas con bacon crujiente y mozzarella',
    modo: 'capricho',
    tiempo: '25 min',
    dificultad: 'Fácil',
    enfoque: 'Capricho salado estilo Foster',
    descripcion: 'Patatas tiernas por dentro y doradas por fuera gratinadas con salsa cremosa y bacon.',
    imagen: 'https://www.themealdb.com/images/media/meals/sxysrt1468240488.jpg',
    ingredientes: [
      { id: 'patata', cantidad: 300, unidad: 'g', nota: 'en gajos o dados' },
      { id: 'bacon_taquitos', cantidad: 60, unidad: 'g' },
      { id: 'nata_cocinar', cantidad: 60, unidad: 'ml' },
      { id: 'mozzarella', cantidad: 60, unidad: 'g', nota: 'queso rallado' }
    ],
    condimentos: [
      'Sal, pimienta negra, ajo en polvo y pimentón',
      '1 cdta de AOVE'
    ],
    pasos: [
      'Cocina las patatas cortadas en gajos con 1 cucharadita de aceite, sal y especias en la airfryer u horno a 200 °C durante 18 minutos.',
      'Dora los taquitos de bacon en una sartén hasta que estén crujientes.',
      'Coloca las patatas en un recipiente apto para calor, reparte la nata, el bacon y la mozzarella rallada por encima.',
      'Gratina 4 minutos más hasta que el queso burbujee y dore.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'patatas bacon cheese fries airfryer receta'
  },
  {
    id: 'gofres-caseros-avena-chocolate-fresas',
    titulo: 'Gofres tiernos con chocolate fundido, cacahuete y fresas',
    modo: 'capricho',
    tiempo: '15 min',
    dificultad: 'Fácil',
    enfoque: 'Merienda especial',
    descripcion: 'Masa rápida para gofrera o molde de silicona en airfryer con cobertura irresistible.',
    imagen: 'https://www.themealdb.com/images/media/meals/rpvptv1511786595.jpg',
    ingredientes: [
      { id: 'avena', cantidad: 70, unidad: 'g', nota: 'molida o harina de trigo' },
      { id: 'huevo', cantidad: 1, unidad: 'unidad' },
      { id: 'leche', cantidad: 90, unidad: 'ml' },
      { id: 'chocolate_negro', cantidad: 25, unidad: 'g', nota: 'fundido' },
      { id: 'frutos_rojos', cantidad: 70, unidad: 'g', nota: 'fresas frescas' }
    ],
    condimentos: [
      '1 cdta de levadura química',
      'Esencia de vainilla y edulcorante o miel al gusto'
    ],
    pasos: [
      'Tritura la avena con el huevo, la leche, la levadura y la vainilla hasta lograr una masa espesa.',
      'Vierte en la gofrera engrasada durante 4-5 minutos (o en molde de gofres en airfryer a 180 °C durante 9 minutos).',
      'Derrite el chocolate en el microondas en tandas de 20 segundos y viértelo por encima junto con las fresas troceadas.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'gofres caseros faciles chocolate fresas'
  }
];