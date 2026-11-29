export default function StickyCta({ text, link }) {
  return (
    <a href={link} className="sticky-cta">
      {text}
    </a>
  );
}