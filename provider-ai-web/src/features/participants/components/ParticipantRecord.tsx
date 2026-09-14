import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  FileText,
  Mail,
  MoreHorizontal,
  Phone,
  Plus,
  ShieldCheck,
  Target,
  UsersRound,
  WalletCards,
} from "lucide-react";
import { participants } from "../../../mocks/mockDomain";
import { formatMoney as money } from "../../../utils/formatters";
import { avatarToneClass } from "../../../utils/tailwind";
import { Contact, FundingCard, PeopleCard } from "./ParticipantCards";

export function ParticipantRecord({
  participant,
  tab,
  setTab,
  onBack,
}: {
  participant: (typeof participants)[number];
  tab: string;
  setTab: (value: string) => void;
  onBack: () => void;
}) {
  const utilisation = Math.round((participant.used / participant.budget) * 100);
  return (
    <section className="page w-full max-w-none px-[clamp(12px,1.5vw,24px)] pb-14 pt-8 text-[15px] leading-normal participant-record max-w-none m-0 min-h-[calc(100vh-73px)] w-full max-w-none text-[13px] [&_h1]:font-display [&_h1]:text-[30px] [&_h2]:font-display [&_p]:text-[13px] [&_small]:text-[11px]">
      <button className="record-back [margin-bottom:13px] [border:0] [background:none] [display:flex] [align-items:center] [gap:6px] [color:#5390d5] [font-size:11px] [font-weight:750] [&_svg]:[width:15px]" onClick={onBack}>
        <ArrowLeft />
        All participants
      </button>
      <header className="participant-record-hero [&_p]:[font-size:14px] [&>div>span]:[display:flex] [&>div>span]:[align-items:center] [&>div>span]:[gap:7px] [&>div>span]:[color:#5794d9] [&>div>span]:[font-size:12px] [&>div>span]:[font-weight:800] [&>div>span]:[text-transform:uppercase] [&>div>span]:[letter-spacing:.08em] [display:grid] [grid-template-columns:68px_1fr_auto] [gap:15px] [align-items:center] [&_h1]:[font-size:28px] [&_h1]:[margin:4px_0] [&_p]:[margin:0] [&_p]:[color:#737b8d] [&_p]:[font-size:11px] [&>div>div]:[display:flex] [&>div>div]:[gap:6px] [&>div>div]:[margin-top:9px] [&_em]:[padding:4px_8px] [&_em]:[border-radius:9px] [&_em]:[background:#e6f7ef] [&_em]:[color:#287b61] [&_em]:[font-size:8px] [&_em]:[font-style:normal] [&_em.medium]:[background:#fff0d9] [&_em.medium]:[color:#95651d] [&_em.high]:[background:#ffe4e8] [&_em.high]:[color:#a63e52] [&>aside]:[display:flex] [&>aside]:[gap:7px] [&>aside_button]:[height:37px] [&>aside_button]:[padding:0_11px] [&>aside_button]:[border:1px_solid_#dfe2ea] [&>aside_button]:[border-radius:9px] [&>aside_button]:[background:white] [&>aside_button]:[display:flex] [&>aside_button]:[align-items:center] [&>aside_button]:[gap:6px] [&>aside_button]:[font-size:10px] [&>aside_svg]:[width:14px] max-[760px]:[grid-template-columns:55px_1fr] max-[760px]:[&>aside]:[grid-column:1/-1]">
        <span
          className={`participant-record-avatar [width:66px] [height:66px] [border-radius:18px] [display:grid] [place-items:center] [font-size:17px] [font-weight:800] max-[760px]:[width:53px] max-[760px]:[height:53px] ${avatarToneClass(participant.colour)}`}
        >
          {participant.initials}
        </span>
        <div>
          <span>Participant record</span>
          <h1>{participant.name}</h1>
          <p>
            {participant.pronouns} · NDIS {participant.ndis} ·{" "}
            {participant.location}
          </p>
          <div>
            <em>{participant.status}</em>
            <em className={participant.risk.toLowerCase()}>
              {participant.risk} risk
            </em>
          </div>
        </div>
        <aside>
          <button>
            <Phone />
            Call
          </button>
          <button>
            <Mail />
            Email
          </button>
          <button>
            <MoreHorizontal />
          </button>
        </aside>
      </header>
      <nav className="participant-record-tabs [display:flex] [margin:22px_0_18px] [border-bottom:1px_solid_#dee1e8] [overflow:auto] [&_button]:[width:auto] [&_button]:[white-space:nowrap] [&_button]:[padding:11px_13px] [&_button]:[margin:0] [&_button]:[border-radius:0] [&_button]:[border-bottom:2px_solid_transparent] [&_button]:[font-size:10px] [&_button.active]:[background:none] [&_button.active]:[color:#508cd0] [&_button.active]:[border-color:#5795db] [&_button]:[font-size:12px]">
        {[
          "Overview",
          "Supports & goals",
          "Plan & funding",
          "Support workers",
          "People & contacts",
          "Notes",
          "Documents",
          "Compliance",
        ].map((item) => (
          <button
            className={tab === item ? "active" : ""}
            onClick={() => setTab(item)}
            key={item}
          >
            {item}
          </button>
        ))}
      </nav>
      {tab === "Overview" && (
        <div className="participant-record-grid [display:grid] [grid-template-columns:minmax(0,1.6fr)_minmax(300px,.72fr)] [gap:13px] [&>main]:[display:grid] [&>main]:[align-content:start] [&>main]:[gap:13px] [&>aside]:[display:grid] [&>aside]:[align-content:start] [&>aside]:[gap:13px] max-[1050px]:[grid-template-columns:1fr] max-[1050px]:[&>aside]:[grid-template-columns:1fr_1fr] max-[760px]:[&>aside]:[grid-template-columns:1fr]">
          <main>
            <section className="record-card [padding:17px] [border:1px_solid_#e1e3ea] [border-radius:12px] [background:#fff] [&>button]:[border:0] [&>button]:[background:none] [&>button]:[color:#528ed2] [&>button]:[display:flex] [&>button]:[align-items:center] [&>button]:[gap:5px] [&>button]:[font-size:9px] [&>button]:[font-weight:750] [&>button_svg]:[width:13px] [&>button]:[font-size:11px] participant-about [&_strong]:[font-size:12px] [&_small]:[font-size:12px] [&>p]:[color:#636b7d] [&>p]:[font-size:11px] [&>p]:[line-height:1.6] [&>div:last-child]:[display:grid] [&>div:last-child]:[grid-template-columns:1fr_1fr] [&>div:last-child]:[gap:8px] [&>div:last-child]:[margin-top:13px] [&>div:last-child_span]:[padding:9px] [&>div:last-child_span]:[border-radius:8px] [&>div:last-child_span]:[background:#f7f8fa] [&_strong]:[display:block] [&_strong]:[font-size:10px] [&_small]:[display:block] [&_small]:[font-size:10px] [&_small]:[color:#808798] [&_small]:[margin-top:3px] max-[760px]:[&>div:last-child]:[grid-template-columns:1fr] [&>p]:[font-size:13px]">
              <div className="record-card-title [display:flex] [justify-content:space-between] [align-items:flex-start] [margin-bottom:13px] [&_h2]:[font-size:14px] [&_h2]:[margin:0] [&_p]:[font-size:9px] [&_p]:[color:#858c9c] [&_p]:[margin:3px_0_0] [&_button]:[border:0] [&_button]:[background:none] [&_button]:[color:#528ed2] [&_button]:[display:flex] [&_button]:[align-items:center] [&_button]:[gap:5px] [&_button]:[font-size:9px] [&_button]:[font-weight:750] [&_svg]:[width:13px] [&_h2]:[font-size:16px] [&_p]:[font-size:11px] [&_button]:[font-size:11px]">
                <div>
                  <h2>About {participant.name.split(" ")[0]}</h2>
                  <p>Preferences and information workers should know.</p>
                </div>
                <button>Edit profile</button>
              </div>
              <p>
                {participant.name.split(" ")[0]} enjoys community activities,
                predictable routines and being involved in decisions about daily
                supports. Use clear language, allow processing time and confirm
                changes before the shift.
              </p>
              <div>
                <span>
                  <strong>Preferred communication</strong>
                  <small>Clear verbal prompts and written choices</small>
                </span>
                <span>
                  <strong>Primary address</strong>
                  <small>12 Example Street, {participant.location} NSW</small>
                </span>
                <span>
                  <strong>Service region</strong>
                  <small>Western Sydney</small>
                </span>
                <span>
                  <strong>Plan management</strong>
                  <small>{participant.plan}</small>
                </span>
              </div>
            </section>
            <section className="record-card [padding:17px] [border:1px_solid_#e1e3ea] [border-radius:12px] [background:#fff] [&>button]:[border:0] [&>button]:[background:none] [&>button]:[color:#528ed2] [&>button]:[display:flex] [&>button]:[align-items:center] [&>button]:[gap:5px] [&>button]:[font-size:9px] [&>button]:[font-weight:750] [&>button_svg]:[width:13px] [&>button]:[font-size:11px]">
              <div className="record-card-title [display:flex] [justify-content:space-between] [align-items:flex-start] [margin-bottom:13px] [&_h2]:[font-size:14px] [&_h2]:[margin:0] [&_p]:[font-size:9px] [&_p]:[color:#858c9c] [&_p]:[margin:3px_0_0] [&_button]:[border:0] [&_button]:[background:none] [&_button]:[color:#528ed2] [&_button]:[display:flex] [&_button]:[align-items:center] [&_button]:[gap:5px] [&_button]:[font-size:9px] [&_button]:[font-weight:750] [&_svg]:[width:13px] [&_h2]:[font-size:16px] [&_p]:[font-size:11px] [&_button]:[font-size:11px]">
                <div>
                  <h2>Goals and outcomes</h2>
                  <p>{participant.goals} active goals in the current plan.</p>
                </div>
                <button>
                  View all <ArrowRight />
                </button>
              </div>
              {[
                "Build confidence participating in the community",
                "Develop independence with daily routines",
                "Strengthen social connections",
              ].map((goal, index) => (
                <div className="participant-goal [&_strong]:[font-size:12px] [&_small]:[font-size:12px] [padding:10px_0] [border-top:1px_solid_#e9eaef] [display:grid] [grid-template-columns:31px_1fr_auto] [gap:9px] [align-items:center] [&>span]:[width:30px] [&>span]:[height:30px] [&>span]:[padding:7px] [&>span]:[border-radius:8px] [&>span]:[color:#508bce] [&>span]:[background:#eaf4ff] [&_strong]:[display:block] [&_strong]:[font-size:10px] [&_small]:[display:block] [&_small]:[font-size:10px] [&_small]:[color:#858c9c] [&_small]:[margin-top:2px] [&_em]:[font-size:10px] [&_em]:[font-style:normal] [&_em]:[font-weight:800] [&_em]:[color:#5390d5]" key={goal}>
                  <span>
                    <Target />
                  </span>
                  <div>
                    <strong>{goal}</strong>
                    <small>
                      {
                        [
                          "7 activities recorded this month",
                          "Progress noted across 4 supports",
                          "Two regular community groups attended",
                        ][index]
                      }
                    </small>
                  </div>
                  <em>{[68, 54, 72][index]}%</em>
                </div>
              ))}
            </section>
            <section className="record-card [padding:17px] [border:1px_solid_#e1e3ea] [border-radius:12px] [background:#fff] [&>button]:[border:0] [&>button]:[background:none] [&>button]:[color:#528ed2] [&>button]:[display:flex] [&>button]:[align-items:center] [&>button]:[gap:5px] [&>button]:[font-size:9px] [&>button]:[font-weight:750] [&>button_svg]:[width:13px] [&>button]:[font-size:11px]">
              <div className="record-card-title [display:flex] [justify-content:space-between] [align-items:flex-start] [margin-bottom:13px] [&_h2]:[font-size:14px] [&_h2]:[margin:0] [&_p]:[font-size:9px] [&_p]:[color:#858c9c] [&_p]:[margin:3px_0_0] [&_button]:[border:0] [&_button]:[background:none] [&_button]:[color:#528ed2] [&_button]:[display:flex] [&_button]:[align-items:center] [&_button]:[gap:5px] [&_button]:[font-size:9px] [&_button]:[font-weight:750] [&_svg]:[width:13px] [&_h2]:[font-size:16px] [&_p]:[font-size:11px] [&_button]:[font-size:11px]">
                <div>
                  <h2>Upcoming supports</h2>
                  <p>Next confirmed services and assigned workers.</p>
                </div>
                <button>Open roster</button>
              </div>
              {[
                [
                  "Today · 8:00–11:00 am",
                  "Daily personal activities",
                  "Ava Williams",
                ],
                [
                  "Tuesday · 1:00–4:00 pm",
                  "Community participation",
                  "Jack Harris",
                ],
                [
                  "Thursday · 9:30–11:30 am",
                  "Capacity building",
                  "Ava Williams",
                ],
              ].map((item) => (
                <div className="upcoming-support [&_strong]:[font-size:12px] [&_small]:[font-size:12px] [padding:10px_0] [border-top:1px_solid_#e9eaef] [display:grid] [grid-template-columns:31px_1fr_auto] [gap:9px] [align-items:center] [&>svg]:[width:30px] [&>svg]:[height:30px] [&>svg]:[padding:7px] [&>svg]:[border-radius:8px] [&>svg]:[color:#508bce] [&>svg]:[background:#eaf4ff] [&_strong]:[display:block] [&_strong]:[font-size:10px] [&_small]:[display:block] [&_small]:[font-size:10px] [&_small]:[color:#858c9c] [&_small]:[margin-top:2px] [&_em]:[padding:4px_6px] [&_em]:[border-radius:8px] [&_em]:[background:#e5f6ee] [&_em]:[color:#26785d] [&_em]:[font-size:8px] [&_em]:[font-style:normal]" key={item[0]}>
                  <CalendarDays />
                  <div>
                    <strong>{item[1]}</strong>
                    <small>
                      {item[0]} · {item[2]}
                    </small>
                  </div>
                  <em>Confirmed</em>
                </div>
              ))}
            </section>
          </main>
          <aside>
            <FundingCard participant={participant} utilisation={utilisation} />
            <PeopleCard participant={participant} />
            <section className="record-card [padding:17px] [border:1px_solid_#e1e3ea] [border-radius:12px] [background:#fff] [&>button]:[border:0] [&>button]:[background:none] [&>button]:[color:#528ed2] [&>button]:[display:flex] [&>button]:[align-items:center] [&>button]:[gap:5px] [&>button]:[font-size:9px] [&>button]:[font-weight:750] [&>button_svg]:[width:13px] [&>button]:[font-size:11px] care-alert [&_strong]:[font-size:12px] [&_small]:[font-size:12px] [&>div:not(.record-card-title)]:[display:flex] [&>div:not(.record-card-title)]:[gap:8px] [&>div:not(.record-card-title)]:[padding:9px_0] [&>div:not(.record-card-title)]:[border-top:1px_solid_#e9eaef] [&>div>svg]:[width:15px] [&>div>svg]:[color:#c47a2e] [&_strong]:[display:block] [&_strong]:[font-size:9px] [&_small]:[display:block] [&_small]:[font-size:9px] [&_small]:[color:#858c9c] [&_small]:[margin-top:2px]">
              <div className="record-card-title [display:flex] [justify-content:space-between] [align-items:flex-start] [margin-bottom:13px] [&_h2]:[font-size:14px] [&_h2]:[margin:0] [&_p]:[font-size:9px] [&_p]:[color:#858c9c] [&_p]:[margin:3px_0_0] [&_button]:[border:0] [&_button]:[background:none] [&_button]:[color:#528ed2] [&_button]:[display:flex] [&_button]:[align-items:center] [&_button]:[gap:5px] [&_button]:[font-size:9px] [&_button]:[font-weight:750] [&_svg]:[width:13px] [&_h2]:[font-size:16px] [&_p]:[font-size:11px] [&_button]:[font-size:11px]">
                <div>
                  <h2>Important care information</h2>
                  <p>Shown to assigned workers.</p>
                </div>
                <ShieldCheck />
              </div>
              <div>
                <AlertTriangle />
                <span>
                  <strong>Communication preference</strong>
                  <small>Allow processing time and offer simple choices.</small>
                </span>
              </div>
              <div>
                <CheckCircle2 />
                <span>
                  <strong>No current restrictive practices</strong>
                  <small>Last reviewed 18 July 2026.</small>
                </span>
              </div>
            </section>
          </aside>
        </div>
      )}
      {tab === "People & contacts" && (
        <div className="contacts-screen [display:grid] [grid-template-columns:1fr_1fr] [gap:13px] max-[1050px]:[grid-template-columns:1fr]">
          <section className="record-card [padding:17px] [border:1px_solid_#e1e3ea] [border-radius:12px] [background:#fff] [&>button]:[border:0] [&>button]:[background:none] [&>button]:[color:#528ed2] [&>button]:[display:flex] [&>button]:[align-items:center] [&>button]:[gap:5px] [&>button]:[font-size:9px] [&>button]:[font-weight:750] [&>button_svg]:[width:13px] [&>button]:[font-size:11px]">
            <div className="record-card-title [display:flex] [justify-content:space-between] [align-items:flex-start] [margin-bottom:13px] [&_h2]:[font-size:14px] [&_h2]:[margin:0] [&_p]:[font-size:9px] [&_p]:[color:#858c9c] [&_p]:[margin:3px_0_0] [&_button]:[border:0] [&_button]:[background:none] [&_button]:[color:#528ed2] [&_button]:[display:flex] [&_button]:[align-items:center] [&_button]:[gap:5px] [&_button]:[font-size:9px] [&_button]:[font-weight:750] [&_svg]:[width:13px] [&_h2]:[font-size:16px] [&_p]:[font-size:11px] [&_button]:[font-size:11px]">
              <div>
                <h2>Support coordination</h2>
                <p>Primary plan and service coordination contacts.</p>
              </div>
              <button>
                <Plus />
                Add coordinator
              </button>
            </div>
            <Contact
              name={participant.coordinator}
              role="Primary support coordinator"
              phone="0402 514 889"
              email="maya.singh@coordination.org.au"
              primary
            />
            <Contact
              name="Daniel Wu"
              role="Plan manager contact"
              phone="02 9123 8810"
              email="support@planpartners.example"
            />
          </section>
          <section className="record-card [padding:17px] [border:1px_solid_#e1e3ea] [border-radius:12px] [background:#fff] [&>button]:[border:0] [&>button]:[background:none] [&>button]:[color:#528ed2] [&>button]:[display:flex] [&>button]:[align-items:center] [&>button]:[gap:5px] [&>button]:[font-size:9px] [&>button]:[font-weight:750] [&>button_svg]:[width:13px] [&>button]:[font-size:11px]">
            <div className="record-card-title [display:flex] [justify-content:space-between] [align-items:flex-start] [margin-bottom:13px] [&_h2]:[font-size:14px] [&_h2]:[margin:0] [&_p]:[font-size:9px] [&_p]:[color:#858c9c] [&_p]:[margin:3px_0_0] [&_button]:[border:0] [&_button]:[background:none] [&_button]:[color:#528ed2] [&_button]:[display:flex] [&_button]:[align-items:center] [&_button]:[gap:5px] [&_button]:[font-size:9px] [&_button]:[font-weight:750] [&_svg]:[width:13px] [&_h2]:[font-size:16px] [&_p]:[font-size:11px] [&_button]:[font-size:11px]">
              <div>
                <h2>Important people</h2>
                <p>Family, nominees, guardians and emergency contacts.</p>
              </div>
              <button>
                <Plus />
                Add important person
              </button>
            </div>
            <Contact
              name="Sophie Carter"
              role="Mother · Plan nominee · Emergency contact"
              phone="0412 884 210"
              email="sophie.carter@example.com"
              primary
            />
            <Contact
              name="James Carter"
              role="Brother · Approved contact"
              phone="0421 309 552"
              email="james.carter@example.com"
            />
            <Contact
              name="Dr Priya Nair"
              role="General practitioner"
              phone="02 9635 2100"
              email="reception@parramattamedical.example"
            />
          </section>
          <section className="contact-permissions [grid-column:1/-1] [padding:14px] [border:1px_solid_#d8e9fc] [border-radius:11px] [background:#f4f9ff] [display:grid] [grid-template-columns:35px_1fr_auto] [gap:10px] [align-items:center] [&>svg]:[width:34px] [&>svg]:[height:34px] [&>svg]:[padding:8px] [&>svg]:[border-radius:9px] [&>svg]:[color:#508bce] [&>svg]:[background:#fff] [&_strong]:[font-size:11px] [&_p]:[font-size:9px] [&_p]:[color:#777388] [&_p]:[margin:3px_0] [&_button]:[border:0] [&_button]:[background:none] [&_button]:[color:#508bce] [&_button]:[font-size:9px] [&_button]:[font-weight:750]">
            <ShieldCheck />
            <div>
              <strong>Consent and contact permissions</strong>
              <p>
                Information may only be shared with contacts according to the
                participant’s current consent record. Last confirmed 12 June
                2026.
              </p>
            </div>
            <button>Review consent</button>
          </section>
        </div>
      )}
      {tab === "Support workers" && (
        <div className="support-workers-screen grid gap-3.5">
          <div className="support-workers-heading flex items-end justify-between gap-4 max-md:flex-col max-md:items-start">
            <div>
              <h2>Assigned support workers</h2>
              <p>Workers approved to deliver supports for {participant.name}.</p>
            </div>
            <button className="primary-button [border:0] [color:white] [background:#222a36] [border-radius:10px] [padding:10px_16px] [font-size:12px] [font-weight:600] [cursor:pointer] [box-shadow:0_6px_15px_rgba(36,34,54,.14)] [background:var(--purple)] [display:flex] [align-items:center] [gap:8px] [padding:11px_16px] [&:disabled]:[opacity:.65] [&:disabled]:[cursor:wait] [font-size:12.5px] [font-size:14px]"><Plus />Assign support worker</button>
          </div>
          <div className="support-worker-summary grid grid-cols-4 rounded-xl border border-line bg-white max-md:grid-cols-2 [&>span]:border-l [&>span]:border-line [&>span]:p-4 [&>span:first-child]:border-l-0 [&_strong]:block [&_strong]:text-base [&_small]:mt-1 [&_small]:block [&_small]:text-[11px] [&_small]:text-muted">
            <span><strong>4</strong><small>Assigned workers</small></span>
            <span><strong>2</strong><small>Preferred workers</small></span>
            <span><strong>96%</strong><small>Continuity this month</small></span>
            <span><strong>All current</strong><small>Worker credentials</small></span>
          </div>
          <div className="support-worker-list [&_small]:[font-size:10.5px] [&_em]:[font-size:10px] [&_strong]:[font-size:12.5px] overflow-x-auto rounded-xl border border-line bg-white">
            {[
              {name:"Ava Williams",initials:"AW",role:"Disability Support Worker",relationship:"Preferred worker",shifts:"3 upcoming shifts",since:"Supporting since Feb 2024",tone:"violet"},
              {name:"Jack Harris",initials:"JH",role:"Senior Support Worker",relationship:"Preferred worker",shifts:"1 upcoming shift",since:"Supporting since May 2024",tone:"mint"},
              {name:"Amelia Taylor",initials:"AT",role:"Disability Support Worker",relationship:"Assigned",shifts:"Available as backup",since:"Assigned 12 Jun 2026",tone:"amber"},
              {name:"Liam Smith",initials:"LS",role:"Disability Support Worker",relationship:"Assigned",shifts:"No upcoming shifts",since:"Assigned 4 Jul 2026",tone:"rose"},
            ].map((worker,index)=><article className="grid min-h-[76px] min-w-[980px] grid-cols-[42px_minmax(190px,1.4fr)_minmax(110px,.8fr)_minmax(110px,.8fr)_minmax(130px,1fr)_auto_22px] items-center gap-3 border-t border-line px-3.5 py-3 first:border-t-0" key={worker.name}>
              <span className={`support-worker-avatar ${avatarToneClass(worker.tone)} grid size-10 place-items-center rounded-xl text-[10px] font-extrabold`}>{worker.initials}</span>
              <div className="support-worker-identity [&>strong]:[font-size:14px] [&>p]:[font-size:10px]"><strong className="block text-sm">{worker.name}</strong><small className="block text-[11px] text-muted">{worker.role}</small><p className="mt-1 flex items-center gap-1 text-[10px] text-positive"><ShieldCheck className="size-3" />Screening and required credentials current</p></div>
              <span><small className="block text-[10px] text-muted">Relationship</small><strong className="block text-xs">{worker.relationship}</strong></span>
              <span><small className="block text-[10px] text-muted">Roster</small><strong className="block text-xs">{worker.shifts}</strong></span>
              <span><small className="block text-[10px] text-muted">Participant relationship</small><strong className="block text-xs">{worker.since}</strong></span>
              <em className={`rounded-full px-2 py-1 text-[10px] not-italic ${index<2?"preferred bg-brand-100 text-brand-700":"assigned bg-[#e6f7ef] text-positive"}`}>{index<2?"Preferred":"Assigned"}</em>
              <button className="border-0 bg-transparent"><MoreHorizontal className="size-4" /></button>
            </article>)}
          </div>
          <section className="worker-matching-note grid grid-cols-[34px_1fr_auto] items-center gap-2.5 rounded-xl border border-brand-200 bg-brand-50 px-4 py-3 max-md:grid-cols-[34px_1fr]"><ShieldCheck className="size-8 rounded-lg bg-white p-2 text-brand-700" /><div><strong className="text-xs">Safe worker matching</strong><p className="mt-1 text-[11px] text-muted">Roster suggestions consider participant preferences, worker screening, skills, availability, continuity and service location.</p></div><button className="border-0 bg-transparent text-[10px] font-bold text-brand-700 max-md:col-start-2 max-md:text-left">Review matching preferences</button></section>
        </div>
      )}
      {tab !== "Overview" && tab !== "People & contacts" && tab !== "Support workers" && (
        <div className="participant-tab-screen [min-height:420px] [padding:40px] [border:1px_solid_#e1e3ea] [border-radius:13px] [background:#fff] [text-align:center] [&>span]:[width:50px] [&>span]:[height:50px] [&>span]:[margin:auto] [&>span]:[border-radius:13px] [&>span]:[display:grid] [&>span]:[place-items:center] [&>span]:[color:#518cd0] [&>span]:[background:#eaf4ff] [&_h2]:[font-size:20px] [&>p]:[color:#7f8798] [&>p]:[font-size:11px] [&>div]:[max-width:600px] [&>div]:[margin:22px_auto] [&_button]:[width:100%] [&_button]:[padding:12px] [&_button]:[border:0] [&_button]:[border-top:1px_solid_#e6e8ed] [&_button]:[background:#fff] [&_button]:[display:grid] [&_button]:[grid-template-columns:20px_1fr_15px] [&_button]:[text-align:left] [&_button]:[font-size:10px] [&_button_svg]:[width:14px] [&_button_svg]:[color:#518cd0]">
          <span>
            {tab === "Supports & goals" ? (
              <Target />
            ) : tab === "Plan & funding" ? (
              <WalletCards />
            ) : tab === "Notes" ? (
              <ClipboardList />
            ) : tab === "Documents" ? (
              <FileText />
            ) : (
              <ShieldCheck />
            )}
          </span>
          <h2>{tab}</h2>
          <p>
            This workspace contains the participant’s{" "}
            {tab.toLowerCase()} records, history and relevant actions.
          </p>
          <div>
            {[
              "Current and approved records",
              "Recent changes and activity",
              "Items requiring attention",
              "Record owner and review date",
            ].map((item) => (
              <button key={item}>
                <CheckCircle2 />
                {item}
                <ChevronRight />
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
