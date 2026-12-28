import { useState } from 'react';
import { POSES } from '../data/poses.js';
import { useMotion } from '../hooks/useMotion.js';
import MoveDrawing from './MoveDrawing.jsx';

const VIEW_NAMES = { side: 'Yandan görünüş', front: 'Önden görünüş', headEnd: 'Baş tarafından görünüş' };

// Hareketli çizim ile yanındaki başlangıç ve bitiş duruşları.
export default function MoveDemo({ move }) {
  const pose = POSES[move.id];
  const worked = move.muscles[0];
  const [playing, setPlaying] = useState(() => !pose.hold && !matchMedia('(prefers-reduced-motion: reduce)').matches);
  const progress = useMotion(playing);
  const stills = pose.hold
    ? [[0, 'Bu duruşu koru']]
    : [
        [0, 'Başlangıç'],
        [1, 'Bitiş'],
      ];

  return (
    <figure className="move-demo">
      <MoveDrawing
        moveId={move.id}
        progress={progress}
        worked={worked}
        label={`${move.name} hareketinin canlandırması`}
      />
      <div className="move-stills">
        {stills.map(([at, label]) => (
          <div key={at}>
            <MoveDrawing moveId={move.id} progress={at} worked={worked} />
            {label}
          </div>
        ))}
      </div>
      <figcaption>
        <span>{pose.caption ?? VIEW_NAMES[pose.view]}. Kırmızı: çalışan bölge.</span>
        {!pose.hold && <button onClick={() => setPlaying(!playing)}>{playing ? 'Durdur' : 'Oynat'}</button>}
      </figcaption>
    </figure>
  );
}
