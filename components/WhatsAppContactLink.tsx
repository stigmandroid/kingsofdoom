/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * components/WhatsAppContactLink.tsx
 *
 * Responsabilidade:
 * Renderizar links de contato pelo WhatsApp com variantes visuais e rótulos acessíveis.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 25/12/2026
 * ==========================================================
 */

import Image from "next/image";

type WhatsAppContactLinkProps = {
  href: string;
  label: string;
  ariaLabel?: string;
  variant?: "outline" | "primary";
  compact?: boolean;
  navShine?: boolean;
  className?: string;
};

export function WhatsAppContactLink({
  href,
  label,
  ariaLabel,
  variant = "outline",
  compact = false,
  navShine = false,
  className = "",
}: WhatsAppContactLinkProps) {
  const primary = variant === "primary";
  const appearance = primary
    ? "min-h-12 rounded-xl border-amber-400 bg-amber-400 px-6 font-black text-slate-950 hover:bg-amber-300"
    : "min-h-11 min-w-11 rounded-lg border-amber-400/40 bg-slate-950 px-2 font-semibold text-amber-300 hover:bg-amber-400/10 sm:px-3";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      data-kod-nav-shine={navShine ? true : undefined}
      className={`inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap border text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${appearance} ${className}`}
    >
      <Image
        src={primary ? "/brand/whatsapp-black.svg" : "/brand/whatsapp-green.svg"}
        alt=""
        width={18}
        height={18}
        unoptimized
      />
      <span className={compact ? "hidden min-[390px]:inline" : undefined}>{label}</span>
    </a>
  );
}
