import { useState } from 'react';
import { POSES } from '../data/poses.js';
import { useMotion } from '../hooks/useMotion.js';
import { t } from '../i18n/index.js';
import MoveDrawing from './MoveDrawing.jsx';

// Hareketli çizim ile yanındaki başlangıç ve bitiş duruşları.
export default function MoveDemo({ move }) {
  const pose = POSES[move.id];
  const worked = move.muscles[0];
  const [playing, setPlaying] = useState(() => !pose.hold && !matchMedia('(prefers-reduced-motion: reduce)').matches);
  const progress = useMotion(playing);
  const stills = pose.hold
    ? [[0, t('demo.hold')]]
    : [
        [0, t('demo.start')],
        [1, t('demo.end')],
      ];

  return (
    <figure className="move-demo">
      <MoveDrawing moveId={move.id} progress={progress} worked={worked} label={t('demo.label', move)} />
      <div className="move-stills">
        {stills.map(([at, label]) => (
          <div key={at}>
            <MoveDrawing moveId={move.id} progress={at} worked={worked} />
            {label}
          </div>
        ))}
      </div>
      <figcaption>
        <span>
          {t(`view.${pose.caption ?? pose.view}`)}. {t('demo.worked')}
        </span>
        {!pose.hold && <button onClick={() => setPlaying(!playing)}>{t(playing ? 'demo.pause' : 'demo.play')}</button>}
      </figcaption>
    </figure>
  );
}
