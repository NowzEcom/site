import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PedidosNoMapa from "@/components/home/PedidosNoMapa";
import Plataforma from "@/components/home/Plataforma";
import Operacao from "@/components/home/Operacao";
import Vitrine from "@/components/home/Vitrine";
import Catalogo from "@/components/home/Catalogo";
import Canais from "@/components/home/Canais";
import Extensibilidade from "@/components/home/Extensibilidade";
import Visibilidade from "@/components/home/Visibilidade";
import Estrutura from "@/components/home/Estrutura";
import ParaQuem from "@/components/home/ParaQuem";
import PlanosTeaser from "@/components/home/PlanosTeaser";
import CtaFinal from "@/components/home/CtaFinal";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

/* Ordem da página = narrativa.

   o que você ganha (Hero, PedidosNoMapa)
     → o que organiza (Plataforma)
       → como funciona (Operação, Vitrine, Catálogo, Canais)
         → o que permite (Extensibilidade, Visibilidade)
           → o que defende (Estrutura)
             → para quem é (ParaQuem, Planos)
               → como começar (FAQ, CTA, onboarding no rodapé)

   As faixas alternam creme e branco (`.section-alt`) para dar ritmo
   sem introduzir cor nova; os dois blocos escuros — o diagrama da
   plataforma e a faixa de posicionamento — marcam os dois momentos
   em que a página para de listar e passa a argumentar. */
export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <PedidosNoMapa />
      <Plataforma />
      <Operacao />
      <Vitrine />
      <Catalogo />
      <Canais />
      <Extensibilidade />
      <Visibilidade />
      <Estrutura />
      <ParaQuem />
      <PlanosTeaser />
      <Faq />
      <CtaFinal />
      <Footer />
    </main>
  );
}
