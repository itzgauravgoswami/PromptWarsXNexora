"use client";

import React, { useState } from "react";
import { RotateCcw, Save } from "lucide-react";
import { toast } from "sonner";
import { useLifeBridge } from "@/hooks/use-lifebridge-store";
import { AppShell } from "@/components/layout/AppShell";
import { DemoBadge } from "@/components/ui/badges";

export function SettingsClient() {
  const { t, preferences, updatePreferences, setLanguage, resetDemoData } =
    useLifeBridge();

  const [name, setName] = useState(preferences.demoUserName);
  const [role, setRole] = useState(preferences.demoUserRole);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updatePreferences({
      demoUserName: name.trim() || preferences.demoUserName,
      demoUserRole: role.trim() || preferences.demoUserRole,
    });
    toast.success("Demo profile updated.");
  };

  return (
    <AppShell
      breadcrumbs={[
        { label: t.nav.dashboard, href: "/dashboard" },
        { label: t.settings.title },
      ]}
    >
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-heading text-2xl font-bold text-[#17212F] sm:text-3xl">
              {t.settings.title}
            </h1>
            <p className="mt-1 text-sm text-[#667085]">{t.settings.subtitle}</p>
          </div>
          <DemoBadge label="LOCAL PREFERENCES" />
        </div>

        {/* Profile */}
        <form
          onSubmit={handleSaveProfile}
          className="rounded-2xl border border-[#E7EAF0] bg-white p-6 shadow-xs space-y-4"
        >
          <h2 className="font-heading text-base font-bold text-[#17212F]">
            {t.settings.profileSection}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="demo-name"
                className="block text-xs font-semibold text-[#17212F] mb-1"
              >
                Display Name
              </label>
              <input
                id="demo-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label
                htmlFor="demo-role"
                className="block text-xs font-semibold text-[#17212F] mb-1"
              >
                Coordinator Role
              </label>
              <input
                id="demo-role"
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] px-3 py-2 text-sm"
              />
            </div>
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#193B68] px-4 py-2 text-xs font-semibold text-white"
          >
            <Save className="h-3.5 w-3.5" />
            <span>{t.common.save}</span>
          </button>
        </form>

        {/* Language */}
        <section className="rounded-2xl border border-[#E7EAF0] bg-white p-6 shadow-xs space-y-3">
          <h2 className="font-heading text-base font-bold text-[#17212F]">
            {t.settings.languageSection}
          </h2>
          <p className="text-xs text-[#667085]">
            Switch interface labels across navigation, dashboard, reporting, and
            analysis views.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                setLanguage("en");
                toast.success("Language switched to English.");
              }}
              className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                preferences.language === "en"
                  ? "border-[#193B68] bg-[#193B68] text-white"
                  : "border-[#E7EAF0] bg-[#F7F8FA] text-[#17212F]"
              }`}
            >
              {t.common.english}
            </button>
            <button
              type="button"
              onClick={() => {
                setLanguage("hi");
                toast.success("भाषा हिंदी में बदल दी गई है।");
              }}
              className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                preferences.language === "hi"
                  ? "border-[#193B68] bg-[#193B68] text-white"
                  : "border-[#E7EAF0] bg-[#F7F8FA] text-[#17212F]"
              }`}
            >
              {t.common.hindi}
            </button>
            <button
              type="button"
              onClick={() => {
                setLanguage("gu");
                toast.success("ભાષા ગુજરાતીમાં બદલાઈ ગઈ છે.");
              }}
              className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                preferences.language === "gu"
                  ? "border-[#193B68] bg-[#193B68] text-white"
                  : "border-[#E7EAF0] bg-[#F7F8FA] text-[#17212F]"
              }`}
            >
              {t.common.gujarati}
            </button>
          </div>
        </section>

        {/* Accessibility & Notifications */}
        <section className="rounded-2xl border border-[#E7EAF0] bg-white p-6 shadow-xs space-y-4">
          <h2 className="font-heading text-base font-bold text-[#17212F]">
            {t.settings.accessibilitySection} & {t.settings.notificationsSection}
          </h2>

          <div className="space-y-3 text-sm">
            <label className="flex items-center justify-between gap-4 rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] p-3 cursor-pointer">
              <div>
                <span className="font-semibold text-[#17212F]">
                  High-Contrast Mode
                </span>
                <p className="text-xs text-[#667085]">
                  Increase visual contrast across cards and borders.
                </p>
              </div>
              <input
                type="checkbox"
                checked={preferences.theme === "high-contrast"}
                onChange={(e) =>
                  updatePreferences({
                    theme: e.target.checked ? "high-contrast" : "light",
                  })
                }
                className="h-4 w-4"
              />
            </label>

            <label className="flex items-center justify-between gap-4 rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] p-3 cursor-pointer">
              <div>
                <span className="font-semibold text-[#17212F]">
                  Reduced Motion
                </span>
                <p className="text-xs text-[#667085]">
                  Minimize decorative transitions and animations.
                </p>
              </div>
              <input
                type="checkbox"
                checked={preferences.reducedMotion}
                onChange={(e) =>
                  updatePreferences({ reducedMotion: e.target.checked })
                }
                className="h-4 w-4"
              />
            </label>

            <label className="flex items-center justify-between gap-4 rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] p-3 cursor-pointer">
              <div>
                <span className="font-semibold text-[#17212F]">
                  Compact Incident Tables
                </span>
                <p className="text-xs text-[#667085]">
                  Show denser table rows on dashboard screens.
                </p>
              </div>
              <input
                type="checkbox"
                checked={preferences.compactTables}
                onChange={(e) =>
                  updatePreferences({ compactTables: e.target.checked })
                }
                className="h-4 w-4"
              />
            </label>

            <label className="flex items-center justify-between gap-4 rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] p-3 cursor-pointer">
              <div>
                <span className="font-semibold text-[#17212F]">
                  Enable Demo Alert Notifications
                </span>
                <p className="text-xs text-[#667085]">
                  Show simulated alert badges in the top navigation bar.
                </p>
              </div>
              <input
                type="checkbox"
                checked={preferences.notificationsEnabled}
                onChange={(e) =>
                  updatePreferences({ notificationsEnabled: e.target.checked })
                }
                className="h-4 w-4"
              />
            </label>
          </div>
        </section>

        {/* Reset Demo Data */}
        <section className="rounded-2xl border border-red-200 bg-white p-6 shadow-xs space-y-3">
          <h2 className="font-heading text-base font-bold text-[#B42318]">
            {t.settings.dataSection}
          </h2>
          <p className="text-xs text-[#667085]">
            Restore all incidents, analyses, saved reports, and preferences back
            to the initial seeded hackathon dataset.
          </p>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold text-[#B42318] hover:bg-red-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{t.settings.resetDemoData}</span>
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  resetDemoData();
                  setConfirmReset(false);
                  toast.success("Demo data restored to initial state.");
                }}
                className="rounded-xl bg-[#DC4545] px-4 py-2 text-xs font-semibold text-white"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-xl border border-[#E7EAF0] px-4 py-2 text-xs font-semibold text-[#17212F]"
              >
                {t.common.cancel}
              </button>
            </div>
          )}
        </section>
      </div>
    </AppShell>
  );
}
