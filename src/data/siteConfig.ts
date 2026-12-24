export const SITE_BRAND = {
  name: 'Rota do Marketing',
  tagline: 'Análises independentes de cursos e comunidades digitais',
  subniche: 'Ganhar Dinheiro na Internet e Reviews de Cursos',
  description:
    'Portal editorial independente com análises técnicas, ficha completa, prós, contras e limites realistas dos principais cursos de marketing digital, YouTube e afiliados.',
  url: 'https://rotadomarketing.vercel.app',
  updatedYear: '2026',
  updatedDate: '2026-12-24',
  updatedDateLabel: '24/12/2026',
  editor: {
    name: 'Tácio Oliveira',
    role: 'Editor Responsável',
    email: 'oliveira.tacio03@gmail.com',
    bio: 'Responsável editorial do Rota do Marketing, dedicado à análise técnica e transparente de cursos e comunidades digitais com foco em dados verificáveis e proteção ao consumidor.',
  },
};

export interface ReviewCatalogItem {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  category: string;
  producer: string;
  platform: string;
  guarantee: string;
  model: string;
  investmentType: string;
  summary: string;
  badge: string;
  accent: 'red' | 'cvd';
  image: string;
  imageAlt: string;
  imageTitle: string;
  imageWidth: number;
  imageHeight: number;
  updatedAt: string;
}

export const REVIEWS_CATALOG: ReviewCatalogItem[] = [
  {
    slug: 'cvd',
    href: '/cursos/cvd/',
    title: 'Comunidade Viver de Dólar (CVD) Vale a Pena? Análise Completa',
    shortTitle: 'Comunidade Viver de Dólar (CVD)',
    category: 'Tráfego Pago e Afiliados em USD',
    producer: 'Thiago Boeira',
    platform: 'Kiwify',
    guarantee: '7 dias (art. 49 do CDC)',
    model: 'Afiliado internacional com Google Ads',
    investmentType: 'Exige verba para anúncios',
    summary:
      'Análise técnica da comunidade de Thiago Boeira voltada a vendas como afiliado no exterior com foco em Google Ads, escolha de produtos, estrutura de campanhas e escala.',
    badge: 'Google Ads • Mercado Global',
    accent: 'cvd',
    image: '/images/cvd/comunidade-viver-de-dolar-hero.webp',
    imageAlt: 'Thiago Boeira apresentando aula de escolha de produtos no palco da Comunidade Viver de Dólar',
    imageTitle: 'Comunidade Viver de Dólar (CVD) - Thiago Boeira',
    imageWidth: 768,
    imageHeight: 768,
    updatedAt: '2026-12-20',
  },
  {
    slug: 'youtube-sem-mimimi',
    href: '/cursos/youtube-sem-mimimi/',
    title: 'Curso YouTube Sem Mimimi Vale a Pena? Análise dos Módulos e Proposta',
    shortTitle: 'Curso YouTube Sem Mimimi',
    category: 'YouTube Orgânico e Canais Dark',
    producer: 'Lucas (LSR Entretenimento Digital Ltda)',
    platform: 'Kiwify',
    guarantee: '7 dias (art. 49 do CDC)',
    model: 'Criação de canais pessoais e canais dark',
    investmentType: 'Foco em tráfego orgânico',
    summary:
      'Review editorial do treinamento de Lucas com mais de 50 aulas em 6 módulos, bônus de edição para canais dark, investimento de R$ 397,00 (ou 12x de R$ 41,06) e limites reais.',
    badge: 'YouTube • 6 Módulos',
    accent: 'red',
    image: '/images/kratos-youtube.png',
    imageAlt: 'Identidade visual do canal YouTube Sem Mimimi com Kratos e ícone do YouTube',
    imageTitle: 'Curso YouTube Sem Mimimi - Análise Completa',
    imageWidth: 300,
    imageHeight: 300,
    updatedAt: '2026-12-20',
  },
];
