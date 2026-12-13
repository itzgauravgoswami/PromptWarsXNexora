"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  AlertCircle,
  Bell,
  ChevronLeft,
  ChevronRight,
  FilePlus2,
  FileText,
  FolderKanban,
  Globe,
  LayoutDashboard,
  MapPin,
  Menu,
  Search,
  Settings,
  ShieldAlert,
  Users,
  X,
} from "lucide-react";
import { DEMO_BANNER_TEXT } from "@/config/constants";
import { useLifeBridge } from "@/hooks/use-lifebridge-store";
import { DemoBadge, UrgencyBadge } from "@/components/ui/badges";
import { LifeBridgeLogo } from "@/components/ui/logo";

interface AppShellProps {
  children: React.ReactNode;
  breadcrumbs?: Array<{ label: string; href?: string }>;
}

export function AppShell({ children, breadcrumbs }: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    t,
    preferences,
    setLanguage,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
  } = useLifeBridge();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const unreadCount = notifications.filter((n) => !n.read).length;

  const navItems = [
    { href: "/dashboard", label: t.nav.dashboard, icon: LayoutDashboard },
    { href: "/report", label: t.nav.report, icon: FilePlus2 },
    { href: "/incidents", label: t.nav.incidents, icon: ShieldAlert },
    { href: "/map", label: t.nav.map, icon: MapPin },
    { href: "/resources", label: t.nav.resources, icon: Users },
    { href: "/reports", label: t.nav.reports, icon: FileText },
    { href: "/settings", label: t.nav.settings, icon: Settings },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    router.push(`/incidents?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <div
      className={`min-h-screen flex bg-[#F7F8FA] text-[#17212F] ${
        preferences.theme === "high-contrast" ? "contrast-125" : ""
      }`}
    >
      {/* Desktop Sidebar */}
      <aside
        aria-label="Primary Navigation"
        className={`hidden lg:flex flex-col border-r border-[#E7EAF0] bg-white transition-all duration-200 shrink-0 ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-[#E7EAF0] px-4">
          <Link href="/" aria-label="LIFEBridge AI Home">
            <LifeBridgeLogo compact={collapsed} />
          </Link>
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="rounded-lg p-1.5 text-[#667085] hover:bg-[#F7F8FA] hover:text-[#17212F] focus-visible:outline-2 focus-visible:outline-[#3678E8]"
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </button>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                title={collapsed ? item.label : undefined}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#3678E8] ${
                  active
                    ? "bg-[#193B68] text-white shadow-xs"
                    : "text-[#667085] hover:bg-[#F7F8FA] hover:text-[#17212F]"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-[#E7EAF0] p-3">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-xl px-3 py-2 text-xs font-medium text-[#667085] hover:bg-[#F7F8FA] hover:text-[#17212F]"
          >
            <FolderKanban className="h-4 w-4 shrink-0" aria-hidden="true" />
            {!collapsed && <span>{t.nav.landing}</span>}
          </Link>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#17212F]/40"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex w-72 flex-col bg-white border-r border-[#E7EAF0]">
            <div className="flex h-16 items-center justify-between border-b border-[#E7EAF0] px-4">
              <Link href="/" onClick={() => setMobileOpen(false)}>
                <LifeBridgeLogo />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="rounded-lg p-1.5 text-[#667085] hover:bg-[#F7F8FA]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 space-y-1 p-3">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active =
                  pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${
                      active
                        ? "bg-[#193B68] text-white"
                        : "text-[#667085] hover:bg-[#F7F8FA] hover:text-[#17212F]"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Demo Environment Banner */}
        <div
          role="status"
          className="flex items-center justify-center gap-2 border-b border-[#E7EAF0] bg-[#193B68] px-4 py-1.5 text-center text-xs font-medium text-white"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#159B91]" aria-hidden="true" />
          <span>{DEMO_BANNER_TEXT}</span>
        </div>

        {/* Top Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#E7EAF0] bg-white px-4 lg:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="rounded-lg p-2 text-[#667085] hover:bg-[#F7F8FA] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            <form
              onSubmit={handleSearchSubmit}
              className="relative hidden sm:block w-64 md:w-80"
            >
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667085]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.common.searchPlaceholder}
                aria-label={t.common.searchPlaceholder}
                className="w-full rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] py-2 pl-9 pr-3 text-sm text-[#17212F] placeholder:text-[#667085] focus:border-[#3678E8] focus:bg-white focus:outline-none"
              />
            </form>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <DemoBadge label={t.common.demoEnvironment} />

            {/* Language Switcher */}
            <div
              className="inline-flex items-center rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] p-0.5"
              role="group"
              aria-label={t.common.language}
            >
              <Globe className="ml-2 mr-1 h-3.5 w-3.5 text-[#667085]" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`rounded-lg px-2 py-1 text-xs font-semibold transition-colors ${
                  preferences.language === "en"
                    ? "bg-white text-[#193B68] shadow-xs"
                    : "text-[#667085] hover:text-[#17212F]"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage("hi")}
                className={`rounded-lg px-2 py-1 text-xs font-semibold transition-colors ${
                  preferences.language === "hi"
                    ? "bg-white text-[#193B68] shadow-xs"
                    : "text-[#667085] hover:text-[#17212F]"
                }`}
              >
                हिंदी
              </button>
              <button
                type="button"
                onClick={() => setLanguage("gu")}
                className={`rounded-lg px-2 py-1 text-xs font-semibold transition-colors ${
                  preferences.language === "gu"
                    ? "bg-white text-[#193B68] shadow-xs"
                    : "text-[#667085] hover:text-[#17212F]"
                }`}
              >
                ગુજરાતી
              </button>
            </div>

            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((o) => !o)}
                aria-label="Toggle notifications"
                aria-expanded={notifOpen}
                className="relative rounded-xl border border-[#E7EAF0] bg-white p-2 text-[#667085] hover:bg-[#F7F8FA] hover:text-[#17212F] focus-visible:outline-2 focus-visible:outline-[#3678E8]"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#DC4545] px-1 text-[10px] font-bold text-white">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div
                  role="dialog"
                  aria-label="Notifications"
                  className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl border border-[#E7EAF0] bg-white p-3 shadow-lg z-40"
                >
                  <div className="flex items-center justify-between border-b border-[#E7EAF0] pb-2 mb-2">
                    <span className="font-heading text-sm font-semibold text-[#17212F]">
                      Demo Notifications ({unreadCount} unread)
                    </span>
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="text-xs font-medium text-[#3678E8] hover:underline"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="max-h-72 space-y-2 overflow-y-auto">
                    {notifications.slice(0, 6).map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => {
                          markNotificationRead(n.id);
                          setNotifOpen(false);
                          if (n.incidentId) {
                            router.push(`/incidents/${n.incidentId}`);
                          }
                        }}
                        className={`w-full rounded-xl border p-2.5 text-left transition-colors ${
                          n.read
                            ? "border-[#E7EAF0] bg-white"
                            : "border-[#3678E8]/30 bg-blue-50/40"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-xs font-semibold text-[#17212F] truncate">
                            {n.title}
                          </span>
                          <UrgencyBadge urgency={n.urgency} />
                        </div>
                        <p className="text-xs text-[#667085] line-clamp-2">
                          {n.message}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Demo Profile */}
            <Link
              href="/settings"
              className="hidden md:flex items-center gap-2.5 rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] px-2.5 py-1.5 hover:bg-white transition-colors"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#193B68] text-xs font-bold text-white">
                AM
              </div>
              <div className="text-left leading-tight">
                <p className="text-xs font-semibold text-[#17212F]">
                  {preferences.demoUserName.split(" (")[0]}
                </p>
                <p className="text-[11px] text-[#667085]">
                  {preferences.demoUserRole}
                </p>
              </div>
            </Link>
          </div>
        </header>

        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <div className="border-b border-[#E7EAF0] bg-white/70 px-4 py-2 text-xs text-[#667085] lg:px-6">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5">
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={crumb.label}>
                  {idx > 0 && <span aria-hidden="true">/</span>}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="hover:text-[#193B68] hover:underline"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="font-medium text-[#17212F]">
                      {crumb.label}
                    </span>
                  )}
                </React.Fragment>
              ))}
            </nav>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 p-4 lg:p-6 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
