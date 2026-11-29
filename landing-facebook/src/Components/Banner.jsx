export default function Banner({ emoji, title, subtitle }) {
  return (
    <section className="banner">
      <span className="banner-emoji">{emoji}</span>
      <div>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
    </section>
  );
}