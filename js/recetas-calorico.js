/* ==========================================================================
   DESPENSA FIT - MICRO-ARCHIVO: RECETAS MODO CALÓRICO (VOLUMEN LIMPIO)
   ========================================================================== */

const RECETAS_CALORICO = [
  {
    id: 'batido-energetico-avena-cacahuete-platano',
    titulo: 'Batido energético de volumen: avena, plátano y cacahuete',
    modo: 'calorico',
    tiempo: '4 min',
    dificultad: 'Muy fácil',
    enfoque: 'Superávit limpio · Post-entreno',
    descripcion: 'Rico en calorías de calidad, proteína e hidratos complejos para sumar energía sin pesadez.',
    imagen: 'https://www.themealdb.com/images/media/meals/vrspxv1511722107.jpg',
    ingredientes: [
      { id: 'leche', cantidad: 300, unidad: 'ml', nota: 'entera o semidesnatada' },
      { id: 'platano', cantidad: 1, unidad: 'unidad', nota: 'maduro' },
      { id: 'avena', cantidad: 60, unidad: 'g', nota: 'en copos suaves' },
      { id: 'crema_cacahuete', cantidad: 30, unidad: 'g', nota: '1 cda colmada' },
      { id: 'proteina_polvo', cantidad: 30, unidad: 'g', nota: '1 cazo' }
    ],
    condimentos: [
      'Canela en polvo',
      '3-4 cubitos de hielo si lo quieres bien frío'
    ],
    pasos: [
      'Introduce primero la leche en el vaso de la batidora para que no se pegue la avena en el fondo.',
      'Añade el plátano troceado, los copos de avena, la crema de cacahuete, la proteína en polvo y la canela.',
      'Bate a máxima potencia durante 40 segundos hasta que la avena quede totalmente integrada y cremosa.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'batido volumen avena platano crema cacahuete proteina'
  },
  {
    id: 'arroz-ternera-aguacate-huevo',
    titulo: 'Bol de arroz basmati con ternera salteada, huevo y aguacate',
    modo: 'calorico',
    tiempo: '18 min',
    dificultad: 'Fácil',
    enfoque: 'Comida completa alta en kcal',
    descripcion: 'El clásico combo anabólico de arroz, ternera, huevo y aguacate con grasas saludables.',
    imagen: 'https://www.themealdb.com/images/media/meals/wuvryu1468232995.jpg',
    ingredientes: [
      { id: 'arroz', cantidad: 200, unidad: 'g', nota: 'cocido (o 90 g en seco)' },
      { id: 'ternera', cantidad: 200, unidad: 'g', nota: 'picada o en tiras' },
      { id: 'huevo', cantidad: 2, unidad: 'unidades' },
      { id: 'aguacate', cantidad: 0.5, unidad: 'unidad' }
    ],
    condimentos: [
      '1 cda de AOVE',
      'Sal, pimienta negra y ajo en polvo',
      '1 cda de salsa de soja (opcional)'
    ],
    pasos: [
      'Saltea la ternera salpimentada en una sartén caliente con media cucharada de aceite durante 5-6 minutos hasta que dore.',
      'En otra sartén o a un lado, cocina los dos huevos a la plancha dejando la yema líquida.',
      'Sirve el arroz caliente como base, coloca la ternera, los huevos encima y el aguacate en láminas a un lado.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'bowl arroz carne picada huevo aguacate fitness'
  },
  {
    id: 'pasta-bolonesa-ternera-queso',
    titulo: 'Pasta integral a la boloñesa casera de ternera y mozzarella',
    modo: 'calorico',
    tiempo: '22 min',
    dificultad: 'Fácil',
    enfoque: 'Carga de hidratos y proteína',
    descripcion: 'Gran aporte de carbohidratos complejos y proteína real con salsa de tomate natural.',
    imagen: 'https://www.themealdb.com/images/media/meals/ustsqw1468250014.jpg',
    ingredientes: [
      { id: 'pasta', cantidad: 130, unidad: 'g', nota: 'en seco' },
      { id: 'ternera', cantidad: 180, unidad: 'g', nota: 'carne picada' },
      { id: 'tomate', cantidad: 150, unidad: 'g', nota: 'triturado natural' },
      { id: 'cebolla', cantidad: 0.5, unidad: 'unidad' },
      { id: 'mozzarella', cantidad: 45, unidad: 'g', nota: 'queso rallado' }
    ],
    condimentos: [
      '1 cda de AOVE',
      'Orégano, albahaca, sal y pimienta negra'
    ],
    pasos: [
      'Cuece la pasta en agua hirviendo con sal según el fabricante y escúrrela.',
      'Sofríe la cebolla picada 3 minutos con el aceite, añade la ternera salpimentada y cocina hasta que cambie de color.',
      'Vierte el tomate triturado y el orégano; deja reducir 6 minutos a fuego medio.',
      'Mezcla la pasta con la salsa y sirve con el queso rallado fundiéndose por encima.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'pasta bolonesa casera saludable receta'
  },
  {
    id: 'baked-oats-avena-horneada-chocolate',
    titulo: 'Pastelito horneado de avena, plátano, cacahuete y chocolate',
    modo: 'calorico',
    tiempo: '20 min',
    dificultad: 'Fácil',
    enfoque: 'Desayuno calórico saludable',
    descripcion: 'Sabe a bizcocho recién hecho pero está elaborado íntegramente con avena, huevo y fruta.',
    imagen: 'https://www.themealdb.com/images/media/meals/tqtywx1468317395.jpg',
    ingredientes: [
      { id: 'avena', cantidad: 80, unidad: 'g', nota: 'en copos o harina' },
      { id: 'platano', cantidad: 1, unidad: 'unidad', nota: 'maduro' },
      { id: 'huevo', cantidad: 1, unidad: 'unidad' },
      { id: 'leche', cantidad: 80, unidad: 'ml' },
      { id: 'crema_cacahuete', cantidad: 20, unidad: 'g' },
      { id: 'chocolate_negro', cantidad: 20, unidad: 'g', nota: 'en trocitos' }
    ],
    condimentos: [
      '1 cdta de levadura química',
      'Canela y esencia de vainilla'
    ],
    pasos: [
      'Tritura la avena, el plátano, el huevo, la leche, la levadura y la canela hasta conseguir una masa cremosa.',
      'Vierte la mezcla en un molde individual apto para horno o airfryer y hunde en el centro la crema de cacahuete y los trozos de chocolate.',
      'Cocina a 180 °C durante 15 minutos en horno o 12 minutos en airfryer a 165 °C.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'baked oats avena horneada platano chocolate'
  },
  {
    id: 'salmon-arroz-aguacate-sesamo',
    titulo: 'Salmón glaseado a la sartén con arroz, aguacate y nueces',
    modo: 'calorico',
    tiempo: '18 min',
    dificultad: 'Fácil',
    enfoque: 'Grasas buenas + Alta densidad',
    descripcion: 'Combinación muy nutritiva con ácidos grasos esenciales y alto aporte energético.',
    imagen: 'https://www.themealdb.com/images/media/meals/xxyupu1468262513.jpg',
    ingredientes: [
      { id: 'salmon', cantidad: 200, unidad: 'g', nota: '1 lomo grande' },
      { id: 'arroz', cantidad: 200, unidad: 'g', nota: 'cocido' },
      { id: 'aguacate', cantidad: 0.5, unidad: 'unidad' },
      { id: 'frutos_secos', cantidad: 20, unidad: 'g', nota: 'nueces o anacardos picados' }
    ],
    condimentos: [
      '1 cda de salsa de soja y 1 cdta de miel',
      'Zumo de limón y pimienta negra'
    ],
    pasos: [
      'Cocina el lomo de salmón en una sartén caliente 3 minutos por cada lado.',
      'En el último minuto añade la mezcla de salsa de soja, miel y limón para que glasee ligeramente el pescado.',
      'Sirve acompañado del arroz caliente, el aguacate laminado y los frutos secos picados por encima.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'salmon teriyaki con arroz y aguacate receta'
  },
  {
    id: 'burrito-doble-pollo-arroz-aguacate',
    titulo: 'Burrito energético de pollo, arroz, queso y aguacate',
    modo: 'calorico',
    tiempo: '15 min',
    dificultad: 'Fácil',
    enfoque: 'Comida portátil para volumen',
    descripcion: 'Relleno contundente envuelto en tortilla grande, perfecto para llevar o comer tras entrenar.',
    imagen: 'https://www.themealdb.com/images/media/meals/uvuyxu1503067369.jpg',
    ingredientes: [
      { id: 'tortillas_trigo', cantidad: 2, unidad: 'unidades', nota: 'grandes' },
      { id: 'pollo', cantidad: 200, unidad: 'g', nota: 'en tiras' },
      { id: 'arroz', cantidad: 125, unidad: 'g', nota: 'cocido' },
      { id: 'mozzarella', cantidad: 45, unidad: 'g', nota: 'queso rallado' },
      { id: 'aguacate', cantidad: 0.5, unidad: 'unidad' }
    ],
    condimentos: [
      'Pimentón dulce, comino, ajo en polvo y sal',
      '1 cda de AOVE'
    ],
    pasos: [
      'Saltea las tiras de pollo con las especias y el aceite durante 6 minutos hasta que estén doradas.',
      'Calienta el arroz cocido un minuto y mézclalo con el pollo.',
      'Reparte el relleno, el queso rallado y el aguacate sobre las tortillas calientes, enrolla cerrando los extremos y tuéstalo 1 minuto en la sartén.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'burrito pollo arroz aguacate saludable'
  },
  {
    id: 'tostadas-tortilla-francesa-salmon-aguacate',
    titulo: 'Tostadas completas con tortilla de 3 huevos, salmón y aguacate',
    modo: 'calorico',
    tiempo: '12 min',
    dificultad: 'Fácil',
    enfoque: 'Desayuno rico en proteína y grasas',
    descripcion: 'Desayuno salado muy saciante con más de 35 g de proteína y energía sostenida.',
    imagen: 'https://www.themealdb.com/images/media/meals/1550441882.jpg',
    ingredientes: [
      { id: 'pan_integral', cantidad: 2, unidad: 'rebanadas', nota: 'grandes' },
      { id: 'huevo', cantidad: 3, unidad: 'unidades' },
      { id: 'salmon', cantidad: 70, unidad: 'g', nota: 'ahumado' },
      { id: 'aguacate', cantidad: 0.5, unidad: 'unidad' }
    ],
    condimentos: [
      '1 cdta de AOVE',
      'Sal y pimienta negra'
    ],
    pasos: [
      'Tuesta el pan y unta el aguacate machacado con una pizca de sal sobre ambas rebanadas.',
      'Bate los 3 huevos y cuaja una tortilla jugosa en una sartén con una cucharadita de aceite.',
      'Coloca la tortilla doblada sobre las tostadas y corona con las lonchas de salmón ahumado.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'tostadas huevo aguacate salmon ahumado desayuno'
  },
  {
    id: 'bol-yogur-griego-granola-cacahuete-platano',
    titulo: 'Bol calórico de yogur griego, avena, plátano y frutos secos',
    modo: 'calorico',
    tiempo: '5 min',
    dificultad: 'Muy fácil',
    enfoque: 'Merienda densa en 5 minutos',
    descripcion: 'Sin encender la cocina, aporta hidratos, grasas saludables y proteína de liberación lenta.',
    imagen: 'https://www.themealdb.com/images/media/meals/wyrqqq1468233628.jpg',
    ingredientes: [
      { id: 'yogur_griego', cantidad: 250, unidad: 'g', nota: 'natural' },
      { id: 'avena', cantidad: 45, unidad: 'g', nota: 'copos o granola sin azúcar' },
      { id: 'platano', cantidad: 1, unidad: 'unidad', nota: 'en rodajas' },
      { id: 'crema_cacahuete', cantidad: 20, unidad: 'g' },
      { id: 'frutos_secos', cantidad: 20, unidad: 'g', nota: 'nueces o almendras' }
    ],
    condimentos: [
      'Canela en polvo',
      '1 cdta de miel (opcional)'
    ],
    pasos: [
      'Sirve el yogur griego en un bol amplio.',
      'Añade los copos de avena o granola, el plátano en rodajas y los frutos secos troceados.',
      'Corona con la crema de cacahuete y canela espolvoreada.'
    ],
    youtubeId: '',
    youtubeBusqueda: 'bowl yogur griego avena platano crema cacahuete'
  }
];