/* taste-skill-ignore-file: fragmentos reais da interface do app (data-ui) — bordas, sombras e anéis são do próprio produto. */
import type { ReactNode } from "react";
import { MEDICATION_DISCLAIMER } from "@/types/database";

/**
 * Telas do próprio app, desenhadas em HTML com os valores do tema claro.
 * São a imagem mais honesta do produto: nítidas em qualquer tamanho e
 * sempre sobre o assunto. Dados de exemplo.
 */
const PAPER = "#efeee6";
const CARD = "#fbfaf5";

function Ring({ percent, size = "size-14" }: { percent: number; size?: string }) {
  return (
    <div className={`flex ${size} shrink-0 items-center justify-center rounded-full`} style={{ background: `conic-gradient(#4cb978 ${percent}%, #e5e5da ${percent}% 100%)` }}>
      <span className="tabular flex size-[78%] items-center justify-center rounded-full bg-[#fdfcf8] text-xs font-bold text-[#10241a]">{percent}%</span>
    </div>
  );
}

/** Moldura de celular: bezel verde escuro + tela em papel. */
export function PhoneFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-[2.25rem] bg-[#0f2a19] p-2.5 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] ring-1 ring-[#f4d96c]/15 ${className}`}>
      {children}
    </div>
  );
}

/** Início do app: proteína, "Agora" e a última aplicação. */
export function HomeScreen() {
  return (
    <div data-ui className="space-y-3 rounded-[1.75rem] p-4 text-left text-[#10241a]" style={{ background: PAPER }}>
      <div className="flex items-center justify-between px-1 pt-1">
        <p className="font-display text-[1.3rem] leading-none">Bom dia, Lúcia</p>
        <p className="text-xs font-medium text-[#354a3e]">qui, 12 mar</p>
      </div>
      <div className="rounded-2xl p-4 shadow-[0_12px_32px_-18px_rgb(16_36_26/0.25)]" style={{ background: CARD }}>
        <p className="text-xs font-semibold text-[#354a3e]">Proteína de hoje</p>
        <div className="mt-1 flex items-center justify-between gap-3">
          <p className="font-display tabular text-[1.6rem] leading-none text-[#1d6a3e]">Faltam 38 g</p>
          <Ring percent={71} />
        </div>
        <p className="tabular mt-1 text-xs text-[#354a3e]">92 de 130 g no dia</p>
      </div>
      <div className="rounded-2xl bg-[#133621] p-4 text-[#efe7c4]">
        <p className="text-xs font-semibold text-[#f4d96c]">Agora</p>
        <p className="mt-1 text-[0.95rem] font-bold leading-snug">Beber 250 ml — você está 500 ml atrás do ritmo</p>
      </div>
      <div className="rounded-2xl p-4" style={{ background: CARD }}>
        <p className="text-xs font-semibold text-[#354a3e]">Aplicação registrada</p>
        <dl className="mt-2 space-y-1.5 text-[0.8rem]">
          {[["Data", "Quinta, 08:30"], ["Dose", "conforme prescrita"], ["Local", "Abdômen, lado direito"]].map(([term, value]) => (
            <div key={term} className="flex justify-between gap-3"><dt className="text-[#56675c]">{term}</dt><dd className="text-right font-medium">{value}</dd></div>
          ))}
        </dl>
        <p className="mt-2 text-[0.65rem] leading-snug text-[#56675c]">{MEDICATION_DISCLAIMER}</p>
      </div>
    </div>
  );
}

const WEEK = [86.4, 86.1, 85.9, 85.9, 85.6, 85.3, 85.1];
const DAYS = ["S", "T", "Q", "Q", "S", "S", "D"];

/** Saúde: peso da semana e histórico de aplicações — o que vai para a consulta. */
export function ProgressScreen() {
  const min = Math.min(...WEEK);
  const max = Math.max(...WEEK);
  return (
    <div data-ui className="space-y-3 rounded-[1.75rem] p-4 text-left text-[#10241a]" style={{ background: PAPER }}>
      <p className="font-display px-1 pt-1 text-[1.3rem] leading-none">Saúde</p>
      <div className="rounded-2xl p-4" style={{ background: CARD }}>
        <div className="flex items-baseline justify-between">
          <p className="text-xs font-semibold text-[#354a3e]">Peso · 7 dias</p>
          <p className="tabular text-xs font-semibold text-[#1d6a3e]">−1,3 kg</p>
        </div>
        <p className="font-display tabular mt-1 text-[1.6rem] leading-none">85,1 kg</p>
        <div className="mt-3 flex h-20 items-end gap-1.5" aria-hidden>
          {WEEK.map((weight, index) => (
            <div key={index} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
              <div className={`w-full shrink-0 rounded-md ${index === WEEK.length - 1 ? "bg-[#1a4a2e]" : "bg-[#1a4a2e]/20"}`} style={{ height: `${(30 + ((weight - min) / (max - min)) * 70) * 0.8}%` }} />
              <span className="text-[0.6rem] text-[#56675c]">{DAYS[index]}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-2xl p-4" style={{ background: CARD }}>
        <p className="text-xs font-semibold text-[#354a3e]">Aplicações</p>
        <ul className="mt-2 space-y-2 text-[0.8rem]">
          {[["12 mar", "Abdômen, direito"], ["5 mar", "Abdômen, esquerdo"], ["26 fev", "Coxa, direita"]].map(([day, place]) => (
            <li key={day} className="flex items-center justify-between gap-3">
              <span className="tabular font-medium">{day}</span>
              <span className="text-[#56675c]">{place}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Força: treino do dia com séries. */
export function WorkoutScreen() {
  return (
    <div data-ui className="space-y-3 rounded-[1.75rem] p-4 text-left text-[#10241a]" style={{ background: PAPER }}>
      <p className="font-display px-1 pt-1 text-[1.3rem] leading-none">Força em casa</p>
      <div className="rounded-2xl p-4" style={{ background: CARD }}>
        <p className="text-xs font-semibold text-[#354a3e]">Treino A · 35 min</p>
        <ul className="mt-3 space-y-2.5 text-[0.85rem]">
          {[["Agachamento", "3 × 12", true], ["Remada com elástico", "3 × 10", true], ["Flexão inclinada", "3 × 8", false], ["Ponte de glúteo", "3 × 15", false]].map(([name, sets, done]) => (
            <li key={String(name)} className="flex items-center gap-3">
              <span className={`flex size-5 shrink-0 items-center justify-center rounded-md text-[0.65rem] font-bold ${done ? "bg-[#4cb978] text-[#072012]" : "bg-[#e5e5da]"}`}>{done ? "✓" : ""}</span>
              <span className="flex-1 font-medium">{name}</span>
              <span className="tabular text-[#56675c]">{sets}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-2xl bg-[#133621] p-4 text-[#efe7c4]">
        <p className="text-xs font-semibold text-[#f4d96c]">Por que força?</p>
        <p className="mt-1 text-[0.85rem] leading-snug">Treinar força ajuda a preservar massa magra enquanto o peso cai.</p>
      </div>
    </div>
  );
}

/** Conta: exportar e excluir — prova do compromisso com os dados. */
export function DataScreen() {
  return (
    <div data-ui className="space-y-3 rounded-[1.5rem] p-4 text-left text-[#10241a]" style={{ background: PAPER }}>
      <div className="rounded-2xl p-4" style={{ background: CARD }}>
        <p className="text-sm font-semibold">Seus dados</p>
        <p className="mt-1 text-xs leading-snug text-[#56675c]">Tudo o que você registrou, em um arquivo, quando quiser.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="rounded-full bg-[#1a4a2e] px-3.5 py-2 text-xs font-semibold text-[#f6f1da]">Exportar meus dados</span>
          <span className="rounded-full bg-[#a3243b]/10 px-3.5 py-2 text-xs font-semibold text-[#a3243b]">Excluir conta</span>
        </div>
      </div>
      <div className="rounded-2xl p-4" style={{ background: CARD }}>
        <p className="text-sm font-semibold">Dados de saúde</p>
        <p className="mt-1 text-xs leading-snug text-[#56675c]">Usados só para o app funcionar. Não enviamos para ferramentas de terceiros.</p>
      </div>
    </div>
  );
}

/** Chip de interface do tamanho de uma palavra, para frases com "imagem no lugar da palavra". */
export function WordChip({ children }: { children: ReactNode }) {
  return (
    <span data-ui className="tabular mx-[0.08em] inline-flex h-[1.05em] items-center rounded-[0.3em] bg-[#f4d96c] px-[0.35em] align-[-0.12em] text-[0.62em] font-bold leading-none text-[#133621]">
      {children}
    </span>
  );
}
