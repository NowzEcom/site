import Image from "next/image";
import { ArrowRight, Instagram, Linkedin, Wrench, Youtube } from "lucide-react";
import { TikTokMark, WhatsAppMark } from "./ChannelMarks";
import ConsentLink from "./ConsentLink";
import { brand, footer } from "@/data/content";
import Reveal from "./Reveal";

const socialIcons: Record<
  string,
  React.ComponentType<{ size?: number; strokeWidth?: number }>
> = {
  Instagram,
  LinkedIn: Linkedin,
  YouTube: Youtube,
  TikTok: TikTokMark,
};

export default function Footer() {
  return (
    /* bloco preto, corte reto: sem degradê, sem overlay */
    <footer className="surface-dark relative overflow-hidden pt-12 sm:pt-16">
      <div className="wrap relative z-10">
        {/* card de serviço — largura total do container */}
        <Reveal>
          <div className="card-accent relative overflow-hidden">
            <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-[1.5fr_1fr]">
              <div className="px-6 py-6 sm:px-8 sm:py-7">
                <span className="inline-flex items-center gap-2 rounded-control bg-ink/12 px-3 py-1 text-[12px] font-medium uppercase tracking-widest text-ink">
                  <Wrench size={13} strokeWidth={1.75} />
                  {footer.serviceBadge}
                </span>
                {/* sem whitespace-nowrap: a frase pede ~380px e no
                    mobile sobram 279px, então o overflow-hidden do
                    card cortava o final do título. text-balance
                    distribui as linhas quando ela quebra. */}
                <h3 className="heading-tight mt-3 text-balance text-xl font-semibold text-ink sm:text-2xl">
                  {footer.serviceTitle}
                </h3>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink/75">
                  {footer.serviceText}
                </p>
                <a
                  href={footer.serviceCtaHref}
                  className="btn btn-sm btn-primary mt-5"
                >
                  {footer.serviceCtaLabel}
                  <ArrowRight size={16} strokeWidth={1.75} />
                </a>
              </div>

              {/* logo flutuante com anéis saindo do centro */}
              <div className="relative hidden h-full min-h-[130px] items-center justify-center lg:flex">
                <span aria-hidden className="halo-ring" />
                <span aria-hidden className="halo-ring halo-ring--2" />
                <span aria-hidden className="halo-ring halo-ring--3" />
                <Image
                  src="/brand/nowzecom-icon.svg"
                  alt=""
                  width={512}
                  height={512}
                  unoptimized
                  className="logo-float relative z-10 h-28 w-28 rounded-[30px]"
                />
              </div>
            </div>
          </div>
        </Reveal>

        {/* colunas de links */}
        <div className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {footer.columns.map((col, i) => (
            <Reveal key={col.title} delay={i * 0.08}>
              <p className="text-[13px] font-medium uppercase tracking-widest text-white">
                {col.title}
              </p>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/55 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                {/* revogar consentimento mora junto dos documentos legais */}
                {col.title === "Legal" && (
                  <li>
                    <ConsentLink />
                  </li>
                )}
              </ul>
            </Reveal>
          ))}

          {/* quarta coluna: contato direto e redes sociais */}
          {/* ocupa as duas colunas no mobile: em meia coluna (148px) o
              rótulo do botão quebrava em duas linhas e vazava da caixa,
              porque .btn-sm tem altura fixa de 40px */}
          <Reveal
            delay={footer.columns.length * 0.08}
            className="col-span-2 sm:col-span-1"
          >
            <p className="text-[13px] font-medium uppercase tracking-widest text-white">
              {footer.contactLabel}
            </p>
            {/* botão em vez de link solto: o WhatsApp é o canal
                principal da marca e precisa parecer clicável.
                .btn-glass e não .btn-accent porque o card laranja
                logo acima já é o único momento de acento do rodapé. */}
            <a
              href={footer.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-glass mt-4 w-fit whitespace-nowrap"
            >
              <WhatsAppMark size={16} />
              {footer.whatsappCtaLabel}
            </a>

            <a
              href={`mailto:${footer.contactEmail}`}
              className="mt-3 block text-sm text-white/55 transition-colors hover:text-white"
            >
              {footer.contactEmail}
            </a>

            {footer.social.length > 0 && (
              <div className="mt-5 flex items-center gap-2.5">
                {footer.social.map(({ name, href }) => {
                  const Icon = socialIcons[name];
                  return (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      className="flex h-9 w-9 items-center justify-center rounded-control border border-white/12 text-white/70 transition-colors hover:border-accent hover:bg-accent hover:text-ink"
                    >
                      <Icon size={16} strokeWidth={1.75} />
                    </a>
                  );
                })}
              </div>
            )}
          </Reveal>
        </div>

        {/* faixa legal: razão social, CNPJ e endereço são exigidos
            pelo Decreto 7.962/2013 em local de destaque */}
        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 py-5 sm:flex-row sm:items-center sm:justify-between">
          <Image
            src="/brand/nowzecom-lockup-light.svg"
            alt={brand.name}
            width={664}
            height={160}
            unoptimized
            className="h-7 w-auto shrink-0"
          />

          <div className="text-xs leading-relaxed text-white/45 sm:text-right">
            <p>{footer.companyInfo}</p>
          </div>
        </div>
      </div>

      {/* marca d'água gigante */}
      {/* marca d'água recortada: só a metade de cima aparece,
          para não custar 250px de altura ao rodapé */}
      <div
        aria-hidden
        className="pointer-events-none relative h-[70px] select-none overflow-hidden text-center sm:h-[90px]"
      >
        <span className="block text-[13vw] font-semibold leading-[0.72] tracking-tighter text-white/[0.06]">
          {footer.watermark}
        </span>
      </div>
    </footer>
  );
}
