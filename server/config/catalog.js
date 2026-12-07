// Catálogo de SAKKA. Se carga en la base al iniciar el servidor.
// El precio inicial es de $60.000 (el que ya usaba la tienda); después se edita
// desde el panel de administración y esos cambios NO se pisan al reiniciar.
// Los datos de texto (nombre, equipo, temporada...) sí se actualizan desde acá.

const PRODUCTS = [
  {
    "id": "alemania-adidas-1990",
    "name": "Alemania Adidas 1990",
    "price": 60000,
    "team": "Alemania",
    "season": "1990",
    "year": 1990,
    "kit": "1",
    "brand": "Adidas",
    "cats": [
      "Retro",
      "Selecciones"
    ],
    "sleeve": "corta",
    "tag": "Destacado",
    "feat": 1,
    "kw": "germany deutschland mannschaft italia 90 mundial",
    "look": "Camiseta de Alemania de 1990, blanca con la V tricolor en negro, rojo y dorado. Lleva el detalle \"Italia 90\" en el pecho."
  },
  {
    "id": "barcelona-kappa-1997-98",
    "name": "FC Barcelona Kappa 1997/98",
    "price": 60000,
    "team": "FC Barcelona",
    "season": "1997-98",
    "year": 1997,
    "kit": "1",
    "brand": "Kappa",
    "cats": [
      "Retro",
      "Clubes"
    ],
    "sleeve": "corta",
    "tag": "Destacado",
    "feat": 1,
    "kw": "barca blaugrana cule camp nou"
  },
  {
    "id": "boca-juniors-2003-04",
    "name": "Boca Juniors Nike 2003/04",
    "price": 60000,
    "team": "Boca Juniors",
    "season": "2003-04",
    "year": 2003,
    "kit": "1",
    "brand": "Nike",
    "cats": [
      "Retro",
      "Clubes"
    ],
    "sleeve": "corta",
    "tag": "Destacado",
    "feat": 1,
    "kw": "xeneize bombonera azul y oro"
  },
  {
    "id": "napoli-nr-1988-89",
    "name": "Napoli NR 1988/89",
    "price": 60000,
    "team": "Napoli",
    "season": "1988-89",
    "year": 1988,
    "kit": "1",
    "brand": "NR",
    "cats": [
      "Retro",
      "Clubes"
    ],
    "sleeve": "corta",
    "tag": "Destacado",
    "feat": 1,
    "kw": "maradona partenopei scudetto"
  },
  {
    "id": "japon-one-piece",
    "name": "Japón One Piece",
    "price": 60000,
    "team": "Japón",
    "season": "",
    "year": null,
    "kit": "E",
    "brand": "Adidas",
    "cats": [
      "Selecciones",
      "Ediciones especiales"
    ],
    "sleeve": "corta",
    "edition": "One Piece",
    "tag": "Nuevo",
    "feat": 1,
    "kw": "japan anime luffy manga",
    "look": "Edición especial de Japón con la ilustración de Luffy, de One Piece, en el frente y el dorso. Fondo blanco, mangas estampadas y cuello negro."
  },
  {
    "id": "japon-sakura-edition",
    "name": "Japón Sakura Edition",
    "price": 60000,
    "team": "Japón",
    "season": "",
    "year": null,
    "kit": "E",
    "brand": "Adidas",
    "cats": [
      "Selecciones",
      "Ediciones especiales"
    ],
    "sleeve": "corta",
    "edition": "Sakura Edition",
    "tag": "Nuevo",
    "feat": 1,
    "kw": "japan cerezo flores buho rosa",
    "look": "Edición especial de Japón con ramas de cerezo en flor y un búho ilustrado en rosa y azul, sobre un fondo floral gris claro."
  },
  {
    "id": "ac-milan-adidas-2011-12",
    "name": "AC Milan Adidas 2011/12",
    "price": 60000,
    "team": "AC Milan",
    "season": "2011-12",
    "year": 2011,
    "kit": "1",
    "brand": "Adidas",
    "cats": [
      "Retro",
      "Clubes"
    ],
    "sleeve": "corta",
    "kw": "rossoneri san siro"
  },
  {
    "id": "atletico-madrid-2004-05",
    "name": "Atlético de Madrid Nike 2004/05",
    "price": 60000,
    "team": "Atlético de Madrid",
    "season": "2004-05",
    "year": 2004,
    "kit": "1",
    "brand": "Nike",
    "cats": [
      "Retro",
      "Clubes"
    ],
    "sleeve": "corta",
    "kw": "atleti colchonero spider-man"
  },
  {
    "id": "benfica-2024-25",
    "name": "Benfica Adidas 2024/25",
    "price": 60000,
    "team": "Benfica",
    "season": "2024-25",
    "year": 2024,
    "kit": "1",
    "brand": "Adidas",
    "cats": [
      "Clubes"
    ],
    "sleeve": "corta",
    "kw": "aguias lisboa portugal"
  },
  {
    "id": "brasil-nike-2024-25",
    "name": "Brasil Nike 2024/25",
    "price": 60000,
    "team": "Brasil",
    "season": "2024-25",
    "year": 2024,
    "kit": "1",
    "brand": "Nike",
    "cats": [
      "Selecciones"
    ],
    "sleeve": "corta",
    "kw": "brazil verdeamarela canarinha cbf"
  },
  {
    "id": "brasil-nike-azul",
    "name": "Brasil Nike manga larga (2ª equipación)",
    "price": 60000,
    "team": "Brasil",
    "season": "",
    "year": null,
    "kit": "2",
    "brand": "Nike",
    "cats": [
      "Retro",
      "Selecciones"
    ],
    "sleeve": "larga",
    "kw": "brazil azul cbf"
  },
  {
    "id": "fiorentina-lotto-1992-93",
    "name": "Fiorentina Lotto 1992/93 (2ª equipación)",
    "price": 60000,
    "team": "Fiorentina",
    "season": "1992-93",
    "year": 1992,
    "kit": "2",
    "brand": "Lotto",
    "cats": [
      "Retro",
      "Clubes"
    ],
    "sleeve": "corta",
    "kw": "viola florencia 7up"
  },
  {
    "id": "inter-2025-26",
    "name": "Inter Nike 2025/26",
    "price": 60000,
    "team": "Inter",
    "season": "2025-26",
    "year": 2025,
    "kit": "1",
    "brand": "Nike",
    "cats": [
      "Clubes"
    ],
    "sleeve": "corta",
    "tag": "Nuevo",
    "kw": "internazionale nerazzurri milan"
  },
  {
    "id": "italia-adidas-2023-24",
    "name": "Italia Adidas 2023/24",
    "price": 60000,
    "team": "Italia",
    "season": "2023-24",
    "year": 2023,
    "kit": "1",
    "brand": "Adidas",
    "cats": [
      "Selecciones"
    ],
    "sleeve": "corta",
    "kw": "azzurra figc"
  },
  {
    "id": "juventus-2025-26",
    "name": "Juventus Adidas 2025/26 (3ª equipación)",
    "price": 60000,
    "team": "Juventus",
    "season": "2025-26",
    "year": 2025,
    "kit": "3",
    "brand": "Adidas",
    "cats": [
      "Clubes"
    ],
    "sleeve": "corta",
    "tag": "Nuevo",
    "kw": "juve bianconeri turin negra",
    "look": "Tercera equipación de Juventus en negro, con estampado tono sobre tono de hojas y racimos de uva, vivos color crema y un caballo en el pecho."
  },
  {
    "id": "juventus-kappa-1995-96-larga",
    "name": "Juventus Kappa 1995/96 manga larga (2ª equipación)",
    "price": 60000,
    "team": "Juventus",
    "season": "1995-96",
    "year": 1995,
    "kit": "2",
    "brand": "Kappa",
    "cats": [
      "Retro",
      "Clubes"
    ],
    "sleeve": "larga",
    "kw": "juve bianconeri sony azul"
  },
  {
    "id": "juventus-kappa-1997-98-corta",
    "name": "Juventus Kappa 1997/98 (2ª equipación)",
    "price": 60000,
    "team": "Juventus",
    "season": "1997-98",
    "year": 1997,
    "kit": "2",
    "brand": "Kappa",
    "cats": [
      "Retro",
      "Clubes"
    ],
    "sleeve": "corta",
    "kw": "juve bianconeri sony minidisc azul"
  },
  {
    "id": "napoli-2024-25",
    "name": "Napoli EA7 2024/25",
    "price": 60000,
    "team": "Napoli",
    "season": "2024-25",
    "year": 2024,
    "kit": "1",
    "brand": "EA7",
    "cats": [
      "Clubes"
    ],
    "sleeve": "corta",
    "kw": "partenopei msc"
  },
  {
    "id": "napoli-nr-1985-86",
    "name": "Napoli NR 1985/86 manga larga",
    "price": 60000,
    "team": "Napoli",
    "season": "1985-86",
    "year": 1985,
    "kit": "1",
    "brand": "NR",
    "cats": [
      "Retro",
      "Clubes"
    ],
    "sleeve": "larga",
    "kw": "maradona partenopei buitoni"
  },
  {
    "id": "paris-saint-germain-2003-04",
    "name": "Paris Saint-Germain Nike 2003/04",
    "price": 60000,
    "team": "Paris Saint-Germain",
    "season": "2003-04",
    "year": 2003,
    "kit": "1",
    "brand": "Nike",
    "cats": [
      "Retro",
      "Clubes"
    ],
    "sleeve": "corta",
    "kw": "psg paris thomson"
  },
  {
    "id": "paris-saint-germain-2024-25",
    "name": "Paris Saint-Germain Nike 2024/25 (2ª equipación)",
    "price": 60000,
    "team": "Paris Saint-Germain",
    "season": "2024-25",
    "year": 2024,
    "kit": "2",
    "brand": "Nike",
    "cats": [
      "Clubes"
    ],
    "sleeve": "corta",
    "kw": "psg paris qatar blanca"
  },
  {
    "id": "real-madrid-2025-26",
    "name": "Real Madrid Adidas 2025/26",
    "price": 60000,
    "team": "Real Madrid",
    "season": "2025-26",
    "year": 2025,
    "kit": "1",
    "brand": "Adidas",
    "cats": [
      "Clubes"
    ],
    "sleeve": "corta",
    "tag": "Nuevo",
    "kw": "merengue blancos bernabeu"
  },
  {
    "id": "real-madrid-kelme-1997-98",
    "name": "Real Madrid Kelme 1997/98",
    "price": 60000,
    "team": "Real Madrid",
    "season": "1997-98",
    "year": 1997,
    "kit": "1",
    "brand": "Kelme",
    "cats": [
      "Retro",
      "Clubes"
    ],
    "sleeve": "corta",
    "kw": "merengue blancos teka bernabeu"
  },
  {
    "id": "river-plate-2025-26",
    "name": "River Plate Adidas 2025/26 (3ª equipación)",
    "price": 60000,
    "team": "River Plate",
    "season": "2025-26",
    "year": 2025,
    "kit": "3",
    "brand": "Adidas",
    "cats": [
      "Clubes"
    ],
    "sleeve": "corta",
    "tag": "Nuevo",
    "kw": "millonario monumental banda negra roja"
  },
  {
    "id": "schalke-04-2011-12",
    "name": "Schalke 04 Adidas 2011/12",
    "price": 60000,
    "team": "Schalke 04",
    "season": "2011-12",
    "year": 2011,
    "kit": "1",
    "brand": "Adidas",
    "cats": [
      "Retro",
      "Clubes"
    ],
    "sleeve": "corta",
    "kw": "knappen gelsenkirchen gazprom"
  },
  {
    "id": "bayern-munchen-2026-27",
    "price": 60000,
    "name": "Bayern Múnich Adidas 2026/27",
    "team": "Bayern Múnich",
    "season": "2026-27",
    "year": 2026,
    "kit": "1",
    "brand": "Adidas",
    "cats": [
      "Clubes"
    ],
    "sleeve": "corta",
    "tag": "Nuevo",
    "kw": "bayern munich munchen fc bayern alemania telekom allianz bundesliga",
    "look": "Camiseta de local del Bayern Múnich 2026/27, roja con rayas verticales tono sobre tono y vivos blancos y dorados. Lleva la T de Telekom en el pecho."
  },
  {
    "id": "manchester-city-umbro-2012-13",
    "price": 60000,
    "name": "Manchester City Umbro 2012/13 (2ª equipación)",
    "team": "Manchester City",
    "season": "2012-13",
    "year": 2012,
    "kit": "2",
    "brand": "Umbro",
    "cats": [
      "Retro",
      "Clubes"
    ],
    "sleeve": "corta",
    "kw": "man city mcfc citizens etihad premier league inglaterra",
    "look": "Camiseta de visitante del Manchester City 2012/13, bordó con vivos en cuello en V y sponsor Etihad Airways en dorado."
  },
  {
    "id": "borussia-dortmund-2026-27",
    "price": 60000,
    "name": "Borussia Dortmund Puma 2026/27",
    "team": "Borussia Dortmund",
    "season": "2026-27",
    "year": 2026,
    "kit": "1",
    "brand": "Puma",
    "cats": [
      "Clubes"
    ],
    "sleeve": "corta",
    "tag": "Nuevo",
    "kw": "bvb dortmund vodafone polestar alemania bundesliga",
    "look": "Camiseta de local del Borussia Dortmund 2026/27, amarilla con estampado tonal y cuello redondo blanco y negro. Sponsor Vodafone en el pecho."
  },
  {
    "id": "juventus-2025-26-local",
    "price": 60000,
    "name": "Juventus Adidas 2025/26",
    "team": "Juventus",
    "season": "2025-26",
    "year": 2025,
    "kit": "1",
    "brand": "Adidas",
    "cats": [
      "Clubes"
    ],
    "sleeve": "corta",
    "tag": "Nuevo",
    "kw": "juve vecchia signora italia serie a bianconeri",
    "look": "Camiseta de local de la Juventus 2025/26, con franjas verticales blancas y negras y detalles en rosa en el escudo, el logo y las tres tiras."
  },
  {
    "id": "liverpool-2026-27",
    "price": 60000,
    "name": "Liverpool Adidas 2026/27 manga larga",
    "team": "Liverpool",
    "season": "2026-27",
    "year": 2026,
    "kit": "1",
    "brand": "Adidas",
    "cats": [
      "Clubes"
    ],
    "sleeve": "larga",
    "tag": "Nuevo",
    "kw": "lfc reds anfield premier league inglaterra standard chartered",
    "look": "Camiseta de local del Liverpool 2026/27, manga larga roja con estampado de líneas y triángulos blancos y las tres tiras en hombros y mangas."
  },
  {
    "id": "monaco-2026-27",
    "price": 60000,
    "name": "AS Monaco Kappa 2026/27",
    "team": "AS Monaco",
    "season": "2026-27",
    "year": 2026,
    "kit": "1",
    "brand": "Kappa",
    "cats": [
      "Clubes"
    ],
    "sleeve": "corta",
    "tag": "Nuevo",
    "kw": "monaco mónaco asm ligue 1 francia apm",
    "look": "Camiseta de local del AS Monaco 2026/27, con la clásica diagonal roja y blanca, cuello polo y sponsor apm Monaco."
  },
  {
    "id": "real-madrid-2026-27",
    "price": 60000,
    "name": "Real Madrid Adidas 2026/27",
    "team": "Real Madrid",
    "season": "2026-27",
    "year": 2026,
    "kit": "1",
    "brand": "Adidas",
    "cats": [
      "Clubes"
    ],
    "sleeve": "corta",
    "tag": "Nuevo",
    "kw": "madrid merengues blancos españa la liga emirates hp",
    "look": "Camiseta de local del Real Madrid 2026/27, blanca con tres tiras rojas y puños y cuello en azul oscuro. Sponsor Emirates en el pecho."
  },
  {
    "id": "river-plate-tricolor-larga-2026-27",
    "price": 60000,
    "name": "River Plate Adidas 2026/27 manga larga (Tricolor)",
    "team": "River Plate",
    "season": "2026-27",
    "year": 2026,
    "kit": "E",
    "brand": "Adidas",
    "edition": "Tricolor",
    "cats": [
      "Clubes",
      "Ediciones especiales"
    ],
    "sleeve": "larga",
    "tag": "Nuevo",
    "kw": "river millonarios banda roja argentina betano assist card",
    "look": "Camiseta edición Tricolor de River Plate 2026/27, manga larga con franjas verticales rojas, blancas y negras y el trébol de Adidas."
  },
  {
    "id": "manchester-united-adidas-1990-92",
    "price": 60000,
    "name": "Manchester United Adidas 1990/92 (2ª equipación)",
    "team": "Manchester United",
    "season": "1990-92",
    "year": 1990,
    "kit": "2",
    "brand": "Adidas",
    "cats": [
      "Retro",
      "Clubes"
    ],
    "sleeve": "corta",
    "kw": "man united red devils old trafford premier league inglaterra sharp",
    "look": "Camiseta de visitante del Manchester United 1990/92, blanca con estampado azul en diagonal, tres tiras y sponsor Sharp en rojo."
  },
  {
    "id": "manchester-united-2026-27",
    "price": 60000,
    "name": "Manchester United Adidas 2026/27",
    "team": "Manchester United",
    "season": "2026-27",
    "year": 2026,
    "kit": "1",
    "brand": "Adidas",
    "cats": [
      "Clubes"
    ],
    "sleeve": "corta",
    "tag": "Nuevo",
    "kw": "man united red devils old trafford premier league inglaterra snapdragon",
    "look": "Camiseta de local del Manchester United 2026/27, roja con cuello polo blanco y sponsor Snapdragon en el pecho."
  }
];

module.exports = { PRODUCTS };
