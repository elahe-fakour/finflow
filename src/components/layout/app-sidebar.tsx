"use client";

import {
  isNavigationItemActive,
  navigationGroups,
  settingsNavigationItem,
  type NavigationItem,
} from "@/components/layout/navigation-config";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

function NavigationLink({ item, pathname }: { item: NavigationItem; pathname: string }) {
  const isActive = isNavigationItemActive(pathname, item.href);
  const Icon = item.icon;

  return (
    <Link
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex min-h-12 items-center gap-3 rounded-control px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#153c3a]",
        isActive
          ? "bg-[#117d73] text-white shadow-sm"
          : "text-emerald-50/85 hover:bg-white/10 hover:text-white",
      )}
      href={item.href}
    >
      <Icon aria-hidden="true" className="size-5 shrink-0" />
      <span>{item.label}</span>
    </Link>
  );
}

function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside
      aria-label="FinFlow application sidebar"
      className="print-hidden sticky top-0 hidden h-svh w-64 shrink-0 flex-col border-r border-[#ffffff18] bg-[#153c3a] text-white shadow-xl lg:flex"
    >
      <div className="flex h-20 items-center border-b border-white/10 px-5">
        <Link
          aria-label="FinFlow dashboard"
          className="flex items-center gap-3 rounded-xl text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#153c3a]"
          href="/"
        >
          <span className="flex size-11 items-center justify-center rounded-xl bg-[#20a596] text-lg font-bold text-white shadow-sm">
            F
          </span>
          <span>
            <span className="block text-base font-semibold">FinFlow</span>
            <span className="block text-xs text-emerald-50/70">Financial operations</span>
          </span>
        </Link>
      </div>

      <nav aria-label="Main navigation" className="flex-1 overflow-y-auto px-3 py-5">
        <div className="space-y-6">
          {navigationGroups.map((group) => (
            <div aria-labelledby={`navigation-group-${group.label}`} key={group.label} role="group">
              <p
                className="px-3 pb-2 text-xs font-semibold tracking-wider text-emerald-100/65 uppercase"
                id={`navigation-group-${group.label}`}
              >
                {group.label}
              </p>
              <div className="space-y-1">
                {group.items.map((item) => (
                  <NavigationLink item={item} key={item.href} pathname={pathname} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </nav>

      <div className="border-t border-white/10 p-3">
        <NavigationLink item={settingsNavigationItem} pathname={pathname} />
      </div>
    </aside>
  );
}

export { AppSidebar };
