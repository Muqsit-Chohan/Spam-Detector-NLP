import { AnimatePresence, motion } from "framer-motion";
import { ShieldAlert, ShieldCheck, ScanSearch, WifiOff } from "lucide-react";
import { API_URL } from "../../lib/api";
import HighlightedText from "./HighlightedText";
import SpamMeter from "./SpamMeter";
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
      <p className="mt-2 rounded-2xl rounded-tl-sm bg-mist p-4 leading-relaxed">
        <HighlightedText text={result.text} flagged={result.flagged} />
      </p>
      {result.flagged.length > 0 && (
        <p className="mt-2 text-sm text-slate">Highlighted words pushed the score towards spam.</p>
      )}

      <p className="mt-8 font-semibold">What the model actually read</p>
      <p className="text-sm text-slate">After lowercasing, removing punctuation and stopwords, and stemming.</p>
      <TokenChips tokens={result.tokens} />

      {result.offline && (
        <p className="mt-6 flex items-start gap-2 rounded-xl bg-yellow-100 p-3 text-sm">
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
        ) : (
          <motion.div
            key="empty"
            exit={{ opacity: 0 }}
            className="flex min-h-[24rem] flex-col items-center justify-center text-center text-slate"
          >
            <ScanSearch className="size-10" />
            <p className="mt-3 max-w-xs">Pick a sample or paste your own message, then press Check message.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
