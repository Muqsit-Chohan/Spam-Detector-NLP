// Shared heading for the page sections
export default function SectionHeading({ title, text }) {
  return (
    <div className="max-w-xl">
      <h2 className="font-display text-3xl font-bold md:text-4xl">{title}</h2>
      {text && <p className="mt-3 text-slate">{text}</p>}
    </div>
  );
}
