import { motion } from "framer-motion";

// The words left after preprocessing, popping in one by one
export default function TokenChips({ tokens }) {
  return (
    <motion.ul
      className="mt-3 flex flex-wrap gap-2"
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.04, delayChildren: 0.3 } } }}
    >
      {tokens.map((token, i) => (
        <motion.li
          key={i}
          className="rounded-full border border-ink/10 bg-ink/[0.05] px-3 py-1 text-sm"
          variants={{ hidden: { opacity: 0, scale: 0.8 }, show: { opacity: 1, scale: 1 } }}
        >
          {token}
        </motion.li>
      ))}
    </motion.ul>
  );
}
