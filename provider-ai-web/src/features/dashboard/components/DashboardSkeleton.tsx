export function DashboardSkeleton() {
  return (
    <section className="page w-full max-w-none px-[clamp(12px,1.5vw,24px)] pb-14 pt-8 text-[15px] leading-normal">
      <div className="skeleton [position:relative] [overflow:hidden] [background:#e5edf7] [border-color:transparent] title-skeleton [width:260px] [height:40px] [margin-bottom:30px] [border-radius:10px]" />
      <div className="metric-grid [display:grid] [grid-template-columns:repeat(4,minmax(0,1fr))] [gap:15px] [margin-bottom:17px] max-[1100px]:[grid-template-columns:repeat(2,1fr)] max-[570px]:[grid-template-columns:1fr_1fr] max-[570px]:[gap:9px]">
        {[1, 2, 3, 4].map((item) => <div className="metric-card [background:white] [border:1px_solid_var(--border)] [border-radius:15px] [box-shadow:0_5px_24px_rgba(31,30,48,.035)] [padding:17px] [min-height:151px] [&_>_p]:[margin:14px_0_3px] [&_>_p]:[color:#868697] [&_>_p]:[font-size:10.5px] [&_>_p]:[font-weight:600] [&_>_small]:[display:block] [&_>_small]:[color:#9b9baa] [&_>_small]:[margin-top:4px] [&_>_small]:[font-size:9.5px] max-[570px]:[min-height:135px] max-[570px]:[padding:14px] [&[draggable=true]]:[cursor:grab] [&[draggable=true]:active]:[cursor:grabbing] [&>p]:[font-size:14px] [&>small]:[font-size:13px] skeleton [position:relative] [overflow:hidden] [background:#e5edf7] [border-color:transparent]" key={item} />)}
      </div>
      <div className="panel [background:white] [border:1px_solid_var(--border)] [border-radius:15px] [box-shadow:0_5px_24px_rgba(31,30,48,.035)] [&_button]:[border:0] [&_button]:[background:transparent] [&_button]:[cursor:pointer] [&_button]:[color:#aaaab8] [padding:20px] skeleton [position:relative] [overflow:hidden] [background:#e5edf7] [border-color:transparent] panel-skeleton [height:300px]" />
    </section>
  );
}
