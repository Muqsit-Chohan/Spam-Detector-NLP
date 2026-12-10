import { AnimatePresence, motion } from "framer-motion";
import { ShieldAlert, ShieldCheck, ScanSearch, WifiOff } from "lucide-react";
import { API_URL } from "../../lib/api";
import HighlightedText from "./HighlightedText";
import SpamMeter from "./SpamMeter";
import ThinkingOrb from "./ThinkingOrb";
import TokenChips from "./TokenChips";

function Verdict({ result }) {
  const isSpam = result.label === "spam";
  const percent = Math.round((isSpam ? result.spam_prob : 1 - result.spam_prob) * 100);
  const Icon = isSpam ? ShieldAlert : ShieldCheck;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35 }}
    >
      <div className={`flex items-center gap-3 ${isSpam ? "text-spam" : "text-safe"}`}>
        <motion.span
          initial={{ scale: 2.2, rotate: -14, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 16 }}
        >
          <Icon className="size-10" />
        </motion.span>
        <h3 className="font-display text-4xl font-bold leading-none">
          {isSpam ? "This looks like spam" : "This looks safe"}
        </h3>
      </div>
      <p className="mt-2 text-slate">The model is {percent}% sure.</p>

      <SpamMeter spamProb={result.spam_prob} />

      <p className="mt-8 font-semibold">Your message</p>
      <p className="mt-2 rounded-2xl rounded-tl-sm border border-ink/10 bg-ink/[0.03] p-4 leading-relaxed">
        <HighlightedText text={result.text} flagged={result.flagged} />
      </p>
      {result.flagged.length > 0 && (
        <p className="mt-2 text-sm text-slate">Highlighted words pushed the score towards spam.</p>
      )}

      <p className="mt-8 font-semibold">What the model actually read</p>
      <p className="text-sm text-slate">After lowercasing, removing punctuation and stopwords, and stemming.</p>
      <TokenChips tokens={result.tokens} />

      {result.offline && (
        <p className="mt-6 flex items-start gap-2 rounded-xl bg-yellow-100 p-3 text-sm text-yellow-950">
          <WifiOff className="mt-0.5 size-4 shrink-0" />
          Flask server not found at {API_URL}. This is a rough keyword check, not your trained model. Start backend/api/app.py and try again.
        </p>
      )}
    </motion.div>
  );
}

export default function ResultPanel({ status, result }) {
  return (
    <div className="min-h-[28rem] rounded-3xl bg-paper p-6 md:p-8">
      <AnimatePresence mode="wait">
        {status === "done" && result ? (
          <Verdict key={result.id} result={result} />
        ) : status === "loading" ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="result-loading-panel relative flex min-h-[24rem] flex-col items-center justify-center overflow-hidden rounded-2xl border border-ink/10 px-5 text-center"
            role="status"
            aria-live="polite"
          >
            <ThinkingOrb />
            <motion.p className="mt-3 font-display text-2xl font-bold text-ink" animate={{ opacity: [0.65, 1, 0.65] }} transition={{ duration: 1.8, repeat: Infinity }}>Reading your message<span className="loading-dots">...</span></motion.p>
            <p className="mt-1 max-w-sm text-slate">Looking for patterns that distinguish spam from safe messages.</p>
            <motion.div
              className="mt-5 flex flex-wrap justify-center gap-2 text-xs font-medium text-slate"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.15 } } }}
            >
              {["Cleaning text", "Checking word patterns", "Scoring message"].map((stage) => (
                <motion.span
                  key={stage}
                  className="rounded-full border border-ink/10 bg-ink/[0.04] px-3 py-1.5"
                  variants={{ hidden: { opacity: 0.35, y: 5 }, show: { opacity: 1, y: 0 } }}
                >
                  {stage}
                </motion.span>
              ))}
            </motion.div>
            <motion.div
              className="mt-6 h-1 w-40 overflow-hidden rounded-full bg-mist"
              aria-hidden="true"
            >
              <motion.span
                className="block h-full w-1/2 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500"
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 1.25, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex min-h-[24rem] flex-col items-center justify-center text-center text-slate"
          >
            <motion.div
              className="relative flex size-16 items-center justify-center rounded-full bg-cyan-400/10 text-cyan-500"
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <motion.span
                className="absolute inset-0 rounded-full border border-cyan-400/30"
                animate={{ scale: [1, 1.35], opacity: [0.6, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
              />
              <ScanSearch className="size-8" />
            </motion.div>
            <p className="mt-3 max-w-xs">Pick a sample or paste your own message, then press Check message.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
