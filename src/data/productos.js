const productos = [
  {
    id: "prod-1",
    nombre: "HP Laptop 15.6\"",
    categoria: "Celeron",
    especificaciones: {
      procesador: "INTEL N150 4",
      ram: "4 GB LPDDR5-4800",
      almacenamiento: "4 GB SSD",
      pantalla: "HD 14.0\" TACTIL"
    },
    precio: 320,
    imagen: "/productos/1.jpg"
  },
  {
    id: "prod-2",
    nombre: "HP Laptop 15.6\"",
    categoria: "Athlon",
    especificaciones: {
      procesador: "ATHLON SILVER-71201.1 2",
      ram: "4 GB LPDDR5-4800",
      almacenamiento: "4 GB SSD",
      pantalla: "HD 14.0\"",
      grafica: "RADEON GRAPHI PORTATIL HP"
    },
    precio: 320,
    imagen: "/productos/2.jpg"
  },
  {
    id: "prod-3",
    nombre: "HP Laptop 15.6\"",
    categoria: "Celeron",
    especificaciones: {
      procesador: "INTEL N200 4",
      ram: "4 GB DDR4-3200",
      almacenamiento: "4 GB SSD",
      pantalla: "HD 15.6\""
    },
    precio: 320,
    imagen: "/productos/3.jpg"
  },
  {
    id: "prod-4",
    nombre: "HP Laptop 15.6\"",
    categoria: "Celeron",
    especificaciones: {
      procesador: "INTEL N200 4",
      ram: "4 GB DDR4-3200",
      almacenamiento: "4 GB SSD",
      pantalla: "HD 15.6\""
    },
    precio: 320,
    imagen: "/productos/4.jpg"
  },
  {
    id: "prod-5",
    nombre: "HP Laptop 15.6\"",
    categoria: "Celeron",
    especificaciones: {
      procesador: "INTEL CELERON N4500 4",
      ram: "8 GB DDR4-3200",
      almacenamiento: "8 GB SSD",
      pantalla: "HD 15.6\""
    },
    precio: 400,
    imagen: "/productos/5.jpg"
  },
  {
    id: "prod-6",
    nombre: "LENOVO",
    categoria: "Celeron",
    especificaciones: {
      procesador: "Intel CELERON N4500",
      ram: "8 GB DDR4-3200",
      almacenamiento: "8 GB SSD",
      pantalla: "IPS FULL HD 15.6\""
    },
    precio: 390,
    imagen: "/productos/6.jpg"
  },
  {
    id: "prod-7",
    nombre: "HP Laptop 15.6\"",
    categoria: "Athlon",
    especificaciones: {
      procesador: "AMD ATHLON 4",
      ram: "8 GB DDR4-3200",
      almacenamiento: "8 GB SSD",
      pantalla: "HD 15.6\"",
      grafica: "RADEON GRAPHI PC EXPERC'S"
    },
    precio: 425,
    imagen: "/productos/7.jpg"
  },
  {
    id: "prod-8",
    nombre: "HP Laptop 15.6\"",
    categoria: "Athlon",
    especificaciones: {
      procesador: "AMD ATHLON 4",
      ram: "8 GB DDR4-3200",
      almacenamiento: "8 GB SSD",
      pantalla: "HD 15.6\"",
      grafica: "RADEON GRAPHI PC EXPERC'S"
    },
    precio: 430,
    imagen: "/productos/8.jpg"
  },
  {
    id: "prod-9",
    nombre: "ASUS VIVABOOK GO 15",
    categoria: "Core i3",
    especificaciones: {
      procesador: "INTEL CORE i3-N305 8",
      ram: "8 GB DDR4-3200",
      almacenamiento: "8 GB SSD",
      pantalla: "IPS FHD 15.6\""
    },
    precio: 490,
    imagen: "/productos/9.jpg"
  },
  {
    id: "prod-10",
    nombre: "ASUS VIVABOOK GO 15",
    categoria: "Core i3",
    especificaciones: {
      procesador: "INTEL CORE i3-N305 8",
      ram: "8 GB DDR4-3200",
      almacenamiento: "8 GB SSD",
      pantalla: "IPS FHD 15.6\""
    },
    precio: 505,
    imagen: "/productos/10.jpg"
  },
  {
    id: "prod-11",
    nombre: "Lenovo V15",
    categoria: "Core i3",
    especificaciones: {
      procesador: "INTEL CORE i3-1315U 6",
      ram: "8 GB LPDDR5-5200",
      almacenamiento: "8 GB SSD",
      pantalla: "FHD 15.6\""
    },
    precio: 490,
    imagen: "/productos/11.jpg"
  },
  {
    id: "prod-12",
    nombre: "HP Laptop 15.6\"",
    categoria: "Core i3",
    especificaciones: {
      procesador: "INTEL CORE i3-N305 8",
      ram: "8 GB DDR4-3200",
      almacenamiento: "8 GB SSD",
      pantalla: "IPS HD 15.6\" TACTIL"
    },
    precio: 485,
    imagen: "/productos/12.jpg"
  },
  {
    id: "prod-13",
    nombre: "HP 255 G10",
    categoria: "Core i3",
    especificaciones: {
      procesador: "INTEL CORE i3-N305 8",
      ram: "8 GB LPDDR4-3200",
      almacenamiento: "8 GB SSD",
      pantalla: "HD 14.0\""
    },
    precio: 425,
    imagen: "/productos/13.jpg"
  },
  {
    id: "prod-14",
    nombre: "HP 255 G10",
    categoria: "Core i3",
    especificaciones: {
      procesador: "INTEL CORE i3-1315U 6",
      ram: "8 GB LPDDR4-3200",
      almacenamiento: "8 GB SSD",
      pantalla: "FHD 15.6\""
    },
    precio: 485,
    imagen: "/productos/14.jpg"
  },
  {
    id: "prod-15",
    nombre: "HP 255 G10",
    categoria: "Core i3",
    especificaciones: {
      procesador: "INTEL CORE i3-1315U 6",
      ram: "8 GB LPDDR4-3200",
      almacenamiento: "8 GB SSD",
      pantalla: "FHD 15.6\""
    },
    precio: 520,
    imagen: "/productos/15.jpg"
  },
  {
    id: "prod-16",
    nombre: "Lenovo V15",
    categoria: "Core i3",
    especificaciones: {
      procesador: "INTEL Core 3 N305 8",
      ram: "8 GB LPDDR5-5200",
      almacenamiento: "8 GB SSD",
      pantalla: "FHD 15.6\""
    },
    precio: 520,
    imagen: "/productos/16.jpg"
  },
  {
    id: "prod-17",
    nombre: "ASUS VIVABOOK GO 15",
    categoria: "Core i3",
    especificaciones: {
      procesador: "INTEL CORE i3-N305 8",
      ram: "8 GB DDR4-3200",
      almacenamiento: "8 GB SSD",
      pantalla: "IPS FHD 15.6\""
    },
    precio: 505,
    imagen: "/productos/17.jpg"
  },
  {
    id: "prod-18",
    nombre: "Acer Aspire Lite 16",
    categoria: "Core i3",
    especificaciones: {
      procesador: "INTEL Core 3 N305 8",
      ram: "8 GB LPDDR5-5200",
      almacenamiento: "8 GB SSD",
      pantalla: "FHD 15.6\""
    },
    precio: 530,
    imagen: "/productos/18.jpg"
  },
  {
    id: "prod-19",
    nombre: "HP Laptop 15.6\"",
    categoria: "Ryzen 3",
    especificaciones: {
      procesador: "AMD RYZEN 3-7330U 4-NUCLEOS, 8-HILOS",
      ram: "8 GB LPDDR5-4800",
      almacenamiento: "8 GB SSD",
      pantalla: "HD 15.6\"",
      grafica: "RADEON v CCA _GRAPH1cs POR"
    },
    precio: 490,
    imagen: "/productos/19.jpg"
  },
  {
    id: "prod-20",
    nombre: "HP Laptop 15.6\"",
    categoria: "Ryzen 3",
    especificaciones: {
      procesador: "AMD RYZEN 3-7330U 4-NUCLEOS, 8-HILOS",
      ram: "8 GB LPDDR5-4800",
      almacenamiento: "8 GB SSD",
      pantalla: "HD 15.6\"",
      grafica: "RADEON v CCA _GRAPH1cs POR"
    },
    precio: 485,
    imagen: "/productos/20.jpg"
  },
  {
    id: "prod-21",
    nombre: "LENOVO VI 5 G4 AMN",
    categoria: "Ryzen 3",
    especificaciones: {
      procesador: "AMD RYZEN 3-7320U 4",
      ram: "8 GB LPDDR5-5500",
      almacenamiento: "8 GB SSD",
      pantalla: "FULL HD 15.6\"",
      grafica: "RADEON GRAPHI MODELO: LENO"
    },
    precio: 485,
    imagen: "/productos/21.jpg"
  },
  {
    id: "prod-22",
    nombre: "LENOVO VI 5 G4 AMN",
    categoria: "Ryzen 3",
    especificaciones: {
      procesador: "AMD RYZEN 3-7320U 4",
      ram: "8 GB LPDDR5-5500",
      almacenamiento: "8 GB SSD",
      pantalla: "FULL HD 15.6\"",
      grafica: "RADEON GRAPHI MODELO: LENO"
    },
    precio: 460,
    imagen: "/productos/22.jpg"
  },
  {
    id: "prod-23",
    nombre: "ASUS VIVABOOK",
    categoria: "Ryzen 3",
    especificaciones: {
      procesador: "AMD RYZEN 3-7320U 4",
      ram: "8 GB LPDDR5-5500",
      almacenamiento: "8 GB SSD",
      pantalla: "FULL HD 15.6\"",
      grafica: "RADEON GRAPHI MODELO: ASUS"
    },
    precio: 520,
    imagen: "/productos/23.jpg"
  },
  {
    id: "prod-24",
    nombre: "LENOVO VI 5 G4 AMN",
    categoria: "Ryzen 3",
    especificaciones: {
      procesador: "AMD RYZEN 3-7320U 4",
      ram: "16 GB LPDDR5-5500",
      almacenamiento: "16 GB SSD",
      pantalla: "FULL HD 15.6\"",
      grafica: "RADEON GRAPHI MODELO: LENO"
    },
    precio: 570,
    imagen: "/productos/24.jpg"
  },
  {
    id: "prod-25",
    nombre: "HP Laptop 15.6\"",
    categoria: "Ryzen 5",
    especificaciones: {
      procesador: "AMD RYZEN 5-7330U 4-NUCLEOS, 8-HILOS",
      ram: "16 GB LPDDR5-4800",
      almacenamiento: "16 GB SSD",
      pantalla: "HD 15.6\"",
      grafica: "AMD 4GB"
    },
    precio: 640,
    imagen: "/productos/25.jpg"
  },
  {
    id: "prod-26",
    nombre: "HP Laptop 15.6\"",
    categoria: "Ryzen 5",
    especificaciones: {
      procesador: "AMD RYZEN 5-7330U 4-NUCLEOS, 8-HILOS",
      ram: "16 GB LPDDR5-4800",
      almacenamiento: "16 GB SSD",
      pantalla: "HD 15.6\"",
      grafica: "AMD 4GB"
    },
    precio: 585,
    imagen: "/productos/26.jpg"
  },
  {
    id: "prod-27",
    nombre: "HP Laptop 15.6\"",
    categoria: "Ryzen 5",
    especificaciones: {
      procesador: "AMD RYZEN 5-7330U 4-NUCLEOS, 8-HILOS",
      ram: "8 GB LPDDR5-4800",
      almacenamiento: "8 GB SSD",
      pantalla: "HD 15.6\" TOUCH",
      grafica: "AMD 4GB"
    },
    precio: 540,
    imagen: "/productos/27.jpg"
  },
  {
    id: "prod-28",
    nombre: "HP Laptop 15.6\"",
    categoria: "Ryzen 5",
    especificaciones: {
      procesador: "AMD RYZEN 5-7330U 4-NUCLEOS, 8-HILOS",
      ram: "8 GB LPDDR5-4800",
      almacenamiento: "8 GB SSD",
      pantalla: "HD 17.3\"",
      grafica: "AMD 4GB"
    },
    precio: 575,
    imagen: "/productos/28.jpg"
  },
  {
    id: "prod-29",
    nombre: "HP Laptop 15.6\"",
    categoria: "Ryzen 5",
    especificaciones: {
      procesador: "AMD RYZEN 5-7330U 4-NUCLEOS, 8-HILOS",
      ram: "8 GB LPDDR5-4800",
      almacenamiento: "8 GB SSD",
      pantalla: "HD 15.6\" TOUCH",
      grafica: "AMD 4GB"
    },
    precio: 510,
    imagen: "/productos/29.jpg"
  },
  {
    id: "prod-30",
    nombre: "HP Laptop 15.6\"",
    categoria: "Ryzen 5",
    especificaciones: {
      procesador: "AMD RYZEN 5-7330U 4-NUCLEOS, 8-HILOS",
      ram: "16 GB LPDDR5-4800",
      almacenamiento: "16 GB SSD",
      pantalla: "HD 15.6\" TOUCH",
      grafica: "AMD 4GB"
    },
    precio: 625,
    imagen: "/productos/30.jpg"
  },
  {
    id: "prod-31",
    nombre: "LENOVO VI 5 G4 AMN",
    categoria: "Ryzen 5",
    especificaciones: {
      procesador: "AMD RYZEN 5-7320U 4",
      ram: "8 GB LPDDR5-5500",
      almacenamiento: "8 GB SSD",
      pantalla: "FULL HD 15.6\"",
      grafica: "RADEON RYZ N GRAPHICS MODE"
    },
    precio: 485,
    imagen: "/productos/31.jpg"
  },
  {
    id: "prod-32",
    nombre: "LENOVO VI 5 G4 AMN",
    categoria: "Ryzen 5",
    especificaciones: {
      procesador: "AMD RYZEN 5-7320U 4",
      ram: "16 GB LPDDR5-5500",
      almacenamiento: "16 GB SSD",
      pantalla: "FULL HD 15.6\"",
      grafica: "RADEON RYZ N GRAPHICS MODE"
    },
    precio: 650,
    imagen: "/productos/32.jpg"
  },
  {
    id: "prod-33",
    nombre: "LENOVO VI 5 G4 AMN",
    categoria: "Ryzen 5",
    especificaciones: {
      procesador: "AMD RYZEN 5-5825U 6",
      ram: "16 GB LPDDR5-5500",
      almacenamiento: "16 GB SSD",
      pantalla: "FULL HD 15.6\"",
      grafica: "RADEON RYZ N GRAPHICS MODE"
    },
    precio: 535,
    imagen: "/productos/33.jpg"
  },
  {
    id: "prod-34",
    nombre: "ASUS ExpertBook",
    categoria: "Ryzen 5",
    especificaciones: {
      procesador: "AMD RYZEN 5-7320U 4",
      ram: "8 GB LPDDR5-5500",
      almacenamiento: "8 GB SSD",
      pantalla: "FULL HD 15.6\"",
      grafica: "RADEON RYZ N GRAPHICS MODE"
    },
    precio: 610,
    imagen: "/productos/34.jpg"
  },
  {
    id: "prod-35",
    nombre: "ASUS VIVABOOK",
    categoria: "Ryzen 5",
    especificaciones: {
      procesador: "AMD RYZEN 5-7320U 4",
      ram: "8 GB LPDDR5-5500",
      almacenamiento: "8 GB SSD",
      pantalla: "FULL HD 15.6\"",
      grafica: "RADEON RYZ N GRAPHICS MODE"
    },
    precio: 600,
    imagen: "/productos/35.jpg"
  },
  {
    id: "prod-36",
    nombre: "HP 255 G10",
    categoria: "Ryzen 5",
    especificaciones: {
      procesador: "AMD RYZEN 5-7320U 4",
      ram: "8 GB LPDDR5-5500",
      almacenamiento: "8 GB SSD",
      pantalla: "FULL HD 15.6\"",
      grafica: "RADEON RYZ N GRAPHICS MODE"
    },
    precio: 530,
    imagen: "/productos/36.jpg"
  },
  {
    id: "prod-37",
    nombre: "LENOVO VI 5 G4 AMN",
    categoria: "Ryzen 5",
    especificaciones: {
      procesador: "AMD RYZEN 5-7320U 4",
      ram: "16 GB LPDDR5-5500",
      almacenamiento: "16 GB SSD",
      pantalla: "FULL HD 15.6\" TOUCH",
      grafica: "RADEON RYZ N GRAPHICS MODE"
    },
    precio: 640,
    imagen: "/productos/37.jpg"
  },
  {
    id: "prod-38",
    nombre: "LENOVO VI 5 G4 AMN",
    categoria: "Ryzen 5",
    especificaciones: {
      procesador: "AMD RYZEN 5-7320U 4",
      ram: "8 GB LPDDR5-5500",
      almacenamiento: "8 GB SSD",
      pantalla: "FULL HD 15.6\"",
      grafica: "RADEON RYZ N GRAPHICS MODE"
    },
    precio: 630,
    imagen: "/productos/38.jpg"
  },
  {
    id: "prod-39",
    nombre: "LENOVO VI 5 G4 AMN",
    categoria: "Ryzen 5",
    especificaciones: {
      procesador: "AMD RYZEN 5-7320U 4",
      ram: "8 GB LPDDR5-5500",
      almacenamiento: "8 GB SSD",
      pantalla: "FULL HD 15.6\" TOUCH",
      grafica: "RADEON RYZ N GRAPHICS MODE"
    },
    precio: 620,
    imagen: "/productos/39.jpg"
  },
  {
    id: "prod-40",
    nombre: "ASUS VIVABOOK",
    categoria: "Ryzen 5",
    especificaciones: {
      procesador: "AMD RYZEN 5 40- 8",
      ram: "8 GB LPDDR5-5500",
      almacenamiento: "8 GB SSD",
      pantalla: "FULL HD 15.6\"",
      grafica: "RADEON RYZEN GRAPHICS MODE"
    },
    precio: 515,
    imagen: "/productos/40.jpg"
  },
  {
    id: "prod-41",
    nombre: "LENOVO VI 5 G4 AMN",
    categoria: "Ryzen 5",
    especificaciones: {
      procesador: "AMD RYZEN 5-7320U 4",
      ram: "8 GB LPDDR5-5500",
      almacenamiento: "8 GB SSD",
      pantalla: "FULL HD 15.6\"",
      grafica: "RADEON GRAPHICS MODELO: LE"
    },
    precio: 500,
    imagen: "/productos/41.jpg"
  },
  {
    id: "prod-42",
    nombre: "HP OmniBook",
    categoria: "Ryzen 5",
    especificaciones: {
      procesador: "AMD RYZEN Al 5-340 w , 6-NUCLEOS, 12-HILOS",
      ram: "16 GB LPDDR5-7500MHZ",
      almacenamiento: "16 GB SSD",
      pantalla: "HD 15.6\" TOUCH 3600",
      grafica: "AMD 4GB"
    },
    precio: 700,
    imagen: "/productos/42.jpg"
  },
  {
    id: "prod-43",
    nombre: "Lenovo IdeaPad Slim 3x",
    categoria: "Snapdragon",
    especificaciones: {
      procesador: "SNAPDRAGON X 8",
      ram: "16 GB LPDDR5-8448MHZ",
      almacenamiento: "16 GB SSD",
      pantalla: "FULL HD 15.6\""
    },
    precio: 500,
    imagen: "/productos/43.jpg"
  },
  {
    id: "prod-44",
    nombre: "HP Laptop 15.6\"",
    categoria: "Core i5",
    especificaciones: {
      procesador: "INTEL CORE 5, 10-NUCLEOS, IO-HILOS.",
      ram: "8 GB LPDDR5-4800",
      almacenamiento: "8 GB SSD",
      pantalla: "HD 15.6\""
    },
    precio: 605,
    imagen: "/productos/44.jpg"
  },
  {
    id: "prod-45",
    nombre: "HP Laptop 15.6\"",
    categoria: "Core i5",
    especificaciones: {
      procesador: "INTEL CORE 5, 10-NUCLEOS, 12-HILOS.",
      ram: "16 GB LPDDR5-5200",
      almacenamiento: "16 GB SSD",
      pantalla: "HD 15.6\""
    },
    precio: 700,
    imagen: "/productos/45.jpg"
  },
  {
    id: "prod-46",
    nombre: "HP Laptop 15.6\"",
    categoria: "Core i5",
    especificaciones: {
      procesador: "INTEL CORE i5 13va, 10-NUCLEOS, IO-HILOS.",
      ram: "8 GB LPDDR5-4800",
      almacenamiento: "8 GB SSD",
      pantalla: "HD 15.6\""
    },
    precio: 670,
    imagen: "/productos/46.jpg"
  },
  {
    id: "prod-47",
    nombre: "HP Laptop 15.6\"",
    categoria: "Core i5",
    especificaciones: {
      procesador: "INTEL CORE 5, 10-NUCLEOS, IO-HILOS.",
      ram: "16 GB LPDDR5-4800",
      almacenamiento: "16 GB SSD",
      pantalla: "HD 15.6\"",
      grafica: "INTEL IRIS GRAPHICS 4GB PANTALLA HD 15."
    },
    precio: 630,
    imagen: "/productos/47.jpg"
  },
  {
    id: "prod-48",
    nombre: "Lenovo IdeaPad Slim 3",
    categoria: "Core i5",
    especificaciones: {
      procesador: "INTEL CORE i5 12va, IO-NUCLEOS, IO-HILOS",
      ram: "16 GB LPDDR5-5500",
      almacenamiento: "16 GB SSD",
      pantalla: "FULL HD 15.6\""
    },
    precio: 670,
    imagen: "/productos/48.jpg"
  },
  {
    id: "prod-49",
    nombre: "Dell Inspiron 15",
    categoria: "Core i5",
    especificaciones: {
      procesador: "INTEL CORE 5, IO-NUCLEOS, IO-HILOS.",
      ram: "8 GB LPDDR4-3200",
      almacenamiento: "8 GB SSD",
      pantalla: "HD 15.6\"",
      grafica: "INTEL IRIS GRAPHICS 4GB PANTALLA HD 15."
    },
    precio: 610,
    imagen: "/productos/49.jpg"
  },
  {
    id: "prod-50",
    nombre: "Dell Inspiron 14",
    categoria: "Core i5",
    especificaciones: {
      procesador: "INTEL CORE 5, IO-NUCLEOS, IO-HILOS.",
      ram: "8 GB LPDDR4-3200",
      almacenamiento: "8 GB SSD",
      pantalla: "HD 14.0\" TACTIL",
      grafica: "INTEL IRIS GRAPHICS 4GB PANTALLA HD 14."
    },
    precio: 550,
    imagen: "/productos/50.jpg"
  },
  {
    id: "prod-51",
    nombre: "Lenovo Yoga 2 en 1",
    categoria: "Ultra",
    especificaciones: {
      procesador: "INTEL ULTRA 5, 12-NUCLEOS,14-HlLOS.",
      ram: "8 GB LPDDR5",
      almacenamiento: "8 GB SSD",
      pantalla: "HD 14\" \" TACTIL",
      grafica: "INTEL IRIS GRAPHICS 4GB PANTALLA HD 14\""
    },
    precio: 690,
    imagen: "/productos/51.jpg"
  },
  {
    id: "prod-52",
    nombre: "ASUS VIVABOOK GO 15",
    categoria: "Core i5",
    especificaciones: {
      procesador: "INTEL CORE 5, 10-NUCLEOS, IO-HILOS.",
      ram: "8 GB LPDDR5-4800",
      almacenamiento: "8 GB SSD",
      pantalla: "HD 15.6\"",
      grafica: "INTEL IRIS GRAPHICS 4GB PANTALLA HD 15."
    },
    precio: 550,
    imagen: "/productos/52.jpg"
  },
  {
    id: "prod-53",
    nombre: "ASUS VivoBook",
    categoria: "Core i5",
    especificaciones: {
      procesador: "INTEL CORE 5, 10-NUCLEOS, IO-HILOS.",
      ram: "12 GB LPDDR5-4800",
      almacenamiento: "12 GB SSD",
      pantalla: "HD 14\"",
      grafica: "INTEL IRIS GRAPHICS 4GB PANTALLA HD 14"
    },
    precio: 530,
    imagen: "/productos/53.jpg"
  },
  {
    id: "prod-54",
    nombre: "ASUS VivoBook 14",
    categoria: "Core i5",
    especificaciones: {
      procesador: "Intel Core 5 120U (10 núcleos, 12 hilos)",
      ram: "8 GB DDR4",
      almacenamiento: "256 GB SSD",
      pantalla: "14\" Full HD",
      grafica: "Intel Iris Graphics"
    },
    precio: 480,
    imagen: "/productos/54.jpg"
  },
  {
    id: "prod-55",
    nombre: "ASUS VIVABOOK 5",
    categoria: "Ultra",
    especificaciones: {
      procesador: "INTEL ULTRA 7, 16-NUCLEOS, 22-HILOS.",
      ram: "16 GB LPDDR5-7500",
      almacenamiento: "16 GB SSD",
      pantalla: "HD 16\"",
      grafica: "INTEL IRIS GRAPHICS 4GB PANTALLA HD 16"
    },
    precio: 950,
    imagen: "/productos/55.jpg"
  },
  {
    id: "prod-56",
    nombre: "HP Laptop 15.6\"",
    categoria: "Core i7",
    especificaciones: {
      procesador: "INTEL Core i7, 12-NUCLEOS, 16-HILOS.",
      ram: "8 GB LPDDR5-4800",
      almacenamiento: "8 GB SSD",
      pantalla: "HD 15.6\"",
      grafica: "INTEL IRIS GRAPHICS 4GB PANTALLA HD 15."
    },
    precio: 690,
    imagen: "/productos/56.jpg"
  },
  {
    id: "prod-57",
    nombre: "HP Laptop 15.6\"",
    categoria: "Core i7",
    especificaciones: {
      procesador: "INTEL Core i7, 12-NUCLEOS, 16-HILOS.",
      ram: "16 GB LPDDR5-4800",
      almacenamiento: "16 GB SSD",
      pantalla: "HD 15.6\"",
      grafica: "INTEL IRIS GRAPHICS 4GB PANTALLA HD 15."
    },
    precio: 765,
    imagen: "/productos/57.jpg"
  },
  {
    id: "prod-58",
    nombre: "HP Laptop 15.6\"",
    categoria: "Ultra",
    especificaciones: {
      procesador: "INTEL ULTRA 5, 12-NUCLEOS, 14-HILOS.",
      ram: "16 GB LPDDR5-5600",
      almacenamiento: "16 GB SSD",
      pantalla: "HD 14\"",
      grafica: "INTEL IRIS GRAPHICS 4GB PANTALLA HD 14"
    },
    precio: 625,
    imagen: "/productos/58.jpg"
  },
  {
    id: "prod-59",
    nombre: "HP Laptop 15.6\"",
    categoria: "Ultra",
    especificaciones: {
      procesador: "INTEL ULTRA 7, 12-NUCLEOS, 14-HILOS.",
      ram: "16 GB LPDDR5-5600",
      almacenamiento: "16 GB SSD",
      pantalla: "HD 14\"",
      grafica: "INTEL IRIS GRAPHICS 4GB PANTALLA HD 14"
    },
    precio: 710,
    imagen: "/productos/59.jpg"
  },
  {
    id: "prod-60",
    nombre: "HP Laptop 15.6\"",
    categoria: "Core i7",
    especificaciones: {
      procesador: "INTEL Core i7, 12-NUCLEOS, 14-HILOS.",
      ram: "16 GB LPDDR5-5600",
      almacenamiento: "16 GB SSD",
      pantalla: "HD 14\"",
      grafica: "INTEL IRIS GRAPHICS 4GB PANTALLA HD 14"
    },
    precio: 625,
    imagen: "/productos/60.jpg"
  },
  {
    id: "prod-61",
    nombre: "Lenovo IdeaPad Slim 3",
    categoria: "Ryzen 7",
    especificaciones: {
      procesador: "AMD RYZEN 7, 8-NUCLEOS,16-HlLOS",
      ram: "16 GB LPDDR5-4800MHZ",
      almacenamiento: "16 GB SSD",
      pantalla: "HD 15.6\"",
      grafica: "AMD 4GB"
    },
    precio: 700,
    imagen: "/productos/61.jpg"
  },
  {
    id: "prod-62",
    nombre: "Acer Aspire Lite 15",
    categoria: "Ryzen 7",
    especificaciones: {
      procesador: "AMD RYZEN 7, 6-NUCLEOS,12-HlLOS",
      ram: "16 GB LPDDR5-4800MHZ",
      almacenamiento: "16 GB SSD",
      pantalla: "HD 15.6\"",
      grafica: "AMD 4GB"
    },
    precio: 705,
    imagen: "/productos/62.jpg"
  },
  {
    id: "prod-63",
    nombre: "HP 255 G10",
    categoria: "Ryzen 7",
    especificaciones: {
      procesador: "AMD RYZEN 7, 8-NUCLEOS,16-HlLOS",
      ram: "16 GB LPDDR5-4800MHZ",
      almacenamiento: "16 GB SSD",
      pantalla: "HD 15.6\"",
      grafica: "AMD 4GB"
    },
    precio: 650,
    imagen: "/productos/63.jpg"
  },
  {
    id: "prod-64",
    nombre: "HP Laptop 15.6\"",
    categoria: "Core i7",
    especificaciones: {
      procesador: "INTEL Core i7, 12-NUCLEOS, 16-HILOS.",
      ram: "16 GB LPDDR5-4800",
      almacenamiento: "16 GB SSD",
      pantalla: "HD 15.6\"",
      grafica: "INTEL IRIS GRAPHICS 4GB PANTALLA HD 15."
    },
    precio: 720,
    imagen: "/productos/64.jpg"
  },
  {
    id: "prod-65",
    nombre: "Dell 15",
    categoria: "Ryzen 7",
    especificaciones: {
      procesador: "AMD RYZEN 7, 8-NUCLEOS,16-HlLOS",
      ram: "16 GB LPDDR5-4800MHZ",
      almacenamiento: "16 GB SSD",
      pantalla: "HD 15.6\"",
      grafica: "AMD 4GB"
    },
    precio: 750,
    imagen: "/productos/65.jpg"
  },
  {
    id: "prod-66",
    nombre: "HP Victus 15",
    categoria: "Gamer",
    especificaciones: {
      procesador: "Intel@ CoreTM i5- 13420H 8",
      ram: "8 GB DDR4-3200",
      almacenamiento: "8 GB SSD",
      pantalla: "IPS FULL HD 15.6\" 144Hz",
      grafica: "RTX 3050 DE 6 GB DE VIDEO DEDICADO SISTEMA"
    },
    precio: 820,
    imagen: "/productos/66.jpg"
  },
  {
    id: "prod-67",
    nombre: "Lenovo LOQ Essential",
    categoria: "Gamer",
    especificaciones: {
      procesador: "Intel Core i5-12450HX IO",
      ram: "16 GB DDR4-3200",
      almacenamiento: "16 GB SSD",
      pantalla: "IPS FULL HD 15.6\" 144Hz",
      grafica: "RTX 3050 DE 6 GB DE VIDEO DEDICADO SISTEMA"
    },
    precio: 860,
    imagen: "/productos/67.jpg"
  },
  {
    id: "prod-68",
    nombre: "HP Victus 15",
    categoria: "Gamer",
    especificaciones: {
      procesador: "Intel@ CoreTM i5- 13420H 8",
      ram: "16 GB DDR4-3200",
      almacenamiento: "16 GB SSD",
      pantalla: "IPS FULL HD 15.6\" 144Hz",
      grafica: "RTX 4050 DE 6 GB DE VIDEO DEDICADO SISTEMA"
    },
    precio: 930,
    imagen: "/productos/68.jpg"
  },
  {
    id: "prod-69",
    nombre: "Lenovo LOQ",
    categoria: "Gamer",
    especificaciones: {
      procesador: "Intel Core i5-12450HX IO",
      ram: "16 GB DDR4-3200",
      almacenamiento: "16 GB SSD",
      pantalla: "IPS FULL HD 15.6\" 144Hz",
      grafica: "RTX 5050 DE 8 GB DE VIDEO DEDICADO SISTEMA"
    },
    precio: 1150,
    imagen: "/productos/69.jpg"
  },
  {
    id: "prod-70",
    nombre: "Acer Nitro",
    categoria: "Gamer",
    especificaciones: {
      procesador: "Intel Core i5-13450H 10",
      ram: "16 GB DDR4-3200",
      almacenamiento: "16 GB SSD",
      pantalla: "IPS FULL HD 15.6\" 144Hz",
      grafica: "RTX 5050 DE 8 GB DE VIDEO DEDICADO SISTEMA"
    },
    precio: 1130,
    imagen: "/productos/70.jpg"
  },
  {
    id: "prod-71",
    nombre: "MSI Thin 15",
    categoria: "Gamer",
    especificaciones: {
      procesador: "Intel@ CoreTM i7- 13620H 10",
      ram: "16 GB DDR5-5600",
      almacenamiento: "16 GB SSD",
      pantalla: "IPS FULL HD 15.6\"",
      grafica: "RTX 4050 DE 6 GB DE VIDEO DEDICADO 1080$ TE"
    },
    precio: 1080,
    imagen: "/productos/71.jpg"
  },
  {
    id: "prod-72",
    nombre: "ASUS TUF Gaming",
    categoria: "Gamer",
    especificaciones: {
      procesador: "AMD RyzenTM 7-170HS 8",
      ram: "16 GB DDR5-5600",
      almacenamiento: "16 GB SSD",
      pantalla: "16.0 WUXGA\" 144Hz",
      grafica: "RTX 4050 DE 6 GB DE VIDEO DEDICADO 1190$ oo"
    },
    precio: 1190,
    imagen: "/productos/72.jpg"
  },
  {
    id: "prod-73",
    nombre: "ASUS TUF Gaming",
    categoria: "Gamer",
    especificaciones: {
      procesador: "AMD RyzenTM 7-260, 8",
      ram: "16 GB DDR5-5600",
      almacenamiento: "16 GB SSD",
      pantalla: "18.0 WUXGA\" 144Hz",
      grafica: "RTX 5060 DE 8 GB DE VIDEO DEDICADO 1550$ TE"
    },
    precio: 1550,
    imagen: "/productos/73.jpg"
  },
  {
    id: "prod-74",
    nombre: "HP Victus 15",
    categoria: "Gamer",
    especificaciones: {
      procesador: "AMD RyzenTM 7-7445HS 8",
      ram: "16 GB DDR5-5600",
      almacenamiento: "16 GB SSD",
      pantalla: "FULL HD 15. FULL HD 15.6\" 144HZ",
      grafica: "RTX 4050 DE 6 GB DE VIDEO DEDICADO 1010$ ea"
    },
    precio: 1010,
    imagen: "/productos/74.jpg"
  },
  {
    id: "prod-75",
    nombre: "Lenovo LOQ Essential",
    categoria: "Gamer",
    especificaciones: {
      procesador: "AMD RyzenTM 7-7445HS 8",
      ram: "16 GB DDR5-",
      almacenamiento: "16 GB SSD",
      pantalla: "FULL HD 15. FULL HD 15.6\" 144HZ",
      grafica: "RTX 4050 DE 6 GB DE VIDEO DEDICADO 1050$ ea"
    },
    precio: 1050,
    imagen: "/productos/75.jpg"
  },
  {
    id: "prod-76",
    nombre: "Lenovo LOQ",
    categoria: "Gamer",
    especificaciones: {
      procesador: "AMD RyzenTM 7-7435HS 6",
      ram: "12 GB DDR5-4800",
      almacenamiento: "12 GB SSD",
      pantalla: "FULL HD 15.6\" 144HZ",
      grafica: "RTX 4060 DE 8 GB DE VIDEO DEDICADO 1240$ —a"
    },
    precio: 1240,
    imagen: "/productos/76.jpg"
  },
  {
    id: "prod-77",
    nombre: "Acer Nitro",
    categoria: "Gamer",
    especificaciones: {
      procesador: "Intel Core i7-13450H 10",
      ram: "16 GB DDR4-3200",
      almacenamiento: "16 GB SSD",
      pantalla: "IPS FULL HD 15.6\" 144Hz",
      grafica: "RTX 5050 DE 8 GB DE VIDEO DEDICADO SISTEMA"
    },
    precio: 1320,
    imagen: "/productos/77.jpg"
  },
  {
    id: "prod-78",
    nombre: "MSI Cyborg 15",
    categoria: "Gamer",
    especificaciones: {
      procesador: "AMDO RyzenTM 7 - 260H 10",
      ram: "16 GB DDR5-5600",
      almacenamiento: "16 GB SSD",
      pantalla: "IPS FULL HD 15.6\"",
      grafica: "RTX 5050 DE 8 GB DE VIDEO DEDICADO 1340$ TE"
    },
    precio: 1340,
    imagen: "/productos/78.jpg"
  },
  {
    id: "prod-79",
    nombre: "Lenovo Legion",
    categoria: "Gamer",
    especificaciones: {
      procesador: "Intel Core Ultra 7 255HX 20",
      ram: "16 GB DDR5",
      almacenamiento: "16 GB SSD",
      pantalla: "No especificada",
      grafica: "RTX 5060 8GB DEDICADOS 1690$ —a a ooaa TECL"
    },
    precio: 1690,
    imagen: "/productos/79.jpg"
  },
  {
    id: "prod-80",
    nombre: "ASUS TUF Gaming",
    categoria: "Gamer",
    especificaciones: {
      procesador: "AMD RyzenTM 9-270 8",
      ram: "32 GB DDR5-5600",
      almacenamiento: "32 GB SSD",
      pantalla: "16.0 WUXGA\" 144Hz",
      grafica: "RTX 5070 DE 8 GB DE VIDEO DEDICADO 1900$ oo"
    },
    precio: 1900,
    imagen: "/productos/80.jpg"
  },
  {
    id: "prod-81",
    nombre: "MSI Vector 16 HX",
    categoria: "Gamer",
    especificaciones: {
      procesador: "ULTRA 7- 255HX 20",
      ram: "16 GB DDR5-5600",
      almacenamiento: "16 GB SSD",
      pantalla: "IPS FULL HD 16\"",
      grafica: "RTX 5070 DE 12 GB DE VIDEO DEDICADO 1800$ T"
    },
    precio: 1800,
    imagen: "/productos/81.jpg"
  }
];

export default productos;
