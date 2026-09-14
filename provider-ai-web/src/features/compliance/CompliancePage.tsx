import { ArrowRight, BookOpenCheck, CalendarDays, CheckCircle2, ChevronRight, FileCheck2, FileText, Filter, ShieldCheck, Sparkles } from "lucide-react";
import { complianceItems } from "../../mocks/mockDomain";
import { ActionRow, ModuleHeader } from "../shared/components/ModuleUi";

export function CompliancePage() {
  return (
    <section className="page w-full max-w-none px-[clamp(12px,1.5vw,24px)] pb-14 pt-8 text-[15px] leading-normal module-page">
      <ModuleHeader
        eyebrow="Quality & safeguards"
        title="Compliance centre"
        subtitle="Know what is ready, what is missing and where the evidence lives."
        action="Start internal audit"
      />
      <div className="compliance-hero [display:grid] [grid-template-columns:1fr_300px] [gap:12px] [margin-bottom:12px] max-[1000px]:[grid-template-columns:1fr]">
        <div className="audit-score [border:1px_solid_var(--border)] [border-radius:14px] [background:white] [padding:20px] [display:flex] [align-items:center] [gap:20px] [&_h2]:[margin:9px_0_4px] [&_h2]:[font:700_15px_Manrope] [&_p]:[margin:0] [&_p]:[max-width:530px] [&_p]:[color:#8c8c9b] [&_p]:[font-size:8.5px] [&_p]:[line-height:1.5]">
          <div className="large-ring [width:105px] [height:105px] [border-radius:50%] [display:grid] [place-content:center] [text-align:center] [background:radial-gradient(circle,white_62%,transparent_63%),conic-gradient(#5292dc_94%,#e6eef8_0)] [&_strong]:[font:700_27px_Manrope] [&_small]:[color:#8e8e9d] [&_small]:[font-size:7px]">
            <strong>94</strong>
            <small>Audit readiness</small>
          </div>
          <div>
            <span className="live-chip [display:inline-flex] [align-items:center] [gap:5px] [padding:4px_7px] [border-radius:6px] [color:#25805f] [background:#e9f7f2] [font-size:7.5px] [font-weight:700] [&_i]:[width:5px] [&_i]:[height:5px] [&_i]:[border-radius:50%] [&_i]:[background:#28aa7d]">
              <i /> Evidence current
            </span>
            <h2>Your organisation is well prepared</h2>
            <p>
              12 actions remain across 184 mapped evidence items. No critical
              deadlines are at risk.
            </p>
            <div className="score-meta [display:flex] [gap:16px] [margin-top:12px] [color:#8d8d9b] [font-size:8px] [&_strong]:[color:#3c3b4a]">
              <span>
                <strong>184</strong> evidence items
              </span>
              <span>
                <strong>12</strong> open actions
              </span>
              <span>
                <strong>3</strong> upcoming reviews
              </span>
            </div>
          </div>
        </div>
        <div className="next-audit [border:1px_solid_var(--border)] [border-radius:14px] [background:white] [padding:17px] [display:grid] [grid-template-columns:38px_1fr] [gap:10px] [align-content:center] [&>span]:[width:38px] [&>span]:[height:38px] [&>span]:[border-radius:10px] [&>span]:[display:grid] [&>span]:[place-items:center] [&>span]:[background:#fff0df] [&>span]:[color:#a8692c] [&>div_small]:[display:block] [&>div_small]:[margin:0] [&>div_strong]:[display:block] [&>div_strong]:[margin:0] [&>div_p]:[display:block] [&>div_p]:[margin:0] [&>div_small]:[color:#9292a1] [&>div_small]:[font-size:7.5px] [&>div_strong]:[margin-top:4px] [&>div_strong]:[font:700_11px_Manrope] [&>div_p]:[margin-top:3px] [&>div_p]:[color:#aa6829] [&>div_p]:[font-size:7.5px] [&_button]:[grid-column:1/-1] [&_button]:[margin-top:7px] [&_button]:[border:1px_solid_var(--border)] [&_button]:[border-radius:8px] [&_button]:[background:white] [&_button]:[padding:8px] [&_button]:[color:#4e89cc] [&_button]:[font-size:8px] [&_button]:[font-weight:700]">
          <span>
            <CalendarDays />
          </span>
          <div>
            <small>Next surveillance audit</small>
            <strong>21 October 2026</strong>
            <p>80 days remaining</p>
          </div>
          <button>Open audit plan</button>
        </div>
      </div>
      <div className="compliance-layout [display:grid] [grid-template-columns:minmax(550px,1fr)_320px] [gap:12px] max-[1000px]:[grid-template-columns:1fr]">
        <article className="table-panel [border:1px_solid_var(--border)] [border-radius:14px] [background:white] [overflow:hidden] [box-shadow:0_4px_20px_rgba(31,30,48,.03)] max-[760px]:[overflow-x:auto]">
          <div className="panel-heading [display:flex] [align-items:flex-start] [justify-content:space-between] [padding-bottom:16px] [&_h2]:[margin:0] [&_h2]:[font:700_14px_Manrope] [&_p]:[margin:4px_0_0] [&_p]:[color:#9898a8] [&_p]:[font-size:10px] [&_h2]:[font-size:14px] [&_h2]:[font-size:15px] [&_p]:[font-size:11px] [&_h2]:[font-size:18px] [&_p]:[font-size:13px]">
            <div>
              <h2>Practice standards coverage</h2>
              <p>Evidence mapped to your registration groups</p>
            </div>
            <button className="filter-button [background:white] [border:1px_solid_var(--border)] [border-radius:10px] [padding:10px_13px] [display:flex] [align-items:center] [gap:7px] [font-size:11.5px] [font-weight:600] [cursor:pointer] [font-size:10px] [font-size:12.5px] [font-size:14px]">
              <Filter size={15} /> Filter modules
            </button>
          </div>
          <div className="standards-list [padding:0_18px_10px]">
            {complianceItems.map((item) => (
              <button className="standard-row [width:100%] [padding:12px_0] [border:0] [border-top:1px_solid_#ebf2f9] [background:white] [display:grid] [grid-template-columns:35px_1fr_110px_70px_16px] [gap:9px] [align-items:center] [text-align:left] [&>span:nth-child(2)_strong]:[display:block] [&>span:nth-child(2)_small]:[display:block] [&>span:nth-child(2)_strong]:[font-size:9px] [&>span:nth-child(2)_small]:[margin-top:4px] [&>span:nth-child(2)_small]:[color:#9898a6] [&>span:nth-child(2)_small]:[font-size:7.5px] [&_strong]:[font-size:11.5px] [&_small]:[font-size:9.5px] [&_strong]:[font-size:14px] [&_small]:[font-size:12.5px]" key={item.area}>
                <span className={`standard-icon [width:34px] [height:34px] [border-radius:9px] [display:grid] [place-items:center] [&.mint]:[background:#e7f7f1] [&.mint]:[color:#25805f] [&.violet]:[background:#ecf5ff] [&.violet]:[color:#508bce] [&.blue]:[background:#e7f3ff] [&.blue]:[color:#3479b8] [&.amber]:[background:#fff0df] [&.amber]:[color:#a96829] [&.rose]:[background:#ffebee] [&.rose]:[color:#b54d61] ${item.tone}`}>
                  <ShieldCheck size={17} />
                </span>
                <span>
                  <strong>{item.area}</strong>
                  <small>
                    {item.evidence} evidence items · {item.owner}
                  </small>
                </span>
                <span className="standard-score [display:grid] [grid-template-columns:28px_1fr] [gap:6px] [align-items:center] [&_strong]:[font-size:8px] [&_i]:[height:4px] [&_i]:[border-radius:3px] [&_i]:[background:#e6eef8] [&_i]:[overflow:hidden] [&_b]:[height:100%] [&_b]:[display:block] [&_b]:[border-radius:inherit] [&_b]:[background:#5897df]">
                  <strong>{item.score}%</strong>
                  <i>
                    <b style={{ width: `${item.score}%` }} />
                  </i>
                </span>
                <span
                  className={item.issues ? "issue-count [padding:4px_6px] [border-radius:6px] [background:#fff1df] [color:#a66729] [text-align:center] [font-size:7px] [font-weight:700] [&.clear]:[background:#e8f7f1] [&.clear]:[color:#257f5f]" : "issue-count [padding:4px_6px] [border-radius:6px] [background:#fff1df] [color:#a66729] [text-align:center] [font-size:7px] [font-weight:700] [&.clear]:[background:#e8f7f1] [&.clear]:[color:#257f5f] clear"}
                >
                  {item.issues ? `${item.issues} actions` : "Complete"}
                </span>
                <ChevronRight size={16} />
              </button>
            ))}
          </div>
        </article>
        <aside className="compliance-side [display:grid] [gap:12px] [align-content:start] max-[1000px]:[grid-template-columns:1fr_1fr] max-[760px]:[grid-template-columns:1fr]">
          <article className="panel [background:white] [border:1px_solid_var(--border)] [border-radius:15px] [box-shadow:0_5px_24px_rgba(31,30,48,.035)] [&_button]:[border:0] [&_button]:[background:transparent] [&_button]:[cursor:pointer] [&_button]:[color:#aaaab8] [padding:20px] deadline-panel [padding-bottom:5px]">
            <div className="panel-heading [display:flex] [align-items:flex-start] [justify-content:space-between] [padding-bottom:16px] [&_h2]:[margin:0] [&_h2]:[font:700_14px_Manrope] [&_p]:[margin:4px_0_0] [&_p]:[color:#9898a8] [&_p]:[font-size:10px] [&_h2]:[font-size:14px] [&_h2]:[font-size:15px] [&_p]:[font-size:11px] [&_h2]:[font-size:18px] [&_p]:[font-size:13px]">
              <div>
                <h2>Priority actions</h2>
                <p>Due in the next 14 days</p>
              </div>
              <span className="count-pill [background:#eff6ff] [color:#4f8ace] [font-size:9px] [font-weight:700] [padding:4px_7px] [border-radius:7px]">4</span>
            </div>
            <ActionRow
              tone="rose"
              title="Review participant risk assessment"
              meta="Isla Wilson · due tomorrow"
            />
            <ActionRow
              tone="amber"
              title="Verify worker screening renewal"
              meta="Liam Smith · due 8 Aug"
            />
            <ActionRow
              tone="violet"
              title="Approve incident corrective action"
              meta="INC-2041 · due 11 Aug"
            />
            <button className="view-all [width:100%] [padding:11px_0] [border:0] [background:white] [color:#4e89cc] [display:flex] [justify-content:center] [align-items:center] [gap:5px] [font-size:8px] [font-weight:700]">
              View all compliance actions <ArrowRight size={14} />
            </button>
          </article>
          <article className="briefing-card [padding:18px] [border:1px_solid_#daeafc] [border-radius:15px] [background:radial-gradient(circle_at_100%_0,#e3f0ff,transparent_40%),linear-gradient(145deg,#f8fbff,#edf5ff)] [&_>_p]:[margin:14px_0] [&_>_p]:[font-size:10px] [&_>_p]:[color:#6f6b82] [&_>_p]:[line-height:1.55] [&_>_button]:[border:0] [&_>_button]:[background:transparent] [&_>_button]:[color:#4d88cc] [&_>_button]:[padding:0] [&_>_button]:[display:flex] [&_>_button]:[gap:6px] [&_>_button]:[align-items:center] [&_>_button]:[font-size:9.5px] [&_>_button]:[font-weight:700]">
            <div className="briefing-title [display:grid] [grid-template-columns:33px_1fr_20px] [align-items:center] [gap:8px] [&_>_span]:[width:33px] [&_>_span]:[height:33px] [&_>_span]:[border-radius:10px] [&_>_span]:[display:grid] [&_>_span]:[place-items:center] [&_>_span]:[background:white] [&_>_span]:[color:#569ae8] [&_strong]:[display:block] [&_small]:[display:block] [&_strong]:[font:700_11.5px_Manrope] [&_small]:[margin-top:3px] [&_small]:[color:#919dab] [&_small]:[font-size:8.5px] [&_button]:[border:0] [&_button]:[background:transparent] [&_button]:[color:#85819a]">
              <span>
                <Sparkles size={18} />
              </span>
              <div>
                <strong>Evidence assistant</strong>
                <small>Provider.ai quality intelligence</small>
              </div>
            </div>
            <p>
              I found two policies referenced in training records that have
              newer approved versions.
            </p>
            <button>
              Review evidence gap <ArrowRight size={14} />
            </button>
          </article>
        </aside>
      </div>
    </section>
  );
}
