import { useState } from 'react';

// Yanlışlıkla silmeyi önlemek için ikinci dokunuşta çalışır.
export default function ConfirmButton({ children, confirmText = 'Emin misin?', onConfirm }) {
  const [armed, setArmed] = useState(false);
  return (
    <button onClick={() => (armed ? onConfirm() : setArmed(true))} onBlur={() => setArmed(false)}>
      {armed ? confirmText : children}
    </button>
  );
}
