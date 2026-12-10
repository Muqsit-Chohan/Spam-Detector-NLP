import { motion } from "framer-motion";

export default function ThinkingOrb() {
  return (
    <div className="relative flex size-28 items-center justify-center" aria-hidden="true">
      <motion.span
        className="absolute inset-2 rounded-full bg-cyan-400/20 blur-xl"
        animate={{ scale: [0.85, 1.15, 0.85], opacity: [0.35, 0.75, 0.35] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        className="absolute inset-2 rounded-full border border-cyan-500/30"
        animate={{ rotate: 360, scale: [0.88, 1, 0.88] }}
        transition={{ rotate: { duration: 8, repeat: Infinity, ease: "linear" }, scale: { duration: 2.4, repeat: Infinity, ease: "easeInOut" } }}
      />
      <motion.span
        className="absolute inset-5 rounded-full border border-spam/35"
        animate={{ rotate: -360 }}
        transition={{ duration: 11, repeat: Infinity, ease: "linear" }}
      />
      <motion.span
        className="size-12 rounded-full bg-gradient-to-br from-cyan-300 via-sky-500 to-indigo-600 shadow-[0_0_35px_rgba(56,189,248,0.5)]"
        animate={{ scale: [0.9, 1.08, 0.9], boxShadow: ["0 0 25px rgba(56,189,248,0.35)", "0 0 42px rgba(56,189,248,0.65)", "0 0 25px rgba(56,189,248,0.35)"] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
