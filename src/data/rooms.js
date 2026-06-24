export const rooms = [
  {
    id: 1,
    nombre: "Habitación Estándar",
    precio_base: 280,
    image: "/habitacion_individual.webp",
    amenities: ["WiFi", "TV LED 42\"", "Baño privado", "Aire acondicionado", "Caja fuerte"],
    descripcion: "Habitación cómoda y funcional con todas las comodidades esenciales para una estancia placentera.",
    capacidad_maxima: 1,
    tamaño: "22 m²",
    cama: "1 cama individual"
  },
  {
    id: 2,
    nombre: "Habitación Doble Superior",
    precio_base: 450,
    image: "/Habitacion_doble.jpg",
    amenities: ["WiFi", "TV Smart 50\"", "Vista al jardín", "Mini bar", "Aire acondicionado", "Escritorio de trabajo"],
    descripcion: "Espaciosa habitación con cama king size, ideal para parejas o viajeros que buscan mayor confort.",
    capacidad_maxima: 2,
    tamaño: "32 m²",
    cama: "1 cama king size"
  },
  {
    id: 3,
    nombre: "Habitación Doble Deluxe",
    precio_base: 580,
    image: "/habitacion_lujo.jfif",
    amenities: ["WiFi premium", "TV Smart 55\"", "Vista al mar", "Mini bar premium", "Aire acondicionado", "Balcón privado", "Bata y pantuflas"],
    descripcion: "Elegante habitación con balcón y vistas al mar, equipada con amenities de lujo.",
    capacidad_maxima: 2,
    tamaño: "38 m²",
    cama: "1 cama king size o 2 camas individuales"
  },
  {
    id: 4,
    nombre: "Habitación Familiar",
    precio_base: 750,
    image: "/habitacion_basica.jfif",
    amenities: ["WiFi", "2 TV Smart", "Área infantil", "Mini bar", "Aire acondicionado", "Baño doble", "Sofá cama"],
    descripcion: "Amplia habitación diseñada para familias, con espacio separado para niños y todas las comodidades.",
    capacidad_maxima: 5,
    tamaño: "45 m²",
    cama: "1 cama king + 2 camas individuales"
  },
  {
    id: 5,
    nombre: "Suite Junior",
    precio_base: 1050,
    image: "/Suite_Junior.png",
    amenities: ["WiFi premium", "TV Smart 60\"", "Sala de estar", "Vista panorámica", "Room service 24h", "Jacuzzi", "Mini bar premium", "Escritorio ejecutivo"],
    descripcion: "Suite elegante con sala de estar independiente, jacuzzi y vistas panorámicas al océano.",
    capacidad_maxima: 3,
    tamaño: "55 m²",
    cama: "1 cama king size"
  },
  {
    id: 6,
    nombre: "Suite Ejecutiva",
    precio_base: 1400,
    image: "/sala_lujo.jfif",
    amenities: ["WiFi dedicado", "TV Smart 65\"", "Sala de reuniones", "Terraza privada", "Room service 24h", "Jacuzzi", "Mini bar premium", "Conserje dedicado"],
    descripcion: "Suite de alto nivel con sala de reuniones privada, terraza y servicio personalizado para ejecutivos.",
    capacidad_maxima: 3,
    tamaño: "68 m²",
    cama: "1 cama king size"
  },
  {
    id: 7,
    nombre: "Suite Presidencial",
    precio_base: 2200,
    image: "/suite_presidencial.jpg",
    amenities: ["WiFi dedicado", "TV Smart 75\"", "Sala de estar", "Comedor privado", "Terraza panorámica", "Jacuzzi privado", "Conserje 24h", "Transfer incluido", "Mini bar ilimitado"],
    descripcion: "La máxima expresión de lujo y exclusividad. Dos plantas con comedor privado, terraza panorámica y servicio de mayordomo.",
    capacidad_maxima: 4,
    tamaño: "95 m²",
    cama: "1 cama super king"
  },
  {
    id: 8,
    nombre: "Penthouse Royal",
    precio_base: 3500,
    image: "/penthouse.jpg",
    amenities: ["WiFi dedicado", "Smart TV 85\"", "Sala de estar", "Cocina completa", "Terraza 360°", "Piscina privada", "Jacuzzi", "Conserje 24h", "Transfer VIP", "Chef privado bajo solicitud"],
    descripcion: "Experiencia sin igual en la cima del hotel. Piscina privada, terraza 360° y los más altos estándares de servicio personalizado.",
    capacidad_maxima: 6,
    tamaño: "150 m²",
    cama: "1 cama super king + 1 cama king"
  }
];

export const services = [
  {
    id: 1,
    name: "Restaurante Gourmet",
    description: "Disfruta de la mejor gastronomía local e internacional con vista al mar",
    image: "/comedor.jfif"
  },
  {
    id: 2,
    name: "Piscina Infinity",
    description: "Piscina con vistas espectaculares y bar exclusivo",
    image: "/piscina.jfif"
  },
  {
    id: 3,
    name: "Spa & Wellness",
    description: "Relájate con nuestros tratamientos de spa y masajes profesionales",
    image: "/spa.jfif"
  },
  {
    id: 4,
    name: "Lounge & Bar",
    description: "Ambiente exclusivo para cócteles y reuniones sociales",
    image: "/salon_bar.jfif"
  }
];

export const events = [
  {
    id: 1,
    name: "Noche de Jazz",
    date: "2026-04-15",
    time: "20:00",
    description: "Disfruta de la mejor música jazz en vivo con nuestro cuarteto residente",
    image: "/jazz.jfif",
    price: "Bs 350 por persona",
    location: "Lounge & Bar"
  },
  {
    id: 2,
    name: "Cata de Vinos",
    date: "2026-04-20",
    time: "18:30",
    description: "Degustación de vinos premium con sommelier experto y maridaje especial",
    image: "/vinos.jfif",
    price: "Bs 560 por persona",
    location: "Restaurante Gourmet"
  },
  {
    id: 3,
    name: "Fiesta en la Piscina",
    date: "2026-04-25",
    time: "21:00",
    description: "Pool party exclusiva con DJ, cócteles tropicales y show de luces acuáticas",
    image: "/piscina_.jfif",
    price: "Gratis para huéspedes",
    location: "Piscina Infinity"
  },
  {
    id: 4,
    name: "Yoga al Amanecer",
    date: "2026-04-18",
    time: "06:30",
    description: "Sesión de yoga y meditación con vistas al amanecer en la playa",
    image: "/yoga.jpg",
    price: "Bs 210 por persona",
    location: "Spa & Wellness"
  },
  {
    id: 5,
    name: "Noche de Cine",
    date: "2026-04-22",
    time: "20:00",
    description: "Proyección de clásicos del cine bajo las estrellas en la terraza",
    image: "/cine.jpg",
    price: "Bs 140 por persona",
    location: "Terraza Panorámica"
  },
  {
    id: 6,
    name: "Brunch Dominical",
    date: "2026-04-27",
    time: "11:00",
    description: "Buffet brunch dominical con música en vivo y actividades infantiles",
    image: "/Brunch Dominical.jfif",
    price: "Bs 280 por persona",
    location: "Restaurante Gourmet"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "María González",
    comment: "Una experiencia inolvidable. El servicio es excepcional y las instalaciones son impresionantes.",
    rating: 5,
    avatar: "/Logo_Oasis_Resort_Hotel.png"
  },
  {
    id: 2,
    name: "Carlos Rodríguez",
    comment: "El mejor hotel donde me he alojado. La vista desde mi suite era espectacular.",
    rating: 5,
    avatar: "/Logo_Oasis_Resort_Hotel.png"
  },
  {
    id: 3,
    name: "Ana Martínez",
    comment: "Volveré sin dudarlo. El spa es increíble y el personal muy atento.",
    rating: 4,
    avatar: "/Logo_Oasis_Resort_Hotel.png"
  }
];

export const promotions = [
  {
    id: 1,
    title: "20% de Descuento",
    description: "En suites deluxe por estancias de 3 noches o más",
    validUntil: "2026-05-31",
    code: "LUXURY20"
  },
  {
    id: 2,
    title: "2 Noches + Spa Gratis",
    description: "Reserva 2 noches y recibe un tratamiento de spa gratuito",
    validUntil: "2026-04-30",
    code: "SPA2NIGHTS"
  },
  {
    id: 3,
    title: "Romance Package",
    description: "Botella de vino, cena romántica y late check-out incluidos",
    validUntil: "2026-06-15",
    code: "ROMANCE2026"
  }
];
