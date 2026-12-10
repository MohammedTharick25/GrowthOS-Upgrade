import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Heatmap from "@/components/charts/Heatmap";
import Icon, { Flame, Logo, IDENTITY_ICON } from "@/components/ui/Icon";
import Ring from "@/components/ui/Ring";
import { useInstall } from "@/hooks/useInstall";
import CountUp from "@/components/ui/CountUp";
import "./landing.css";

gsap.registerPlugin(ScrollTrigger);

const AREAS = [
  { key: "career", name: "Career", c: "var(--c-career)", text: "I am becoming a developer who builds useful things and solves problems on my own." },
  { key: "health", name: "Health", c: "var(--c-health)", text: "I look after my body consistently, without punishing myself for being imperfect." },
  { key: "confidence", name: "Confidence", c: "var(--c-confidence)", text: "I trust myself and say what I really think, even when I am nervous." },
  { key: "finance", name: "Finance", c: "var(--c-finance)", text: "I manage money patiently and build skills that create value." },
  { key: "family", name: "Family", c: "var(--c-family)", text: "I care for my family and keep my own needs in view." },
  { key: "discipline", name: "Discipline", c: "var(--c-discipline)", text: "I keep small promises and return to my priorities after a bad day." },
];
const STEPS = [
  ["sun", "Plan", "Five minutes each morning. Pick three priorities, one each for career, health and self-respect."],
  ["check", "Practise", "Tick off your priorities and daily habits. Log a study session or a moment you acted on your values."],
  ["moon", "Review", "Five minutes at night. Answer six honest questions and rate your mood and energy."],
];
const PHASES = [["Awareness", "Days 1–7"], ["Consistency", "Days 8–14"], ["Confidence", "Days 15–21"], ["Integration", "Days 22–30"]];
// Example data only, used to show what the heatmap looks like.
const SAMPLE = Array.from({ length: 112 }, (_, i) => {
  const n = (i * 37 + Math.floor(i / 7) * 11) % 10;
  return { d: new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10), level: i < 14 ? 0 : n < 2 ? 0 : n < 4 ? 1 : n < 6 ? 2 : n < 8 ? 3 : 4 };
});


const DEMO = [["Ship the settings page", "Career", "var(--c-career)"], ["Walk for 30 minutes", "Health", "var(--c-health)"], ["Ask one question in standup", "Confidence", "var(--c-confidence)"]];
function Demo() {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(3); return; }
    const t = [1100, 2000, 2900].map((ms, i) => setTimeout(() => setN(i + 1), ms));
    return () => t.forEach(clearTimeout);
  }, []);
  return (
    <div className="demo" aria-hidden="true">
      <div className="hero-card">
        <div className="hero-top">
          <div className="hero-streak"><Flame size={56} /><div className="streak-meta"><div className="streak-num"><CountUp value={n === 3 ? 21 : 20} duration={1200} /></div><strong>day streak</strong></div></div>
          <Ring value={n / 3} size={80} label={`${n}/3`} sub="today" />
        </div>
        <div className="xp-block"><div className="xp-row"><span>Level 3 · <b>Steady</b></span><span><b>{240 + n * 10}</b> / 300 XP</span></div><div className="xp-track"><div className="xp-fill" style={{ width: `${((240 + n * 10 - 100) / 200) * 100}%` }} /></div></div>
      </div>
      {DEMO.map(([t, tag, c], i) => (
        <div key={t} className={`card priority ${i < n ? "is-done" : ""}`} style={{ "--c": c, minHeight: 64 }}>
          <span className="check"><Icon name="check" size={16} strokeWidth={3} /></span>
          <span><strong>{t}</strong><small className="tag">{tag}</small></span>
        </div>
      ))}
    </div>
  );
}

export default function LandingPage() {
  const pwa = useInstall();
  const root = useRef(null);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis();
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      const cap = root.current.querySelector(".ring-caption");
      gsap.to(root.current.querySelector(".ring3d"), {
        rotationY: -300, ease: "none",
        scrollTrigger: {
          trigger: ".ring-stage", start: "top top", end: "+=2200", pin: true, scrub: 0.6,
          onUpdate: (self) => { const i = Math.round(self.progress * 5); if (cap.dataset.i !== String(i)) { cap.dataset.i = i; cap.textContent = AREAS[i].text; } },
        },
      });
      gsap.from(".sample .h", { opacity: 0, duration: 0.4, stagger: 0.005, scrollTrigger: { trigger: ".sample", start: "top 80%", once: true } });
      return () => { gsap.ticker.remove(tick); lenis.destroy(); };
    }, root);
    return () => mm.revert();
  }, []);

  return (
    <div className="landing" ref={root}>
      <header className="l-nav"><Link to="/welcome" className="brand-lock"><Logo size={34} /><span className="logo-word">GrowthOS</span></Link><nav><Link className="l-login" to="/login">Log in</Link><Link className="btn primary l-start" to="/login?mode=signup">Get started</Link></nav></header>
      <section className="l-hero">
        <div className="l-copy">
          <h1>Become the person through your actions.</h1>
          <p>GrowthOS turns six areas of your life into one small daily practice. Plan three priorities, do them, then review the day.</p>
          <div className="l-cta"><Link className="btn primary lg" to="/login?mode=signup">Create your account</Link><a className="btn lg" href="#how">See how it works</a>{pwa.canPrompt && !pwa.installed && <button className="btn lg" onClick={pwa.install}><Icon name="download" size={20} />Install app</button>}</div>
          <p className="l-fine">Free to start. Works offline. Installs on your phone.</p>
        </div>
        <Demo />
      </section>

      <section className="ring-stage" aria-label="Six identities">
        <h2>Six identities, one practice</h2>
        <div className="ring-scene" aria-hidden="true">
          <ul className="ring3d">{AREAS.map((a, i) => <li key={a.name} style={{ "--i": i, "--c": a.c }}><Icon name={IDENTITY_ICON[a.key]} size={40} strokeWidth={1.6} /><span>{a.name}</span></li>)}</ul>
        </div>
        <p className="ring-caption" data-i="0">{AREAS[0].text}</p>
        <ul className="sr-only">{AREAS.map((a) => <li key={a.name}>{a.name}: {a.text}</li>)}</ul>
      </section>

      <section id="how" className="l-block">
        <h2>A daily loop that fits in a few minutes</h2>
        <ol className="l-steps">{STEPS.map(([ic, t, d], i) => <li key={t}><span className="l-ic"><Icon name={ic} size={26} /></span><small>Step {i + 1}</small><h3>{t}</h3><p>{d}</p></li>)}</ol>
      </section>

      <section className="l-block">
        <h2>See your consistency build</h2>
        <p>Streaks, a weekly recovery day and charts show the evidence that you keep showing up. A missed day asks you to adjust the plan, never to feel bad.</p>
        <div className="sample card"><Heatmap days={SAMPLE} /><small>Example data</small></div>
      </section>

      <section className="l-block">
        <h2>Start with 30 days</h2>
        <ol className="l-phases">{PHASES.map(([n, d], i) => <li key={n}><i style={{ "--k": i }} /><strong>{n}</strong><span>{d}</span></li>)}</ol>
      </section>

      <section className="l-end-wrap"><div className="l-end"><Flame size={72} /><h2>Begin with one priority today.</h2><Link className="btn primary lg" to="/login?mode=signup">Create your account</Link></div></section>
      <footer className="l-foot"><span>GrowthOS</span><span>A daily practice for the person you are becoming.</span></footer>
    </div>
  );
}
