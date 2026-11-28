import { LogoutButton } from "@/components/auth/logout-button";
import type { AuthenticatedUser } from "@/lib/auth/auth-types";
import { ArrowRight, Bell, Building2, Search } from "lucide-react";

type AppTopbarProps = {
  user: AuthenticatedUser;
};

function AppTopbar({ user }: AppTopbarProps) {
  const accountLabel = user.displayName ?? user.email;
  const accountInitial = accountLabel.charAt(0).toUpperCase();

  return (
    <header className="print-hidden sticky top-0 z-30 flex h-20 shrink-0 items-center border-b border-border bg-surface/95 shadow-sm backdrop-blur-xl">
      <div className="flex w-full items-center gap-2 px-3 sm:gap-3 sm:px-5 lg:gap-4 lg:px-8">
        <form
          action="/search"
          aria-label="Search FinFlow"
          className="flex h-12 min-w-0 flex-1 items-center gap-3 rounded-full border border-border bg-muted/50 px-3.5 text-base text-muted-foreground shadow-sm transition-[background-color,border-color,box-shadow] duration-200 hover:border-primary/40 focus-within:border-primary focus-within:bg-card focus-within:ring-2 focus-within:ring-primary/20 sm:px-5"
          role="search"
        >
          <Search aria-hidden="true" className="size-5 shrink-0 text-primary" />
          <input
            aria-label="Search transactions, invoices, and customers"
            className="global-search-input h-full min-w-0 flex-1 border-0 bg-transparent p-0 text-base text-foreground placeholder:text-secondary-foreground"
            maxLength={100}
            minLength={2}
            name="q"
            placeholder="Search transactions, invoices, and customers"
            type="search"
          />
          <button
            aria-label="Search"
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm transition-all duration-200 hover:scale-105 hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            type="submit"
          >
            <ArrowRight aria-hidden="true" className="size-4" />
          </button>
        </form>

        <div className="hidden h-12 items-center gap-2 rounded-full border border-border bg-card px-4 text-base font-semibold text-foreground shadow-sm lg:flex">
          <Building2 aria-hidden="true" className="size-5 text-secondary-foreground" />
          <span>Workspace</span>
          <span className="sr-only">
            Workspace selection will be available in a future milestone
          </span>
        </div>

        <div className="flex size-12 shrink-0 items-center justify-center rounded-full border border-border bg-card text-secondary-foreground shadow-sm">
          <Bell aria-hidden="true" className="size-5" />
          <span className="sr-only">Notifications will be available in a future milestone</span>
        </div>

        <div className="flex h-12 min-w-0 shrink-0 items-center gap-2 rounded-full border border-border bg-card px-2.5 text-sm text-foreground shadow-sm">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground ring-2 ring-primary/10">
            {accountInitial}
          </span>
          <span className="hidden max-w-40 truncate font-semibold xl:inline">{accountLabel}</span>
        </div>
        <LogoutButton />
      </div>
    </header>
  );
}

export { AppTopbar };
