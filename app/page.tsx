import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Comparison from "@/components/Comparison";
import Stats from "@/components/Stats";
import Niches from "@/components/Niches";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Features />
      <Comparison />
      <Stats />
      <Niches />
      <Faq />
      <Footer />
    </main>
  );
}
