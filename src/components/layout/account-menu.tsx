"use client";
import { useState } from "react";
import Link from "next/link";
import { LogOut, UserRound } from "lucide-react";
import { useAccess } from "@/components/access/access-provider";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { signOut } from "@/lib/auth/actions";
import { ThemeSelector } from "@/components/theme/theme-selector";
import { NAV_ITEMS } from "./nav-items";
export function AccountMenu() {
  const [open, setOpen] = useState(false); const { role } = useAccess();
  return <><button type="button" aria-label="Abrir menu da conta" onClick={() => setOpen(true)} className="ml-auto flex size-11 items-center justify-center rounded-full bg-surface-solid text-foreground shadow-card ring-1 ring-glass-border transition-transform duration-300 ease-premium active:scale-95"><UserRound className="size-5" aria-hidden /></button><Sheet open={open} onOpenChange={setOpen}><SheetContent side="bottom" className="max-h-[90dvh] overflow-y-auto bg-surface-solid p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]"><SheetHeader className="px-0"><SheetTitle className="font-display text-3xl">Conta e opções</SheetTitle></SheetHeader><div className="my-4"><p className="mb-2 text-sm font-semibold text-text-secondary">Aparência</p><ThemeSelector /></div><nav aria-label="Menu da conta" className="grid grid-cols-2 gap-2">{NAV_ITEMS.filter((item) => item.mobile === "menu" && (!item.masterOnly || role === "master")).map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="flex min-h-14 items-center gap-2.5 rounded-2xl bg-background px-3.5 text-sm font-medium text-foreground transition-transform duration-300 ease-premium active:scale-[0.98]"><item.icon className="size-5 text-brand-strong" aria-hidden />{item.label}</Link>)}</nav><form action={signOut} className="mt-3"><Button variant="ghost" className="h-12 w-full justify-start gap-3 text-text-secondary"><LogOut aria-hidden />Sair</Button></form></SheetContent></Sheet></>;
}
