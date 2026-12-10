import { useDispatch, useSelector } from "react-redux";
import { dismissCelebration } from "@/store/uiSlice";
import { Flame } from "@/components/ui/Icon";
export default function Celebration() {
  const c = useSelector((s) => s.ui.celebration);
  const dispatch = useDispatch();
  if (!c) return null;
  return (
    <div className="celebrate" role="dialog" aria-modal="true" aria-label={c.title}>
      <div className="celebrate-card">
        <div className="burst" aria-hidden>{Array.from({ length: 16 }, (_, i) => <i key={i} style={{ "--i": i }} />)}</div>
        <Flame size={72} /><h2>{c.title}</h2><p>{c.text}</p>
        <button className="btn primary lg" autoFocus onClick={() => dispatch(dismissCelebration())}>Keep going</button>
      </div>
    </div>
  );
}
