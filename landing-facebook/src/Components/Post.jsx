import { useState } from "react";
import Avatar from "./Avatar";
import LikeButton from "./LikeButton";
import Countdown from "./Countdown";

export default function Post({
  brand, avatar, sponsored, time, text, image, cta, link,
  likes, comments, shares, endsAt, reactions,
}) {
  const [reaction, setReaction] = useState(null);
  const [count, setCount] = useState(likes);

  const handleReact = (emoji) => {
    if (reaction === emoji) {
      setReaction(null);
      setCount((c) => c - 1);
    } else {
      if (!reaction) setCount((c) => c + 1);
      setReaction(emoji);
    }
  };

  return (
    <article className="card post">
      <header className="post-header">
        <Avatar emoji={avatar} alt={brand} className="post-avatar" />
        <div className="post-title">
          <strong>{brand}</strong>
          <p className="meta">{sponsored ? "Sponsorisé" : time} · 🌍</p>
        </div>
        <button className="ghost-btn" title="Options">⋯</button>
      </header>

      {endsAt && <Countdown endsAt={endsAt} />}

      <p className="post-text">{text}</p>

      {image && (
        <div className="post-media">
          <img src={image} alt={brand} />
        </div>
      )}

      {cta && (
        <a href={link} className="cta-button">
          {cta} →
        </a>
      )}

      <div className="post-stats">
        <span>{reaction ?? "👍"} {count.toLocaleString("fr-FR")}</span>
        <span>{comments} commentaires · {shares} partages</span>
      </div>

      <footer className="post-footer">
        <LikeButton reaction={reaction} reactions={reactions} onReact={handleReact} />
        <button className="action-btn">💬 Commenter</button>
        <button className="action-btn">↗ Partager</button>
      </footer>
    </article>
  );
}