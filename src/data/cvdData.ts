export const CVD_AFFILIATE_URL = 'https://kiwify.app/ispq66B?afid=uyc4lpYf';
export const CVD_OFFICIAL_SITE = 'https://comunidadeviverdedolar.com/';
export const GOOGLE_ADS_POLICY_URL = 'https://support.google.com/adspolicy/answer/6008942';

export const CVD_META = {
  title: 'Comunidade Viver de Dólar (CVD) Vale a Pena? Análise 2026',
  headline: 'Comunidade Viver de Dólar (CVD) Vale a Pena? Análise Completa, Preço e Como Funciona',
  description:
    'Análise independente da Comunidade Viver de Dólar (CVD) de Thiago Boeira: o que inclui, módulos, bônus, checkout na Kiwify, garantia de 7 dias e limites reais de ganhos em dólar.',
  productName: 'Comunidade Viver de Dólar (CVD)',
  producer: 'Thiago Boeira',
  platform: 'Kiwify',
  updatedLabel: 'Análise Independente • Atualizado em 24/12/2026',
  datePublished: '2026-12-20',
  dateModified: '2026-12-24',
};

export const CVD_IMAGES = {
  logo: {
    src: '/images/cvd/cvd-logo.webp',
    alt: 'Logo oficial da Comunidade Viver de Dólar (CVD)',
    title: 'Comunidade Viver de Dólar (CVD)',
    width: 300,
    height: 176,
  },
  logoOg: {
    src: '/images/cvd/cvd-logo-og.webp',
    alt: 'Logo da Comunidade Viver de Dólar em alta resolução',
    width: 1024,
    height: 599,
  },
  hero: {
    src: '/images/cvd/comunidade-viver-de-dolar-hero.webp',
    alt: 'Thiago Boeira ministrando aula presencial sobre escolha de produtos e tempo de vida das ofertas na Comunidade Viver de Dólar',
    title: 'Aula de Escolha de Produtos — Comunidade Viver de Dólar (CVD)',
    width: 768,
    height: 768,
  },
  mockup: {
    src: '/images/cvd/cvd-mockup.webp',
    alt: 'Mockup de notebook e celular exibindo a marca Comunidade Viver de Dólar (CVD)',
    title: 'Área de membros e acesso digital da CVD',
    width: 768,
    height: 513,
  },
  producer: {
    src: '/images/cvd/cvd-produtor-thiago-boeira.webp',
    alt: 'Thiago Boeira, criador da Comunidade Viver de Dólar, palestrando em eventos presenciais',
    title: 'Thiago Boeira — Produtor da CVD',
    width: 768,
    height: 709,
  },
  guarantee: {
    src: '/images/cvd/cvd-garantia-7-dias.webp',
    alt: 'Selo de garantia legal de 7 dias para compras online na Kiwify',
    title: 'Garantia legal de 7 dias (art. 49 do CDC)',
    width: 300,
    height: 300,
  },
};

export const CVD_QUICK_SUMMARY: { title: string; detail: string }[] = [
  {
    title: 'O que é',
    detail:
      'A CVD é um treinamento e comunidade criados por Thiago Boeira focados em atuação como afiliado internacional com tráfego pago (Google Ads).',
  },
  {
    title: 'Como funciona na prática',
    detail:
      'Ensina a selecionar produtos em plataformas globais, estruturar campanhas de pesquisa em dólar, configurar contas com contingência e analisar métricas.',
  },
  {
    title: 'Modelo de execução',
    detail:
      'Não exige aparecer em câmera nem produzir vídeos orgânicos. Em contrapartida, requer verba dedicada para testar e otimizar anúncios pagos.',
  },
  {
    title: 'Plataforma e garantia',
    detail:
      'A comercialização ocorre pela Kiwify, com direito legal de arrependimento de 7 dias (art. 49 do CDC). Confirme eventuais prazos estendidos no checkout.',
  },
  {
    title: 'Preço vigente',
    detail:
      'O valor varia conforme o lote, modalidade de acesso e campanhas sazonais. Consulte sempre o preço oficial exibido no checkout da Kiwify no dia da inscrição.',
  },
];

export interface CvdSpecRow {
  field: string;
  value: string;
}

export const CVD_SPEC_SHEET: CvdSpecRow[] = [
  { field: 'Produto', value: 'Comunidade Viver de Dólar (CVD)' },
  { field: 'Produtor / Criador', value: 'Thiago Boeira' },
  { field: 'Categoria', value: 'Marketing de afiliados internacional e tráfego pago (Google Ads)' },
  { field: 'Formato', value: 'Aulas gravadas + comunidade de suporte + materiais complementares' },
  { field: 'Plataforma de checkout', value: 'Kiwify (acesso automatizado após confirmação do pagamento)' },
  { field: 'Preço e parcelamento', value: 'Variável por turma/lote promocional — validar valor atual no checkout oficial da Kiwify' },
  { field: 'Garantia', value: 'Direito legal de arrependimento de 7 dias pela Kiwify (art. 49 do CDC)' },
  { field: 'Requisito adicional', value: 'Capital próprio para investir em anúncios no Google Ads e estudo contínuo' },
];

export interface CvdModuleCard {
  number: string;
  title: string;
  tag: string;
  description: string;
  highlights: string[];
  image: {
    src: string;
    alt: string;
    title: string;
    width: number;
    height: number;
  };
}

export const CVD_MODULES: CvdModuleCard[] = [
  {
    number: '01',
    title: 'Plataformas Internacionais e Contas',
    tag: 'Fundamentos',
    description:
      'Apresenta o ecossistema de vendas fora do Brasil, cadastro em redes globais de afiliados e preparação de contas para operar com segurança.',
    highlights: [
      'Diferenças entre atuar no mercado brasileiro e internacional',
      'Cadastro e navegação em redes globais (ex.: ClickBank, Amazon, Hotmart)',
      'Boas práticas iniciais de conta e contingência',
    ],
    image: {
      src: '/images/cvd/cvd-modulo-escala.webp',
      alt: 'Banner ilustrativo de plataformas internacionais de afiliados como Amazon, ClickBank e Hotmart',
      title: 'Plataformas internacionais de afiliados na CVD',
      width: 768,
      height: 435,
    },
  },
  {
    number: '02',
    title: 'Mineração e Escolha de Produtos',
    tag: 'Curadoria',
    description:
      'Critérios objetivos para filtrar ofertas com demanda ativa, tempo de vida saudável e comissão compatível com o custo por clique.',
    highlights: [
      'Análise de demanda, concorrência e comissão em dólar',
      'Diferença entre oferta aberta e oferta exclusiva',
      'Erros comuns ao escolher produtos apenas pela comissão alta',
    ],
    image: {
      src: '/images/cvd/cvd-modulo-mineracao.webp',
      alt: 'Ilustração sobre seleção e validação de produtos com lupa e indicador de aprovação',
      title: 'Mineração e escolha de produtos na CVD',
      width: 768,
      height: 435,
    },
  },
  {
    number: '03',
    title: 'Funil de Vendas e Otimização (Antes x Depois)',
    tag: 'Conversão',
    description:
      'Estruturação de páginas e funis de conversão para transformar cliques qualificados em vendas mensuráveis.',
    highlights: [
      'Como diagnosticar gargalos de clique vs. conversão',
      'Ajustes de copy e página de destino para público estrangeiro',
      'Leitura prática de desempenho antes e depois das otimizações',
    ],
    image: {
      src: '/images/cvd/cvd-modulo-funil.webp',
      alt: 'Gráfico comparativo Antes e Depois de otimização de funil de vendas',
      title: 'Otimização de funil de conversão na CVD',
      width: 768,
      height: 435,
    },
  },
  {
    number: '04',
    title: 'Tráfego Pago com Google Ads na Gringa',
    tag: 'Aquisição',
    description:
      'Passo a passo operacional de campanhas na Rede de Pesquisa do Google Ads voltadas para compradores com intenção real de compra.',
    highlights: [
      'Configuração de campanhas de fundo e meio de funil',
      'Segmentação geográfica, idioma e negativação de palavras-chave',
      'Regras e políticas do Google Ads para evitar suspensões',
    ],
    image: {
      src: '/images/cvd/cvd-modulo-trafego.webp',
      alt: 'Funil de conversão e escada crescente representando gestão de tráfego pago',
      title: 'Estratégias de tráfego pago e funil na CVD',
      width: 768,
      height: 435,
    },
  },
  {
    number: '05',
    title: 'Análise de Métricas e Escala em Dólar',
    tag: 'Escala',
    description:
      'Como interpretar dados de campanhas, proteger o retorno sobre o investimento (ROI) e ampliar orçamentos com controle de risco.',
    highlights: [
      'Leitura de CPC, CTR, taxa de conversão e custo por aquisição',
      'Quando pausar, ajustar ou escalar uma campanha ativa',
      'Organização financeira entre gastos em real e recebimento em dólar',
    ],
    image: {
      src: '/images/cvd/cvd-modulo-paginas.webp',
      alt: 'Painel ilustrativo com gráfico de crescimento de campanhas internacionais em dólar',
      title: 'Análise de métricas e escala na CVD',
      width: 768,
      height: 435,
    },
  },
];

export const CVD_BONUSES = [
  {
    category: 'Comunidade',
    title: 'Networking e suporte entre alunos',
    description:
      'Ambiente coletivo para tirar dúvidas, acompanhar atualizações do mercado e compartilhar aprendizados de campanhas.',
  },
  {
    category: 'Aulas extras',
    title: 'Encontros ao vivo e sessões de tira-dúvidas',
    description:
      'Conforme o lote e a turma vigente, a oferta costuma incluir intensivões de destrave e análises em grupo com o time de suporte.',
  },
  {
    category: 'Apoio prático',
    title: 'Materiais e frameworks de campanha',
    description:
      'Recursos de apoio para acelerar a montagem de páginas, pesquisa de produtos e rotina de otimização no Google Ads.',
  },
];

export const CVD_GOOD_FIT = [
  'Você quer atuar como afiliado no exterior sem precisar gravar vídeos ou aparecer em redes sociais.',
  'Aceita separar um orçamento próprio para testar campanhas no Google Ads e entende que testes iniciais podem gerar prejuízo antes do ajuste.',
  'Tem disciplina para estudar métricas, respeitar políticas de anúncios e testar produtos com método.',
  'Valoriza aprender em comunidade com um produtor conhecido no mercado brasileiro de tráfego pago.',
];

export const CVD_NOT_FIT = [
  'Você não tem nenhuma reserva financeira além da inscrição para investir em anúncios pagos.',
  'Procura dinheiro garantido, rápido ou sem necessidade de analisar campanhas e métricas semanalmente.',
  'Espera retorno imediato sem passar pela curva de aprendizado de Google Ads, contingência e escolha de produtos.',
  'Prefere um modelo 100% orgânico (nesse caso, um curso de YouTube como o YouTube Sem Mimimi faz mais sentido).',
];

export const CVD_REALISTIC_LIMITS = [
  {
    title: 'Risco de verba em tráfego pago',
    detail:
      'Diferente de canais orgânicos, anunciar no Google Ads envolve custo por clique real. Uma campanha mal segmentada pode consumir orçamento sem gerar vendas.',
  },
  {
    title: 'Políticas e bloqueios de conta',
    detail:
      'Plataformas de anúncios aplicam regras rígidas para afiliados, páginas de destino e alegações de promessa. Seguir as políticas oficiais do Google Ads é obrigatório para manter a operação ativa.',
  },
  {
    title: 'Variação cambial e taxas',
    detail:
      'Receber em dólar aumenta o potencial de margem frente ao real, mas o valor líquido final depende de câmbio, IOF, spread de plataformas de recebimento e eventuais reembolsos de compradores.',
  },
  {
    title: 'Curva de aprendizado',
    detail:
      'Resultados consistentes dependem de testes, paciência e melhoria contínua de mineração, copy e otimização de palavras-chave. Não existe fórmula automática.',
  },
];

export interface CvdFaqItem {
  question: string;
  answer: string;
}

export const CVD_FAQ: CvdFaqItem[] = [
  {
    question: 'Quem é o produtor da Comunidade Viver de Dólar (CVD)?',
    answer:
      'A Comunidade Viver de Dólar foi criada por Thiago Boeira, empreendedor digital brasileiro conhecido pelo trabalho com marketing de afiliados e tráfego pago (especialmente Google Ads).',
  },
  {
    question: 'Qual é o preço oficial da Comunidade Viver de Dólar?',
    answer:
      'O valor e as condições de parcelamento da CVD variam conforme o lote, campanhas promocionais e modalidade de acesso vigente. Para evitar informações desatualizadas, o preço válido é sempre o exibido diretamente no checkout oficial da Kiwify.',
  },
  {
    question: 'Preciso investir em anúncios além do valor do curso?',
    answer:
      'Sim. Como o foco principal da CVD é tráfego pago via Google Ads para o mercado internacional, você deve planejar uma verba separada para rodar testes de campanha. Sem esse orçamento, não será possível aplicar a estratégia principal na prática.',
  },
  {
    question: 'Como funciona a garantia de 7 dias pela Kiwify?',
    answer:
      'Toda compra realizada pela Kiwify conta com o direito legal de arrependimento de 7 dias corridos (art. 49 do Código de Defesa do Consumidor). Dentro desse prazo, é possível solicitar o reembolso integral pela própria plataforma. Confira no checkout se existe algum prazo estendido na oferta atual.',
  },
  {
    question: 'Serve para quem está começando do zero?',
    answer:
      'A grade parte dos fundamentos (plataformas, cadastro, escolha de produtos e configuração inicial no Google Ads), o que permite acompanhar mesmo sem experiência prévia. Porém, iniciantes devem redobrar a atenção com o orçamento de testes e com as políticas de anúncios.',
  },
  {
    question: 'A CVD garante ganhos em dólar?',
    answer:
      'Não. Nenhum curso ou comunidade pode garantir faturamento. Os resultados variam conforme escolha de produto, qualidade da campanha, verba disponível, concorrência, câmbio e consistência de execução de cada aluno.',
  },
];
