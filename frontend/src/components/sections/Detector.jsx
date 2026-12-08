import { useState } from "react";
import { Eraser, Loader2, ScanSearch } from "lucide-react";
import { motion } from "framer-motion";
import { SAMPLES } from "../../data/samples";
import { useSpamCheck } from "../../hooks/useSpamCheck";
import ImageDropzone from "../ui/ImageDropzone";
import ResultPanel from "../ui/ResultPanel";
import SectionHeading from "../ui/SectionHeading";

export default function Detector() {
  const [text, setText] = useState("");
  const { status, result, check, reset } = useSpamCheck();

  return (
    <section id="detector" className="mx-auto max-w-6xl px-5 py-16 md:px-8">
      <SectionHeading title="Try it yourself" text="Paste any SMS or email text. Nothing is stored." />

      <div className="mt-10 grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <label htmlFor="msg" className="block font-semibold">Message</label>
          <textarea
            id="msg"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={6}
            placeholder="Type or paste a message here"
            className="mt-2 w-full resize-none rounded-2xl border-2 border-transparent bg-paper p-4 transition focus:border-ink focus:outline-none"
          />

          <div className="mt-3 flex flex-wrap gap-2">
            {SAMPLES.map((s) => (
              <button
                key={s.label}
                onClick={() => setText(s.text)}
                className="rounded-full bg-paper px-4 py-1.5 text-sm font-medium transition hover:bg-ink hover:text-paper"
              >
                {s.label}
              </button>
            ))}
          </div>

          <ImageDropzone onText={setText} />

          <div className="mt-6 flex gap-3">
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => check(text)}
              disabled={!text.trim() || status === "loading"}
              className="flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-paper transition disabled:opacity-40"
            >
              {status === "loading" ? <Loader2 className="size-5 animate-spin" /> : <ScanSearch className="size-5" />}
              Check message
            </motion.button>
            <button
              onClick={() => { setText(""); reset(); }}
              className="flex items-center gap-2 rounded-full px-4 py-3 font-medium text-slate transition hover:text-ink"
            >
              <Eraser className="size-5" /> Clear
            </button>
          </div>
        </div>

        <div className="lg:col-span-3">
          <ResultPanel status={status} result={result} />
        </div>
      </div>
    </section>
  );
}
