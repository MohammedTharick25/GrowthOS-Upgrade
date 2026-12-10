import { useState } from "react";
import { useInstall } from "@/hooks/useInstall";
import Icon, { Logo } from "@/components/ui/Icon";

const KEY = "gos-install-dismissed";
// compact = dismissible banner on Today. Full = always-visible card in Profile.
export default function InstallCard({ compact = false }) {
  const { installed, canPrompt, ios, install } = useInstall();
  const [hidden, setHidden] = useState(() => { try { return compact && localStorage.getItem(KEY) === "1"; } catch { return false; } });
  const [msg, setMsg] = useState("");
  if (hidden) return null;
  if (installed) return compact ? null : <section className="card install"><Logo size={44} /><div><strong>GrowthOS is installed</strong><p className="note">You are using the app version. It opens full screen and works offline.</p></div></section>;
  if (compact && !canPrompt && !ios) return null;
  const dismiss = () => { setHidden(true); try { localStorage.setItem(KEY, "1"); } catch { /* storage unavailable */ } };
  const go = async () => { const r = await install(); if (r === "accepted") setMsg("Installed. Look for GrowthOS on your home screen."); };
  return (
    <section className={`card install ${compact ? "compact" : ""}`} aria-label="Install GrowthOS">
      <Logo size={44} />
      <div className="install-copy">
        <strong>Install GrowthOS</strong>
        {ios && !canPrompt
          ? <p className="note">Tap <b>Share</b>, then <b>Add to Home Screen</b>. It opens full screen like a normal app.</p>
          : canPrompt
            ? <p className="note">Add it to your {compact ? "home screen" : "device"}. Opens full screen, works offline.</p>
            : <p className="note">Open your browser menu and choose <b>Install app</b> or <b>Add to Home Screen</b>.</p>}
        {msg && <p className="note" role="status">{msg}</p>}
      </div>
      {canPrompt && <button className="btn primary" onClick={go}><Icon name="download" size={18} />Install</button>}
      {compact && <button className="btn ghost" onClick={dismiss} aria-label="Dismiss install suggestion">×</button>}
    </section>
  );
}
