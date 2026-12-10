import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Github, Menu, Moon, Sun, X } from "lucide-react";
import { NAV_LINKS, PROJECT } from "../../data/project";
import scanoIcon from "../../images/spam-detector-icon.png";

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isDark = theme === "dark";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 px-4 pt-3">
      <nav className={`liquid-nav mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 py-3 transition-all duration-300 md:px-6 ${isDark ? (scrolled ? "border-white/15 bg-[#101827]/90 shadow-[0_12px_35px_-24px_rgba(0,0,0,0.9)] backdrop-blur-2xl" : "border-white/10 bg-[#101827]/65 backdrop-blur-xl") : (scrolled ? "border-ink/15 bg-[#e2e9ef]/90 shadow-[0_12px_35px_-24px_rgba(22,33,46,0.25)] backdrop-blur-2xl" : "border-ink/10 bg-[#e2e9ef]/75 backdrop-blur-xl")}`}>
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold">
          <span className="flex size-10 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm">
            <img src={scanoIcon} alt="" className="size-full object-contain" />
          </span>
          <span>
            {PROJECT.name.slice(0, -1)}
            <span className="brand-o">{PROJECT.name.slice(-1)}</span>
          </span>
        </a>

        <ul className={`hidden items-center gap-1 rounded-full border p-1 md:flex ${isDark ? "border-white/10 bg-white/[0.04]" : "border-ink/10 bg-ink/[0.03]"}`}>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={`nav-link block rounded-full px-4 py-2 text-sm font-medium text-slate transition duration-200 hover:text-ink hover:shadow-sm ${isDark ? "hover:bg-white/[0.08]" : "hover:bg-ink/[0.06]"}`}>{link.label}</a>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={onToggleTheme}
              className={`rounded-full p-2 text-slate transition ${isDark ? "hover:bg-white/10" : "hover:bg-ink/5"}`}
              aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
              aria-pressed={!isDark}
              title={`Switch to ${isDark ? "light" : "dark"} theme`}
            >
              {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>
          </li>
          <li>
            <a href={PROJECT.repoUrl} target="_blank" rel="noreferrer" className="ml-1 flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper transition hover:bg-ink/85">
              <Github className="size-4" /> GitHub
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-1 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            className={`rounded-full p-2 text-slate transition ${isDark ? "hover:bg-white/10" : "hover:bg-ink/5"}`}
            aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
            aria-pressed={!isDark}
          >
            {isDark ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </button>
          <button className={`rounded-full p-2 transition md:hidden ${isDark ? "hover:bg-white/10" : "hover:bg-ink/5"}`} onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            className={`liquid-nav mx-4 mt-2 overflow-hidden rounded-2xl border px-4 shadow-xl backdrop-blur-2xl md:hidden ${isDark ? "border-white/10 bg-[#101827]/95" : "border-ink/10 bg-[#e2e9ef]/95"}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)} className="block border-b border-slate/10 py-3 text-lg font-medium">{link.label}</a>
              </li>
            ))}
            <li className="pb-4">
              <a href={PROJECT.repoUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 font-medium text-slate">
                <Github className="size-4" /> GitHub repository
              </a>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
