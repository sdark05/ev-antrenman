import { useEffect, useState } from 'react';

const PREFIX = 'ev-antrenman:';

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(PREFIX + key)) ?? fallback;
  } catch {
    return fallback;
  }
}

// useState gibi çalışır, değeri tarayıcının localStorage alanında da saklar.
export function useStoredState(key, fallback) {
  const [value, setValue] = useState(() => read(key, fallback));
  useEffect(() => {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch {
      // Depolama kapalıysa uygulama kayıtsız çalışmaya devam eder.
    }
  }, [key, value]);
  return [value, setValue];
}
