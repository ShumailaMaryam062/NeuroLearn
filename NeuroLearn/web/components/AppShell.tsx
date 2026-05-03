"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import {
  LayoutDashboard,
  Home,
  History,
  BookOpen,
  FileText,
  PenTool,
  Calculator,
  GraduationCap,
  Microscope,
  Lightbulb,
  Settings,
  Github,
  Menu,
  X,
} from "lucide-react";

type NavItem = { href: string; label: string; icon: any };

const primaryNav: NavItem[] = [
  { href: "/", label: "Home", icon: Home },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/question", label: "Questions", icon: PenTool },
  { href: "/solver", label: "Solver", icon: Calculator },
  { href: "/guide", label: "Guided", icon: GraduationCap },
  { href: "/research", label: "Research", icon: Microscope },
  { href: "/ideagen", label: "IdeaGen", icon: Lightbulb },
];

const secondaryNav: NavItem[] = [
  { href: "/knowledge", label: "Knowledge", icon: BookOpen },
  { href: "/notes-assistant", label: "Notes", icon: FileText },
  { href: "/history", label: "History", icon: History },
  { href: "/settings", label: "Settings", icon: Settings },
];

function NavLink({ item, active }: { item: NavItem; active: boolean }) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      className={`nl-link ${active ? "nl-link-active" : ""}`}
      aria-current={active ? "page" : undefined}
    >
      <Icon className="w-4 h-4" />
      <span className="text-sm font-semibold">{item.label}</span>
    </Link>
  );
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeHref = useMemo(() => {
    // exact match preferred; fallback to prefix match for nested routes
    const all = [...primaryNav, ...secondaryNav];
    const exact = all.find((i) => i.href === pathname);
    if (exact) return exact.href;
    const prefix = all
      .filter((i) => i.href !== "/" && pathname.startsWith(i.href))
      .sort((a, b) => b.href.length - a.href.length)[0];
    return prefix?.href ?? "/";
  }, [pathname]);

  return (
    <div className="nl-shell">
      <header className="nl-topbar">
        <div className="nl-container flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="nl-pill">
              <div className="relative w-7 h-7 overflow-hidden rounded-xl">
                <Image src="/logo.png" alt="NeuroLearn" fill className="object-cover" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-extrabold tracking-tight leading-none">
                  NeuroLearn
                </div>
                <div className="text-[11px] text-white/60 leading-none truncate">
                  Learn smarter. Think better.
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://github.com/shumailamaryam062"
              target="_blank"
              rel="noopener noreferrer"
              className="nl-btn nl-btn-ghost"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
              <span className="hidden sm:inline">GitHub</span>
            </a>

            <button
              className="nl-btn nl-btn-ghost md:hidden"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1">
        <div className="nl-container grid grid-cols-1 md:grid-cols-[280px_1fr] gap-4 py-4">
          <aside className="hidden md:block">
            <div className="nl-rail p-3 space-y-3">
              <div className="text-xs font-extrabold tracking-wider text-white/55 px-2">
                CORE
              </div>
              <div className="space-y-1">
                {primaryNav.map((item) => (
                  <NavLink key={item.href} item={item} active={activeHref === item.href} />
                ))}
              </div>

              <div className="pt-2 text-xs font-extrabold tracking-wider text-white/55 px-2">
                MORE
              </div>
              <div className="space-y-1">
                {secondaryNav.map((item) => (
                  <NavLink key={item.href} item={item} active={activeHref === item.href} />
                ))}
              </div>
            </div>
          </aside>

          <main className="min-w-0">
            <div className="nl-card p-4 md:p-6">{children}</div>
          </main>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/70"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute top-2 left-2 right-2 nl-rail p-3">
            <div className="flex items-center justify-between mb-2">
              <div className="text-sm font-extrabold">Navigate</div>
              <button
                className="nl-btn nl-btn-ghost"
                onClick={() => setMobileOpen(false)}
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-1">
              {[...primaryNav, ...secondaryNav].map((item) => (
                <div key={item.href} onClick={() => setMobileOpen(false)}>
                  <NavLink item={item} active={activeHref === item.href} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

