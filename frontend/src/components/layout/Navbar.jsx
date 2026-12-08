import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Github, Inbox, Menu, X } from "lucide-react";
import { NAV_LINKS, PROJECT } from "../../data/project";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add a thin border once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-40 bg-mist/90 backdrop-blur transition-colors ${scrolled ? "border-b border-slate/15" : "border-b border-transparent"}`}>
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold">
          <Inbox className="size-6" /> {PROJECT.name}
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="font-medium text-slate transition hover:text-ink">{link.label}</a>
            </li>
          ))}
          <li>
            <a href={PROJECT.repoUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper">
              <Github className="size-4" /> GitHub
            </a>
          </li>
        </ul>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            className="overflow-hidden px-5 md:hidden"
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
          >
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)} className="block py-3 text-lg font-medium">{link.label}</a>
              </li>
            ))}
            <li className="pb-4">
              <a href={PROJECT.repoUrl} target="_blank" rel="noreferrer" className="font-medium text-slate">GitHub repository</a>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
