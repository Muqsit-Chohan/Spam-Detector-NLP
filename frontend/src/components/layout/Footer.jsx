import { PROJECT } from "../../data/project";

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-display text-xl font-bold">{PROJECT.name}</p>
          <p className="mt-3 max-w-xs text-sm text-paper/70">
            Tells you if an SMS is spam, and shows which words gave it away. Built with NLTK, scikit-learn, Flask and React.
          </p>
        </div>
        <div>
          <p className="font-semibold">Course</p>
          <p className="mt-3 text-sm text-paper/70">{PROJECT.course}</p>
          <p className="text-sm text-paper/70">Instructor: {PROJECT.instructor}</p>
        </div>
        <div>
          <p className="font-semibold">Team</p>
          <ul className="mt-3 space-y-1 text-sm text-paper/70">
            {PROJECT.members.map((m) => (
              <li key={m.name}>{m.name}, {m.roll}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className="border-t border-paper/15 py-5 text-center text-sm text-paper/60">
        Dataset: SMS Spam Collection (UCI Machine Learning Repository)
      </p>
    </footer>
  );
}
