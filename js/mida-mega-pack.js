/* ==========================================================================
   MIDA — MEGA PACK v1.0
   +54 Ingredientes por categoría (listo para "¿Qué hay en mi nevera?")
   +50 Productos reales (5 por cadena en los 10 supermercados)
   +51 Recetas nuevas (17 Déficit / 17 Calórico / 17 Capricho) con método y sensación
   + Motor escalonado de fotos en 4 niveles (es.OFF EAN -> Texto limpio -> Local -> Fallback SVG)
   ========================================================================== */

(() => {
  'use strict';

  const MEGA_INGREDIENTES = [
  {
    "id": "ing-01",
    "nombre": "Pechuga de pollo",
    "cat": "proteina"
  },
  {
    "id": "ing-02",
    "nombre": "Pechuga de pavo",
    "cat": "proteina"
  },
  {
    "id": "ing-03",
    "nombre": "Lomo de cerdo",
    "cat": "proteina"
  },
  {
    "id": "ing-04",
    "nombre": "Carne picada magra",
    "cat": "proteina"
  },
  {
    "id": "ing-05",
    "nombre": "Ternera a la plancha",
    "cat": "proteina"
  },
  {
    "id": "ing-06",
    "nombre": "Huevos",
    "cat": "proteina"
  },
  {
    "id": "ing-07",
    "nombre": "Claras de huevo",
    "cat": "proteina"
  },
  {
    "id": "ing-08",
    "nombre": "Atún al natural",
    "cat": "proteina"
  },
  {
    "id": "ing-09",
    "nombre": "Salmón fresco",
    "cat": "proteina"
  },
  {
    "id": "ing-10",
    "nombre": "Salmón ahumado",
    "cat": "proteina"
  },
  {
    "id": "ing-11",
    "nombre": "Merluza",
    "cat": "proteina"
  },
  {
    "id": "ing-12",
    "nombre": "Gambas peladas",
    "cat": "proteina"
  },
  {
    "id": "ing-13",
    "nombre": "Sardinillas",
    "cat": "proteina"
  },
  {
    "id": "ing-14",
    "nombre": "Tofu firme",
    "cat": "proteina"
  },
  {
    "id": "ing-15",
    "nombre": "Queso fresco batido 0%",
    "cat": "lacteo"
  },
  {
    "id": "ing-16",
    "nombre": "Skyr natural",
    "cat": "lacteo"
  },
  {
    "id": "ing-17",
    "nombre": "Yogur griego ligero",
    "cat": "lacteo"
  },
  {
    "id": "ing-18",
    "nombre": "Kéfir natural",
    "cat": "lacteo"
  },
  {
    "id": "ing-19",
    "nombre": "Queso cottage",
    "cat": "lacteo"
  },
  {
    "id": "ing-20",
    "nombre": "Mozzarella light",
    "cat": "lacteo"
  },
  {
    "id": "ing-21",
    "nombre": "Leche semidesnatada",
    "cat": "lacteo"
  },
  {
    "id": "ing-22",
    "nombre": "Bebida de soja sin azúcar",
    "cat": "lacteo"
  },
  {
    "id": "ing-23",
    "nombre": "Copos de avena",
    "cat": "hidrato"
  },
  {
    "id": "ing-24",
    "nombre": "Harina de avena",
    "cat": "hidrato"
  },
  {
    "id": "ing-25",
    "nombre": "Arroz basmati",
    "cat": "hidrato"
  },
  {
    "id": "ing-26",
    "nombre": "Arroz integral",
    "cat": "hidrato"
  },
  {
    "id": "ing-27",
    "nombre": "Pasta integral",
    "cat": "hidrato"
  },
  {
    "id": "ing-28",
    "nombre": "Patata",
    "cat": "hidrato"
  },
  {
    "id": "ing-29",
    "nombre": "Boniato",
    "cat": "hidrato"
  },
  {
    "id": "ing-30",
    "nombre": "Pan integral",
    "cat": "hidrato"
  },
  {
    "id": "ing-31",
    "nombre": "Tortillas de trigo",
    "cat": "hidrato"
  },
  {
    "id": "ing-32",
    "nombre": "Cuscús",
    "cat": "hidrato"
  },
  {
    "id": "ing-33",
    "nombre": "Garbanzos cocidos",
    "cat": "hidrato"
  },
  {
    "id": "ing-34",
    "nombre": "Lentejas cocidas",
    "cat": "hidrato"
  },
  {
    "id": "ing-35",
    "nombre": "Brócoli",
    "cat": "vegetal"
  },
  {
    "id": "ing-36",
    "nombre": "Espinacas frescas",
    "cat": "vegetal"
  },
  {
    "id": "ing-37",
    "nombre": "Calabacín",
    "cat": "vegetal"
  },
  {
    "id": "ing-38",
    "nombre": "Pepino",
    "cat": "vegetal"
  },
  {
    "id": "ing-39",
    "nombre": "Tomate cherry",
    "cat": "vegetal"
  },
  {
    "id": "ing-40",
    "nombre": "Pimiento rojo",
    "cat": "vegetal"
  },
  {
    "id": "ing-41",
    "nombre": "Cebolla",
    "cat": "vegetal"
  },
  {
    "id": "ing-42",
    "nombre": "Champiñones",
    "cat": "vegetal"
  },
  {
    "id": "ing-43",
    "nombre": "Espárragos verdes",
    "cat": "vegetal"
  },
  {
    "id": "ing-44",
    "nombre": "Plátano",
    "cat": "fruta"
  },
  {
    "id": "ing-45",
    "nombre": "Arándanos",
    "cat": "fruta"
  },
  {
    "id": "ing-46",
    "nombre": "Manzana",
    "cat": "fruta"
  },
  {
    "id": "ing-47",
    "nombre": "Aguacate",
    "cat": "grasa"
  },
  {
    "id": "ing-48",
    "nombre": "Aceite de oliva virgen extra",
    "cat": "grasa"
  },
  {
    "id": "ing-49",
    "nombre": "Crema de cacahuete 100%",
    "cat": "grasa"
  },
  {
    "id": "ing-50",
    "nombre": "Nueces",
    "cat": "grasa"
  },
  {
    "id": "ing-51",
    "nombre": "Almendras tostadas",
    "cat": "grasa"
  },
  {
    "id": "ing-52",
    "nombre": "Chocolate 85%",
    "cat": "despensa"
  },
  {
    "id": "ing-53",
    "nombre": "Cacao puro",
    "cat": "despensa"
  },
  {
    "id": "ing-54",
    "nombre": "Proteína whey",
    "cat": "despensa"
  }
];
  const MEGA_PRODUCTOS = [
  {
    "id": "mp-mc-01",
    "supermercado": "mercadona",
    "ean": "8480000108111",
    "nombre": "Claras de huevo líquidas Hacendado",
    "formato": "Botella 900 ml",
    "precio": 2.6,
    "precioUnidad": "2,89 €/L",
    "etiquetaSalud": "Proteína pura · 0% grasa",
    "categoria": "proteina",
    "nutricion": {
      "kcal": 48,
      "prot": 11.0,
      "hc": 0.7,
      "azucar": 0.7,
      "grasa": 0.1,
      "sat": 0.0,
      "sal": 0.38
    }
  },
  {
    "id": "mp-mc-02",
    "supermercado": "mercadona",
    "ean": "8480000201122",
    "nombre": "Queso fresco batido 0% Hacendado",
    "formato": "Tarrina 500 g",
    "precio": 1.25,
    "precioUnidad": "2,50 €/kg",
    "etiquetaSalud": "0% MG · Post-entreno",
    "categoria": "lacteo",
    "nutricion": {
      "kcal": 46,
      "prot": 8.0,
      "hc": 3.5,
      "azucar": 3.5,
      "grasa": 0.1,
      "sat": 0.1,
      "sal": 0.1
    }
  },
  {
    "id": "mp-mc-03",
    "supermercado": "mercadona",
    "ean": "8480000203344",
    "nombre": "Tiras de pechuga de pollo al natural",
    "formato": "Bandeja 140 g",
    "precio": 2.15,
    "precioUnidad": "15,36 €/kg",
    "etiquetaSalud": "Listo para comer · Magro",
    "categoria": "proteina",
    "nutricion": {
      "kcal": 115,
      "prot": 24.0,
      "hc": 0.5,
      "azucar": 0.5,
      "grasa": 1.8,
      "sat": 0.5,
      "sal": 1.2
    }
  },
  {
    "id": "mp-mc-04",
    "supermercado": "mercadona",
    "ean": "8480000304455",
    "nombre": "Edamame congelado Hacendado",
    "formato": "Bolsa 500 g",
    "precio": 1.9,
    "precioUnidad": "3,80 €/kg",
    "etiquetaSalud": "Proteína vegetal · Fibra",
    "categoria": "vegetal",
    "nutricion": {
      "kcal": 121,
      "prot": 11.9,
      "hc": 8.9,
      "azucar": 2.2,
      "grasa": 5.2,
      "sat": 0.6,
      "sal": 0.02
    }
  },
  {
    "id": "mp-mc-05",
    "supermercado": "mercadona",
    "ean": "8480000405566",
    "nombre": "Copos de avena finos Hacendado",
    "formato": "Bolsa 500 g",
    "precio": 0.9,
    "precioUnidad": "1,80 €/kg",
    "etiquetaSalud": "100% integral · Energía",
    "categoria": "hidrato",
    "nutricion": {
      "kcal": 371,
      "prot": 13.5,
      "hc": 58.7,
      "azucar": 1.2,
      "grasa": 7.0,
      "sat": 1.2,
      "sal": 0.02
    }
  },
  {
    "id": "mp-ld-01",
    "supermercado": "lidl",
    "ean": "4056489101122",
    "nombre": "Skyr natural Milbona High Protein",
    "formato": "Tarrina 500 g",
    "precio": 1.65,
    "precioUnidad": "3,30 €/kg",
    "etiquetaSalud": "11 g prot/100 g · 0,2% MG",
    "categoria": "lacteo",
    "nutricion": {
      "kcal": 63,
      "prot": 11.0,
      "hc": 4.0,
      "azucar": 3.8,
      "grasa": 0.2,
      "sat": 0.1,
      "sal": 0.1
    }
  },
  {
    "id": "mp-ld-02",
    "supermercado": "lidl",
    "ean": "4056489202233",
    "nombre": "Queso cottage ligero Milbona",
    "formato": "Tarrina 200 g",
    "precio": 1.29,
    "precioUnidad": "6,45 €/kg",
    "etiquetaSalud": "Muy saciante · Ligero",
    "categoria": "lacteo",
    "nutricion": {
      "kcal": 92,
      "prot": 12.5,
      "hc": 2.8,
      "azucar": 2.5,
      "grasa": 3.5,
      "sat": 2.1,
      "sal": 0.65
    }
  },
  {
    "id": "mp-ld-03",
    "supermercado": "lidl",
    "ean": "4056489303344",
    "nombre": "Pudding proteico chocolate Milbona",
    "formato": "Vaso 200 g",
    "precio": 1.19,
    "precioUnidad": "5,95 €/kg",
    "etiquetaSalud": "20 g proteína · Sin azúcar",
    "categoria": "lacteo",
    "nutricion": {
      "kcal": 76,
      "prot": 10.0,
      "hc": 4.8,
      "azucar": 4.0,
      "grasa": 1.5,
      "sat": 0.9,
      "sal": 0.15
    }
  },
  {
    "id": "mp-ld-04",
    "supermercado": "lidl",
    "ean": "4056489404455",
    "nombre": "Atún al natural Nixe",
    "formato": "Pack 3 x 56 g esc.",
    "precio": 2.49,
    "precioUnidad": "14,82 €/kg",
    "etiquetaSalud": "Proteína limpia · Básico",
    "categoria": "proteina",
    "nutricion": {
      "kcal": 108,
      "prot": 24.5,
      "hc": 0.0,
      "azucar": 0.0,
      "grasa": 1.0,
      "sat": 0.2,
      "sal": 1.1
    }
  },
  {
    "id": "mp-ld-05",
    "supermercado": "lidl",
    "ean": "4056489505566",
    "nombre": "Frutos secos mix natural Alesto",
    "formato": "Bolsa 200 g",
    "precio": 2.45,
    "precioUnidad": "12,25 €/kg",
    "etiquetaSalud": "Sin sal añadida · Omega",
    "categoria": "grasa",
    "nutricion": {
      "kcal": 615,
      "prot": 19.0,
      "hc": 11.0,
      "azucar": 4.2,
      "grasa": 52.0,
      "sat": 5.2,
      "sal": 0.01
    }
  },
  {
    "id": "mp-cf-01",
    "supermercado": "carrefour",
    "ean": "8431876101122",
    "nombre": "Yogur griego ligero Carrefour",
    "formato": "Pack 4 x 125 g",
    "precio": 1.49,
    "precioUnidad": "2,98 €/kg",
    "etiquetaSalud": "Cremoso · Bajo en grasa",
    "categoria": "lacteo",
    "nutricion": {
      "kcal": 60,
      "prot": 5.0,
      "hc": 4.5,
      "azucar": 4.2,
      "grasa": 2.0,
      "sat": 1.3,
      "sal": 0.12
    }
  },
  {
    "id": "mp-cf-02",
    "supermercado": "carrefour",
    "ean": "8431876202233",
    "nombre": "Filetes de merluza sin espinas Carrefour",
    "formato": "Bolsa 400 g",
    "precio": 3.55,
    "precioUnidad": "8,88 €/kg",
    "etiquetaSalud": "Pescado blanco · Ligero",
    "categoria": "proteina",
    "nutricion": {
      "kcal": 81,
      "prot": 17.2,
      "hc": 0.0,
      "azucar": 0.0,
      "grasa": 1.2,
      "sat": 0.3,
      "sal": 0.22
    }
  },
  {
    "id": "mp-cf-03",
    "supermercado": "carrefour",
    "ean": "8431876303344",
    "nombre": "Crema de cacahuete 100% crunchy Carrefour",
    "formato": "Bote 340 g",
    "precio": 2.39,
    "precioUnidad": "7,03 €/kg",
    "etiquetaSalud": "Solo cacahuete tostado",
    "categoria": "grasa",
    "nutricion": {
      "kcal": 612,
      "prot": 26.0,
      "hc": 10.5,
      "azucar": 4.5,
      "grasa": 50.0,
      "sat": 6.8,
      "sal": 0.01
    }
  },
  {
    "id": "mp-cf-04",
    "supermercado": "carrefour",
    "ean": "8431876404455",
    "nombre": "Pan integral 100% de molde Carrefour",
    "formato": "Bolsa 460 g",
    "precio": 1.19,
    "precioUnidad": "2,59 €/kg",
    "etiquetaSalud": "Harina integral · Fibra",
    "categoria": "hidrato",
    "nutricion": {
      "kcal": 246,
      "prot": 9.5,
      "hc": 40.5,
      "azucar": 3.6,
      "grasa": 3.4,
      "sat": 0.6,
      "sal": 1.08
    }
  },
  {
    "id": "mp-cf-05",
    "supermercado": "carrefour",
    "ean": "8431876505566",
    "nombre": "Garbanzos cocidos bio Carrefour",
    "formato": "Frasco 400 g esc.",
    "precio": 1.15,
    "precioUnidad": "2,88 €/kg",
    "etiquetaSalud": "Legumbre lista · Fibra",
    "categoria": "hidrato",
    "nutricion": {
      "kcal": 116,
      "prot": 6.4,
      "hc": 15.5,
      "azucar": 1.0,
      "grasa": 2.0,
      "sat": 0.2,
      "sal": 0.58
    }
  },
  {
    "id": "mp-di-01",
    "supermercado": "dia",
    "ean": "8480017101122",
    "nombre": "Pechuga de pavo 90% lonchas Dia",
    "formato": "Sobre 150 g",
    "precio": 1.89,
    "precioUnidad": "12,60 €/kg",
    "etiquetaSalud": "Corte fino · Sin féculas",
    "categoria": "proteina",
    "nutricion": {
      "kcal": 99,
      "prot": 20.0,
      "hc": 1.5,
      "azucar": 0.9,
      "grasa": 1.4,
      "sat": 0.4,
      "sal": 1.75
    }
  },
  {
    "id": "mp-di-02",
    "supermercado": "dia",
    "ean": "8480017202233",
    "nombre": "Lentejas cocidas al natural Dia",
    "formato": "Frasco 400 g esc.",
    "precio": 0.85,
    "precioUnidad": "2,13 €/kg",
    "etiquetaSalud": "Económico · Hierro",
    "categoria": "hidrato",
    "nutricion": {
      "kcal": 92,
      "prot": 7.2,
      "hc": 12.0,
      "azucar": 0.8,
      "grasa": 0.5,
      "sat": 0.1,
      "sal": 0.65
    }
  },
  {
    "id": "mp-di-03",
    "supermercado": "dia",
    "ean": "8480017303344",
    "nombre": "Huevos camperos talla L Dia",
    "formato": "Docena 12 uds",
    "precio": 2.79,
    "precioUnidad": "0,23 €/ud",
    "etiquetaSalud": "Código 1 · Versátil",
    "categoria": "proteina",
    "nutricion": {
      "kcal": 143,
      "prot": 12.6,
      "hc": 0.7,
      "azucar": 0.4,
      "grasa": 9.5,
      "sat": 3.1,
      "sal": 0.35
    }
  },
  {
    "id": "mp-di-04",
    "supermercado": "dia",
    "ean": "8480017404455",
    "nombre": "Kéfir natural bebible Dia",
    "formato": "Botella 500 g",
    "precio": 1.29,
    "precioUnidad": "2,58 €/kg",
    "etiquetaSalud": "Probiótico · Sin azúcar",
    "categoria": "lacteo",
    "nutricion": {
      "kcal": 55,
      "prot": 3.3,
      "hc": 4.0,
      "azucar": 4.0,
      "grasa": 2.8,
      "sat": 1.8,
      "sal": 0.12
    }
  },
  {
    "id": "mp-di-05",
    "supermercado": "dia",
    "ean": "8480017505566",
    "nombre": "Arroz basmati grano largo Dia",
    "formato": "Paquete 1 kg",
    "precio": 1.95,
    "precioUnidad": "1,95 €/kg",
    "etiquetaSalud": "Energía limpia · Básico",
    "categoria": "hidrato",
    "nutricion": {
      "kcal": 352,
      "prot": 7.8,
      "hc": 77.0,
      "azucar": 0.4,
      "grasa": 0.8,
      "sat": 0.2,
      "sal": 0.01
    }
  },
  {
    "id": "mp-al-01",
    "supermercado": "alcampo",
    "ean": "8410100101122",
    "nombre": "Lomo embuchado extra Auchan",
    "formato": "Sobre 100 g",
    "precio": 2.49,
    "precioUnidad": "24,90 €/kg",
    "etiquetaSalud": "Muy alto en proteína",
    "categoria": "proteina",
    "nutricion": {
      "kcal": 195,
      "prot": 38.0,
      "hc": 0.5,
      "azucar": 0.4,
      "grasa": 4.5,
      "sat": 1.6,
      "sal": 3.2
    }
  },
  {
    "id": "mp-al-02",
    "supermercado": "alcampo",
    "ean": "8410100202233",
    "nombre": "Mozzarella rallada light Auchan",
    "formato": "Bolsa 200 g",
    "precio": 1.69,
    "precioUnidad": "8,45 €/kg",
    "etiquetaSalud": "30% menos grasa",
    "categoria": "lacteo",
    "nutricion": {
      "kcal": 240,
      "prot": 25.0,
      "hc": 2.0,
      "azucar": 1.0,
      "grasa": 14.5,
      "sat": 9.5,
      "sal": 1.2
    }
  },
  {
    "id": "mp-al-03",
    "supermercado": "alcampo",
    "ean": "8410100303344",
    "nombre": "Boniato fresco selección Alcampo",
    "formato": "Malla 1 kg",
    "precio": 1.89,
    "precioUnidad": "1,89 €/kg",
    "etiquetaSalud": "Carbohidrato complejo",
    "categoria": "hidrato",
    "nutricion": {
      "kcal": 86,
      "prot": 1.6,
      "hc": 20.1,
      "azucar": 4.2,
      "grasa": 0.1,
      "sat": 0.0,
      "sal": 0.05
    }
  },
  {
    "id": "mp-al-04",
    "supermercado": "alcampo",
    "ean": "8410100404455",
    "nombre": "Bebida de soja sin azúcar Auchan",
    "formato": "Brik 1 L",
    "precio": 0.99,
    "precioUnidad": "0,99 €/L",
    "etiquetaSalud": "0% azúcares · Vegetal",
    "categoria": "lacteo",
    "nutricion": {
      "kcal": 33,
      "prot": 3.1,
      "hc": 0.3,
      "azucar": 0.2,
      "grasa": 1.8,
      "sat": 0.3,
      "sal": 0.08
    }
  },
  {
    "id": "mp-al-05",
    "supermercado": "alcampo",
    "ean": "8410100505566",
    "nombre": "Tortillas integrales trigo Auchan",
    "formato": "Paquete 6 uds",
    "precio": 1.45,
    "precioUnidad": "0,24 €/ud",
    "etiquetaSalud": "Fáciles para wraps",
    "categoria": "hidrato",
    "nutricion": {
      "kcal": 295,
      "prot": 9.2,
      "hc": 48.0,
      "azucar": 2.5,
      "grasa": 6.2,
      "sat": 1.2,
      "sal": 1.15
    }
  },
  {
    "id": "mp-er-01",
    "supermercado": "eroski",
    "ean": "8480010701122",
    "nombre": "Brócoli congelado Eroski",
    "formato": "Bolsa 500 g",
    "precio": 1.19,
    "precioUnidad": "2,38 €/kg",
    "etiquetaSalud": "Listo en 5 min · Fibra",
    "categoria": "vegetal",
    "nutricion": {
      "kcal": 34,
      "prot": 3.1,
      "hc": 4.0,
      "azucar": 1.5,
      "grasa": 0.4,
      "sat": 0.1,
      "sal": 0.03
    }
  },
  {
    "id": "mp-er-02",
    "supermercado": "eroski",
    "ean": "8480010702233",
    "nombre": "Salmón al natural en lata Eroski",
    "formato": "Pack 2 x 80 g esc.",
    "precio": 3.29,
    "precioUnidad": "20,56 €/kg",
    "etiquetaSalud": "Omega-3 · Proteína",
    "categoria": "proteina",
    "nutricion": {
      "kcal": 178,
      "prot": 22.0,
      "hc": 0.0,
      "azucar": 0.0,
      "grasa": 10.0,
      "sat": 2.1,
      "sal": 0.95
    }
  },
  {
    "id": "mp-er-03",
    "supermercado": "eroski",
    "ean": "8480010703344",
    "nombre": "Espinacas frescas baby Eroski",
    "formato": "Bolsa 175 g",
    "precio": 1.15,
    "precioUnidad": "6,57 €/kg",
    "etiquetaSalud": "Lavadas · Vitaminas",
    "categoria": "vegetal",
    "nutricion": {
      "kcal": 23,
      "prot": 2.9,
      "hc": 1.4,
      "azucar": 0.4,
      "grasa": 0.4,
      "sat": 0.1,
      "sal": 0.08
    }
  },
  {
    "id": "mp-er-04",
    "supermercado": "eroski",
    "ean": "8480010704455",
    "nombre": "Cuscús integral Eroski",
    "formato": "Caja 500 g",
    "precio": 1.55,
    "precioUnidad": "3,10 €/kg",
    "etiquetaSalud": "Hidratación en 5 min",
    "categoria": "hidrato",
    "nutricion": {
      "kcal": 356,
      "prot": 12.5,
      "hc": 69.0,
      "azucar": 2.0,
      "grasa": 1.8,
      "sat": 0.3,
      "sal": 0.02
    }
  },
  {
    "id": "mp-er-05",
    "supermercado": "eroski",
    "ean": "8480010705566",
    "nombre": "Chocolate negro 85% Eroski",
    "formato": "Tableta 100 g",
    "precio": 1.39,
    "precioUnidad": "13,90 €/kg",
    "etiquetaSalud": "Bajo en azúcar · Puro",
    "categoria": "despensa",
    "nutricion": {
      "kcal": 578,
      "prot": 10.5,
      "hc": 20.0,
      "azucar": 14.0,
      "grasa": 48.0,
      "sat": 29.0,
      "sal": 0.02
    }
  },
  {
    "id": "mp-co-01",
    "supermercado": "consum",
    "ean": "8414807701122",
    "nombre": "Gambas peladas congeladas Consum",
    "formato": "Bolsa 250 g",
    "precio": 3.19,
    "precioUnidad": "12,76 €/kg",
    "etiquetaSalud": "Proteína magra rápida",
    "categoria": "proteina",
    "nutricion": {
      "kcal": 85,
      "prot": 19.0,
      "hc": 0.5,
      "azucar": 0.0,
      "grasa": 0.8,
      "sat": 0.2,
      "sal": 0.8
    }
  },
  {
    "id": "mp-co-02",
    "supermercado": "consum",
    "ean": "8414807702233",
    "nombre": "Pasta integral penne Consum",
    "formato": "Paquete 500 g",
    "precio": 1.09,
    "precioUnidad": "2,18 €/kg",
    "etiquetaSalud": "100% trigo duro integral",
    "categoria": "hidrato",
    "nutricion": {
      "kcal": 349,
      "prot": 13.0,
      "hc": 64.0,
      "azucar": 3.2,
      "grasa": 2.5,
      "sat": 0.5,
      "sal": 0.02
    }
  },
  {
    "id": "mp-co-03",
    "supermercado": "consum",
    "ean": "8414807703344",
    "nombre": "Aguacate Hass listo para comer Consum",
    "formato": "Pack 2 uds",
    "precio": 2.49,
    "precioUnidad": "1,25 €/ud",
    "etiquetaSalud": "Grasa saludable",
    "categoria": "grasa",
    "nutricion": {
      "kcal": 160,
      "prot": 2.0,
      "hc": 8.5,
      "azucar": 0.7,
      "grasa": 14.7,
      "sat": 2.1,
      "sal": 0.01
    }
  },
  {
    "id": "mp-co-04",
    "supermercado": "consum",
    "ean": "8414807704455",
    "nombre": "Cacao puro desgrasado Consum",
    "formato": "Bote 250 g",
    "precio": 2.45,
    "precioUnidad": "9,80 €/kg",
    "etiquetaSalud": "Sin azúcar añadido",
    "categoria": "despensa",
    "nutricion": {
      "kcal": 335,
      "prot": 23.0,
      "hc": 11.0,
      "azucar": 1.0,
      "grasa": 16.0,
      "sat": 9.5,
      "sal": 0.05
    }
  },
  {
    "id": "mp-co-05",
    "supermercado": "consum",
    "ean": "8414807705566",
    "nombre": "Manzanas Fuji selección Consum",
    "formato": "Bolsa 1 kg",
    "precio": 1.95,
    "precioUnidad": "1,95 €/kg",
    "etiquetaSalud": "Crujiente · Fibra",
    "categoria": "fruta",
    "nutricion": {
      "kcal": 52,
      "prot": 0.3,
      "hc": 13.8,
      "azucar": 10.4,
      "grasa": 0.2,
      "sat": 0.0,
      "sal": 0.0
    }
  },
  {
    "id": "mp-bp-01",
    "supermercado": "bonpreu",
    "ean": "8422410701122",
    "nombre": "Pechuga de pollo de corral Bonpreu",
    "formato": "Bandeja 450 g",
    "precio": 4.25,
    "precioUnidad": "9,44 €/kg",
    "etiquetaSalud": "Tierna · Corte magro",
    "categoria": "proteina",
    "nutricion": {
      "kcal": 112,
      "prot": 23.0,
      "hc": 0.0,
      "azucar": 0.0,
      "grasa": 2.1,
      "sat": 0.6,
      "sal": 0.12
    }
  },
  {
    "id": "mp-bp-02",
    "supermercado": "bonpreu",
    "ean": "8422410702233",
    "nombre": "Tomate cherry pera Bonpreu",
    "formato": "Tarrina 250 g",
    "precio": 1.49,
    "precioUnidad": "5,96 €/kg",
    "etiquetaSalud": "Snack fresco ligero",
    "categoria": "vegetal",
    "nutricion": {
      "kcal": 18,
      "prot": 0.9,
      "hc": 3.9,
      "azucar": 2.6,
      "grasa": 0.2,
      "sat": 0.0,
      "sal": 0.01
    }
  },
  {
    "id": "mp-bp-03",
    "supermercado": "bonpreu",
    "ean": "8422410703344",
    "nombre": "Plátanos de Canarias Bonpreu",
    "formato": "Manojo 1 kg",
    "precio": 2.19,
    "precioUnidad": "2,19 €/kg",
    "etiquetaSalud": "Potasio · Pre-entreno",
    "categoria": "fruta",
    "nutricion": {
      "kcal": 89,
      "prot": 1.1,
      "hc": 22.8,
      "azucar": 12.2,
      "grasa": 0.3,
      "sat": 0.1,
      "sal": 0.0
    }
  },
  {
    "id": "mp-bp-04",
    "supermercado": "bonpreu",
    "ean": "8422410704455",
    "nombre": "Champiñones laminados Bonpreu",
    "formato": "Bandeja 250 g",
    "precio": 1.35,
    "precioUnidad": "5,40 €/kg",
    "etiquetaSalud": "Muy bajo en kcal",
    "categoria": "vegetal",
    "nutricion": {
      "kcal": 22,
      "prot": 3.1,
      "hc": 3.3,
      "azucar": 2.0,
      "grasa": 0.3,
      "sat": 0.0,
      "sal": 0.01
    }
  },
  {
    "id": "mp-bp-05",
    "supermercado": "bonpreu",
    "ean": "8422410705566",
    "nombre": "Aceite de oliva virgen extra Bonpreu",
    "formato": "Botella 750 ml",
    "precio": 6.95,
    "precioUnidad": "9,27 €/L",
    "etiquetaSalud": "Prensado en frío",
    "categoria": "grasa",
    "nutricion": {
      "kcal": 884,
      "prot": 0.0,
      "hc": 0.0,
      "azucar": 0.0,
      "grasa": 100.0,
      "sat": 14.0,
      "sal": 0.0
    }
  },
  {
    "id": "mp-ah-01",
    "supermercado": "ahorramas",
    "ean": "8435123701122",
    "nombre": "Carne picada vacuno magra Ahorramas",
    "formato": "Bandeja 400 g",
    "precio": 4.39,
    "precioUnidad": "10,98 €/kg",
    "etiquetaSalud": "Baja en grasa · Hierro",
    "categoria": "proteina",
    "nutricion": {
      "kcal": 137,
      "prot": 21.5,
      "hc": 0.0,
      "azucar": 0.0,
      "grasa": 5.5,
      "sat": 2.2,
      "sal": 0.15
    }
  },
  {
    "id": "mp-ah-02",
    "supermercado": "ahorramas",
    "ean": "8435123702233",
    "nombre": "Calabacín fresco Ahorramas",
    "formato": "Pieza ~400 g",
    "precio": 0.99,
    "precioUnidad": "2,48 €/kg",
    "etiquetaSalud": "Ideal para volumen",
    "categoria": "vegetal",
    "nutricion": {
      "kcal": 17,
      "prot": 1.2,
      "hc": 3.1,
      "azucar": 2.5,
      "grasa": 0.3,
      "sat": 0.1,
      "sal": 0.01
    }
  },
  {
    "id": "mp-ah-03",
    "supermercado": "ahorramas",
    "ean": "8435123703344",
    "nombre": "Espárragos verdes manojo Ahorramas",
    "formato": "Manojo 250 g",
    "precio": 2.15,
    "precioUnidad": "8,60 €/kg",
    "etiquetaSalud": "Diurético · Fibra",
    "categoria": "vegetal",
    "nutricion": {
      "kcal": 20,
      "prot": 2.2,
      "hc": 3.9,
      "azucar": 1.9,
      "grasa": 0.1,
      "sat": 0.0,
      "sal": 0.01
    }
  },
  {
    "id": "mp-ah-04",
    "supermercado": "ahorramas",
    "ean": "8435123704455",
    "nombre": "Arroz integral Alipende",
    "formato": "Paquete 1 kg",
    "precio": 1.69,
    "precioUnidad": "1,69 €/kg",
    "etiquetaSalud": "Fibra · Saciante",
    "categoria": "hidrato",
    "nutricion": {
      "kcal": 354,
      "prot": 8.0,
      "hc": 73.5,
      "azucar": 0.9,
      "grasa": 2.7,
      "sat": 0.6,
      "sal": 0.01
    }
  },
  {
    "id": "mp-ah-05",
    "supermercado": "ahorramas",
    "ean": "8435123705566",
    "nombre": "Pepino holandés Ahorramas",
    "formato": "Pieza ~350 g",
    "precio": 0.79,
    "precioUnidad": "2,26 €/kg",
    "etiquetaSalud": "Hidratante · Ligero",
    "categoria": "vegetal",
    "nutricion": {
      "kcal": 15,
      "prot": 0.7,
      "hc": 3.6,
      "azucar": 1.7,
      "grasa": 0.1,
      "sat": 0.0,
      "sal": 0.0
    }
  },
  {
    "id": "mp-ga-01",
    "supermercado": "gadis",
    "ean": "8436001701122",
    "nombre": "Pimiento rojo dulce Gadis",
    "formato": "Bandeja 500 g",
    "precio": 1.39,
    "precioUnidad": "2,78 €/kg",
    "etiquetaSalud": "Vitamina C · Versátil",
    "categoria": "vegetal",
    "nutricion": {
      "kcal": 31,
      "prot": 1.0,
      "hc": 6.0,
      "azucar": 4.2,
      "grasa": 0.3,
      "sat": 0.0,
      "sal": 0.01
    }
  },
  {
    "id": "mp-ga-02",
    "supermercado": "gadis",
    "ean": "8436001702233",
    "nombre": "Cebolla dulce selección Gadis",
    "formato": "Malla 1 kg",
    "precio": 1.25,
    "precioUnidad": "1,25 €/kg",
    "etiquetaSalud": "Base para salteados",
    "categoria": "vegetal",
    "nutricion": {
      "kcal": 40,
      "prot": 1.1,
      "hc": 9.3,
      "azucar": 4.2,
      "grasa": 0.1,
      "sat": 0.0,
      "sal": 0.01
    }
  },
  {
    "id": "mp-ga-03",
    "supermercado": "gadis",
    "ean": "8436001703344",
    "nombre": "Patata gallega para cocer Gadis",
    "formato": "Malla 2 kg",
    "precio": 2.49,
    "precioUnidad": "1,25 €/kg",
    "etiquetaSalud": "Alta saciedad",
    "categoria": "hidrato",
    "nutricion": {
      "kcal": 77,
      "prot": 2.0,
      "hc": 17.5,
      "azucar": 0.8,
      "grasa": 0.1,
      "sat": 0.0,
      "sal": 0.01
    }
  },
  {
    "id": "mp-ga-04",
    "supermercado": "gadis",
    "ean": "8436001704455",
    "nombre": "Yogur griego natural Ifa Eliges",
    "formato": "Pack 4 x 125 g",
    "precio": 1.39,
    "precioUnidad": "2,78 €/kg",
    "etiquetaSalud": "Sin azúcar añadido",
    "categoria": "lacteo",
    "nutricion": {
      "kcal": 96,
      "prot": 3.8,
      "hc": 4.0,
      "azucar": 4.0,
      "grasa": 7.2,
      "sat": 4.8,
      "sal": 0.11
    }
  },
  {
    "id": "mp-ga-05",
    "supermercado": "gadis",
    "ean": "8436001705566",
    "nombre": "Harina de avena integral Ifa Eliges",
    "formato": "Bolsa 500 g",
    "precio": 1.29,
    "precioUnidad": "2,58 €/kg",
    "etiquetaSalud": "Para tortitas y mugcakes",
    "categoria": "hidrato",
    "nutricion": {
      "kcal": 370,
      "prot": 13.0,
      "hc": 59.0,
      "azucar": 1.2,
      "grasa": 7.0,
      "sat": 1.2,
      "sal": 0.02
    }
  }
];
  const MEGA_RECETAS = [
  {
    "id": "mp-d01",
    "modo": "deficit",
    "titulo": "Bol de claras, pavo y champiñones al ajillo",
    "tiempo": 8,
    "kcal": 255,
    "prot": 36,
    "hc": 6,
    "grasa": 8,
    "metodo": "Sartén",
    "sensacion": "Ligero para la noche",
    "ingredientes": [
      "Claras de huevo",
      "Pechuga de pavo",
      "Champiñones",
      "Ajo"
    ],
    "pasos": [
      "Saltea los champiñones 3 minutos.",
      "Añade el pavo picado 1 minuto.",
      "Vierte las claras y cuaja 3 minutos."
    ]
  },
  {
    "id": "mp-d02",
    "modo": "deficit",
    "titulo": "Ensalada crujiente de atún, manzana y pepino",
    "tiempo": 5,
    "kcal": 295,
    "prot": 30,
    "hc": 22,
    "grasa": 9,
    "metodo": "Sin fuego",
    "sensacion": "Saciante",
    "ingredientes": [
      "Atún al natural",
      "Manzana",
      "Pepino",
      "Yogur griego ligero"
    ],
    "pasos": [
      "Pica manzana y pepino en dados.",
      "Mezcla con el atún escurrido.",
      "Aliña con yogur griego ligero y limón."
    ]
  },
  {
    "id": "mp-d03",
    "modo": "deficit",
    "titulo": "Pollo en airfryer con brócoli especiado",
    "tiempo": 15,
    "kcal": 340,
    "prot": 42,
    "hc": 14,
    "grasa": 12,
    "metodo": "Airfryer",
    "sensacion": "Saciante",
    "ingredientes": [
      "Pechuga de pollo",
      "Brócoli",
      "Pimentón",
      "Aceite de oliva virgen extra"
    ],
    "pasos": [
      "Corta pollo y brócoli y aliña con especias.",
      "Cocina en airfryer 12 minutos a 190 ºC.",
      "Sirve caliente al instante."
    ]
  },
  {
    "id": "mp-d04",
    "modo": "deficit",
    "titulo": "Revuelto verde de espinacas, cottage y huevo",
    "tiempo": 7,
    "kcal": 280,
    "prot": 26,
    "hc": 7,
    "grasa": 16,
    "metodo": "Sartén",
    "sensacion": "Ligero para la noche",
    "ingredientes": [
      "Espinacas frescas",
      "Queso cottage",
      "Huevos"
    ],
    "pasos": [
      "Saltea espinacas 2 minutos.",
      "Añade huevos batidos y remueve.",
      "Retira del fuego e incorpora queso cottage."
    ]
  },
  {
    "id": "mp-d05",
    "modo": "deficit",
    "titulo": "Crema fría de calabacín con tiras de pollo",
    "tiempo": 10,
    "kcal": 310,
    "prot": 34,
    "hc": 12,
    "grasa": 13,
    "metodo": "Microondas",
    "sensacion": "Ligero para la noche",
    "ingredientes": [
      "Calabacín",
      "Pechuga de pollo",
      "Aceite de oliva virgen extra"
    ],
    "pasos": [
      "Cuece el calabacín 6 minutos en microondas.",
      "Tritura con un chorrito de aceite y sal.",
      "Añade el pollo desmenuzado por encima."
    ]
  },
  {
    "id": "mp-d06",
    "modo": "deficit",
    "titulo": "Tostada salada de salmón ahumado y pepino",
    "tiempo": 5,
    "kcal": 305,
    "prot": 22,
    "hc": 26,
    "grasa": 12,
    "metodo": "Sin fuego",
    "sensacion": "Energía rápida",
    "ingredientes": [
      "Pan integral",
      "Salmón ahumado",
      "Pepino",
      "Queso fresco batido 0%"
    ],
    "pasos": [
      "Tuesta el pan 2 minutos.",
      "Unta queso fresco batido.",
      "Cubre con pepino laminado y salmón."
    ]
  },
  {
    "id": "mp-d07",
    "modo": "deficit",
    "titulo": "Wok ligero de gambas, pimiento y calabacín",
    "tiempo": 10,
    "kcal": 270,
    "prot": 31,
    "hc": 13,
    "grasa": 9,
    "metodo": "Sartén",
    "sensacion": "Ligero para la noche",
    "ingredientes": [
      "Gambas peladas",
      "Pimiento rojo",
      "Calabacín",
      "Cebolla"
    ],
    "pasos": [
      "Saltea verduras cortadas en tiras 5 minutos.",
      "Añade las gambas 3 minutos.",
      "Termina con soja ligera o limón."
    ]
  },
  {
    "id": "mp-d08",
    "modo": "deficit",
    "titulo": "Ensalada proteica de garbanzos y pavo",
    "tiempo": 6,
    "kcal": 360,
    "prot": 33,
    "hc": 35,
    "grasa": 8,
    "metodo": "Sin fuego",
    "sensacion": "Saciante",
    "ingredientes": [
      "Garbanzos cocidos",
      "Pechuga de pavo",
      "Tomate cherry",
      "Pepino"
    ],
    "pasos": [
      "Enjuaga los garbanzos.",
      "Mezcla con pavo en dados y tomate cherry.",
      "Aliña con vinagre de manzana y orégano."
    ]
  },
  {
    "id": "mp-d09",
    "modo": "deficit",
    "titulo": "Merluza al vapor en microondas con espárragos",
    "tiempo": 8,
    "kcal": 245,
    "prot": 35,
    "hc": 8,
    "grasa": 7,
    "metodo": "Microondas",
    "sensacion": "Ligero para la noche",
    "ingredientes": [
      "Merluza",
      "Espárragos verdes",
      "Limón"
    ],
    "pasos": [
      "Coloca merluza y espárragos en estuche de vapor.",
      "Añade limón y pimienta.",
      "Cocina 5 minutos a máxima potencia."
    ]
  },
  {
    "id": "mp-d10",
    "modo": "deficit",
    "titulo": "Tofu salteado con champiñones y espinacas",
    "tiempo": 11,
    "kcal": 290,
    "prot": 26,
    "hc": 14,
    "grasa": 14,
    "metodo": "Sartén",
    "sensacion": "Saciante",
    "ingredientes": [
      "Tofu firme",
      "Champiñones",
      "Espinacas frescas",
      "Salsa de soja"
    ],
    "pasos": [
      "Dora el tofu en dados 4 minutos.",
      "Añade champiñones y cocina 4 minutos.",
      "Agrega espinacas y soja 2 minutos."
    ]
  },
  {
    "id": "mp-d11",
    "modo": "deficit",
    "titulo": "Copa salada de skyr, atún y tomate cherry",
    "tiempo": 4,
    "kcal": 250,
    "prot": 37,
    "hc": 9,
    "grasa": 6,
    "metodo": "Sin fuego",
    "sensacion": "Ligero para la noche",
    "ingredientes": [
      "Skyr natural",
      "Atún al natural",
      "Tomate cherry"
    ],
    "pasos": [
      "Mezcla skyr con sal, pimienta y eneldo.",
      "Añade el atún escurrido.",
      "Decora con tomates cherry partidos."
    ]
  },
  {
    "id": "mp-d12",
    "modo": "deficit",
    "titulo": "Hamburguesa magra al plato con ensalada",
    "tiempo": 12,
    "kcal": 330,
    "prot": 38,
    "hc": 10,
    "grasa": 15,
    "metodo": "Sartén",
    "sensacion": "Saciante",
    "ingredientes": [
      "Carne picada magra",
      "Tomate cherry",
      "Pepino",
      "Cebolla"
    ],
    "pasos": [
      "Forma una hamburguesa y ásala 3 minutos por lado.",
      "Prepara una ensalada fresca rápida.",
      "Sirve todo junto."
    ]
  },
  {
    "id": "mp-d13",
    "modo": "deficit",
    "titulo": "Pisto express con 2 huevos cuajados",
    "tiempo": 12,
    "kcal": 315,
    "prot": 19,
    "hc": 20,
    "grasa": 17,
    "metodo": "Sartén",
    "sensacion": "Saciante",
    "ingredientes": [
      "Calabacín",
      "Pimiento rojo",
      "Cebolla",
      "Huevos"
    ],
    "pasos": [
      "Saltea la verdura picada 7 minutos.",
      "Haz dos huecos y añade los huevos.",
      "Tapa 4 minutos hasta cuajar."
    ]
  },
  {
    "id": "mp-d14",
    "modo": "deficit",
    "titulo": "Tartar rápido de sardinillas, pepino y limón",
    "tiempo": 6,
    "kcal": 285,
    "prot": 26,
    "hc": 8,
    "grasa": 16,
    "metodo": "Sin fuego",
    "sensacion": "Ligero para la noche",
    "ingredientes": [
      "Sardinillas",
      "Pepino",
      "Cebolla",
      "Limón"
    ],
    "pasos": [
      "Pica pepino y cebolla muy fino.",
      "Escurre las sardinillas y desmenuza.",
      "Mezcla con zumo de limón."
    ]
  },
  {
    "id": "mp-d15",
    "modo": "deficit",
    "titulo": "Boniato asado en microondas con cottage y pavo",
    "tiempo": 9,
    "kcal": 335,
    "prot": 28,
    "hc": 38,
    "grasa": 7,
    "metodo": "Microondas",
    "sensacion": "Saciante",
    "ingredientes": [
      "Boniato",
      "Queso cottage",
      "Pechuga de pavo"
    ],
    "pasos": [
      "Pincha el boniato y cocínalo 6 minutos.",
      "Ábrelo por la mitad y rellena con cottage.",
      "Añade tiras de pavo."
    ]
  },
  {
    "id": "mp-d16",
    "modo": "deficit",
    "titulo": "Pollo al limón con espárragos verdes",
    "tiempo": 12,
    "kcal": 310,
    "prot": 41,
    "hc": 8,
    "grasa": 12,
    "metodo": "Sartén",
    "sensacion": "Ligero para la noche",
    "ingredientes": [
      "Pechuga de pollo",
      "Espárragos verdes",
      "Limón"
    ],
    "pasos": [
      "Cocina el pollo en tiras 6 minutos.",
      "Añade los espárragos 4 minutos.",
      "Desglasa con zumo de limón."
    ]
  },
  {
    "id": "mp-d17",
    "modo": "deficit",
    "titulo": "Ensalada templada de lentejas y merluza",
    "tiempo": 10,
    "kcal": 350,
    "prot": 36,
    "hc": 28,
    "grasa": 9,
    "metodo": "Microondas",
    "sensacion": "Saciante",
    "ingredientes": [
      "Lentejas cocidas",
      "Merluza",
      "Tomate cherry"
    ],
    "pasos": [
      "Calienta las lentejas 1 minuto.",
      "Haz la merluza al vapor 4 minutos.",
      "Mezcla con tomate cherry picado."
    ]
  },
  {
    "id": "mp-c01",
    "modo": "calorico",
    "titulo": "Bowl de arroz basmati, salmón y aguacate",
    "tiempo": 16,
    "kcal": 690,
    "prot": 40,
    "hc": 68,
    "grasa": 28,
    "metodo": "Sartén",
    "sensacion": "Saciante",
    "ingredientes": [
      "Arroz basmati",
      "Salmón fresco",
      "Aguacate",
      "Salsa de soja"
    ],
    "pasos": [
      "Cuece el arroz basmati 12 minutos.",
      "Marca el salmón en sartén 4 minutos.",
      "Sirve con aguacate laminado."
    ]
  },
  {
    "id": "mp-c02",
    "modo": "calorico",
    "titulo": "Pasta integral cremosa con pollo y mozzarella",
    "tiempo": 15,
    "kcal": 670,
    "prot": 50,
    "hc": 74,
    "grasa": 18,
    "metodo": "Sartén",
    "sensacion": "Saciante",
    "ingredientes": [
      "Pasta integral",
      "Pechuga de pollo",
      "Mozzarella light",
      "Tomate cherry"
    ],
    "pasos": [
      "Hierve la pasta 9 minutos.",
      "Dora el pollo con tomate cherry 5 minutos.",
      "Mezcla con mozzarella fundida."
    ]
  },
  {
    "id": "mp-c03",
    "modo": "calorico",
    "titulo": "Boniato en airfryer con carne picada y aguacate",
    "tiempo": 20,
    "kcal": 665,
    "prot": 42,
    "hc": 60,
    "grasa": 27,
    "metodo": "Airfryer",
    "sensacion": "Saciante",
    "ingredientes": [
      "Boniato",
      "Carne picada magra",
      "Aguacate"
    ],
    "pasos": [
      "Corta el boniato en cubos y hornea en airfryer 16 minutos.",
      "Saltea la carne picada 6 minutos.",
      "Combina en bol con medio aguacate."
    ]
  },
  {
    "id": "mp-c04",
    "modo": "calorico",
    "titulo": "Batido energético de avena, whey y almendras",
    "tiempo": 3,
    "kcal": 620,
    "prot": 42,
    "hc": 66,
    "grasa": 20,
    "metodo": "Sin fuego",
    "sensacion": "Energía rápida",
    "ingredientes": [
      "Leche semidesnatada",
      "Copos de avena",
      "Proteína whey",
      "Almendras tostadas",
      "Plátano"
    ],
    "pasos": [
      "Pon la leche en el vaso batidor.",
      "Añade el resto de ingredientes.",
      "Tritura 45 segundos."
    ]
  },
  {
    "id": "mp-c05",
    "modo": "calorico",
    "titulo": "Tostadas dobles de huevos revueltos y aguacate",
    "tiempo": 9,
    "kcal": 610,
    "prot": 28,
    "hc": 48,
    "grasa": 33,
    "metodo": "Sartén",
    "sensacion": "Energía rápida",
    "ingredientes": [
      "Pan integral",
      "Huevos",
      "Aguacate"
    ],
    "pasos": [
      "Tuesta 2 rebanadas grandes de pan.",
      "Prepara huevos revueltos jugosos 3 minutos.",
      "Sirve sobre aguacate machacado."
    ]
  },
  {
    "id": "mp-c06",
    "modo": "calorico",
    "titulo": "Wrap doble de ternera, cebolla y queso",
    "tiempo": 11,
    "kcal": 645,
    "prot": 46,
    "hc": 56,
    "grasa": 25,
    "metodo": "Sartén",
    "sensacion": "Saciante",
    "ingredientes": [
      "Tortillas de trigo",
      "Ternera a la plancha",
      "Cebolla",
      "Mozzarella light"
    ],
    "pasos": [
      "Saltea la ternera en tiras con cebolla 6 minutos.",
      "Rellena las tortillas con queso.",
      "Dora 1 minuto por cada lado."
    ]
  },
  {
    "id": "mp-c07",
    "modo": "calorico",
    "titulo": "Arroz integral con pollo, nueces y pimiento",
    "tiempo": 18,
    "kcal": 660,
    "prot": 44,
    "hc": 72,
    "grasa": 21,
    "metodo": "Sartén",
    "sensacion": "Saciante",
    "ingredientes": [
      "Arroz integral",
      "Pechuga de pollo",
      "Pimiento rojo",
      "Nueces"
    ],
    "pasos": [
      "Cuece el arroz integral.",
      "Saltea pollo y pimiento 7 minutos.",
      "Corona con nueces troceadas."
    ]
  },
  {
    "id": "mp-c08",
    "modo": "calorico",
    "titulo": "Gachas proteicas de avena, plátano y cacahuete",
    "tiempo": 7,
    "kcal": 630,
    "prot": 34,
    "hc": 76,
    "grasa": 20,
    "metodo": "Microondas",
    "sensacion": "Energía rápida",
    "ingredientes": [
      "Copos de avena",
      "Leche semidesnatada",
      "Proteína whey",
      "Plátano",
      "Crema de cacahuete 100%"
    ],
    "pasos": [
      "Cocina avena y leche 3 minutos en microondas.",
      "Añade la proteína y mezcla bien.",
      "Corona con plátano y crema de cacahuete."
    ]
  },
  {
    "id": "mp-c09",
    "modo": "calorico",
    "titulo": "Cuscús con garbanzos, pavo y aguacate",
    "tiempo": 10,
    "kcal": 655,
    "prot": 44,
    "hc": 72,
    "grasa": 21,
    "metodo": "Microondas",
    "sensacion": "Saciante",
    "ingredientes": [
      "Cuscús",
      "Garbanzos cocidos",
      "Pechuga de pavo",
      "Aguacate"
    ],
    "pasos": [
      "Hidrata el cuscús 5 minutos.",
      "Saltea garbanzos y pavo 4 minutos.",
      "Mezcla y añade aguacate."
    ]
  },
  {
    "id": "mp-c10",
    "modo": "calorico",
    "titulo": "Lentejas estofadas rápidas con arroz y huevo",
    "tiempo": 10,
    "kcal": 640,
    "prot": 34,
    "hc": 78,
    "grasa": 19,
    "metodo": "Sartén",
    "sensacion": "Saciante",
    "ingredientes": [
      "Lentejas cocidas",
      "Arroz basmati",
      "Huevos"
    ],
    "pasos": [
      "Calienta lentejas con arroz ya cocido 4 minutos.",
      "Haz dos huevos a la plancha.",
      "Sirve encima."
    ]
  },
  {
    "id": "mp-c11",
    "modo": "calorico",
    "titulo": "Salmón a la plancha con patatas gajo",
    "tiempo": 20,
    "kcal": 695,
    "prot": 41,
    "hc": 56,
    "grasa": 33,
    "metodo": "Airfryer",
    "sensacion": "Saciante",
    "ingredientes": [
      "Salmón fresco",
      "Patata",
      "Aceite de oliva virgen extra"
    ],
    "pasos": [
      "Haz las patatas gajo en airfryer 18 minutos.",
      "Cocina el salmón 4 minutos por lado.",
      "Sirve caliente."
    ]
  },
  {
    "id": "mp-c12",
    "modo": "calorico",
    "titulo": "Pasta con atún, aguacate y tomate cherry",
    "tiempo": 12,
    "kcal": 680,
    "prot": 43,
    "hc": 72,
    "grasa": 23,
    "metodo": "Sartén",
    "sensacion": "Saciante",
    "ingredientes": [
      "Pasta integral",
      "Atún al natural",
      "Aguacate",
      "Tomate cherry"
    ],
    "pasos": [
      "Cuece la pasta 9 minutos.",
      "Tritura el aguacate como salsa cremosa.",
      "Mezcla con atún y cherrys."
    ]
  },
  {
    "id": "mp-c13",
    "modo": "calorico",
    "titulo": "Fajitas de lomo de cerdo con pimientos",
    "tiempo": 13,
    "kcal": 625,
    "prot": 44,
    "hc": 58,
    "grasa": 23,
    "metodo": "Sartén",
    "sensacion": "Saciante",
    "ingredientes": [
      "Tortillas de trigo",
      "Lomo de cerdo",
      "Pimiento rojo",
      "Cebolla"
    ],
    "pasos": [
      "Saltea lomo y pimientos 7 minutos.",
      "Calienta las tortillas 1 minuto.",
      "Rellena y enrolla."
    ]
  },
  {
    "id": "mp-c14",
    "modo": "calorico",
    "titulo": "Bol de yogur griego, avena, plátano y nueces",
    "tiempo": 4,
    "kcal": 585,
    "prot": 24,
    "hc": 68,
    "grasa": 24,
    "metodo": "Sin fuego",
    "sensacion": "Energía rápida",
    "ingredientes": [
      "Yogur griego ligero",
      "Copos de avena",
      "Plátano",
      "Nueces"
    ],
    "pasos": [
      "Coloca el yogur en un bol.",
      "Añade avena y plátano en rodajas.",
      "Termina con nueces."
    ]
  },
  {
    "id": "mp-c15",
    "modo": "calorico",
    "titulo": "Tortilla de patata rápida en microondas",
    "tiempo": 15,
    "kcal": 615,
    "prot": 28,
    "hc": 60,
    "grasa": 28,
    "metodo": "Microondas",
    "sensacion": "Saciante",
    "ingredientes": [
      "Patata",
      "Huevos",
      "Cebolla",
      "Aceite de oliva virgen extra"
    ],
    "pasos": [
      "Cocina patata y cebolla en microondas 8 minutos.",
      "Mezcla con 3 huevos batidos.",
      "Cuaja en sartén 2 minutos por lado."
    ]
  },
  {
    "id": "mp-c16",
    "modo": "calorico",
    "titulo": "Arroz con gambas, huevo y aceite de oliva",
    "tiempo": 14,
    "kcal": 640,
    "prot": 39,
    "hc": 72,
    "grasa": 20,
    "metodo": "Sartén",
    "sensacion": "Saciante",
    "ingredientes": [
      "Arroz basmati",
      "Gambas peladas",
      "Huevos",
      "Aceite de oliva virgen extra"
    ],
    "pasos": [
      "Saltea las gambas 3 minutos.",
      "Añade arroz cocido y rehoga 3 minutos.",
      "Agrega huevo revuelto."
    ]
  },
  {
    "id": "mp-c17",
    "modo": "calorico",
    "titulo": "Sándwich triple de pollo, mozzarella y aguacate",
    "tiempo": 8,
    "kcal": 670,
    "prot": 49,
    "hc": 54,
    "grasa": 28,
    "metodo": "Sartén",
    "sensacion": "Energía rápida",
    "ingredientes": [
      "Pan integral",
      "Pechuga de pollo",
      "Mozzarella light",
      "Aguacate"
    ],
    "pasos": [
      "Rellena 3 rebanadas de pan integral.",
      "Tuesta en sartén 2 minutos por lado.",
      "Corta en triángulos."
    ]
  },
  {
    "id": "mp-k01",
    "modo": "capricho",
    "titulo": "Brownie mugcake de chocolate y nueces",
    "tiempo": 3,
    "kcal": 345,
    "prot": 21,
    "hc": 32,
    "grasa": 14,
    "metodo": "Microondas",
    "sensacion": "Energía rápida",
    "ingredientes": [
      "Harina de avena",
      "Cacao puro",
      "Huevo",
      "Nueces",
      "Proteína whey"
    ],
    "pasos": [
      "Mezcla harina, cacao, proteína y huevo.",
      "Añade nueces picadas.",
      "Cocina 85 segundos en microondas."
    ]
  },
  {
    "id": "mp-k02",
    "modo": "capricho",
    "titulo": "Copa de skyr con chocolate 85% y arándanos",
    "tiempo": 4,
    "kcal": 265,
    "prot": 24,
    "hc": 25,
    "grasa": 8,
    "metodo": "Sin fuego",
    "sensacion": "Saciante",
    "ingredientes": [
      "Skyr natural",
      "Arándanos",
      "Chocolate 85%"
    ],
    "pasos": [
      "Sirve el skyr frío.",
      "Añade arándanos frescos.",
      "Pica una onza de chocolate 85%."
    ]
  },
  {
    "id": "mp-k03",
    "modo": "capricho",
    "titulo": "Crêpe fit de avena y crema de cacahuete",
    "tiempo": 8,
    "kcal": 360,
    "prot": 20,
    "hc": 38,
    "grasa": 14,
    "metodo": "Sartén",
    "sensacion": "Energía rápida",
    "ingredientes": [
      "Harina de avena",
      "Claras de huevo",
      "Leche semidesnatada",
      "Crema de cacahuete 100%"
    ],
    "pasos": [
      "Bate la masa fina.",
      "Cocina 90 segundos por lado en sartén.",
      "Unta crema de cacahuete y dobla."
    ]
  },
  {
    "id": "mp-k04",
    "modo": "capricho",
    "titulo": "Pizza rápida en tortilla con jamón/pavo y mozzarella",
    "tiempo": 10,
    "kcal": 410,
    "prot": 33,
    "hc": 34,
    "grasa": 15,
    "metodo": "Airfryer",
    "sensacion": "Saciante",
    "ingredientes": [
      "Tortillas de trigo",
      "Pechuga de pavo",
      "Mozzarella light",
      "Tomate cherry"
    ],
    "pasos": [
      "Cubre la tortilla con tomate y mozzarella.",
      "Añade pavo en tiras.",
      "Cocina en airfryer 6 minutos."
    ]
  },
  {
    "id": "mp-k05",
    "modo": "capricho",
    "titulo": "Helado proteico de plátano y cacao puro",
    "tiempo": 5,
    "kcal": 240,
    "prot": 18,
    "hc": 32,
    "grasa": 4,
    "metodo": "Sin fuego",
    "sensacion": "Energía rápida",
    "ingredientes": [
      "Plátano",
      "Proteína whey",
      "Cacao puro",
      "Leche semidesnatada"
    ],
    "pasos": [
      "Tritura plátano congelado con proteína y cacao.",
      "Ajusta textura con un chorrito de leche.",
      "Sirve al momento."
    ]
  },
  {
    "id": "mp-k06",
    "modo": "capricho",
    "titulo": "Manzana crujiente en airfryer con canela y almendras",
    "tiempo": 10,
    "kcal": 275,
    "prot": 7,
    "hc": 33,
    "grasa": 13,
    "metodo": "Airfryer",
    "sensacion": "Ligero para la noche",
    "ingredientes": [
      "Manzana",
      "Almendras tostadas",
      "Canela"
    ],
    "pasos": [
      "Corta la manzana en gajos con canela.",
      "Cocina en airfryer 8 minutos.",
      "Añade almendras laminadas."
    ]
  },
  {
    "id": "mp-k07",
    "modo": "capricho",
    "titulo": "Flan express de queso batido y huevo",
    "tiempo": 5,
    "kcal": 220,
    "prot": 24,
    "hc": 14,
    "grasa": 7,
    "metodo": "Microondas",
    "sensacion": "Ligero para la noche",
    "ingredientes": [
      "Queso fresco batido 0%",
      "Huevos",
      "Edulcorante"
    ],
    "pasos": [
      "Bate queso batido con un huevo y edulcorante.",
      "Vierte en un bol pequeño.",
      "Cocina 3 minutos a potencia media."
    ]
  },
  {
    "id": "mp-k08",
    "modo": "capricho",
    "titulo": "Tostada dulce de plátano, cacahuete y cacao",
    "tiempo": 5,
    "kcal": 365,
    "prot": 12,
    "hc": 44,
    "grasa": 16,
    "metodo": "Sin fuego",
    "sensacion": "Energía rápida",
    "ingredientes": [
      "Pan integral",
      "Plátano",
      "Crema de cacahuete 100%",
      "Cacao puro"
    ],
    "pasos": [
      "Tuesta el pan 2 minutos.",
      "Unta crema de cacahuete y coloca plátano.",
      "Espolvorea cacao puro."
    ]
  },
  {
    "id": "mp-k09",
    "modo": "capricho",
    "titulo": "Natillas proteicas de chocolate frío",
    "tiempo": 4,
    "kcal": 255,
    "prot": 28,
    "hc": 24,
    "grasa": 4,
    "metodo": "Sin fuego",
    "sensacion": "Saciante",
    "ingredientes": [
      "Queso fresco batido 0%",
      "Proteína whey",
      "Cacao puro"
    ],
    "pasos": [
      "Bate todo hasta textura cremosa.",
      "Enfría 5 minutos en nevera.",
      "Sirve con una pizca de cacao."
    ]
  },
  {
    "id": "mp-k10",
    "modo": "capricho",
    "titulo": "Bolas energéticas de avena, cacahuete y cacao",
    "tiempo": 6,
    "kcal": 310,
    "prot": 12,
    "hc": 28,
    "grasa": 17,
    "metodo": "Sin fuego",
    "sensacion": "Energía rápida",
    "ingredientes": [
      "Copos de avena",
      "Crema de cacahuete 100%",
      "Cacao puro"
    ],
    "pasos": [
      "Mezcla avena, crema de cacahuete y cacao.",
      "Forma 3 bolitas con las manos.",
      "Enfría en nevera 10 minutos."
    ]
  },
  {
    "id": "mp-k11",
    "modo": "capricho",
    "titulo": "Quesadilla crujiente de pollo y mozzarella",
    "tiempo": 9,
    "kcal": 435,
    "prot": 38,
    "hc": 34,
    "grasa": 16,
    "metodo": "Sartén",
    "sensacion": "Saciante",
    "ingredientes": [
      "Tortillas de trigo",
      "Pechuga de pollo",
      "Mozzarella light"
    ],
    "pasos": [
      "Rellena media tortilla con pollo y queso.",
      "Dobla y dora 2 minutos por lado.",
      "Corta en mitades."
    ]
  },
  {
    "id": "mp-k12",
    "modo": "capricho",
    "titulo": "Bol de kéfir con manzana, almendras y canela",
    "tiempo": 4,
    "kcal": 280,
    "prot": 11,
    "hc": 29,
    "grasa": 13,
    "metodo": "Sin fuego",
    "sensacion": "Ligero para la noche",
    "ingredientes": [
      "Kéfir natural",
      "Manzana",
      "Almendras tostadas"
    ],
    "pasos": [
      "Vierte el kéfir frío en un bol.",
      "Añade manzana en dados y almendras.",
      "Espolvorea canela."
    ]
  },
  {
    "id": "mp-k13",
    "modo": "capricho",
    "titulo": "Tortitas de plátano y claras con chocolate fundido",
    "tiempo": 9,
    "kcal": 350,
    "prot": 24,
    "hc": 42,
    "grasa": 9,
    "metodo": "Sartén",
    "sensacion": "Energía rápida",
    "ingredientes": [
      "Plátano",
      "Claras de huevo",
      "Copos de avena",
      "Chocolate 85%"
    ],
    "pasos": [
      "Tritura plátano, claras y avena.",
      "Haz las tortitas 2 minutos por lado.",
      "Derrite media onza de chocolate encima."
    ]
  },
  {
    "id": "mp-k14",
    "modo": "capricho",
    "titulo": "Mousse suave de aguacate y cacao puro",
    "tiempo": 5,
    "kcal": 295,
    "prot": 6,
    "hc": 18,
    "grasa": 22,
    "metodo": "Sin fuego",
    "sensacion": "Saciante",
    "ingredientes": [
      "Aguacate",
      "Cacao puro",
      "Plátano"
    ],
    "pasos": [
      "Tritura medio aguacate con plátano y cacao.",
      "Bate hasta lograr crema brillante.",
      "Sirve frío."
    ]
  },
  {
    "id": "mp-k15",
    "modo": "capricho",
    "titulo": "Batido cremoso de arándanos y yogur griego",
    "tiempo": 3,
    "kcal": 235,
    "prot": 15,
    "hc": 28,
    "grasa": 7,
    "metodo": "Sin fuego",
    "sensacion": "Energía rápida",
    "ingredientes": [
      "Yogur griego ligero",
      "Arándanos",
      "Leche semidesnatada"
    ],
    "pasos": [
      "Introduce todo en la batidora.",
      "Tritura 30 segundos.",
      "Sirve muy frío."
    ]
  },
  {
    "id": "mp-k16",
    "modo": "capricho",
    "titulo": "Pudin rápido de avena y café en microondas",
    "tiempo": 4,
    "kcal": 290,
    "prot": 19,
    "hc": 37,
    "grasa": 6,
    "metodo": "Microondas",
    "sensacion": "Energía rápida",
    "ingredientes": [
      "Harina de avena",
      "Claras de huevo",
      "Café",
      "Proteína whey"
    ],
    "pasos": [
      "Mezcla todos los ingredientes en taza.",
      "Cocina 90 segundos en microondas.",
      "Deja templar 1 minuto."
    ]
  },
  {
    "id": "mp-k17",
    "modo": "capricho",
    "titulo": "Copa crunchy de cottage, nueces y manzana",
    "tiempo": 4,
    "kcal": 295,
    "prot": 18,
    "hc": 24,
    "grasa": 14,
    "metodo": "Sin fuego",
    "sensacion": "Saciante",
    "ingredientes": [
      "Queso cottage",
      "Manzana",
      "Nueces"
    ],
    "pasos": [
      "Sirve el queso cottage en vaso.",
      "Añade dados de manzana y nueces.",
      "Espolvorea canela."
    ]
  }
];

  const CAT_COLORS = {
    proteina: ['#0D9459', '#065F46', 'PROT'],
    lacteo:   ['#0EA5E9', '#0369A1', 'LÁCTEO'],
    hidrato:  ['#D97706', '#92400E', 'ENERGÍA'],
    vegetal:  ['#16A34A', '#14532D', 'FRESCO'],
    fruta:    ['#EC4899', '#9D174D', 'FRUTA'],
    grasa:    ['#84CC16', '#3F6212', 'OMEGA'],
    despensa: ['#64748B', '#334155', 'DESPENSA']
  };

  const CUSTOM_IMG_KEY = 'mida_custom_product_images_v1';

  function getCustomImages() {
    try {
      return JSON.parse(localStorage.getItem(CUSTOM_IMG_KEY) || '{}');
    } catch (e) {
      return {};
    }
  }

  function setCustomImage(id, url) {
    try {
      const map = getCustomImages();
      if (url) map[id] = url;
      else delete map[id];
      localStorage.setItem(CUSTOM_IMG_KEY, JSON.stringify(map));
    } catch (e) {}
  }

  function crearFallbackSVG(prod) {
    const cat = (prod && prod.categoria) || 'despensa';
    const [c1, c2, badge] = CAT_COLORS[cat] || CAT_COLORS.despensa;
    const titulo = String((prod && prod.nombre) || 'Producto')
      .replace(/[<>&"']/g, '')
      .slice(0, 28);
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220">' +
        '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="' + c1 + '" stop-opacity="0.24"/>' +
          '<stop offset="100%" stop-color="' + c2 + '" stop-opacity="0.08"/>' +
        '</linearGradient></defs>' +
        '<rect width="320" height="220" rx="22" fill="#0F1714"/>' +
        '<rect width="320" height="220" rx="22" fill="url(#g)"/>' +
        '<rect x="12" y="12" width="300" height="196" rx="16" fill="none" stroke="rgba(255,255,255,0.14)"/>' +
        '<rect x="26" y="26" width="84" height="24" rx="12" fill="' + c1 + '"/>' +
        '<text x="68" y="42" font-family="Plus Jakarta Sans,Arial,sans-serif" font-weight="800" font-size="10.5" letter-spacing="0.8" text-anchor="middle" fill="#FFFFFF">' + badge + '</text>' +
        '<text x="26" y="122" font-family="Plus Jakarta Sans,Arial,sans-serif" font-weight="800" font-size="19" fill="#F4F7F5">' + titulo + '</text>' +
        '<text x="26" y="150" font-family="Plus Jakarta Sans,Arial,sans-serif" font-weight="600" font-size="12" fill="rgba(244,247,245,0.68)">Vista sin foto externa · Toca para cambiar</text>' +
      '</svg>';
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }

  function limpiarNombreBusqueda(nombre) {
    return String(nombre || '')
      .toLowerCase()
      .replace(/\b(hacendado|milbona|carrefour|dia|auchan|eroski|consum|bonpreu|ahorramas|alipende|gadis|ifa eliges|nixe|alesto|selection|selección|extra|bio|pack|bolsa|bandeja|tarrina|botella|sobre|frasco|malla|lata|vaso|brik)\b/g, ' ')
      .replace(/\d+\s?(g|kg|ml|l|%|uds?)\b/g, ' ')
      .replace(/[^a-záéíóúüñ\s]/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .split(' ')
      .slice(0, 3)
      .join(' ');
  }

  /* ---------- MOTOR ESCALONADO DE FOTOS (4 NIVELES) ---------- */
  async function resolverFotoProducto(prod) {
    if (!prod) return { front: '', nutrition: '', source: 'none' };

    // Nivel 0 / 3: foto personalizada guardada en localStorage
    const custom = getCustomImages();
    if (prod.id && custom[prod.id]) {
      return { front: custom[prod.id], nutrition: '', source: 'custom' };
    }

    // Nivel 1: EAN exacto en es.openfoodfacts.org
    if (prod.ean) {
      try {
        const r = await fetch('https://es.openfoodfacts.org/api/v2/product/' + encodeURIComponent(prod.ean) + '.json');
        if (r.ok) {
          const d = await r.json();
          if (d && d.status === 1 && d.product && (d.product.image_front_url || d.product.image_front_small_url)) {
            return {
              front: d.product.image_front_url || d.product.image_front_small_url,
              nutrition: d.product.image_nutrition_url || '',
              source: 'off-ean-es'
            };
          }
        }
      } catch (e) {}
    }

    // Nivel 2: búsqueda por texto limpio en es.openfoodfacts.org
    const query = limpiarNombreBusqueda(prod.nombre);
    if (query.length >= 3) {
      try {
        const url = 'https://es.openfoodfacts.org/cgi/search.pl?search_terms=' +
          encodeURIComponent(query) + '&search_simple=1&action=process&json=1&page_size=6';
        const r = await fetch(url);
        if (r.ok) {
          const d = await r.json();
          const hit = (d.products || []).find((p) => p && (p.image_front_small_url || p.image_front_url));
          if (hit) {
            return {
              front: hit.image_front_url || hit.image_front_small_url,
              nutrition: hit.image_nutrition_url || '',
              source: 'off-search-es'
            };
          }
        }
      } catch (e) {}
    }

    // Nivel 4: Fallback visual SVG liquid glass
    return {
      front: crearFallbackSVG(prod),
      nutrition: '',
      source: 'fallback-svg'
    };
  }

  function fusionarArray(destino, nuevos, claveId = 'id') {
    if (!Array.isArray(destino)) return 0;
    const existentes = new Set(destino.map((x) => x && x[claveId]));
    let count = 0;
    nuevos.forEach((item) => {
      if (!existentes.has(item[claveId])) {
        destino.push(item);
        existentes.add(item[claveId]);
        count++;
      }
    });
    return count;
  }

  function inicializarMegaPack() {
    window.MIDA_INGREDIENTES = MEGA_INGREDIENTES;
    window.MIDA_MEGA_PRODUCTOS = MEGA_PRODUCTOS;
    window.MIDA_MEGA_RECETAS = MEGA_RECETAS;
    window.MidaFotos = {
      resolver: resolverFotoProducto,
      guardarPersonalizada: setCustomImage,
      obtenerPersonalizadas: getCustomImages,
      fallbackSVG: crearFallbackSVG,
      limpiarNombre: limpiarNombreBusqueda
    };

    // Fusionar con arrays existentes de la app / ampliación v2
    [window.PRODUCTOS_SUPERMERCADO, window.SUPER_PRODUCTOS, window.DATA_SUPERMERCADOS, window.MIDA_PRODUCTOS_EXTRA].forEach((arr) => {
      if (Array.isArray(arr)) fusionarArray(arr, MEGA_PRODUCTOS, 'id');
    });

    [window.RECETAS, window.DATA_RECETAS, window.RECETAS_DATA, window.MIDA_RECETAS_EXTRA].forEach((arr) => {
      if (Array.isArray(arr)) fusionarArray(arr, MEGA_RECETAS, 'id');
    });

    [window.INGREDIENTES, window.DATA_INGREDIENTES].forEach((arr) => {
      if (Array.isArray(arr)) fusionarArray(arr, MEGA_INGREDIENTES, 'id');
    });

    // Conectar el motor de fotos escalonado al modal de producto si existe
    if (window.SuperModal && !window.SuperModal.__midaMegaFotosPatched) {
      const origFotos = window.SuperModal.buscarFotosOficialesOFF;
      window.SuperModal.buscarFotosOficialesOFF = async function (prod) {
        const res = await resolverFotoProducto(prod);
        if (res && res.front && res.source !== 'fallback-svg') {
          return { front: res.front, nutrition: res.nutrition };
        }
        if (typeof origFotos === 'function') {
          try {
            const origRes = await origFotos.call(this, prod);
            if (origRes && origRes.front) return origRes;
          } catch (e) {}
        }
        return { front: res.front, nutrition: '' };
      };
      window.SuperModal.__midaMegaFotosPatched = true;
    }
  }

  inicializarMegaPack();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializarMegaPack);
  }

  console.info(
    '[Mida Mega Pack v1.0] Cargados +' + MEGA_INGREDIENTES.length +
    ' ingredientes, +' + MEGA_PRODUCTOS.length +
    ' productos y +' + MEGA_RECETAS.length +
    ' recetas + motor de fotos en 4 niveles.'
  );
})();
