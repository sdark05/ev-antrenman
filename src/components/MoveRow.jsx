import { useState } from 'react';
import MoveDemo from './MoveDemo.jsx';
import MoveDrawing from './MoveDrawing.jsx';
import MoveGuide from './MoveGuide.jsx';

// Dokununca çizimi ve anlatımı açılan satır.
export default function MoveRow({ move, detail, badge, children }) {
  const [open, setOpen] = useState(false);
  return (
    <details className="move-row" onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary>
        <MoveDrawing moveId={move.id} progress={1} worked={move.muscles[0]} className="thumbnail" />
        <span className="move-name">
          <b>{move.name}</b>
          <span className="muted">{detail}</span>
        </span>
        {badge}
      </summary>
      {open && (
        <div className="move-details">
          <MoveDemo move={move} />
          <MoveGuide move={move} />
          {children}
        </div>
      )}
    </details>
  );
}
