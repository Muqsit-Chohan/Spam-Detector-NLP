import { motion } from "framer-motion";
import { PIPELINE } from "../../data/pipeline";
import SectionHeading from "../ui/SectionHeading";

export default function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-6xl px-5 py-16 md:px-8">
      <SectionHeading title="What happens to your message" text="Five steps, in this order, every time you press Check message." />

      <ol className="relative mt-12 grid gap-10 md:grid-cols-5 md:gap-6">
        {/* Line that draws itself once, linking the steps (desktop only) */}
        <motion.div
          className="absolute left-0 right-0 top-5 hidden h-0.5 origin-left bg-ink/25 md:block"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        />
        {PIPELINE.map((step, i) => (
          <li key={step.title} className="relative">
            <span className="relative flex size-10 items-center justify-center rounded-full bg-ink font-display font-bold text-paper">
              {i + 1}
            </span>
            <h3 className="mt-4 font-semibold">{step.title}</h3>
            <p className="mt-1 text-sm text-slate">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
