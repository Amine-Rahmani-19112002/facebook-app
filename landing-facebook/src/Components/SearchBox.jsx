export default function SearchBox({ value, onChange, placeholder }) {
  return (
    <div className="search-box">
      <span>🔍</span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}