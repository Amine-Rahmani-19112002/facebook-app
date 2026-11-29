import Avatar from "./Avatar";

export default function Contact({ name, avatar, message, time, online, unread, typing }) {
  return (
    <div className={`contact ${unread ? "unread" : ""}`}>
      <div className="contact-avatar">
        <Avatar emoji={avatar} alt={name} />
        {online && <span className="online-dot" />}
      </div>
      <div className="contact-info">
        <strong>{name}</strong>
        {typing ? (
          <p className="typing"><span /><span /><span /></p>
        ) : (
          <p className="meta">{message} · {time}</p>
        )}
      </div>
      {unread && <span className="unread-dot" />}
    </div>
  );
}