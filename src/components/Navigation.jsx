export default function Navigation({ pages, current, onChange }) {
  return (
    <nav aria-label="Bölümler">
      <div className="container">
        {Object.entries(pages).map(([id, name]) => (
          <button key={id} aria-current={id === current ? 'page' : undefined} onClick={() => onChange(id)}>
            {name}
          </button>
        ))}
      </div>
    </nav>
  );
}
