import { useState } from "react";
import { Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth, useMe } from "../hooks";
import { Link } from "react-router-dom";
import { Flame, Logo } from "@/components/ui/Icon";
import Icon from "@/components/ui/Icon";

export default function AuthPage() {
  const [params] = useSearchParams();
  const [mode, setMode] = useState(params.get("mode") === "signup" ? "signup" : "login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const { data: me } = useMe();
  const auth = useAuth(mode);
  const nav = useNavigate();
  if (me) return <Navigate to="/" replace />;
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const body = mode === "login" ? { email: form.email, password: form.password } : form;
    auth.mutate(body, { onSuccess: () => nav("/", { replace: true }) });
  };
  return (
    <main className="auth">
      <section className="auth-art">
        <Link to="/welcome" className="brand-lock"><Logo size={36} /><span className="logo-word">GrowthOS</span></Link>
        <div className="stack" style={{ gap: ".9rem" }}>
          <h1>Become the person through your actions.</h1>
          <p>Plan three priorities. Practise. Review. Watch the evidence add up.</p>
        </div>
        <div className="auth-preview" aria-hidden="true">
          <div className="hero-card" style={{ padding: "1.1rem" }}>
            <div className="hero-streak"><Flame size={48} /><div className="streak-meta"><div className="streak-num" style={{ fontSize: "3rem" }}>21</div><strong>day streak</strong></div></div>
          </div>
          {["Ship the settings page", "Walk for 30 minutes"].map((t) => <div key={t} className="card priority is-done" style={{ minHeight: 60 }}><span className="check"><Icon name="check" size={16} strokeWidth={3} /></span><strong>{t}</strong></div>)}
        </div>
      </section>
      <div className="auth-panel">
      <form className="card auth-card" onSubmit={submit} noValidate>
        <div className="seg" role="tablist">
          {["login", "signup"].map((m) => (
            <button key={m} type="button" role="tab" aria-selected={mode === m} onClick={() => { setMode(m); auth.reset(); }}>
              {m === "login" ? "Log in" : "Create account"}
            </button>
          ))}
        </div>
        {mode === "signup" && (
          <label>Name<input autoComplete="name" value={form.name} onChange={set("name")} required /></label>
        )}
        <label>Email<input type="email" autoComplete="email" inputMode="email" value={form.email} onChange={set("email")} required /></label>
        <label>Password
          <input type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} value={form.password} onChange={set("password")} required />
          {mode === "signup" && <small>At least 8 characters, with a letter and a number.</small>}
        </label>
        {auth.isError && <p className="error" role="alert">{auth.error.message}</p>}
        <button className="btn primary lg" disabled={auth.isPending}>
          {auth.isPending ? "Please wait…" : mode === "login" ? "Log in" : "Create account"}
        </button>
      </form>
      </div>
    </main>
  );
}
