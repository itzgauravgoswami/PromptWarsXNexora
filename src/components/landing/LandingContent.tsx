"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  CheckSquare,
  Clock,
  Compass,
  FileText,
  Globe2,
  Layers,
  MessageSquareWarning,
  Network,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { LifeBridgeLogo } from "@/components/ui/logo";
import { DemoBadge } from "@/components/ui/badges";

const PROBLEM_CARDS = [
  {
    title: "Fragmented Information",
    description:
      "Critical details arrive scattered across voice notes, WhatsApp screenshots, photos, and incomplete text messages.",
    icon: Layers,
    accent: "text-[#3678E8] bg-blue-50",
  },
  {
    title: "Delayed Response",
    description:
      "Manual sorting of unstructured messages slows down triage when minutes matter most.",
    icon: Clock,
    accent: "text-[#E78A36] bg-orange-50",
  },
  {
    title: "Unclear Priorities",
    description:
      "Without structured urgency classification, life-threatening situations can be buried under routine updates.",
    icon: MessageSquareWarning,
    accent: "text-[#DC4545] bg-red-50",
  },
  {
    title: "Disconnected Resources",
    description:
      "Affected communities struggle to identify nearby shelters, medical aid, and relief hubs quickly.",
    icon: Network,
    accent: "text-[#159B91] bg-teal-50",
  },
];

const WORKFLOW_STEPS = [
  {
    num: "01",
    title: "Report",
    description:
      "Submit unstructured text, photos, voice recordings, or chat screenshots in English or Hindi.",
  },
  {
    num: "02",
    title: "Understand",
    description:
      "Simulated AI extracts location cues, affected groups, and potential hazards automatically.",
  },
  {
    num: "03",
    title: "Prioritize",
    description:
      "Classify incidents across Critical, High, Medium, and Low urgency tiers with clear rationale.",
  },
  {
    num: "04",
    title: "Connect",
    description:
      "Surface matching fictional demo relief centers, medical units, and shelters with suitability scores.",
  },
  {
    num: "05",
    title: "Act",
    description:
      "Follow prioritized checklists, verify with human reviewers, and export structured reports.",
  },
];

const CAPABILITIES = [
  {
    title: "Multimodal Reporting",
    description:
      "Capture crisis context via text, drag-and-drop images, browser voice recording, or message screenshots.",
    icon: Sparkles,
    image: "/images/flood-response.jpg",
    alt: "Flood relief workers assisting residents in an urban neighborhood",
  },
  {
    title: "AI-Powered Understanding",
    description:
      "Transform messy descriptions into structured summaries, affected-group tags, and hazard breakdowns.",
    icon: Activity,
    image: "/images/medical-response.jpg",
    alt: "Medical responders preparing clinical supplies",
  },
  {
    title: "Urgency Classification",
    description:
      "Consistent Critical, High, Medium, Low, and Unknown tiers with transparent preliminary indicators.",
    icon: ShieldCheck,
    image: "/images/road-safety.jpg",
    alt: "Traffic personnel managing urban road safety",
  },
  {
    title: "Action Planning & Resources",
    description:
      "Generate step-by-step checklists and match incidents with nearby support centers.",
    icon: CheckSquare,
    image: "/images/community-support.jpg",
    alt: "Volunteers organizing community food supplies",
  },
  {
    title: "Intelligent Reporting",
    description:
      "Export clean TXT, CSV, and print-ready situation reports for coordination desks.",
    icon: FileText,
    image: "/images/resource-center.jpg",
    alt: "Humanitarian coordination center organizing supplies",
  },
  {
    title: "Hindi & English Support",
    description:
      "Analyze Devanagari Hindi and English reports seamlessly with full bilingual UI switching.",
    icon: Globe2,
    image: "/images/missing-person-support.jpg",
    alt: "Volunteers at a community support desk",
  },
];

const DEMO_METRICS = [
  {
    value: "1,284",
    label: "Demo Reports Processed",
    note: "Illustrative sample metric",
  },
  {
    value: "92%",
    label: "Reports Successfully Structured",
    note: "Simulated pipeline benchmark",
  },
  {
    value: "340",
    label: "Demo Resources Listed",
    note: "Fictional directory entries",
  },
  {
    value: "7",
    label: "Crisis Categories Monitored",
    note: "Flood, Medical, Fire, Road & more",
  },
];

export function LandingContent() {
  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#17212F]">
      {/* SECTION 1 — NAVIGATION */}
      <header className="sticky top-0 z-40 border-b border-[#E7EAF0] bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="LIFEBridge AI Home">
            <LifeBridgeLogo />
          </Link>

          <nav
            aria-label="Landing navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#667085]"
          >
            <a href="#overview" className="hover:text-[#193B68] transition-colors">
              Overview
            </a>
            <a href="#how-it-works" className="hover:text-[#193B68] transition-colors">
              How It Works
            </a>
            <a href="#capabilities" className="hover:text-[#193B68] transition-colors">
              Capabilities
            </a>
            <a href="#impact" className="hover:text-[#193B68] transition-colors">
              Impact
            </a>
            <Link href="/dashboard" className="hover:text-[#193B68] transition-colors">
              Dashboard
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/report"
              className="hidden sm:inline-flex items-center rounded-xl border border-[#E7EAF0] bg-white px-3.5 py-2 text-sm font-semibold text-[#17212F] hover:bg-[#F7F8FA] transition-colors"
            >
              Report Crisis
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#193B68] px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-[#132E52] transition-colors"
            >
              <span>Launch Platform</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* SECTION 2 — HERO */}
        <section id="overview" className="border-b border-[#E7EAF0] bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="lg:col-span-6 space-y-6"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-[#E7EAF0] bg-[#F7F8FA] px-3 py-1 text-xs font-medium text-[#193B68]">
                  <DemoBadge label="HACKATHON PROTOTYPE" />
                  <span>From Crisis to Clarity. From Information to Action.</span>
                </div>

                <h1 className="font-heading text-4xl font-bold tracking-tight text-[#17212F] sm:text-5xl lg:text-[52px] lg:leading-[1.1]">
                  Every Crisis Deserves a Clear Response.
                </h1>

                <p className="max-w-xl text-base leading-relaxed text-[#667085] sm:text-lg">
                  Transform scattered reports, photographs, voice messages, and
                  real-world emergencies into structured intelligence and
                  meaningful action.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#193B68] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#132E52] transition-colors"
                  >
                    <span>Explore Live Dashboard</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href="#how-it-works"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#E7EAF0] bg-white px-5 py-3 text-sm font-semibold text-[#17212F] hover:bg-[#F7F8FA] transition-colors"
                  >
                    <Compass className="h-4 w-4 text-[#159B91]" aria-hidden="true" />
                    <span>See How It Works</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-2 text-xs text-[#667085]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#159B91]" />
                    English & Hindi Support
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#3678E8]" />
                    Deterministic Simulated AI
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#249B73]" />
                    100% Browser-Ready Demo
                  </span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="lg:col-span-6"
              >
                <div className="overflow-hidden rounded-2xl border border-[#E7EAF0] bg-[#F7F8FA] shadow-md">
                  <Image
                    src="/images/lifebridge-hero.svg"
                    alt="LIFEBridge AI emergency intelligence command center showing incident map, structured situation cards, and resource connections"
                    width={1200}
                    height={675}
                    priority
                    className="h-auto w-full object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 3 — PROBLEM STATEMENT */}
        <section className="py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#159B91]">
                The Coordination Gap
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#17212F] sm:text-4xl">
                When Information Is Scattered, Every Second Matters.
              </h2>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PROBLEM_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-[#E7EAF0] bg-white p-6 shadow-xs transition-transform hover:-translate-y-0.5"
                  >
                    <div
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${card.accent}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-semibold text-[#17212F]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 4 — HOW IT WORKS */}
        <section
          id="how-it-works"
          className="border-y border-[#E7EAF0] bg-white py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#3678E8]">
                Five-Step Intelligence Pipeline
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#17212F] sm:text-4xl">
                How LIFEBridge AI Turns Chaos Into Clarity
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-5">
              {WORKFLOW_STEPS.map((step, idx) => (
                <div key={step.num} className="relative flex md:flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#193B68] font-heading text-sm font-bold text-white">
                      {step.num}
                    </div>
                    {idx < WORKFLOW_STEPS.length - 1 && (
                      <div
                        className="hidden md:block h-px flex-1 bg-[#E7EAF0]"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-[#17212F]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#667085]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5 — CAPABILITIES */}
        <section id="capabilities" className="py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#159B91]">
                  Platform Capabilities
                </p>
                <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#17212F] sm:text-4xl">
                  Built for Real-World Humanitarian Workflows
                </h2>
              </div>
              <Link
                href="/report"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3678E8] hover:underline"
              >
                <span>Try Multimodal Reporting</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <article
                    key={cap.title}
                    className="overflow-hidden rounded-2xl border border-[#E7EAF0] bg-white shadow-xs transition-transform hover:-translate-y-0.5"
                  >
                    <div className="relative h-44 w-full bg-[#F7F8FA]">
                      <Image
                        src={cap.image}
                        alt={cap.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4 text-[#193B68]" aria-hidden="true" />
                        <h3 className="font-heading text-base font-semibold text-[#17212F]">
                          {cap.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                        {cap.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 6 — IMPACT METRICS */}
        <section
          id="impact"
          className="border-y border-[#E7EAF0] bg-[#193B68] py-14 text-white"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-heading text-2xl font-bold sm:text-3xl">
                  Illustrative Demo Impact Metrics
                </h2>
                <p className="mt-1 text-sm text-blue-100">
                  Sample metrics demonstrating platform throughput in simulated
                  evaluation scenarios.
                </p>
              </div>
              <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold">
                Sample / Demo Data Only
              </span>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {DEMO_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-white/15 bg-white/8 p-5"
                >
                  <p className="font-heading text-3xl font-bold text-white">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-blue-50">
                    {metric.label}
                  </p>
                  <p className="mt-1 text-xs text-blue-200">{metric.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7 — FINAL CTA */}
        <section className="py-16 lg:py-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#17212F] sm:text-4xl">
              Better Information. Smarter Decisions. Stronger Communities.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-[#667085]">
              Walk through the complete crisis-to-clarity pipeline in minutes—from
              a raw English or Hindi report to a verified action plan and
              exportable situation report.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-[#193B68] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#132E52] transition-colors"
              >
                <span>Explore LIFEBridge AI</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/report"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E7EAF0] bg-white px-6 py-3 text-sm font-semibold text-[#17212F] hover:bg-[#F7F8FA] transition-colors"
              >
                <Users className="h-4 w-4 text-[#159B91]" aria-hidden="true" />
                <span>Submit Demo Report</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* SECTION 8 — FOOTER */}
      <footer className="border-t border-[#E7EAF0] bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4">
            <div className="md:col-span-2 space-y-3">
              <LifeBridgeLogo />
              <p className="max-w-md text-sm text-[#667085]">
                Every Report Matters. Every Action Counts. An AI-powered crisis
                intelligence and humanitarian coordination prototype.
              </p>
              <p className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                Disclaimer: Frontend-only hackathon prototype using simulated AI
                analysis, dummy incident data, and fictional demo organizations.
                Not an official emergency dispatch system.
              </p>
            </div>
            <div>
              <h3 className="font-heading text-sm font-semibold text-[#17212F]">
                Navigation
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#667085]">
                <li>
                  <Link href="/dashboard" className="hover:text-[#193B68]">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link href="/report" className="hover:text-[#193B68]">
                    Report Situation
                  </Link>
                </li>
                <li>
                  <Link href="/incidents" className="hover:text-[#193B68]">
                    Incidents
                  </Link>
                </li>
                <li>
                  <Link href="/map" className="hover:text-[#193B68]">
                    Crisis Map
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-heading text-sm font-semibold text-[#17212F]">
                Features
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#667085]">
                <li>
                  <Link href="/resources" className="hover:text-[#193B68]">
                    Resource Directory
                  </Link>
                </li>
                <li>
                  <Link href="/reports" className="hover:text-[#193B68]">
                    Reports Center
                  </Link>
                </li>
                <li>
                  <Link href="/settings" className="hover:text-[#193B68]">
                    Bilingual Settings
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-[#E7EAF0] pt-6 text-xs text-[#667085] flex flex-wrap justify-between gap-2">
            <span>© 2026 LIFEBridge AI — Hackathon Demonstration Build</span>
            <span>Every Report Matters. Every Action Counts.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
