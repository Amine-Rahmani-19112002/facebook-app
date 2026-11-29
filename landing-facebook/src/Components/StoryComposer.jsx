import { useState } from "react";
import Avatar from "./Avatar";

export default function StoryComposer({ user, backgrounds, placeholder, maxLength, onPublish, onClose }) {
  const [text, setText] = useState("");
  const [bg, setBg] = useState(backgrounds[0].value);

  const handlePublish = () => {
    if (!text.trim()) return;
    onPublish({ text: text.trim(), background: bg });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="story-composer" onClick={(e) => e.stopPropagation()}>
        <header className="composer-head">
          <div className="composer-user">
            <Avatar src={user.photo} emoji={user.avatar} alt={user.name} className="small" />
            <strong>{user.name}</strong>
          </div>
          <button className="close-btn" onClick={onClose} title="Fermer">✕</button>
        </header>

        <div className="story-preview" style={{ background: bg }}>
          {text ? <p>{text}</p> : <p className="placeholder">{placeholder}</p>}
        </div>

        <textarea
          className="composer-input"
          value={text}
          maxLength={maxLength}
          placeholder={placeholder}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="composer-bottom">
          <div className="swatches">
            {backgrounds.map((b) => (
              <button
                key={b.id}
                title={b.label}
                className={`swatch ${bg === b.value ? "selected" : ""}`}
                style={{ background: b.value }}
                onClick={() => setBg(b.value)}
              />
            ))}
          </div>
          <span className="meta">{text.length}/{maxLength}</span>
        </div>

        <button className="publish-btn" onClick={handlePublish} disabled={!text.trim()}>
          Publier la story
        </button>
      </div>
    </div>
  );
}