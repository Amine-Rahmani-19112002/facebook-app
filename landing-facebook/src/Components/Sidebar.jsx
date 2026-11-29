import SidebarItem from "./SidebarItem";

export default function Sidebar({ user, items }) {
  return (
    <aside className="sidebar">
      <SidebarItem icon={user.avatar} label={user.name} />
      {items.map((item) => (
        <SidebarItem key={item.id} icon={item.icon} label={item.label} />
      ))}
    </aside>
  );
}