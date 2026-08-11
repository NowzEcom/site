import { empresa, copyright } from "./empresa";

export const brand = {
  name: "Nowzecom",
  tagline: "Crie sua loja e venda do jeito que o Brasil compra",
};

export const nav = {
  links: [
    { label: "Início", href: "/#hero" },
    { label: "Recursos", href: "/#recursos" },
    { label: "Nichos", href: "/#nichos" },
    { label: "Planos", href: "/planos" },
  ],
  loginLabel: "Entrar",
  /* quem já é lojista vai para o painel, não para a página de preços */
  loginHref: empresa.painel,
  ctaLabel: "Ver planos",
  ctaHref: "/planos",
};

export const hero = {
  badge: "A NOWZECOM NÃO COBRA COMISSÃO SOBRE AS SUAS VENDAS",
  titleLine1: "Crie sua loja e venda do jeito",
  titleLine2: "que o Brasil já compra.",
  subtitle:
    "Pelo WhatsApp, com Pix ou checkout externo — você escolhe. O dinheiro das vendas vai para os seus provedores, nunca para a gente.",
  paragraph:
    "Vitrine com a sua marca e domínio próprio, catálogo completo, pedidos e clientes em um painel só. A Nowzecom nunca fica no meio do seu dinheiro.",
  ctaPrimary: "Criar minha loja",
  ctaSecondary: "Agendar demo",
};

export const featuresIntro = {
  badge: "Como você vende?",
  titleLine1: "Mais que uma loja online.",
  titleLine2: "É o seu balcão digital completo.",
  paragraph:
    "Vitrine, catálogo, pedidos, clientes e canais de venda — tudo em um painel só, funcionando do jeito que a sua operação já funciona.",
};

export const features = [
  {
    icon: "shopping-cart",
    eyebrow: "WHATSAPP EM 1º LUGAR",
    title: "Venda pelo WhatsApp",
    description:
      "O cliente monta o carrinho na sua loja e finaliza na conversa: o pedido é salvo no painel e uma mensagem pronta abre no seu WhatsApp.",
  },
  {
    icon: "plug",
    eyebrow: "CHECKOUT PLUGÁVEL",
    title: "Você escolhe como recebe",
    description:
      "WhatsApp, Pix pela sua conta Mercado Pago ou checkout externo (Yampi, Cartpanda). Nunca tocamos no dinheiro das suas vendas.",
  },
  {
    icon: "boxes",
    eyebrow: "CATÁLOGO COMPLETO",
    title: "Catálogo profissional completo",
    description:
      "Variantes com opções e combinações, estoque por variante, múltiplas imagens, preço promocional e importação por CSV.",
  },
  {
    icon: "sparkles",
    eyebrow: "INTEGRAÇÕES",
    title: "Integrações e API",
    description:
      "API REST e webhooks para plugar ERP, logística e o que a sua operação já usa. Cada evento da loja vira um gatilho.",
  },
  {
    icon: "megaphone",
    eyebrow: "RECUPERAÇÃO",
    title: "Carrinho abandonado de volta",
    description:
      "Recuperação por link, cupons de desconto e avaliações de produto para transformar visita em pedido.",
  },
  {
    icon: "bar-chart",
    eyebrow: "CANAIS E DADOS",
    title: "Google, Meta, TikTok e métricas",
    description:
      "Publique produtos por canal (Google Shopping, Meta, Pinterest, TikTok) e acompanhe tudo com relatórios e GA4 completo.",
  },
] as const;

export const comparison = {
  othersTitle: "Outras plataformas",
  othersHighlight: "de e-commerce",
  othersSubtitle: "te obrigam a vender do jeito delas.",
  othersPoints: [
    "Gateway de pagamento obrigatório e taxa sobre cada venda",
    "Checkout que ignora o WhatsApp — onde o seu cliente está",
    "Temas engessados que não parecem a sua marca",
    "Complexidade de ferramenta grande para operação enxuta",
  ],
  ourTitle: "Nowzecom",
  ourSubtitle: "Você vende do seu jeito.",
  ourPoints: [
    "Finalize no WhatsApp, com Pix ou por checkout externo",
    "O dinheiro vai para os seus provedores, não para a plataforma",
    "Tema com editor, cor da marca e domínio próprio",
    "Catálogo profissional com variantes e multicanais",
  ],
};

export const stats = [
  { value: "+2.600", label: "lojas criadas na plataforma" },
  { value: "+10.000", label: "pedidos registrados por dia" },
  { value: "R$ 500M", label: "vendidos pelos nossos lojistas" },
  { value: "99,9%", label: "de uptime garantido" },
];

export const niches = {
  badge: "Para quem é a Nowzecom?",
  title: "De quem está começando a quem já vende todo dia.",
  subtitle:
    "Se você vende produtos físicos pelo WhatsApp ou Instagram e quer uma loja profissional, a Nowzecom foi feita pra você.",
  items: [
    {
      title: "MODA E VAREJO",
      description:
        "Catálogos grandes, variações de tamanho e cor e coleções sazonais sem perder o controle.",
    },
    {
      title: "PRODUTOS PERSONALIZADOS",
      description:
        "Mostre o catálogo na loja e negocie cada detalhe da personalização direto na conversa do WhatsApp.",
    },
    {
      title: "QUEM VENDE NO WHATSAPP",
      description:
        "Transforme o catálogo de link em loja profissional — sem mudar o jeito que você já fecha as vendas.",
    },
    {
      title: "LOJAS FÍSICAS",
      description:
        "Leve o balcão para a internet: pedidos, clientes e estoque centralizados em um painel só.",
    },
    {
      title: "MULTICANAIS",
      description:
        "Publique produtos no Google, Meta, Pinterest e TikTok a partir de um único catálogo.",
    },
  ],
  ctaCardText:
    "Se você quer vender mais sem trocar o jeito de vender, a Nowzecom foi feita para a sua loja.",
  ctaLabel: "Criar minha loja",
  logos: [
    "ModaPrime",
    "DropZone",
    "ClubBox",
    "InfoLab",
    "MegaStore",
    "VendeMais",
    "TopShop",
    "PetHouse",
  ],
};

export const plans = {
  badge: "Planos",
  titleLine1: "Um plano para cada",
  titleLine2: "fase da sua operação.",
  subtitle:
    "Tudo que você precisa para vender com escala e estrutura. Sem fidelidade e sem comissão sobre as suas vendas.",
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
      ctaHref: empresa.painel,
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
      ctaHref: empresa.painel,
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
      ctaHref: empresa.painel,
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

export const faq = {
  badge: "Perguntas frequentes",
  titleLine1: "Provavelmente você tenha",
  titleLine2: "alguma dessas dúvidas",
  items: [
    {
      q: "Preciso de gateway de pagamento para começar a vender?",
      a: "Não. A finalização padrão é pelo WhatsApp: o cliente monta o carrinho na sua loja, o pedido fica salvo no painel e a conversa abre no seu WhatsApp com os itens prontos. Quando quiser, você pluga Pix pela sua conta Mercado Pago ou um checkout externo (Yampi, Cartpanda) — sem trocar de plataforma.",
    },
    {
      q: "A Nowzecom fica com parte das minhas vendas?",
      a: "Não. Você paga só a assinatura. O dinheiro das vendas vai direto para os seus provedores (WhatsApp/negociação, Mercado Pago, Yampi, Cartpanda) — a plataforma nunca intermedia o pagamento nem armazena dados de cartão.",
    },
    {
      q: "Como funciona a venda pelo WhatsApp na prática?",
      a: "O cliente navega na sua vitrine, adiciona produtos ao carrinho (sem precisar de login) e, ao finalizar, o pedido é registrado na plataforma e uma mensagem pronta com todos os itens abre no seu WhatsApp. A negociação e o pagamento acontecem na conversa, do jeito que você já faz.",
    },
    {
      q: "Posso usar meu próprio domínio e a minha marca?",
      a: "Sim. Cada loja tem tema personalizável com editor e preview, cor da marca, logo, favicon, páginas institucionais e domínio próprio. A loja é sua e parece sua.",
    },
    {
      q: "Como funciona o catálogo de produtos?",
      a: "Produtos com variantes (opções e combinações), estoque por variante, múltiplas imagens, preço promocional, frete e dimensões. Dá para duplicar produtos e importar o catálogo inteiro por CSV.",
    },
    {
      q: "Consigo vender em outros canais além da loja?",
      a: "Sim. Cada produto escolhe onde aparece: loja online, Google Shopping, Meta, Pinterest e TikTok, por feeds de catálogo. E com Google Tag Manager por loja, os eventos de e-commerce (GA4) ficam completos, incluindo compra.",
    },
    {
      q: "Minha equipe pode usar a plataforma junto comigo?",
      a: "Sim. Você convida vendedores e gestores com papéis e permissões específicas por loja, com registro de atividades. Uma mesma conta também pode ter várias lojas, com seletor para alternar entre elas.",
    },
    {
      q: "E se eu precisar de ajuda?",
      a: "Você conta com suporte humano de resposta rápida em todos os planos, por chat e pelo WhatsApp — sem robô no meio e sem fila de atendimento automática.",
    },
  ],
  ctaText:
    "Ainda não encontrou a sua dúvida? Nosso time está pronto para te mostrar a plataforma na prática.",
  ctaLabel: "Agendar demonstração",
};

export const demo = {
  badge: "Agendar demo",
  titleLine1: "Veja a Nowzecom",
  titleLine2: "funcionando na prática.",
  subtitle:
    "30 minutos com um especialista, sem compromisso. Veja como criar a sua loja profissional e vender do jeito que o Brasil já compra: pelo WhatsApp.",
  bullets: [
    "Demonstração guiada da vitrine e do painel",
    "A forma de receber ideal para a sua operação: WhatsApp, Pix ou checkout externo",
    "Importação do catálogo sem interromper as vendas",
    "Resposta para todas as suas dúvidas",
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

export const sobre = {
  badge: "Sobre nós",
  titleLine1: "Nascemos para simplificar",
  titleLine2: "a vida de quem vende online.",
  subtitle:
    "A Nowzecom existe para que o lojista brasileiro tenha uma loja profissional sem abandonar o jeito que ele já vende: pelo WhatsApp.",
  paragraphs: [
    "O pequeno e médio comerciante brasileiro já vende todos os dias pelo WhatsApp e pelo Instagram — mas as plataformas de e-commerce tradicionais forçam um caminho que não é o dele: gateway de pagamento obrigatório, taxas sobre cada venda e uma loja que não conversa com o balcão real do negócio. A Nowzecom nasceu para inverter essa lógica.",
    "Aqui, cada lojista cria a sua loja com tema personalizável e domínio próprio, gerencia catálogo, pedidos, clientes e equipe em um painel completo — e escolhe como vender: finalizando no WhatsApp, com Pix pela própria conta Mercado Pago ou plugando um checkout externo. O dinheiro das vendas vai direto para o lojista; a plataforma nunca fica no meio.",
  ],
  quote:
    "Crie sua loja profissional e venda do jeito que o Brasil já compra: pelo WhatsApp — e, quando quiser escalar, plugue Pix e checkouts externos sem trocar de plataforma.",
  values: [
    {
      title: "O fluxo real do lojista",
      description:
        "A plataforma se encaixa no jeito que o Brasil já compra e vende — não força o lojista a mudar de fluxo para caber na ferramenta.",
    },
    {
      title: "Seu dinheiro, seus provedores",
      description:
        "Nunca intermediamos o pagamento das suas vendas nem tocamos em dados de cartão. Você conecta os seus próprios provedores.",
    },
    {
      title: "Profissional sem complexidade",
      description:
        "Profundidade de catálogo e canais de uma plataforma grande, com a simplicidade que uma operação enxuta consegue usar de verdade.",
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
          `A Nowzecom é a plataforma de criação de lojas virtuais operada por ${empresa.razaoSocial}, inscrita no CNPJ sob o nº ${empresa.cnpj}, com sede em ${empresa.enderecoLinha} ("nós"). A plataforma está disponível em ${empresa.siteExibicao}, com painel do lojista em ${empresa.painelExibicao} e vitrines públicas dos lojistas.`,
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
        { label: "Recursos", href: "/#recursos" },
        { label: "Nichos", href: "/#nichos" },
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

  /* Card de largura total acima do rodapé: serviço de montagem da loja. */
  serviceBadge: "Montagem assistida",
  serviceTitle: "Com dificuldade? A gente monta a sua loja.",
  serviceText:
    "Nossa equipe cadastra os seus produtos, configura o tema com a sua marca e conecta o checkout do seu jeito. Você aprova e já começa a receber pedidos.",
  serviceCtaLabel: "Quero ajuda para montar",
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
