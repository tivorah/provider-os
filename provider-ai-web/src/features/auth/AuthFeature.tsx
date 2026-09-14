import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { api, isMockMode } from "../../api";
import { DEMO_CREDENTIALS } from "../../mocks/mockApi";

export function Auth({ onBack }: { onBack?: () => void }) {
  const queryClient = useQueryClient();
  const [mode, setMode] = useState<"register" | "login">("register");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const mutation = useMutation({
    mutationFn: (values: Record<string, string>) =>
      mode === "register"
        ? api.register({
            organisationName: values.organisationName,
            firstName: values.firstName,
            lastName: values.lastName,
            email: values.email,
            password: values.password,
          })
        : api.login({ email: values.email, password: values.password }),
    onSuccess: (principal) => queryClient.setQueryData(["me"], principal),
    onError: (problem) =>
      setError(
        problem instanceof Error
          ? problem.message
          : "Unable to continue. Please try again.",
      ),
  });
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    const data = Object.fromEntries(
      new FormData(event.currentTarget).entries(),
    ) as Record<string, string>;
    mutation.mutate(data);
  };

  return (
    <main className="auth-shell [min-height:100vh] [display:grid] [grid-template-columns:minmax(390px,.95fr)_minmax(480px,1.05fr)] [background:white] max-[820px]:[grid-template-columns:1fr]">
      <section className="auth-story [padding:42px_clamp(38px,5vw,76px)] [position:relative] [overflow:hidden] [display:flex] [flex-direction:column] [color:white] [background:radial-gradient(circle_at_78%_20%,rgba(37,99,235,.28),transparent_45%),radial-gradient(circle_at_12%_88%,rgba(37,99,235,.16),transparent_42%),#071525] [&_h1]:[color:white] [&_h1]:[font-size:clamp(38px,4.5vw,67px)] [&_h1]:[line-height:1.05] [&_h1]:[letter-spacing:-2.8px] [&_h1]:[margin:25px_0_20px] [&_h1_em]:[color:#7faaff] [&_h1_em]:[font-style:normal] [&_ul]:[padding:0] [&_ul]:[margin:30px_0_0] [&_ul]:[list-style:none] [&_ul]:[display:grid] [&_ul]:[gap:13px] [&_li]:[display:flex] [&_li]:[align-items:center] [&_li]:[gap:10px] [&_li]:[color:#dde8f5] [&_li]:[font-size:12px] [&_li_svg]:[width:20px] [&_li_svg]:[height:20px] [&_li_svg]:[padding:4px] [&_li_svg]:[color:#66d3ae] [&_li_svg]:[border-radius:50%] [&_li_svg]:[background:rgba(57,190,145,.16)] max-[820px]:[display:none]">
        <div className="auth-brand [display:flex] [align-items:center] [gap:10px] [font:700_20px_Manrope] [position:relative] [z-index:1] [&_>_span:last-child]:[color:#94c6ff]">
          <span className="grid size-9 shrink-0 place-items-center">
            <img className="size-8 object-contain" src="/brand/provider-ai-mark-white-256.png" alt="" />
          </span>
          Provider<span>.ai</span>
        </div>
        <div className="auth-story-copy [margin:auto_0] [max-width:590px] [position:relative] [z-index:1] [&_>_p]:[max-width:520px] [&_>_p]:[color:#b6bfca] [&_>_p]:[line-height:1.7] [&_>_p]:[font-size:14px]">
          <span className="auth-kicker [display:inline-flex] [align-items:center] [gap:7px] [padding:7px_10px] [border:1px_solid_rgba(255,255,255,.15)] [border-radius:20px] [background:rgba(255,255,255,.07)] [color:#d3e8ff] [font-size:10px] [font-weight:700] [letter-spacing:.3px]">
            <Sparkles size={14} /> Built for Australian NDIS providers
          </span>
          <h1>
            Care operations,
            <br />
            <em>beautifully connected.</em>
          </h1>
          <p>
            Bring your people, participants, rosters and compliance into one
            calm, secure workspace.
          </p>
          <ul>
            <li>
              <Check /> One operational source of truth
            </li>
            <li>
              <Check /> Audit-ready evidence and controls
            </li>
            <li>
              <Check /> Less administration, more time for care
            </li>
          </ul>
        </div>
        <div className="auth-security [position:relative] [z-index:1] [display:flex] [align-items:center] [gap:10px] [color:#b9c0c9] [&_>_span_strong]:[display:block] [&_>_span_small]:[display:block] [&_strong]:[color:#dde8f5] [&_strong]:[font-size:10px] [&_small]:[font-size:8.5px] [&_small]:[margin-top:3px]">
          <ShieldCheck size={17} />
          <span>
            <strong>Privacy and security by design</strong>
            <small>Tenant-isolated records and complete audit history</small>
          </span>
        </div>
      </section>
      <section className="auth-form-side [display:grid] [place-items:center] [padding:40px] [background:radial-gradient(circle_at_80%_10%,#eef6ff,transparent_25%),#fff] max-[820px]:[min-height:100vh] max-[820px]:[padding:28px_22px]">
        <div className="auth-form-card [width:min(100%,470px)] [&_h2]:[margin:0] [&_h2]:[font:700_27px_Manrope] [&_h2]:[letter-spacing:-.8px] [&_>_p]:[margin:8px_0_26px] [&_>_p]:[color:#858596] [&_>_p]:[font-size:12px] [&_form]:[display:grid] [&_form]:[gap:15px] [&_label]:[display:grid] [&_label]:[gap:7px] [&_label]:[color:#555567] [&_label]:[font-size:10.5px] [&_label]:[font-weight:700] [&_input]:[width:100%] [&_input]:[border:1px_solid_#dfe3e8] [&_input]:[border-radius:10px] [&_input]:[padding:11px_12px] [&_input]:[background:white] [&_input]:[color:var(--ink)] [&_input]:[outline:0] [&_input]:[font-size:12px] [&_input]:[font-weight:400] [&_input]:[transition:border_.15s,box-shadow_.15s] [&_input:focus]:[border-color:#70a9eb] [&_input:focus]:[box-shadow:0_0_0_3px_rgba(98,86,232,.1)]">
          {onBack && <button type="button" className="mb-8 inline-flex items-center gap-2 rounded-lg border-0 bg-transparent p-0 text-sm font-semibold text-[#657187] hover:text-brand-700" onClick={onBack}><ArrowLeft className="size-4" /> Back to home</button>}
          <div className="auth-mobile-brand [display:none] max-[820px]:[margin-bottom:28px] max-[820px]:[display:flex] max-[820px]:[align-items:center] max-[820px]:[gap:8px] max-[820px]:[color:#4a86ca] max-[820px]:[font:700_17px_Manrope]">
            <img className="size-7 object-contain" src="/brand/provider-ai-mark.png" alt="" /> Provider.ai
          </div>
          <div className="auth-tabs [padding:4px] [border-radius:11px] [display:grid] [grid-template-columns:1fr_1fr] [background:#edf3fa] [margin-bottom:34px] [&_button]:[border:0] [&_button]:[border-radius:8px] [&_button]:[padding:9px] [&_button]:[background:transparent] [&_button]:[color:#888899] [&_button]:[font-size:11px] [&_button]:[font-weight:700] [&_button]:[cursor:pointer] [&_button.active]:[background:white] [&_button.active]:[color:#4783c8] [&_button.active]:[box-shadow:0_2px_8px_rgba(34,32,51,.08)]">
            <button
              className={mode === "register" ? "active" : ""}
              onClick={() => {
                setMode("register");
                setError("");
              }}
            >
              Create workspace
            </button>
            <button
              className={mode === "login" ? "active" : ""}
              onClick={() => {
                setMode("login");
                setError("");
              }}
            >
              Sign in
            </button>
          </div>
          <h2>
            {mode === "register"
              ? "Start your provider journey"
              : "Welcome back"}
          </h2>
          <p>
            {mode === "register"
              ? "Create your secure organisation workspace."
              : "Sign in to your Provider.ai workspace."}
          </p>
          {isMockMode && mode === "login" && (
            <div className="demo-credentials [margin:-12px_0_20px] [padding:12px] [border:1px_solid_#daeafc] [border-radius:11px] [background:#f5faff] [display:grid] [grid-template-columns:30px_1fr] [gap:9px] [&_>_span]:[width:30px] [&_>_span]:[height:30px] [&_>_span]:[border-radius:8px] [&_>_span]:[display:grid] [&_>_span]:[place-items:center] [&_>_span]:[color:#508cd1] [&_>_span]:[background:white] [&_strong]:[display:block] [&_small]:[display:block] [&_strong]:[margin-bottom:5px] [&_strong]:[color:#3b597b] [&_strong]:[font-size:10px] [&_small]:[color:#78738e] [&_small]:[font-size:9px] [&_small]:[line-height:1.55] [&_b]:[display:inline-block] [&_b]:[width:54px] [&_b]:[color:#485564]">
              <span>
                <Sparkles size={15} />
              </span>
              <div>
                <strong>Demo workspace</strong>
                <small>
                  <b>Email</b> {DEMO_CREDENTIALS.email}
                </small>
                <small>
                  <b>Password</b> {DEMO_CREDENTIALS.password}
                </small>
              </div>
            </div>
          )}
          <form key={mode} onSubmit={submit}>
            {mode === "register" && (
              <>
                <label>
                  Organisation name
                  <input
                    name="organisationName"
                    required
                    minLength={2}
                    placeholder="Harbour Care Services"
                  />
                </label>
                <div className="form-row [display:grid] [grid-template-columns:1fr_1fr] [gap:12px]">
                  <label>
                    First name
                    <input name="firstName" required placeholder="Olivia" />
                  </label>
                  <label>
                    Last name
                    <input name="lastName" required placeholder="Williams" />
                  </label>
                </div>
              </>
            )}
            <label>
              Work email
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                defaultValue={
                  isMockMode && mode === "login" ? DEMO_CREDENTIALS.email : ""
                }
                placeholder="you@provider.com.au"
              />
            </label>
            <label>
              Password
              <span className="password-field [position:relative] [&_button]:[position:absolute] [&_button]:[right:5px] [&_button]:[top:5px] [&_button]:[width:34px] [&_button]:[height:34px] [&_button]:[border:0] [&_button]:[background:transparent] [&_button]:[color:#9191a0] [&_button]:[display:grid] [&_button]:[place-items:center] [&_input]:[padding-right:42px]">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={mode === "register" ? 12 : 1}
                  autoComplete={
                    mode === "register" ? "new-password" : "current-password"
                  }
                  defaultValue={
                    isMockMode && mode === "login"
                      ? DEMO_CREDENTIALS.password
                      : ""
                  }
                  placeholder={
                    mode === "register"
                      ? "At least 12 characters"
                      : "Your password"
                  }
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label="Show or hide password"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </span>
            </label>
            {error && <div className="form-error [padding:10px_12px] [border-radius:9px] [color:#a93c51] [background:#fff0f2] [font-size:10.5px] [line-height:1.4]">{error}</div>}
            <button className="auth-submit [margin-top:3px] [padding:12px_15px] [border:0] [border-radius:10px] [display:flex] [align-items:center] [justify-content:center] [gap:8px] [color:white] [background:var(--purple)] [font-size:11.5px] [font-weight:700] [cursor:pointer] [box-shadow:0_7px_18px_rgba(98,86,232,.22)] [&:disabled]:[opacity:.65] [&:disabled]:[cursor:wait]" disabled={mutation.isPending}>
              {mutation.isPending
                ? "Setting things up…"
                : mode === "register"
                  ? "Create secure workspace"
                  : "Sign in"}
              <ArrowRight size={17} />
            </button>
          </form>
          {mode === "register" && (
            <small className="auth-terms [display:block] [text-align:center] [max-width:350px] [margin:19px_auto_0] [color:#a2a2b0] [font-size:8.5px] [line-height:1.5]">
            Your organisation workspace is protected by secure account access.
            </small>
          )}
        </div>
      </section>
    </main>
  );
}
