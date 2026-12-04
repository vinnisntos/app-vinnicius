import { cn } from "@/lib/utils";
import { APP_CONFIG } from "@/lib/app-config";

/**
 * Marca: quadrado verde-garrafa com o pulso de "vida" (ECG) em ouro — a mesma
 * peça do favicon (src/app/icon.svg) e dos ícones PWA. Ver docs/05-design-system.md.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("shrink-0", className)} aria-hidden>
      <rect width="24" height="24" rx="7" fill="#133621" />
      <rect width="23" height="23" x=".5" y=".5" rx="6.5" fill="none" stroke="#F4D96C" strokeOpacity=".18" />
      <path
        d="M3.5 13h3.2l2-5.2L12 18l2.3-5h6.2"
        stroke="#F4D96C"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <LogoMark className="size-8" />
      <span className="font-display text-[1.375rem] leading-none text-foreground">
        {APP_CONFIG.name}
      </span>
    </div>
  );
}
