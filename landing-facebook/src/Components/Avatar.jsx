export default function Avatar({ src, emoji, alt = "", className = "" }) {
  if (src) {
    return <img src={src} alt={alt} className={`avatar ${className}`} />;
  }
  return <div className={`avatar ${className}`}>{emoji}</div>;
}