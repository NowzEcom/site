import { empresa, copyright } from "./empresa";

export const brand = {
  name: "Nowzecom",
  tagline: "Plataforma de e-commerce para operações que querem crescer",
};

export const nav = {
  links: [
    { label: "Plataforma", href: "/#plataforma" },
    { label: "Operação", href: "/#operacao" },
    { label: "Para quem é", href: "/#para-quem" },
    { label: "Planos", href: "/planos" },
  ],
  loginLabel: "Entrar",
  /* quem já é lojista vai para o painel, não para a página de preços */
  loginHref: empresa.painel,
  ctaLabel: "Criar conta",
  ctaHref: empresa.cadastro,
};

export const hero = {
  badge: "PLATAFORMA DE E-COMMERCE",
  titleLine1: "Seu e-commerce cresceu.",
  titleLine2: "A plataforma precisa acompanhar.",
  subtitle:
    "Centralize catálogo, pedidos, clientes e canais em uma plataforma de e-commerce preparada para acompanhar sua operação sem adicionar complexidade desnecessária.",
  microcopy: "Da vitrine à operação, tudo conectado.",
  ctaPrimary: "Criar minha loja",
  ctaPrimaryHref: empresa.cadastro,
  ctaSecondary: "Agendar demonstração",
};

/* =========================================================
   HOME — arquitetura de conteúdo.

   A narrativa é: por que existe → o que organiza → como
   funciona → o que permite → para quem é → como começar.

   Nenhum número, logo ou depoimento entra aqui enquanto não
   houver prova real medida. O que sustenta a página é o
   posicionamento, não a métrica inventada.
   ========================================================= */

export const tese = {
  badge: "A tese",
  title: "E-commerce profissional não deveria significar operação complicada.",
  paragraphs: [
    "À medida que uma operação cresce, catálogo, pedidos, clientes, canais e dados começam a se espalhar entre ferramentas, processos e tarefas manuais.",
    "A Nowzecom reúne a base da operação em uma única plataforma para que sua equipe tenha mais controle sobre o negócio sem precisar administrar uma estrutura desnecessariamente complexa.",
  ],
  items: [
    {
      title: "Uma plataforma central",
      text: "Catálogo, pedidos, clientes e canais trabalhando sobre a mesma base.",
    },
    {
      title: "Menos fragmentação",
      text: "Reduza a quantidade de processos desconectados da operação.",
    },
    {
      title: "Estrutura para evoluir",
      text: "Comece com o que sua operação precisa hoje e adicione novas capacidades conforme ela cresce.",
    },
  ],
};

export const plataforma = {
  badge: "Arquitetura",
  title: "Uma plataforma para conectar toda a operação.",
  text: "A loja é apenas uma parte da operação. A Nowzecom conecta o que acontece na vitrine com o que sua equipe precisa administrar por trás dela.",
  vitrineLabel: "Vitrine",
  vitrineText: "A loja pública, com a sua marca e o seu domínio.",
  baseLabel: "Nowzecom",
  baseText: "A base que guarda e conecta as informações da operação.",
  /* os cinco pilares que sustentam a operação — a ordem aqui é a
     ordem em que eles aparecem no diagrama e nas seções seguintes */
  nodes: [
    { icon: "boxes", label: "Catálogo" },
    { icon: "shopping-bag", label: "Pedidos" },
    { icon: "users", label: "Clientes" },
    { icon: "share", label: "Canais" },
    { icon: "bar-chart", label: "Dados" },
  ],
};

export const operacao = {
  badge: "Operação",
  title: "Sua operação, organizada em um único lugar.",
  subtitle:
    "Pedidos, clientes, produtos e estoque no mesmo painel, sobre a mesma base de dados — sem planilha paralela para manter tudo de pé.",
  items: [
    {
      viz: "pedidos",
      title: "Pedidos",
      text: "Acompanhe pedidos e mantenha as informações da operação organizadas em um único fluxo, com linha do tempo e status por pedido.",
    },
    {
      viz: "clientes",
      title: "Clientes",
      text: "Centralize os dados necessários para acompanhar quem compra da sua empresa, com o histórico de pedidos de cada cliente.",
    },
    {
      viz: "produtos",
      title: "Produtos",
      text: "Gerencie produtos, preços, imagens, variações e informações comerciais em um catálogo estruturado.",
    },
    {
      viz: "estoque",
      title: "Estoque",
      text: "Controle a disponibilidade dos produtos e suas variações diretamente pela plataforma.",
    },
  ],
};

export const storefront = {
  badge: "Vitrine",
  title: "Sua operação por trás. Sua marca na frente.",
  text: "Construa uma experiência de compra alinhada à identidade da sua empresa sem perder o controle operacional por trás da loja.",
  items: [
    {
      title: "Identidade da marca",
      text: "Use sua identidade visual — logo, favicon, cor da marca e páginas institucionais — e mantenha a experiência coerente com o restante da marca.",
    },
    {
      title: "Domínio próprio",
      text: "Utilize seu próprio domínio para construir um ativo digital da sua empresa.",
    },
    {
      title: "Catálogo estruturado",
      text: "Organize produtos, imagens, preços e variações para facilitar a navegação do cliente.",
    },
    {
      title: "Experiência consistente",
      text: "Mantenha vitrine e operação conectadas sobre a mesma estrutura, com editor de tema e pré-visualização.",
    },
  ],
  demoLabel: "Vitrine ilustrativa",
};

export const catalogo = {
  badge: "Catálogo",
  title: "Um catálogo preparado para operações de verdade.",
  text: "De um produto simples a catálogos com múltiplas opções e variações, a Nowzecom oferece uma estrutura organizada para manter as informações comerciais da sua loja sob controle.",
  /* o visual mostra a estrutura; a lista abaixo dele é curta de
     propósito — a seção não é uma parede de bullets */
  items: [
    {
      title: "Variações e combinações",
      text: "Opções, combinações e estoque por variante, incluindo o controle de vender sem estoque.",
    },
    {
      title: "Preço e informação comercial",
      text: "Preço, preço promocional, dimensões, frete e embalagem no mesmo cadastro.",
    },
    {
      title: "Organização",
      text: "Categorias, tags, categoria do Google e status de publicação para manter o catálogo navegável.",
    },
    {
      title: "Entrada em escala",
      text: "Importação por CSV e duplicação de produtos para montar e manter catálogos grandes.",
    },
  ],
  demoLabel: "Exemplo ilustrativo",
  demoProduct: {
    name: "Produto de exemplo",
    optionLabel: "Tamanho",
    options: ["P", "M", "G", "GG"],
    colorLabel: "Cor",
    colors: ["Areia", "Grafite", "Preto"],
    variantsLabel: "Variantes geradas",
    variants: [
      { name: "P · Areia", stock: "em estoque" },
      { name: "M · Grafite", stock: "em estoque" },
      { name: "G · Preto", stock: "sem estoque" },
    ],
  },
};

export const canais = {
  badge: "Canais",
  title: "Venda onde fizer sentido para o seu negócio.",
  text: "Sua operação não precisa existir em um único canal. Organize sua base de produtos e conecte os pontos de contato que fazem parte da estratégia da sua empresa.",
  /* WhatsApp entra na mesma linha dos outros: é um canal, não a tese
     da plataforma */
  items: [
    { mark: "store", label: "Loja própria" },
    { mark: "google", label: "Google" },
    { mark: "meta", label: "Meta" },
    { mark: "pinterest", label: "Pinterest" },
    { mark: "tiktok", label: "TikTok" },
    { mark: "whatsapp", label: "WhatsApp" },
  ],
  points: [
    {
      title: "Publicação por canal",
      text: "Cada produto escolhe onde aparece, a partir de um único cadastro.",
    },
    {
      title: "Uma base de produtos",
      text: "Alterou o produto na plataforma, alterou a informação que alimenta os canais.",
    },
  ],
  note: "A disponibilidade dos canais varia conforme o plano contratado e a configuração de cada loja.",
};

/* Extensibilidade.

   A primeira versão virou três cartões enormes e vazios dentro de um
   painel escuro: era a mesma lista de antes, só que embrulhada. Aqui
   o argumento é mostrado, não enumerado — um evento saindo da
   plataforma. API, webhook e integração são ditos em prosa, no rodapé
   do bloco, e não viram três pares "título + frase". */
export const extensibilidade = {
  badge: "Extensibilidade",
  title: "Uma plataforma que não precisa operar isolada.",
  text: "Cada mudança relevante na operação vira um evento que a Nowzecom entrega para o sistema que você indicar — do ERP à automação que sua equipe já usa.",
  evento: {
    label: "webhook",
    nome: "pedido.atualizado",
    metodo: "POST",
    destino: "https://seu-sistema.com.br/webhooks/nowzecom",
    /* payload de exemplo: campos estruturais, sem valor que pareça
       resultado de loja. A etiqueta avisa que é ilustrativo. */
    payload: [
      { chave: "evento", valor: '"pedido.atualizado"', tipo: "texto" },
      { chave: "pedido_id", valor: '"a1c9f2"', tipo: "texto" },
      { chave: "status", valor: '"pago"', tipo: "destaque" },
      { chave: "itens", valor: "2", tipo: "numero" },
      { chave: "cliente_id", valor: '"7b30e4"', tipo: "texto" },
      { chave: "atualizado_em", valor: '"2026-08-27T09:14:00Z"', tipo: "texto" },
    ],
    demoLabel: "Exemplo ilustrativo",
  },
  /* as três capacidades, ditas em uma frase corrida em vez de lista */
  rodape:
    "O mesmo evento pode disparar um webhook para a sua URL, ser consultado depois pelos recursos de API ou alimentar uma integração já pronta — sem reconstruir a estrutura que você tem hoje.",
  note: "Os recursos de API e webhook fazem parte dos planos a partir do Essential.",
};

export const visibilidade = {
  badge: "Gestão",
  title: "Decisões melhores começam com uma operação visível.",
  text: "Acompanhe o que está acontecendo na loja e mantenha as informações mais importantes da operação acessíveis para sua equipe.",
  /* Antes isto era uma lista de quatro recursos — o mesmo formato de
     outras seis seções da página. Vira uma relação: cada coisa que
     acontece na operação tem um lugar onde a equipe enxerga. É o que
     a seção afirma de fato, e não cabe em lista de features. */
  colunas: { evento: "O que acontece na operação", onde: "Onde sua equipe vê" },
  linhas: [
    {
      evento: "Uma venda é registrada",
      onde: "Indicadores de vendas, pedidos e ticket médio na abertura do painel",
      viz: "kpi",
    },
    {
      evento: "Um período fecha",
      onde: "Relatórios por tipo — vendas, produtos e clientes",
      viz: "barras",
    },
    {
      evento: "Alguém navega e compra na vitrine",
      onde: "Eventos de e-commerce do GA4, por Google Tag Manager em cada loja",
      viz: "medicao",
    },
    {
      evento: "A equipe altera algo no painel",
      onde: "Log de atividades, com permissões por membro",
      viz: "log",
    },
  ],
  demoLabel: "Dados ilustrativos",
  demoNote:
    "Os números exibidos nas ilustrações desta página são demonstrativos: não representam resultados da Nowzecom nem de lojas reais.",
  /* versão curta, para o pé do mockup do hero: ali a etiqueta dentro do
     painel já diz "Dados ilustrativos", e a frase longa virava um
     terceiro bloco de texto miúdo em sequência */
  demoNoteCurta: "Painel demonstrativo — números ilustrativos.",
};

export const estrutura = {
  badge: "Posicionamento",
  title: "Você precisa de estrutura. Não de complexidade.",
  paragraphs: [
    "À medida que uma operação cresce, é natural precisar de mais controle, mais organização e mais possibilidades.",
    "Isso não significa que sua equipe precise carregar processos, ferramentas e configurações que não fazem sentido para o estágio do negócio.",
    "A Nowzecom foi construída para entregar a estrutura necessária para operar um e-commerce profissional mantendo a plataforma clara e administrável.",
  ],
  items: [
    {
      title: "Capacidade",
      text: "Estrutura para lidar com uma operação de e-commerce real.",
    },
    {
      title: "Clareza",
      text: "Uma plataforma que sua equipe consegue entender e administrar.",
    },
    {
      title: "Evolução",
      text: "Uma base que acompanha novas necessidades conforme o negócio amadurece.",
    },
  ],
};

export const paraQuem = {
  badge: "Para quem é",
  title: "Para operações que precisam de estrutura para crescer.",
  subtitle:
    "Cinco perfis de operação, não uma lista de nichos. O que eles têm em comum é a necessidade de uma base organizada por trás da venda.",
  items: [
    {
      title: "Marcas próprias",
      text: "Para empresas que querem construir a operação digital em torno da própria marca e da própria base de clientes.",
    },
    {
      title: "Varejo",
      text: "Para operações que precisam organizar catálogo, estoque, pedidos e canais em uma estrutura central.",
    },
    {
      title: "Operações com catálogo complexo",
      text: "Para negócios com produtos, variações, combinações, categorias ou grande volume de informações comerciais.",
    },
    {
      title: "Negócios multicanal",
      text: "Para empresas que distribuem produtos em diferentes canais e precisam manter uma base organizada por trás dessa operação.",
    },
    {
      title: "Empresas em transição",
      text: "Para negócios que cresceram além de processos improvisados e precisam transformar a operação digital em uma estrutura profissional.",
    },
  ],
};

export const planosTeaser = {
  badge: "Planos",
  title: "Um plano para cada estágio da operação.",
  text: "Os planos acompanham a maturidade da operação: mais volume de pedidos, mais pessoas no painel e mais recursos de gestão conforme o negócio avança.",
  ctaLabel: "Ver planos e preços",
  ctaHref: "/planos",
  note: "Sem fidelidade. A Nowzecom não cobra comissão sobre as vendas da sua loja.",
};

export const ctaFinal = {
  title:
    "Construa sua operação de e-commerce sobre uma base preparada para evoluir.",
  subtitle:
    "Centralize sua loja, catálogo, pedidos, clientes e canais em uma plataforma criada para acompanhar o próximo estágio do seu negócio.",
  ctaPrimary: "Criar minha loja",
  ctaPrimaryHref: empresa.cadastro,
  ctaSecondary: "Agendar demonstração",
  ctaSecondaryHref: "/demo",
};

export const plans = {
  badge: "Planos",
  titleLine1: "Um plano para cada",
  titleLine2: "fase da sua operação.",
  subtitle:
    "Os planos acompanham a maturidade da operação: volume de pedidos, pessoas no painel e recursos de gestão. Sem fidelidade e sem comissão sobre as suas vendas.",
  /* `meses` é quantos meses entram em cada cobrança. Sem isso o card
     calculava sempre 12 meses e anunciava "à vista /ano" também no
     semestral, onde a cobrança é de 6. */
  billing: [
    { key: "anual", label: "Anual", discount: 0.28, meses: 12 },
    { key: "semestral", label: "Semestral", discount: 0.17, meses: 6 },
    { key: "mensal", label: "Mensal", discount: 0, meses: 1 },
  ],
  items: [
    {
      name: "Starter",
      monthly: 97,
      description: "Para quem está começando a vender online.",
      features: [
        "Loja completa + checkout otimizado",
        "Até 500 pedidos/mês",
        "Até 2 membros da equipe",
        "Relatórios essenciais",
        "Integrações com meios de pagamento",
        "Suporte por chat",
      ],
      cta: "Comece agora",
      ctaHref: empresa.cadastro,
      variant: "default" as const,
    },
    {
      name: "Essential",
      monthly: 197,
      description: "Para equipes que precisam integrar canais e ferramentas.",
      features: [
        "Tudo do Starter",
        "Até 5.000 pedidos/mês",
        "Até 10 membros da equipe",
        "Cupons de desconto e avaliações de produto",
        "Publicação no Google, Meta, Pinterest e TikTok",
        "Integrações via API e Webhook",
        "Suporte por chat e e-mail",
      ],
      cta: "Comece agora",
      ctaHref: empresa.cadastro,
      variant: "default" as const,
    },
    {
      name: "Pro",
      monthly: 397,
      description: "Para operações que escalam com volume.",
      features: [
        "Tudo do Essential",
        "Pedidos ilimitados",
        "Até 40 membros da equipe",
        "Recuperação de carrinho abandonado",
        "Relatórios de vendas, produtos e clientes",
        "Log de atividades e permissões por membro",
        "Suporte prioritário",
      ],
      cta: "Comece agora",
      ctaHref: empresa.cadastro,
      variant: "popular" as const,
      tag: "Mais popular",
    },
    {
      name: "Enterprise",
      monthly: null,
      priceLabel: "Sob consulta",
      description: "Para grandes operações, sem limites.",
      features: [
        "Tudo do Pro",
        "Membros ilimitados",
        "API dedicada e prazo de atendimento acordado",
        "Gerente de conta exclusivo",
        "Implantação assistida e migração",
        "Treinamento para o time",
      ],
      cta: "Falar com vendas",
      ctaHref: "/demo",
      variant: "brand" as const,
    },
  ],
  /* Estava hardcoded em app/planos/page.tsx, fora da fonte única — e
     por isso repetia as duas promessas de taxa que a home já tinha
     corrigido. Texto aqui, ícones no componente. */
  garantias: [
    {
      title: "Sem fidelidade",
      text: "Cancele a renovação quando quiser. O acesso continua até o fim do período já pago.",
    },
    {
      title: "Sem comissão nossa",
      text: "Você paga só a assinatura. A Nowzecom não fica com um centavo das suas vendas.",
    },
    {
      title: "Suporte humano",
      text: "Atendimento de gente de verdade em todos os planos, sem robô no meio.",
    },
  ],
  featuresLabel: "Recursos",
  note: "Todos os planos incluem loja, checkout, estoque e suporte humano. Cancele a renovação quando quiser.",
};

/* A FAQ responde objeção de compra, não serve de vitrine de recurso.
   Toda resposta aqui só descreve o que existe no produto: onde a
   capacidade depende de plano ou de configuração, a resposta diz. */
export const faq = {
  badge: "Perguntas frequentes",
  titleLine1: "As perguntas que aparecem",
  titleLine2: "antes da decisão",
  items: [
    {
      q: "A Nowzecom substitui a plataforma de e-commerce que uso hoje?",
      a: "A Nowzecom é uma plataforma de e-commerce completa: vitrine pública com tema, marca e domínio próprios, e um painel para administrar catálogo, pedidos, clientes e equipe. A forma de finalizar a compra é configurada por loja — pelo WhatsApp, com Pix pela sua conta do Mercado Pago ou por checkout externo (Yampi, Cartpanda). Se ela substitui a sua plataforma atual depende do que a sua operação usa hoje: o time consegue avaliar isso com você em uma demonstração.",
    },
    {
      q: "Consigo trazer uma operação que já existe?",
      a: "O catálogo entra por importação em CSV, com duplicação de produtos para acelerar o cadastro, e a integração nativa com a Yampi sincroniza produtos, variações e imagens. O domínio próprio é apontado para a sua loja na plataforma. Histórico de pedidos e de clientes não é migrado automaticamente — nesses casos, fale com o time antes de começar.",
    },
    {
      q: "Posso usar meu próprio domínio e a identidade da minha marca?",
      a: "Sim. Cada loja tem domínio próprio, editor de tema com pré-visualização, cor da marca, logo, favicon, menus de navegação e páginas institucionais. A vitrine é da sua empresa, não da plataforma.",
    },
    {
      q: "A plataforma suporta produtos com variações?",
      a: "Sim. Produtos com opções e combinações, estoque por variante, controle de vender sem estoque, múltiplas imagens, preço e preço promocional, dimensões e frete. A organização usa categorias, tags, categoria do Google e status de publicação.",
    },
    {
      q: "Posso conectar a Nowzecom a outros sistemas?",
      a: "Sim, dentro do que a plataforma expõe hoje: recursos de API e webhooks para conectar sistemas e acionar fluxos externos, disponíveis nos planos a partir do Essential. Também existem integrações prontas — Mercado Pago e Yampi — e Google Tag Manager por loja para a camada de medição.",
    },
    {
      q: "Minha equipe pode usar a plataforma junto comigo?",
      a: "Sim. Você convida membros por loja, com papéis e permissões granulares e registro das atividades no painel. O número de membros varia conforme o plano. Uma mesma conta também pode administrar várias lojas, com seletor para alternar entre elas.",
    },
    {
      q: "Como funciona o suporte?",
      a: "Todos os planos têm suporte humano. O canal acompanha o plano: chat no Starter, chat e e-mail no Essential, atendimento prioritário no Pro e prazo de atendimento acordado no Enterprise. Não publicamos um SLA em número porque ele ainda não é medido e divulgado formalmente.",
    },
    {
      q: "Existe ajuda para configurar a loja no início?",
      a: "Sim. Se a sua equipe precisar de apoio na configuração inicial, o time da Nowzecom ajuda a preparar a estrutura da loja: organização do catálogo, configuração visual, domínio e canais de venda. No plano Enterprise, a implantação assistida e a migração fazem parte do próprio plano.",
    },
  ],
  ctaText:
    "Ficou uma dúvida específica da sua operação? O time pode mostrar a plataforma na prática, com o seu caso em mente.",
  ctaLabel: "Agendar demonstração",
};

export const demo = {
  badge: "Agendar demo",
  titleLine1: "Veja a Nowzecom",
  titleLine2: "funcionando na prática.",
  subtitle:
    "30 minutos com um especialista, sem compromisso. Veja a plataforma funcionando com a sua operação em mente: catálogo, pedidos, clientes e canais.",
  bullets: [
    "Demonstração guiada da vitrine e do painel",
    "Como o seu catálogo entra na plataforma, com variações e importação",
    "Quais canais e formas de recebimento fazem sentido para a sua operação",
    "Resposta para as dúvidas específicas do seu caso",
  ],
  form: {
    name: "Nome completo",
    email: "E-mail profissional",
    whatsapp: "WhatsApp",
    revenue: "Faturamento mensal",
    revenueOptions: [
      "Ainda não vendo online",
      "Até R$ 10 mil",
      "R$ 10 mil a R$ 50 mil",
      "R$ 50 mil a R$ 200 mil",
      "Acima de R$ 200 mil",
    ],
    message: "Conte um pouco sobre a sua operação (opcional)",
    submit: "Agendar demonstração",
    success:
      "Recebemos o seu pedido! Nosso time entra em contato em até 1 dia útil para agendar a demonstração.",
  },
};

/* /sobre — alinhado ao posicionamento da home.
   A versão anterior ("nascemos para simplificar a vida de quem vende
   online... pelo WhatsApp") contava a tese antiga: a página ficava
   contradizendo a home que a linka. */
export const sobre = {
  badge: "Sobre nós",
  titleLine1: "Estrutura de e-commerce",
  titleLine2: "sem complexidade herdada.",
  subtitle:
    "A Nowzecom existe para dar a empresas brasileiras a base necessária para operar um e-commerce profissional sem carregar a complexidade de plataformas desenhadas para estruturas muito maiores.",
  paragraphs: [
    "Conforme uma operação de comércio cresce, catálogo, pedidos, clientes e canais se espalham entre ferramentas, planilhas e processos manuais. As plataformas que resolvem esse problema costumam cobrar um preço próprio: configuração extensa, vocabulário técnico e recursos pensados para uma estrutura que não é a da empresa que está usando.",
    "A Nowzecom foi construída para ficar entre os dois extremos. Reúne vitrine, catálogo, pedidos, clientes e canais sobre a mesma base, com a profundidade que uma operação real exige, e mantém a plataforma administrável por quem toca o negócio todo dia. A marca, o domínio, a base de clientes e os provedores de recebimento continuam sendo da empresa.",
  ],
  quote:
    "Mais estrutura do que ferramentas básicas entregam. Menos complexidade do que plataformas desenhadas para operações muito maiores.",
  values: [
    {
      title: "Estrutura antes de atalho",
      description:
        "Catálogo, pedidos, clientes e canais sobre a mesma base, para a operação deixar de depender de processo improvisado.",
    },
    {
      title: "Clareza como requisito",
      description:
        "Uma plataforma que a equipe da empresa consegue entender e administrar sem depender de um especialista dedicado.",
    },
    {
      title: "A operação é da empresa",
      description:
        "Marca, domínio, base de clientes e provedores de recebimento continuam com o lojista. A plataforma não fica no meio.",
    },
  ],
};

export const parceiros = {
  badge: "Seja parceiro",
  titleLine1: "Cresça junto",
  titleLine2: "com a Nowzecom.",
  subtitle:
    "Agências, consultores e desenvolvedores que criam lojas Nowzecom para os seus clientes ganham comissão recorrente e suporte dedicado.",
  benefits: [
    {
      title: "Comissão recorrente",
      description:
        "Receba todos os meses enquanto as lojas dos seus clientes permanecerem ativas na plataforma.",
    },
    {
      title: "Suporte dedicado",
      description:
        "Canal exclusivo para parceiros, com prioridade no atendimento e material de implantação de lojas.",
    },
    {
      title: "Certificação e destaque",
      description:
        "Parceiros certificados aparecem no nosso diretório e recebem indicações de lojistas que precisam de ajuda.",
    },
  ],
  ctaText: "Você monta lojas para clientes? Vamos crescer juntos.",
  ctaLabel: "Quero ser parceiro",
};

export const legal = {
  privacidade: {
    title: "Política de Privacidade",
    updated: "Última atualização: agosto de 2026",
    sections: [
      {
        heading: "1. Quem somos",
        paragraphs: [
          `A Nowzecom é a plataforma de criação de lojas virtuais operada por ${empresa.razaoSocial}, inscrita no CNPJ sob o nº ${empresa.cnpj}, com sede em ${empresa.enderecoLinha} ("nós"). A plataforma está disponível em ${empresa.siteExibicao}, com painel do lojista e vitrines públicas dos lojistas.`,
          "Esta política explica como coletamos, usamos e protegemos os seus dados pessoais, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD). Para os fins da LGPD, atuamos como controladora dos dados coletados neste site.",
        ],
      },
      {
        heading: "2. Dados que coletamos",
        paragraphs: [
          "Coletamos os dados que você nos fornece diretamente — como nome, e-mail e telefone ao preencher formulários de contato ou agendamento de demonstração — e dados de navegação coletados automaticamente, como endereço IP, tipo de navegador e páginas visitadas, por meio de cookies e tecnologias semelhantes.",
        ],
      },
      {
        heading: "3. Cookies e consentimento",
        paragraphs: [
          "Os cookies estritamente necessários ao funcionamento do site são sempre utilizados. Já os cookies de medição — Google Analytics, via Google Tag Manager, e Meta Pixel — só são carregados após o seu aceite: enquanto você não decide, nenhum script dessas ferramentas é executado e nenhuma informação é enviada ao Google ou à Meta.",
          "Você pode recusar sem qualquer prejuízo à navegação, e pode mudar de ideia quando quiser pelo link \"Preferências de cookies\", no rodapé de todas as páginas. Esses cookies nos ajudam a entender como as pessoas chegam ao site e quais conteúdos são úteis; ao aceitá-los, dados de navegação podem ser tratados também pelo Google e pela Meta, conforme as políticas de privacidade de cada um.",
        ],
      },
      {
        heading: "4. Como usamos os seus dados",
        paragraphs: [
          "Utilizamos os dados para: responder às suas solicitações de contato e demonstração; enviar comunicações sobre produtos e novidades (com o seu consentimento); melhorar a experiência de navegação no site; e cumprir obrigações legais.",
        ],
      },
      {
        heading: "5. Compartilhamento",
        paragraphs: [
          "Não vendemos os seus dados pessoais. Compartilhamos dados apenas com fornecedores essenciais à operação do serviço (como provedores de hospedagem, e-mail transacional e ferramentas de análise), sempre sob contrato e com garantias de proteção equivalentes a esta política. Importante: a Nowzecom não processa nem armazena dados de cartão de pagamento — pagamentos das lojas são realizados diretamente nos provedores escolhidos por cada lojista (como Mercado Pago, Yampi ou Cartpanda), sob as políticas de privacidade deles.",
        ],
      },
      {
        heading: "6. Seus direitos",
        paragraphs: [
          `Nos termos da LGPD, você pode solicitar a qualquer momento: confirmação da existência de tratamento; acesso, correção ou exclusão dos seus dados; portabilidade; e revogação de consentimento. Para exercer esses direitos, entre em contato pelo e-mail ${empresa.emailPrivacidade}.`,
        ],
      },
      {
        /* LGPD art. 41 §1º: a identidade e o contato do encarregado
           precisam estar publicamente disponíveis. */
        heading: "7. Encarregado pelo tratamento de dados",
        paragraphs: [
          `Em atendimento ao art. 41 da LGPD, o encarregado pelo tratamento de dados pessoais (DPO) é ${empresa.encarregado.nome}, que pode ser contatado pelo e-mail ${empresa.encarregado.email} ou pelo endereço ${empresa.enderecoLinha}.`,
        ],
      },
      {
        heading: "8. Segurança, retenção e local de tratamento",
        paragraphs: [
          "Adotamos medidas técnicas e organizacionais para proteger os seus dados contra acesso não autorizado, perda ou alteração. Os dados são mantidos apenas pelo tempo necessário às finalidades desta política ou conforme exigido por lei.",
          `Os dados tratados por este site são armazenados em ${empresa.hospedagem}. Não realizamos transferência internacional dos dados coletados aqui.`,
        ],
      },
      {
        heading: "9. Alterações desta política",
        paragraphs: [
          "Podemos atualizar esta política periodicamente. A versão vigente estará sempre disponível nesta página, com a data da última atualização indicada no topo.",
        ],
      },
    ],
  },
  termos: {
    title: "Termos de Uso",
    updated: "Última atualização: agosto de 2026",
    sections: [
      {
        heading: "1. Aceitação dos termos",
        paragraphs: [
          `A plataforma Nowzecom é operada por ${empresa.razaoSocial}, CNPJ ${empresa.cnpj}, com sede em ${empresa.enderecoLinha}.`,
          "Ao acessar o site da Nowzecom ou contratar qualquer um dos nossos planos, você concorda com estes Termos de Uso. Se não concordar com alguma condição, não utilize os nossos serviços.",
        ],
      },
      {
        heading: "2. O serviço",
        paragraphs: [
          "A Nowzecom fornece uma plataforma de criação de lojas virtuais: cada lojista cria a sua loja com vitrine pública, tema personalizável, domínio próprio e painel administrativo para gerenciar catálogo, pedidos, clientes e equipe. O checkout é plugável e configurado por loja: finalização pelo WhatsApp, Pix pela conta Mercado Pago do próprio lojista ou redirecionamento para checkouts externos (como Yampi e Cartpanda). Os recursos disponíveis variam conforme o plano contratado, descrito na página de planos.",
        ],
      },
      {
        heading: "3. Conta e responsabilidades",
        paragraphs: [
          "Você é responsável por manter a confidencialidade das credenciais de acesso e por todas as atividades realizadas na sua conta. Compromete-se a fornecer informações verdadeiras e a utilizar a plataforma em conformidade com a legislação vigente.",
        ],
      },
      {
        heading: "4. Pagamentos e cancelamento",
        paragraphs: [
          "Os valores e ciclos de cobrança da assinatura estão descritos na página de planos, com cobrança recorrente processada por parceiro de pagamento. Não há fidelidade: você pode cancelar a qualquer momento, e o acesso permanece ativo até o fim do período já pago. A Nowzecom não intermedia o dinheiro das vendas da sua loja: os pagamentos dos seus clientes acontecem diretamente nos provedores que você conectar (WhatsApp/negociação direta, Mercado Pago, Yampi, Cartpanda), sem que a plataforma processe ou armazene dados de cartão.",
        ],
      },
      {
        heading: "5. Propriedade intelectual",
        paragraphs: [
          "Todo o conteúdo da plataforma — marca, código, design e documentação — pertence à Nowzecom. Os dados da sua loja (produtos, clientes, pedidos, tema) pertencem a você e podem ser exportados a qualquer momento.",
        ],
      },
      {
        heading: "6. Limitação de responsabilidade",
        paragraphs: [
          /* O texto anterior prometia "meta de 99,9% de disponibilidade".
             Sem monitoramento que meça e comprove esse número, a frase
             é um compromisso que não se sustenta — foi trocada por um
             compromisso de esforço. Havendo SLA medido e publicado, o
             número pode voltar. */
          "Empenhamo-nos em manter a plataforma disponível e estável de forma contínua, mas o serviço é fornecido \"como está\". Não nos responsabilizamos por danos indiretos decorrentes de indisponibilidade, uso indevido da plataforma ou fatores fora do nosso controle razoável.",
        ],
      },
      {
        heading: "7. Lei aplicável e foro",
        paragraphs: [
          `Estes Termos são regidos pela legislação brasileira. Fica eleito o foro da comarca de ${empresa.foro} para dirimir quaisquer questões deles decorrentes, com renúncia a qualquer outro, por mais privilegiado que seja — ressalvado o direito do consumidor de acionar o foro do seu domicílio, nos termos do Código de Defesa do Consumidor.`,
        ],
      },
      {
        heading: "8. Alterações e contato",
        paragraphs: [
          `Podemos atualizar estes termos periodicamente, com aviso prévio em caso de mudanças relevantes. Dúvidas podem ser enviadas para ${empresa.emailGeral} ou pelo WhatsApp ${empresa.whatsapp.exibicao}.`,
        ],
      },
    ],
  },
};

export const footer = {
  columns: [
    {
      title: "Plataforma",
      links: [
        { label: "A plataforma", href: "/#plataforma" },
        { label: "Operação", href: "/#operacao" },
        { label: "Canais", href: "/#canais" },
        { label: "Para quem é", href: "/#para-quem" },
        { label: "Planos", href: "/planos" },
        { label: "Dúvidas frequentes", href: "/#faq" },
      ],
    },
    {
      title: "Empresa",
      links: [
        { label: "Sobre nós", href: "/sobre" },
        { label: "Seja parceiro", href: "/parceiros" },
        { label: "Agendar demo", href: "/demo" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Política de privacidade", href: "/politica-de-privacidade" },
        { label: "Termos de uso", href: "/termos-de-uso" },
      ],
    },
  ],
  /* Redes sociais: só ícones no rodapé. Handles e a flag que
     liga/desliga a exibição vivem em data/empresa.ts. */
  social: empresa.social.ativo ? empresa.social.perfis : [],

  /* Card de largura total acima do rodapé: a entrada assistida na
     plataforma. É onboarding, não serviço informal de montagem — o
     texto foi reescrito para dizer isso. */
  serviceBadge: "Onboarding assistido",
  serviceTitle: "Comece com sua operação bem estruturada.",
  serviceText:
    "Se sua equipe precisar de apoio na configuração inicial, o time da Nowzecom ajuda a preparar a estrutura da loja: organização do catálogo, configuração visual, domínio e canais de venda.",
  serviceCtaLabel: "Falar com a equipe",
  serviceCtaHref: "/demo",
  /* Decreto 7.962/2013, art. 2º: nome empresarial, CNPJ e endereço
     físico em local de destaque. Razão social e CNPJ ficam aqui, no
     rodapé de todas as páginas.
     O endereço foi retirado do rodapé a pedido do cliente — segue
     disponível na seção 1 dos Termos e na Política de Privacidade,
     inclusive no contato do encarregado. */
  companyInfo: copyright,
  contactLabel: "Fale com a gente",
  contactEmail: empresa.emailGeral,
  whatsappLabel: empresa.whatsapp.exibicao,
  whatsappCtaLabel: "Falar no WhatsApp",
  whatsappHref: empresa.whatsapp.href,
  watermark: "NOWZECOM",
};
