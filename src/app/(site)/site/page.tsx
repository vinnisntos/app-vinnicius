import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown, MessageCircle } from "lucide-react";
import { APP_CONFIG } from "@/lib/app-config";
import { formatBRL } from "@/lib/format";
import { monthlyEquivalent, PLAN_IDS, PLANS } from "@/lib/modules/billing/plans";
import { listPlans } from "@/lib/modules/billing/service";
import { getAppSettings, getPublishedFaq } from "@/lib/modules/conta/repository";
import { toPublicSettings } from "@/lib/api/mappers";
import { DataScreen, HomeScreen, PhoneFrame, ProgressScreen, WordChip, WorkoutScreen } from "@/components/site/app-screens";
import { HeroSentence, RevealController, Showcase, TrustSentence } from "@/components/site/landing-live";
import { SiteStickyCta } from "@/components/site/site-sticky-cta";
import { UtmCapture } from "@/components/site/utm-capture";
import type { BillingPlan, PlansResponse } from "@/types/database";

const title = "Começou a caneta? Não perca músculo junto com o peso";
const description = "Registre aplicações, proteína, água e peso em um só lugar e leve tudo organizado para a consulta. Para quem faz tratamento para emagrecer com prescrição médica.";
export const metadata: Metadata = {
  title,
  description,
  robots: { index: true, follow: true },
  alternates: { canonical: APP_CONFIG.url },
  openGraph: { title: `${APP_CONFIG.name} | ${title}`, description, url: `${APP_CONFIG.url}/site`, siteName: APP_CONFIG.name, locale: "pt_BR", type: "website" },
};

/** Vitrine sem banco (build/instabilidade): preços do catálogo, sem contagem de vagas. */
const fallbackPlans: PlansResponse = {
  trial_days: 7,
  plans: PLAN_IDS.map((id) => ({
    id,
    name: PLANS[id].name,
    price: PLANS[id].price,
    months: PLANS[id].months,
    recurring: PLANS[id].recurring,
    pix_only: PLANS[id].pixOnly,
    monthly_equivalent: monthlyEquivalent(PLANS[id]),
    seats_left: null,
  })),
};

/** Perguntas que o próprio produto responde — usadas só se o FAQ publicado não carregar. */
const fallbackFaq = [
  { id: "dose", question: "O app sugere dose ou intervalo da caneta?", answer: "Não. O app só registra o que o seu médico prescreveu. Dose, troca de dose e intervalo são sempre decisão dele." },
  { id: "cartao", question: "Preciso de cartão para testar?", answer: "Não. O teste grátis não pede cartão. Você só escolhe um plano se quiser continuar." },
  { id: "dados", question: "O que acontece com meus dados de saúde?", answer: "São seus. Não enviamos dados de saúde para ferramentas de terceiros, e você pode exportar ou apagar tudo direto no app." },
  { id: "treino", question: "Preciso de academia para os treinos de força?", answer: "Não. Há treinos prontos para fazer em casa ou na academia, para preservar massa magra enquanto você emagrece." },
  { id: "consulta", question: "Como levo os registros para a consulta?", answer: "Aplicações, peso e medidas ficam organizados por data. Você mostra na tela ou exporta o arquivo." },
  { id: "cancelar", question: "Posso cancelar quando quiser?", answer: "Sim. No plano mensal você cancela direto no app, sem falar com ninguém." },
];

const commitments = [
  "nunca sugerimos dose",
  "nem mudamos o intervalo",
  "não repassamos seus dados de saúde",
  "você exporta ou apaga tudo quando quiser",
];

function planLine(plan: BillingPlan) {
  if (plan.id === "fundador") {
    const seats = plan.seats_left === null ? "" : plan.seats_left === 0 ? " Esgotado." : plan.seats_left === 1 ? " Resta 1 vaga." : ` Restam ${plan.seats_left} vagas.`;
    return `Fundador: ${formatBRL(plan.price)} à vista no Pix, 12 meses de acesso, sem renovação.${seats}`;
  }
  if (plan.id === "anual") return `Anual: ${formatBRL(plan.price)} por ano, o mesmo que ${formatBRL(plan.monthly_equivalent)} por mês.`;
  return `Mensal: ${formatBRL(plan.price)} por mês, no Pix, boleto ou cartão.`;
}

export default async function SitePage() {
  const [faqResult, settingsResult, plansResult] = await Promise.allSettled([getPublishedFaq(), getAppSettings(), listPlans()]);
  const published = faqResult.status === "fulfilled" ? faqResult.value.slice(0, 6) : [];
  const faqs = published.length > 0 ? published : fallbackFaq;
  const support = settingsResult.status === "fulfilled" && settingsResult.value ? toPublicSettings(settingsResult.value).support_whatsapp_url : null;
  const { plans, trial_days: trialDays } = plansResult.status === "fulfilled" ? plansResult.value : fallbackPlans;
  const order = { mensal: 0, anual: 1, fundador: 2 } as const;
  const sortedPlans = [...plans].sort((a, b) => order[a.id] - order[b.id]);
  const monthly = sortedPlans.find((plan) => plan.id === "mensal") ?? sortedPlans[0];
  const cta = `Começar grátis por ${trialDays} dias`;

  return <main className="overflow-x-clip text-[#eef0e6]">
    <UtmCapture />
    <RevealController />

    {/* 1 · A frase é o layout */}
    <section className="flex min-h-[calc(100svh-5.5rem)] flex-col justify-center px-5 pb-20 pt-10 md:px-8 md:pb-28">
      <HeroSentence cta={cta} />
    </section>

    {/* 2 · A tela do app em três distâncias */}
    <Showcase phone={<HomeScreen />} />

    {/* 3 · Recursos: um parágrafo com imagens no lugar das palavras */}
    <section aria-labelledby="recursos-titulo" className="mx-auto max-w-[90rem] px-5 py-32 md:px-8 md:py-48">
      <h2 id="recursos-titulo" className="sr-only">O que o app faz</h2>
      <div data-reveal>
        <p className="max-w-[34ch] text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-[1.22] tracking-[-0.02em] text-[#f4d96c]">
          Anote cada aplicação <WordChip>08:30</WordChip>, bata a proteína do dia <WordChip>+30 g</WordChip> e beba água até a meta <WordChip>2,5 L</WordChip>. O resto o app organiza para a consulta.
        </p>
        <div className="mt-16 flex flex-col gap-6 md:ml-[50%] md:mt-20">
          <p className="max-w-[44ch] text-[1.0625rem] leading-relaxed">Com menos apetite, o risco é comer de menos. O app mostra quanto falta, avisa quando o dia ficou curto de proteína e traz treinos de força, em casa ou na academia, para o peso que sai não ser músculo.</p>
          <Link href="/cadastro" className="site-button w-fit">{cta}</Link>
        </div>
      </div>
    </section>

    {/* 4 · O app inteiro: três telas reais */}
    <section aria-labelledby="telas-titulo" className="mx-auto max-w-[90rem] md:px-8" data-reveal>
      <h2 id="telas-titulo" className="sr-only">Telas do app</h2>
      <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pb-0">
        {[
          { screen: <HomeScreen />, caption: "Início: o que falta hoje e a próxima ação." },
          { screen: <ProgressScreen />, caption: "Saúde: peso da semana e cada aplicação." },
          { screen: <WorkoutScreen />, caption: "Força: treinos prontos para casa ou academia." },
        ].map(({ screen, caption }, index) => (
          <figure key={caption} className={`w-[78vw] max-w-[22rem] shrink-0 snap-center md:w-auto md:max-w-none ${index === 1 ? "md:translate-y-16" : ""}`}>
            <PhoneFrame>{screen}</PhoneFrame>
            <figcaption className="mt-4 text-[0.9375rem] text-[#e3d79f]">{caption}</figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-2 px-5 text-[0.8125rem] text-[#e3d79f] md:mt-20 md:px-0">Telas do app com dados de exemplo.</p>
    </section>

    {/* 5 · Confiança: compromissos como uma frase */}
    <section aria-labelledby="confianca-titulo" className="mx-auto max-w-[90rem] px-5 py-32 md:px-8 md:py-48">
      <h2 id="confianca-titulo" className="sr-only">Nossos compromissos</h2>
      <div className="grid gap-12 md:grid-cols-12" data-reveal>
        <div className="md:col-span-8"><TrustSentence items={commitments} /></div>
        <div className="md:col-span-4 md:pt-2">
          <PhoneFrame className="rounded-[1.75rem] p-2"><DataScreen /></PhoneFrame>
          <p className="mt-4 max-w-[38ch] text-[1.0625rem] leading-relaxed">Siga sempre a orientação do seu médico. O {APP_CONFIG.name} é uma ferramenta de registro e não substitui acompanhamento médico.</p>
        </div>
      </div>
    </section>

    {/* 6 · Preço: uma frase com o preço dentro */}
    <section id="preco" aria-labelledby="preco-titulo" className="flex min-h-[80svh] flex-col justify-center bg-[#f4d96c] px-5 py-28 text-[#133621] md:px-8">
      <div className="mx-auto w-full max-w-[90rem]" data-reveal>
        <h2 id="preco-titulo" className="font-display text-[clamp(2.5rem,11vw,9.5rem)] leading-[0.95]">
          {trialDays} dias grátis,<br />
          depois <span className="tabular inline-block rounded-[0.12em] bg-[#133621] px-[0.15em] text-[#f4d96c]">{formatBRL(monthly.price).replace(/\s/g, " ")}</span>.
        </h2>
        <div className="mt-14 grid items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="max-w-[46ch] text-[1.0625rem] leading-relaxed">Por mês, com tudo incluído: aplicações, proteína, água, peso e medidas, treinos de força, lembretes e comunidade. Sem cartão para testar, cancele quando quiser.</p>
            <ul className="mt-6 space-y-2 text-[1.0625rem]">
              {sortedPlans.filter((plan) => plan.id !== "mensal").map((plan) => (
                <li key={plan.id} className={plan.seats_left === 0 ? "opacity-60" : ""}>{planLine(plan)}</li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-5 md:text-right">
            <Link href="/cadastro" className="site-button site-button-ink w-full md:w-auto">{cta}</Link>
          </div>
        </div>
      </div>
    </section>

    {/* 7 · Perguntas: título largo, perguntas recuadas */}
    <section id="perguntas" aria-labelledby="perguntas-titulo" className="mx-auto max-w-[90rem] px-5 py-32 md:px-8 md:py-48">
      <h2 id="perguntas-titulo" className="font-display text-[clamp(2.25rem,10vw,6.5rem)] text-[#f4d96c] md:text-[min(7vw,6.5rem)]">Perguntas de quem<br />está começando</h2>
      <div className="mt-16 grid gap-12 md:mt-20 md:grid-cols-12" data-reveal>
      <div className="md:col-span-8 md:col-start-5">
        {faqs.map((faq) => (
          <details key={faq.id} className="faq-row group -mx-5 rounded-[1.25rem] px-5 py-5 transition-colors duration-300 open:bg-[#1a4429] md:-mx-6 md:px-6">
            <summary className="flex cursor-pointer items-center justify-between gap-6 text-[1.1875rem] font-medium text-[#eef0e6] md:text-[1.375rem] outline-none focus-visible:text-[#f4d96c]">
              {faq.question}
              <ChevronDown className="faq-chevron size-6 shrink-0 text-[#f4d96c] transition-transform duration-300 ease-premium" aria-hidden />
            </summary>
            <p className="mt-4 max-w-[52ch] text-[1.0625rem] leading-relaxed text-[#eef0e6]">{faq.answer}</p>
          </details>
        ))}
        <Link href="/faq" className="site-link mt-10 inline-block text-[1.0625rem] font-medium text-[#f4d96c]">Ver toda a ajuda</Link>
      </div>
      </div>
    </section>

    {/* 8 · Convite sobre o nome cortado */}
    <footer className="relative flex min-h-svh flex-col overflow-hidden bg-[#f4d96c] px-5 pt-24 text-[#133621] md:px-8">
      <div className="mx-auto grid w-full max-w-[90rem] gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="font-display text-[clamp(2.25rem,10vw,6.5rem)] md:text-[min(7vw,6.5rem)]">Comece hoje,<br />com tudo anotado.</p>
          <Link href="/cadastro" className="site-button site-button-ink mt-10 w-full sm:w-auto">{cta}</Link>
        </div>
        <nav aria-label="Links institucionais" className="flex flex-col gap-3 text-[1.0625rem] font-medium lg:col-span-3 lg:col-start-10">
          <Link href="/login" className="site-link w-fit">Entrar</Link>
          <Link href="/faq" className="site-link w-fit">Ajuda</Link>
          <Link href="/termos" className="site-link w-fit">Termos de uso</Link>
          <Link href="/privacidade" className="site-link w-fit">Privacidade</Link>
          {support ? <a href={support} target="_blank" rel="noopener noreferrer" className="site-link inline-flex w-fit items-center gap-1.5"><MessageCircle className="size-4" aria-hidden />WhatsApp de suporte</a> : null}
        </nav>
      </div>
      <div className="mx-auto mt-auto w-full max-w-[90rem] pt-20">
        <div className="flex flex-wrap justify-between gap-2 text-[0.8125rem]">
          <span>Siga sempre a orientação do seu médico.</span>
          <span>© {new Date().getFullYear()} {APP_CONFIG.name}</span>
        </div>
      </div>
      <p aria-hidden className="font-display pointer-events-none -mb-[0.06em] mt-2 translate-y-[18%] select-none whitespace-nowrap text-[clamp(8rem,30vw,30rem)] leading-[0.8]">{APP_CONFIG.name}</p>
    </footer>

    <SiteStickyCta label={cta} />
  </main>;
}
