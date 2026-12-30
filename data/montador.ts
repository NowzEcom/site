/* =========================================================
   MONTADOR DA PRIMEIRA DOBRA — conteúdo da loja de exemplo.

   Tudo aqui é ilustrativo: nomes, produtos e preços não são de
   lojas reais. A etiqueta `rotulo` diz isso na própria prévia.
   ========================================================= */

type Produto = { foto: string; nome: string; preco: string; selo: string };

const produtos = {
  luminaria: { foto: "/montador/luminaria.jpg", nome: "Luminária cogumelo", preco: "R$ 290", selo: "Novo" },
  jarro: { foto: "/montador/jarro.jpg", nome: "Jarro canelado", preco: "R$ 189", selo: "-15%" },
  banco: { foto: "/montador/banco.jpg", nome: "Banco tripé", preco: "R$ 420", selo: "Novo" },
  bolsa: { foto: "/montador/bolsa.jpg", nome: "Bolsa meia-lua", preco: "R$ 360", selo: "Novo" },
  fone: { foto: "/montador/fone.jpg", nome: "Fone sem fio", preco: "R$ 540", selo: "-10%" },
  tenis: { foto: "/montador/tenis.jpg", nome: "Tênis retrô", preco: "R$ 399", selo: "-20%" },
} satisfies Record<string, Produto>;

export const ramos = [
  {
    nome: "Decoração",
    menu: "Decoração",
    frase: "Peças boas para casa boa.",
    anuncio: "Frete grátis acima de R$ 299",
    capa: produtos.luminaria,
    itens: [produtos.jarro, produtos.banco, produtos.luminaria],
  },
  {
    nome: "Moda",
    menu: "Moda",
    frase: "Feito para sair com você.",
    anuncio: "Lançamento novo toda sexta",
    capa: produtos.tenis,
    itens: [produtos.bolsa, produtos.tenis, produtos.fone],
  },
  {
    nome: "De tudo um pouco",
    menu: "Achados",
    frase: "Achados para todo dia.",
    anuncio: "10% na primeira compra",
    capa: produtos.fone,
    itens: [produtos.fone, produtos.bolsa, produtos.jarro],
  },
];

/* `sobre` é o texto em cima da cor; `noBranco` é a cor do logo e dos
   preços — laranja e rosa não têm contraste como texto no branco,
   então viram tinta. */
export const cores = [
  { nome: "Laranja", cor: "#ff6b2c", sobre: "#14110f", clara: "#ffe9df", noBranco: "#14110f" },
  { nome: "Verde", cor: "#1f5c45", sobre: "#ffffff", clara: "#e2ede7", noBranco: "#1f5c45" },
  { nome: "Azul", cor: "#24479a", sobre: "#ffffff", clara: "#e3e9f6", noBranco: "#24479a" },
  { nome: "Vinho", cor: "#8a2444", sobre: "#ffffff", clara: "#f5e3e9", noBranco: "#8a2444" },
  { nome: "Rosa", cor: "#f4a9b8", sobre: "#14110f", clara: "#fdeef1", noBranco: "#14110f" },
  { nome: "Preto", cor: "#14110f", sobre: "#ffffff", clara: "#ece8e4", noBranco: "#14110f" },
];

export const estilos = ["Moderna", "Clássica", "Marcante"];

export const inicial = { nome: "Casa Lume", ramo: 0, cor: 1, estilo: 1 };

/* computador: demonstração automática, roda uma vez e para no primeiro toque */
export const demonstracao = [
  { nome: "Meia Lua", ramo: 1, cor: 3, estilo: 1 },
  { nome: "Pista", ramo: 1, cor: 2, estilo: 2 },
  { nome: "Achadinhos", ramo: 2, cor: 4, estilo: 0 },
  { nome: "Casa Lume", ramo: 0, cor: 1, estilo: 1 },
];

/* celular e tablet em pé: sem controles, estas lojas se revezam em laço.
   A primeira é igual à loja `inicial`. */
export const lojas = [
  { ...ramos[0], loja: "Casa Lume", cor: 1, estilo: 1 },
  {
    loja: "Pista",
    cor: 2,
    estilo: 2,
    menu: "Moda",
    frase: "Feito para sair com você.",
    anuncio: "Lançamento novo toda sexta",
    capa: produtos.tenis,
    itens: [produtos.bolsa, produtos.tenis, produtos.fone],
  },
  {
    loja: "Achadinhos",
    cor: 4,
    estilo: 0,
    menu: "Achados",
    frase: "Achados para todo dia.",
    anuncio: "10% na primeira compra",
    capa: produtos.fone,
    itens: [produtos.bolsa, produtos.jarro, produtos.fone],
  },
  {
    loja: "Meia Lua",
    cor: 3,
    estilo: 1,
    menu: "Bolsas",
    frase: "A bolsa que vai com tudo.",
    anuncio: "Troca grátis em 30 dias",
    capa: produtos.bolsa,
    itens: [produtos.tenis, produtos.bolsa, produtos.fone],
  },
  {
    loja: "Cantinho",
    cor: 0,
    estilo: 0,
    menu: "Móveis",
    frase: "Um canto novo na sua casa.",
    anuncio: "Entrega em todo o Brasil",
    capa: produtos.banco,
    itens: [produtos.luminaria, produtos.jarro, produtos.banco],
  },
  {
    loja: "Forma",
    cor: 5,
    estilo: 2,
    menu: "Cerâmica",
    frase: "Feito à mão, peça por peça.",
    anuncio: "Peças novas todo mês",
    capa: produtos.jarro,
    itens: [produtos.banco, produtos.luminaria, produtos.jarro],
  },
];

export const textos = {
  nome: "Nome da loja",
  ramo: "O que vende",
  cor: "Cor da marca",
  estilo: "Estilo",
  semNome: "Sua loja",
  rotulo: "Exemplo ilustrativo",
  laco: "Exemplos de lojas com nomes, produtos, cores e estilos diferentes",
};
