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
    titulo: 'Estudio Jurídico Blas Santander',
    resumen: 'Diseño web y SEO local para un estudio jurídico de San Lorenzo. La web presenta las áreas de práctica, la zona de atención y un acceso directo a WhatsApp.',
    url: 'https://asbitpy.github.io/Estudio-juridico-Blas-Santander/',
    imagen: 'estudio-blas-santander.jpg',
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
