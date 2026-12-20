// Datos del estudio. Cambiar acá y se actualiza todo el sitio.

export const sitio = {
  url: 'https://estudiomyaguirre.com',
  nombre: 'M. Yasmin Aguirre',
  titulo: 'Abogada',
  estudio: 'Estudio M. Yasmin Aguirre',
  descripcion:
    'Abogada en La Plata especializada en reclamos a ART, jubilaciones y derecho a la salud. Atención presencial en La Plata y virtual en todo el país.',
  matricula: 'MP T° 73 F° 292 CALP · MF T° 706 F° 482',
  whatsapp: '5492214551980',
  whatsappVisible: '221 455-1980',
  instagram: 'abogada.myasminaguirre',
  zona: 'Zona Parque Castelli, La Plata',
  ciudad: 'La Plata',
  provincia: 'Buenos Aires',
  // Pendiente: Julian pasa el CBU más adelante.
  cbu: '',
  alias: '',
  titularCuenta: 'M. Yasmin Aguirre',
};

export const linkInstagram = `https://www.instagram.com/${sitio.instagram}/`;

export function linkWhatsapp(mensaje = 'Hola Dra. Aguirre, quisiera hacer una consulta.') {
  return `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

export const horarios = [
  { dia: 'Lunes', horario: '16 a 19 h', modalidad: 'Presencial', detalle: 'Consultorio en zona Parque Castelli, La Plata' },
  { dia: 'Martes y jueves', horario: '8 a 11:30 h', modalidad: 'Virtual', detalle: 'Videollamada' },
  { dia: 'Miércoles y viernes', horario: '15 a 19 h', modalidad: 'Virtual', detalle: 'Videollamada' },
];

// Datos para schema.org (openingHoursSpecification)
export const horariosSchema = [
  { dias: ['Monday'], abre: '16:00', cierra: '19:00' },
  { dias: ['Tuesday', 'Thursday'], abre: '08:00', cierra: '11:30' },
  { dias: ['Wednesday', 'Friday'], abre: '15:00', cierra: '19:00' },
];

export type Area = {
  slug: string;
  nombre: string;
  corto: string;
  bajada: string;
  temas: string[];
  aclaracion?: string;
  mensajeWhatsapp: string;
};

export const areas: Area[] = [
  {
    slug: 'laboral',
    nombre: 'Derecho laboral',
    corto: 'Laboral',
    bajada: 'Accidentes de trabajo, enfermedades profesionales y despidos.',
    temas: [
      'Reclamos ante ART por accidentes de trabajo y enfermedades profesionales.',
      'Despidos y cálculo de indemnizaciones.',
    ],
    mensajeWhatsapp: 'Hola Dra. Aguirre, quisiera consultar por un tema laboral.',
  },
  {
    slug: 'previsional',
    nombre: 'Derecho previsional',
    corto: 'Jubilaciones',
    bajada: 'Jubilaciones, moratorias y planificación previsional en ANSES.',
    temas: [
      'Inicio de jubilaciones por trabajo insalubre (choferes y recolectores de residuos) en ANSES.',
      'Planificación previsional y moratorias en ANSES.',
    ],
    mensajeWhatsapp: 'Hola Dra. Aguirre, quisiera consultar por un tema previsional.',
  },
  {
    slug: 'salud',
    nombre: 'Derecho a la salud',
    corto: 'Salud',
    bajada: 'Reclamos a obras sociales y prepagas por falta de cobertura.',
    temas: [
      'Reclamos a obras sociales y prepagas por falta de cobertura de medicación, tratamientos, cirugías, discapacidad y otras prestaciones.',
      'Continuidad en la obra social o prepaga al jubilarse.',
    ],
    aclaracion: 'En materia de salud, no se atienden reclamos contra la Provincia de Buenos Aires.',
    mensajeWhatsapp: 'Hola Dra. Aguirre, quisiera consultar por un tema de salud.',
  },
];

// Tipos de turno. calLink: completar con el link de cada tipo de turno en Cal.com
// (por ejemplo 'yasmin-aguirre/salud'). Mientras esté vacío, se reserva por WhatsApp.
export type Turno = {
  id: string;
  motivo: 'laboral' | 'salud' | 'jubilacion' | 'otro';
  nombre: string;
  descripcion: string;
  precio: number | null; // null = a definir
  conInforme: boolean;
  calLink: string;
};

export const turnos: Turno[] = [
  { id: 'laboral', motivo: 'laboral', nombre: 'Asesoría laboral', descripcion: 'Una hora para analizar tu caso y explicarte tus opciones.', precio: 0, conInforme: false, calLink: '' },
  { id: 'laboral-informe', motivo: 'laboral', nombre: 'Asesoría laboral + informe', descripcion: 'La asesoría de una hora más un informe escrito sobre tu caso.', precio: 60000, conInforme: true, calLink: '' },
  { id: 'salud', motivo: 'salud', nombre: 'Asesoría en salud', descripcion: 'Una hora para analizar tu caso y explicarte tus opciones.', precio: 60000, conInforme: false, calLink: '' },
  { id: 'salud-informe', motivo: 'salud', nombre: 'Asesoría en salud + informe', descripcion: 'La asesoría de una hora más un informe escrito sobre tu caso.', precio: 100000, conInforme: true, calLink: '' },
  { id: 'jubilacion', motivo: 'jubilacion', nombre: 'Asesoría en jubilaciones', descripcion: 'Una hora para analizar tu situación previsional y tus opciones.', precio: 60000, conInforme: false, calLink: '' },
  { id: 'jubilacion-informe', motivo: 'jubilacion', nombre: 'Asesoría en jubilaciones + informe', descripcion: 'La asesoría de una hora más un informe escrito sobre tu situación.', precio: 100000, conInforme: true, calLink: '' },
  { id: 'otro', motivo: 'otro', nombre: 'Otra consulta', descripcion: 'Contanos tu tema. La abogada te confirma si puede tomarlo y el costo antes del turno.', precio: null, conInforme: false, calLink: '' },
];

export function formatoPrecio(precio: number | null) {
  if (precio === null) return 'A definir';
  if (precio === 0) return 'Sin costo';
  return '$' + precio.toLocaleString('es-AR');
}

export const politicaCancelacion = [
  'Si cancelás con 24 horas o más de anticipación, se te devuelve el 100% de lo abonado.',
  'Si cancelás con menos de 24 horas de anticipación, se te devuelve el 50%.',
];

export const preguntas = [
  {
    p: '¿Atendés en todo el país?',
    r: 'Sí. La atención presencial es los lunes en La Plata, y el resto de la semana atiendo por videollamada a personas de todo el país.',
  },
  {
    p: '¿Cuánto cuesta la primera consulta?',
    r: 'La asesoría laboral no tiene costo. La asesoría en salud o jubilaciones cuesta $60.000. Si además querés un informe escrito, la laboral cuesta $60.000 y la de salud o jubilaciones $100.000. Todas duran una hora.',
  },
  {
    p: '¿Cómo reservo un turno?',
    r: 'Elegís el motivo de tu consulta en la página de reservas, completás tus datos y elegís día y horario. Si la consulta tiene costo, transferís por adelantado y enviás el comprobante por WhatsApp. Cada turno se confirma cuando la abogada lo aprueba.',
  },
  {
    p: '¿Qué pasa si tengo que cancelar?',
    r: 'Si cancelás con 24 horas o más de anticipación se te devuelve el 100%. Con menos de 24 horas se devuelve el 50%.',
  },
  {
    p: '¿Qué documentación tengo que llevar?',
    r: 'Todo lo que tengas relacionado con tu caso: recibos de sueldo, telegramas o cartas documento, denuncias a la ART, historia laboral de ANSES, órdenes médicas o respuestas de la obra social. Podés enviarla por WhatsApp antes del turno.',
  },
  {
    p: '¿Atendés reclamos de salud contra la Provincia de Buenos Aires?',
    r: 'No. En materia de salud no se atienden reclamos contra la Provincia de Buenos Aires.',
  },
];
