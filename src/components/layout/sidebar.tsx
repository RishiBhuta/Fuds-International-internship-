"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, ListChecks, User, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { technician } from "@/lib/mock-data";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Today", icon: LayoutGrid },
  { href: "/jobs", label: "All Jobs", icon: ListChecks },
  { href: "/profile", label: "Profile", icon: User },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex md:w-60 md:flex-col md:shrink-0 bg-charcoal text-paper">
      <div className="flex items-center gap-3 px-6 h-16">
        <Image src="/logo.svg" alt="Fuds International logo" width={30} height={30} className="rounded-full bg-white/5" />
        <div className="leading-none">
          <span className="font-display text-[18px] tracking-tight block">Fuds</span>
          <span className="text-[10px] text-paper/40 tracking-[0.14em] uppercase">Field Ops</span>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const active = pathname?.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[14px] font-medium transition-colors",
                active
                  ? "bg-white/10 text-paper"
                  : "text-paper/55 hover:text-paper/85 hover:bg-white/5"
              )}
            >
              <Icon size={18} strokeWidth={active ? 2.4 : 2} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="px-4 py-4 border-t border-white/10">
        <div className="flex items-center gap-3 rounded-xl px-2 py-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-soft text-amber-deep text-[12px] font-semibold">
            {technician.avatarInitials}
          </div>
          <div className="min-w-0">
            <p className="text-[13px] font-medium truncate">{technician.name}</p>
            <p className="text-[12px] text-paper/45 truncate">{technician.employeeId}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
