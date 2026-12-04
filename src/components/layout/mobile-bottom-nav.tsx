"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "./nav-items";

/** Ilha flutuante verde-garrafa: a mesma em ambos os temas, acento ouro no item ativo. */
export function MobileBottomNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Navegação principal"
      className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex rounded-[1.75rem] bg-island p-1.5 text-island-foreground shadow-float ring-1 ring-white/10 md:hidden"
    >
      {NAV_ITEMS.filter((item) => item.mobile === "tab").map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex min-h-14 min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-[1.35rem] px-1 text-[0.6875rem] font-semibold outline-none transition-[background-color,color,transform] duration-300 ease-premium focus-visible:ring-2 focus-visible:ring-[#f4d96c] active:scale-95",
              active ? "bg-[#f4d96c] text-[#133621]" : "text-island-foreground/75 hover:text-island-foreground",
            )}
          >
            <item.icon className="size-5" aria-hidden />
            <span className="max-w-full truncate">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
