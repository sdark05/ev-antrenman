const videoUrl = (name) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(`${name} nasıl yapılır`)}`;

// Hareketin yazılı anlatımı.
export default function MoveGuide({ move }) {
  return (
    <>
      <p>
        <b>Nasıl yapılır:</b> {move.cue}
      </p>
      <p>
        <b>Sık yapılan hata:</b> {move.mistake}
      </p>
      <p>
        <b>Nefes:</b>{' '}
        {move.timed || move.duration
          ? 'Nefesini tutma, düzenli soluk al.'
          : 'Zorlandığın yönde nefes ver, geri dönerken al.'}{' '}
        <a href={videoUrl(move.name)} target="_blank" rel="noopener noreferrer">
          Videolarda ara
        </a>
      </p>
    </>
  );
}
