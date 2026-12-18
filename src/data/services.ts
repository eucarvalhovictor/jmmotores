import { MESSAGES } from '../config';

/**
 * Conteúdo dos serviços — baseado no site atual da JM (jmmotores.com.br):
 * "Rebobinagem multimarcas; recuperação e reposição mecânica com partes e
 * peças originais; manutenção preventiva e corretiva em motores elétricos
 * e Moto-bombas; materiais isolantes e cabos iguais ou acima das
 * especificações de temperatura; impregnação por imersão; estufa
 * automatizada com temperatura controlada; cabine de pintura; relatórios
 * técnico fotográfico; quadro de comando e proteção."
 * Opcionais: isolamento classe H (180ºC) com Δt 80k, termistor PTC,
 * termostato bimetálico, placa de borne, prensa-cabos.
 */

export type ServiceFaq = { q: string; a: string };

export type Service = {
  slug: string;
  icon: string;
  name: string;
  benefit: string;
  topics: string[];
  heroTitle: string;
  heroSub: string;
  waMessage: string;
  foto: string;
  fotoAlt: string;
  fotoW: number;
  fotoH: number;
  sinaisTitle: string;
  sinais: string[];
  sinaisNota?: string;
  passosTitle: string;
  passos: { title: string; text: string }[];
  includes: string[];
  equipamentos: string[];
  beneficios: { title: string; text: string }[];
  opcionais?: { title: string; text: string }[];
  ficha?: [string, string][];
  faq: ServiceFaq[];
};

const PROCESSO_COMUM = [
  {
    title: 'Execução conforme o fabricante',
    text: 'Os serviços são realizados de acordo com as especificações técnicas dos fabricantes, com peças de reposição originais e sistemas de medição com calibragem RBC.',
  },
  {
    title: 'Medição e verificação',
    text: 'Os instrumentos de medição utilizados são calibrados (RBC), garantindo confiabilidade nas verificações.',
  },
  {
    title: 'Relatório técnico',
    text: 'O serviço é registrado em relatório técnico fotográfico, com o Sistema de Gestão Integrada aplicado a todos os processos de manutenção.',
  },
];

export const SERVICES: Service[] = [
  {
    slug: 'rebobinamento',
    icon: 'coil',
    name: 'Rebobinamento de motores',
    benefit:
      'Rebobinagem multimarcas com materiais isolantes e cabos iguais ou acima das especificações de temperatura.',
    topics: [
      'Multimarcas, com peças originais',
      'Impregnação por imersão e estufa automatizada',
      'Relatório técnico fotográfico',
    ],
    heroTitle: 'Rebobinamento de motores elétricos',
    heroSub:
      'A JM executa rebobinagem multimarcas de motores, com recuperação e reposição mecânica utilizando partes e peças originais. Os materiais isolantes e os cabos aplicados são sempre iguais ou acima das especificações de temperatura, com impregnação por imersão e secagem em estufa automatizada com temperatura controlada.',
    waMessage: MESSAGES.rebobinamento,
    foto: '/fotos/servicos-motores.webp',
    fotoAlt:
      'Técnicos da JM Motores rebobinando um motor elétrico na bancada da oficina, em Marília/SP',
    fotoW: 900,
    fotoH: 675,
    sinaisTitle: 'Sinais de que seu motor precisa de rebobinamento',
    sinais: [
      'Cheiro de queimado no motor ou no quadro de comando',
      'Proteção desarmando repetidamente (disjuntor, relé térmico)',
      'Aquecimento excessivo da carcaça em operação',
      'Motor que não parte, gira fraco ou vibra além do normal',
      'Baixa resistência de isolamento nas medições',
    ],
    sinaisNota:
      'Nem todo sintoma é queima do enrolamento. A medição com instrumentos calibrados (RBC) é o que confirma o defeito — e evita rebobinar um motor que precisava de outro reparo.',
    passosTitle: 'Como executamos o rebobinamento',
    passos: [
      {
        title: 'Rebobinagem multimarcas',
        text: 'Novo enrolamento com materiais isolantes e cabos iguais ou acima das especificações de temperatura.',
      },
      {
        title: 'Recuperação mecânica',
        text: 'Recuperação e reposição mecânica com partes e peças originais.',
      },
      {
        title: 'Impregnação por imersão',
        text: 'Impregnação do enrolamento para maior durabilidade, seguida da secagem em estufa.',
      },
      {
        title: 'Estufa automatizada',
        text: 'Secagem em estufa automatizada, com temperatura controlada.',
      },
      {
        title: 'Cabine de pintura',
        text: 'Acabamento do motor na cabine de pintura.',
      },
      {
        title: 'Relatório técnico fotográfico',
        text: 'Registro fotográfico do serviço executado, entregue com o equipamento.',
      },
    ],
    includes: [
      'Rebobinagem multimarcas de motores',
      'Recuperação e reposição mecânica com partes e peças originais',
      'Materiais isolantes e cabos iguais ou acima das especificações de temperatura',
      'Impregnação por imersão',
      'Estufa automatizada com temperatura controlada',
      'Cabine de pintura',
      'Relatórios técnico fotográfico',
      'Quadro de comando e proteção',
    ],
    equipamentos: ['Motores elétricos (multimarcas)', 'Motobombas'],
    beneficios: [
      {
        title: 'Motor recuperado, linha rodando',
        text: 'Em vez de aguardar um motor novo, o rebobinamento devolve o equipamento à operação.',
      },
      {
        title: 'Durabilidade do enrolamento',
        text: 'A impregnação por imersão com secagem em estufa automatizada protege o enrolamento.',
      },
      {
        title: 'Serviço comprovado',
        text: 'O relatório técnico fotográfico registra o serviço executado, com Sistema de Gestão Integrada em todos os processos.',
      },
    ],
    opcionais: [
      {
        title: 'Isolamento classe H (180 ºC)',
        text: 'Isolamento classe H (180ºC) com Δt 80k.',
      },
      {
        title: 'Termistor PTC',
        text: 'Sensor de temperatura para o enrolamento.',
      },
      {
        title: 'Termostato bimetálico',
        text: 'Protetor térmico para o motor.',
      },
      {
        title: 'Placa de borne',
        text: 'Substituição da placa de bornes quando necessário.',
      },
      {
        title: 'Prensa-cabos',
        text: 'Fixação da entrada de cabos do motor.',
      },
    ],
    ficha: [
      ['Rebobinagem', 'Multimarcas'],
      ['Isolamento máximo opcional', 'Classe H · 180 ºC · Δt 80k'],
      ['Impregnação', 'Por imersão'],
      ['Secagem', 'Estufa automatizada'],
      ['Peças', 'Originais'],
      ['Relatório', 'Técnico fotográfico'],
    ],
    faq: [
      {
        q: 'Vocês rebobinam todas as marcas?',
        a: 'Sim. A rebobinagem da JM é multimarcas, com recuperação e reposição mecânica utilizando partes e peças originais.',
      },
      {
        q: 'Quais materiais são utilizados no rebobinamento?',
        a: 'Materiais isolantes e cabos aplicados sempre iguais ou acima das especificações de temperatura, seguidos de impregnação por imersão e secagem em estufa automatizada com temperatura controlada.',
      },
      {
        q: 'Recebo algum comprovante do serviço?',
        a: 'Sim. A JM trabalha com relatório técnico fotográfico e utiliza o Sistema de Gestão Integrada em todos os processos de manutenção.',
      },
    ],
  },
  {
    slug: 'manutencao-preventiva',
    icon: 'gauge',
    name: 'Manutenção preventiva',
    benefit:
      'Manutenção preventiva e corretiva em motores elétricos e motobombas, conforme as especificações dos fabricantes.',
    topics: [
      'Preventiva e corretiva, com contrato programado',
      'Medição com calibragem RBC',
      'Relatório técnico de manutenção',
    ],
    heroTitle: 'Manutenção preventiva de motores e motobombas',
    heroSub:
      'A JM oferece manutenção corretiva e preventiva em motores elétricos e motobombas, realizada de acordo com as especificações técnicas dos fabricantes — com peças de reposição originais, medição calibrada RBC e relatório técnico. Também atua com contrato de manutenção programada preventiva e corretiva de motores elétricos.',
    waMessage: MESSAGES.manutencaoPreventiva,
    foto: '/fotos/servicos-3.webp',
    fotoAlt:
      'Motor desmontado na bancada da JM Motores: rotor, estator e tampas separados para manutenção',
    fotoW: 800,
    fotoH: 566,
    sinaisTitle: 'Quando este serviço é necessário',
    sinais: [
      'Motores e motobombas que só recebem manutenção depois de parar',
      'Aumento de temperatura, ruído ou vibração percebidos na rotina',
      'Falta de histórico técnico dos equipamentos da planta',
      'Necessidade de programar as intervenções em vez de atuar na emergência',
    ],
    passosTitle: 'Como executamos a manutenção',
    passos: PROCESSO_COMUM,
    includes: [
      'Manutenção preventiva e corretiva em motores elétricos',
      'Manutenção preventiva e corretiva em motobombas',
      'Contrato de manutenção programada preventiva e corretiva de motores elétricos',
      'Serviços de acordo com as especificações técnicas dos fabricantes',
      'Peças de reposição originais',
      'Sistemas de medição com calibragem RBC',
      'Relatórios técnicos',
    ],
    equipamentos: ['Motores elétricos', 'Motobombas'],
    beneficios: [
      {
        title: 'Parada programada, não emergência',
        text: 'Com o contrato de manutenção programada, a intervenção acontece no horário combinado — não com a linha parada.',
      },
      {
        title: 'Confiabilidade dos processos',
        text: 'Sistema de Gestão Integrada aplicado a todos os processos de manutenção, garantindo segurança, qualidade e confiabilidade.',
      },
      {
        title: 'Histórico registrado',
        text: 'Relatórios técnicos de cada manutenção executada nos motores e motobombas da sua planta.',
      },
    ],
    faq: [
      {
        q: 'Vocês trabalham com contrato de manutenção?',
        a: 'Sim. A JM atua com contrato de manutenção programada preventiva e corretiva de motores elétricos. Fale com a gente para montar o escopo para a sua empresa.',
      },
      {
        q: 'A manutenção segue quais critérios técnicos?',
        a: 'As especificações técnicas dos fabricantes, com peças de reposição originais e sistemas de medição com calibragem RBC.',
      },
      {
        q: 'Quais equipamentos são atendidos?',
        a: 'Motores elétricos e motobombas, em manutenção preventiva e corretiva.',
      },
    ],
  },
  {
    slug: 'troca-de-rolamento',
    icon: 'bearing',
    name: 'Troca de rolamento',
    benefit:
      'Reposição mecânica com peças originais na manutenção de motores elétricos e motobombas.',
    topics: [
      'Dentro da manutenção corretiva',
      'Peças de reposição originais',
      'Medição com calibragem RBC',
    ],
    heroTitle: 'Troca de rolamento em motores e motobombas',
    heroSub:
      'Ruído, vibração e aquecimento no mancal são sinais clássicos de rolamento no fim da vida. Na manutenção corretiva da JM, a reposição mecânica utiliza partes e peças originais, seguindo as especificações técnicas dos fabricantes.',
    waMessage: MESSAGES.trocaRolamento,
    foto: '/fotos/servicos-5.webp',
    fotoAlt: 'Motor elétrico recuperado sobre a bancada da oficina da JM Motores',
    fotoW: 800,
    fotoH: 600,
    sinaisTitle: 'Sinais de rolamento desgastado',
    sinais: [
      'Ruído metálico ou zumbido crescente no motor ou na motobomba',
      'Vibração perceptível na carcaça ou na base',
      'Aquecimento anormal na região do mancal',
      'Folga no eixo ou dificuldade de giro manual',
    ],
    passosTitle: 'Como executamos a troca',
    passos: [
      {
        title: 'Avaliação do conjunto',
        text: 'Identificação da causa do ruído, da vibração ou do aquecimento em motores elétricos e motobombas.',
      },
      {
        title: 'Desmontagem e inspeção',
        text: 'Abertura do conjunto e inspeção das peças envolvidas na manutenção.',
      },
      {
        title: 'Reposição com peças originais',
        text: 'Recuperação e reposição mecânica com partes e peças originais, conforme as especificações do fabricante.',
      },
      {
        title: 'Relatório técnico',
        text: 'Registro do serviço executado em relatório técnico.',
      },
    ],
    includes: [
      'Manutenção corretiva em motores elétricos e motobombas',
      'Recuperação e reposição mecânica com partes e peças originais',
      'Serviços conforme as especificações técnicas dos fabricantes',
      'Medições com calibragem RBC',
      'Relatório técnico do serviço',
    ],
    equipamentos: ['Motores elétricos', 'Motobombas'],
    beneficios: [
      {
        title: 'Defeito pequeno resolvido antes de crescer',
        text: 'Rolamento desgastado força eixo, enrolamento e acoplamento. A reposição na hora certa limita o dano.',
      },
      {
        title: 'Peças originais',
        text: 'Reposição mecânica com partes e peças originais, como em todos os serviços da JM.',
      },
      {
        title: 'Registro do serviço',
        text: 'Relatório técnico comprova o que foi executado no equipamento.',
      },
    ],
    faq: [
      {
        q: 'Vocês fazem troca de rolamento?',
        a: 'A JM executa manutenção corretiva em motores elétricos e motobombas, com recuperação e reposição mecânica utilizando partes e peças originais. Envie os dados do equipamento pelo WhatsApp para avaliarmos o seu caso.',
      },
      {
        q: 'Quais são os sinais de rolamento gasto?',
        a: 'Ruído crescente, vibração na carcaça, aquecimento no mancal e folga no eixo são os sinais mais comuns.',
      },
      {
        q: 'Recebo relatório do serviço?',
        a: 'Sim. A JM trabalha com relatórios técnicos e Sistema de Gestão Integrada em todos os processos de manutenção.',
      },
    ],
  },
  {
    slug: 'troca-de-selo-mecanico',
    icon: 'seal',
    name: 'Troca de selo mecânico',
    benefit:
      'Manutenção corretiva em motobombas com reposição de peças originais, conforme o fabricante.',
    topics: [
      'Dentro da manutenção de motobombas',
      'Peças de reposição originais',
      'Relatório técnico do serviço',
    ],
    heroTitle: 'Troca de selo mecânico em motobombas',
    heroSub:
      'Vazamento na região do eixo é o sinal de que o selo mecânico chegou ao fim da vida. Na manutenção preventiva e corretiva de motobombas da JM, a reposição utiliza peças originais e segue as especificações técnicas dos fabricantes.',
    waMessage: MESSAGES.trocaSelo,
    foto: '/fotos/servicos-4.webp',
    fotoAlt:
      'Motobomba sendo pintada na cabine de pintura da oficina da JM Motores',
    fotoW: 800,
    fotoH: 634,
    sinaisTitle: 'Sinais de que o selo precisa ser trocado',
    sinais: [
      'Vazamento visível na região do eixo da motobomba',
      'Fluido entrando em contato com rolamentos ou motor',
      'Acúmulo de produto ao redor da caixa de selagem',
      'Reapertos frequentes sem resolver o vazamento',
    ],
    passosTitle: 'Como executamos a troca',
    passos: [
      {
        title: 'Identificação da motobomba',
        text: 'Levantamento do equipamento e do fluido bombeado para avaliarmos o conjunto.',
      },
      {
        title: 'Desmontagem e inspeção',
        text: 'Abertura do conjunto e inspeção do selo, do eixo e das vedações.',
      },
      {
        title: 'Reposição com peças originais',
        text: 'Troca do selo mecânico com peças de reposição originais, conforme as especificações do fabricante.',
      },
      {
        title: 'Relatório técnico',
        text: 'Registro do serviço executado em relatório técnico.',
      },
    ],
    includes: [
      'Manutenção corretiva e preventiva em motobombas',
      'Reposição com peças de reposição originais',
      'Serviços conforme as especificações técnicas dos fabricantes',
      'Relatório técnico do serviço',
    ],
    equipamentos: ['Motobombas'],
    beneficios: [
      {
        title: 'Vazamento interrompido',
        text: 'Elimina a perda de fluido e protege rolamentos e motor contra contaminação.',
      },
      {
        title: 'Conjunto protegido',
        text: 'Fluido vazando pelo eixo ataca também o lado elétrico do conjunto. Selar a tempo evita um reparo maior.',
      },
      {
        title: 'Registro do serviço',
        text: 'Relatório técnico comprova o que foi executado na motobomba.',
      },
    ],
    faq: [
      {
        q: 'Um pequeno vazamento no eixo pode esperar?',
        a: 'Em geral, não: o vazamento tende a aumentar e o fluido pode atingir rolamentos e motor. Envie fotos do vazamento pelo WhatsApp para avaliarmos o conjunto.',
      },
      {
        q: 'O que vocês precisam saber para avaliar?',
        a: 'Modelo da motobomba e fluido bombeado. Fotos da placa do equipamento ajudam na avaliação inicial.',
      },
      {
        q: 'Vocês atendem motobombas de quais aplicações?',
        a: 'A JM oferece manutenção preventiva e corretiva em motores elétricos e motobombas, conforme as especificações dos fabricantes. Consulte pelo WhatsApp.',
      },
    ],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
