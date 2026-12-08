import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import HighlightedText from "../ui/HighlightedText";
import SpamMeter from "../ui/SpamMeter";

const EXAMPLE = {
  text: "Congratulations! You've won a free prize. Click the link to claim your cash today.",
  flagged: ["congratulations", "free", "prize", "click", "claim", "cash"],
};

export default function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-12 md:px-8 lg:grid-cols-2 lg:pt-20">
      <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, ease: "easeOut" }}>
        <h1 className="font-display text-5xl font-bold leading-[1.05] md:text-6xl">
          Got a strange text? Find out if it is spam.
        </h1>
        <p className="mt-5 max-w-md text-lg text-slate">
          A Naive Bayes classifier trained on over 5,000 real SMS messages reads your text, scores it, and highlights the words that gave it away.
        </p>
        <a href="#detector" className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-paper">
          Check a message <ArrowDown className="size-5" />
        </a>
      </motion.div>

      {/* A live example: the highlighter marks the suspicious words, then the needle settles */}
      <motion.div
        className="rounded-3xl bg-paper p-6 md:p-8"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
      >
        <p className="rounded-2xl rounded-tl-sm bg-mist p-4 text-lg leading-relaxed">
          <HighlightedText text={EXAMPLE.text} flagged={EXAMPLE.flagged} startDelay={0.9} />
        </p>
        <SpamMeter spamProb={0.97} />
        <p className="mt-4 text-sm text-slate">An example result. The highlighted words are the ones that pushed the score towards spam.</p>
      </motion.div>
    </section>
  );
}
