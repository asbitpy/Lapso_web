export const redes = {
  Facebook: 'https://www.facebook.com/share/14zRR9Mazj1/',
  Instagram: 'https://www.instagram.com/lapso______/',
  TikTok: 'https://www.tiktok.com/@lapso___',
};

export const resenasGoogle = 'https://g.page/r/CbtyhYiDsHUzEBM/review';

// Número público de Lapso en formato internacional, sin el signo +.
export const whatsapp = process.env.LAPSO_WHATSAPP ?? '595991932406';
export const dominio = process.env.LAPSO_DOMINIO ?? '';

export const servicios = [
  { url: '/diseno-web/', titulo: 'Diseño web', resumen: 'Páginas y catálogos para tu negocio.' },
  { url: '/menu-digital-qr/', titulo: 'Menú digital con QR', resumen: 'Mostrá y actualizá tu carta online.' },
  { url: '/seo-local/', titulo: 'SEO local', resumen: 'Ayudá a que te encuentren en Google.' },
  { url: '/qr-resenas/', titulo: 'QR para reseñas y redes', resumen: 'Compartí el enlace de reseñas o tus redes con un QR.' },
  { url: '/automatizacion-whatsapp/', titulo: 'Automatización de WhatsApp', resumen: 'Respondé consultas y agendá turnos.' },
  { url: '/integraciones/', titulo: 'Integraciones a medida', resumen: 'Conectá las herramientas que ya usás.' },
];

const baseDemos = 'https://gomezarturosantander-cloud.github.io';
export const demos = [
  { titulo: 'Cafetería', resumen: 'Menú y ubicación a mano.', url: `${baseDemos}/ARTURO/`, id: 'cafeteria', marca: 'ALMA', destacado: 'Donde cada sorbo tiene alma.' },
  { titulo: 'Salón de belleza', resumen: 'Servicios y reserva de turnos.', url: `${baseDemos}/Salondebelleza-demo/`, id: 'salon', marca: 'LUMIÈRE', destacado: 'Tu mejor versión te está esperando.' },
  { titulo: 'Clínica odontológica', resumen: 'Tratamientos y solicitud de turnos.', url: `${baseDemos}/CLINICA-DENTAL/`, id: 'clinica', marca: 'Premium', destacado: 'Transformamos sonrisas con tecnología y precisión.' },
  { titulo: 'Hotel', resumen: 'Habitaciones y reservas.', url: `${baseDemos}/hoteldemo-AS-BIT/`, id: 'hotel', marca: 'HOTEL URBANO', destacado: 'El oasis urbano pensado para tu descanso.' },
  { titulo: 'Quinta / alquiler turístico', resumen: 'Disponibilidad y consultas.', url: `${baseDemos}/quintademo-AS-BIT/`, id: 'quinta', marca: 'QUINTA PARAÍSO', destacado: 'El descanso que tu familia se merece.' },
  { titulo: 'Panadería y pastelería', resumen: 'Productos y pedidos por WhatsApp.', url: `${baseDemos}/DEMO-PANADERIA/`, id: 'panaderia', marca: 'MIGA', destacado: 'El pan que huele a hogar.' },
];

export const trabajos = [
  {
    ancla: 'tesle',
    titulo: 'TESLE',
    resumen: 'Presencia digital para un equipo de refrigeración y electricidad que atiende a domicilio en Central.',
    url: 'https://asbitpy.github.io/Tesle_web/',
    imagen: 'tesle.jpg',
    encuadre: 'instalacion',
    alcance: [
      ['Diseño web', 'Creamos páginas para aire acondicionado y electricidad, una galería con fotos y videos de sus trabajos y un formulario que arma la consulta para WhatsApp con la ciudad y el servicio.'],
      ['SEO local', 'Organizamos las páginas por tipo de servicio y zona de atención. Trabajamos su presencia en Google para facilitar que encuentren el negocio cuando buscan un técnico en Central.'],
      ['Redes sociales', 'Creamos sus perfiles de Facebook e Instagram para mostrar trabajos y dar a los clientes otro canal para conocer al equipo y contactarlo.'],
    ],
    enlaces: [
      ['Ver en Google', 'https://share.google/xmm77EwyKl12gLU2N'],
      ['Facebook', 'https://www.facebook.com/tesle.py'],
      ['Instagram', 'https://www.instagram.com/tesle_py/'],
    ],
  },
  {
    ancla: 'estudio-juridico',
    titulo: 'Estudio Jurídico Blas Santander',
    resumen: 'Sitio profesional para un estudio jurídico que atiende en San Lorenzo y el Departamento Central.',
    url: 'https://asbitpy.github.io/Estudio-juridico-Blas-Santander/',
    imagen: 'estudio-blas-santander-retrato.jpg',
    encuadre: 'retrato',
    alcance: [
      ['Diseño web', 'Presentamos al abogado, las áreas de práctica y las preguntas frecuentes. La web ofrece un acceso directo a WhatsApp para iniciar una consulta.'],
      ['SEO local', 'Trabajamos títulos, descripciones y contenido sobre los servicios y la zona de atención para las búsquedas de abogados en San Lorenzo.'],
    ],
  },
  {
    ancla: 'ronin',
    titulo: 'Ronin',
    resumen: 'Tienda de ropa online, con catálogo de prendas organizado por categorías.',
    url: 'https://sites.google.com/view/ronin7shoop/inicio',
    imagen: 'ronin.jpg',
    textoBoton: 'Ver tienda',
    alcance: [
      ['Diseño web para e-commerce', 'Creamos la tienda con una entrada a las categorías y una sección de preguntas frecuentes. Quien llega desde redes puede explorar las prendas desde el celular.'],
    ],
  },
];

export const carta = [
  { titulo: 'Cafés', id: 'cafes', productos: [
    ['Cappuccino', 'Espresso con leche vaporizada y espuma.', '18.000'],
    ['Café frío', 'Café con leche y hielo.', '20.000'],
  ] },
  { titulo: 'Pastelería', id: 'pasteleria', productos: [
    ['Croissant', 'Masa hojaldrada y dorada.', '15.000'],
    ['Porción de torta', 'Consultá por la torta del día.', '22.000'],
  ] },
  { titulo: 'Bebidas', id: 'bebidas', productos: [
    ['Limonada', 'Limón, hielo y menta.', '15.000'],
    ['Jugo de naranja', 'Naranjas exprimidas.', '18.000'],
  ] },
];
