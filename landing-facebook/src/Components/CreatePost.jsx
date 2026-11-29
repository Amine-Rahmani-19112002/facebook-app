import Avatar from "./Avatar";

export default function CreatePost({ user, placeholder, actions, onOpenStory }) {
  return (
    <section className="card create-post">
      <div className="create-top">
        <Avatar src={user.photo} emoji={user.avatar} alt={user.name} />
        <input
          className="create-input"
          placeholder={placeholder}
          readOnly
          onClick={onOpenStory}
        />
      </div>
      <div className="create-actions">
        {actions.map((action) => (
          <button
            key={action.id}
            className="create-action"
            onClick={action.type === "story" ? onOpenStory : undefined}
          >
            <span style={{ color: action.color }}>{action.icon}</span>
            {action.label}
          </button>
        ))}
      </div>
    </section>
  );
}