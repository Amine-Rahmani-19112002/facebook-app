export default function Story({ name, color, emoji, text, isYou, onClick }) {
  return (
    <button className="story" onClick={onClick}>
      <div
        className={`story-circle ${isYou ? "" : "ring"}`}
        style={{ background: color }}
      >
        {text ? <span className="story-text">{text}</span> : emoji}
      </div>
      <small>{name}</small>
    </button>
  );
}