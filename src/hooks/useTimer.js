import { useCallback, useEffect, useRef, useState } from 'react';

function beep(audio) {
  if (!audio) return;
  [0, 0.25, 0.5].forEach((delay) => {
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.frequency.value = 880;
    gain.gain.value = 0.15;
    oscillator.connect(gain).connect(audio.destination);
    oscillator.start(audio.currentTime + delay);
    oscillator.stop(audio.currentTime + delay + 0.15);
  });
}

// Geri sayım: bitiş zamanını tuttuğu için sekme arkada kalsa da şaşmaz.
export function useTimer() {
  const [timer, setTimer] = useState(null); // { endsAt, label }
  const [secondsLeft, setSecondsLeft] = useState(0);
  const audio = useRef(null);

  useEffect(() => {
    if (!timer) return undefined;
    const tick = () => {
      const left = Math.ceil((timer.endsAt - Date.now()) / 1000);
      if (left > 0) {
        setSecondsLeft(left);
      } else {
        setTimer(null);
        beep(audio.current);
      }
    };
    tick();
    const interval = setInterval(tick, 250);
    return () => clearInterval(interval);
  }, [timer]);

  const start = useCallback((seconds, label) => {
    try {
      audio.current ??= new AudioContext(); // tarayıcı sese yalnızca tıklamadan sonra izin verir
      audio.current.resume();
    } catch {
      audio.current = null;
    }
    setSecondsLeft(seconds);
    setTimer({ endsAt: Date.now() + seconds * 1000, label });
  }, []);
  const stop = useCallback(() => setTimer(null), []);
  const extend = useCallback((seconds) => setTimer((t) => t && { ...t, endsAt: t.endsAt + seconds * 1000 }), []);

  return { running: Boolean(timer), label: timer?.label, secondsLeft, start, stop, extend };
}
