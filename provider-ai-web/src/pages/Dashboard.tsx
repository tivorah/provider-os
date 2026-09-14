import { useQuery } from "@tanstack/react-query";
import {
  AlertCircle,
  ArrowRight,
  CalendarPlus,
  ChevronRight,
  FileCheck2,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { api } from "../api";
import { DashboardSkeleton } from "../features/dashboard";

const navigate = (detail: string) =>
  window.dispatchEvent(new CustomEvent("provider-navigate", { detail }));
const openAssistant = () =>
  window.dispatchEvent(new CustomEvent("provider-assistant"));

export function Dashboard() {
  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["dashboard"],
    queryFn: api.dashboard,
  });
  if (isLoading) return <DashboardSkeleton />;
  if (error || !data)
    return (
      <section className="page">
        <div className="grid min-h-[360px] place-content-center justify-items-center rounded-[24px] border border-[#e2e8f0] bg-white p-8 text-center">
          <AlertCircle className="size-9 text-[#d55c70]" />
          <h1 className="mt-5">Your overview is unavailable</h1>
          <p className="mt-2 text-sm text-muted">
            We couldn’t load your operational data.
          </p>
          <button className="primary-button mt-6" onClick={() => refetch()}>
            <RefreshCw className={isFetching ? "animate-spin" : ""} />
            Try again
          </button>
        </div>
      </section>
    );

  return (
    <section className="provider-dashboard page max-w-none">
      <header className="mb-8 flex items-end justify-between gap-6 max-lg:flex-col max-lg:items-start">
        <div>
          <div className="mb-3 flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[.14em] text-[#6f7e94]">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#43c595] opacity-70" />
              <span className="relative size-2 rounded-full bg-[#219c70]" />
            </span>
            Thursday, 3 September · Live operation
          </div>
          <h1 className="font-semibold! tracking-[-.04em]!">
            {data.greeting}.
          </h1>
          <p className="mt-2 text-[15px] text-[#68768b]">{data.summary}</p>
        </div>
        <div className="flex gap-2 max-sm:w-full">
          <button
            className="secondary-button max-sm:flex-1"
            onClick={openAssistant}
          >
            <Sparkles className="size-4" />
            Ask Provider AI
          </button>
          <button
            className="primary-button max-sm:flex-1"
            onClick={() => navigate("roster")}
          >
            <CalendarPlus className="size-4" />
            Create shift
          </button>
        </div>
      </header>
      <div className="grid gap-4 xl:grid-cols-[1.35fr_.65fr]">
        <article className="dashboard-brief relative overflow-hidden rounded-[24px] bg-[#101c30] p-6 text-white shadow-[0_20px_45px_rgba(17,31,53,.13)] sm:p-8">
          <div className="dashboard-brief-grid" />
          <div className="relative">
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[.14em] text-[#91b6ff]">
                <Sparkles className="size-4" />
                Provider intelligence
              </span>
              <span className="rounded-full border border-white/10 bg-white/[.06] px-2.5 py-1 text-[9px] font-bold text-[#9cabbe]">
                Updated just now
              </span>
            </div>
            <h2 className="mt-8 max-w-[660px] font-semibold! leading-[1.16]! tracking-[-.035em]! text-white!">
              Your day is steady.
              <br />
              <span className="text-[#98baff]">
                Two actions will keep it that way.
              </span>
            </h2>
            <p className="mt-4 max-w-[680px] text-sm leading-7 text-[#b4c0d2]">
              Fill the open Lucas Brown shift before midday, then request Liam
              Smith’s updated screening evidence. The remaining services and
              claim work are on track.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              <button
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand-500 px-4 text-xs font-bold text-white transition hover:-translate-y-0.5 hover:bg-brand-400"
                onClick={() => navigate("roster")}
              >
                Resolve open shift <ArrowRight className="size-4" />
              </button>
              <button
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/12 bg-white/[.07] px-4 text-xs font-bold text-white transition hover:bg-white/[.12]"
                onClick={() => navigate("compliance")}
              >
                Review credential <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        </article>
        <article className="rounded-[24px] border border-[#e1e7ef] bg-white p-6 shadow-[0_12px_34px_rgba(31,52,86,.045)]">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-[.12em] text-[#8995a8]">
                Today
              </span>
              <h2 className="mt-1.5 text-base!">Service pulse</h2>
            </div>
            <span className="grid size-10 place-items-center rounded-2xl bg-[#ebf8f2] text-[#258060]">
              <ShieldCheck className="size-5" />
            </span>
          </div>
          <div className="mt-7 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-[#f6f8fb] p-4">
              <strong className="text-2xl tracking-[-.04em]">22</strong>
              <small className="mt-2 block text-[10px] font-bold text-[#7c889a]">
                CONFIRMED
              </small>
            </div>
            <div className="rounded-2xl bg-[#fff6e9] p-4">
              <strong className="text-2xl tracking-[-.04em] text-[#9a5c18]">
                2
              </strong>
              <small className="mt-2 block text-[10px] font-bold text-[#96734b]">
                NEED ACTION
              </small>
            </div>
          </div>
          <div className="mt-5">
            <div className="flex justify-between text-[11px] font-semibold text-[#68768a]">
              <span>Coverage</span>
              <strong>94%</strong>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#edf1f5]">
              <i className="block h-full w-[94%] rounded-full bg-[#2aae7f]" />
            </div>
          </div>
          <button
            className="mt-6 flex items-center gap-1.5 text-xs font-bold text-brand-700"
            onClick={() => navigate("analytics")}
          >
            View service health <ArrowRight className="size-4" />
          </button>
        </article>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {data.widgets.map((widget, index) => {
          const Icon =
            [CalendarPlus, UsersRound, FileCheck2, AlertCircle][index] ??
            ShieldCheck;
          const target =
            index === 0
              ? "roster"
              : index === 1
                ? "people"
                : index === 2
                  ? "finance"
                  : "compliance";
          return (
            <button
              className="dashboard-metric group text-left"
              onClick={() => navigate(target)}
              key={widget.id}
            >
              <div className="flex items-start justify-between">
                <span
                  className={`grid size-10 place-items-center rounded-2xl ${index === 0 ? "bg-[#eef4ff] text-brand-600" : index === 1 ? "bg-[#eaf8f2] text-[#23805f]" : index === 2 ? "bg-[#fff5e8] text-[#9b5e1c]" : "bg-[#fff0f2] text-[#b84f63]"}`}
                >
                  <Icon className="size-[18px]" />
                </span>
                {widget.trend && (
                  <span className="rounded-full bg-[#eaf8f2] px-2 py-1 text-[9px] font-extrabold text-[#22765a]">
                    {widget.trend}
                  </span>
                )}
              </div>
              <span className="mt-6 block text-[11px] font-semibold text-[#7b8799]">
                {widget.title}
              </span>
              <strong className="mt-1.5 block text-[26px] tracking-[-.04em]">
                {widget.value}
              </strong>
              <span className="mt-3 flex items-center justify-between text-[10px] text-[#8792a3]">
                {widget.detail}
                <ChevronRight className="size-4 transition group-hover:translate-x-1 group-hover:text-brand-600" />
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-[1.25fr_.75fr]">
        <article className="rounded-[24px] border border-[#e1e7ef] bg-white shadow-[0_12px_34px_rgba(31,52,86,.04)]">
          <header className="flex items-center justify-between border-b border-[#e8ecf2] px-6 py-5">
            <div>
              <h2 className="text-lg!">Today’s roster</h2>
              <p className="mt-1 text-xs text-[#818c9e]">
                The next services across your organisation.
              </p>
            </div>
            <button
              className="text-xs font-bold text-brand-700"
              onClick={() => navigate("roster")}
            >
              Open roster
            </button>
          </header>
          <div className="divide-y divide-[#edf0f4]">
            {data.roster.map((shift, index) => (
              <button
                className="grid min-h-[72px] w-full grid-cols-[68px_1fr_auto] items-center gap-4 px-6 text-left transition hover:bg-[#f8faff] max-sm:grid-cols-[58px_1fr]"
                onClick={() => navigate("roster")}
                key={shift.id}
              >
                <time className="text-xs font-bold text-[#46546b]">
                  {shift.time}
                </time>
                <span className="flex items-center gap-3">
                  <i
                    className="h-9 w-1 rounded-full"
                    style={{ background: shift.colour }}
                  />
                  <span>
                    <strong className="block text-[13px]">
                      {shift.participant}
                    </strong>
                    <small className="mt-1 block text-[10px] text-[#7d899b]">
                      {shift.worker}
                    </small>
                  </span>
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-[9px] font-bold max-sm:col-start-2 max-sm:w-fit ${index === 2 ? "bg-[#fff3e5] text-[#986021]" : "bg-[#eaf8f2] text-[#25785d]"}`}
                >
                  {shift.status}
                </span>
              </button>
            ))}
          </div>
        </article>
        <article className="rounded-[24px] border border-[#e1e7ef] bg-white p-6 shadow-[0_12px_34px_rgba(31,52,86,.04)]">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg!">Needs your attention</h2>
              <p className="mt-1 text-xs text-[#818c9e]">
                Prioritised by operational impact.
              </p>
            </div>
            <span className="grid size-9 place-items-center rounded-full bg-[#fff2e5] text-[#a26320]">
              <AlertCircle className="size-4" />
            </span>
          </div>
          <div className="mt-6 grid gap-3">
            {data.attention.map((item, index) => (
              <button
                className="group rounded-2xl border border-[#e6eaf0] p-4 text-left transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md"
                onClick={() => navigate(index === 0 ? "compliance" : "roster")}
                key={item.id}
              >
                <span className="flex items-center justify-between">
                  <strong className="text-xs">{item.title}</strong>
                  <ChevronRight className="size-4 text-[#9aa5b5] transition group-hover:translate-x-1 group-hover:text-brand-600" />
                </span>
                <small className="mt-2 block text-[10px] leading-5 text-[#7a8698]">
                  {item.detail}
                </small>
              </button>
            ))}
          </div>
          <button
            className="mt-5 flex items-center gap-2 text-xs font-bold text-brand-700"
            onClick={openAssistant}
          >
            <Sparkles className="size-4" />
            Ask Provider AI what to do next
          </button>
        </article>
      </div>
    </section>
  );
}
