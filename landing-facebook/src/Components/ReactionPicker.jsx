export default function ReactionPicker({ options, onSelect }) {
  return (
    <div className="reaction-picker">
      {options.map((r) => (
        <button key={r.id} title={r.label} className="reaction" onClick={() => onSelect(r.emoji)}>
          {r.emoji}
        </button>
      ))}
    </div>
  );
}