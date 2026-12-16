// Todos los datos editables del sitio están acá.
// Cambiá un texto, hacé commit + push, y Vercel lo publica solo.

export const site = {
  name: "Estudio Contable Mugica",
  shortName: "Estudio Mugica",
  url: "https://estudiocontablemugica.com.ar",
  description:
    "Asesoramiento contable, impositivo y laboral para personas, comercios y empresas. Monotributo, IVA, Ganancias, sueldos y sociedades.",

  // TODO: completar con los datos reales
  contadora: "Cra. [Nombre y Apellido]",
  matricula: "Mat. [N.º] — CPCE [Provincia]",
  email: "contacto@estudiocontablemugica.com.ar",
  direccion: "", // ej: "San Martín 123, Ciudad, Santa Fe" — vacío = no se muestra
  // Opcional: link de la ficha de Google Maps del estudio (Compartir → Copiar vínculo).
  // Si está vacío, "Cómo llegar" usa la dirección de arriba.
  maps: "",
  horario: "Lunes a viernes de 8 a 16 h",

  whatsapp: {
    number: "543476636658", // formato internacional, sin + ni espacios
    display: "+54 3476 63-6658",
    message: "Hola, quisiera hacer una consulta.",
  },
};

export const whatsappUrl = (msg: string = site.whatsapp.message) =>
  `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(msg)}`;

// Link de "Cómo llegar": abre Google Maps (app en el celu) con la ruta hasta el estudio
export const mapsUrl = site.maps
  ? site.maps
  : site.direccion
    ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.direccion)}`
    : "";

export const servicios = [
  {
    titulo: "Monotributo",
    texto:
      "Alta, recategorizaciones, bajas y control de topes para que no tengas sorpresas.",
  },
  {
    titulo: "Responsables Inscriptos",
    texto:
      "Liquidación mensual de IVA, Ganancias y Bienes Personales, con planificación fiscal.",
  },
  {
    titulo: "Sueldos y cargas sociales",
    texto:
      "Liquidación de haberes, F.931, altas y bajas de personal, y asesoramiento laboral.",
  },
  {
    titulo: "Sociedades",
    texto:
      "Constitución de SAS y SRL, balances, libros contables y presentaciones societarias.",
  },
  {
    titulo: "Ingresos Brutos",
    texto:
      "Régimen local y Convenio Multilateral, retenciones y percepciones.",
  },
  {
    titulo: "Trámites y asesoramiento",
    texto:
      "Gestiones ante ARCA y organismos provinciales, planes de pago y consultas puntuales.",
  },
];

export const pasos = [
  {
    titulo: "Consulta",
    texto: "Nos escribís por WhatsApp o mail y contás qué necesitás.",
  },
  {
    titulo: "Diagnóstico",
    texto: "Revisamos tu situación y te pasamos una propuesta clara.",
  },
  {
    titulo: "Acompañamiento",
    texto: "Nos ocupamos de los vencimientos y te avisamos de cada novedad.",
  },
];
