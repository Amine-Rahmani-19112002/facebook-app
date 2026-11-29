export default function NotificationsMenu({ items, onClose }) {
  return (
    <div className="dropdown">
      <div className="dropdown-head">
        <h4>Notifications</h4>
        <button className="close-btn" onClick={onClose}>✕</button>
      </div>
      {items.map((n) => (
        <div key={n.id} className={`notif ${n.unread ? "unread" : ""}`}>
          <span className="notif-emoji">{n.emoji}</span>
          <div className="notif-text">
            <p>{n.text}</p>
            <small className="meta">{n.time}</small>
          </div>
          {n.unread && <span className="unread-dot" />}
        </div>
      ))}
    </div>
  );
}