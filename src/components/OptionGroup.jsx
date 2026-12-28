// Tek ya da çok seçimli düğme grubu. options: [[değer, ad], ...]
export default function OptionGroup({ title, hint, options, value, onChange }) {
  const multiple = Array.isArray(value);
  const isSelected = (option) => (multiple ? value.includes(option) : value === option);
  const select = (option) => {
    if (!multiple) return onChange(option);
    return onChange(isSelected(option) ? value.filter((v) => v !== option) : [...value, option]);
  };
  return (
    <fieldset>
      <legend>{title}</legend>
      {hint && <p className="muted">{hint}</p>}
      <div className="options">
        {options.map(([option, name]) => (
          <button key={option} aria-pressed={isSelected(option)} onClick={() => select(option)}>
            {name}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
