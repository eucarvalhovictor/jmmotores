/**
 * JM Motores Elétricos — dados editáveis do site.
 * Telefone, e-mail e endereço extraídos do site atual (jmmotores.com.br).
 * Tudo que a JM precisar alterar fica centralizado neste arquivo.
 */

export const SITE = {
  name: 'JM Motores Elétricos',
  shortName: 'JM Motores',
  url: 'https://jmmotores.com.br',
  tagline: 'Manutenção preventiva e corretiva de motores elétricos e motobombas',
  founded: '2012',
} as const;

export const CONTACT = {
  // Telefone confirmado no site atual (jmmotores.com.br).
  phoneDisplay: '(14) 3316-5302',
  phoneHref: 'tel:+551433165302',
  /**
   * O site atual não divulga WhatsApp. Este número usa temporariamente
   * o telefone público (14) 3316-5302. Se houver número exclusivo de
   * WhatsApp, trocar SOMENTE aqui (DDI+DDD+número):
   */
  whatsappNumber: '551433165302',
  email: 'contato@jmmotores.com.br',
  address: {
    street: 'R. Benedito Alves Delfino, 1260',
    district: 'Distrito Industrial',
    city: 'Marília',
    state: 'SP',
    zip: '17512-043',
  },
  // Coordenadas da rua no OpenStreetMap (R. Benedito Alves Delfino, CEP 17512-043).
  geo: { lat: -22.1768, lng: -49.9672 },
} as const;

export const ADDRESS_LINE = `${CONTACT.address.street} – ${CONTACT.address.district}, ${CONTACT.address.city}/${CONTACT.address.state}, CEP ${CONTACT.address.zip}`;

/** Link "Como chegar" (Google Maps, sem iframe — mantém a página leve). */
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `JM Motores Elétricos, ${ADDRESS_LINE}`,
)}`;

export const waLink = (message: string) =>
  `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;

/** Mensagens pré-definidas de WhatsApp (uma por contexto de conversão). */
export const MESSAGES = {
  geral:
    'Olá! Vim pelo site da JM Motores Elétricos e gostaria de pedir um orçamento.',
  urgencia:
    'Urgência: meu motor parou e preciso de atendimento. Podem me passar as orientações?',
  rebobinamento:
    'Olá! Preciso de um orçamento de rebobinamento de motor elétrico. Podem me atender?',
  manutencaoPreventiva:
    'Olá! Gostaria de informações sobre manutenção preventiva para os motores da minha empresa.',
  trocaRolamento:
    'Olá! Preciso trocar o rolamento de um motor/bomba. Podem me passar um orçamento?',
  trocaSelo:
    'Olá! Preciso trocar o selo mecânico de uma bomba. Podem me passar um orçamento?',
  contrato:
    'Olá! Gostaria de informações sobre contrato de manutenção programada para os motores da minha empresa.',
  consultaCidade:
    'Olá! Gostaria de saber sobre o atendimento da JM Motores na minha cidade.',
  assistenciaTecnica:
    'Olá JM Motores, procuro assistência técnica para motores/bombas e gostaria de mais informações',
} as const;

