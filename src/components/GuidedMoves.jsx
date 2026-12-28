import { useState } from 'react';
import { localizeMove, t } from '../i18n/index.js';
import { getTotalMinutes } from '../lib/warmUp.js';
import MoveDemo from './MoveDemo.jsx';
import MoveGuide from './MoveGuide.jsx';
import MoveRow from './MoveRow.jsx';

function getAmount({ seconds, reps, perSide }) {
  if (reps) return t('guided.reps', { reps });
  return perSide ? t('guided.perSide', { seconds: perSide }) : t('guided.seconds', { seconds });
}

// Isınma ya da esneme: liste halinde görünür, istenirse sayaçla hareketten harekete kendisi geçer.
export default function GuidedMoves({ moves, timer, startLabel }) {
  const [current, setCurrent] = useState(null); // null: liste
  const [finished, setFinished] = useState(false);

  function play(index) {
    const done = index >= moves.length;
    setFinished(done);
    setCurrent(done ? null : index);
    window.scrollTo(0, 0);
    if (done) timer.stop();
    else
      timer.start(moves[index].seconds, t('guided.position', { step: index + 1, total: moves.length }), () =>
        play(index + 1),
      );
  }
  function close() {
    timer.stop();
    setCurrent(null);
  }

  if (current !== null) {
    const move = localizeMove(moves[current]);
    return (
      <div className="guided">
        <h2>{move.name}</h2>
        <p className="muted">{getAmount(move)}</p>
        <MoveDemo key={move.id} move={move} />
        <MoveGuide move={move} />
        <div className="row">
          {current > 0 && <button onClick={() => play(current - 1)}>{t('guided.previous')}</button>}
          <button className="primary" onClick={() => play(current + 1)}>
            {t(current === moves.length - 1 ? 'guided.finish' : 'guided.next')}
          </button>
          <button onClick={close}>{t('guided.list')}</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {finished && (
        <p className="tip" role="status">
          {t('guided.done')}
        </p>
      )}
      <div className="row guided-start">
        <button className="primary" onClick={() => play(0)}>
          {t(startLabel)}
        </button>
        <span className="muted">{t('guided.minutes', { minutes: getTotalMinutes(moves) })}</span>
      </div>
      {moves.map(localizeMove).map((move) => (
        <MoveRow
          key={move.id}
          move={move}
          detail={getAmount(move)}
          badge={<span className="muted">{t('player.show')}</span>}
        />
      ))}
    </div>
  );
}
