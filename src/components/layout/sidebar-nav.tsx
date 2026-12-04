"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAccess } from "@/components/access/access-provider";
import { cn } from "@/lib/utils";
import { NAV_ITEMS, type NavItem } from "./nav-items";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

function NavLink({ item, active, onNavigate }: { item: NavItem; active: boolean; onNavigate?: () => void }) {
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative flex min-h-11 items-center gap-3 rounded-xl px-3 text-[0.9375rem] font-medium outline-none transition-[background-color,color,box-shadow] duration-300 ease-premium focus-visible:ring-3 focus-visible:ring-ring/40",
        active
          ? "bg-surface-solid text-foreground shadow-card"
          : "text-text-secondary hover:bg-background/70 hover:text-foreground",
      )}
    >
      <span
        aria-hidden
        className={cn(
          "absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-brand-500 transition-[opacity,transform] duration-300 ease-premium",
          active ? "opacity-100" : "-translate-x-1 opacity-0",
        )}
      />
      <item.icon
        className={cn("size-[1.15rem] shrink-0 transition-transform duration-300 ease-premium group-hover:scale-110", active && "text-brand-strong")}
        aria-hidden
      />
      {item.label}
    </Link>
  );
}

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { role } = useAccess();
  const items = NAV_ITEMS.filter((item) => !item.masterOnly || role === "master");
  const primary = items.filter((item) => item.mobile === "tab");
  const secondary = items.filter((item) => item.mobile === "menu");

  return (
    <nav aria-label="Navegação principal" className="flex flex-col gap-1">
      {primary.map((item) => <NavLink key={item.href} item={item} active={isActive(pathname, item.href)} onNavigate={onNavigate} />)}
      <div aria-hidden className="my-3" />
      {secondary.map((item) => <NavLink key={item.href} item={item} active={isActive(pathname, item.href)} onNavigate={onNavigate} />)}
    </nav>
  );
}
