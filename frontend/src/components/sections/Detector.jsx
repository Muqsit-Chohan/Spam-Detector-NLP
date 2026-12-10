import { Eraser, Loader2, ScanSearch } from "lucide-react";
import { motion } from "framer-motion";
import { SAMPLES } from "../../data/samples";
import ImageDropzone from "../ui/ImageDropzone";
import ResultPanel from "../ui/ResultPanel";
import SectionHeading from "../ui/SectionHeading";

export default function Detector({ text, onTextChange, status, result, check, reset }) {
  return (
    <section id="detector" className="mx-auto max-w-6xl px-5 py-16 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.45 }}
      >
        <SectionHeading title="Try it yourself" text="Paste any SMS or email text. Nothing is stored." />
      </motion.div>

      <div className="mt-10 grid gap-8 lg:grid-cols-5">
        <motion.div
          className="lg:col-span-2"
          initial={{ opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
        >
          <label htmlFor="msg" className="block font-semibold">Message</label>
          <textarea
            id="msg"
            value={text}
            onChange={(e) => onTextChange(e.target.value)}
            rows={6}
            placeholder="Type or paste a message here"
            className="mt-2 w-full resize-none rounded-2xl border-2 border-transparent bg-paper p-4 text-ink placeholder:text-slate transition duration-200 focus:border-cyan-400/60 focus:outline-none focus:ring-4 focus:ring-cyan-400/10"
          />

          <div className="mt-3 flex flex-wrap gap-2">
            {SAMPLES.map((s) => (
              <motion.button
                type="button"
                key={s.label}
                onClick={() => onTextChange(s.text)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="rounded-full bg-paper px-4 py-1.5 text-sm font-medium transition-colors hover:bg-ink hover:text-paper"
              >
                {s.label}
              </motion.button>
            ))}
          </div>

          <ImageDropzone onText={onTextChange} />

          <div className="mt-6 flex gap-3">
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              whileHover={!text.trim() || status === "loading" ? undefined : { y: -2 }}
              animate={status === "loading" ? { scale: [1, 1.025, 1] } : { scale: 1 }}
              transition={status === "loading" ? { duration: 0.8, repeat: Infinity } : { duration: 0.2 }}
              onClick={() => check(text)}
              disabled={!text.trim() || status === "loading"}
              className="flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-paper transition disabled:opacity-40"
            >
              {status === "loading" ? <Loader2 className="size-5 animate-spin" /> : <ScanSearch className="size-5" />}
              {status === "loading" ? "Analyzing..." : "Check message"}
            </motion.button>
            <button
              onClick={reset}
              className="flex items-center gap-2 rounded-full px-4 py-3 font-medium text-slate transition hover:text-ink"
            >
              <Eraser className="size-5" /> Clear
            </button>
          </div>
        </motion.div>

        <motion.div
          className="lg:col-span-3"
          initial={{ opacity: 0, x: 18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          <ResultPanel status={status} result={result} />
        </motion.div>
      </div>
    </section>
  );
}
