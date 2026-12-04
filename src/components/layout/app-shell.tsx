"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useAccess } from "@/components/access/access-provider";
import { NagController } from "@/components/access/nag-controller";
import { Logo } from "./logo";
import { MobileBottomNav } from "./mobile-bottom-nav";
import { AccountMenu } from "./account-menu";
import { SidebarNav } from "./sidebar-nav";
import { SignOutButton } from "./sign-out-button";
import { ThemeSelector } from "@/components/theme/theme-selector";

export function AppShell({ children, userId }: { children: ReactNode; userId: string }) {
  const { nagMode } = useAccess();
  return (
    <div className={`app-ambient flex min-h-dvh ${nagMode === "soft" ? "pt-[calc(3rem+env(safe-area-inset-top))] md:pt-12" : ""}`}>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">Pular para o conteúdo</a>
      <NagController userId={userId} />
      <aside className="hidden md:sticky md:top-0 md:flex md:h-dvh md:w-64 md:shrink-0 md:flex-col md:bg-surface-muted md:px-4 md:pb-5 md:pt-7">
        <Link href="/" className="mb-9 rounded-xl px-2 outline-none focus-visible:ring-3 focus-visible:ring-ring/40" aria-label="Início"><Logo /></Link>
        <div className="-mx-1 flex-1 overflow-y-auto px-1"><SidebarNav /></div>
        <div className="mt-4 space-y-2 rounded-2xl bg-background/60 p-2">
          <ThemeSelector compact />
          <SignOutButton />
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center bg-background/85 px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] backdrop-blur-xl md:hidden">
          <Link href="/" aria-label="Início"><Logo /></Link>
          <AccountMenu />
        </header>
        <main id="conteudo" className="flex-1 px-4 pb-32 pt-4 md:px-10 md:pb-12 md:pt-10">
          <div className="mx-auto w-full max-w-6xl">{children}</div>
        </main>
        <MobileBottomNav />
      </div>
    </div>
  );
}
