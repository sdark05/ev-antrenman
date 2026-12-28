import { useEffect, useRef, useState } from 'react';

const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - 2 * (1 - x) ** 2);

// Bir tekrarın zaman çizelgesi (ms): bekle, git, bekle, dön.
function toProgress(ms) {
  const time = ms % 4400;
  if (time < 500) return 0;
  if (time < 2000) return ease((time - 500) / 1500);
  if (time < 2600) return 1;
  if (time < 4100) return 1 - ease((time - 2600) / 1500);
  return 0;
}

// 0 (başlangıç) ile 1 (bitiş) arasında gidip gelen animasyon değeri.
export function useMotion(playing) {
  const [progress, setProgress] = useState(0);
  const elapsed = useRef(0);

  useEffect(() => {
    if (!playing) return undefined;
    let frame;
    let last = performance.now();
    const loop = (now) => {
      elapsed.current += Math.min(100, now - last);
      last = now;
      setProgress(toProgress(elapsed.current));
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  return progress;
}
