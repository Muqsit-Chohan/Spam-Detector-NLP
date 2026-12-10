import { motion } from "framer-motion";

// A needle that slides to the spam probability (0 = safe, 1 = spam)
export default function SpamMeter({ spamProb }) {
  return (
    <div className="mt-6">
      <div className="relative h-3 rounded-full" style={{ background: "linear-gradient(90deg, var(--color-safe), rgba(255,255,255,.15) 50%, var(--color-spam))" }}>
        <motion.div
          className="absolute -top-1.5 size-6 rounded-full border-4 border-ink bg-paper shadow"
          style={{ x: "-50%" }}
          initial={{ left: "50%" }}
          animate={{ left: `${spamProb * 100}%` }}
          transition={{ type: "spring", stiffness: 60, damping: 13, delay: 0.25 }}
        />
      </div>
      <div className="mt-3 flex justify-between text-sm text-slate">
        <span>Safe</span>
        <span>Spam</span>
      </div>
    </div>
  );
}
