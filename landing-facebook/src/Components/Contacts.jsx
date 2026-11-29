import { useState } from "react";
import IconButton from "./IconButton";
import SearchBox from "./SearchBox";
import Contact from "./Contact";

export default function Contacts({ title, notice, filters, items, active = false }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState(filters[0].id);

  const visible = items
    .filter((c) => {
      if (filter === "unread") return c.unread;
      if (filter === "groups") return c.group;
      return true;
    })
    .filter((c) => c.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <aside className={`contacts ${active ? "active" : ""}`}>
      <div className="contacts-head">
        <h3>{title}</h3>
        <div className="contacts-tools">
          <IconButton icon="⋯" title="Options" />
          <IconButton icon="⤢" title="Agrandir" />
          <IconButton icon="✎" title="Nouveau message" />
        </div>
      </div>

      <SearchBox value={query} onChange={setQuery} placeholder="Rechercher dans Messenger" />

      <div className="filters">
        {filters.map((f) => (
          <button
            key={f.id}
            className={`filter-btn ${filter === f.id ? "active" : ""}`}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="notice">
        {notice.text} <a href="#">{notice.action}</a>
      </div>

      <div className="contacts-list">
        {visible.length > 0 ? (
          visible.map((item) => <Contact key={item.id} {...item} />)
        ) : (
          <p className="meta empty">Aucune discussion</p>
        )}
      </div>
    </aside>
  );
}