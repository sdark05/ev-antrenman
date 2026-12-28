import { useState } from 'react';
import { t } from '../i18n/index.js';

// Yanlışlıkla silmeyi önlemek için ikinci dokunuşta çalışır.
export default function ConfirmButton({ children, confirmText, onConfirm, ...props }) {
  const [armed, setArmed] = useState(false);
  function press() {
    setArmed(!armed);
    if (armed) onConfirm();
  }
  return (
    <button {...props} onClick={press} onBlur={() => setArmed(false)}>
      {armed ? (confirmText ?? t('common.confirm')) : children}
    </button>
  );
}
