import { motion } from "framer-motion";

// Draws a highlighter-pen mark under every flagged word, one after another
export default function HighlightedText({ text, flagged, startDelay = 0.5 }) {
  const bad = new Set(flagged);
  let order = 0;
  return text.split(/(\s+)/).map((part, i) =>
    bad.has(part.toLowerCase().replace(/[^a-z]/g, "")) ? (
      <motion.mark
        key={i}
        className="mark"
        initial={{ backgroundSize: "0% 100%" }}
        animate={{ backgroundSize: "100% 100%" }}
        transition={{ delay: startDelay + order++ * 0.18, duration: 0.45, ease: "easeOut" }}
      >
        {part}
      </motion.mark>
    ) : (
      part
    )
  );
}
