import {
  ArrowRight,
  BrainCircuit,
  CalendarCheck2,
  Check,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  FileCheck2,
  Menu,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  UsersRound,
  X,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";

type Destination = "about" | "ndis" | "ai" | "security" | "contact";
const nav: [string, Destination][] = [
  ["Platform", "ai"],
  ["For NDIS providers", "ndis"],
  ["About", "about"],
  ["Security", "security"],
];
const day: {
  time: string;
  title: string;
  copy: string;
  icon: LucideIcon;
  tone: string;
}[] = [
  {
    time: "6:42 am",
    title: "A shift needs a worker",
    copy: "Provider.ai checks availability, credentials, travel and participant fit—then prepares two safe matches.",
    icon: CalendarCheck2,
    tone: "bg-[#e9f2ff] text-[#2563eb]",
  },
  {
    time: "9:15 am",
    title: "A plan is moving faster than expected",
    copy: "The service team sees the funding risk early, with the participant context already attached.",
    icon: UsersRound,
    tone: "bg-[#e8f8f1] text-[#21805f]",
  },
  {
    time: "1:08 pm",
    title: "Screening evidence is due",
    copy: "The right person receives a prepared request. The compliance record stays linked and auditable.",
    icon: ShieldCheck,
    tone: "bg-[#fff2e4] text-[#9b5e1d]",
  },
  {
    time: "4:18 pm",
    title: "Twelve claims are ready",
    copy: "Delivered supports have passed the checks and wait for a human to approve the batch.",
    icon: CircleDollarSign,
    tone: "bg-[#f0ecff] text-[#684bc0]",
  },
];
const outcomes = [
  [
    "One participant record",
    "Plans, goals, service agreements, notes and communication stay together.",
  ],
  [
    "A roster that understands care",
    "Match people using availability, credentials, continuity and travel—not guesswork.",
  ],
  [
    "Compliance in the flow of work",
    "Evidence is collected where work happens, with ownership and history visible.",
  ],
  [
    "Claims built from delivery",
    "Turn approved support into cleaner billing without entering the same information twice.",
  ],
];

export function ProviderHome({
  onGetStarted,
  onSignIn,
  onNavigate,
}: {
  onGetStarted: () => void;
  onSignIn: () => void;
  onNavigate: (page: Destination) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="provider-day-home min-h-screen bg-[#f8fafc] text-[#132238]">
      <header className="sticky top-0 z-50 border-b border-[#dfe6ee]/80 bg-[#f8fafc]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1320px] items-center px-5 lg:px-8">
          <button
            className="flex items-center gap-2.5"
            onClick={() => scrollTo({ top: 0, behavior: "smooth" })}
          >
            <img className="size-9" src="/brand/provider-ai-mark.png" alt="" />
            <strong className="text-[18px] tracking-[-.04em]">
              Provider.ai
            </strong>
          </button>
          <nav className="ml-auto hidden gap-1 lg:flex">
            {nav.map(([label, page]) => (
              <button
                className="rounded-lg px-4 py-2 text-[13px] font-semibold text-[#617086] hover:bg-white hover:text-[#18283e]"
                onClick={() => onNavigate(page)}
                key={page}
              >
                {label}
              </button>
            ))}
          </nav>
          <div className="ml-5 hidden gap-2 lg:flex">
            <button
              className="h-10 rounded-lg px-4 text-[13px] font-semibold text-[#526176] hover:bg-white"
              onClick={onSignIn}
            >
              Sign in
            </button>
            <button
              className="h-10 rounded-lg bg-[#15243a] px-5 text-[13px] font-bold text-white shadow-sm hover:bg-brand-700"
              onClick={onGetStarted}
            >
              Explore workspace
            </button>
          </div>
          <button
            className="ml-auto grid size-10 place-items-center rounded-lg border border-[#dce3eb] bg-white lg:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="grid gap-1 border-t border-[#e0e6ed] bg-white p-4 lg:hidden">
            {nav.map(([label, page]) => (
              <button
                className="flex justify-between rounded-lg p-3 text-left text-sm font-semibold"
                onClick={() => onNavigate(page)}
                key={page}
              >
                {label}
                <ChevronRight className="size-4" />
              </button>
            ))}
            <button
              className="mt-2 rounded-lg bg-brand-600 p-3 text-sm font-bold text-white"
              onClick={onGetStarted}
            >
              Explore workspace
            </button>
          </div>
        )}
      </header>

      <main>
        <section className="relative overflow-hidden px-5 pb-24 pt-20 lg:px-8 lg:pb-32 lg:pt-28">
          <div className="absolute -right-40 top-0 size-[620px] rounded-full bg-[#dceaff]/55 blur-3xl" />
          <div className="absolute -left-40 bottom-0 size-[420px] rounded-full bg-[#e8f6ef]/60 blur-3xl" />
          <div className="relative mx-auto grid max-w-[1320px] gap-16 lg:grid-cols-[.92fr_1.08fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#cddcf1] bg-white px-3 py-2 text-[10px] font-extrabold uppercase tracking-[.14em] text-brand-700 shadow-sm">
                <Sparkles className="size-4" />
                The operating system for growing NDIS providers
              </span>
              <h1 className="mt-7 max-w-[700px] text-[clamp(50px,6vw,82px)]! font-semibold! leading-[.98]! tracking-[-.065em]! text-[#102039]!">
                A calmer way to run your provider.
              </h1>
              <p className="mt-7 max-w-[610px] text-[18px] leading-8 text-[#617086]">
                Provider.ai connects care, workforce, compliance and
                finance—then turns a busy provider day into a short list of
                clear, safe decisions.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <button
                  className="group inline-flex h-13 items-center gap-2 rounded-xl bg-brand-600 px-6 text-sm font-bold text-white shadow-[0_14px_28px_rgba(37,99,235,.2)] hover:bg-brand-700"
                  onClick={onGetStarted}
                >
                  See Provider.ai at work
                  <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                </button>
                <button
                  className="inline-flex h-13 items-center gap-2 rounded-xl border border-[#d7e0ea] bg-white px-6 text-sm font-semibold text-[#33445c] hover:border-brand-200"
                  onClick={() => onNavigate("ndis")}
                >
                  Built for NDIS providers
                </button>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[11px] font-semibold text-[#708096]">
                {[
                  "For small and medium teams",
                  "Human approval stays in control",
                  "Australian NDIS workflows",
                ].map((item) => (
                  <span className="flex items-center gap-2" key={item}>
                    <Check className="size-4 text-[#20966c]" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-7 rounded-[40px] bg-gradient-to-br from-[#dbeaff] to-[#eaf5ef] opacity-80 blur-2xl" />
              <div className="relative overflow-hidden rounded-[26px] border border-[#dce4ed] bg-white shadow-[0_35px_90px_rgba(40,63,98,.16)]">
                <header className="flex items-center justify-between border-b border-[#e7ebf0] px-5 py-4">
                  <div>
                    <small className="text-[9px] font-extrabold uppercase tracking-[.13em] text-brand-600">
                      Today · Harbour Care
                    </small>
                    <strong className="mt-1 block text-[15px]">
                      Your provider day
                    </strong>
                  </div>
                  <span className="flex items-center gap-2 rounded-full bg-[#eaf8f2] px-3 py-1.5 text-[9px] font-bold text-[#21775a]">
                    <i className="size-1.5 rounded-full bg-[#2db484]" />
                    Services running
                  </span>
                </header>
                <div className="p-3 sm:p-5">
                  {day.map((item, index) => (
                    <button
                      className="group grid w-full grid-cols-[58px_42px_1fr_auto] items-start gap-3 rounded-xl border-0 bg-transparent px-2 py-4 text-left transition hover:bg-[#f6f9fd] max-sm:grid-cols-[42px_1fr_auto]"
                      onClick={onGetStarted}
                      key={item.time}
                    >
                      <time className="pt-2 text-[9px] font-bold text-[#8996a7] max-sm:hidden">
                        {item.time}
                      </time>
                      <span
                        className={`grid size-10 place-items-center rounded-xl ${item.tone}`}
                      >
                        <item.icon className="size-[18px]" />
                      </span>
                      <span>
                        <strong className="block text-xs">{item.title}</strong>
                        <small className="mt-1.5 block max-w-[440px] text-[10px] leading-5 text-[#748196]">
                          {item.copy}
                        </small>
                      </span>
                      <ChevronRight className="mt-2 size-4 text-[#a2adbb] transition group-hover:translate-x-1 group-hover:text-brand-600" />
                      {index < day.length - 1 && (
                        <i className="col-span-full ml-[78px] h-px bg-[#edf0f4] max-sm:ml-[54px]" />
                      )}
                    </button>
                  ))}
                </div>
                <footer className="flex items-center justify-between bg-[#102039] px-5 py-4 text-white">
                  <span className="flex items-center gap-2 text-[10px] text-[#aebbc9]">
                    <BrainCircuit className="size-4 text-[#8eb4fb]" />4 signals,
                    ranked by impact
                  </span>
                  <button
                    className="flex items-center gap-2 text-[11px] font-bold"
                    onClick={onGetStarted}
                  >
                    Open briefing
                    <ArrowRight className="size-4" />
                  </button>
                </footer>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-[#e1e7ed] bg-white px-5 py-7 lg:px-8">
          <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-5 text-[10px] font-extrabold uppercase tracking-[.12em] text-[#7d8999]">
            <span>One connected operation</span>
            {[
              "Participants",
              "Workforce",
              "Service delivery",
              "Quality",
              "Finance",
            ].map((item) => (
              <span className="flex items-center gap-3" key={item}>
                <i className="size-1 rounded-full bg-brand-400" />
                {item}
              </span>
            ))}
          </div>
        </section>

        <section className="bg-[#102039] px-5 py-24 text-white lg:px-8 lg:py-32">
          <div className="mx-auto max-w-[1180px]">
            <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-[.14em] text-[#8fb5fa]">
                  Less admin. Better control.
                </span>
                <h2 className="mt-5 text-[clamp(38px,5vw,60px)]! font-semibold! leading-[1.03]! tracking-[-.055em]! text-white!">
                  One record of what is really happening.
                </h2>
              </div>
              <p className="max-w-[570px] text-[15px] leading-8 text-[#a8b5c6]">
                Provider.ai is not another disconnected module. Each part
                understands the others, so the right context follows the work
                from participant to worker to service to claim.
              </p>
            </div>
            <div className="mt-16 grid overflow-hidden rounded-[24px] border border-white/10 md:grid-cols-2">
              {outcomes.map(([title, copy], index) => (
                <article
                  className={`min-h-[240px] p-7 ${index % 2 ? "md:border-l md:border-white/10" : ""} ${index > 1 ? "border-t border-white/10" : ""}`}
                  key={title}
                >
                  <span className="text-[10px] font-extrabold text-[#789ee4]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-10 text-[21px]! font-semibold! text-white!">
                    {title}
                  </h3>
                  <p className="mt-3 max-w-[420px] text-xs leading-6 text-[#9eacbe]">
                    {copy}
                  </p>
                  <button
                    className="mt-7 flex items-center gap-2 text-[11px] font-bold text-[#9fc0ff]"
                    onClick={onGetStarted}
                  >
                    See the workflow
                    <ArrowRight className="size-4" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-24 lg:px-8 lg:py-32">
          <div className="mx-auto grid max-w-[1180px] gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-[.14em] text-brand-600">
                AI with boundaries
              </span>
              <h2 className="mt-5 text-[clamp(38px,5vw,58px)]! font-semibold! leading-[1.04]! tracking-[-.055em]!">
                Helpful enough to matter. Careful enough for care.
              </h2>
              <p className="mt-5 text-sm leading-7 text-[#68778b]">
                Provider.ai explains what it found, links the source and waits
                for a person before important actions move forward.
              </p>
              <button
                className="mt-7 flex items-center gap-2 text-xs font-bold text-brand-700"
                onClick={() => onNavigate("ai")}
              >
                How Provider intelligence works
                <ArrowRight className="size-4" />
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                [
                  MessageSquareText,
                  "Ask in plain language",
                  "Get answers across authorised provider records.",
                ],
                [
                  FileCheck2,
                  "See the source",
                  "Every recommendation carries the context behind it.",
                ],
                [
                  ShieldCheck,
                  "Approve important actions",
                  "People remain responsible for consequential decisions.",
                ],
                [
                  Clock3,
                  "Keep the history",
                  "Changes, approvals and evidence stay auditable.",
                ],
              ].map(([Icon, title, copy]) => (
                <article
                  className="rounded-2xl border border-[#e1e7ee] bg-[#f8fafc] p-6"
                  key={String(title)}
                >
                  {typeof Icon !== "string" && (
                    <Icon className="size-5 text-brand-600" />
                  )}
                  <h3 className="mt-8 text-[16px]! font-semibold!">
                    {String(title)}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-[#6c7a8e]">
                    {String(copy)}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 pb-24 lg:px-8 lg:pb-32">
          <div className="mx-auto max-w-[1180px] overflow-hidden rounded-[30px] bg-brand-600 px-7 py-14 text-center text-white shadow-[0_28px_65px_rgba(37,99,235,.2)] sm:px-12 lg:py-20">
            <Sparkles className="mx-auto size-6" />
            <h2 className="mx-auto mt-6 max-w-[800px] text-[clamp(38px,5vw,60px)]! font-semibold! leading-[1.04]! tracking-[-.055em]! text-white!">
              Your provider can feel this clear.
            </h2>
            <p className="mx-auto mt-5 max-w-[560px] text-sm leading-7 text-[#dbe8ff]">
              Explore a working Provider.ai workspace built around a real NDIS
              provider day.
            </p>
            <button
              className="mt-8 inline-flex h-13 items-center gap-2 rounded-xl bg-white px-6 text-sm font-bold text-brand-700 shadow-lg"
              onClick={onGetStarted}
            >
              Explore the workspace
              <ArrowRight className="size-4" />
            </button>
          </div>
        </section>
      </main>
      <footer className="border-t border-[#e0e6ed] bg-white px-5 py-10 lg:px-8">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-6">
          <div>
            <span className="flex items-center gap-2">
              <img
                className="size-8"
                src="/brand/provider-ai-mark.png"
                alt=""
              />
              <strong>Provider.ai</strong>
            </span>
            <p className="mt-2 text-[11px] text-[#758297]">
              Connected intelligence for Australian NDIS providers.
            </p>
          </div>
          <div className="flex flex-wrap gap-5">
            {[
              ["About", "about"],
              ["NDIS", "ndis"],
              ["Security", "security"],
              ["Contact", "contact"],
            ].map(([label, page]) => (
              <button
                className="text-xs font-semibold text-[#657389]"
                onClick={() => onNavigate(page as Destination)}
                key={page}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
