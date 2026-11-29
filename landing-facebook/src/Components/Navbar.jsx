import { useState } from "react";
import SearchBox from "./SearchBox";
import IconButton from "./IconButton";
import GridIcon from "./GridIcon";
import Avatar from "./Avatar";

export default function Navbar({
  brand,
  tabs,
  user,
  activeTab,
  onTabChange,
  chatOpen,
  onToggleChat,
  messageCount,
  notificationCount,
}) {
  const [query, setQuery] = useState("");

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <div className="logo">{brand.charAt(0)}</div>
        <SearchBox value={query} onChange={setQuery} placeholder="Rechercher sur Facebook" />
      </div>

      <div className="navbar-center">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            title={tab.label}
            className={`nav-tab ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.icon}
          </button>
        ))}
      </div>

      <div className="navbar-right">
        <IconButton icon={<GridIcon />} title="Menu" />
        <IconButton
          icon="💬"
          title="Messages"
          badge={messageCount}
          active={chatOpen}
          onClick={onToggleChat}
        />
        <IconButton icon="🔔" title="Notifications" badge={notificationCount} />
        <button className="profile-btn" title={user.name}>
          <Avatar src={user.photo} emoji={user.avatar} alt={user.name} className="small" />
        </button>
      </div>
    </nav>
  );
}