import { useEffect, useRef, useState } from "react";
// Counts from 0 to value once; respects reduced motion.
export default function CountUp({ value = 0, duration = 900 }) {
  const [n, setN] = useState(0);
  const from = useRef(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(value); return; }
    const start = performance.now(), a = from.current; let raf;
    const tick = (t) => {
      const k = Math.min(1, (t - start) / duration), e = 1 - Math.pow(1 - k, 3);
      setN(Math.round(a + (value - a) * e));
      if (k < 1) raf = requestAnimationFrame(tick); else from.current = value;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);
  return <>{n}</>;
}
