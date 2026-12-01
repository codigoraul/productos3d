/**
 * Landing SEO /articulos-religiosos (todas las religiones).
 * Los productos salen de WooCommerce por la categoría `articulos-religiosos`;
 * la página de categoría equivalente apunta su canónica a esta landing.
 */

export const RELIGIOSOS = {
  path: '/articulos-religiosos',
  category: 'articulos-religiosos',
  accent: '#B8862B',
  heroImage: '/img/landings/articulos-religiosos-cruz.webp',
};

/** Líneas de producto por fe (chips para pedir por WhatsApp). */
export const faiths: { name: string; color: string; items: string[] }[] = [
  {
    name: 'Católica',
    color: '#1E4FA3',
    items: [
      'Virgen María',
      'Virgen del Carmen',
      'Sagrado Corazón de Jesús',
      'Cristo crucificado',
      'Divino Niño',
      'San Alberto Hurtado',
      'Santa Teresa de Los Andes',
      'San Miguel Arcángel',
      'San Francisco de Asís',
      'San Expedito',
      'Ángel de la guarda',
      'Pesebre navideño',
    ],
  },
  {
    name: 'Cristiana y evangélica',
    color: '#0E7C66',
    items: ['Cruz de pared', 'Cruz de escritorio', 'Versículo en relieve', 'Salmo 23 en placa', 'Paloma del Espíritu Santo', 'Biblia abierta en relieve'],
  },
  {
    name: 'Mormona (SUD)',
    color: '#1D4ED8',
    items: ['Christus', 'Ángel Moroni', 'Templo de Santiago en miniatura', 'Templo de Concepción en miniatura', 'Placa con escritura', 'Recuerdo de bautismo', 'Recuerdo para misioneros'],
  },
  {
    name: 'Budista e hindú',
    color: '#C2410C',
    items: ['Buda sentado', 'Buda de la meditación', 'Ganesha', 'Flor de loto', 'Mandala en relieve'],
  },
];

export const occasions: { icon: string; title: string; text: string }[] = [
  { icon: 'heart', title: 'Bautizos', text: 'Recuerdos para invitados: angelitos, cruces y llaveros con el nombre y la fecha del bautizo.' },
  { icon: 'star', title: 'Primera Comunión', text: 'Cálices, hostias, cruces y palomas en recuerdo personalizado, por docena o en mayor cantidad.' },
  { icon: 'sparkles', title: 'Confirmación', text: 'Palomas del Espíritu Santo y cruces con el nombre del confirmado y su padrino o madrina.' },
  { icon: 'users', title: 'Matrimonios', text: 'Recuerdos religiosos para los invitados y figuras para la mesa de los novios.' },
  { icon: 'home', title: 'Altar del hogar', text: 'Imágenes de santos, vírgenes y cruces para el altar, la repisa o la entrada de la casa.' },
  { icon: 'users', title: 'Parroquias y comunidades', text: 'Pedidos por cantidad para catequesis, retiros, fiestas patronales y grupos de oración.' },
];

const plazo = 'Cada pieza se imprime a pedido: el plazo es de 4 a 10 días hábiles desde que confirmas tu pedido, más el despacho. Para recuerdos de bautizo, comunión o matrimonio, pídelos con al menos 3 semanas de anticipación.';

export const faqs: { q: string; a: string }[] = [
  { q: '¿Hacen artículos religiosos de cualquier religión?', a: 'Sí. Imprimimos imágenes y símbolos católicos, cristianos y evangélicos, de La Iglesia de Jesucristo de los Santos de los Últimos Días (SUD), budistas e hindúes, entre otros. Si buscas algo que no ves en la página, escríbenos por WhatsApp y te decimos si lo podemos hacer.' },
  { q: '¿Hacen recuerdos de bautizo, Primera Comunión o Confirmación?', a: 'Sí. Hacemos recuerdos por cantidad (cruces, palomas, angelitos, cálices, llaveros) con el nombre y la fecha. Te enviamos el diseño para aprobar antes de imprimir.' },
  { q: '¿Las imágenes vienen pintadas?', a: 'No se pintan: se imprimen en el color del filamento. Trabajamos en blanco, negro, azul, naranjo y morado, y una figura puede combinar colores por piezas. El blanco es el más pedido para vírgenes y santos.' },
  { q: '¿Qué tamaño tienen las figuras?', a: 'Depende de la pieza: desde recuerdos pequeños de 5 a 7 cm hasta imágenes de unos 20 cm para el altar o la repisa. Para tamaños mayores, consúltanos por WhatsApp.' },
  { q: '¿Cuánto demora un pedido?', a: plazo },
  { q: '¿Hacen despacho a todo Chile?', a: 'Sí. Imprimimos en Temuco y despachamos a todo Chile. El costo y el tiempo del envío dependen de tu ciudad; te los confirmamos por WhatsApp antes de cerrar el pedido.' },
  { q: '¿Puedo pedir un santo o una imagen que no está en la tienda?', a: 'Sí, escríbenos por WhatsApp con el santo, la virgen o el símbolo que buscas y el tamaño. Te respondemos si lo podemos imprimir, el precio y el plazo.' },
  { q: '¿Atienden pedidos de parroquias, colegios o comunidades?', a: 'Sí. Para catequesis, retiros, fiestas patronales o regalos de comunidad hacemos pedidos por cantidad. Escríbenos con la cantidad y la fecha que necesitas.' },
];
