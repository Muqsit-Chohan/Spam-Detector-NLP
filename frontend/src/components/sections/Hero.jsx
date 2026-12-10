import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Check, LockKeyhole, ScanSearch, Zap } from "lucide-react";

const WALKERS = Array.from({ length: 14 }, (_, index) => index);

export default function Hero() {
  return (
    <section
      id="top"
      className="hero-modern relative isolate overflow-hidden px-5 pb-36 pt-16 md:px-8 md:pb-40 md:pt-20"
      style={{
        backgroundColor: "var(--hero-background-color)",
        backgroundImage: "var(--hero-background-image)",
        color: "var(--hero-text)",
      }}
    >
      <div className="hero-glow hero-glow-blue" aria-hidden="true" />
      <div className="hero-glow hero-glow-violet" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
        <motion.div
          className="hero-badge inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold tracking-wide shadow-[inset_0_1px_0_rgba(255,255,255,.08)]"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <span className="size-2 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(103,232,249,.9)]" />
          A smarter way to spot spam
        </motion.div>

        <motion.h1
          className="mt-7 max-w-4xl font-display text-5xl font-bold leading-[0.98] tracking-[-0.045em] sm:text-6xl md:text-7xl lg:text-[5.5rem]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
        >
          Not sure about that text?
          <br />
          <span className="hero-gradient-text hero-underline">Check before you click.</span>
        </motion.h1>

        <motion.p
          className="hero-muted mt-6 max-w-2xl text-base leading-relaxed sm:text-lg"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16 }}
        >
          Paste a suspicious SMS or email. See how likely it is to be spam—and which words gave it away.
        </motion.p>

        <motion.div
          className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24 }}
        >
          <a
            href="#detector"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#6ec9f4] to-[#6374f5] px-6 py-3.5 text-sm font-bold text-[#09111e] shadow-[inset_0_1px_0_rgba(255,255,255,.55),0_10px_30px_-12px_rgba(99,116,245,.8)] transition hover:brightness-110"
          >
            <ScanSearch className="size-4" /> Check a message
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#how"
            className="hero-secondary inline-flex items-center justify-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-semibold transition"
          >
            How it works <ArrowDown className="size-4" />
          </a>
        </motion.div>

        <motion.div
          className="hero-muted mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <span className="inline-flex items-center gap-2"><Zap className="size-3.5 text-cyan-300" /> Fast analysis</span>
          <span className="inline-flex items-center gap-2"><Check className="size-3.5 text-cyan-300" /> Word-by-word clues</span>
          <span className="inline-flex items-center gap-2"><LockKeyhole className="size-3.5 text-cyan-300" /> Nothing stored</span>
        </motion.div>
      </div>

      <div className="hero-crowd-floor pointer-events-none absolute inset-x-0 bottom-0 z-0 h-36 overflow-hidden md:h-44" aria-hidden="true">
        <div className="hero-floor-line absolute inset-x-0 bottom-0 h-12" />
        {WALKERS.map((walker) => (
          <span
            key={walker}
            className="hero-walker absolute"
            style={{
              bottom: `${12 + (walker % 4) * 13}px`,
              "--walker-delay": `${-walker * 0.55}s`,
              "--walker-duration": `${9 + (walker % 5) * 1.1}s`,
              "--walker-static-left": `${5 + (walker * 90) / (WALKERS.length - 1)}%`,
              "--walker-size": `${22 + (walker % 3) * 7}px`,
            }}
          >
            <svg viewBox="0 0 24 34" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="5.5" r="3" />
              <path d="M12 9v9" />
              <path className="hero-limb hero-arm" d="m12 11-5 5" />
              <path className="hero-limb hero-arm hero-arm-reverse" d="m12 11 5 5" />
              <path className="hero-limb hero-leg" d="m12 18-5 9" />
              <path className="hero-limb hero-leg hero-leg-reverse" d="m12 18 5 9" />
            </svg>
          </span>
        ))}
      </div>
    </section>
  );
}
