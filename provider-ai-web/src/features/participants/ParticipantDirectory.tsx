import { useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  FileText,
  Filter,
  HeartHandshake,
  Mail,
  MapPin,
  MoreHorizontal,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  Target,
  UsersRound,
  WalletCards,
  X,
} from "lucide-react";
import { avatarToneClass } from "../../utils/tailwind";
import { participants } from "../../mocks/mockDomain";
import { formatMoney as money } from "../../utils/formatters";
import { ParticipantRecord } from "./components/ParticipantRecord";
export function ParticipantDirectory() {
  const [selectedId, setSelectedId] = useState<string | null>(null),
    [tab, setTab] = useState("Overview"),
    [query, setQuery] = useState(""),
    [drawerOpen, setDrawerOpen] = useState(false),
    [participantList, setParticipantList] = useState(participants);
  const selected = participantList.find((p) => p.id === selectedId);
  if (selected)
    return (
      <ParticipantRecord
        participant={selected}
        tab={tab}
        setTab={setTab}
        onBack={() => {
          setSelectedId(null);
          setTab("Overview");
        }}
      />
    );
  const visible = participantList.filter((p) =>
    `${p.name} ${p.ndis} ${p.location}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  return (
    <section className="page w-full max-w-none px-[clamp(12px,1.5vw,24px)] pb-14 pt-8 text-[15px] leading-normal participant-directory max-w-none [&>header]:[align-items:flex-end] [&>header_p]:[font-size:14px] [&>header]:[display:flex] [&>header]:[justify-content:space-between] [&>header]:[align-items:flex-end] [&>header]:[gap:20px] [&>header]:[margin-bottom:22px] [&>header>div>span]:[display:flex] [&>header>div>span]:[align-items:center] [&>header>div>span]:[gap:7px] [&>header>div>span]:[color:#5794d9] [&>header>div>span]:[font-size:12px] [&>header>div>span]:[font-weight:800] [&>header>div>span]:[text-transform:uppercase] [&>header>div>span]:[letter-spacing:.08em] [&_h1]:[margin:8px_0_6px] [&>header_p]:[margin:0] [&>header_p]:[color:#777f91] [&>header_p]:[font-size:14px] max-[760px]:[&>header]:[align-items:flex-start] max-[760px]:[&>header]:[flex-direction:column] m-0 min-h-[calc(100vh-73px)] w-full max-w-none text-[13px] [&_h1]:font-display [&_h1]:text-[32px] [&_h2]:font-display [&_p]:text-[13px] [&_small]:text-[11px]">
      <header>
        <div>
          <span>Care management</span>
          <h1>Participants</h1>
          <p>
            Find every participant, understand current service status and open
            their complete record.
          </p>
        </div>
        <button onClick={() => setDrawerOpen(true)} className="primary-button [border:0] [color:white] [background:#222a36] [border-radius:10px] [padding:10px_16px] [font-size:12px] [font-weight:600] [cursor:pointer] [box-shadow:0_6px_15px_rgba(36,34,54,.14)] [background:var(--purple)] [display:flex] [align-items:center] [gap:8px] [padding:11px_16px] [&:disabled]:[opacity:.65] [&:disabled]:[cursor:wait] [font-size:12.5px] [font-size:14px]">
          <Plus />
          Add participant
        </button>
      </header>
      <div className="participant-summary [display:grid] [grid-template-columns:repeat(4,1fr)] [border:1px_solid_#e1e3ea] [border-radius:12px] [background:white] [margin-bottom:16px] [&>div]:[padding:16px_18px] [&>div]:[display:grid] [&>div]:[grid-template-columns:36px_auto] [&>div]:[column-gap:10px] [&>div+div]:[border-left:1px_solid_#e6e7ec] [&>div>span]:[grid-row:1/3] [&>div>span]:[width:36px] [&>div>span]:[height:36px] [&>div>span]:[border-radius:9px] [&>div>span]:[display:grid] [&>div>span]:[place-items:center] [&>div>span]:[color:#5491d7] [&>div>span]:[background:#eaf4ff] [&_svg]:[width:17px] [&_strong]:[font-size:18px] [&_small]:[font-size:10px] [&_small]:[color:#818899] max-[760px]:[grid-template-columns:1fr] max-[760px]:[&>div+div]:[border-left:0] max-[760px]:[&>div+div]:[border-top:1px_solid_#e6e7ec]">
        <div>
          <span>
            <UsersRound />
          </span>
          <strong>38</strong>
          <small>Active participants</small>
        </div>
        <div>
          <span>
            <HeartHandshake />
          </span>
          <strong>34</strong>
          <small>Services this week</small>
        </div>
        <div>
          <span>
            <AlertTriangle />
          </span>
          <strong>4</strong>
          <small>Records need attention</small>
        </div>
        <div>
          <span>
            <WalletCards />
          </span>
          <strong>68%</strong>
          <small>Average plan utilisation</small>
        </div>
      </div>
      <div className="participant-directory-tools [display:flex] [gap:8px] [margin-bottom:11px] [&_label]:[flex:1] [&_label]:[max-width:440px] [&_label]:[height:40px] [&_label]:[padding:0_10px] [&_label]:[display:flex] [&_label]:[align-items:center] [&_label]:[gap:7px] [&_label]:[border:1px_solid_#dfe2e9] [&_label]:[border-radius:9px] [&_label]:[background:#fff] [&_label_svg]:[width:15px] [&_label_svg]:[color:#9299a8] [&_input]:[flex:1] [&_input]:[border:0] [&_input]:[outline:0] [&_input]:[font-size:11px] [&>button]:[border:1px_solid_#dfe2e9] [&>button]:[border-radius:9px] [&>button]:[background:#fff] [&>button]:[padding:0_11px] [&>button]:[display:flex] [&>button]:[align-items:center] [&>button]:[gap:6px] [&>button]:[font-size:10px] [&>button_svg]:[width:14px]">
        <label>
          <Search />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, NDIS number or location…"
          />
        </label>
        <button>
          <Filter />
          Active participants
        </button>
        <button>All service regions</button>
      </div>
      <div className="participant-directory-table [border:1px_solid_#e0e3ea] [border-radius:12px] [background:#fff] [overflow:hidden] max-[760px]:[overflow:auto]">
        <div className="participant-directory-row [&_small]:[font-size:11px] [&_em]:[font-size:10px] [width:100%] [min-height:72px] [padding:11px_15px] [border:0] [border-top:1px_solid_#e8e9ee] [background:#fff] [display:grid] [grid-template-columns:1.5fr_1fr_1fr_1fr_.75fr_15px] [gap:12px] [align-items:center] [text-align:left] [&:not(.head):hover]:[background:#f9fcff] [&.head]:[min-height:40px] [&.head]:[border-top:0] [&.head]:[background:#f7f8fa] [&.head]:[color:#848b9a] [&.head]:[font-size:9px] [&.head]:[font-weight:800] [&.head]:[text-transform:uppercase] [&.head]:[letter-spacing:.04em] [&_strong]:[display:block] [&_small]:[display:block] [&_strong]:[font-size:11px] [&_small]:[margin-top:3px] [&_small]:[color:#858c9c] [&_small]:[font-size:9px] [&_em]:[display:inline-block] [&_em]:[padding:4px_7px] [&_em]:[border-radius:9px] [&_em]:[background:#e7f6ef] [&_em]:[color:#267b60] [&_em]:[font-size:8px] [&_em]:[font-style:normal] [&_em.medium]:[background:#fff0d9] [&_em.medium]:[color:#95651d] [&_em.high]:[background:#ffe5e8] [&_em.high]:[color:#a73c50] [&>svg]:[width:14px] [&>svg]:[color:#9ba1ae] max-[1050px]:[grid-template-columns:1.5fr_1fr_1fr_.8fr_15px] max-[1050px]:[&>span:nth-child(4)]:[display:none] max-[760px]:[min-width:790px] [&_strong]:[font-size:13px] [&.head]:[font-size:11px] max-[760px]:[&_strong]:[font-size:12px] head">
          <span>Participant</span>
          <span>Plan & funding</span>
          <span>Support coordinator</span>
          <span>Next support</span>
          <span>Record status</span>
          <span />
        </div>
        {visible.map((person) => (
          <button
            className="participant-directory-row [&_small]:[font-size:11px] [&_em]:[font-size:10px] [width:100%] [min-height:72px] [padding:11px_15px] [border:0] [border-top:1px_solid_#e8e9ee] [background:#fff] [display:grid] [grid-template-columns:1.5fr_1fr_1fr_1fr_.75fr_15px] [gap:12px] [align-items:center] [text-align:left] [&:not(.head):hover]:[background:#f9fcff] [&.head]:[min-height:40px] [&.head]:[border-top:0] [&.head]:[background:#f7f8fa] [&.head]:[color:#848b9a] [&.head]:[font-size:9px] [&.head]:[font-weight:800] [&.head]:[text-transform:uppercase] [&.head]:[letter-spacing:.04em] [&_strong]:[display:block] [&_small]:[display:block] [&_strong]:[font-size:11px] [&_small]:[margin-top:3px] [&_small]:[color:#858c9c] [&_small]:[font-size:9px] [&_em]:[display:inline-block] [&_em]:[padding:4px_7px] [&_em]:[border-radius:9px] [&_em]:[background:#e7f6ef] [&_em]:[color:#267b60] [&_em]:[font-size:8px] [&_em]:[font-style:normal] [&_em.medium]:[background:#fff0d9] [&_em.medium]:[color:#95651d] [&_em.high]:[background:#ffe5e8] [&_em.high]:[color:#a73c50] [&>svg]:[width:14px] [&>svg]:[color:#9ba1ae] max-[1050px]:[grid-template-columns:1.5fr_1fr_1fr_.8fr_15px] max-[1050px]:[&>span:nth-child(4)]:[display:none] max-[760px]:[min-width:790px] [&_strong]:[font-size:13px] [&.head]:[font-size:11px] max-[760px]:[&_strong]:[font-size:12px]"
            onClick={() => setSelectedId(person.id)}
            key={person.id}
          >
            <span className="participant-name [display:flex] [align-items:center] [gap:9px] [&>i]:[width:39px] [&>i]:[height:39px] [&>i]:[border-radius:11px] [&>i]:[display:grid] [&>i]:[place-items:center] [&>i]:[font-style:normal] [&>i]:[font-size:10px] [&>i]:[font-weight:800]">
              <i className={avatarToneClass(person.colour)}>
                {person.initials}
              </i>
              <span>
                <strong>{person.name}</strong>
                <small>
                  {person.pronouns} · NDIS {person.ndis}
                </small>
              </span>
            </span>
            <span>
              <strong>{person.plan}</strong>
              <small>{money(person.budget - person.used)} available</small>
            </span>
            <span>
              <strong>{person.coordinator}</strong>
              <small>Support coordinator</small>
            </span>
            <span>
              <strong>{person.nextShift}</strong>
              <small>{person.location}</small>
            </span>
            <span>
              <em className={person.risk.toLowerCase()}>{person.risk} risk</em>
              <small>{person.status}</small>
            </span>
            <ChevronRight />
          </button>
        ))}
      </div>
      {drawerOpen && (
        <div className="fixed inset-0 z-[120] bg-[#18202c]/35 backdrop-blur-[2px]" onMouseDown={(event) => event.target === event.currentTarget && setDrawerOpen(false)}>
          <aside className="absolute inset-y-0 right-0 flex w-full max-w-[520px] flex-col border-l border-[#dfe3e8] bg-white shadow-[-18px_0_50px_rgba(16,24,40,.14)]">
            <header className="flex items-start justify-between border-b border-[#e4e7eb] px-6 py-5">
              <div><span className="text-[10px] font-medium tracking-[.08em] text-[#1d4ed8] uppercase">Participant record</span><h2 className="mb-0 mt-1 text-[21px] font-semibold">Add participant</h2><p className="mb-0 mt-1 text-xs text-[#667085]">Create the core record now. Additional care and plan details can be added afterwards.</p></div>
              <button type="button" className="grid size-9 shrink-0 place-items-center rounded-[7px] border border-[#dfe3e8] bg-white text-[#667085] hover:bg-[#f5f7f9]" onClick={() => setDrawerOpen(false)} aria-label="Close add participant drawer"><X className="size-4" /></button>
            </header>
            <form className="flex min-h-0 flex-1 flex-col" onSubmit={(event) => {
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              const name = String(data.get("name") || "").trim();
              const initials = name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
              setParticipantList((current) => [...current, { id:`p-${Date.now()}`, initials, name, pronouns:String(data.get("pronouns")), ndis:String(data.get("ndis")), plan:String(data.get("plan")), coordinator:String(data.get("coordinator") || "Not assigned"), location:String(data.get("location")), status:"Onboarding", risk:"Low", budget:Number(data.get("budget")) || 0, used:0, renewal:"Not recorded", goals:0, nextShift:"Not scheduled", colour:"blue" }]);
              setDrawerOpen(false);
            }}>
              <div className="grid flex-1 content-start gap-5 overflow-y-auto px-6 py-6 [&_label]:grid [&_label]:gap-1.5 [&_label]:text-xs [&_label]:font-medium [&_input]:h-10 [&_input]:px-3 [&_select]:h-10 [&_select]:px-3">
                <section className="grid gap-4">
                  <div><h3 className="m-0 text-[14px] font-semibold">Identity</h3><p className="mb-0 mt-1 text-xs text-[#667085]">Information used to identify the participant.</p></div>
                  <label>Full name<input name="name" required autoFocus placeholder="Participant’s full name" /></label>
                  <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1"><label>Pronouns<select name="pronouns" defaultValue="they/them"><option>they/them</option><option>she/her</option><option>he/him</option></select></label><label>NDIS number<input name="ndis" required placeholder="4300 000 000" /></label></div>
                  <label>Location<input name="location" required placeholder="Suburb or service region" /></label>
                </section>
                <section className="grid gap-4 border-t border-[#e4e7eb] pt-5">
                  <div><h3 className="m-0 text-[14px] font-semibold">Plan and coordination</h3><p className="mb-0 mt-1 text-xs text-[#667085]">Initial funding and support coordination details.</p></div>
                  <label>Plan management<select name="plan" defaultValue="Plan managed"><option>Plan managed</option><option>Agency managed</option><option>Self managed</option></select></label>
                  <label>Plan budget<input name="budget" type="number" min="0" placeholder="0" /></label>
                  <label>Support coordinator<input name="coordinator" placeholder="Optional" /></label>
                </section>
              </div>
              <footer className="flex justify-end gap-2 border-t border-[#e4e7eb] bg-[#fafbfc] px-6 py-4"><button type="button" className="secondary-button" onClick={() => setDrawerOpen(false)}>Cancel</button><button className="primary-button">Create participant</button></footer>
            </form>
          </aside>
        </div>
      )}
    </section>
  );
}
