export default function GridIcon() {
  return (
    <div className="grid-icon">
      {Array.from({ length: 9 }, (_, i) => (
        <span key={i} />
      ))}
    </div>
  );
}