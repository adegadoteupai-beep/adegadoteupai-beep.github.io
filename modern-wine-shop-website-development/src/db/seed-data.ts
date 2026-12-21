import type { SeedCategory, SeedProduct } from "./seed-types";

export const SEED_CATEGORIES: SeedCategory[] = [
  {
    "name": "Vinho tinto",
    "slug": "vinho-tinto",
    "sortOrder": 0
  },
  {
    "name": "Vinho branco",
    "slug": "vinho-branco",
    "sortOrder": 1
  },
  {
    "name": "Vinho Rosé",
    "slug": "vinho-rose",
    "sortOrder": 2
  },
  {
    "name": "Espumante",
    "slug": "espumante",
    "sortOrder": 3
  },
  {
    "name": "Vinho do Porto",
    "slug": "vinho-do-porto",
    "sortOrder": 4
  },
  {
    "name": "Moscatel",
    "slug": "moscatel",
    "sortOrder": 5
  },
  {
    "name": "Bags",
    "slug": "bags",
    "sortOrder": 6
  },
  {
    "name": "Cerveja",
    "slug": "cerveja",
    "sortOrder": 7
  },
  {
    "name": "Queijo de cabra",
    "slug": "queijo-de-cabra",
    "sortOrder": 8
  },
  {
    "name": "Queijo de ovelha",
    "slug": "queijo-de-ovelha",
    "sortOrder": 9
  },
  {
    "name": "Queijo de vaca",
    "slug": "queijo-de-vaca",
    "sortOrder": 10
  },
  {
    "name": "Derivados do leite",
    "slug": "derivados-do-leite",
    "sortOrder": 11
  },
  {
    "name": "Congelados",
    "slug": "congelados",
    "sortOrder": 12
  },
  {
    "name": "Azeite",
    "slug": "azeite",
    "sortOrder": 13
  },
  {
    "name": "Enlatados",
    "slug": "enlatados",
    "sortOrder": 14
  },
  {
    "name": "Enfrascados",
    "slug": "enfrascados",
    "sortOrder": 15
  },
  {
    "name": "Defumados",
    "slug": "defumados",
    "sortOrder": 16
  },
  {
    "name": "Cachaça",
    "slug": "cachaca",
    "sortOrder": 17
  },
  {
    "name": "Mel",
    "slug": "mel",
    "sortOrder": 18
  },
  {
    "name": "Água",
    "slug": "agua",
    "sortOrder": 19
  },
  {
    "name": "Ovos",
    "slug": "ovos",
    "sortOrder": 20
  },
  {
    "name": "Doces",
    "slug": "doces",
    "sortOrder": 21
  },
  {
    "name": "Licor",
    "slug": "licor",
    "sortOrder": 22
  },
  {
    "name": "Macarrão",
    "slug": "macarrao",
    "sortOrder": 23
  }
];

export const SEED_PRODUCTS: SeedProduct[] = [
  {
    "slug": "queijo-feta",
    "title": "Queijo feta",
    "description": "Feta\nDe origem grega, o queijo feta tem como característica a sua cor branca, o sabor fresco e salgadinho. \nÓtimo para acompanhar saladas e pratos mediterrâneos. \n300g",
    "category": "Queijo de cabra",
    "priceCents": 3000,
    "wholesaleCents": 2690,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F07630yySDJcM7ZjVaMKR%2F17682301948110.jpg?alt=media&token=831aa5e5-327a-40e8-9e92-f49355be1c74",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F07630yySDJcM7ZjVaMKR%2F17682301948110.jpg?alt=media&token=831aa5e5-327a-40e8-9e92-f49355be1c74"
    ],
    "featured": true,
    "badge": "Seleção do Pai"
  },
  {
    "slug": "queijo-minas-frescal-sem-sal",
    "title": "Queijo minas frescal sem sal",
    "description": "Minas Frescal sem sal\nNosso premiado queijo frescal, é tão fresquinho que carrega o gosto da roça! \n500g",
    "category": "Queijo de vaca",
    "priceCents": 2300,
    "wholesaleCents": 1850,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F08fJs2Ejd9BWCjtPiU2k%2F17682299955450.jpg?alt=media&token=b8c85ed1-1923-4975-a1ac-a7d7879ed756",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F08fJs2Ejd9BWCjtPiU2k%2F17682299955450.jpg?alt=media&token=b8c85ed1-1923-4975-a1ac-a7d7879ed756"
    ],
    "featured": false,
    "badge": "Mais pedido"
  },
  {
    "slug": "pinta-negra-reserva",
    "title": "Pinta Negra Reserva",
    "description": "Tipo: Vinho tinto seco\n\nVinho tinto português elaborado a partir de um blend de uvas. Apresenta aromas de frutas maduras, especiarias e leve toque tostado. Em boca é equilibrado, macio e estruturado, com final agradável.\n\nHarmoniza com carnes vermelhas, massas e pratos de média intensidade.",
    "category": "Vinho tinto",
    "priceCents": 5800,
    "wholesaleCents": 5100,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F092exlzMKwvyYSjOeOZw%2F17684068581330.jpg?alt=media&token=d671723c-a254-4403-a6d3-8dd5e33e97b0",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F092exlzMKwvyYSjOeOZw%2F17684068581330.jpg?alt=media&token=d671723c-a254-4403-a6d3-8dd5e33e97b0"
    ],
    "featured": true,
    "badge": "Seleção do Pai"
  },
  {
    "slug": "adega-de-penalva-dao-colheita",
    "title": "Adega de Penalva Dão - colheita",
    "description": "Vinho tinto seco\nVinho tinto português da região do Dão, com coloração rubi brilhante e aromas de frutas vermelhas maduras, com notas florais sutis. Em boca é equilibrado, fresco e macio, com final harmonioso.\n\nHarmoniza com carnes brancas, massas leves, pratos tradicionais portugueses e queijos semicurados.",
    "category": "Vinho tinto",
    "priceCents": 4100,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F0CX2932DYUSZgS2dnbCT%2F17690028176620.jpg?alt=media&token=b9202b3a-5a68-404e-bd4f-1a4e1fcb2613",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F0CX2932DYUSZgS2dnbCT%2F17690028176620.jpg?alt=media&token=b9202b3a-5a68-404e-bd4f-1a4e1fcb2613"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "azeite-mondegao-lata",
    "title": "Azeite Mondegão lata",
    "description": "Lata com 500ml",
    "category": "Azeite",
    "priceCents": 4400,
    "wholesaleCents": 3999,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F0gxD26nZr8r66rWbH036%2F17682375145700.jpg?alt=media&token=65f34cbd-aa7d-4879-9ae6-724f2bf68394",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F0gxD26nZr8r66rWbH036%2F17682375145700.jpg?alt=media&token=65f34cbd-aa7d-4879-9ae6-724f2bf68394"
    ],
    "featured": true,
    "badge": "Seleção do Pai"
  },
  {
    "slug": "1000-milenio-doc-dao",
    "title": "1000 Milenio DOC DÃO",
    "description": "Vinho tinto seco\nVinho tinto português da região do Dão, elaborado com Touriga Nacional e Alfrocheiro. Apresenta coloração rubi intensa e aromas elegantes de frutas vermelhas maduras, com notas florais e sutis especiarias. Em boca é equilibrado, fresco e macio, com boa acidez e final harmonioso.\n\nHarmoniza com carnes grelhadas, massas, pratos da culinária portuguesa e queijos semicurados.",
    "category": "Vinho tinto",
    "priceCents": 4600,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F0ry0KBPRQGCpaFzFRLTb%2F17690019460410.jpg?alt=media&token=1fb59c3b-d477-43f6-b37a-f274f8fd94fb",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F0ry0KBPRQGCpaFzFRLTb%2F17690019460410.jpg?alt=media&token=1fb59c3b-d477-43f6-b37a-f274f8fd94fb"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "bolinho-de-bacalhau-500g",
    "title": "Bolinho de bacalhau 500g",
    "description": "",
    "category": "Congelados",
    "priceCents": 3200,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F0zsromI0FkbouuXd5tBF%2F17961421136332460.jpg?alt=media&token=9e5a63e9-0868-435d-bb27-be25348af98b",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F0zsromI0FkbouuXd5tBF%2F17961421136332460.jpg?alt=media&token=9e5a63e9-0868-435d-bb27-be25348af98b"
    ],
    "featured": true,
    "badge": "Seleção do Pai"
  },
  {
    "slug": "doce-doce-de-leite",
    "title": "Doce doce de leite",
    "description": "Aprox 610g",
    "category": "Doces",
    "priceCents": 3290,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F19Dmwa4rMBeTF9tmWVv5%2F17823900178320.jpg?alt=media&token=72879e6a-43b3-4b84-8153-888e8bfb14ec",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F19Dmwa4rMBeTF9tmWVv5%2F17823900178320.jpg?alt=media&token=72879e6a-43b3-4b84-8153-888e8bfb14ec"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "cabeca-de-burro-reserva-2018",
    "title": "Cabeça de Burro reserva 2018",
    "description": "Tipo: Vinho tinto seco\n\nVinho tinto português da região do Douro, safra 2018, elaborado no estilo Reserva. Apresenta coloração rubi profunda e aromas de frutas vermelhas e negras maduras, com notas de especiarias e leve toque de madeira. Em boca é estruturado, equilibrado e macio, com taninos bem integrados e final persistente. Um tinto intenso e elegante, típico do Douro.\n\nHarmoniza com carnes vermelhas, pratos assados, massas com molhos intensos e queijos curados.",
    "category": "Vinho tinto",
    "priceCents": 12900,
    "wholesaleCents": 12800,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F1CuvdcqqXgwbvwt8NW4c%2F17683949648710.jpg?alt=media&token=11c31640-0b42-477f-9dbb-52cccbad895b",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F1CuvdcqqXgwbvwt8NW4c%2F17683949648710.jpg?alt=media&token=11c31640-0b42-477f-9dbb-52cccbad895b"
    ],
    "featured": true,
    "badge": "Seleção do Pai"
  },
  {
    "slug": "manteiga-artesanal",
    "title": "Manteiga artesanal",
    "description": "Essa manteiga é produzida da maneira antiga, batida de forma totalmente artesanal e sem conservantes, corantes e nenhum aditivo. É somente a nata do leite batida e sal, daí vai até chegar no ponto certo da manteiga. Vale ressaltar que esse é um produto 100% cru, não há processo de aquecimento em momento algum. Manteiga 100% natural e pura. Seu sabor é intenso e sua textura é bem cremosa. Possui sal na medida certa sendo muito agradável ao sabor.",
    "category": "Derivados do leite",
    "priceCents": 1650,
    "wholesaleCents": 1450,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F1WwhVznEjzOJXkSI32It%2F17682320712180.jpg?alt=media&token=5e1242d5-5b74-48ba-916b-313b411e3fb5",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F1WwhVznEjzOJXkSI32It%2F17682320712180.jpg?alt=media&token=5e1242d5-5b74-48ba-916b-313b411e3fb5"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "licor-de-ginja-1l",
    "title": "Licor de ginja 1l",
    "description": "",
    "category": "Licor",
    "priceCents": 8700,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F1tEXOaHx5VEgXNOyQWWC%2F17900847191560.jpg?alt=media&token=74191804-ee01-4e07-b88e-f7205c2a8f1d",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F1tEXOaHx5VEgXNOyQWWC%2F17900847191560.jpg?alt=media&token=74191804-ee01-4e07-b88e-f7205c2a8f1d"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "mel-800g-duarte",
    "title": "Mel 800g Duarte",
    "description": "",
    "category": "Mel",
    "priceCents": 7000,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F2SDYojvta34viEu1cCbf%2F17737558340450.jpg?alt=media&token=b9614f7a-9327-4dba-be14-f5e9ff18c35d",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F2SDYojvta34viEu1cCbf%2F17737558340450.jpg?alt=media&token=b9614f7a-9327-4dba-be14-f5e9ff18c35d"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "catena-zapata-malbec-argentino",
    "title": "Catena Zapata Malbec Argentino",
    "description": "2022",
    "category": "Vinho tinto",
    "priceCents": 41600,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F2YKFqsy9OMV6ssTA2URY%2F17773946278680.jpg?alt=media&token=f4b7f786-4512-417b-b3bf-d3189526a30a",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F2YKFqsy9OMV6ssTA2URY%2F17773946278680.jpg?alt=media&token=f4b7f786-4512-417b-b3bf-d3189526a30a"
    ],
    "featured": true,
    "badge": "Seleção do Pai"
  },
  {
    "slug": "azeite-mondegao-bombona",
    "title": "Azeite Mondegão bombona",
    "description": "Bombona 5l",
    "category": "Azeite",
    "priceCents": 36600,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F30pgVv85zxNj9m7IZjpy%2F17682376401260.jpg?alt=media&token=3a347766-370e-4ca8-ac33-a1a72d0cbad9",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F30pgVv85zxNj9m7IZjpy%2F17682376401260.jpg?alt=media&token=3a347766-370e-4ca8-ac33-a1a72d0cbad9"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "periquita-2023",
    "title": "Periquita 2023",
    "description": "Vinho tinto seco\nVinho tinto português elaborado a partir de castas tradicionais. Apresenta coloração rubi brilhante e aromas de frutas vermelhas maduras, com notas suaves de especiarias. Em boca é leve a médio corpo, equilibrado, macio e fácil de beber.\n\nHarmoniza com carnes grelhadas, massas leves, pizzas e queijos semicurados.",
    "category": "Vinho tinto",
    "priceCents": 6300,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F3KEKaFyxe4xRamLml2gt%2F17690010000130.jpg?alt=media&token=0fa8746a-f80f-4b1e-a2e1-90f9de06f805",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F3KEKaFyxe4xRamLml2gt%2F17690010000130.jpg?alt=media&token=0fa8746a-f80f-4b1e-a2e1-90f9de06f805"
    ],
    "featured": false,
    "badge": "Mais pedido"
  },
  {
    "slug": "atum-solido-em-azeite",
    "title": "Atum solido em azeite",
    "description": "",
    "category": "Enlatados",
    "priceCents": 2250,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F4K8lHF2A0HNzCLDA7E5r%2F17728042374710.jpg?alt=media&token=c218ae84-456a-4ac5-ac9f-177fcaac9e7d",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F4K8lHF2A0HNzCLDA7E5r%2F17728042374710.jpg?alt=media&token=c218ae84-456a-4ac5-ac9f-177fcaac9e7d"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "queijo-de-cabra-curado-cremoso",
    "title": "Queijo de cabra curado cremoso",
    "description": "Queijo de Cabra Curado de Massa Cremosa\nInspirado nos queijos Portugueses da Serra da Estrela e feito especialmente com queijo de cabra, é levemente amarelado com massa cremosa e muito sabor. Perfeito para comer como queijo de mesa acompanhado de pães e torradas.\n250g",
    "category": "Queijo de cabra",
    "priceCents": 2400,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F4U0AxZqPXKuB98s4nAKc%2F17682302943430.jpg?alt=media&token=74b9bc95-caa5-4203-9e6a-e9de164823d2",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F4U0AxZqPXKuB98s4nAKc%2F17682302943430.jpg?alt=media&token=74b9bc95-caa5-4203-9e6a-e9de164823d2"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "vista-alegre-moscatel",
    "title": "Vista Alegre Moscatel",
    "description": "Tipo: Vinho licoroso doce\n\nVinho licoroso português elaborado com uvas Moscatel. Apresenta coloração âmbar e aromas intensos de frutas secas, mel e notas florais. Em boca é doce, macio e equilibrado, com final longo e aromático.\n\nHarmoniza com sobremesas, queijos intensos, doces à base de ovos ou pode ser apreciado sozinho.",
    "category": "Moscatel",
    "priceCents": 6100,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F4YYrb0sF09yGh4IzueWQ%2F17690039470070.jpg?alt=media&token=1f51263a-ed87-4195-8da1-78f7014aa41d",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F4YYrb0sF09yGh4IzueWQ%2F17690039470070.jpg?alt=media&token=1f51263a-ed87-4195-8da1-78f7014aa41d"
    ],
    "featured": true,
    "badge": "Seleção do Pai"
  },
  {
    "slug": "queijos-3-leites",
    "title": "Queijos 3 leites",
    "description": "",
    "category": "Queijo de cabra",
    "priceCents": 1900,
    "wholesaleCents": 1690,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F52WyQp2F35c9e7YF5kQN%2F17858648122350.jpg?alt=media&token=8cb3264d-7d99-408c-ac68-b619e9b12ffd",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F52WyQp2F35c9e7YF5kQN%2F17858648122350.jpg?alt=media&token=8cb3264d-7d99-408c-ac68-b619e9b12ffd",
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F52WyQp2F35c9e7YF5kQN%2F17858648499100.jpg?alt=media&token=1fa614fa-4933-4e1c-aaff-f745dcf2dd7e"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "meia-palavra",
    "title": "Meia Palavra",
    "description": "",
    "category": "Vinho tinto",
    "priceCents": 3800,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F5BFi0VuIVKjo5yeHshPM%2F17748931375100.jpg?alt=media&token=5d2c064e-50ed-4569-b812-a85e7a68e23a",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F5BFi0VuIVKjo5yeHshPM%2F17748931375100.jpg?alt=media&token=5d2c064e-50ed-4569-b812-a85e7a68e23a"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "adega-coop-ponte-da-barca-branco",
    "title": "Adega Coop Ponte da Barca Branco",
    "description": "Tipo: Vinho branco seco\n\nVinho branco português da região dos Vinhos Verdes, classificado como Vinho Verde DOC. Apresenta coloração amarelo-palha e aromas frescos de frutas cítricas e notas leves florais. Em boca é leve, refrescante e equilibrado, com boa acidez e final limpo. Um vinho jovem, versátil e fácil de beber.\n\nHarmoniza com peixes, frutos do mar, saladas, pratos leves e aperitivos.",
    "category": "Vinho branco",
    "priceCents": 4000,
    "wholesaleCents": 3500,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F5RabfoW1MuCXkFbvWO0D%2F17683930196680.jpg?alt=media&token=8e02e9ae-fe59-48aa-b47b-9330368e8285",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F5RabfoW1MuCXkFbvWO0D%2F17683930196680.jpg?alt=media&token=8e02e9ae-fe59-48aa-b47b-9330368e8285"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "encostas-de-estremoz-reserva-2014",
    "title": "Encostas de Estremoz Reserva 2014",
    "description": "Tipo: Vinho tinto seco\n\nVinho tinto português da região do Alentejo, classificado como Vinho Regional Alentejano. Apresenta coloração rubi profunda e aromas de frutas maduras, com notas de especiarias e leve toque de madeira. Em boca é encorpado, equilibrado e macio, com taninos presentes e final persistente. Um vinho estruturado, indicado para quem aprecia tintos mais intensos.\n\nHarmoniza com carnes vermelhas, pratos assados, carnes de caça e queijos curados.",
    "category": "Vinho tinto",
    "priceCents": 16800,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F5ta46WDrFePS9jkaPq8Z%2F17683924410390.jpg?alt=media&token=04cae787-aa1d-4a21-b0cf-b1f8b18d818f",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F5ta46WDrFePS9jkaPq8Z%2F17683924410390.jpg?alt=media&token=04cae787-aa1d-4a21-b0cf-b1f8b18d818f"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "bolinho-de-bacalhau",
    "title": "Bolinho de bacalhau",
    "description": "Aproximadamete 260g",
    "category": "Congelados",
    "priceCents": 3000,
    "wholesaleCents": 2990,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F64WwUHF9Aa9OlaW35asp%2F17779244250720.jpg?alt=media&token=04b504a3-0bdd-4d95-8320-6f66d66ec099",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F64WwUHF9Aa9OlaW35asp%2F17779244250720.jpg?alt=media&token=04b504a3-0bdd-4d95-8320-6f66d66ec099"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "adega-coop-ponte-da-barca-alvarinho-reserva",
    "title": "Adega Coop Ponte da Barca Alvarinho Reserva",
    "description": "Tipo: Vinho branco seco\n\nVinho branco português da região dos Vinhos Verdes, classificado como Vinho Verde DOC, elaborado com a uva Alvarinho. Apresenta coloração amarelo-palha com reflexos dourados e aromas mais intensos de frutas cítricas, frutas de caroço e notas florais. Em boca é estruturado, fresco e equilibrado, com boa acidez, volume em boca e final persistente. Um branco mais complexo e elegante dentro do perfil dos Vinhos Verdes.\n\nHarmoniza com peixes, frutos do mar, bacalhau, carnes brancas e pratos mais elaborados.",
    "category": "Vinho branco",
    "priceCents": 10500,
    "wholesaleCents": 9500,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F6Xo61YkLL9PjJ006JWgL%2F17683953263350.jpg?alt=media&token=8f1fac1d-3e6a-4275-8c54-94b2276eb977",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F6Xo61YkLL9PjJ006JWgL%2F17683953263350.jpg?alt=media&token=8f1fac1d-3e6a-4275-8c54-94b2276eb977"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "bramare-luan-de-cuyo",
    "title": "Bramare Luan de Cuyo",
    "description": "Malbec 2021",
    "category": "Vinho tinto",
    "priceCents": 29000,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F6bsul92sCZZLYUzRi0RK%2F17774650257940.jpg?alt=media&token=6e881c07-577f-4889-abd7-56da7fae8a19",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F6bsul92sCZZLYUzRi0RK%2F17774650257940.jpg?alt=media&token=6e881c07-577f-4889-abd7-56da7fae8a19"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "talharim-de-manjericao-300g",
    "title": "Talharim de manjericao 300g",
    "description": "",
    "category": "Macarrão",
    "priceCents": 1100,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F6rG3SXYiBSZhMgApMMaZ%2F17944908837020100.jpg?alt=media&token=5b609f12-5243-4198-834a-55740f526080",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F6rG3SXYiBSZhMgApMMaZ%2F17944908837020100.jpg?alt=media&token=5b609f12-5243-4198-834a-55740f526080"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "moscatel-de-setubal-horacio-simoes",
    "title": "Moscatel de Setúbal Horacio simoes",
    "description": "",
    "category": "Moscatel",
    "priceCents": 6500,
    "wholesaleCents": 6000,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F7Wnr3ubYseTHQFO9HP1K%2F17861314367190.jpg?alt=media&token=c0e4a2b1-f0d4-4756-b6b1-77c855e095ce",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F7Wnr3ubYseTHQFO9HP1K%2F17861314367190.jpg?alt=media&token=c0e4a2b1-f0d4-4756-b6b1-77c855e095ce"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "mel-330g-duarte",
    "title": "Mel 330g Duarte",
    "description": "",
    "category": "Mel",
    "priceCents": 2800,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F8bmQPHwVV3yn6gL9m2Ew%2F17737556947370.jpg?alt=media&token=98ec88e9-4c2a-4bb2-bb30-e1fdc7afb1f3",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F8bmQPHwVV3yn6gL9m2Ew%2F17737556947370.jpg?alt=media&token=98ec88e9-4c2a-4bb2-bb30-e1fdc7afb1f3"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "cachaca-luxo",
    "title": "Cachaça luxo",
    "description": "Cachaça mineira de alambique",
    "category": "Cachaça",
    "priceCents": 4200,
    "wholesaleCents": 4100,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F95OMYLsgVddjK9FhcU00%2F17720285910100.jpg?alt=media&token=630134b3-c90b-4d1e-a0f4-d27792f6db88",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F95OMYLsgVddjK9FhcU00%2F17720285910100.jpg?alt=media&token=630134b3-c90b-4d1e-a0f4-d27792f6db88"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "joelho-de-porco-defumado",
    "title": "Joelho de porco defumado",
    "description": "",
    "category": "Defumados",
    "priceCents": 10100,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F9AwpDDTnBILsc8iC8vGO%2F17692549574240.jpg?alt=media&token=8a524170-c40c-414a-a2f5-1cebde655b08",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F9AwpDDTnBILsc8iC8vGO%2F17692549574240.jpg?alt=media&token=8a524170-c40c-414a-a2f5-1cebde655b08"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "grana-padano",
    "title": "Grana Padano",
    "description": "Grana Padano\nCom 24 meses de maturação, é um queijo intenso onde é possível perceber os grânulos de sal formados pelo tempo. \nPara aqueles que gostam de sabor, o nosso grana é especial. \nIdeal para uso culinário.\n250g",
    "category": "Queijo de vaca",
    "priceCents": 1700,
    "wholesaleCents": 1550,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F9VDQ0bh38M0uB6kFvo0l%2F17682291406110.jpg?alt=media&token=4bd3584a-7c77-4b3f-bda1-ab2c64dae0ed",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F9VDQ0bh38M0uB6kFvo0l%2F17682291406110.jpg?alt=media&token=4bd3584a-7c77-4b3f-bda1-ab2c64dae0ed"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "judas-malbec-2021",
    "title": "Judas malbec 2021",
    "description": "",
    "category": "Vinho tinto",
    "priceCents": 39600,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F9tOM2JWTePNtOuwuMN5A%2F17773944820010.jpg?alt=media&token=81a6587a-c4b8-4a8d-81a1-4f8c0ae1a333",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F9tOM2JWTePNtOuwuMN5A%2F17773944820010.jpg?alt=media&token=81a6587a-c4b8-4a8d-81a1-4f8c0ae1a333"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "espumante-gatao",
    "title": "Espumante Gatao",
    "description": "",
    "category": "Espumante",
    "priceCents": 6000,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F9y4UQAeHZkAzikdD2oXj%2F17760907470310.jpg?alt=media&token=18b60b8e-40b3-43b0-95e1-66cd4058bb1e",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F9y4UQAeHZkAzikdD2oXj%2F17760907470310.jpg?alt=media&token=18b60b8e-40b3-43b0-95e1-66cd4058bb1e"
    ],
    "featured": true,
    "badge": "Seleção do Pai"
  },
  {
    "slug": "mateus-rose",
    "title": "Mateus Rose",
    "description": "Tipo: Vinho rosé meio seco\n\nClássico rosé português, leve e refrescante. Apresenta coloração rosada vibrante e aromas delicados de frutas vermelhas, com toque floral. Em boca é fresco, equilibrado e fácil de beber, com final suave.\n\nHarmoniza com saladas, petiscos, massas leves, frutos do mar e momentos descontraídos.",
    "category": "Vinho Rose",
    "priceCents": 5000,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F9yAhCM8yilBy2M28FbBm%2F17684065351840.jpg?alt=media&token=a143d7e0-cd8d-4113-ad54-89b6bb4bd2f6",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2F9yAhCM8yilBy2M28FbBm%2F17684065351840.jpg?alt=media&token=a143d7e0-cd8d-4113-ad54-89b6bb4bd2f6"
    ],
    "featured": true,
    "badge": "Seleção do Pai"
  },
  {
    "slug": "biscoito",
    "title": "Biscoito",
    "description": "",
    "category": "Doces",
    "priceCents": 790,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FAIbT8M7HZ2s0aKKeZ0vv%2F17855972643900.jpg?alt=media&token=9ee547d7-5e7f-4ab4-93ae-dba223b6e8b6",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FAIbT8M7HZ2s0aKKeZ0vv%2F17855972643900.jpg?alt=media&token=9ee547d7-5e7f-4ab4-93ae-dba223b6e8b6"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "cebola-caramelizada",
    "title": "Cebola caramelizada",
    "description": "",
    "category": "Enfrascados",
    "priceCents": 2700,
    "wholesaleCents": 2490,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FAheON1Dtu0XThgl5acSg%2F17858598395070.jpg?alt=media&token=c6d036a7-15b1-41f4-a48c-120d269d6c2f",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FAheON1Dtu0XThgl5acSg%2F17858598395070.jpg?alt=media&token=c6d036a7-15b1-41f4-a48c-120d269d6c2f",
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FAheON1Dtu0XThgl5acSg%2F17858598395251.jpg?alt=media&token=8d8f5c3b-502b-4e5f-9138-411afe9cb62d"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "kit-3-queijos-ovelha-cabra-e-misto",
    "title": "Kit 3 queijos (ovelha cabra e misto)",
    "description": "",
    "category": "Queijo de cabra",
    "priceCents": 7000,
    "wholesaleCents": 6490,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FApav9Nt2xffNim2QFjau%2F17858646950130.jpg?alt=media&token=f2cc3378-b3d9-4445-bf5f-b83e8825ba4e",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FApav9Nt2xffNim2QFjau%2F17858646950130.jpg?alt=media&token=f2cc3378-b3d9-4445-bf5f-b83e8825ba4e",
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FApav9Nt2xffNim2QFjau%2F17858647753230.jpg?alt=media&token=5ae651c4-cfdb-4b1c-a703-572c14f93f43"
    ],
    "featured": true,
    "badge": "Seleção do Pai"
  },
  {
    "slug": "bacon",
    "title": "Bacon",
    "description": "",
    "category": "Defumados",
    "priceCents": 2200,
    "wholesaleCents": 2000,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FBIsTDYsY1qW2z56OdvLH%2F17692548361330.jpg?alt=media&token=8968101c-1576-4890-b4aa-56630c0fa18f",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FBIsTDYsY1qW2z56OdvLH%2F17692548361330.jpg?alt=media&token=8968101c-1576-4890-b4aa-56630c0fa18f"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "brocolis-congelado",
    "title": "Brocolis congelado",
    "description": "1,5kg",
    "category": "Congelados",
    "priceCents": 3700,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FBJr20gpdZUh9mSblkWS4%2F17961420661371440.jpg?alt=media&token=6efa0a51-a5f6-4d18-bec5-00e25cb400d7",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FBJr20gpdZUh9mSblkWS4%2F17961420661371440.jpg?alt=media&token=6efa0a51-a5f6-4d18-bec5-00e25cb400d7"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "goiabada-cascao",
    "title": "Goiabada cascao",
    "description": "Aprox 420g",
    "category": "Doces",
    "priceCents": 2490,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FBhyPtGnhct2NsULvZLVT%2F17823897581330.jpg?alt=media&token=d5a7aabf-ccd1-4070-8e00-87552ea44a2a",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FBhyPtGnhct2NsULvZLVT%2F17823897581330.jpg?alt=media&token=d5a7aabf-ccd1-4070-8e00-87552ea44a2a"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "apab-tinto-1l-adega-ponte-da-barca",
    "title": "APAB Tinto 1L Adega Ponte da Barca",
    "description": "Um vinho tinto português jovem, produzido pela tradicional Adega Ponte da Barca, na região dos Vinhos Verdes. Apresenta coloração rubi intensa, aromas de frutas vermelhas maduras, como cereja e ameixa, com delicadas notas florais. Em boca é macio, equilibrado, de taninos suaves e final agradável, sendo uma excelente opção para o dia a dia.\n\nHarmonização:\nPerfeito para acompanhar carnes grelhadas, churrasco, massas com molho vermelho, pizzas, hambúrgueres, embutidos e queijos de média cura. Também combina muito bem com petiscos e tábuas de frios.\n\nTemperatura de serviço: 14°C a 16°C.\n\nPerfil: Médio corpo • Frutado • Macio • Taninos suaves.",
    "category": "Vinho tinto",
    "priceCents": 3790,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FCAM4iVo1W5WN5Z6dGlgI%2F17830869722200.jpg?alt=media&token=93fec17a-29ef-45bb-a746-8d07cea31acc",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FCAM4iVo1W5WN5Z6dGlgI%2F17830869722200.jpg?alt=media&token=93fec17a-29ef-45bb-a746-8d07cea31acc"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "tubarel",
    "title": "Tubarel",
    "description": "Camarao com 4 queijos!",
    "category": "Congelados",
    "priceCents": 3100,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FCcx7TkAYvnJaQCODVia0%2F17783347765140.jpg?alt=media&token=427ec67e-a454-41cd-9da9-6f8ccbd32537",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FCcx7TkAYvnJaQCODVia0%2F17783347765140.jpg?alt=media&token=427ec67e-a454-41cd-9da9-6f8ccbd32537"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "cogumelos-fatiados-em-conserva",
    "title": "Cogumelos fatiados em conserva",
    "description": "",
    "category": "Enlatados",
    "priceCents": 7000,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FCpugSh5rE3BtkWzzpcAZ%2F17907043078520.jpg?alt=media&token=17d69c86-31c2-47cd-8278-891ca353f9ca",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FCpugSh5rE3BtkWzzpcAZ%2F17907043078520.jpg?alt=media&token=17d69c86-31c2-47cd-8278-891ca353f9ca"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "catena-zapata-birth-of-cabernet",
    "title": "Catena zapata Birth of cabernet",
    "description": "2021",
    "category": "Vinho tinto",
    "priceCents": 43000,
    "wholesaleCents": 33400,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FDLyKcRCK0h3pl9lnpNfz%2F17773945096630.jpg?alt=media&token=3dc7e94b-72e5-4119-9254-08b2fb8b4999",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FDLyKcRCK0h3pl9lnpNfz%2F17773945096630.jpg?alt=media&token=3dc7e94b-72e5-4119-9254-08b2fb8b4999"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "pimentao-assado-em-calda",
    "title": "Pimentao assado em calda",
    "description": "",
    "category": "Enfrascados",
    "priceCents": 2500,
    "wholesaleCents": 2290,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FDZgyyDf7FhSkrmlcb9Py%2F17858598815280.jpg?alt=media&token=a4b5eb19-2114-4828-b246-883186499271",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FDZgyyDf7FhSkrmlcb9Py%2F17858598815280.jpg?alt=media&token=a4b5eb19-2114-4828-b246-883186499271",
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FDZgyyDf7FhSkrmlcb9Py%2F17858598815591.jpg?alt=media&token=e27b70ab-63e1-43a7-bc07-3532f1fb48a1"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "atum-solido-em-agua",
    "title": "Atum sólido em água",
    "description": "",
    "category": "Enlatados",
    "priceCents": 1195,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FDaQL3CgDXm1fxKOrFZqG%2F17682386552740.jpg?alt=media&token=0cb14d8d-7fb2-402b-94fd-c2977b409704",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FDaQL3CgDXm1fxKOrFZqG%2F17682386552740.jpg?alt=media&token=0cb14d8d-7fb2-402b-94fd-c2977b409704"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "vinho-do-porto-ruby",
    "title": "Vinho do porto Ruby",
    "description": "",
    "category": "Vinho do Porto",
    "priceCents": 5590,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FDyTz36feP2K1Q6xIZzEw%2F17916459268380.jpg?alt=media&token=691c73de-8110-432e-93a1-a67899e5d758",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FDyTz36feP2K1Q6xIZzEw%2F17916459268380.jpg?alt=media&token=691c73de-8110-432e-93a1-a67899e5d758"
    ],
    "featured": true,
    "badge": "Seleção do Pai"
  },
  {
    "slug": "cobo-franco-chardonnay-2023",
    "title": "Cobo Franco Chardonnay 2023",
    "description": "",
    "category": "Vinho branco",
    "priceCents": 19900,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FEKGQX0fkBrTwfJSdjjUi%2F17761061065050.jpg?alt=media&token=a09963ef-172f-4cc0-bf0b-72df1167e743",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FEKGQX0fkBrTwfJSdjjUi%2F17761061065050.jpg?alt=media&token=a09963ef-172f-4cc0-bf0b-72df1167e743"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "joelho-defumado",
    "title": "Joelho defumado",
    "description": "",
    "category": "Defumados",
    "priceCents": 4300,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FETkxSG7hNkWiVGOVbtvq%2F17827449704080.jpg?alt=media&token=43af5c58-f3f9-4ac9-aa4b-0cf7f8a0e640",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FETkxSG7hNkWiVGOVbtvq%2F17827449704080.jpg?alt=media&token=43af5c58-f3f9-4ac9-aa4b-0cf7f8a0e640"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "lombos-de-bacalhau-tipo-saithe",
    "title": "Lombos de Bacalhau tipo saithe",
    "description": "800g de lombo de saithe dessalgado congelado Pollachius Virens.",
    "category": "Congelados",
    "priceCents": 8990,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FEas5r0EA4ELjqn6kWPAo%2F17743747825010.jpg?alt=media&token=737a08cd-8718-474f-be4e-2920e037a023",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FEas5r0EA4ELjqn6kWPAo%2F17743747825010.jpg?alt=media&token=737a08cd-8718-474f-be4e-2920e037a023"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "duorosa-tinto-2019",
    "title": "duoROSA tinto 2019",
    "description": "Vinho tinto seco\nVinho tinto português da região do Douro, com coloração rubi intensa e aromas de frutas vermelhas e negras maduras, acompanhadas de notas florais e especiarias. Em boca é equilibrado, macio e elegante, com boa estrutura e final agradável.\n\nHarmoniza com carnes grelhadas, massas, pratos da culinária portuguesa e queijos semicurados.",
    "category": "Vinho tinto",
    "priceCents": 10200,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FFHZk6T2Y4aiM1IKsChHd%2F17690016978120.jpg?alt=media&token=c9ff81e0-2706-4937-b6ba-c6f6a72683a4",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FFHZk6T2Y4aiM1IKsChHd%2F17690016978120.jpg?alt=media&token=c9ff81e0-2706-4937-b6ba-c6f6a72683a4"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "michelob-long-neck",
    "title": "Michelob long neck",
    "description": "",
    "category": "Cerveja",
    "priceCents": 799,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FFcGeNSrHbDbRIPF8b9rn%2F17728903609230.jpg?alt=media&token=f7914a01-8940-42ae-902e-e503f9d6b957",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FFcGeNSrHbDbRIPF8b9rn%2F17728903609230.jpg?alt=media&token=f7914a01-8940-42ae-902e-e503f9d6b957"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "casa-santar-reserva",
    "title": "Casa Santar Reserva",
    "description": "Vinho tinto seco\nVinho tinto português elaborado com castas tradicionais da região do Dão. Apresenta coloração rubi intensa e aromas elegantes de frutas vermelhas maduras, com notas sutis de especiarias e madeira bem integrada. Em boca é equilibrado, macio e estruturado, com final harmonioso.\n\nHarmoniza com carnes vermelhas, aves assadas, massas com molhos encorpados e queijos curados.",
    "category": "Vinho tinto",
    "priceCents": 11700,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FGCIQnXON1AE86n1e5YrV%2F17690015644250.jpg?alt=media&token=e69f223d-ad64-4d8c-af2c-2361fd55008d",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FGCIQnXON1AE86n1e5YrV%2F17690015644250.jpg?alt=media&token=e69f223d-ad64-4d8c-af2c-2361fd55008d"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "azeitona-sem-caroco",
    "title": "Azeitona sem caroço",
    "description": "",
    "category": "Enlatados",
    "priceCents": 8000,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FGD7mIvwiJrE8fI6OGEek%2F17907045490830.jpg?alt=media&token=2bebab94-11af-483e-8976-e2e2f9632892",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FGD7mIvwiJrE8fI6OGEek%2F17907045490830.jpg?alt=media&token=2bebab94-11af-483e-8976-e2e2f9632892"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "azeitona-recheada",
    "title": "Azeitona recheada",
    "description": "",
    "category": "Enfrascados",
    "priceCents": 2000,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FH3EPrvj6olhFN6tekDcg%2F17903502234950.jpg?alt=media&token=95aa1d7c-dc9c-48db-bbeb-53de541bdd85",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FH3EPrvj6olhFN6tekDcg%2F17903502234950.jpg?alt=media&token=95aa1d7c-dc9c-48db-bbeb-53de541bdd85"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "pecorino",
    "title": "Pecorino",
    "description": "O nosso Pecorino é produzido exclusivamente com leite de ovelha, maturado para atingir o equilíbrio perfeito entre intensidade e textura. Com aroma marcante, sabor levemente picante e textura firme (ideal para ralar), este queijo harmoniza muito bem com vinhos tintos pouco amadeirados e taninos medios e tambem com brancos leves e frescos.",
    "category": "Queijo de ovelha",
    "priceCents": 3700,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FHr3ksvyrwp1Yelaka81g%2F17682303720400.jpg?alt=media&token=e339afd6-cdc1-4aff-a65d-4525a7847f07",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FHr3ksvyrwp1Yelaka81g%2F17682303720400.jpg?alt=media&token=e339afd6-cdc1-4aff-a65d-4525a7847f07"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "azeitona-preta-inteira",
    "title": "Azeitona preta inteira",
    "description": "",
    "category": "Enfrascados",
    "priceCents": 1800,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FHvaRTurpG0XHiUmmCH3c%2F17903501273110.jpg?alt=media&token=728b2f37-844c-4951-af0c-82df3b2d26c2",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FHvaRTurpG0XHiUmmCH3c%2F17903501273110.jpg?alt=media&token=728b2f37-844c-4951-af0c-82df3b2d26c2"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "miolo-reserva-cabernet-sauvignon-2022",
    "title": "Miolo Reserva Cabernet Sauvignon 2022",
    "description": "Tipo: Vinho tinto seco\nVinho tinto brasileiro elaborado com Cabernet Sauvignon. Apresenta coloração rubi intensa e aromas de frutas negras, com notas de especiarias e leve toque de madeira. Em boca é estruturado, equilibrado e macio, com taninos presentes e final persistente.\n\nHarmoniza com carnes vermelhas, massas com molhos encorpados e queijos curados.",
    "category": "Vinho tinto",
    "priceCents": 6000,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FHytd98deynGXPzNlWISH%2F17684155628110.jpg?alt=media&token=a5dbbada-d7e9-4d62-87a8-4bfae1de947a",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FHytd98deynGXPzNlWISH%2F17684155628110.jpg?alt=media&token=a5dbbada-d7e9-4d62-87a8-4bfae1de947a"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "gran-corte-vii-pulenta-wines",
    "title": "Gran Corte VII Pulenta wines",
    "description": "Blend",
    "category": "Vinho tinto",
    "priceCents": 56000,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FHzuJweunMRDccI1u8tzC%2F17786062218480.jpg?alt=media&token=8128be95-9b19-4046-adbf-1339f49dee44",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FHzuJweunMRDccI1u8tzC%2F17786062218480.jpg?alt=media&token=8128be95-9b19-4046-adbf-1339f49dee44"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "tremocos-800g",
    "title": "Tremoços 800g",
    "description": "",
    "category": "Enfrascados",
    "priceCents": 4190,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FI3jyddRMqE3m6yKRRHhD%2F17760907040500.jpg?alt=media&token=41cd712b-4b6f-414d-98be-c6c9cfb1171c",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FI3jyddRMqE3m6yKRRHhD%2F17760907040500.jpg?alt=media&token=41cd712b-4b6f-414d-98be-c6c9cfb1171c"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "periquita-reserva-2023",
    "title": "Periquita Reserva 2023",
    "description": "Tipo: Vinho tinto seco\nVinho tinto português da região de Azeitão, elaborado no estilo Reserva. Apresenta aromas de frutas vermelhas maduras, com notas de especiarias e leve toque de madeira. Em boca é macio, equilibrado e fácil de beber, com taninos suaves e final agradável.\n\nHarmoniza com carnes vermelhas, massas, grelhados e queijos.",
    "category": "Vinho tinto",
    "priceCents": 9300,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FILwZrRBEEFgbmCznY40n%2F17684062118380.jpg?alt=media&token=a9638f04-bae6-44a6-97dc-3ad94e4e5a60",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FILwZrRBEEFgbmCznY40n%2F17684062118380.jpg?alt=media&token=a9638f04-bae6-44a6-97dc-3ad94e4e5a60"
    ],
    "featured": true,
    "badge": "Seleção do Pai"
  },
  {
    "slug": "angelica-zapata",
    "title": "Angelica Zapata",
    "description": "Vinho tinto seco argentino elaborado com Malbec. Apresenta coloração rubi intensa e aromas de frutas negras maduras, com notas de especiarias e leve toque de madeira. Em boca é encorpado, equilibrado e macio, com taninos sedosos e final persistente.\n\nHarmoniza com carnes vermelhas, cordeiro, massas com molhos encorpados e queijos cura",
    "category": "Vinho tinto",
    "priceCents": 16000,
    "wholesaleCents": 14900,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FIcwIMfnVCXkhGxDqSHGh%2F17690005555210.jpg?alt=media&token=cb915019-910f-47e6-9531-5ecc146261d9",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FIcwIMfnVCXkhGxDqSHGh%2F17690005555210.jpg?alt=media&token=cb915019-910f-47e6-9531-5ecc146261d9"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "cereja-ao-marrasquino",
    "title": "Cereja ao marrasquino",
    "description": "140g",
    "category": "Enfrascados",
    "priceCents": 2300,
    "wholesaleCents": 2100,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FIdfje6tSuNyrqfA2yRy6%2F17739420303790.jpg?alt=media&token=2d2ffa80-36a7-44ba-941a-f7cbf8005cff",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FIdfje6tSuNyrqfA2yRy6%2F17739420303790.jpg?alt=media&token=2d2ffa80-36a7-44ba-941a-f7cbf8005cff"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "mel-cristalizado-silvestre-duarte",
    "title": "Mel cristalizado silvestre Duarte",
    "description": "",
    "category": "Mel",
    "priceCents": 5600,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FJbK6rHUEUg3PBy1eDqEl%2F17746210748590.jpg?alt=media&token=fa5168ea-88b9-4327-9d2a-d0665470c13e",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FJbK6rHUEUg3PBy1eDqEl%2F17746210748590.jpg?alt=media&token=fa5168ea-88b9-4327-9d2a-d0665470c13e"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "azeite-ea-500ml",
    "title": "Azeite EA 500ml",
    "description": "",
    "category": "Azeite",
    "priceCents": 5800,
    "wholesaleCents": 5390,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FJwzN8FN8aa73raZTknLl%2F17858603072680.jpg?alt=media&token=dfce880b-2aa7-401c-bbd9-2d0631490bb7",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FJwzN8FN8aa73raZTknLl%2F17858603072680.jpg?alt=media&token=dfce880b-2aa7-401c-bbd9-2d0631490bb7",
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FJwzN8FN8aa73raZTknLl%2F17858603073031.jpg?alt=media&token=fb4760a1-6c38-4309-9c4a-87c402398555"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "sardinha-ao-natural-minerva",
    "title": "Sardinha ao natural Minerva",
    "description": "",
    "category": "Enlatados",
    "priceCents": 2000,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FK6UKE4Wr4J5gW3dV6XQG%2F17962365788885480.jpg?alt=media&token=c7f4790f-49f9-4e0d-907b-5d8d2e000977",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FK6UKE4Wr4J5gW3dV6XQG%2F17962365788885480.jpg?alt=media&token=c7f4790f-49f9-4e0d-907b-5d8d2e000977"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "casa-agostinho-malbec-2025",
    "title": "Casa Agostinho Malbec 2025",
    "description": "",
    "category": "Vinho tinto",
    "priceCents": 5800,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FKOafER0iQVtjhzDMoF6V%2F17761692838290.jpg?alt=media&token=8cbed9c1-2894-44f1-82af-4312e7fff2e5",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FKOafER0iQVtjhzDMoF6V%2F17761692838290.jpg?alt=media&token=8cbed9c1-2894-44f1-82af-4312e7fff2e5"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "requeijao-de-corte",
    "title": "Requeijão de corte",
    "description": "De origem brasileira, e produzido com leite de vaca. Sua massa e cozida com creme de leite, sal fundente e mussarela fresca deixando sua textura firme. ideal para uso em sanduiches, gratinados, cremes salgados, salgadinhos, além de tortas e sobremesas.",
    "category": "Derivados do leite",
    "priceCents": 3200,
    "wholesaleCents": 2550,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FKgxshhsZsP8I70NfBVx8%2F17682308074870.jpg?alt=media&token=43e3c911-04da-4c5b-bcd3-4f869dc2b4a3",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FKgxshhsZsP8I70NfBVx8%2F17682308074870.jpg?alt=media&token=43e3c911-04da-4c5b-bcd3-4f869dc2b4a3"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "tiago-cabaco-com-premium",
    "title": "Tiago Cabaço .Com Premium",
    "description": "Vinho tinto seco\nVinho tinto português da região do Alentejo, elaborado a partir de castas selecionadas. Apresenta coloração rubi profunda e aromas intensos de frutas vermelhas e negras maduras, com notas de especiarias e leve toque de madeira. Em boca é encorpado, elegante e equilibrado, com taninos macios e final persistente.\n\nHarmoniza com carnes vermelhas, pratos de caça, massas com molhos encorpados e queijos curados.",
    "category": "Vinho tinto",
    "priceCents": 6400,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FKsgLTs8CfxQxftmMatpg%2F17690010989260.jpg?alt=media&token=f7d0d17f-b9ab-49ee-b8b3-d7341c33cad7",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FKsgLTs8CfxQxftmMatpg%2F17690010989260.jpg?alt=media&token=f7d0d17f-b9ab-49ee-b8b3-d7341c33cad7"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "box-3-garrafas-quinta-dos-murcas-reserva-2012",
    "title": "Box 3 garrafas Quinta Dos Murças reserva 2012",
    "description": "",
    "category": "Vinho tinto",
    "priceCents": 79500,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FL4uisoJyoXRtbyKu8bEA%2F17749574657800.jpg?alt=media&token=4ea86edf-230a-4a28-bce5-4071b1245630",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FL4uisoJyoXRtbyKu8bEA%2F17749574657800.jpg?alt=media&token=4ea86edf-230a-4a28-bce5-4071b1245630"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "perola",
    "title": "Pérola",
    "description": "5l acompanha sacola e torneira",
    "category": "Bags",
    "priceCents": 15300,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FMFOEpxDQfd7rX7cE7NKn%2F17683917903110.jpg?alt=media&token=bb1945d4-854c-4d91-bffa-087926193d17",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FMFOEpxDQfd7rX7cE7NKn%2F17683917903110.jpg?alt=media&token=bb1945d4-854c-4d91-bffa-087926193d17"
    ],
    "featured": true,
    "badge": "Seleção do Pai"
  },
  {
    "slug": "queijo-minas-frescal-zero-lactose",
    "title": "Queijo minas frescal zero lactose",
    "description": "Minas Frescal zero lactose\nNosso premiado queijo frescal, é tão fresquinho que carrega o gosto da roça! \n500g",
    "category": "Queijo de vaca",
    "priceCents": 2500,
    "wholesaleCents": 1900,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FMFxn1tGaaLKMJzKiFQUK%2F17682300271690.jpg?alt=media&token=5082418c-ccd5-4645-a607-06a801fd41e2",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FMFxn1tGaaLKMJzKiFQUK%2F17682300271690.jpg?alt=media&token=5082418c-ccd5-4645-a607-06a801fd41e2"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "dao-meia-encosta-2022",
    "title": "Dão Meia Encosta 2022",
    "description": "Vinho tinto seco\nVinho tinto português da região do Dão, com coloração rubi intensa e aromas de frutas vermelhas maduras, acompanhadas de notas sutis de especiarias. Em boca é leve a médio corpo, equilibrado e fácil de beber, com final agradável.\n\nHarmoniza com carnes grelhadas, massas, pratos do dia a dia e queijos suaves.",
    "category": "Vinho tinto",
    "priceCents": 4800,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FMWlvgfLVOYm3xMWmWIrl%2F17690020482640.jpg?alt=media&token=6cebe93e-a767-4e4f-80a8-1e534564a8ad",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FMWlvgfLVOYm3xMWmWIrl%2F17690020482640.jpg?alt=media&token=6cebe93e-a767-4e4f-80a8-1e534564a8ad"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "pinta-negra-grande-reserva",
    "title": "Pinta Negra Grande reserva",
    "description": "",
    "category": "Vinho tinto",
    "priceCents": 7500,
    "wholesaleCents": 6500,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FMcOjl9BsefZfe5fCwuA3%2F17793735737280.jpg?alt=media&token=2eff66b6-2e79-4ba8-bd47-01253b00c657",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FMcOjl9BsefZfe5fCwuA3%2F17793735737280.jpg?alt=media&token=2eff66b6-2e79-4ba8-bd47-01253b00c657"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "palmito",
    "title": "Palmito",
    "description": "Inteiro",
    "category": "Enlatados",
    "priceCents": 4100,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FNQ8QwuGMs6TLJXCOB6rO%2F17682392493960.jpg?alt=media&token=24694d0f-de15-462b-8734-d2179c55b2c6",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FNQ8QwuGMs6TLJXCOB6rO%2F17682392493960.jpg?alt=media&token=24694d0f-de15-462b-8734-d2179c55b2c6"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "borges-quinta-da-soalheira-tinto",
    "title": "Borges Quinta da Soalheira tinto",
    "description": "Douro",
    "category": "Vinho tinto",
    "priceCents": 7700,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FONligmJqWB8bISUObung%2F17761691975810.jpg?alt=media&token=b288b0a7-83f5-4026-90f6-faa8c1ad4158",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FONligmJqWB8bISUObung%2F17761691975810.jpg?alt=media&token=b288b0a7-83f5-4026-90f6-faa8c1ad4158"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "d-v-catena-malbecmalbec-2023",
    "title": "D.V. Catena MalbecMalbec 2023",
    "description": "Tipo: Vinho tinto seco\n\nVinho tinto argentino elaborado com uvas Malbec, produzido pela Catena Zapata. Apresenta coloração rubi intensa e aromas de frutas negras maduras, como ameixa e amora, com notas florais e leve toque especiado. Em boca é encorpado, equilibrado e macio, com taninos bem integrados e final persistente. Um Malbec clássico, elegante e expressivo.\n\nHarmoniza com carnes vermelhas, churrasco, massas com molhos encorpados e queijos curados.",
    "category": "Vinho tinto",
    "priceCents": 10500,
    "wholesaleCents": 9900,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FOb1Y2JRMLBVcwo4MUh65%2F17683957932910.jpg?alt=media&token=4febf018-3491-4e62-bce4-60fbf3e55a50",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FOb1Y2JRMLBVcwo4MUh65%2F17683957932910.jpg?alt=media&token=4febf018-3491-4e62-bce4-60fbf3e55a50"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "alma-negra",
    "title": "Alma Negra",
    "description": "Tipo: Vinho tinto seco\n\nVinho tinto de perfil contemporâneo, com proposta autoral e estética minimalista. Apresenta aromas de frutas escuras maduras e notas sutis de especiarias. Em boca é intenso, equilibrado e macio, com taninos bem integrados e final persistente. Um vinho de personalidade marcante.\n\nHarmoniza com carnes grelhadas, pratos intensos e queijos de média a alta intensidade.",
    "category": "Vinho tinto",
    "priceCents": 12900,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FPO50sokruG01Y6ber83X%2F17683961417570.jpg?alt=media&token=aff1e03e-5375-4e00-9211-f79c3db1196c",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FPO50sokruG01Y6ber83X%2F17683961417570.jpg?alt=media&token=aff1e03e-5375-4e00-9211-f79c3db1196c"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "cachaca-premium-envelhecida",
    "title": "Cachaça premium envelhecida",
    "description": "",
    "category": "Cachaça",
    "priceCents": 4999,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FPTaYfcDEb26UDgx0HHdD%2F17746207944310.jpg?alt=media&token=ddf3250e-dc26-4bc0-ba0b-7055f4779138",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FPTaYfcDEb26UDgx0HHdD%2F17746207944310.jpg?alt=media&token=ddf3250e-dc26-4bc0-ba0b-7055f4779138"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "don-luciano",
    "title": "Don Luciano",
    "description": "",
    "category": "Espumante",
    "priceCents": 4600,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FPsKruIrt3dbdiakxbuQy%2F17942417530760.jpg?alt=media&token=2d52cc1c-6f63-4c07-8ceb-e093905374b9",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FPsKruIrt3dbdiakxbuQy%2F17942417530760.jpg?alt=media&token=2d52cc1c-6f63-4c07-8ceb-e093905374b9"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "lello-douro-reserva-2022",
    "title": "Lello Douro Reserva 2022",
    "description": "",
    "category": "Vinho tinto",
    "priceCents": 11100,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FPtml6bPdpoCEV5SLUAU7%2F17761691576990.jpg?alt=media&token=e579137a-e83e-4128-a0ec-80d15f301ae0",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FPtml6bPdpoCEV5SLUAU7%2F17761691576990.jpg?alt=media&token=e579137a-e83e-4128-a0ec-80d15f301ae0"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "alheira",
    "title": "Alheira",
    "description": "",
    "category": "Defumados",
    "priceCents": 2200,
    "wholesaleCents": 2100,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FQ67RgQsmFdCWkLhLhB5S%2F17692542187390.jpg?alt=media&token=228b24aa-648b-4f4d-a15b-fa63f06fddea",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FQ67RgQsmFdCWkLhLhB5S%2F17692542187390.jpg?alt=media&token=228b24aa-648b-4f4d-a15b-fa63f06fddea"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "mel-1kg-duarte",
    "title": "Mel 1kg Duarte",
    "description": "",
    "category": "Mel",
    "priceCents": 9800,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FQ8RH6WOVx2QKjUPJxvHn%2F17737556249880.jpg?alt=media&token=fd57cb4c-5daf-4971-8140-97b76fbcb51c",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FQ8RH6WOVx2QKjUPJxvHn%2F17737556249880.jpg?alt=media&token=fd57cb4c-5daf-4971-8140-97b76fbcb51c"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "mozzarella-bolinha",
    "title": "Mozzarella Bolinha",
    "description": "Mozzarella Bolinha\nO Queijo Mozarela tem como principal característica a sua massa filada, a sua cor amarelada e textura consistente.\nIdeal para comer desfiando- o, acompanhado de pães ou gratinado.\nEm versão natural e temperada.\n300g",
    "category": "Queijo de vaca",
    "priceCents": 2600,
    "wholesaleCents": 1950,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FQrLXbdRiP2oGCogyoEbs%2F17682293367790.jpg?alt=media&token=03b29ada-51be-41fc-bb3b-a8344bb31f05",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FQrLXbdRiP2oGCogyoEbs%2F17682293367790.jpg?alt=media&token=03b29ada-51be-41fc-bb3b-a8344bb31f05"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "queijo-de-ovelha-meia-cura",
    "title": "Queijo de ovelha meia cura",
    "description": "",
    "category": "Queijo de ovelha",
    "priceCents": 5600,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FQsGQuhMGPDfWMvdpZL9g%2F17728041471030.jpg?alt=media&token=c8a39661-9a5b-4a9d-bb35-ae8bd7ed1e25",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FQsGQuhMGPDfWMvdpZL9g%2F17728041471030.jpg?alt=media&token=c8a39661-9a5b-4a9d-bb35-ae8bd7ed1e25"
    ],
    "featured": true,
    "badge": "Seleção do Pai"
  },
  {
    "slug": "porto-reccua-ruby",
    "title": "Porto Reccua Ruby",
    "description": "Tipo: Vinho do Porto\nVinho do Porto estilo Ruby, jovem e intenso. Apresenta coloração rubi profunda e aromas de frutas vermelhas maduras. Em boca é encorpado, macio e frutado, com final equilibrado.\n\nHarmoniza com sobremesas de chocolate, queijos azuis ou para consumo após as refeições.",
    "category": "Vinho do Porto",
    "priceCents": 7500,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FR62FrMO58qF1I5xulrwR%2F17684151810460.jpg?alt=media&token=9ed88dea-de1b-45f9-94e7-d522206117fa",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FR62FrMO58qF1I5xulrwR%2F17684151810460.jpg?alt=media&token=9ed88dea-de1b-45f9-94e7-d522206117fa"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "versatil-santa-vitoria-2023-alentejano",
    "title": "Versátil Santa Vitoria 2023 - Alentejano",
    "description": "Vinho tinto seco\nVinho tinto português jovem e versátil, com aromas de frutas vermelhas frescas e leve toque de especiarias. Em boca é leve a médio corpo, equilibrado e muito fácil de beber.\n\nHarmoniza com carnes grelhadas, massas, pizzas e petiscos.",
    "category": "Vinho tinto",
    "priceCents": 4900,
    "wholesaleCents": 4300,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FRvyCBoDlvTKm37WWPHob%2F17690027662110.jpg?alt=media&token=3302bdc9-469b-4a52-9c66-ad84ca0f69a3",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FRvyCBoDlvTKm37WWPHob%2F17690027662110.jpg?alt=media&token=3302bdc9-469b-4a52-9c66-ad84ca0f69a3"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "herdade-sao-miguel-2017",
    "title": "Herdade São Miguel 2017",
    "description": "Vinho tinto seco\nVinho tinto português da região do Alentejo, elaborado a partir de castas selecionadas. Apresenta coloração rubi profunda e aromas elegantes de frutas vermelhas e negras maduras, com notas de especiarias e leve toque de madeira. Em boca é estruturado, equilibrado e macio, com taninos presentes e final longo e harmonioso.\n\nHarmoniza com carnes vermelhas, assados, pratos de caça, massas com molhos encorpados e queijos curados.",
    "category": "Vinho tinto",
    "priceCents": 9600,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FS0YI7lktFAfNiZP3B0re%2F17690012578440.jpg?alt=media&token=f8aa93ea-717a-4dac-892f-8242c36e2c7e",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FS0YI7lktFAfNiZP3B0re%2F17690012578440.jpg?alt=media&token=f8aa93ea-717a-4dac-892f-8242c36e2c7e"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "carne-seca-curada",
    "title": "Carne seca curada",
    "description": "",
    "category": "Defumados",
    "priceCents": 2290,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FSCPhvtEnLU3hOXR8OznW%2F17748918914160.jpg?alt=media&token=b92f68f6-0347-413a-9c74-0057e35876be",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FSCPhvtEnLU3hOXR8OznW%2F17748918914160.jpg?alt=media&token=b92f68f6-0347-413a-9c74-0057e35876be"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "mel-330g-adega-plast",
    "title": "Mel 330g adega plast",
    "description": "",
    "category": "Mel",
    "priceCents": 2800,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FSEasgqIkS9u9BYDC12vn%2F17748932580000.jpg?alt=media&token=c0298958-bc76-423b-8fc6-28f07530b696",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FSEasgqIkS9u9BYDC12vn%2F17748932580000.jpg?alt=media&token=c0298958-bc76-423b-8fc6-28f07530b696"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "salpicao",
    "title": "Salpicão",
    "description": "",
    "category": "Defumados",
    "priceCents": 3400,
    "wholesaleCents": 2600,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FU9vvCFFb75C4hElvUduC%2F17692545875710.jpg?alt=media&token=33c4bda9-832a-4173-af9d-074e2c9f6c65",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FU9vvCFFb75C4hElvUduC%2F17692545875710.jpg?alt=media&token=33c4bda9-832a-4173-af9d-074e2c9f6c65"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "queijo-de-ovelha-curado-amanteigado",
    "title": "Queijo de ovelha curado amanteigado",
    "description": "Queijo de Ovelha Curado Amanteigado\nNosso premiado queijo de ovelha, tem a textura amanteigada para se comer de colher. \n250g",
    "category": "Queijo de ovelha",
    "priceCents": 2800,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FUKauVhAcMGU1HyU5wJjJ%2F17682304082770.jpg?alt=media&token=baba38e7-133a-45bc-852f-9cfb84940406",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FUKauVhAcMGU1HyU5wJjJ%2F17682304082770.jpg?alt=media&token=baba38e7-133a-45bc-852f-9cfb84940406"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "cartuxa-monte-de-pinheiros",
    "title": "Cartuxa monte de pinheiros",
    "description": "",
    "category": "Vinho tinto",
    "priceCents": 5500,
    "wholesaleCents": 5290,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FUqyvIxMDXdx7TbuyqFtH%2F17861315401410.jpg?alt=media&token=7ca6593a-b781-495c-a741-6531b1609288",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FUqyvIxMDXdx7TbuyqFtH%2F17861315401410.jpg?alt=media&token=7ca6593a-b781-495c-a741-6531b1609288"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "pasta-de-azeitona-verde",
    "title": "Pasta de azeitona verde",
    "description": "",
    "category": "Enfrascados",
    "priceCents": 2500,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FV3Ms0R5HulxEk5eli3FN%2F17903500300280.jpg?alt=media&token=ba7827d7-e29d-4f2c-bdb4-540f1931f1fa",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FV3Ms0R5HulxEk5eli3FN%2F17903500300280.jpg?alt=media&token=ba7827d7-e29d-4f2c-bdb4-540f1931f1fa"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "dadinho-de-doce-de-leite",
    "title": "Dadinho de doce de leite",
    "description": "",
    "category": "Doces",
    "priceCents": 890,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FV6pOxG8QMicjrk4MZKwa%2F17855972286590.jpg?alt=media&token=2c4a450b-8357-4169-8023-5e2a04470077",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FV6pOxG8QMicjrk4MZKwa%2F17855972286590.jpg?alt=media&token=2c4a450b-8357-4169-8023-5e2a04470077"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "pessego-em-caldas",
    "title": "Pessego em caldas",
    "description": "",
    "category": "Enlatados",
    "priceCents": 1700,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FWAWLhWGSS7JWcjskEAhG%2F17907041736290.jpg?alt=media&token=d2877e96-16e8-4205-869a-e6fc9375774d",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FWAWLhWGSS7JWcjskEAhG%2F17907041736290.jpg?alt=media&token=d2877e96-16e8-4205-869a-e6fc9375774d"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "tremocos",
    "title": "Tremoços",
    "description": "Ja cozido",
    "category": "Enfrascados",
    "priceCents": 2300,
    "wholesaleCents": 1850,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FWGLLPGNplFmwnJZERhT0%2F17682394177700.jpg?alt=media&token=8c69cad4-1284-498f-8c7d-69db8626ea67",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FWGLLPGNplFmwnJZERhT0%2F17682394177700.jpg?alt=media&token=8c69cad4-1284-498f-8c7d-69db8626ea67"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "j-alberto-bodega-noemia-patagonia",
    "title": "J Alberto Bodega Noemia Patagonia",
    "description": "Tipo: Vinho tinto seco\n\nVinho tinto argentino da região da Patagônia, produzido pela Bodega Noemia. Apresenta coloração rubi intensa e aromas de frutas vermelhas e negras maduras, com notas delicadas de especiarias e leve toque terroso característico da região. Em boca é elegante, equilibrado e macio, com taninos bem integrados, boa acidez e final persistente. Um tinto refinado, de perfil mais fresco e preciso.\n\nHarmoniza com carnes vermelhas, carnes grelhadas, massas com molhos encorpados e queijos de média intensidade.",
    "category": "Vinho tinto",
    "priceCents": 32900,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FWJHZHiOdm5miP8Aj9Dq7%2F17683954041330.jpg?alt=media&token=2ce4cfd3-2075-4b15-a21e-88b1bbb77f18",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FWJHZHiOdm5miP8Aj9Dq7%2F17683954041330.jpg?alt=media&token=2ce4cfd3-2075-4b15-a21e-88b1bbb77f18"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "chourico-gordo",
    "title": "Chouriço gordo",
    "description": "",
    "category": "Defumados",
    "priceCents": 3000,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FWaEclkJziIjAPcTlBfx6%2F17692543019950.jpg?alt=media&token=af500a3f-6508-4627-b413-0ad39f2d89f6",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FWaEclkJziIjAPcTlBfx6%2F17692543019950.jpg?alt=media&token=af500a3f-6508-4627-b413-0ad39f2d89f6"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "finca-flichman-malbec-2020",
    "title": "Finca Flichman Malbec 2020",
    "description": "",
    "category": "Vinho tinto",
    "priceCents": 4400,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FWikrR4i1dJhkOZajQLVB%2F17690036909230.jpg?alt=media&token=57412086-e83f-4acc-9ad9-559f1222dc77",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FWikrR4i1dJhkOZajQLVB%2F17690036909230.jpg?alt=media&token=57412086-e83f-4acc-9ad9-559f1222dc77"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "figo-em-reducao-de-vinho",
    "title": "Figo em reduçao de vinho",
    "description": "",
    "category": "Enfrascados",
    "priceCents": 2700,
    "wholesaleCents": 2500,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FXct7GFIVlckkJXoGP90I%2F17907040316180.jpg?alt=media&token=45f96c84-c658-428e-9db4-40678331126c",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FXct7GFIVlckkJXoGP90I%2F17907040316180.jpg?alt=media&token=45f96c84-c658-428e-9db4-40678331126c"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "azeite-casa-del-agua",
    "title": "Azeite Casa del Agua",
    "description": "",
    "category": "Azeite",
    "priceCents": 5200,
    "wholesaleCents": 4900,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FXe2lqrbQq7dNXFTka6v4%2F17858601605710.jpg?alt=media&token=a6ec7f70-9baf-46ff-95a9-95b2594df533",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FXe2lqrbQq7dNXFTka6v4%2F17858601605710.jpg?alt=media&token=a6ec7f70-9baf-46ff-95a9-95b2594df533",
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FXe2lqrbQq7dNXFTka6v4%2F17858601605981.jpg?alt=media&token=dd372e43-5b00-4585-ac93-c6b09b8c015a"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "borges-porto-white",
    "title": "Borges Porto White",
    "description": "Tipo: Vinho do Porto branco\nVinho do Porto branco, fresco e aromático. Apresenta aromas de frutas secas, mel e notas florais. Em boca é equilibrado, com doçura moderada e final agradável.\n\nIdeal para ser servido fresco, puro ou em drinks, além de acompanhar entradas e aperitivos.",
    "category": "Vinho do Porto",
    "priceCents": 9300,
    "wholesaleCents": 8500,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FXrCXz49IyUOels1cRHqy%2F17684152878600.jpg?alt=media&token=7f76bac4-d8b4-4a54-bebf-9f4db18d495f",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FXrCXz49IyUOels1cRHqy%2F17684152878600.jpg?alt=media&token=7f76bac4-d8b4-4a54-bebf-9f4db18d495f"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "mel-330g-adega-vidro",
    "title": "Mel 330g adega vidro",
    "description": "",
    "category": "Mel",
    "priceCents": 2800,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FY0fywVkb0PmK51GcPPKc%2F17748925750420.jpg?alt=media&token=07ebb65a-c8d9-4951-9be2-fe4fc2e5dae9",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FY0fywVkb0PmK51GcPPKc%2F17748925750420.jpg?alt=media&token=07ebb65a-c8d9-4951-9be2-fe4fc2e5dae9"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "imperio-ultra-long-neck",
    "title": "Imperio ultra long neck",
    "description": "",
    "category": "Cerveja",
    "priceCents": 599,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FYnkELWtNaAUHhTMGlEXe%2F17728904050120.jpg?alt=media&token=59457264-82db-4b11-b641-785b845ee23c",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FYnkELWtNaAUHhTMGlEXe%2F17728904050120.jpg?alt=media&token=59457264-82db-4b11-b641-785b845ee23c"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "frango-empanado",
    "title": "Frango empanado",
    "description": "",
    "category": "Congelados",
    "priceCents": 4900,
    "wholesaleCents": null,
    "imageUrl": "",
    "gallery": [],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "adegamae-touriga-franca",
    "title": "Adegamãe Touriga Franca",
    "description": "",
    "category": "Vinho tinto",
    "priceCents": 8000,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FZY1z6smGuu2uV9WiHdx4%2F17748755986290.jpg?alt=media&token=1d56852c-279a-4804-9fb9-d164186b3a9f",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FZY1z6smGuu2uV9WiHdx4%2F17748755986290.jpg?alt=media&token=1d56852c-279a-4804-9fb9-d164186b3a9f"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "borges-quinta-da-soalheira-reserva-2023",
    "title": "Borges Quinta da Soalheira reserva 2023",
    "description": "",
    "category": "Vinho tinto",
    "priceCents": 11500,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FZZ5KdbyAI4h1WwzMZAUc%2F17761690994230.jpg?alt=media&token=09e547c5-89a4-498e-a5c1-0ea1b6d33ef9",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FZZ5KdbyAI4h1WwzMZAUc%2F17761690994230.jpg?alt=media&token=09e547c5-89a4-498e-a5c1-0ea1b6d33ef9"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "adegamae-cabernet-sauvignon-2022",
    "title": "Adegamãe Cabernet Sauvignon 2022",
    "description": "",
    "category": "Vinho tinto",
    "priceCents": 8400,
    "wholesaleCents": 8300,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FZcSSIXCTicEd8QV8Atpu%2F17748754568040.jpg?alt=media&token=ea7642a3-37e7-4c87-9db0-d6e71c7bc03a",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FZcSSIXCTicEd8QV8Atpu%2F17748754568040.jpg?alt=media&token=ea7642a3-37e7-4c87-9db0-d6e71c7bc03a"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "provolone-defumado",
    "title": "Provolone defumado",
    "description": "Queijo Provolone defumado.\nO queijo Provolone é compacto e tem sabor característico do seu processo de defumação.\nAqui usamos a queima do carvão vegetal em um processo 100% artesanal. Ótimo para comer como petisco, gratinado, fatiado.",
    "category": "Queijo de vaca",
    "priceCents": 2100,
    "wholesaleCents": 1750,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FZjE1P8VyVbZcQrRiJb8J%2F17682295743620.jpg?alt=media&token=ee405159-6dcd-4078-a910-e865969284f9",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FZjE1P8VyVbZcQrRiJb8J%2F17682295743620.jpg?alt=media&token=ee405159-6dcd-4078-a910-e865969284f9"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "chorinho-doc-douro-vinho-tinto",
    "title": "Chorinho doc douro vinho tinto",
    "description": "",
    "category": "Vinho tinto",
    "priceCents": 7500,
    "wholesaleCents": 5390,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FaFkK03zNnJ0WcFcheFV8%2F17861319701850.jpg?alt=media&token=0cd5ba13-769f-4cdb-b564-673572b47c56",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FaFkK03zNnJ0WcFcheFV8%2F17861319701850.jpg?alt=media&token=0cd5ba13-769f-4cdb-b564-673572b47c56",
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FaFkK03zNnJ0WcFcheFV8%2F17861319702181.jpg?alt=media&token=b402f0ff-9059-4d5b-896f-97f6f1004a78"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "miolo-lote-43-2022",
    "title": "Miolo Lote 43 2022",
    "description": "Tipo: Vinho tinto seco\nVinho tinto brasileiro de alta gama, produzido pela Miolo a partir de um corte de variedades tintas. Apresenta aromas intensos de frutas maduras, com notas de especiarias e madeira bem integrada. Em boca é encorpado, equilibrado e elegante, com taninos macios e final persistente.\n\nHarmoniza com carnes vermelhas, pratos sofisticados e queijos curados.",
    "category": "Vinho tinto",
    "priceCents": 22800,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FaSfRC40ZW6A4tUlIr9GP%2F17684060509120.jpg?alt=media&token=5079b764-6bc6-4305-b2a6-6fd5ebb701a3",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FaSfRC40ZW6A4tUlIr9GP%2F17684060509120.jpg?alt=media&token=5079b764-6bc6-4305-b2a6-6fd5ebb701a3"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "tempero-alentejano",
    "title": "Tempero alentejano",
    "description": "",
    "category": "Enfrascados",
    "priceCents": 2500,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FbAPJnSSyfPxH33eq9uiU%2F17914881045020.jpg?alt=media&token=d8217273-d1f4-4c46-bbbd-b9d8cfc012a2",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FbAPJnSSyfPxH33eq9uiU%2F17914881045020.jpg?alt=media&token=d8217273-d1f4-4c46-bbbd-b9d8cfc012a2"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "cabriz-doc-dao-colheita-selecionada",
    "title": "Cabriz DOC DÃO colheita selecionada",
    "description": "Vinho tinto seco\nVinho tinto português da região do Dão, elaborado com castas tradicionais. Apresenta coloração rubi brilhante e aromas elegantes de frutas vermelhas, com notas florais e leve toque de especiarias. Em boca é equilibrado, fresco e macio, com boa acidez e final harmonioso.\n\nHarmoniza com carnes brancas, massas leves, pratos da culinária portuguesa e queijos semicurados.",
    "category": "Vinho tinto",
    "priceCents": 4900,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FcTnhsvAGhao9v7VbiqFm%2F17690020859040.jpg?alt=media&token=70beba18-dd78-4cc9-b2be-11d6f4f1676c",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FcTnhsvAGhao9v7VbiqFm%2F17690020859040.jpg?alt=media&token=70beba18-dd78-4cc9-b2be-11d6f4f1676c"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "chourico-apimentado",
    "title": "Chouriço apimentado",
    "description": "",
    "category": "Defumados",
    "priceCents": 3000,
    "wholesaleCents": 2700,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FdbhjPndjmKFZsCPyVrKL%2F17692545243920.jpg?alt=media&token=5cbe8e63-6404-4a2e-baf5-57d85d9462bc",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FdbhjPndjmKFZsCPyVrKL%2F17692545243920.jpg?alt=media&token=5cbe8e63-6404-4a2e-baf5-57d85d9462bc"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "parmesao-defumado",
    "title": "Parmesão defumado",
    "description": "Uma receita exclusiva do Sítio Solidão, é um parmesão fresco que passa pelo processo de defumação artesanal. \nPara comer como queijo de mesa ou em receitas.\n300g aprox",
    "category": "Queijo de vaca",
    "priceCents": 2900,
    "wholesaleCents": 2000,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FduM5LwPfAgGeLVHeNE3Y%2F17715121382580.jpg?alt=media&token=a77d2425-4b52-4d01-a0b1-9310a936f60e",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FduM5LwPfAgGeLVHeNE3Y%2F17715121382580.jpg?alt=media&token=a77d2425-4b52-4d01-a0b1-9310a936f60e"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "queijo-de-ovelha",
    "title": "Queijo de ovelha",
    "description": "",
    "category": "Queijo de ovelha",
    "priceCents": 2700,
    "wholesaleCents": 2490,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fe9G1HTVDEKwTv9Xfctxn%2F17858649431300.jpg?alt=media&token=356b7a9a-45b5-4f58-9d11-371bc78fa63a",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fe9G1HTVDEKwTv9Xfctxn%2F17858649431300.jpg?alt=media&token=356b7a9a-45b5-4f58-9d11-371bc78fa63a",
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fe9G1HTVDEKwTv9Xfctxn%2F17858649431451.jpg?alt=media&token=a5300229-2fe8-4ef8-9a16-7e4de84bcb0c"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "pimenta-piri-piri-extra-forte",
    "title": "Pimenta Piri-Piri extra forte",
    "description": "",
    "category": "Enfrascados",
    "priceCents": 2000,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FeYsyb8AAIuxoiaq4vyAQ%2F17858604041110.jpg?alt=media&token=3e0f0de7-3ea5-4a1d-8787-a3638b2444d7",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FeYsyb8AAIuxoiaq4vyAQ%2F17858604041110.jpg?alt=media&token=3e0f0de7-3ea5-4a1d-8787-a3638b2444d7"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "adega-penalva",
    "title": "Adega Penalva",
    "description": "5l acompanha sacola e torneira",
    "category": "Bags",
    "priceCents": 12200,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FfObjDyqkUMD1uS3GTgoY%2F17682404916330.jpg?alt=media&token=5eeecf60-d5cc-4bd3-b390-8c8f02ac1627",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FfObjDyqkUMD1uS3GTgoY%2F17682404916330.jpg?alt=media&token=5eeecf60-d5cc-4bd3-b390-8c8f02ac1627"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "licor-de-amendoa-amarga-xarao",
    "title": "Licor de amendoa amarga xarao",
    "description": "",
    "category": "Licor",
    "priceCents": 8300,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FfrpwdTL82xZTvrpmjlag%2F17900847626960.jpg?alt=media&token=cf3f6bea-4c75-41d1-9600-2ba279453c13",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FfrpwdTL82xZTvrpmjlag%2F17900847626960.jpg?alt=media&token=cf3f6bea-4c75-41d1-9600-2ba279453c13"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "luca-beso-de-dante-vintage",
    "title": "Luca Beso de Dante vintage",
    "description": "LUCA\nDefendendo o vinho argentino\nEstudando a vinificação em grandes altitudes\nDescobrindo o terroir das montanhas\nEntendendo o solo até cada rocha, inseto, micróbio e videira\n\nUnindo Malbec com um toque de Cabernet Sauvignon\nCriando vinhos extraordinários\nFazendo história\n\nLaura Catena",
    "category": "Vinho tinto",
    "priceCents": 32000,
    "wholesaleCents": 26400,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fg0QFJ1VwKudullRvaJL0%2F17773947303720.jpg?alt=media&token=6d479ca4-e4c3-4d2e-9a4f-6109970b0854",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fg0QFJ1VwKudullRvaJL0%2F17773947303720.jpg?alt=media&token=6d479ca4-e4c3-4d2e-9a4f-6109970b0854"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "quebra-nozes",
    "title": "Quebra Nozes",
    "description": "Frisante",
    "category": "Vinho branco",
    "priceCents": 3300,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FgyFbtW8slC6AbGu2p0c7%2F17733220685630.jpg?alt=media&token=b9c39e83-f892-4791-b9f4-513bff9fa8cb",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FgyFbtW8slC6AbGu2p0c7%2F17733220685630.jpg?alt=media&token=b9c39e83-f892-4791-b9f4-513bff9fa8cb"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "fettuccine-misto-300g",
    "title": "Fettuccine misto 300g",
    "description": "",
    "category": "Macarrão",
    "priceCents": 1100,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FhJYGcdrCuaiS1WTpNvyO%2F17944913791157400.jpg?alt=media&token=b8a7b317-e1b4-4f22-a71f-aec8dd9a1149",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FhJYGcdrCuaiS1WTpNvyO%2F17944913791157400.jpg?alt=media&token=b8a7b317-e1b4-4f22-a71f-aec8dd9a1149"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "doce-de-doce-de-leite",
    "title": "Doce de doce de leite",
    "description": "Aprox 410g",
    "category": "Doces",
    "priceCents": 1990,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FhJy97Z1BNHbfNVO662aD%2F17823898077660.jpg?alt=media&token=58cec219-47a5-4f37-9683-8085a53082bd",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FhJy97Z1BNHbfNVO662aD%2F17823898077660.jpg?alt=media&token=58cec219-47a5-4f37-9683-8085a53082bd"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "chourico-com-paprica-doce",
    "title": "Chouriço com paprica doce",
    "description": "",
    "category": "Defumados",
    "priceCents": 3000,
    "wholesaleCents": 2800,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FhQtXv2VOnmL5XVcioCyN%2F17769520569000.jpg?alt=media&token=9b606191-3ef4-4c4f-8ec6-5e00979cd4b9",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FhQtXv2VOnmL5XVcioCyN%2F17769520569000.jpg?alt=media&token=9b606191-3ef4-4c4f-8ec6-5e00979cd4b9"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "queijo-curado-cremoso",
    "title": "Queijo curado cremoso",
    "description": "Queijo de Vaca Curado Cremoso\nInspirado nos queijos portugueses da Serra da Estrela e feito especialmente com leite de vaca, é um queijo que passa por uma maturação de 40 dias. Como o nome diz, sua massa é cremosa e tem cor amarelada. Saboreie como queijo de mesa acompanhado de pães e torradas.\n250g",
    "category": "Queijo de vaca",
    "priceCents": 2200,
    "wholesaleCents": 1390,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FhY4eTPp9SmlyyUlXDVFZ%2F17682296966260.jpg?alt=media&token=3627be88-85f0-4493-9e1b-9f60bc11ce2f",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FhY4eTPp9SmlyyUlXDVFZ%2F17682296966260.jpg?alt=media&token=3627be88-85f0-4493-9e1b-9f60bc11ce2f"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "queijo-chevrotin",
    "title": "Queijo chevrotin",
    "description": "nosso chevrotin é o resultado da uniao perfeita entre ciencia francesa e a paixao de 40+ anos pela queijaria artesanal. Cada fatia conta uma história de transformação, onde o Penicillium candidum trabalha incansavelmente para criar texturas e sabores unicos.",
    "category": "Queijo de cabra",
    "priceCents": 1500,
    "wholesaleCents": 1490,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FhYpHpyH6iZRxqhQOwiRj%2F17682316209930.jpg?alt=media&token=20e06b50-4db0-42ae-9a13-655685c9bb47",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FhYpHpyH6iZRxqhQOwiRj%2F17682316209930.jpg?alt=media&token=20e06b50-4db0-42ae-9a13-655685c9bb47"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "prahova-valleu-2020-demisec-romeno",
    "title": "Prahova Valleu 2020 Demisec Romeno",
    "description": "",
    "category": "Vinho tinto",
    "priceCents": 6000,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FhaXM2CuA23fp2bV9tvrI%2F17690037347680.jpg?alt=media&token=21cc8d76-844e-40e4-baca-fa6470f4a0a4",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FhaXM2CuA23fp2bV9tvrI%2F17690037347680.jpg?alt=media&token=21cc8d76-844e-40e4-baca-fa6470f4a0a4"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "adega-coop-ponte-da-barca-loureiro-premium",
    "title": "Adega Coop Ponte da Barca Loureiro Premium",
    "description": "Tipo: Vinho branco seco\n\nVinho branco português da região dos Vinhos Verdes, sub-região do Lima, elaborado com a uva Loureiro. Apresenta coloração amarelo-palha e aromas frescos de frutas cítricas e notas florais. Em boca é leve, refrescante e equilibrado, com boa acidez e final limpo. Um vinho jovem, aromático e muito fácil de beber.\n\nHarmoniza com peixes, frutos do mar, saladas, pratos leves e cozinha mediterrânea.",
    "category": "Vinho branco",
    "priceCents": 6300,
    "wholesaleCents": 5800,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FiS2NDYU157RD8IwbcFwT%2F17683925976390.jpg?alt=media&token=713324e4-defa-4d8c-b783-c280002fdf42",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FiS2NDYU157RD8IwbcFwT%2F17683925976390.jpg?alt=media&token=713324e4-defa-4d8c-b783-c280002fdf42"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "super-bock-long-neck",
    "title": "Super bock long neck",
    "description": "",
    "category": "Cerveja",
    "priceCents": 700,
    "wholesaleCents": 630,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FiTe8rGxuz9njKkCS6QzR%2F17728904539780.jpg?alt=media&token=aa89f000-8dcc-4b75-b8bf-333d57be11f4",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FiTe8rGxuz9njKkCS6QzR%2F17728904539780.jpg?alt=media&token=aa89f000-8dcc-4b75-b8bf-333d57be11f4"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "licor-de-ginja-vila-das-rainhas",
    "title": "Licor de ginja vila das rainhas",
    "description": "",
    "category": "Licor",
    "priceCents": 13890,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FiwcvIVm1RDw9a8tdz16q%2F17861316724330.jpg?alt=media&token=37359e05-b56a-41f6-b9ee-4a3cc4e71520",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FiwcvIVm1RDw9a8tdz16q%2F17861316724330.jpg?alt=media&token=37359e05-b56a-41f6-b9ee-4a3cc4e71520"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "vinho-do-porto-dry-white-branco",
    "title": "Vinho do porto dry white branco",
    "description": "",
    "category": "Vinho do Porto",
    "priceCents": 5590,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FizdDL1fqogmx8dsZPQgM%2F17916459585700.jpg?alt=media&token=d5c647ce-4ea9-418d-8455-b7fca76c6c11",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FizdDL1fqogmx8dsZPQgM%2F17916459585700.jpg?alt=media&token=d5c647ce-4ea9-418d-8455-b7fca76c6c11"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "doce-de-laranja",
    "title": "Doce de laranja",
    "description": "",
    "category": "Doces",
    "priceCents": 4750,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FjIePkIx76yjLnggtDqXW%2F17855972918320.jpg?alt=media&token=90c45ea0-197b-4304-ba00-f7c081157d50",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FjIePkIx76yjLnggtDqXW%2F17855972918320.jpg?alt=media&token=90c45ea0-197b-4304-ba00-f7c081157d50"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "polen-60g-duarte",
    "title": "Polén 60g Duarte",
    "description": "",
    "category": "Mel",
    "priceCents": 2800,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FjItwGOJ2oFJOcv8h2NbW%2F17746211529420.jpg?alt=media&token=7cd67575-e3a9-4e29-86d1-59957f7ef2a6",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FjItwGOJ2oFJOcv8h2NbW%2F17746211529420.jpg?alt=media&token=7cd67575-e3a9-4e29-86d1-59957f7ef2a6"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "doce-de-abobora",
    "title": "Doce de abobora",
    "description": "",
    "category": "Enfrascados",
    "priceCents": 2500,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FjkQYBZ2vx5hl4x8ukU2f%2F17907041265590.jpg?alt=media&token=8ce0b077-40c8-4b0e-8f14-a275e286fbcb",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FjkQYBZ2vx5hl4x8ukU2f%2F17907041265590.jpg?alt=media&token=8ce0b077-40c8-4b0e-8f14-a275e286fbcb"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "encostas-do-peso",
    "title": "Encostas do Peso",
    "description": "Vinho tinto seco\nVinho tinto português de perfil leve a médio corpo, com coloração rubi e aromas de frutas vermelhas maduras, acompanhadas de notas sutis de especiarias. Em boca é equilibrado, macio e fácil de beber.\n\nHarmoniza com carnes grelhadas, massas, pratos do dia a dia e queijos suaves.",
    "category": "Vinho tinto",
    "priceCents": 3400,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FjnugWT16Jj2miYpccXIt%2F17690030643250.jpg?alt=media&token=b947d1e4-a211-4c15-b79d-ed625e5b3060",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FjnugWT16Jj2miYpccXIt%2F17690030643250.jpg?alt=media&token=b947d1e4-a211-4c15-b79d-ed625e5b3060"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "lello-douro-2022",
    "title": "Lello Douro 2022",
    "description": "",
    "category": "Vinho tinto",
    "priceCents": 6200,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FkKAtompkiyu9TR60sn5u%2F17761692454250.jpg?alt=media&token=f7286154-83d2-4d4e-8156-1df001a81e94",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FkKAtompkiyu9TR60sn5u%2F17761692454250.jpg?alt=media&token=f7286154-83d2-4d4e-8156-1df001a81e94"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "doce-de-castanha-quinta-da-vo",
    "title": "Doce de castanha quinta da vo",
    "description": "",
    "category": "Enfrascados",
    "priceCents": 2200,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FkQoxX3vcgmrm95GWeNgK%2F17907039357160.jpg?alt=media&token=2474f98f-245e-44fd-824f-50ae0e51ede4",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FkQoxX3vcgmrm95GWeNgK%2F17907039357160.jpg?alt=media&token=2474f98f-245e-44fd-824f-50ae0e51ede4"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "favos-de-mel-duarte",
    "title": "Favos de mel Duarte",
    "description": "",
    "category": "Mel",
    "priceCents": 5600,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FkSFguTrEHULernfD0jna%2F17737559030180.jpg?alt=media&token=b3e5e38a-1ca6-4114-abf3-730e33dd32ab",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FkSFguTrEHULernfD0jna%2F17737559030180.jpg?alt=media&token=b3e5e38a-1ca6-4114-abf3-730e33dd32ab"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "di-mallo",
    "title": "Di Mallo",
    "description": "",
    "category": "Vinho tinto",
    "priceCents": 2700,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FkWQN64IZ0npGNRd7SG04%2F17690035778730.jpg?alt=media&token=253d9075-7642-4fa4-be42-42065b7e74e2",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FkWQN64IZ0npGNRd7SG04%2F17690035778730.jpg?alt=media&token=253d9075-7642-4fa4-be42-42065b7e74e2"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "cobo-franco-cabernet",
    "title": "Cobo Franco cabernet",
    "description": "",
    "category": "Vinho tinto",
    "priceCents": 28000,
    "wholesaleCents": 19900,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FkudT9AvOcZBcdNZqRUsN%2F17751363370110.jpg?alt=media&token=e9f0d1e1-a2b3-4af6-95f6-9dd3cf750f25",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FkudT9AvOcZBcdNZqRUsN%2F17751363370110.jpg?alt=media&token=e9f0d1e1-a2b3-4af6-95f6-9dd3cf750f25",
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FkudT9AvOcZBcdNZqRUsN%2F17751363370301.jpg?alt=media&token=55de6982-5bc3-435a-b283-30dc574c8392"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "queijo-meia-cura",
    "title": "Queijo meia cura",
    "description": "Meia Cura\nO queijo Meia Cura tem como característica a sua cor amarelada, a sua textura macia e saborosa. Perfeito para comer com pães, em sanduíches quentes acompanhado de carnes.\n400g",
    "category": "Queijo de vaca",
    "priceCents": 3600,
    "wholesaleCents": 2450,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FlRtrLDOJVq0n4Lbzx5KA%2F17682298762720.jpg?alt=media&token=5ec871c6-09fb-43c1-9833-21907c93eece",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FlRtrLDOJVq0n4Lbzx5KA%2F17682298762720.jpg?alt=media&token=5ec871c6-09fb-43c1-9833-21907c93eece"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "azeitona-preta",
    "title": "Azeitona preta",
    "description": "",
    "category": "Enfrascados",
    "priceCents": 2600,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fls4SvnyszwFa5rT8EwGY%2F17691915746250.jpg?alt=media&token=9f6cce5b-3913-4ce7-896b-4fb58a6fdb2a",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fls4SvnyszwFa5rT8EwGY%2F17691915746250.jpg?alt=media&token=9f6cce5b-3913-4ce7-896b-4fb58a6fdb2a"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "adega-de-borba-doc-alentejo",
    "title": "Adega de borba doc alentejo",
    "description": "",
    "category": "Vinho tinto",
    "priceCents": 5700,
    "wholesaleCents": 5590,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fm71E9VqdCAXEWYvKqy5H%2F17861314938860.jpg?alt=media&token=11e053b7-fc2f-4576-bd96-57ea8f26a6bb",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fm71E9VqdCAXEWYvKqy5H%2F17861314938860.jpg?alt=media&token=11e053b7-fc2f-4576-bd96-57ea8f26a6bb"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "lombo-suino",
    "title": "Lombo suíno",
    "description": "",
    "category": "Defumados",
    "priceCents": 7500,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FmXcjMpZHoyAkwshp1FPE%2F17692547316850.jpg?alt=media&token=fc40d07f-2af1-482c-a83e-509c521f3ef2",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FmXcjMpZHoyAkwshp1FPE%2F17692547316850.jpg?alt=media&token=fc40d07f-2af1-482c-a83e-509c521f3ef2"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "meia-palavra-2",
    "title": "Meia Palavra",
    "description": "5l acompanha sacola e torneira",
    "category": "Bags",
    "priceCents": 12900,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FmsdW0utJ3E495H9NJsX5%2F17682403282940.jpg?alt=media&token=a5c50c50-0c39-40a9-a3b5-54099a255374",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FmsdW0utJ3E495H9NJsX5%2F17682403282940.jpg?alt=media&token=a5c50c50-0c39-40a9-a3b5-54099a255374"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "grao-de-bico",
    "title": "Grao de bico",
    "description": "Ja cozido",
    "category": "Enfrascados",
    "priceCents": 1490,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FnPKzEsYwcQZa5ZQRnXrB%2F17682393589730.jpg?alt=media&token=4c546c18-d243-4ae5-b635-49768f9db63f",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FnPKzEsYwcQZa5ZQRnXrB%2F17682393589730.jpg?alt=media&token=4c546c18-d243-4ae5-b635-49768f9db63f"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "atum-solido-em-oleo",
    "title": "Atum solido em oleo",
    "description": "",
    "category": "Enlatados",
    "priceCents": 1800,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FnumSQ1FzZGIFyUPYthcb%2F17962365572131710.jpg?alt=media&token=7f106f8c-f179-404b-ac75-1a3045785a19",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FnumSQ1FzZGIFyUPYthcb%2F17962365572131710.jpg?alt=media&token=7f106f8c-f179-404b-ac75-1a3045785a19"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "feijao-fradinho",
    "title": "Feijao fradinho",
    "description": "Ja cozido",
    "category": "Enfrascados",
    "priceCents": 1490,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fo3OvQTsJ56kuDNoGagtt%2F17682394980340.jpg?alt=media&token=2722b64c-cba3-44b9-badc-1274b4b4f8d5",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fo3OvQTsJ56kuDNoGagtt%2F17682394980340.jpg?alt=media&token=2722b64c-cba3-44b9-badc-1274b4b4f8d5"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "casquinha-de-siri",
    "title": "Casquinha de siri",
    "description": "Aproximadamente 400g",
    "category": "Congelados",
    "priceCents": 3000,
    "wholesaleCents": 2990,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FoAkruECNh13vKXZ2rD00%2F17779243542290.jpg?alt=media&token=8a63b35a-36e4-42c7-87be-3bf42499da70",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FoAkruECNh13vKXZ2rD00%2F17779243542290.jpg?alt=media&token=8a63b35a-36e4-42c7-87be-3bf42499da70"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "adega-de-borba-rotulo-cortica-reserva",
    "title": "Adega de borba rotulo cortiça reserva",
    "description": "",
    "category": "Vinho tinto",
    "priceCents": 13690,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FoCAZns0INYNn6qoYvXVX%2F17861323165110.jpg?alt=media&token=62fd1012-eedb-4bb1-916d-0ad789ca5e20",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FoCAZns0INYNn6qoYvXVX%2F17861323165110.jpg?alt=media&token=62fd1012-eedb-4bb1-916d-0ad789ca5e20"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "tomate-seco-em-azeite",
    "title": "Tomate seco em azeite",
    "description": "",
    "category": "Enfrascados",
    "priceCents": 2500,
    "wholesaleCents": 2290,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FogFlTThkDBEKFcH7cG2q%2F17858599560710.jpg?alt=media&token=0ab5e87d-6c03-43ed-a5ba-eb2040d946e6",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FogFlTThkDBEKFcH7cG2q%2F17858599560710.jpg?alt=media&token=0ab5e87d-6c03-43ed-a5ba-eb2040d946e6",
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FogFlTThkDBEKFcH7cG2q%2F17858599560931.jpg?alt=media&token=d19632a6-aca6-49b6-afae-f8b029c8f762"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "queijo-minas-frescal-com-sal",
    "title": "Queijo minas frescal com sal",
    "description": "Minas Frescal\nNosso premiado queijo frescal, é tão fresquinho que carrega o gosto da roça! \n500g",
    "category": "Queijo de vaca",
    "priceCents": 2500,
    "wholesaleCents": 1850,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FoljQcplxZu40xc8jlt1U%2F17682299251720.jpg?alt=media&token=64631a03-ea57-4d13-acfa-ed6ea6135dcb",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FoljQcplxZu40xc8jlt1U%2F17682299251720.jpg?alt=media&token=64631a03-ea57-4d13-acfa-ed6ea6135dcb"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "redondo-doc-alentejano",
    "title": "Redondo DOC alentejano",
    "description": "Vinho tinto seco\nVinho tinto português da região do Alentejo, com coloração rubi intensa e aromas de frutas vermelhas e negras, acompanhadas de notas de especiarias. Em boca é estruturado, equilibrado, com taninos presentes e final agradável.\n\nHarmoniza com carnes vermelhas, pratos típicos portugueses, massas com molhos encorpados e queijos curados.",
    "category": "Vinho tinto",
    "priceCents": 5100,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FpaXnroNYVprJ9cByLC41%2F17690009756890.jpg?alt=media&token=6b4f75a2-c4a7-4a76-b11d-426e76645663",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FpaXnroNYVprJ9cByLC41%2F17690009756890.jpg?alt=media&token=6b4f75a2-c4a7-4a76-b11d-426e76645663"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "quinta-dos-murcas-minas",
    "title": "Quinta dos Murças Minas",
    "description": "Tipo: Vinho tinto seco\n\nVinho tinto português da região do Douro, produzido pela Quinta dos Murças. Apresenta aromas de frutas vermelhas maduras, com notas minerais e leve toque de especiarias. Em boca é equilibrado, elegante e estruturado, com taninos firmes e final persistente. Expressa bem o terroir duriense.\n\nHarmoniza com carnes vermelhas, pratos assados e cozinha portuguesa.",
    "category": "Vinho tinto",
    "priceCents": 11100,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FpkjPdD1lZpoFtMTCNH7b%2F17683962854600.jpg?alt=media&token=624f765f-978c-456e-b261-3f314c77f4bc",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FpkjPdD1lZpoFtMTCNH7b%2F17683962854600.jpg?alt=media&token=624f765f-978c-456e-b261-3f314c77f4bc"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "chourico-pata-negra",
    "title": "Chouriço Pata negra",
    "description": "",
    "category": "Defumados",
    "priceCents": 5300,
    "wholesaleCents": 4090,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fpp467j5znjIdHUrN6Svu%2F17858597684620.jpg?alt=media&token=b62d2457-edb0-462b-a1da-a98f1150c5b4",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fpp467j5znjIdHUrN6Svu%2F17858597684620.jpg?alt=media&token=b62d2457-edb0-462b-a1da-a98f1150c5b4",
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fpp467j5znjIdHUrN6Svu%2F17858597684851.jpg?alt=media&token=68c2e344-28f7-4f71-852c-314746fcb4a4"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "dadinho-de-doce-de-leite-com-amendoim",
    "title": "Dadinho de doce de leite com amendoim",
    "description": "",
    "category": "Doces",
    "priceCents": 1190,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fq6NT24TSxy5JAEuzvmdA%2F17855972481130.jpg?alt=media&token=80a5c5ba-edce-47ff-be02-c3cd30025209",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fq6NT24TSxy5JAEuzvmdA%2F17855972481130.jpg?alt=media&token=80a5c5ba-edce-47ff-be02-c3cd30025209"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "crios-2019-mendoza",
    "title": "Crios 2019 - Mendoza",
    "description": "Vinho tinto seco\nVinho tinto argentino elaborado a partir de um blend de uvas selecionadas. Apresenta coloração rubi intensa e aromas de frutas vermelhas e negras maduras, com notas sutis de especiarias. Em boca é equilibrado, macio e envolvente, com taninos suaves e final agradável.\n\nHarmoniza com carnes grelhadas, massas, pizzas e tábuas de frios.",
    "category": "Vinho tinto",
    "priceCents": 7800,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FqBW1GVQrgKn6TCz0cE3v%2F17690021512230.jpg?alt=media&token=86bfb4df-2405-48a5-a9d9-7b650fa664cd",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FqBW1GVQrgKn6TCz0cE3v%2F17690021512230.jpg?alt=media&token=86bfb4df-2405-48a5-a9d9-7b650fa664cd"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "talharim-paglie-e-fieno-300g",
    "title": "Talharim paglie e fieno 300g",
    "description": "",
    "category": "Macarrão",
    "priceCents": 1100,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FqJXPpwCcTmPPAUBVvcUd%2F17944914813452780.jpg?alt=media&token=7719c163-d70c-48f9-b632-2e03835385b3",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FqJXPpwCcTmPPAUBVvcUd%2F17944914813452780.jpg?alt=media&token=7719c163-d70c-48f9-b632-2e03835385b3"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "cachaca-prime",
    "title": "Cachaça Prime",
    "description": "Cachaça mineira, direto de alambique",
    "category": "Cachaça",
    "priceCents": 2000,
    "wholesaleCents": 1900,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FqlTYWRFMIbABH4h6b82j%2F17720286852250.jpg?alt=media&token=01985691-18f8-4461-a582-2edfb2c3d62c",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FqlTYWRFMIbABH4h6b82j%2F17720286852250.jpg?alt=media&token=01985691-18f8-4461-a582-2edfb2c3d62c"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "conde-de-armamar-tinto-meio-seco",
    "title": "Conde de armamar tinto meio seco",
    "description": "",
    "category": "Vinho tinto",
    "priceCents": 5500,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FrHzTBVNCXE4BSRexDpHW%2F17920065063080.jpg?alt=media&token=70e4d9c5-d332-45af-9a4e-921110eee2a5",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FrHzTBVNCXE4BSRexDpHW%2F17920065063080.jpg?alt=media&token=70e4d9c5-d332-45af-9a4e-921110eee2a5"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "pimenta-piri-piri-soft",
    "title": "Pimenta Piri-Piri soft",
    "description": "",
    "category": "Enfrascados",
    "priceCents": 2000,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FrQPLdWWlEZS647gJIT5g%2F17858603491590.jpg?alt=media&token=5aadd3f9-cea9-49aa-a292-f02a7a947ce6",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FrQPLdWWlEZS647gJIT5g%2F17858603491590.jpg?alt=media&token=5aadd3f9-cea9-49aa-a292-f02a7a947ce6"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "azeite-mondegao-garrafa",
    "title": "Azeite Mondegão garrafa",
    "description": "Garrafa 500ml",
    "category": "Azeite",
    "priceCents": 4400,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FrSkHL7Q6vc1MgC1rpRyb%2F17682375694480.jpg?alt=media&token=e71a2757-c780-484a-87b8-be08c8eac4df",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FrSkHL7Q6vc1MgC1rpRyb%2F17682375694480.jpg?alt=media&token=e71a2757-c780-484a-87b8-be08c8eac4df"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "queijo-tipo-serra-da-estrela",
    "title": "Queijo tipo serra da estrela",
    "description": "",
    "category": "Queijo de ovelha",
    "priceCents": 2490,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FrkVIB43cQp3hDh6lQDhE%2F17748932825990.jpg?alt=media&token=fad475ce-8f02-4d12-8059-553c20cb97ad",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FrkVIB43cQp3hDh6lQDhE%2F17748932825990.jpg?alt=media&token=fad475ce-8f02-4d12-8059-553c20cb97ad"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "saturno-reserva-2019",
    "title": "Saturno Reserva 2019",
    "description": "Vinho tinto seco\nVinho tinto português do Alentejo, elaborado com Alicante Bouschet, Touriga Nacional e Syrah. Apresenta coloração rubi profunda e aromas de frutas negras maduras, especiarias e leve toque de madeira. Em boca é encorpado, estruturado e elegante, com taninos presentes e final persistente.\n\nHarmoniza com carnes vermelhas, assados, pratos de caça e queijos curados.",
    "category": "Vinho tinto",
    "priceCents": 10200,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FsHGtYpnWSCgbnAvzednL%2F17690016366450.jpg?alt=media&token=333d7e8d-eb88-430d-bf25-bae422c38bf8",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FsHGtYpnWSCgbnAvzednL%2F17690016366450.jpg?alt=media&token=333d7e8d-eb88-430d-bf25-bae422c38bf8"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "copa",
    "title": "Copa",
    "description": "",
    "category": "Defumados",
    "priceCents": 5600,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FsN5dHPG799a4v8DLavYX%2F17692546431700.jpg?alt=media&token=e2fd51bc-f21b-419b-9b1e-b628f7305fe3",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FsN5dHPG799a4v8DLavYX%2F17692546431700.jpg?alt=media&token=e2fd51bc-f21b-419b-9b1e-b628f7305fe3"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "carpaccio-cara-preta",
    "title": "Carpaccio cara preta",
    "description": "Fatias bem finas de lagarto.\n200g",
    "category": "Congelados",
    "priceCents": 3900,
    "wholesaleCents": 3750,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FsfOm9WCOezioIWTdLjvQ%2F17682396441460.jpg?alt=media&token=71e4a83e-face-4c1a-86e3-ae9c881706cc",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FsfOm9WCOezioIWTdLjvQ%2F17682396441460.jpg?alt=media&token=71e4a83e-face-4c1a-86e3-ae9c881706cc"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "ponta-da-barca-1-litro-vinho-verde",
    "title": "Ponta da barca 1 Litro vinho verde",
    "description": "Um vinho branco português leve, fresco e muito agradável, produzido pela tradicional Adega Ponte da Barca, na região dos Vinhos Verdes. Apresenta coloração amarelo-palha com reflexos esverdeados, aromas delicados de frutas cítricas, maçã verde e notas florais. Em boca é equilibrado, com acidez refrescante, corpo leve e final limpo, tornando-se uma excelente opção para dias quentes ou momentos descontraídos.\n\nHarmonização:\nIdeal para acompanhar peixes grelhados, frutos do mar, sushi e sashimi, saladas, carnes brancas, queijos frescos e massas com molhos leves. Também é uma ótima escolha para servir como aperitivo.\n\nTemperatura de serviço: 8°C a 10°C.\n\nPerfil: Leve • Fresco • Frutado • Refrescante.",
    "category": "Vinho branco",
    "priceCents": 3790,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Ft7LF6GuoQ6K5mzp4SgVp%2F17830865734650.jpg?alt=media&token=fbf3dd60-1081-41c6-b943-96ec73cbc37e",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Ft7LF6GuoQ6K5mzp4SgVp%2F17830865734650.jpg?alt=media&token=fbf3dd60-1081-41c6-b943-96ec73cbc37e"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "salame-tipo-italiano",
    "title": "Salame tipo Italiano",
    "description": "100gramas",
    "category": "Defumados",
    "priceCents": 1150,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Ft93bTVOFfWW5d6cO86Be%2F17748748583860.jpg?alt=media&token=cde79f10-e3cc-46c8-850d-e62669bcfd1d",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Ft93bTVOFfWW5d6cO86Be%2F17748748583860.jpg?alt=media&token=cde79f10-e3cc-46c8-850d-e62669bcfd1d",
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Ft93bTVOFfWW5d6cO86Be%2F17748748584051.jpg?alt=media&token=d3289b31-07b2-491b-97f2-b2e46fcba0a7"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "vinho-ea-tinto-trincadeira",
    "title": "Vinho Ea tinto trincadeira",
    "description": "",
    "category": "Vinho tinto",
    "priceCents": 7900,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FtyTiDRN1ZD0IpJeMzQwR%2F17916464267050.jpg?alt=media&token=62c89061-7d64-4a60-b22a-f6e85cccbb3f",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FtyTiDRN1ZD0IpJeMzQwR%2F17916464267050.jpg?alt=media&token=62c89061-7d64-4a60-b22a-f6e85cccbb3f"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "sardinha-com-molho-de-tomate",
    "title": "Sardinha com molho de tomate",
    "description": "",
    "category": "Enlatados",
    "priceCents": 1900,
    "wholesaleCents": 1700,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FuLVx4G8HXuoPjR0XnwiV%2F17728041951770.jpg?alt=media&token=517ceeb5-0d09-4c7c-ad90-f82d2e323c00",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FuLVx4G8HXuoPjR0XnwiV%2F17728041951770.jpg?alt=media&token=517ceeb5-0d09-4c7c-ad90-f82d2e323c00"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "geleia-de-goiaba",
    "title": "Geleia de goiaba",
    "description": "",
    "category": "Doces",
    "priceCents": 1490,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FuUGXgDDcUCioi9xMkFDx%2F17855252432270.jpg?alt=media&token=49d4f0d4-1b22-4fa1-a864-7c4c03b86031",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FuUGXgDDcUCioi9xMkFDx%2F17855252432270.jpg?alt=media&token=49d4f0d4-1b22-4fa1-a864-7c4c03b86031"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "azeite-beirao-da-serra",
    "title": "Azeite Beirao da Serra",
    "description": "",
    "category": "Azeite",
    "priceCents": 3305,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FuYrWafrr9acvFYyZEdxk%2F17739418992330.jpg?alt=media&token=f3a6664e-e8e7-4383-93cb-6a551c7cac57",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FuYrWafrr9acvFYyZEdxk%2F17739418992330.jpg?alt=media&token=f3a6664e-e8e7-4383-93cb-6a551c7cac57"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "vinho-tinto-ea-cartuxa",
    "title": "Vinho tinto EA cartuxa",
    "description": "",
    "category": "Vinho tinto",
    "priceCents": 5900,
    "wholesaleCents": 5699,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FuzejTCWODkIPjvCS8zQ1%2F17861317664720.jpg?alt=media&token=c8de193c-f6fe-47be-a516-58f73651d961",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FuzejTCWODkIPjvCS8zQ1%2F17861317664720.jpg?alt=media&token=c8de193c-f6fe-47be-a516-58f73651d961"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "licor-de-doce-de-leite",
    "title": "Licor de doce de leite",
    "description": "",
    "category": "Licor",
    "priceCents": 3490,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fv1pMXDFiYLMqnMVHTZTT%2F17823899625780.jpg?alt=media&token=0c68e587-8b53-494a-a18c-ae98cfc69dff",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fv1pMXDFiYLMqnMVHTZTT%2F17823899625780.jpg?alt=media&token=0c68e587-8b53-494a-a18c-ae98cfc69dff"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "pinta-negra-2014-lisboa",
    "title": "Pinta Negra 2014 - Lisboa",
    "description": "Vinho tinto seco\nVinho tinto português da região de Lisboa, com coloração rubi intensa e aromas de frutas vermelhas e negras, acompanhadas de notas sutis de especiarias. Em boca é macio, equilibrado e agradável.\n\nHarmoniza com carnes grelhadas, massas, pizzas e tábuas de frios.",
    "category": "Vinho tinto",
    "priceCents": 4600,
    "wholesaleCents": 3700,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fv6XnaPeJk8hW0C3hvRWH%2F17690029501480.jpg?alt=media&token=dd9762ec-c63c-404e-be25-a7ebc4f56e9a",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fv6XnaPeJk8hW0C3hvRWH%2F17690029501480.jpg?alt=media&token=dd9762ec-c63c-404e-be25-a7ebc4f56e9a"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "parmesao",
    "title": "Parmesão",
    "description": "O queijo Parmesão é maturado por 3 meses até o ponto em que sua massa ainda é macia e seu sabor começa a ficar acentuado. Perfeito para receitas de comida italiana mas também não dispensa sem comido como queijo de mesa.\n300g aprox",
    "category": "Queijo de vaca",
    "priceCents": 2900,
    "wholesaleCents": 2000,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FvBWQq3zf4yT7MgaQ0qTN%2F17715122116870.jpg?alt=media&token=f1edde5a-1bf0-482d-8b01-d86576966d4e",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FvBWQq3zf4yT7MgaQ0qTN%2F17715122116870.jpg?alt=media&token=f1edde5a-1bf0-482d-8b01-d86576966d4e"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "spaguetti-300g",
    "title": "Spaguetti 300g",
    "description": "",
    "category": "Macarrão",
    "priceCents": 1100,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FvFqVoHta1vdqbqLdAKS9%2F17944908655251000.jpg?alt=media&token=3da3e773-0bfd-4366-a9e2-4bf98862adb8",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FvFqVoHta1vdqbqLdAKS9%2F17944908655251000.jpg?alt=media&token=3da3e773-0bfd-4366-a9e2-4bf98862adb8"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "mel-1l-adega",
    "title": "Mel 1l Adega",
    "description": "",
    "category": "Mel",
    "priceCents": 8900,
    "wholesaleCents": 84,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FvHOYZABIWdbs2SNmjtTK%2F17748924702220.jpg?alt=media&token=d6ea2be0-d6e9-43c3-9363-435ec4f49684",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FvHOYZABIWdbs2SNmjtTK%2F17748924702220.jpg?alt=media&token=d6ea2be0-d6e9-43c3-9363-435ec4f49684"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "chourico-magro",
    "title": "Chouriço magro",
    "description": "",
    "category": "Defumados",
    "priceCents": 3000,
    "wholesaleCents": 2600,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FwG01h3EbWPAVjWB2RE8o%2F17692544453500.jpg?alt=media&token=57013274-9c3c-47a3-a0aa-20df0febf6f7",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FwG01h3EbWPAVjWB2RE8o%2F17692544453500.jpg?alt=media&token=57013274-9c3c-47a3-a0aa-20df0febf6f7"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "tremocos-quinta-d-avo",
    "title": "Tremoços quinta d’ Avó",
    "description": "",
    "category": "Enfrascados",
    "priceCents": 1400,
    "wholesaleCents": 1290,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FwNzOjGlCiLSfSE0mHbQx%2F17858599966990.jpg?alt=media&token=8a60db48-053c-41b7-8dd3-35bf3a82e889",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FwNzOjGlCiLSfSE0mHbQx%2F17858599966990.jpg?alt=media&token=8a60db48-053c-41b7-8dd3-35bf3a82e889",
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FwNzOjGlCiLSfSE0mHbQx%2F17858599967231.jpg?alt=media&token=e56a9e4f-b0ad-4a10-965c-408689e15eb4"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "propolis-duarte-30ml",
    "title": "Propolis Duarte 30ml",
    "description": "",
    "category": "Mel",
    "priceCents": 2800,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fwc4Utx47vdtDT7OdUTF3%2F17748925069000.jpg?alt=media&token=446c631f-6c04-45ba-93e2-b16318033a6d",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fwc4Utx47vdtDT7OdUTF3%2F17748925069000.jpg?alt=media&token=446c631f-6c04-45ba-93e2-b16318033a6d"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "mel-cristalizado-cipo-uva-duarte",
    "title": "Mel cristalizado cipó uva Duarte",
    "description": "",
    "category": "Mel",
    "priceCents": 5600,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FwpFL8kXTGgvwcojFbuNi%2F17746210973150.jpg?alt=media&token=ed584cf5-d721-4473-8659-fd33a91f3a0f",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FwpFL8kXTGgvwcojFbuNi%2F17746210973150.jpg?alt=media&token=ed584cf5-d721-4473-8659-fd33a91f3a0f"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "doce-de-mamao",
    "title": "Doce de mamão",
    "description": "",
    "category": "Doces",
    "priceCents": 4790,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FwwcA5noElkg1Y71ezHDU%2F17823899265440.jpg?alt=media&token=87712c3d-d99b-4f09-bf80-e4382c4832f3",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FwwcA5noElkg1Y71ezHDU%2F17823899265440.jpg?alt=media&token=87712c3d-d99b-4f09-bf80-e4382c4832f3"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "fettuccine-pimenta-caiena-300g",
    "title": "Fettuccine pimenta caiena 300g",
    "description": "",
    "category": "Macarrão",
    "priceCents": 1100,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FwwyHQrdKyI0vKBmDbfuN%2F17944914072093130.jpg?alt=media&token=8a21e28e-f79e-4437-b540-4e6d3578fcaf",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FwwyHQrdKyI0vKBmDbfuN%2F17944914072093130.jpg?alt=media&token=8a21e28e-f79e-4437-b540-4e6d3578fcaf"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "azeite-colheita-dourada-bombona",
    "title": "Azeite colheita dourada bombona",
    "description": "",
    "category": "Azeite",
    "priceCents": 20000,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fx4AZAChHL1jkaSAkpnED%2F17907036619800.jpg?alt=media&token=71ef207d-f466-4c02-9dca-2b9cf3cba3b9",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fx4AZAChHL1jkaSAkpnED%2F17907036619800.jpg?alt=media&token=71ef207d-f466-4c02-9dca-2b9cf3cba3b9"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "batata-bb-fast-food",
    "title": "Batata bb fast food",
    "description": "2kg",
    "category": "Congelados",
    "priceCents": 4000,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fx7Rh077GVQv1V7Z4fNBP%2F17961420918988650.jpg?alt=media&token=6812bcdc-dc0b-4d07-bc36-cae7e500e60d",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fx7Rh077GVQv1V7Z4fNBP%2F17961420918988650.jpg?alt=media&token=6812bcdc-dc0b-4d07-bc36-cae7e500e60d"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "pimenta-jalapeno-verde",
    "title": "Pimenta jalapeno verde",
    "description": "",
    "category": "Enfrascados",
    "priceCents": 2590,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FxIeExcmCxxyVdTiZawne%2F17858605345250.jpg?alt=media&token=80a8dcdd-63fd-44ae-bfa4-8d66488172d1",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FxIeExcmCxxyVdTiZawne%2F17858605345250.jpg?alt=media&token=80a8dcdd-63fd-44ae-bfa4-8d66488172d1"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "ricota-fresca",
    "title": "Ricota fresca",
    "description": "Uma ricota artesanal com baixo teor de gordura e sabor salgadinho. Perceito para dietas e para acompanhar saladas e sanduíches.",
    "category": "Queijo de vaca",
    "priceCents": 1000,
    "wholesaleCents": 690,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FxJXfMb1PRfVqPSdMbLy3%2F17682290294570.jpg?alt=media&token=8900d7f1-aab6-4630-a0eb-b7b72cc87533",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FxJXfMb1PRfVqPSdMbLy3%2F17682290294570.jpg?alt=media&token=8900d7f1-aab6-4630-a0eb-b7b72cc87533"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "agua-mineral",
    "title": "Agua mineral.",
    "description": "510ml",
    "category": "Água",
    "priceCents": 200,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FxSp33Kw5v6lwqTIvfG7U%2F17760911815260.jpg?alt=media&token=fd85622d-c47c-4b65-9c46-44827b30c59f",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FxSp33Kw5v6lwqTIvfG7U%2F17760911815260.jpg?alt=media&token=fd85622d-c47c-4b65-9c46-44827b30c59f"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "posta-de-bacalhau-gadus-morhua",
    "title": "Posta de Bacalhau gadus morhua",
    "description": "800g de posta de bacalhau dessalgado congelado. Gagus Morhua",
    "category": "Congelados",
    "priceCents": 10280,
    "wholesaleCents": 9990,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fxf3vM6ivcDPU9Z3LED8o%2F17682371309720.jpg?alt=media&token=9a61d830-b0ff-4e19-bf2b-19a1c662782e",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fxf3vM6ivcDPU9Z3LED8o%2F17682371309720.jpg?alt=media&token=9a61d830-b0ff-4e19-bf2b-19a1c662782e"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "vinho-do-porto-tawny-tinto",
    "title": "Vinho do porto Tawny tinto",
    "description": "",
    "category": "Vinho do Porto",
    "priceCents": 5590,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fy2fNI1wzOElbrZBRtSrH%2F17916458958950.jpg?alt=media&token=647e54f3-ec7e-4bb7-838a-11a4e0616271",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fy2fNI1wzOElbrZBRtSrH%2F17916458958950.jpg?alt=media&token=647e54f3-ec7e-4bb7-838a-11a4e0616271"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "licor-de-amendoa-amarga-amendoeirinha",
    "title": "Licor de amendoa amarga amendoeirinha",
    "description": "",
    "category": "Licor",
    "priceCents": 9900,
    "wholesaleCents": 8990,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FyLC3uhaqA7lgdBu6rLr9%2F17861316018900.jpg?alt=media&token=05c4b6c5-0c99-48ac-830c-bd74073976b7",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FyLC3uhaqA7lgdBu6rLr9%2F17861316018900.jpg?alt=media&token=05c4b6c5-0c99-48ac-830c-bd74073976b7"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "talharim-misto-300g",
    "title": "Talharim misto 300g",
    "description": "",
    "category": "Macarrão",
    "priceCents": 1100,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FybYAo6ZBn19hO87riNGT%2F17944909518026890.jpg?alt=media&token=e7fc11c0-3311-4830-b90b-32274ada8d5b",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FybYAo6ZBn19hO87riNGT%2F17944909518026890.jpg?alt=media&token=e7fc11c0-3311-4830-b90b-32274ada8d5b"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "pappardelle-300g",
    "title": "Pappardelle 300g",
    "description": "",
    "category": "Macarrão",
    "priceCents": 1100,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FyqrMdWFQhuAW46UUomeG%2F17944909114335090.jpg?alt=media&token=47a311a1-44ca-4ad0-a71d-34dbc3f86bf1",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FyqrMdWFQhuAW46UUomeG%2F17944909114335090.jpg?alt=media&token=47a311a1-44ca-4ad0-a71d-34dbc3f86bf1"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "ovos-caipiras",
    "title": "Ovos caipiras",
    "description": "",
    "category": "Ovos",
    "priceCents": 142,
    "wholesaleCents": 80,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fz4b165MM6KwhXkzNfpPL%2F17763388381530.jpg?alt=media&token=8b3d2e7c-e32e-4c82-ba48-fb49e71c8454",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fz4b165MM6KwhXkzNfpPL%2F17763388381530.jpg?alt=media&token=8b3d2e7c-e32e-4c82-ba48-fb49e71c8454"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "provolone-com-ervas",
    "title": "Provolone com ervas",
    "description": "Queijo Provolone com ervas\nO queijo Provolone é compacto e tem sabor característico do seu processo de defumação.\nAqui usamos a queima do carvão vegetal em um processo 100% artesanal. Ótimo para comer como petisco, gratinado, fatiado.",
    "category": "Queijo de vaca",
    "priceCents": 2100,
    "wholesaleCents": 1750,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FzDrl253wJIMaCA1oXnRY%2F17682294029280.jpg?alt=media&token=7b4fdf11-481f-4a2e-967c-21c4016159f8",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FzDrl253wJIMaCA1oXnRY%2F17682294029280.jpg?alt=media&token=7b4fdf11-481f-4a2e-967c-21c4016159f8"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "fita-azul-celebration-reserva",
    "title": "Fita azul celebration reserva",
    "description": "Tipo: Espumante meio seco\nEspumante português de perfil equilibrado e festivo. Apresenta aromas frutados e florais, com borbulhas finas e boa cremosidade. Em boca é fresco, macio e harmonioso.\n\nIdeal para celebrações, brindes, entradas, canapés e pratos leves.",
    "category": "Espumante",
    "priceCents": 7100,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FzFCJ00apjA10XQod9SOX%2F17684153963450.jpg?alt=media&token=80fa2458-cf5d-4b2b-987e-5b03b8e006eb",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FzFCJ00apjA10XQod9SOX%2F17684153963450.jpg?alt=media&token=80fa2458-cf5d-4b2b-987e-5b03b8e006eb"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "don-luciano-verde",
    "title": "Don luciano verde",
    "description": "",
    "category": "Vinho branco",
    "priceCents": 3200,
    "wholesaleCents": null,
    "imageUrl": "",
    "gallery": [],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "doce-de-leite",
    "title": "Doce de leite",
    "description": "",
    "category": "Doces",
    "priceCents": 4690,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FzPOZ1dsDQ1GTXeqZHsKK%2F17823900934380.jpg?alt=media&token=625ac65d-3496-4686-830e-46fb15b613a2",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FzPOZ1dsDQ1GTXeqZHsKK%2F17823900934380.jpg?alt=media&token=625ac65d-3496-4686-830e-46fb15b613a2"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "cereja-ao-marrasquino-2",
    "title": "Cereja ao marrasquino",
    "description": "3,6 kg",
    "category": "Enlatados",
    "priceCents": 13800,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fzet2o828N6uwz1JKeGfj%2F17739419370000.jpg?alt=media&token=d3e15892-fc47-4a0c-912e-65c0edff4f21",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fzet2o828N6uwz1JKeGfj%2F17739419370000.jpg?alt=media&token=d3e15892-fc47-4a0c-912e-65c0edff4f21"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "doce-de-leite-200g",
    "title": "Doce de leite 200g",
    "description": "",
    "category": "Doces",
    "priceCents": 1390,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FzliBRN2xMHGwBX8DJ7tc%2F17823896679270.jpg?alt=media&token=0d447abb-c36c-4558-8925-2f3d018c2abd",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FzliBRN2xMHGwBX8DJ7tc%2F17823896679270.jpg?alt=media&token=0d447abb-c36c-4558-8925-2f3d018c2abd"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "encostas-de-penalva-dao",
    "title": "Encostas de Penalva DÃO",
    "description": "Vinho tinto seco\nVinho tinto português do Dão, com perfil leve a médio corpo, aromas de frutas vermelhas frescas e notas discretas de especiarias. Em boca é equilibrado, fresco e fácil de beber.\n\nHarmoniza com carnes grelhadas, massas simples, pratos do dia a dia e queijos suaves.",
    "category": "Vinho tinto",
    "priceCents": 3500,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fzo0kO4IaY6siLutEPEcu%2F17690029956130.jpg?alt=media&token=f2d16ab9-b4f9-42be-9b23-e6a8a7bb532b",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fzo0kO4IaY6siLutEPEcu%2F17690029956130.jpg?alt=media&token=f2d16ab9-b4f9-42be-9b23-e6a8a7bb532b"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "quinta-dos-murcas-reserva",
    "title": "Quinta dos Murças Reserva",
    "description": "Tipo: Vinho tinto seco\nVinho tinto português do Douro, elaborado no estilo Reserva. Apresenta coloração profunda e aromas complexos de frutas maduras, especiarias e madeira bem integrada. Em boca é encorpado, estruturado e elegante, com taninos maduros e final longo.\n\nHarmoniza com carnes vermelhas, cordeiro, pratos elaborados e queijos curados.",
    "category": "Vinho tinto",
    "priceCents": 26500,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FzxEjtqafyFUn9L0uDypo%2F17684059630210.jpg?alt=media&token=e32ae5fc-a24b-40c1-b112-536a01c49e22",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2FzxEjtqafyFUn9L0uDypo%2F17684059630210.jpg?alt=media&token=e32ae5fc-a24b-40c1-b112-536a01c49e22"
    ],
    "featured": false,
    "badge": ""
  },
  {
    "slug": "pasta-de-azeitona-preta",
    "title": "Pasta de azeitona preta",
    "description": "",
    "category": "Enfrascados",
    "priceCents": 2500,
    "wholesaleCents": null,
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fzzuo9SLiQ5ggnXQHyRiy%2F17903500712840.jpg?alt=media&token=e239f46f-7dfe-4c86-834a-8af7394acf7a",
    "gallery": [
      "https://firebasestorage.googleapis.com/v0/b/webcatalogo-1.appspot.com/o/UJp9SFu01eNsENQr1KjS%2Fzzuo9SLiQ5ggnXQHyRiy%2F17903500712840.jpg?alt=media&token=e239f46f-7dfe-4c86-834a-8af7394acf7a"
    ],
    "featured": false,
    "badge": ""
  }
];
