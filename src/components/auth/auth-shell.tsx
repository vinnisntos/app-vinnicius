import type { ReactNode } from "react";
import Link from "next/link";
import { Logo } from "@/components/layout/logo";

/**
 * Tela dividida: à esquerda o campo verde-garrafa com uma natureza-morta
 * (proteína, água — a matéria do tratamento); à direita o formulário em papel.
 * No celular, só o formulário, com a marca no topo.
 */
export function AuthShell({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children: ReactNode }) {
  return (
    <main className="app-ambient grid min-h-dvh lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
      <aside className="relative hidden overflow-hidden bg-[#133621] text-[#f4d96c] lg:flex lg:flex-col lg:justify-between lg:p-12">
        <Link href="/site" className="relative z-10 w-fit rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-[#f4d96c]/50" aria-label="Página inicial do Life OS">
          <span className="font-display text-2xl">Life OS</span>
        </Link>
        <figure className="relative z-10 mx-auto my-10 w-full max-w-md">
          <div className="overflow-hidden rounded-[1.75rem] ring-1 ring-[#f4d96c]/15">
            {/* eslint-disable-next-line @next/next/no-img-element -- imagem estática local, já recortada e comprimida */}
            <img src="/site/ovos.jpg" alt="Pintura de uma jarra branca e dois ovos sobre uma toalha verde" width={1400} height={1154} className="aspect-[4/5] w-full object-cover" />
          </div>
          <figcaption className="mt-3 text-sm text-[#e3d79f]">Roger Fry, “Natureza-morta: jarra e ovos”, 1911. Domínio público.</figcaption>
        </figure>
        <p className="font-display relative z-10 max-w-md text-[clamp(3rem,5vw,4.75rem)]">Perca peso,<br />não músculo.</p>
      </aside>
      <div className="flex items-center justify-center px-5 py-10 [padding-top:max(2.5rem,env(safe-area-inset-top))] [padding-bottom:max(2.5rem,env(safe-area-inset-bottom))] sm:px-8">
        <div className="w-full max-w-[26rem]">
          <Logo className="rise-in mb-12 lg:hidden" />
          <section className="rise-in rise-in-1">
            <p className="text-sm font-semibold text-brand-strong">{eyebrow}</p>
            <h1 className="font-display mt-3 text-[clamp(2.75rem,9vw,3.75rem)] text-foreground">{title}</h1>
            <p className="mt-4 max-w-[36ch] text-base leading-relaxed text-text-secondary">{description}</p>
            <div className="mt-9">{children}</div>
          </section>
        </div>
      </div>
    </main>
  );
}
