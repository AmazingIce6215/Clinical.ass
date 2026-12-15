"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  LayoutDashboard,
  LogOut,
  Search,
  Settings,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useMemo, type ButtonHTMLAttributes, type ReactNode } from "react";
import { useSyncStatus, type SyncStatus } from "@/lib/learner/sync";
import { cn } from "@/lib/utils";
import { getModuleByPath, getTabByPath, modulesForTab, tabs } from "@/lib/modules";
import { CommandPalette, openSearch } from "@/components/command-palette";
import { AskPanel, AskButton, AskSidebarButton } from "@/components/ask-panel";
import { ModuleIcon } from "@/components/ui/icons";
import { BrandMark } from "@/components/brand-mark";
import { useAuth } from "@/context/auth-context";

const buttonBase =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50";

const buttonStyles = {
  primary: "bg-accent text-accent-foreground hover:bg-accent/90",
  secondary:
    "border border-border bg-surface text-foreground hover:border-accent/30 hover:bg-surface-subtle",
};

function NavLink({
  href,
  label,
  icon,
  leading,
  active,
  onClick,
}: {
  href: string;
  label: string;
  icon?: Parameters<typeof ModuleIcon>[0]["name"];
  leading?: ReactNode;
  active: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex min-h-11 items-center gap-3 rounded-[10px] px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        active
          ? "bg-brand-soft font-semibold text-brand-strong"
          : "text-muted hover:bg-surface-subtle hover:text-foreground",
      )}
    >
      {leading ?? (icon ? <ModuleIcon name={icon} className="h-[18px] w-[18px]" /> : <LayoutDashboard aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.8} />)}
      <span>{label}</span>
    </Link>
  );
}

const SYNC_TEXT: Record<SyncStatus, string> = {
  local: "Saved on this device",
  syncing: "Syncing…",
  synced: "Synced",
  unavailable: "Not synced, saved on this device",
};

function SyncLine() {
  const { status } = useSyncStatus();
  return (
    <span className="mt-0.5 flex items-center gap-1.5 text-[11px] text-muted" role="status">
      <span
        aria-hidden="true"
        className={cn(
          "h-1.5 w-1.5 shrink-0 rounded-full",
          status === "synced" ? "bg-accent" : status === "syncing" ? "bg-brand" : status === "unavailable" ? "bg-warning" : "bg-border",
        )}
      />
      <span className="truncate">{SYNC_TEXT[status]}</span>
    </span>
  );
}

/** Pages anyone can read without signing in (and search engines can index). */
export function isPublicPath(pathname: string) {
  return /^\/(library|calculators)(\/|$)/.test(pathname);
}

function SignInLink({ compact }: { compact: boolean }) {
  const pathname = usePathname();
  return (
    <Link
      href={`/sign-in?next=${encodeURIComponent(pathname || "/dashboard")}`}
      className={cn(
        "flex min-h-11 items-center justify-center rounded-[10px] bg-accent text-sm font-semibold text-accent-foreground hover:opacity-90",
        compact ? "px-3" : "w-full px-4",
      )}
    >
      {compact ? "Sign in" : "Sign in to save progress"}
    </Link>
  );
}

function AccountMenu({ compact = false }: { compact?: boolean }) {
  const { session, logout } = useAuth();
  if (!session) return <SignInLink compact={compact} />;
  return <AccountMenuInner compact={compact} session={session} logout={logout} />;
}

function AccountMenuInner({
  compact,
  session,
  logout,
}: {
  compact: boolean;
  session: NonNullable<ReturnType<typeof useAuth>["session"]>;
  logout: ReturnType<typeof useAuth>["logout"];
}) {
  const displayName = session?.firstName?.trim() || "Guest learner";
  const initial = displayName.charAt(0).toUpperCase();

  const handleLogout = async () => {
    await logout();
    window.location.replace("/");
  };

  return (
    <details className="group relative">
      <summary
        className={cn(
          "flex min-h-11 cursor-pointer list-none items-center rounded-[10px] border border-border bg-surface transition-colors hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent [&::-webkit-details-marker]:hidden",
          compact ? "w-11 justify-center" : "w-full gap-3 px-3",
        )}
        aria-label="Open account menu"
      >
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-soft text-xs font-bold text-brand-strong">
          {initial}
        </span>
        {!compact ? (
          <>
            <span className="min-w-0 flex-1 text-left">
              <span className="block truncate text-sm font-semibold text-foreground">{displayName}</span>
              <SyncLine />
            </span>
            <ChevronDown aria-hidden="true" className="h-4 w-4 text-muted transition-transform group-open:rotate-180" />
          </>
        ) : null}
      </summary>
      <div
        className={cn(
          "absolute right-0 z-50 w-60 rounded-[12px] border border-border bg-surface p-1.5 shadow-panel",
          compact ? "top-[calc(100%+0.5rem)]" : "bottom-[calc(100%+0.5rem)]",
        )}
      >
        <p className="px-2.5 pb-1.5 pt-1 text-xs text-muted">
          {session?.email ? <span className="block truncate">{session.email}</span> : null}
          <SyncLine />
        </p>
        <Link href="/settings" className="menu-item">
          <Settings aria-hidden="true" className="h-4 w-4" /> Settings
        </Link>
        <Link href="/privacy-policy" className="menu-item">
          <ShieldCheck aria-hidden="true" className="h-4 w-4" /> Privacy
        </Link>
        <Link href="/about-developer" className="menu-item">
          <CircleHelp aria-hidden="true" className="h-4 w-4" /> Help and feedback
        </Link>
        <button type="button" onClick={handleLogout} className="menu-item w-full text-left">
          <LogOut aria-hidden="true" className="h-4 w-4" /> Sign out
        </button>
      </div>
    </details>
  );
}

function DesktopSidebar({ pathname }: { pathname: string }) {
  const activeTab = getTabByPath(pathname)?.id;
  return (
    <aside className="sticky top-0 hidden h-dvh w-[264px] shrink-0 border-r border-border bg-surface lg:flex lg:flex-col">
      <div className="px-5 py-5">
        <BrandMark />
      </div>
      <div className="px-3">
        <SearchTrigger />
        <AskSidebarButton />
      </div>
      <nav className="mt-4 flex-1 overflow-y-auto px-3 pb-4" aria-label="Workspace navigation">
        {tabs.map((tab) => {
          const subModules = modulesForTab(tab.id).filter((m) => m.href !== tab.href);
          const open = activeTab === tab.id;
          return (
            <div key={tab.id} className="mb-1">
              <NavLink href={tab.href} label={tab.label} icon={tab.icon} active={pathname === tab.href} />
              {open && subModules.length ? (
                <div className="mb-2 ml-[22px] mt-0.5 space-y-0.5 border-l border-border pl-3">
                  {subModules.map((module) => (
                    <NavLink
                      key={module.id}
                      href={module.href}
                      label={module.label}
                      active={pathname === module.href || pathname.startsWith(`${module.href}/`)}
                      leading={<span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current opacity-50" />}
                    />
                  ))}
                </div>
              ) : null}
            </div>
          );
        })}
      </nav>
      <div className="mx-3 mb-3 rounded-[12px] border border-border bg-surface-subtle p-3 text-xs leading-5 text-muted">
        <p className="font-semibold text-foreground">Educational support</p>
        <p className="mt-1">Confirm everything with your team and local guidelines.</p>
      </div>
      <div className="border-t border-border p-3">
        <AccountMenu />
      </div>
    </aside>
  );
}

function SearchTrigger({ compact = false }: { compact?: boolean }) {
  return (
    <button
      type="button"
      onClick={() => openSearch()}
      className={cn(
        compact
          ? "icon-button"
          : "flex min-h-11 w-full items-center gap-2.5 rounded-[10px] border border-border bg-surface-subtle px-3 text-sm text-muted transition-colors hover:border-brand/30 hover:text-foreground",
      )}
      aria-label="Search Orizon"
    >
      <Search aria-hidden="true" className="h-4 w-4" />
      {compact ? null : (
        <>
          <span className="flex-1 text-left">Search or ask…</span>
          <span className="kbd">⌘K</span>
        </>
      )}
    </button>
  );
}

function MobileNavigation({ pathname }: { pathname: string }) {
  const activeTab = getTabByPath(pathname)?.id;
  const subModules = activeTab ? modulesForTab(activeTab) : [];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-surface/95 pt-safe backdrop-blur lg:hidden">
        <div className="flex min-h-16 items-center justify-between px-4">
          <BrandMark showTagline={false} />
          <div className="flex items-center gap-2">
            <SearchTrigger compact />
            <AccountMenu compact />
          </div>
        </div>
        {subModules.length > 1 ? (
          <nav aria-label="Section" className="flex gap-2 overflow-x-auto px-4 pb-3 [scrollbar-width:none]">
            {subModules.map((m) => (
              <Link
                key={m.id}
                href={m.href}
                className="chip shrink-0"
                data-active={pathname === m.href || (m.href !== "/library" && m.href !== "/practice" && pathname.startsWith(`${m.href}/`)) ? "true" : undefined}
              >
                {m.shortLabel}
              </Link>
            ))}
          </nav>
        ) : null}
      </header>

      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-border bg-surface/95 px-1 pb-safe backdrop-blur lg:hidden" aria-label="Primary navigation">
        {tabs.map((tab) => (
          <MobileTab key={tab.id} href={tab.href} label={tab.label} active={activeTab === tab.id}>
            <ModuleIcon name={tab.icon} className="h-5 w-5" />
          </MobileTab>
        ))}
      </nav>
    </>
  );
}

function MobileTab({
  href,
  label,
  active,
  children,
}: {
  href: string;
  label: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex min-h-16 flex-col items-center justify-center gap-0.5 rounded-[8px] text-[11px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        active ? "text-accent" : "text-muted",
      )}
    >
      <span className={cn("grid h-8 w-12 place-items-center rounded-full transition-colors", active && "bg-accent/12")}>{children}</span>
      {label}
    </Link>
  );
}

function WorkspaceLoading() {
  return (
    <div className="grid min-h-dvh place-items-center bg-background px-6" role="status" aria-live="polite">
      <div className="w-full max-w-sm rounded-[14px] border border-border bg-surface p-6 text-center shadow-card">
        <div className="mx-auto h-9 w-9 animate-pulse rounded-[9px] bg-brand-soft" />
        <p className="mt-4 text-sm font-medium text-foreground">Opening your workspace</p>
        <p className="mt-1 text-xs text-muted">Checking your session on this device.</p>
      </div>
    </div>
  );
}

export function AppShell({
  children,
  backHref,
  onBack,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  backHref?: string;
  onBack?: () => void;
  title?: string;
  subtitle?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { session, ready } = useAuth();
  const activeModule = useMemo(() => getModuleByPath(pathname), [pathname]);

  const isPublic = isPublicPath(pathname);

  useEffect(() => {
    if (isPublic || !ready || session) return;
    const next = pathname.startsWith("/") ? pathname : "/dashboard";
    router.replace(`/sign-in?next=${encodeURIComponent(next)}`);
  }, [isPublic, pathname, ready, router, session]);

  if (!isPublic && (!ready || !session)) return <WorkspaceLoading />;

  const shellTitle = title || activeModule?.label || "Workspace";
  const showBack = Boolean(backHref || onBack);

  return (
    <div className="min-h-dvh bg-background lg:flex">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <DesktopSidebar pathname={pathname} />
      <div className="min-w-0 flex-1">
        <MobileNavigation pathname={pathname} />
        <div className="mx-auto flex min-h-dvh w-full max-w-[1440px] flex-col px-4 pb-28 pt-5 sm:px-6 lg:px-8 lg:pb-8 lg:pt-7">
          {(showBack || title || subtitle) ? (
            <div className="mb-6 flex min-h-11 items-center gap-3 border-b border-border pb-4">
              {showBack ? (
                onBack ? (
                  <button type="button" onClick={onBack} className="icon-button" aria-label="Go back">
                    <ArrowLeft aria-hidden="true" className="h-5 w-5" />
                  </button>
                ) : (
                  <Link href={backHref!} className="icon-button" aria-label="Go back">
                    <ArrowLeft aria-hidden="true" className="h-5 w-5" />
                  </Link>
                )
              ) : null}
              <div className="min-w-0">
                <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-xs text-muted">
                  <Link href="/dashboard" className="shrink-0 hover:text-foreground">Today</Link>
                  {activeModule ? (
                    <>
                      <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                      {shellTitle !== activeModule.label ? (
                        <>
                          <Link href={activeModule.href} className="max-w-40 truncate hover:text-foreground">{activeModule.label}</Link>
                          <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                        </>
                      ) : null}
                      <span aria-current="page" className="truncate font-medium text-foreground">{shellTitle}</span>
                    </>
                  ) : shellTitle !== "Workspace" ? (
                    <>
                      <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                      <span aria-current="page" className="truncate font-medium text-foreground">{shellTitle}</span>
                    </>
                  ) : null}
                </nav>
                {subtitle ? <p className="truncate text-xs text-muted">{subtitle}</p> : null}
              </div>
            </div>
          ) : null}
          <main id="main-content" className="min-w-0 flex-1" tabIndex={-1}>
            {children}
          </main>
          <CommandPalette />
          <AskPanel />
          <AskButton />
          <footer className="mt-10 border-t border-border pt-4 text-xs leading-5 text-muted">
            Orizon is educational support for supervised clinical learning. Articles and question bank answers cite their source. AI practice cases are marked as not checked. It is not a substitute for clinical judgement, your team, or local protocols.
          </footer>
        </div>
      </div>
    </div>
  );
}

export function GlassCard({
  children,
  className,
  hover = false,
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div className={cn("surface-card", hover && "surface-card--interactive", className)}>
      {children}
    </div>
  );
}

export function PrimaryButton({
  children,
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={cn(buttonBase, buttonStyles.primary, className)} {...props}>
      {children}
    </button>
  );
}

export function SecondaryButton({
  children,
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={cn(buttonBase, buttonStyles.secondary, className)} {...props}>
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "secondary",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}) {
  return (
    <Link href={href} className={cn(buttonBase, buttonStyles[variant], className)}>
      {children}
    </Link>
  );
}
