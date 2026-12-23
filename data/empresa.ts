/* =========================================================
   DADOS DA EMPRESA — fonte única de verdade.

   A marca visível do produto é "Nowzecom". A pessoa jurídica
   que assina contratos, emite nota e responde legalmente é a
   Sales Business Serviços Digitais LTDA. Os dois nomes NÃO
   são intercambiáveis:

   · marketing e interface  → Nowzecom
   · jurídico e cobrança    → Sales Business + CNPJ

   O Decreto 7.962/2013, art. 2º, obriga nome empresarial, CNPJ
   e endereço físico em local de destaque no site. É por isso
   que `enderecoLinha` e `cnpj` aparecem no rodapé de todas as
   páginas, e não só nos documentos legais.
   ========================================================= */

export const empresa = {
  /* ---- identificação legal ---- */
  razaoSocial: "Sales Business Serviços Digitais LTDA",
  nomeFantasia: "Sales Business",
  /* dígitos verificadores conferidos em 11/08/2026 */
  cnpj: "38.201.446/0001-57",

  endereco: {
    logradouro: "Rua 5, Chácara 114",
    bairro: "Vicente Pires",
    cidade: "Brasília",
    uf: "DF",
    cep: "72006-170",
  },

  /* linha única para o rodapé e para os documentos legais */
  enderecoLinha:
    "Rua 5, Chácara 114 — Vicente Pires, Brasília/DF, CEP 72006-170",

  /* ---- contato ---- */
  /* caixas da Eskalei, mesma pessoa jurídica: o site ainda não tem
     domínio próprio, então não existe e-mail @nowzecom */
  emailGeral: "contato@eskalei.com.br",
  emailPrivacidade: "privacidade@eskalei.com.br",

  whatsapp: {
    /* formato E.164, sem símbolos — é o que o wa.me espera */
    numero: "5562991019176",
    exibicao: "(62) 99101-9176",
    get href() {
      return `https://wa.me/${this.numero}`;
    },
  },

  /* LGPD art. 41 §1º: a identidade e o contato do encarregado
     precisam ser divulgados publicamente. */
  encarregado: {
    nome: "Guilherme Sales Xavier",
    email: "privacidade@eskalei.com.br",
  },

  /* ---- digital ---- */
  site: "https://nowzecom.eskalei.com.br",
  siteExibicao: "nowzecom.eskalei.com.br",
  /* Painel do lojista (apps/admin da plataforma). "Entrar" abre o
     painel; "Criar conta" e os planos abrem o cadastro dele. */
  painel: "https://admin.nowzecom.eskalei.com.br",
  get cadastro() {
    return `${this.painel}/cadastro`;
  },
  /* Acordo de Tratamento de Dados que o lojista aceita no cadastro.
     O texto mora na plataforma; /dpa daqui só encaminha para lá. */
  dpa: "https://www.nowzecom.eskalei.com.br/dpa",

  /* ---- jurídico ---- */
  foro: "Brasília, Distrito Federal",
  /* servidor próprio no Brasil: não há transferência internacional
     de dados a declarar na Política de Privacidade. */
  hospedagem: "servidor próprio localizado no Brasil",

  /* ---- redes sociais ----
     ATENÇÃO: em 11/08/2026 nenhum destes perfis existe ainda. Os
     handles foram definidos pelo cliente, que optou por publicá-los
     mesmo assim. Enquanto os perfis não forem criados, os quatro
     links dão 404 — vire `ativo` para false e os ícones somem do
     rodapé sem que os dados se percam. */
  social: {
    ativo: true,
    perfis: [
      { name: "Instagram", href: "https://instagram.com/nowzecom" },
      { name: "LinkedIn", href: "https://linkedin.com/company/nowzecom" },
      { name: "YouTube", href: "https://youtube.com/@nowzecom" },
      { name: "TikTok", href: "https://tiktok.com/@nowzecom" },
    ],
  },
} as const;

/* Linha de copyright do rodapé. O ano é calculado em vez de escrito
   à mão — mas atenção: as páginas são estáticas, então o valor é
   congelado no momento do build. Ele acompanha a virada de ano no
   primeiro deploy do ano novo, não à meia-noite do dia 31. */
export const copyright = `© ${new Date().getFullYear()} ${empresa.razaoSocial} · CNPJ ${empresa.cnpj}`;
