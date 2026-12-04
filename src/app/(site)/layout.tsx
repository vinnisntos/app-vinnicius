import type { ReactNode } from "react";
import Link from "next/link";
import { APP_CONFIG } from "@/lib/app-config";

/** Site público: sempre no campo verde-garrafa com tinta ouro (ver .site-shell). */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return <div className="site-shell min-h-dvh">
    <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#f4d96c] focus:px-4 focus:py-2 focus:text-[#133621]">Pular para o conteúdo</a>
    <header className="relative z-40">
      <div className="mx-auto flex max-w-[90rem] items-center justify-between gap-4 px-5 py-5 md:px-8 md:py-7">
        <Link href="/site" className="font-display text-[1.75rem] text-[#f4d96c]">{APP_CONFIG.name}</Link>
        <nav aria-label="Seções" className="hidden items-center gap-8 text-[0.9375rem] font-medium text-[#eef0e6] lg:flex">
          <Link href="/site#por-dentro" className="hover:text-[#f4d96c]">Por dentro</Link>
          <Link href="/site#preco" className="hover:text-[#f4d96c]">Preço</Link>
          <Link href="/site#perguntas" className="hover:text-[#f4d96c]">Perguntas</Link>
        </nav>
        <div className="flex items-center gap-5">
          <Link href="/login" className="site-link text-[0.9375rem] font-medium text-[#eef0e6]">Entrar</Link>
          <Link href="/cadastro" className="site-button hidden min-h-11 px-5 py-2.5 text-[0.9375rem] sm:inline-flex">Começar grátis</Link>
        </div>
      </div>
    </header>
    <div id="conteudo">{children}</div>
  </div>;
}
