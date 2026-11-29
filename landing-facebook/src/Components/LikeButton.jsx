import ReactionPicker from "./ReactionPicker";

export default function LikeButton({ reaction, reactions, onReact }) {
  const current = reactions.find((r) => r.emoji === reaction);

  return (
    <div className="like-wrap">
      <ReactionPicker options={reactions} onSelect={onReact} />
      <button
        className={`action-btn ${reaction ? "liked" : ""}`}
        onClick={() => onReact(reaction ?? reactions[0].emoji)}
      >
        {current ? `${current.emoji} ${current.label}` : "👍 J'aime"}
      </button>
    </div>
  );
}