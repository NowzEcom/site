import Header from "./Header";
import Footer from "./Footer";
import Reveal from "./Reveal";

type LegalDocProps = {
  doc: {
    title: string;
    updated: string;
    sections: { heading: string; paragraphs: string[] }[];
  };
};

export default function LegalDoc({ doc }: LegalDocProps) {
  return (
    <main>
      <Header />

      <section className="section pt-40 sm:pt-48">
        <div className="wrap">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <h1 className="section-title">{doc.title}</h1>
              <p className="mt-4 text-sm text-text-muted">{doc.updated}</p>
            </Reveal>

            <div className="mt-12 space-y-10">
              {doc.sections.map((section, i) => (
                <Reveal key={section.heading} delay={Math.min(i * 0.05, 0.3)}>
                  <h2 className="text-xl font-extrabold text-white">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 40)}
                      className="mt-3 text-[15px] leading-relaxed text-white/70"
                    >
                      {paragraph}
                    </p>
                  ))}
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
