// Torres Murcia Criadero Canino - Fotografías Auténticas de torresmurcia.com
const BREEDS_DATA = [
  {
    "id": "pastor-aleman",
    "name": "Pastor Alemán",
    "category": "grande",
    "tagline": "Grande & Guardián",
    "size": "Grande (28 - 40 kg | 55 - 65 cm)",
    "lifespan": "10 - 13 años",
    "coat": "Doble manto denso y resistente a la intemperie (Negro y fuego)",
    "energy": "Alta",
    "origin": "Alemania (Línea Real CEPPA)",
    "image": "https://torresmurcia.com/wp-content/uploads/2026/01/Pastor-Aleman.png",
    "description": "El Pastor Alemán es una raza mediana-grande, reconocida mundialmente por su inteligencia, lealtad y versatilidad. Originalmente criado para el pastoreo, destaca por su temple equilibrado, su nobleza con los niños y su instinto natural de protección familiar.",
    "highlights": [
      "Protector nato de niños y hogar",
      "Capacidad de aprendizaje y adiestramiento máxima",
      "Línea de cría seleccionada sin caída excesiva de grupa"
    ],
    "parents": {
      "father": {
        "name": "Nero (Nuestra pareja de Pastores Alemanes)",
        "title": "Semental Pastor Alemán Torres Murcia",
        "image": "https://torresmurcia.com/wp-content/uploads/2025/11/8-2.png",
        "notes": "Macho de gran presencia, cabeza poderosa, máscara negra y trote armónico.",
        "tests": "Displasia Cadera 'a' Normal (SV/CEPPA), Displasia Codo 'a' Normal, DM Libre N/N.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2025/11/8-2.png"
      },
      "mother": {
        "name": "Tina (La más leal Pastor Alemán)",
        "title": "Madre Reproductora Torres Murcia",
        "image": "https://torresmurcia.com/wp-content/uploads/2025/01/1-14.png",
        "notes": "Nuestra hembra Tina destaca por su lealtad incondicional, carácter dócil y maternidad ejemplar.",
        "tests": "Libre de displasia certificada, ADN comprobado, Mielopatía Degenerativa Negativa.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2025/01/1-14.png"
      }
    },
    "puppies": [
      {
        "name": "Camada Pastor Alemán 2026",
        "gender": "Machos y Hembras disponibles",
        "age": "2 a 3 meses",
        "status": "Disponible",
        "readyDate": "Entrega inmediata o reserva"
      }
    ],
    "gallery": [
      "https://torresmurcia.com/wp-content/uploads/2026/01/Pastor-Aleman.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/8-2.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/1-14.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/9-3.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/2-15.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/3-16.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/6-13.png"
    ]
  },
  {
    "id": "labrador-retriever",
    "name": "Labrador Retriever",
    "category": "grande",
    "tagline": "Mediana-Grande & Familiar",
    "size": "Grande (27 - 36 kg)",
    "lifespan": "10 - 13 años",
    "coat": "Corto, denso e impermeable (Amarillo, Chocolate o Negro)",
    "energy": "Media-Alta",
    "origin": "Reino Unido / Canadá",
    "image": "",
    "description": "El Labrador Retriever es una de las razas más amigables, cariñosas y sociables. Destaca por su carácter noble, su gran paciencia y su extraordinaria predisposición al aprendizaje, siendo el compañero perfecto para familias con niños y amantes de las actividades al aire libre.",
    "highlights": [
      "Carácter noble y paciente",
      "Ideal para convivencia familiar y niños",
      "Fácil adiestramiento y gran lealtad"
    ],
    "parents": {
      "father": {
        "name": "Thor (Semental Labrador Amarillo)",
        "title": "Macho Reproductor Línea Inglesa",
        "image": "",
        "notes": "Estructura potente, cabeza ancha clásica y carácter dulce.",
        "tests": "Libre de displasia HD-A/ED-0, PRA-prcd libre",
        "photo": ""
      },
      "mother": {
        "name": "Tara del Mar Menor",
        "title": "Hembra Reproductora Certificada",
        "image": "",
        "notes": "Dulcísima, excelente instinto maternal y salud garantizada.",
        "tests": "Certificado oficial de caderas y codos, panel genético completo",
        "photo": ""
      }
    },
    "puppies": [
      {
        "name": "Camada Labradores Dorados",
        "status": "Reserva Abierta",
        "gender": "Machos y Hembras",
        "age": "Próxima camada",
        "readyDate": "Consultar fecha"
      }
    ],
    "gallery": []
  },
  {
    "id": "yorkshire-toy",
    "name": "Yorkshire",
    "category": "toy",
    "tagline": "Mini & Toy",
    "size": "Toy (1.8 - 3.0 kg)",
    "lifespan": "13 - 16 años",
    "coat": "Largo, liso y sedoso en tonos azul acero y fuego dorado",
    "energy": "Media - Alta",
    "origin": "Yorkshire, Inglaterra",
    "image": "https://torresmurcia.com/wp-content/uploads/2025/11/23.png",
    "description": "El Yorkshire Toy es una versión aún más compacta del clásico Yorkshire Terrier. Posee un porte elegante con pelaje sedoso y un carácter vivo, afectuoso e inteligente que lo hace ideal para la vida en piso y viajes sin renunciar a una gran personalidad.",
    "highlights": [
      "Tamaño ideal para viajar y convivir en piso",
      "Manto hipoalergénico que no desprende olor",
      "Carácter valiente, leal y muy apegado al dueño"
    ],
    "parents": {
      "father": {
        "name": "Semental Línea Belleza Torres Murcia",
        "title": "Macho Reproductor Yorkshire Toy",
        "image": "https://torresmurcia.com/wp-content/uploads/2026/09/2-4.png",
        "notes": "Línea de sangre pura inglesa con manto azul acero brillante y proporciones perfectas.",
        "tests": "Libre de colapso traqueal, Rótulas 0/0, Test cardiovascular óptimo.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2026/09/2-4.png"
      },
      "mother": {
        "name": "Tana, Mar & Sol (Madres Yorkshire Toy)",
        "title": "Madres Reproductoras Torres Murcia",
        "image": "https://torresmurcia.com/wp-content/uploads/2025/11/18.png",
        "notes": "Nuestras madres Tana ('la más maternal'), Mar ('la más tranquila') y Sol ('la más coqueta') garantizan cachorros equilibrados y bellos.",
        "tests": "Test genético libre de shunt porto-sistémico congénito, revisión ocular y rotuliana libre.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2025/11/18.png"
      }
    },
    "puppies": [
      {
        "name": "Camada Yorkshire 2026",
        "gender": "Machos y Hembras disponibles",
        "age": "2 a 3 meses",
        "status": "Disponible",
        "readyDate": "Entrega inmediata o reserva"
      }
    ],
    "gallery": [
      "https://torresmurcia.com/wp-content/uploads/2025/11/23.png",
      "https://torresmurcia.com/wp-content/uploads/2026/09/2-4.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/18.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/24.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/19.png",
      "https://torresmurcia.com/wp-content/uploads/2024/12/7.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/22.png",
      "https://torresmurcia.com/wp-content/uploads/2024/12/8.png",
      "https://torresmurcia.com/wp-content/uploads/2024/12/9.png",
      "https://torresmurcia.com/wp-content/uploads/2024/12/10.png",
      "https://torresmurcia.com/wp-content/uploads/2024/12/11.png",
      "https://torresmurcia.com/wp-content/uploads/2024/12/12.png",
      "https://torresmurcia.com/wp-content/uploads/2024/12/13.png",
      "https://torresmurcia.com/wp-content/uploads/2024/12/14.png",
      "https://torresmurcia.com/wp-content/uploads/2024/12/15.png",
      "https://torresmurcia.com/wp-content/uploads/2024/12/16.png",
      "https://torresmurcia.com/wp-content/uploads/2024/12/18.png",
      "https://torresmurcia.com/wp-content/uploads/2024/12/21.png",
      "https://torresmurcia.com/wp-content/uploads/2024/12/22.png"
    ]
  },
  {
    "id": "morkie",
    "name": "Morkie",
    "category": "toy",
    "tagline": "Mini & Toy",
    "size": "Toy (2.0 - 3.5 kg)",
    "lifespan": "13 - 16 años",
    "coat": "Fino, sedoso y tupido en tonos dorados, fuego y canela",
    "energy": "Media",
    "origin": "Cruce de Diseño Torres Murcia",
    "image": "https://torresmurcia.com/wp-content/uploads/2025/01/1-9.png",
    "description": "El Morkie es un perrito de diseño exclusivo nacido del cruce entre Bichón Maltés y Yorkshire Terrier. Es extraordinariamente cariñoso, enérgico y de manto hipoalergénico muy suave, brindando una compañía constante y llena de ternura.",
    "highlights": [
      "Muy expresivo y juguetón",
      "Manto sedoso no pelecha",
      "Gran resistencia y vitalidad híbrida"
    ],
    "parents": {
      "father": {
        "name": "Tambor (Bichón Maltés Torres Murcia)",
        "title": "Padre Reproductor Miniatura",
        "image": "https://torresmurcia.com/wp-content/uploads/2025/01/2-6.png",
        "notes": "Semental compacto con pigmentación perfecta y temperamento dulce.",
        "tests": "Rótulas 0/0, Libre de Shunt, Panel genético limpio.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2025/01/2-6.png"
      },
      "mother": {
        "name": "Tana (Yorkshire Toy Torres Murcia)",
        "title": "Madres Reproductoras Yorkshire Toy",
        "image": "https://torresmurcia.com/wp-content/uploads/2025/11/23.png",
        "notes": "Madres seleccionadas por su salud y pelaje sedoso de tonos dorados y plata.",
        "tests": "Test genético libre de anomalías hereditarias.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2025/11/23.png"
      }
    },
    "puppies": [
      {
        "name": "Camada Morkie 2026",
        "gender": "Machos y Hembras disponibles",
        "age": "2 a 3 meses",
        "status": "Disponible",
        "readyDate": "Entrega inmediata o reserva"
      }
    ],
    "gallery": [
      "https://torresmurcia.com/wp-content/uploads/2025/01/1-9.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/18.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/2-10.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/6-8.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/Morkie.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/8-8.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/9-7.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/11-5.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/17.png"
    ]
  },
  {
    "id": "cane-corso",
    "name": "Cane Corso",
    "category": "grande",
    "tagline": "Grande & Protector",
    "size": "Grande (42 - 50 kg | 60 - 68 cm)",
    "lifespan": "10 - 12 años",
    "coat": "Corto, brillante y muy denso con leve subpelo",
    "energy": "Media",
    "origin": "Italia",
    "image": "https://torresmurcia.com/wp-content/uploads/2026/11/2.png",
    "description": "El Cane Corso italiano es una raza grande y musculosa, admirada por su imponente presencia, lealtad incondicional y serenidad. Son protectores natos, inteligentes y sumamente cariñosos y equilibrados con su círculo familiar.",
    "highlights": [
      "Guardián natural sereno y disuasorio",
      "Vínculo familiar íntimo y protector con los niños",
      "Morfología imponente con gran hueso y cabeza"
    ],
    "parents": {
      "father": {
        "name": "Semental Cane Corso Línea Italiana",
        "title": "Macho Reproductor de Élite",
        "image": "https://torresmurcia.com/wp-content/uploads/2025/05/22.png",
        "notes": "Hueso masivo, mordida en tijera invertida correcta y cabeza tipificada.",
        "tests": "Displasia Cadera HD-A Oficial, Codo ED-0, Test DSRA (Enanismo con displasia retiniana) Libre.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2025/05/22.png"
      },
      "mother": {
        "name": "India & Lagertha (Mamás Cane Corso)",
        "title": "Madres Reproductoras Torres Murcia",
        "image": "https://torresmurcia.com/wp-content/uploads/2026/09/2-3.png",
        "notes": "Nuestras madres India y Lagertha ('la más grande y amorosa') aúnan masa muscular, dulzura y protección leal.",
        "tests": "Chequeos osteoarticulares y cardíacos libres de patologías hereditarias.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2026/09/2-3.png"
      }
    },
    "puppies": [
      {
        "name": "Camada Cane Corso 2026",
        "gender": "Machos y Hembras disponibles",
        "age": "2 a 3 meses",
        "status": "Disponible",
        "readyDate": "Entrega inmediata o reserva"
      }
    ],
    "gallery": [
      "https://torresmurcia.com/wp-content/uploads/2026/11/2.png",
      "https://torresmurcia.com/wp-content/uploads/2025/05/22.png",
      "https://torresmurcia.com/wp-content/uploads/2026/09/2-3.png",
      "https://torresmurcia.com/wp-content/uploads/2026/03/30.png",
      "https://torresmurcia.com/wp-content/uploads/2026/11/1.png",
      "https://torresmurcia.com/wp-content/uploads/2025/05/19.png",
      "https://torresmurcia.com/wp-content/uploads/2026/03/22-1.png",
      "https://torresmurcia.com/wp-content/uploads/2025/05/2-6.png",
      "https://torresmurcia.com/wp-content/uploads/2026/09/3-2.png",
      "https://torresmurcia.com/wp-content/uploads/2025/05/24.png",
      "https://torresmurcia.com/wp-content/uploads/2026/03/Cane-corso.png",
      "https://torresmurcia.com/wp-content/uploads/2026/09/Cane-corso.png",
      "https://torresmurcia.com/wp-content/uploads/2025/05/16.png",
      "https://torresmurcia.com/wp-content/uploads/2025/05/17.png",
      "https://torresmurcia.com/wp-content/uploads/2025/05/1-7.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/4-2.png",
      "https://torresmurcia.com/wp-content/uploads/2025/05/21.png",
      "https://torresmurcia.com/wp-content/uploads/2025/05/18.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/9-1.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/13-1.png",
      "https://torresmurcia.com/wp-content/uploads/2026/03/25.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/11-1.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/Cane-corso2.png"
    ]
  },
  {
    "id": "labradoodle",
    "name": "Labradoodle",
    "category": "mediano",
    "tagline": "Hipoalergénico & Inteligente",
    "size": "Mediano (12 - 20 kg | 45 - 55 cm)",
    "lifespan": "12 - 15 años",
    "coat": "Manto tipo polar o lana ondulada que no desprende pelo (Hipoalergénico)",
    "energy": "Media - Alta",
    "origin": "Australia",
    "image": "https://torresmurcia.com/wp-content/uploads/2026/09/1.png",
    "description": "El Labradoodle / Australian Cobberdog es fruto del cruce selectivo entre Labrador Retriever y Caniche. Famoso mundialmente por su manto suave e hipoalergénico que no desprende pelo, destaca por su inteligencia prodigiosa y su entusiasmo juguetón.",
    "highlights": [
      "Raza número 1 recomendada para terapia asistida",
      "Manto hipoalergénico sin olor ni muda",
      "Empatía y paciencia fuera de lo común"
    ],
    "parents": {
      "father": {
        "name": "Semental Caniche Torres Murcia",
        "title": "Padre Reproductor Línea Terapéutica",
        "image": "https://torresmurcia.com/wp-content/uploads/2026/09/Caniche1.png",
        "notes": "Elegido por su nobleza, sensibilidad e inteligencia sobresaliente.",
        "tests": "Displasia Cadera HD-A Oficial, Codo ED-0, prcd-PRA ADN Clear.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2026/09/Caniche1.png"
      },
      "mother": {
        "name": "Molly (Labradoodle Torres Murcia)",
        "title": "Madre Reproductora Torres Murcia",
        "image": "https://torresmurcia.com/wp-content/uploads/2026/09/1-2.png",
        "notes": "Hembra de manto esponjoso color arena, carácter de peluche y entrega total a los niños.",
        "tests": "Panel genético ADN Multiraza Clear (vWD, EIC, DM), Caderas y codos certificados.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2026/09/1-2.png"
      }
    },
    "puppies": [
      {
        "name": "Camada Labradoodle 2026",
        "gender": "Machos y Hembras disponibles",
        "age": "2 a 3 meses",
        "status": "Disponible",
        "readyDate": "Entrega inmediata o reserva"
      }
    ],
    "gallery": [
      "https://torresmurcia.com/wp-content/uploads/2026/09/1.png",
      "https://torresmurcia.com/wp-content/uploads/2026/09/1-2.png",
      "https://torresmurcia.com/wp-content/uploads/2026/03/21-1.png",
      "https://torresmurcia.com/wp-content/uploads/2026/09/3-1.png",
      "https://torresmurcia.com/wp-content/uploads/2026/09/2.png",
      "https://torresmurcia.com/wp-content/uploads/2026/09/3.png",
      "https://torresmurcia.com/wp-content/uploads/2026/03/23-2.png",
      "https://torresmurcia.com/wp-content/uploads/2026/09/2-1.png",
      "https://torresmurcia.com/wp-content/uploads/2026/03/20-1.png",
      "https://torresmurcia.com/wp-content/uploads/2026/09/2-2.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/17-1.png",
      "https://torresmurcia.com/wp-content/uploads/2026/03/22-2.png",
      "https://torresmurcia.com/wp-content/uploads/2026/03/18-1.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/14-3.png",
      "https://torresmurcia.com/wp-content/uploads/2026/03/19-1.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/16-2.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/1-8.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/15-3.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/3-10.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/2-9.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/4-8.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/5-7.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/7-7.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/8-7.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/9-6.png",
      "https://torresmurcia.com/wp-content/uploads/2026/09/1-1.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/12-4.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/13-3.png"
    ]
  },
  {
    "id": "perro-de-aguas",
    "name": "Perro de Agua",
    "category": "mediano",
    "tagline": "Mediana & Español",
    "size": "Mediano (14 - 22 kg | 40 - 50 cm)",
    "lifespan": "12 - 15 años",
    "coat": "Rizado y tupido que forma cordeles naturales (No muda pelo)",
    "energy": "Media - Alta",
    "origin": "Andalucía, España",
    "image": "https://torresmurcia.com/wp-content/uploads/2025/11/15.png",
    "description": "El Perro de Aguas Español (Turco Andaluz) es una raza autóctona de tamaño medio, famosa por su inconfundible manto rizado y su inteligencia viva. Son perros extraordinariamente leales, enérgicos, alegres y excelentes nadadores.",
    "highlights": [
      "Raza autóctona española con gran arraigo",
      "Manto que no se peina ni se cae",
      "Extraordinaria aptitud para deportes caninos y familia"
    ],
    "parents": {
      "father": {
        "name": "Semental Marismeño Torres Murcia",
        "title": "Padre Reproductor Línea de Trabajo y Compañía",
        "image": "https://torresmurcia.com/wp-content/uploads/2025/11/13.png",
        "notes": "Macho rústico con rizo uniforme compacto, porte enérgico y gran obediencia.",
        "tests": "prcd-PRA Libre por ADN, Displasia Cadera HD-A BVA, Tiroides Normal.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2025/11/13.png"
      },
      "mother": {
        "name": "Madre Doñana Torres Murcia",
        "title": "Madre Reproductora PDAE",
        "image": "https://torresmurcia.com/wp-content/uploads/2025/01/1-6.png",
        "notes": "Hembra dulce, obediente y sumamente protectora con los miembros de la casa.",
        "tests": "Libre de displasia, NAD y prcd-PRA Clear.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2025/01/1-6.png"
      }
    },
    "puppies": [
      {
        "name": "Camada Perro de Agua 2026",
        "gender": "Machos y Hembras disponibles",
        "age": "2 a 3 meses",
        "status": "Disponible",
        "readyDate": "Entrega inmediata o reserva"
      }
    ],
    "gallery": [
      "https://torresmurcia.com/wp-content/uploads/2025/11/15.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/13.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/1-6.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/11.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/10.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/3-8.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/4-6.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/6-5.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/8-5.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/9-4.png"
    ]
  },
  {
    "id": "bichon-maltes",
    "name": "Bichón Maltés",
    "category": "toy",
    "tagline": "Mini & Toy",
    "size": "Toy (2.5 - 3.5 kg)",
    "lifespan": "12 - 15 años",
    "coat": "Largo, sedoso y blanco puro (Hipoalergénico, no suelta pelo)",
    "energy": "Media",
    "origin": "Cuenca Mediterránea",
    "image": "https://torresmurcia.com/wp-content/uploads/2025/01/1-4.png",
    "description": "El Bichón Maltés es una de las razas de compañía más queridas y refinadas del mundo. Con su deslumbrante manto blanco puro y sedoso, desborda dulzura, sociabilidad y afecto incondicional, alegrando cualquier hogar.",
    "highlights": [
      "100% Hipoalergénico (no suelta pelo)",
      "Carácter extraordinariamente dulce y sociable",
      "Perfecto para pisos y vida familiar"
    ],
    "parents": {
      "father": {
        "name": "Tambor (El más pequeño y saltarín Bichón Maltés)",
        "title": "Macho Reproductor Línea Miniatura",
        "image": "https://torresmurcia.com/wp-content/uploads/2025/01/2-6.png",
        "notes": "Semental muy compacto, pelo blanco níveo y carácter juguetón y vivaz.",
        "tests": "Luxación patelar 0/0, Libre de Shunt Portosistémico, Ojos sanos certificados.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2025/01/2-6.png"
      },
      "mother": {
        "name": "Bimba (La más mimada bichón Maltés) & Nube",
        "title": "Madres Reproductoras Línea Coreana",
        "image": "https://torresmurcia.com/wp-content/uploads/2025/11/Bichon-Maltes.png",
        "notes": "Nuestras madres Bimba y Nube aportan pigmentación azabache perfecta, expresión dulce y dulzura infinita.",
        "tests": "Pruebas genéticas y chequeos veterinarios anuales sin patologías hereditarias.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2025/11/Bichon-Maltes.png"
      }
    },
    "puppies": [
      {
        "name": "Camada Bichón Maltés 2026",
        "gender": "Machos y Hembras disponibles",
        "age": "2 a 3 meses",
        "status": "Disponible",
        "readyDate": "Entrega inmediata o reserva"
      }
    ],
    "gallery": [
      "https://torresmurcia.com/wp-content/uploads/2025/01/1-4.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/2-6.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/Bichon-Maltes.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/3-7.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/4-5.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/5-4.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/7-4.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/Bichon-Maltes-1.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/9-3.png"
    ]
  },
  {
    "id": "mini-pinscher",
    "name": "Mini Pinscher",
    "category": "toy",
    "tagline": "Mini & Guardián",
    "size": "Toy (3.5 - 5.0 kg | 25 - 30 cm)",
    "lifespan": "13 - 16 años",
    "coat": "Corto, liso, brillante y muy pegado al cuerpo",
    "energy": "Alta",
    "origin": "Alemania",
    "image": "https://torresmurcia.com/wp-content/uploads/2025/01/2-5.png",
    "description": "El Pinscher Miniatura es una raza pequeña, ágil y compacta conocida como el 'Rey de los Toys'. A pesar de su tamaño reducido, posee un valor admirable, carácter vigilante y una energía chispeante y cariñosa.",
    "highlights": [
      "Mantenimiento de pelo mínimo y limpieza total",
      "Gran agilidad y temperamento vivaz",
      "Guardián intrépido a pesar de su tamaño"
    ],
    "parents": {
      "father": {
        "name": "Bolita (El más activo Mini Pinscher)",
        "title": "Macho Reproductor Mini Pinscher",
        "image": "https://torresmurcia.com/wp-content/uploads/2025/01/3-6.png",
        "notes": "Macho de gran definición muscular, paso de desfile característico y vitalidad inagotable.",
        "tests": "Rótulas 0/0, Libre de Mucopolisacaridosis VI, Chequeo cardíaco normal.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2025/01/3-6.png"
      },
      "mother": {
        "name": "Nala (La más curiosa Mini Pinscher)",
        "title": "Madre Reproductora Mini Pinscher",
        "image": "https://torresmurcia.com/wp-content/uploads/2025/01/4-4.png",
        "notes": "Hembra curiosa, noble e inteligente. Manto brillante fuego/canela de excepcional calidad.",
        "tests": "Libre de displasia y luxación, pruebas genéticas de ADN al día.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2025/01/4-4.png"
      }
    },
    "puppies": [
      {
        "name": "Camada Mini Pinscher 2026",
        "gender": "Machos y Hembras disponibles",
        "age": "2 a 3 meses",
        "status": "Disponible",
        "readyDate": "Entrega inmediata o reserva"
      }
    ],
    "gallery": [
      "https://torresmurcia.com/wp-content/uploads/2025/01/2-5.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/3-6.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/4-4.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/5-3.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/6-3.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/7-3.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/9-2.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/10-2.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/12-2.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/13.png"
    ]
  },
  {
    "id": "maltipoo",
    "name": "Maltipoo",
    "category": "toy",
    "tagline": "Mini & Toy",
    "size": "Toy (2.5 - 4.5 kg)",
    "lifespan": "13 - 16 años",
    "coat": "Ondulado o rizado muy suave (Hipoalergénico, no suelta pelo)",
    "energy": "Media",
    "origin": "Estados Unidos / Cruce Selecto Torres Murcia",
    "image": "https://torresmurcia.com/wp-content/uploads/2025/01/1-7.png",
    "description": "El Maltipoo es el resultado del cruce entre Bichón Maltés y Poodle Toy. Su manto esponjoso e hipoalergénico, junto a una mirada dulce y una personalidad alegre y sociable, lo convierten en el compañero predilecto para convivir en cualquier entorno.",
    "highlights": [
      "Aspecto de cachorro permanente ('teddy bear')",
      "Vigor híbrido F1: excelente salud y vitalidad",
      "Ideal con niños pequeños y personas mayores"
    ],
    "parents": {
      "father": {
        "name": "Thor (Semental Caniche Toy Torres Murcia)",
        "title": "Semental Caniche Toy Certificado",
        "image": "https://torresmurcia.com/wp-content/uploads/2026/09/Caniche1.png",
        "notes": "Caniche Toy seleccionado con excelente estructura, pelaje rizado hipoalergénico y carácter dulce.",
        "tests": "prcd-PRA Libre por ADN, Luxación Patelar 0/0, ADN Comprobado.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2026/09/Caniche1.png"
      },
      "mother": {
        "name": "Bimba (Bichón Maltés Torres Murcia)",
        "title": "Madres Bichón Maltés Línea de Belleza",
        "image": "https://torresmurcia.com/wp-content/uploads/2025/01/1-4.png",
        "notes": "Hembra Bichón Maltés línea europea, mirada expresiva y manto blanco puro de seda.",
        "tests": "Certificados libres de afecciones oculares y rotulianas.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2025/01/1-4.png"
      }
    },
    "puppies": [
      {
        "name": "Camada Maltipoo 2026",
        "gender": "Machos y Hembras disponibles",
        "age": "2 a 3 meses",
        "status": "Disponible",
        "readyDate": "Entrega inmediata o reserva"
      }
    ],
    "gallery": [
      "https://torresmurcia.com/wp-content/uploads/2025/01/1-7.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/2-8.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/3-9.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/4-7.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/5-6.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/6-6.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/7-6.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/10-3.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/11-3.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/12-3.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/14-3.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/15.png"
    ]
  },
  {
    "id": "mal-shi",
    "name": "Malshi",
    "category": "toy",
    "tagline": "Mini & Toy",
    "size": "Toy (3.0 - 5.5 kg)",
    "lifespan": "12 - 15 años",
    "coat": "Largo, ondulado y suave (Hipoalergénico)",
    "energy": "Baja - Media",
    "origin": "Cruce Selecto Torres Murcia",
    "image": "https://torresmurcia.com/wp-content/uploads/2026/01/8.png",
    "description": "El Mal-Shi es un cruce selectivo entre Bichón Maltés y Shih Tzu. Es célebre por su carácter paciente, relajado y afable, siendo una de las razas de compañía más tranquilas, afectuosas y adaptables.",
    "highlights": [
      "Extremadamente tranquilo y poco ladrador",
      "Genial para apartamentos y personas mayores",
      "Hipoalergénico con manto muy suave"
    ],
    "parents": {
      "father": {
        "name": "Tambor (Bichón Maltés Torres Murcia)",
        "title": "Padre Reproductor Bichón Maltés",
        "image": "https://torresmurcia.com/wp-content/uploads/2025/01/2-6.png",
        "notes": "Macho reproductor seleccionado por su dulzura y tamaño reducido.",
        "tests": "Rótula 0/0, Ojos certificados.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2025/01/2-6.png"
      },
      "mother": {
        "name": "Kira (Shih Tzu Torres Murcia)",
        "title": "Madre Reproductora Shih Tzu",
        "image": "https://torresmurcia.com/wp-content/uploads/2025/01/1-11.png",
        "notes": "Hembra de belleza tradicional, pelaje denso multicolor y carácter relajado.",
        "tests": "Chequeo respiratorio y ocular limpio, libre de luxación patelar.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2025/01/1-11.png"
      }
    },
    "puppies": [
      {
        "name": "Camada Malshi 2026",
        "gender": "Machos y Hembras disponibles",
        "age": "2 a 3 meses",
        "status": "Disponible",
        "readyDate": "Entrega inmediata o reserva"
      }
    ],
    "gallery": [
      "https://torresmurcia.com/wp-content/uploads/2026/01/8.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/1-2.png",
      "https://torresmurcia.com/wp-content/uploads/2026/01/9.png",
      "https://torresmurcia.com/wp-content/uploads/2026/01/10.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/9-1.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/4-3.png",
      "https://torresmurcia.com/wp-content/uploads/2026/01/13.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/10-2.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/2-4.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/3-5.png"
    ]
  },
  {
    "id": "dogo-aleman",
    "name": "Dogo Alemán",
    "category": "grande",
    "tagline": "Gigante Amable",
    "size": "Gigante (50 - 85 kg | 72 - 86 cm)",
    "lifespan": "8 - 10 años",
    "coat": "Muy corto, liso y brillante (Arlequín, negro, merlé)",
    "energy": "Media - Baja",
    "origin": "Alemania",
    "image": "https://torresmurcia.com/wp-content/uploads/2025/01/1-10.png",
    "description": "El Dogo Alemán o Gran Danés es conocido mundialmente como el 'gigante amable'. Destaca por su porte regio y escultural combinado con un temperamento profundamente dulce, tranquilo y respetuoso con todos los miembros de la casa.",
    "highlights": [
      "La raza gigante más aristocrática y elegante",
      "Temperamento ultra pacífico y dócil",
      "Excelente relación con niños y personas tranquilas"
    ],
    "parents": {
      "father": {
        "name": "Romeo (El más grande y cariñoso Dogo Alemán)",
        "title": "Semental Dogo Alemán Torres Murcia",
        "image": "https://torresmurcia.com/wp-content/uploads/2025/01/2-11.png",
        "notes": "Un gigante con un corazón de oro. Estructura ósea majestuosa y carácter sumamente afectuoso.",
        "tests": "Displasia Cadera HD-A Oficial, Codo ED-0, Ecocardiografía Doppler de DCM Normal.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2025/01/2-11.png"
      },
      "mother": {
        "name": "Iris (La más tragona Dogo Alemán Arlequín)",
        "title": "Madre Reproductora Arlequín Torres Murcia",
        "image": "https://torresmurcia.com/wp-content/uploads/2025/01/3-12.png",
        "notes": "Hembra de patrón arlequín perfecto, gran altura a la cruz y una dulzura inagotable.",
        "tests": "Certificados oficiales de articulaciones y corazón limpios de cardiopatías.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2025/01/3-12.png"
      }
    },
    "puppies": [
      {
        "name": "Camada Dogo Alemán 2026",
        "gender": "Machos y Hembras disponibles",
        "age": "2 a 3 meses",
        "status": "Disponible",
        "readyDate": "Entrega inmediata o reserva"
      }
    ],
    "gallery": [
      "https://torresmurcia.com/wp-content/uploads/2025/01/1-10.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/2-11.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/3-12.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/5-9.png",
      "https://torresmurcia.com/wp-content/uploads/2025/05/3-3.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/6-9.png",
      "https://torresmurcia.com/wp-content/uploads/2025/05/1-6.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/7-9.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/8-9.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/9-8.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/10-6.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/11-6.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/12-6.png",
      "https://torresmurcia.com/wp-content/uploads/2025/05/2-5.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/14-2.png"
    ]
  },
  {
    "id": "caniche",
    "name": "Caniche",
    "category": "toy",
    "tagline": "Elegante & Inteligente",
    "size": "Toy / Enano (2.5 - 4.5 kg)",
    "lifespan": "14 - 17 años",
    "coat": "Rizado denso, suave y elástico (No muda, hipoalergénico)",
    "energy": "Media - Alta",
    "origin": "Francia / Alemania",
    "image": "https://torresmurcia.com/wp-content/uploads/2026/03/21.png",
    "description": "El Caniche (Poodle) destaca en todos los ránkings de inteligencia canina. Es elegante, vivaz y muy cariñoso. Su manto rizado hipoalergénico permite múltiples estilos y requiere dedicación, devolviendo una lealtad sin igual.",
    "highlights": [
      "Segunda raza más inteligente del mundo",
      "Manto que no desprende pelo (apto alérgicos)",
      "Longevidad extraordinaria y salud robusta"
    ],
    "parents": {
      "father": {
        "name": "Gabriel (Padre caniche divertido y simpático)",
        "title": "Semental Caniche Toy Torres Murcia",
        "image": "https://torresmurcia.com/wp-content/uploads/2026/09/Caniche1.png",
        "notes": "Padre activo, despierto y cariñoso con rizo denso y excelente pigmentación.",
        "tests": "prcd-PRA (Atrofia Progresiva de Retina) Clear/Libre por ADN, Rótulas 0/0, DM Negativo.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2026/09/Caniche1.png"
      },
      "mother": {
        "name": "Bella (La caniche responsable) & Nine",
        "title": "Madres Reproductoras Toy Torres Murcia",
        "image": "https://torresmurcia.com/wp-content/uploads/2025/03/2-2.png",
        "notes": "Bella y Nine destacan por su porte elegante, nobleza innata y ternura infinita con sus camadas.",
        "tests": "Panel genético caniche completo Libre de mutaciones hereditarias.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2025/03/2-2.png"
      }
    },
    "puppies": [
      {
        "name": "Camada Caniche 2026",
        "gender": "Machos y Hembras disponibles",
        "age": "2 a 3 meses",
        "status": "Disponible",
        "readyDate": "Entrega inmediata o reserva"
      }
    ],
    "gallery": [
      "https://torresmurcia.com/wp-content/uploads/2026/03/21.png",
      "https://torresmurcia.com/wp-content/uploads/2026/09/Caniche1.png",
      "https://torresmurcia.com/wp-content/uploads/2025/03/2-2.png",
      "https://torresmurcia.com/wp-content/uploads/2026/03/19.png",
      "https://torresmurcia.com/wp-content/uploads/2026/03/24.png",
      "https://torresmurcia.com/wp-content/uploads/2026/03/20.png",
      "https://torresmurcia.com/wp-content/uploads/2025/03/1-2.png",
      "https://torresmurcia.com/wp-content/uploads/2026/03/23.png",
      "https://torresmurcia.com/wp-content/uploads/2026/03/18.png",
      "https://torresmurcia.com/wp-content/uploads/2026/03/22.png",
      "https://torresmurcia.com/wp-content/uploads/2026/09/Caniche.png",
      "https://torresmurcia.com/wp-content/uploads/2026/03/15.png"
    ]
  },
  {
    "id": "lulu-de-pomerania",
    "name": "Lulú de Pomerania",
    "category": "toy",
    "tagline": "Mini & Esponjoso",
    "size": "Toy (1.8 - 3.2 kg)",
    "lifespan": "12 - 16 años",
    "coat": "Doble capa con subpelo algodonoso muy denso y collarín leonino",
    "energy": "Media",
    "origin": "Pomerania (Alemania / Polonia)",
    "image": "https://torresmurcia.com/wp-content/uploads/2026/03/8.png",
    "description": "El Lulú de Pomerania es un perrito toy de belleza espectacular, con un manto esponjoso de doble capa y una carita de osito irresistible. Es vivaz, atento, extrovertido y tremendamente afectuoso.",
    "highlights": [
      "Morfología 'tipo Boo' con hocico corto",
      "Manto esponjoso de calidad exposición",
      "Inteligente, despierto y muy afectuoso"
    ],
    "parents": {
      "father": {
        "name": "Semental Pomerania Tipo Boo",
        "title": "Padre Reproductor Línea Rusa / Taiwán",
        "image": "https://torresmurcia.com/wp-content/uploads/2025/03/1-1.png",
        "notes": "Semental con abundante subpelo, orejas enanas redondeadas y porte majestuoso.",
        "tests": "Luxación patelar 0/0, Libre de Alopecia X, Dentición en tijera 6x6.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2025/03/1-1.png"
      },
      "mother": {
        "name": "Hembra Pomerania Torres Murcia",
        "title": "Madre Reproductora Línea Belleza",
        "image": "https://torresmurcia.com/wp-content/uploads/2026/03/12.png",
        "notes": "Madre de carácter dócil y dulce, pelo espeso y excelente cuidado de sus crías.",
        "tests": "Test genético ocular y articular certificado.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2026/03/12.png"
      }
    },
    "puppies": [
      {
        "name": "Camada Lulú de Pomerania 2026",
        "gender": "Machos y Hembras disponibles",
        "age": "2 a 3 meses",
        "status": "Disponible",
        "readyDate": "Entrega inmediata o reserva"
      }
    ],
    "gallery": [
      "https://torresmurcia.com/wp-content/uploads/2026/03/8.png",
      "https://torresmurcia.com/wp-content/uploads/2025/03/1-1.png",
      "https://torresmurcia.com/wp-content/uploads/2026/03/12.png",
      "https://torresmurcia.com/wp-content/uploads/2026/03/10.png",
      "https://torresmurcia.com/wp-content/uploads/2026/03/5.png",
      "https://torresmurcia.com/wp-content/uploads/2026/03/6.png",
      "https://torresmurcia.com/wp-content/uploads/2026/03/7.png",
      "https://torresmurcia.com/wp-content/uploads/2025/03/4.png"
    ]
  },
  {
    "id": "golden-retriever",
    "name": "Golden Retriever",
    "category": "grande",
    "tagline": "Familiar & Noble",
    "size": "Grande (27 - 36 kg | 51 - 61 cm)",
    "lifespan": "11 - 13 años",
    "coat": "Denso e impermeable con hermoso fleco dorado o crema",
    "energy": "Media - Alta",
    "origin": "Escocia, Reino Unido",
    "image": "https://torresmurcia.com/wp-content/uploads/2025/11/8.png",
    "description": "El Golden Retriever encarna la máxima expresión de la bondad y lealtad canina. Fácil de adiestrar, dulce y tolerante, convive en perfecta armonía con niños y otros animales, convirtiéndose en el centro emocional de la familia.",
    "highlights": [
      "Excelente con niños de cualquier edad",
      "Fácil de adiestrar y siempre deseoso de agradar",
      "Carácter amistoso con personas y otros animales"
    ],
    "parents": {
      "father": {
        "name": "Rocky (El Golden Retriever más amable)",
        "title": "Macho Reproductor Torres Murcia",
        "image": "https://torresmurcia.com/wp-content/uploads/2025/05/1-8.png",
        "notes": "Nuestro ejemplar Rocky encarna la bondad absoluta de la raza. Manto dorado tupido y mirada limpia.",
        "tests": "Displasia Cadera HD-A Oficial, Codo ED-0, Libre Ictiosis GR-ICT, Ojos y Corazón Normal.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2025/05/1-8.png"
      },
      "mother": {
        "name": "Madre Golden Retriever Torres Murcia",
        "title": "Hembra Reproductora Línea Británica",
        "image": "https://torresmurcia.com/wp-content/uploads/2025/11/9.png",
        "notes": "Hembra de temperamento paciente y maternal inmejorable, cabeza ancha y manto suave.",
        "tests": "Caderas y codos certificados oficiales BVA/FCI, panel genético ADN libre.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2025/11/9.png"
      }
    },
    "puppies": [
      {
        "name": "Camada Golden Retriever 2026",
        "gender": "Machos y Hembras disponibles",
        "age": "2 a 3 meses",
        "status": "Disponible",
        "readyDate": "Entrega inmediata o reserva"
      }
    ],
    "gallery": [
      "https://torresmurcia.com/wp-content/uploads/2025/11/8.png",
      "https://torresmurcia.com/wp-content/uploads/2025/05/1-8.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/9.png",
      "https://torresmurcia.com/wp-content/uploads/2025/05/2-7.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/11-1.png",
      "https://torresmurcia.com/wp-content/uploads/2025/05/3-4.png",
      "https://torresmurcia.com/wp-content/uploads/2025/05/4-2.png",
      "https://torresmurcia.com/wp-content/uploads/2025/05/5-2.png",
      "https://torresmurcia.com/wp-content/uploads/2025/05/Diseno-sin-titulo.png",
      "https://torresmurcia.com/wp-content/uploads/2025/05/7-1.png"
    ]
  },
  {
    "id": "teckel-kaninchen",
    "name": "Teckel",
    "category": "toy",
    "tagline": "Mini & Cazador",
    "size": "Kaninchen (Perímetro torácico < 30 cm | 3.0 - 4.0 kg)",
    "lifespan": "13 - 16 años",
    "coat": "Pelo corto y brillante, pegado al cuerpo",
    "energy": "Media",
    "origin": "Alemania",
    "image": "https://torresmurcia.com/wp-content/uploads/2026/01/teckel-kaninchen.png",
    "description": "El Teckel Kaninchen es la variedad miniatura del Dachshund alemán. Diseñado originalmente para la caza, combina un cuerpo bajo y alargado con una valentía simpática, olfato privilegiado y enorme apego familiar.",
    "highlights": [
      "Tamaño Kaninchen oficial (el más pequeño)",
      "Personalidad alegre, audaz y divertida",
      "Excelente salud vertebral seleccionada"
    ],
    "parents": {
      "father": {
        "name": "Macho Teckel Kaninchen Pelo Corto",
        "title": "Semental Miniatura Torres Murcia",
        "image": "https://torresmurcia.com/wp-content/uploads/2026/03/14.png",
        "notes": "Línea alemana pura con caja torácica perfecta, dorso firme y patas cortas robustas.",
        "tests": "crd-PRA Libre por ADN, Osteogénesis imperfecta Negativo, Columna limpia.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2026/03/14.png"
      },
      "mother": {
        "name": "Hembra Teckel Kaninchen Torres Murcia",
        "title": "Madre Reproductora Teckel Kaninchen",
        "image": "https://torresmurcia.com/wp-content/uploads/2025/01/1-12.png",
        "notes": "Hembra sumamente cariñosa y protectora, manto color chocolate/fuego reluciente.",
        "tests": "Panel genético Teckel completo libre de anomalías.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2025/01/1-12.png"
      }
    },
    "puppies": [
      {
        "name": "Camada Teckel 2026",
        "gender": "Machos y Hembras disponibles",
        "age": "2 a 3 meses",
        "status": "Disponible",
        "readyDate": "Entrega inmediata o reserva"
      }
    ],
    "gallery": [
      "https://torresmurcia.com/wp-content/uploads/2026/01/teckel-kaninchen.png",
      "https://torresmurcia.com/wp-content/uploads/2026/03/14.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/1-12.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/2-13.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/4-12.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/5-11.png",
      "https://torresmurcia.com/wp-content/uploads/2026/03/15-1.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/6-11.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/8-10.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/11-7.png",
      "https://torresmurcia.com/wp-content/uploads/2025/01/12-7.png"
    ]
  },
  {
    "id": "pastor-caucasico",
    "name": "Pastor del Cáucaso",
    "category": "grande",
    "tagline": "Gigante & Territorial",
    "size": "Gigante (50 - 75 kg | 68 - 78 cm)",
    "lifespan": "10 - 12 años",
    "coat": "Muy denso, largo y rústico con espeso subpelo de protección",
    "energy": "Media",
    "origin": "Cordillera del Cáucaso",
    "image": "https://torresmurcia.com/wp-content/uploads/2025/11/13-1.png",
    "description": "El Pastor del Cáucaso es una raza legendaria de guarda territorial. Imponente, de denso pelaje invernal y corazón protector, posee un instinto incorruptible de defensa para fincas amplias y un respeto leal a sus guías.",
    "highlights": [
      "Guardián territorial definitivo sin rival",
      "Resistencia física y rusticidad máxima",
      "Fiel servidor familiar criado con equilibrio"
    ],
    "parents": {
      "father": {
        "name": "Zeus (Un Pastor del Cáucaso adolescente)",
        "title": "Ejemplar Reproductor Torres Murcia",
        "image": "https://torresmurcia.com/wp-content/uploads/2025/05/1-10.png",
        "notes": "Ejemplar de cabeza masiva, mirada fiera pero noble con los suyos y pelaje denso de oso polar.",
        "tests": "Displasia de cadera y codo libres (HD-A, ED-0), equilibrio psicológico certificado.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2025/05/1-10.png"
      },
      "mother": {
        "name": "Hembra Pastor del Cáucaso Torres Murcia",
        "title": "Madre Reproductora Torres Murcia",
        "image": "https://torresmurcia.com/wp-content/uploads/2025/11/14-1.png",
        "notes": "Hembra protectora, rústica y con un instinto maternal y de guarda impecable.",
        "tests": "Certificado de salud y morfología libre de enfermedades genéticas.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2025/11/14-1.png"
      }
    },
    "puppies": [
      {
        "name": "Camada Pastor del Cáucaso 2026",
        "gender": "Machos y Hembras disponibles",
        "age": "2 a 3 meses",
        "status": "Disponible",
        "readyDate": "Entrega inmediata o reserva"
      }
    ],
    "gallery": [
      "https://torresmurcia.com/wp-content/uploads/2025/11/13-1.png",
      "https://torresmurcia.com/wp-content/uploads/2025/05/1-10.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/14-1.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/15-1.png",
      "https://torresmurcia.com/wp-content/uploads/2025/07/1.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/16.png",
      "https://torresmurcia.com/wp-content/uploads/2025/03/3-3.png",
      "https://torresmurcia.com/wp-content/uploads/2025/03/1-3.png",
      "https://torresmurcia.com/wp-content/uploads/2025/03/2-3.png",
      "https://torresmurcia.com/wp-content/uploads/2025/07/2.png",
      "https://torresmurcia.com/wp-content/uploads/2025/03/4-2.png",
      "https://torresmurcia.com/wp-content/uploads/2025/05/2-9.png",
      "https://torresmurcia.com/wp-content/uploads/2025/05/4-5.png",
      "https://torresmurcia.com/wp-content/uploads/2025/03/6-1.png"
    ]
  },
  {
    "id": "american-bully-pocket",
    "name": "American Bully Pocket",
    "category": "mediano",
    "tagline": "Musculoso & Fiel",
    "size": "Pocket (Macho 36-43 cm | Hembra 33-40 cm)",
    "lifespan": "10 - 13 años",
    "coat": "Corto, denso, brillante y suave al tacto",
    "energy": "Media",
    "origin": "Estados Unidos (Línea Pocket ABKC)",
    "image": "https://torresmurcia.com/wp-content/uploads/2025/11/14-2.png",
    "description": "El American Bully Pocket destaca por su complexión compacta, pecho ancho y musculatura atlética combinada con un carácter excepcionalmente noble, juguetón y paciente con los más pequeños de la casa.",
    "highlights": [
      "Padre Campeón Oficial de Competiciones ABKC",
      "Morfología Pocket auténtica: bajo, ancho y pesado",
      "Extraordinariamente dócil, familiar y afectuoso"
    ],
    "parents": {
      "father": {
        "name": "Kurt Cobain (El campeón American Bully Pocket)",
        "title": "Semental Campeón ABKC Oficial",
        "image": "https://torresmurcia.com/wp-content/uploads/2025/11/11-2.png",
        "notes": "Ganador en competiciones morfológicas oficiales ABKC. Estructura compacta, cabeza amplia y aplomos perfectos.",
        "tests": "Libre de Displasia de Cadera y Codo (OFA), Libre de NCL-A, Ecocardiograma Doppler Normal.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2025/11/11-2.png"
      },
      "mother": {
        "name": "Kora (Nuestra robusta American Bully Pocket)",
        "title": "Hembra Reproductora de Línea Exclusiva",
        "image": "https://torresmurcia.com/wp-content/uploads/2025/11/16-1.png",
        "notes": "Hembra de máxima fortaleza ósea y excelente temperamento familiar. Muy atenta y cariñosa con los cachorros.",
        "tests": "Panel genético ADN Bully completo Clear, Libre de displasia, Revisión cardiovascular limpia.",
        "photo": "https://torresmurcia.com/wp-content/uploads/2025/11/16-1.png"
      }
    },
    "puppies": [
      {
        "name": "Camada American Bully Pocket 2026",
        "gender": "Machos y Hembras disponibles",
        "age": "2 a 3 meses",
        "status": "Disponible",
        "readyDate": "Entrega inmediata o reserva"
      }
    ],
    "gallery": [
      "https://torresmurcia.com/wp-content/uploads/2025/11/14-2.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/11-2.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/16-1.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/18-1.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/19-2.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/9-2.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/10-3.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/12-2.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/8-1.png",
      "https://torresmurcia.com/wp-content/uploads/2025/11/7.png",
      "https://torresmurcia.com/wp-content/uploads/2025/05/1-3.png",
      "https://torresmurcia.com/wp-content/uploads/2025/05/4-1.png",
      "https://torresmurcia.com/wp-content/uploads/2025/05/5-1.png"
    ]
  },
  {
    "id": "gato-sphynx",
    "name": "Gato Sphynx",
    "category": "toy",
    "tagline": "Exótico & Afectuoso",
    "size": "Mediano esbelto (3.5 - 5 kg)",
    "lifespan": "12 - 16 años",
    "coat": "Sin pelo (tacto piel de melocotón suave)",
    "energy": "Media",
    "origin": "Canadá",
    "image": "",
    "description": "El Gato Sphynx o esfinge fascina por su piel cálida aterciopelada, ojos expresivos y un temperamento extrovertido y cariñoso, más cercano al de un perrito fiel que al de un felino convencional.",
    "highlights": [
      "Sin caída de pelo en el hogar",
      "Carácter muy sociable, cariñoso y ronroneador",
      "Testados negativos de HCM cardíaco"
    ],
    "parents": {
      "father": {
        "name": "Ramsés (Semental Sphynx Certificado)",
        "title": "Macho Reproductor Línea Exclusiva",
        "image": "",
        "notes": "Morfología perfecta, piel aterciopelada y carácter sumamente afectuoso.",
        "tests": "Ecocardiograma HCM anual limpio, FIV/FeLV negativo",
        "photo": ""
      },
      "mother": {
        "name": "Cleo (Madre Sphynx Piel Melocotón)",
        "title": "Hembra Reproductora Certificada",
        "image": "",
        "notes": "Madre muy atenta y dulce, ronroneo constante y excelente genética.",
        "tests": "Chequeos veterinarios completos y libres de anomalías genéticas",
        "photo": ""
      }
    },
    "puppies": [
      {
        "name": "Camada Esfinge Egipcia",
        "status": "Disponible",
        "gender": "Machos y Hembras",
        "age": "2 meses",
        "readyDate": "Listo para entregar"
      }
    ],
    "gallery": []
  },
  {
    "id": "chihuahua",
    "name": "Chihuahua",
    "category": "toy",
    "tagline": "Mini & Leal",
    "size": "Miniatura Toy (1.5 - 2.8 kg)",
    "lifespan": "14 - 18 años",
    "coat": "Pelo corto y fino o pelo largo sedoso",
    "energy": "Media",
    "origin": "México",
    "image": "",
    "description": "El Chihuahua es el compañero de viaje y vida en piso por excelencia. Muy inteligente, vivaz y leal a su dueño, destaca por su larga longevidad y una personalidad decidida y cariñosa.",
    "highlights": [
      "Tamaño de bolsillo ideal para cualquier hogar",
      "Excelente compañero de viaje",
      "Muy leal, cariñoso y despierto"
    ],
    "parents": {
      "father": {
        "name": "Chico (Semental Chihuahua Toy Cabeza de Manzana)",
        "title": "Macho Reproductor Línea Miniatura",
        "image": "",
        "notes": "1.7 kg de peso, fontanela cerrada, mordida perfecta en tijera.",
        "tests": "Rótulas 0/0, certificado de salud cardíaca oficial",
        "photo": ""
      },
      "mother": {
        "name": "Lola (Madre Chihuahua Toy)",
        "title": "Hembra Reproductora Certificada",
        "image": "",
        "notes": "Carácter alegre y cariñoso, madre entregada y excelente línea genética.",
        "tests": "Test genético completo y revisión osteoarticular favorable",
        "photo": ""
      }
    },
    "puppies": [
      {
        "name": "Camada Chihuahuas Toy",
        "status": "Reserva Abierta",
        "gender": "Machos y Hembras",
        "age": "7 semanas",
        "readyDate": "Próxima entrega"
      }
    ],
    "gallery": []
  }
];
