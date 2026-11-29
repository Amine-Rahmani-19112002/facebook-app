export default function IconButton({ icon, title, badge = 0, active = false, onClick }) {
  return (
    <button
      title={title}
      onClick={onClick}
      className={`icon-btn ${active ? "active" : ""}`}
    >
      {icon}
      {badge > 0 && <span className="badge">{badge}</span>}
    </button>
  );
}