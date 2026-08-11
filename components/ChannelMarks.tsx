/* Marcas monocromáticas simplificadas de Google, Meta e TikTok.
   São glifos estilizados desenhados aqui, NÃO os arquivos oficiais das
   marcas — desenhados em currentColor justamente para poderem piscar
   laranja junto com a luz. Substituir pelos SVGs oficiais quando houver
   autorização de uso. */

type MarkProps = { size?: number; className?: string };

export function GoogleMark({ size = 22, className }: MarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      className={className}
      aria-hidden
    >
      <path d="M21 12a9 9 0 1 1-2.64-6.36" />
      <path d="M21.4 12H13" />
    </svg>
  );
}

export function MetaMark({ size = 22, className }: MarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      className={className}
      aria-hidden
    >
      <path d="M2.6 15.2c0-4.6 2.2-8 5-8 2 0 3.3 1.6 4.4 3.6 1.1 2 2.4 4.4 4.4 4.4 2.3 0 3.4-2 3.4-4.2 0-2.6-1.3-4.8-3.4-4.8-2.8 0-5 3.6-6.4 7.2-1 2.6-2 4.6-3.8 4.6-2 0-3.6-1.4-3.6-2.8Z" />
    </svg>
  );
}

export function WhatsAppMark({ size = 22, className }: MarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {/* balão com a aba embaixo à esquerda */}
      <path d="M20.4 11.7a8.3 8.3 0 0 1-12.4 7.2L3.6 20l1.2-4.2a8.3 8.3 0 1 1 15.6-4.1Z" />
      {/* fone simplificado */}
      <path d="M9.6 9.1c.2-.5.5-.5.8-.5h.5c.2 0 .4 0 .6.5l.7 1.7c.1.2 0 .4-.1.5l-.4.5c-.1.2-.2.3 0 .5a6 6 0 0 0 2.5 2.2c.2.1.4.1.5 0l.5-.5c.2-.2.3-.2.5-.1l1.7.8c.2.1.3.3.3.5 0 .6-.4 1.2-.9 1.4-.5.2-1.1.3-2.8-.4a9 9 0 0 1-4.6-4.6c-.6-1.5-.5-2.1-.3-2.5Z" />
    </svg>
  );
}

export function TikTokMark({ size = 22, className }: MarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M14.2 3v11.4a3.7 3.7 0 1 1-3.7-3.7" />
      <path d="M14.2 3.2c.5 2.7 2.6 4.7 5.3 5" />
    </svg>
  );
}
