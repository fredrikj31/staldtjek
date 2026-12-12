import { ThemeToggle } from "@/components/themeToggle";
import { useAuth } from "@appwrite.io/react";
import { Avatar, AvatarFallback } from "@shadcn-ui/components/ui/avatar";
import { cn } from "cn";
import { ClipboardCheck, Home, Map, Sprout, UsersRound } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import { Link, Navigate, Outlet, useLocation } from "react-router";

const navigation = [
  { href: "/dashboard", label: "Overblik", mobileLabel: "I dag", icon: Home },
  {
    href: "/check-in",
    label: "Dagens tjek",
    mobileLabel: "Tjek",
    icon: ClipboardCheck,
  },
  { href: "/farm", label: "Områder", mobileLabel: "Gård", icon: Map },
  {
    href: "/users",
    label: "Brugere",
    mobileLabel: "Brugere",
    icon: UsersRound,
  },
];

function Brand() {
  return (
    <Link
      className="flex items-center gap-3 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
      to="/dashboard"
    >
      <span className="flex size-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
        <Sprout aria-hidden="true" className="size-5" />
      </span>
      <span className="flex flex-col">
        <span className="text-base font-semibold tracking-tight">
          Staldtjek
        </span>
        <span className="text-xs text-muted-foreground">Grantoftegaard</span>
      </span>
    </Link>
  );
}

export const AuthenticatedRouteLayout = () => {
  const { user, isLoading } = useAuth();
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement>(null);

  // The scroll container is this layout's <main>, which stays mounted across
  // child route changes, so its scroll offset would otherwise carry over.
  useLayoutEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
  }, [pathname]);

  if (isLoading) {
    return null;
  }

  if (!user && !isLoading) {
    return <Navigate to="/login" replace />;
  }

  const activePage =
    navigation.find((item) => pathname.startsWith(item.href)) ?? navigation[0]!;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-65 flex-col border-r bg-card px-5 py-6 lg:flex">
        <Brand />

        <div className="mt-9 rounded-2xl border bg-background p-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Din gård
          </p>
          <div className="mt-2 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">Grantoftegaard</p>
              <p className="truncate text-xs text-muted-foreground">
                Pederstrup · Sjælland
              </p>
            </div>
            <Map aria-hidden="true" className="size-4 shrink-0 text-primary" />
          </div>
        </div>

        <nav
          aria-label="Hovednavigation"
          className="mt-8 flex flex-col gap-1.5"
        >
          <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Menu
          </p>
          {navigation.map(({ href, label, icon: Icon }) => {
            const isActive = pathname.startsWith(href);
            return (
              <Link
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
                to={href}
                key={href}
              >
                <Icon aria-hidden="true" className="size-4.5" />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto rounded-2xl bg-primary p-4 text-primary-foreground">
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary-foreground/15">
            <ClipboardCheck aria-hidden="true" className="size-4" />
          </span>
          <p className="mt-3 text-sm font-semibold">Tjek et område</p>
          <p className="mt-1 text-xs leading-relaxed text-primary-foreground/75">
            Registrér et tjek direkte på en stald eller fold.
          </p>
          <Link
            className="mt-4 inline-flex min-h-10 w-full items-center justify-center rounded-xl bg-primary-foreground px-3 text-sm font-semibold text-primary transition-opacity hover:opacity-90"
            to="/check-in"
          >
            Vælg område
          </Link>
        </div>

        <div className="mt-4 flex items-center justify-between border-t pt-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <Avatar className="size-9">
              <AvatarFallback className="bg-secondary text-xs font-semibold">
                AM
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{user?.name}</p>
              <p className="text-xs text-muted-foreground">Administrator</p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </aside>

      <div className="lg:pl-65">
        <header className="sticky top-0 z-20 flex h-17 items-center justify-between border-b bg-background/95 px-4 backdrop-blur sm:px-6 lg:h-19 lg:px-9">
          <div className="flex items-center gap-3 lg:hidden">
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Sprout aria-hidden="true" className="size-4.5" />
            </span>
            <div>
              <p className="text-sm font-semibold leading-tight">Staldtjek</p>
              <p className="text-[11px] text-muted-foreground">
                {activePage.mobileLabel} · Grantoftegaard
              </p>
            </div>
          </div>
          <div className="hidden lg:block">
            <p className="text-sm font-medium">{activePage.label}</p>
            <p className="text-xs text-muted-foreground">
              Torsdag 26. november 2026
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="lg:hidden">
              <ThemeToggle />
            </div>
            <Avatar className="size-9 lg:hidden">
              <AvatarFallback className="bg-secondary text-xs font-semibold">
                AM
              </AvatarFallback>
            </Avatar>
            <div className="hidden items-center gap-2 lg:flex">
              <span className="text-xs text-muted-foreground">
                God arbejdslyst, {user?.name.split(" ")[0]}
              </span>
              <Avatar className="size-9">
                <AvatarFallback className="bg-secondary text-xs font-semibold">
                  AM
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        <main className="mx-auto min-h-[calc(100vh-68px)] w-full max-w-360 px-4 pb-28 pt-6 sm:px-6 sm:pt-8 lg:min-h-[calc(100vh-76px)] lg:px-9 lg:pb-12">
          <Outlet />
        </main>
      </div>

      <nav
        aria-label="Mobilnavigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 px-2 pt-2 pb-[calc(env(safe-area-inset-bottom)+0.5rem)] backdrop-blur lg:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-4 gap-1">
          {navigation.map(({ href, mobileLabel, icon: Icon }) => {
            const isActive = pathname.startsWith(href);
            return (
              <Link
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl text-[10px] font-medium transition-colors",
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground hover:bg-muted",
                )}
                to={href}
                key={href}
              >
                <Icon aria-hidden="true" className="size-4.5" />
                {mobileLabel}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
