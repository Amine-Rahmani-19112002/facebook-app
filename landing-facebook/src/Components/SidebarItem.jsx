export default function SidebarItem({ icon, label }) {
  return (
    <a href="#" className="sidebar-item">
      <span className="sidebar-icon">{icon}</span>
      <span>{label}</span>
    </a>
  );
}