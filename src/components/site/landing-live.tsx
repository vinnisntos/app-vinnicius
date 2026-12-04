"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";

/* ————————————————————————————————————————————————————————————————
 * Entradas de seção. Sem script, tudo aparece normalmente: o estado
 * escondido só existe depois que `reveal-ready` é posto no <html>.
 * ———————————————————————————————————————————————————————————————— */
export function RevealController() {
  useEffect(() => {
    const root = document.documentElement;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.classList.add("reveal-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, []);
  return null;
}

/* ————————————————————————————————————————————————————————————————
 * Hero: a proteína do dia vira o peso (eixo wght) da palavra "músculo".
 * ———————————————————————————————————————————————————————————————— */
const PROTEIN_TARGET = 130;

export function HeroSentence({ cta }: { cta: string }) {
  const [protein, setProtein] = useState(92);
  const [water, setWater] = useState(1500);
  const [logged, setLogged] = useState(true);
  const remaining = Math.max(0, PROTEIN_TARGET - protein);
  // 0 g → traço fino (200); meta batida → peso máximo (900).
  const weight = Math.round(200 + (Math.min(protein, PROTEIN_TARGET) / PROTEIN_TARGET) * 700);

  return (
    <div className="relative mx-auto w-full max-w-[86rem]">
      <h1 className="font-display relative z-0 text-center text-[clamp(3rem,14vw,15.5rem)] leading-[0.86] text-[#f4d96c] lg:text-[min(17vw,15.5rem)]">
        <span className="hero-line -mt-[0.14em] block overflow-hidden pb-[0.04em] pt-[0.14em]"><span className="block">Perca peso,</span></span>
        <span className="hero-line hero-line-2 -mt-[0.14em] block overflow-hidden pb-[0.04em] pt-[0.14em]">
          <span className="block transition-[font-weight] duration-500 ease-out-expo" style={{ fontWeight: weight }}>não músculo.</span>
        </span>
      </h1>

      {/* Controles do próprio app, vivos, sobre a frase. */}
      <div className="hero-after relative z-10 mt-8 grid gap-3 sm:grid-cols-2 xl:pointer-events-none xl:absolute xl:inset-0 xl:mt-0 xl:block">
        <div data-ui className="pointer-events-auto rounded-[1.25rem] bg-[#1a4429] p-4 text-[#f4d96c] sm:col-span-2 xl:absolute xl:bottom-[8%] xl:left-[1.5%] xl:w-[18rem] xl:-rotate-3 2xl:left-[3%] 2xl:w-[21rem] xl:shadow-[0_24px_60px_-24px_rgb(0_0_0/0.6)]">
          <div className="flex items-baseline justify-between gap-3">
            <label htmlFor="hero-protein" className="text-[0.9375rem] font-semibold">Proteína hoje</label>
            <output htmlFor="hero-protein" className="tabular text-[0.9375rem] font-semibold">{protein} / {PROTEIN_TARGET} g</output>
          </div>
          <input
            id="hero-protein"
            type="range"
            min={0}
            max={PROTEIN_TARGET}
            step={2}
            value={protein}
            onChange={(event) => setProtein(Number(event.target.value))}
            className="hero-range mt-3 w-full"
            aria-describedby="hero-protein-hint"
          />
          <p id="hero-protein-hint" className="mt-2 text-[0.9375rem] text-[#e3d79f]" aria-live="polite">
            {remaining === 0 ? "Meta de proteína batida." : `Faltam ${remaining} g. Arraste e veja o músculo pesar.`}
          </p>
        </div>

        <div data-ui className="pointer-events-auto flex items-center justify-between gap-3 rounded-[1.25rem] bg-[#1a4429] p-4 text-[#f4d96c] xl:absolute xl:bottom-[24%] xl:right-[2%] xl:w-[16rem] xl:rotate-2 2xl:right-[5%] 2xl:w-[17rem] xl:shadow-[0_24px_60px_-24px_rgb(0_0_0/0.6)]">
          <div>
            <p className="text-[0.9375rem] font-semibold">Água</p>
            <p className="tabular text-[0.9375rem] text-[#e3d79f]" aria-live="polite">{(water / 1000).toLocaleString("pt-BR", { minimumFractionDigits: 1 })} de 2,5 L</p>
          </div>
          <button
            type="button"
            onClick={() => setWater((value) => Math.min(value + 250, 2500))}
            className="min-h-11 rounded-full bg-[#f4d96c] px-4 text-[0.9375rem] font-semibold text-[#133621] transition-transform duration-300 ease-premium hover:scale-[1.03] active:scale-95"
          >
            + 250 ml
          </button>
        </div>

        <div data-ui className="pointer-events-auto flex items-center justify-between gap-3 rounded-[1.25rem] bg-[#1a4429] p-4 text-[#f4d96c] xl:absolute xl:bottom-[4%] xl:right-[1.5%] xl:w-[17rem] xl:-rotate-2 2xl:right-[3%] 2xl:w-[19rem] xl:shadow-[0_24px_60px_-24px_rgb(0_0_0/0.6)]">
          <p id="hero-dose" className="text-[0.9375rem] font-semibold">Aplicação de hoje {logged ? "registrada" : "pendente"}</p>
          <button
            type="button"
            role="switch"
            aria-checked={logged}
            aria-labelledby="hero-dose"
            onClick={() => setLogged((value) => !value)}
            className={`flex h-8 w-14 shrink-0 items-center rounded-full p-1 transition-colors duration-300 ease-premium ${logged ? "bg-[#f4d96c]" : "bg-[#0f2a19]"}`}
          >
            <span aria-hidden className={`block size-6 rounded-full transition-[transform,background-color] duration-300 ease-premium ${logged ? "translate-x-6 bg-[#133621]" : "translate-x-0 bg-[#cdbf7d]"}`} />
          </button>
        </div>
      </div>

      <div className="hero-after mt-10 flex flex-col items-center gap-5 text-center lg:mt-24">
        <p className="max-w-[40ch] text-[1.0625rem] leading-relaxed text-[#eef0e6]">
          Para quem usa a caneta com prescrição médica: aplicações, proteína, água e peso em um só lugar, prontos para mostrar na consulta.
        </p>
        <Link href="/cadastro" className="site-button">{cta}</Link>
      </div>
    </div>
  );
}

/* ————————————————————————————————————————————————————————————————
 * Vitrine: a mesma tela do app em três distâncias, presa à rolagem.
 * ———————————————————————————————————————————————————————————————— */
const STAGES = [
  { scale: 1, origin: "50% 50%" },
  { scale: 1.5, origin: "50% 24%" },
  { scale: 1.55, origin: "50% 92%" },
];

export function Showcase({ phone }: { phone: ReactNode }) {
  const [stage, setStage] = useState(0);
  const markers = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setStage(Number((entry.target as HTMLElement).dataset.stage));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    markers.current.forEach((marker) => marker && observer.observe(marker));
    return () => observer.disconnect();
  }, []);

  const current = STAGES[stage];
  return (
    <section id="por-dentro" aria-labelledby="por-dentro-titulo" className="relative md:h-[240vh]">
      <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden>
        {STAGES.map((_, index) => (
          <div key={index} data-stage={index} ref={(element) => { markers.current[index] = element; }} className="h-1/3" />
        ))}
      </div>
      <div className="flex flex-col items-center px-5 py-24 md:sticky md:top-0 md:h-svh md:justify-center md:py-0">
        <h2 id="por-dentro-titulo" className="font-display relative z-10 text-center text-[clamp(2.25rem,10vw,6.5rem)] text-[#f4d96c] md:text-[min(7vw,6.5rem)]">
          <span className="block">O que falta hoje</span>
          <span className={`block transition-[opacity,transform] duration-700 ease-out-expo md:-mt-[0.15em] ${stage >= 1 ? "opacity-100" : "md:translate-y-6 md:opacity-0"}`}>aparece primeiro.</span>
        </h2>
        <div className="relative mt-8 flex w-full max-w-5xl items-start justify-center gap-10 md:mt-6">
          <div className="w-[min(78vw,22rem)] shrink-0 overflow-hidden rounded-[2.25rem] bg-[#0f2a19] p-2.5 md:w-[min(30vw,22rem)]">
            <div
              className="origin-center transition-transform duration-700 ease-out-expo"
              style={{ transform: `scale(${current.scale})`, transformOrigin: current.origin }}
            >
              {phone}
            </div>
          </div>
          <p className={`absolute left-[calc(50%+12rem)] top-0 hidden max-w-[28ch] text-[1.0625rem] leading-relaxed text-[#eef0e6] transition-[opacity,transform] duration-700 ease-out-expo lg:block ${stage === 2 ? "opacity-100" : "translate-y-4 opacity-0"}`}>
            Cada aplicação fica anotada com data, hora e local. Você não precisa lembrar de nada na consulta.
          </p>
        </div>
        <p className="mt-6 max-w-[34ch] text-center text-[1.0625rem] text-[#eef0e6] lg:hidden">
          Proteína do dia no topo, e cada aplicação anotada com data, hora e local.
        </p>
      </div>
    </section>
  );
}

/* ————————————————————————————————————————————————————————————————
 * Compromissos como uma frase só; um acende por vez.
 * ———————————————————————————————————————————————————————————————— */
export function TrustSentence({ items }: { items: string[] }) {
  const [lit, setLit] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setLit((value) => (value + 1) % items.length), 2200);
    return () => clearInterval(id);
  }, [items.length]);
  return (
    <p className="text-[clamp(1.5rem,2.6vw,2.25rem)] font-semibold leading-[1.18] tracking-[-0.015em]">
      <span className="text-[#f4d96c]">Registramos, não receitamos: </span>
      {items.map((item, index) => (
        <span key={item} className={`transition-colors duration-500 ${index === lit ? "text-[#f4d96c]" : "text-[#f4d96c]/55"}`}>
          {item}
          {index === items.length - 1 ? "." : index === items.length - 2 ? " e " : ", "}
        </span>
      ))}
    </p>
  );
}
