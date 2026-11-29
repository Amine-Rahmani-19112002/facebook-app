import Story from "./Story";

export default function Stories({ items, onCreate }) {
  return (
    <section className="stories">
      {items.map((item) => (
        <Story
          key={item.id}
          {...item}
          onClick={item.isYou ? onCreate : undefined}
        />
      ))}
    </section>
  );
}