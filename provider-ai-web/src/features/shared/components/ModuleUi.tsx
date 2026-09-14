import { AlertTriangle, ArrowUpRight, ChevronRight, Plus, Settings2 } from "lucide-react";
import type { ReactNode } from "react";
import { avatarToneClass } from "../../../utils/tailwind";

const announce = (message: string) => window.dispatchEvent(new CustomEvent("provider-notice", { detail: message }));

export function ModuleHeader({ eyebrow, title, subtitle, action, onAction }: { eyebrow: string; title: string; subtitle: string; action: string; onAction?: () => void }) {
  return (
    <div className="page-heading module-heading">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p className="lead">{subtitle}</p>
      </div>
      <div className="heading-actions">
        <button className="secondary-button" onClick={() => announce(`${title} view options are ready to configure.`)}><Settings2 size={16} />View options</button>
        <button className="primary-button" onClick={onAction ?? (() => announce(`${action} started.`))}><Plus size={17} />{action}</button>
      </div>
    </div>
  );
}

export function Avatar({ initials, tone, large = false }: { initials: string; tone: string; large?: boolean }) {
  return <span className={`domain-avatar [flex:none] [width:37px] [height:37px] [border-radius:11px] [display:grid] [place-items:center] [font-size:10px] [font-weight:800] [&.large]:[width:58px] [&.large]:[height:58px] [&.large]:[border-radius:16px] [&.large]:[font-size:15px] ${avatarToneClass(tone)} ${large ? "large" : ""}`}>{initials}</span>;
}

export function SummaryStat({ icon, value, label, detail, tone = "blue" }: { icon: ReactNode; value: string; label: string; detail: string; tone?: string }) {
  return <div><span className={`summary-icon [width:36px] [height:36px] [border-radius:10px] [display:grid] [place-items:center] [color:#357bbd] [background:#e7f3ff] [&_svg]:[width:18px] [&.mint]:[color:#248260] [&.mint]:[background:#e6f7f0] [&.amber]:[color:#ae6929] [&.amber]:[background:#fff0df] [&.violet]:[color:#508cd1] [&.violet]:[background:#ecf5ff] ${tone}`}>{icon}</span><div><strong>{value}</strong><b>{label}</b><small>{detail}</small></div></div>;
}

export function FinanceKpi({ icon, label, value, trend, detail, positive = false }: { icon: ReactNode; label: string; value: string; trend?: string; detail?: string; positive?: boolean }) {
  return (
    <article>
      <div><span>{icon}</span><small>{label}</small></div>
      <strong>{value}</strong>
      {trend && <em className={positive ? "positive [color:#21805f]" : ""}><ArrowUpRight size={12} />{trend}</em>}
      {detail && <p>{detail}</p>}
    </article>
  );
}

export function ActionRow({ tone, title, meta }: { tone: string; title: string; meta: string }) {
  return <button className="action-row [width:100%] [padding:11px_0] [border:0] [border-top:1px_solid_#ebf2f9] [background:white] [display:grid] [grid-template-columns:29px_1fr_15px] [gap:8px] [align-items:center] [text-align:left] [&>span:first-child]:[width:29px] [&>span:first-child]:[height:29px] [&>span:first-child]:[border-radius:8px] [&>span:first-child]:[display:grid] [&>span:first-child]:[place-items:center] [&>span.rose]:[color:#b54c61] [&>span.rose]:[background:#ffe9ed] [&>span.amber]:[color:#aa6929] [&>span.amber]:[background:#fff1df] [&>span.violet]:[color:#4f8acd] [&>span.violet]:[background:#ecf5ff] [&_strong]:[display:block] [&_small]:[display:block] [&_strong]:[font-size:8.5px] [&_small]:[margin-top:3px] [&_small]:[color:#9999a7] [&_small]:[font-size:7.5px] [&_strong]:[font-size:11.5px] [&_small]:[font-size:9.5px] [&_strong]:[font-size:14px] [&_small]:[font-size:12.5px]"><span className={tone}><AlertTriangle size={15} /></span><span><strong>{title}</strong><small>{meta}</small></span><ChevronRight size={15} /></button>;
}
