export const AFFILIATE_URL = 'https://pay.kiwify.com.br/i1gbVgR?afid=GdDmQGAe';
export const YOUTUBE_YPP_HELP_URL = 'https://support.google.com/youtube/answer/72851';

export const BRAND_VISUAL = {
  kratosImage: '/images/kratos-youtube.png',
  kratosAlt: 'Identidade visual do canal YouTube Sem Mimimi com Kratos e símbolo do YouTube ao fundo',
  kratosWidth: 300,
  kratosHeight: 300,
};

export interface CommunityCommentCapture {
  src: string;
  alt: string;
  handle: string;
  topic: string;
  width: number;
  height: number;
}

export const COMMUNITY_COMMENTS: CommunityCommentCapture[] = [
  {
    src: '/images/comentarios/comentario-brenda.webp',
    alt: 'Captura de comentário público no YouTube de @brendafranco2259 elogiando a sinceridade do conteúdo e mencionando que está assistindo ao curso de Lucas',
    handle: '@brendafranco2259',
    topic: 'Aluna assistindo ao curso',
    width: 300,
    height: 221,
  },
  {
    src: '/images/comentarios/comentario-discotekeando.webp',
    alt: 'Captura de comentário público no YouTube de @discotekeando elogiando a objetividade das explicações de Lucas no canal',
    handle: '@discotekeando',
    topic: 'Didática direta',
    width: 300,
    height: 146,
  },
  {
    src: '/images/comentarios/comentario-edson.webp',
    alt: 'Captura de comentário público no YouTube de @edsonpborges comentando sobre aprender edição de vídeos para canal dark após assistir ao canal',
    handle: '@edsonpborges',
    topic: 'Criação de canal dark',
    width: 300,
    height: 125,
  },
  {
    src: '/images/comentarios/comentario-cvalentim-tg.webp',
    alt: 'Captura de comentários públicos no YouTube de @cvalentim e @tgtecnologiaegames339 relatando boa experiência e crescimento de visualizações com esforço próprio',
    handle: '@cvalentim e @tgtecnologiaegames339',
    topic: 'Aplicação prática',
    width: 300,
    height: 175,
  },
  {
    src: '/images/comentarios/comentario-cleriston.webp',
    alt: 'Captura de comentário público no YouTube de @cleristondigital destacando o diferencial do conteúdo em comparação a outros canais',
    handle: '@cleristondigital',
    topic: 'Percepção editorial',
    width: 300,
    height: 132,
  },
  {
    src: '/images/comentarios/comentario-oviajante.webp',
    alt: 'Captura de comentário público no YouTube de @OViajante. contando que decidiu criar o canal e publicar o primeiro vídeo com as dicas',
    handle: '@OViajante.',
    topic: 'Primeiro vídeo publicado',
    width: 300,
    height: 150,
  },
  {
    src: '/images/comentarios/comentario-abibliaparacuriosos.webp',
    alt: 'Captura de comentário público no YouTube de @abibliaparacuriosos parabenizando Lucas pela entrega de conteúdo no canal',
    handle: '@abibliaparacuriosos',
    topic: 'Entrega de conteúdo',
    width: 300,
    height: 143,
  },
  {
    src: '/images/comentarios/comentario-opaiteensina.webp',
    alt: 'Captura de comentário público no YouTube de @opaiteensina relatando ter resolvido um problema no canal com ajuda do vídeo',
    handle: '@opaiteensina',
    topic: 'Solução prática',
    width: 300,
    height: 105,
  },
  {
    src: '/images/comentarios/comentario-estrategia360.webp',
    alt: 'Captura de comentário público no YouTube de @estrategia360o comentando que chegou ao canal por recomendação do YouTube',
    handle: '@estrategia360o',
    topic: 'Descoberta orgânica',
    width: 300,
    height: 96,
  },
];

export const SITE_META = {
  title: 'Curso YouTube Sem Mimimi vale a pena? Análise completa',
  description:
    'Veja o que está incluído no curso YouTube Sem Mimimi, os 6 módulos, bônus, preços diferentes na internet, garantia de 7 dias e se vale a pena comprar.',
  productName: 'Curso YouTube Sem Mimimi',
  creator: 'Lucas',
  company: 'LSR Entretenimento Digital Ltda',
  platform: 'Kiwify',
  updatedLabel: 'Análise Independente • Atualizado em 24/12/2026',
  datePublished: '2026-01-15',
  dateModified: '2026-12-24',
};

export interface QuickFact {
  label: string;
  value: string;
  detail: string;
}

export const QUICK_FACTS: QuickFact[] = [
  {
    label: 'O que é',
    value: 'Curso de YouTube',
    detail: 'Treinamento gravado de Lucas (LSR Entretenimento Digital Ltda) para canais pessoais e canais dark.',
  },
  {
    label: 'Conteúdo',
    value: '+50 aulas em 6 módulos',
    detail: 'Acesso vitalício anunciado, PDFs, pack de edição sem copyright e análise semanal de canal.',
  },
  {
    label: 'Faixa de preço',
    value: 'R$ 259,90 a R$ 397,00',
    detail: 'Valores observados em domínios diferentes. O valor válido é sempre o do checkout da Kiwify.',
  },
  {
    label: 'Garantia',
    value: '7 dias na Kiwify',
    detail: 'Direito legal de arrependimento de 7 dias pela Kiwify (verificar eventual prazo estendido no checkout).',
  },
];

export interface CourseModule {
  number: string;
  title: string;
  tag: string;
  summary: string;
  topics: string[];
}

export const COURSE_MODULES: CourseModule[] = [
  {
    number: '01',
    title: 'Personalizar e Configurar',
    tag: 'Base técnica',
    summary:
      'Etapa voltada à preparação inicial do canal no YouTube, cobrindo ajustes essenciais de conta, identidade visual e configurações padrão antes da publicação dos primeiros vídeos.',
    topics: [
      'Criação e ajustes iniciais no YouTube Studio',
      'Identidade visual: banner, foto e descrição',
      'Configurações padrão de envio e organização',
    ],
  },
  {
    number: '02',
    title: 'Mestre dos Conteúdos',
    tag: 'Produção audiovisual',
    summary:
      'Concentra o fluxo prático de produção de vídeos, passando pela estruturação de roteiros, orientação de narração e montagem na edição para manter o ritmo do espectador.',
    topics: [
      'Estruturação de roteiro voltada à retenção',
      'Boas práticas de narração e captação de áudio',
      'Montagem e edição para canais pessoais ou dark',
    ],
  },
  {
    number: '03',
    title: 'Títulos e Thumbnails',
    tag: 'Foco em CTR',
    summary:
      'Dedicado à taxa de cliques (CTR), abordando como criar títulos claros e capas legíveis que despertem curiosidade real sem desconectar a promessa do conteúdo entregue.',
    topics: [
      'Composição visual e contraste para telas móveis',
      'Construção de títulos alinhados à busca e navegação',
      'Leitura prática da taxa de cliques (CTR)',
    ],
  },
  {
    number: '04',
    title: 'Planejamento e Análise de métricas',
    tag: 'Dados e rotina',
    summary:
      'Mostra como organizar o calendário de postagens e interpretar indicadores do YouTube Studio para ajustar os próximos vídeos com base no comportamento real da audiência.',
    topics: [
      'Rotina sustentável de produção e publicação',
      'Interpretação de retenção, impressões e origem de tráfego',
      'Ajustes de pauta a partir dos relatórios do canal',
    ],
  },
  {
    number: '05',
    title: 'Estratégias Avançadas',
    tag: 'Escala e refinamento',
    summary:
      'Reúne táticas complementares apresentadas pelo criador para otimizar o desempenho de vídeos e ampliar o alcance orgânico à medida que o canal ganha histórico.',
    topics: [
      'Otimização contínua de biblioteca e séries de vídeos',
      'Aproveitamento de tendências e temas recorrentes',
      'Refinamento editorial conforme o perfil do público',
    ],
  },
  {
    number: '06',
    title: 'Marketing Digital e Finanças',
    tag: 'Visão de negócio',
    summary:
      'Aborda formas de estruturar o canal como ativo digital, conectando audiência a fontes de receita complementares ao AdSense e noções básicas de organização financeira.',
    topics: [
      'Visão de monetização além dos anúncios da plataforma',
      'Noções de marketing digital aplicadas a criadores',
      'Organização financeira inicial para projetos online',
    ],
  },
];

export interface BonusItem {
  title: string;
  description: string;
  category: string;
}

export const BONUS_ITEMS: BonusItem[] = [
  {
    title: 'Efeitos sonoros e trilhas de apoio',
    description: 'Biblioteca de SFX anunciada para dar ritmo a cortes, transições e momentos de ênfase na edição.',
    category: 'Áudio',
  },
  {
    title: 'Overlays e elementos em green screen',
    description: 'Camadas visuais, fundos verdes e recursos prontos para dinamizar vídeos sem precisar gravar do zero.',
    category: 'Visual',
  },
  {
    title: 'Fontes, memes e vídeos sem copyright',
    description: 'Acervo complementar voltado especialmente a quem produz conteúdo dinâmico ou canais dark.',
    category: 'Acervo',
  },
  {
    title: 'Material de apoio em PDF',
    description: 'Guias escritos para consulta rápida durante o planejamento de roteiros, títulos e configurações.',
    category: 'Documentação',
  },
  {
    title: 'Acesso vitalício anunciado',
    description: 'Permite revisar os 6 módulos e as mais de 50 aulas no próprio ritmo, conforme os termos da oferta.',
    category: 'Acesso',
  },
];

export interface PriceObservation {
  domain: string;
  cashPrice: string;
  installmentPrice: string;
  note: string;
}

export const PRICE_OBSERVATIONS: PriceObservation[] = [
  {
    domain: 'youtube-sem-mimimi.com',
    cashPrice: 'R$ 259,90',
    installmentPrice: '12x de R$ 26,88',
    note: 'Menor valor observado entre as páginas públicas analisadas.',
  },
  {
    domain: 'youtubesemmimimi.online',
    cashPrice: 'R$ 279,95',
    installmentPrice: '12x de R$ 26,09',
    note: 'Faixa intermediária com condição de parcelamento distinta.',
  },
  {
    domain: 'youtubesemmimimi.com.br',
    cashPrice: 'R$ 397,00',
    installmentPrice: '12x de R$ 41,06',
    note: 'Maior preço listado em páginas de venda encontradas na web.',
  },
];

export interface EvaluationRow {
  criterion: string;
  observation: string;
}

export const EVALUATION_ROWS: EvaluationRow[] = [
  {
    criterion: 'Proposta',
    observation:
      'Ensinar a criar, configurar, produzir e otimizar canais pessoais ou canais dark no YouTube, com foco operacional em roteiro, edição, CTR e métricas.',
  },
  {
    criterion: 'Estrutura',
    observation:
      'Mais de 50 aulas organizadas em 6 módulos progressivos, acompanhadas de materiais em PDF, bônus de edição e acesso vitalício anunciado.',
  },
  {
    criterion: 'Acompanhamento',
    observation:
      'Anuncia análise semanal de canal. O checkout não detalha se o formato é individual ou em grupo, nem a duração ou critério de fila.',
  },
  {
    criterion: 'Investimento',
    observation:
      'Varia entre R$ 259,90 e R$ 397,00 à vista conforme a página de venda consultada. O valor válido é sempre o exibido no checkout oficial da Kiwify.',
  },
  {
    criterion: 'Garantia',
    observation:
      'Direito legal de arrependimento de 7 dias pela Kiwify (art. 49 do CDC). Recomenda-se verificar eventual prazo estendido diretamente no checkout.',
  },
  {
    criterion: 'Perfil indicado',
    observation:
      'Iniciantes e criadores em estágio inicial que buscam um roteiro organizado para tirar um canal pessoal ou dark do papel com constância.',
  },
  {
    criterion: 'Limitações',
    observation:
      'Não substitui prática contínua, não garante monetização rápida e exige verificação prévia sobre como funciona na prática a análise semanal de canal.',
  },
];

export const GOOD_FIT_POINTS: string[] = [
  'Você quer aprender em ordem lógica como configurar o canal, escrever roteiros, editar vídeos e melhorar títulos e thumbnails.',
  'Pretende iniciar um canal dark (sem aparecer) e valoriza ter um pack inicial de efeitos sonoros, overlays, fontes e vídeos sem copyright.',
  'Entende que crescer no YouTube depende de consistência, testes de CTR e melhoria na retenção ao longo de meses.',
  'Prefere validar a didática dentro do prazo de 7 dias de garantia diretamente pela plataforma Kiwify.',
];

export const NOT_FIT_POINTS: string[] = [
  'Você procura uma fórmula automática de renda rápida ou promessa de monetização garantida em poucos dias.',
  'Já possui um canal consolidado com equipe de produção, operação avançada de dados e busca consultoria executiva sob medida.',
  'Espera mentoria individual recorrente garantida sem antes confirmar com o suporte como funciona a análise semanal de canal.',
  'Não dispõe de tempo mínimo semanal para roteirizar, editar, publicar e analisar os relatórios do YouTube Studio.',
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'O que é o curso YouTube Sem Mimimi e quem é o produtor?',
    answer:
      'O YouTube Sem Mimimi é um curso online voltado à criação e ao crescimento de canais pessoais e canais dark no YouTube. O conteúdo é ministrado pelo criador Lucas e comercializado pela empresa LSR Entretenimento Digital Ltda por meio da plataforma de pagamentos Kiwify.',
  },
  {
    question: 'Serve para iniciantes?',
    answer:
      'Sim, a grade foi estruturada de forma progressiva a partir do Módulo 1 (Personalizar e Configurar), passando por roteiro, narração, edição, títulos, thumbnails e leitura de métricas. Ainda assim, quem está começando precisa reservar tempo regular para aplicar as aulas na prática.',
  },
  {
    question: 'Qual é o preço oficial do YouTube Sem Mimimi?',
    answer:
      'Páginas diferentes na internet exibem valores distintos: R$ 259,90 à vista (ou 12x de R$ 26,88) em youtube-sem-mimimi.com, R$ 279,95 à vista (ou 12x de R$ 26,09) em youtubesemmimimi.online e R$ 397,00 à vista (ou 12x de R$ 41,06) em youtubesemmimimi.com.br. Por isso, o preço oficial válido no momento da compra é sempre o exibido no checkout oficial da Kiwify.',
  },
  {
    question: 'Ensina a criar canais dark (sem aparecer)?',
    answer:
      'Sim. A proposta atende tanto criadores que aparecem na câmera quanto quem pretende operar canais dark. O treinamento combina aulas de roteiro, narração e edição com bônus voltados a esse formato, como efeitos sonoros, overlays, fontes, green screen, memes e vídeos sem copyright.',
  },
  {
    question: 'Como funciona a análise semanal de canal?',
    answer:
      'A oferta anuncia uma análise semanal de canal como parte dos entregáveis. Contudo, as informações públicas do checkout não especificam se essa análise acontece de forma individual ou em grupo, qual é a duração de cada sessão nem o critério de seleção dos canais. Vale confirmar esses detalhes nos canais oficiais de suporte ou logo nos primeiros dias de acesso.',
  },
  {
    question: 'Como funciona a garantia de 7 dias e o reembolso pela Kiwify?',
    answer:
      'O curso conta com o direito legal de arrependimento de 7 dias pela Kiwify (art. 49 do Código de Defesa do Consumidor para compras online). Verifique no checkout se há eventual prazo estendido na oferta vigente. Caso decida cancelar dentro do prazo, o pedido é solicitado diretamente pela Kiwify. Em consulta pública ao Reclame Aqui, foi identificado um caso isolado relatando demora no estorno via Pix pela intermediadora, que foi respondido pela Kiwify e marcado como resolvido pelo consumidor.',
  },
];

export interface DarkChecklistStep {
  id: string;
  stepNumber: string;
  title: string;
  detail: string;
}

export const DARK_CHECKLIST_STEPS: DarkChecklistStep[] = [
  {
    id: 'nicho',
    stepNumber: '01',
    title: 'Nicho definido com demanda recorrente',
    detail: 'Escolha um tema com público claro, possibilidade de dezenas de pautas e política compatível com monetização.',
  },
  {
    id: 'identidade',
    stepNumber: '02',
    title: 'Identidade visual e configuração inicial',
    detail: 'Configure nome, foto, banner legível no celular, descrição clara e padrões de envio no YouTube Studio.',
  },
  {
    id: 'roteiro',
    stepNumber: '03',
    title: 'Roteiro estruturado para retenção',
    detail: 'Abra o vídeo entregando contexto rápido nos primeiros 30 segundos, desenvolva blocos objetivos e evite enrolação.',
  },
  {
    id: 'edicao',
    stepNumber: '04',
    title: 'Edição com áudio limpo e mídia sem copyright',
    detail: 'Combine narração clara, efeitos sonoros sutis, overlays e bancos de vídeo liberados para evitar reivindicações.',
  },
  {
    id: 'thumbnail',
    stepNumber: '05',
    title: 'Título e thumbnail pensados para CTR',
    detail: 'Crie contraste forte, pouco texto na capa e uma promessa honesta que converse diretamente com o título.',
  },
  {
    id: 'metricas',
    stepNumber: '06',
    title: 'Publicação e revisão de métricas no Studio',
    detail: 'Acompanhe impressões, CTR e curva de retenção nas primeiras 48 horas para melhorar o próximo roteiro.',
  },
];
