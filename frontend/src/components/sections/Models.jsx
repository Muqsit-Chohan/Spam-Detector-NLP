import { motion } from "framer-motion";
import { MODELS } from "../../data/models";
import SectionHeading from "../ui/SectionHeading";

const METRICS = [
  { key: "accuracy", label: "Accuracy", color: "bg-cyan-300" },
  { key: "f1", label: "F1 score for spam", color: "bg-spam" },
];

export default function Models() {
  return (
    <section id="models" className="mx-auto max-w-6xl px-5 py-16 md:px-8">
      <SectionHeading
        title="Which model did better?"
        text="All three learned from the same 80% of messages and were tested on the same unseen 20%."
      />

      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {MODELS.map((model) => (
          <div key={model.name} className="rounded-2xl border border-white/10 bg-paper p-5">
            <h3 className="font-semibold">{model.name}</h3>
            {METRICS.map((metric) => (
              <div key={metric.key} className="mt-4">
                <div className="flex justify-between text-sm text-slate">
                  <span>{metric.label}</span>
                  <span>{model[metric.key]}%</span>
                </div>
                <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-paper">
                  <motion.div
                    className={`h-full rounded-full ${metric.color}`}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${model[metric.key]}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      <p className="mt-8 max-w-xl text-sm text-slate">
        Linear SVM scores highest, but this site uses Naive Bayes because it gives a probability and shows which words influenced the result.
      </p>
    </section>
  );
}
