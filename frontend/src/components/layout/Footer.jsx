import { PROJECT } from "../../data/project";

export default function Footer() {
  return (
    <footer className="site-footer mt-24 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-display text-xl font-bold">{PROJECT.name}</p>
          <p className="mt-3 max-w-xs text-sm text-white/70">
            Tells you if an SMS is spam, and shows which words gave it away. Built with NLTK, scikit-learn, Flask and React.
          </p>
        </div>
        <div>
          <p className="font-semibold">Course</p>
          <p className="mt-3 text-sm text-white/70">{PROJECT.course}</p>
          <p className="text-sm text-white/70">Instructor: {PROJECT.instructor}</p>
        </div>
        <div>
          <p className="font-semibold">Team</p>
          <ul className="mt-3 space-y-1 text-sm text-white/70">
            {PROJECT.members.map((m) => (
              <li key={m.name}>{m.name}, {m.roll}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-sm text-white/60">
        Dataset:{" "}
        <a
          href="https://www.kaggle.com/datasets/uciml/sms-spam-collection-dataset?resource=download"
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-4 transition hover:text-white"
        >
          SMS Spam Collection on Kaggle
        </a>
      </p>
    </footer>
  );
}
