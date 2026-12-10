import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Detector from "./components/sections/Detector";
import HowItWorks from "./components/sections/HowItWorks";
import Models from "./components/sections/Models";
import { useSpamCheck } from "./hooks/useSpamCheck";

export default function App() {
  const [text, setText] = useState("");
  const [theme, setTheme] = useState(() => localStorage.getItem("spam-detector-theme") === "light" ? "light" : "dark");
  const { status, result, check, reset } = useSpamCheck();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("spam-detector-theme", theme);
  }, [theme]);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar theme={theme} onToggleTheme={() => setTheme((current) => current === "dark" ? "light" : "dark")} />
      <main>
        <Hero />
        <Detector
          text={text}
          onTextChange={setText}
          status={status}
          result={result}
          check={check}
          reset={() => { setText(""); reset(); }}
        />
        <HowItWorks />
        <Models />
      </main>
      <Footer />
    </MotionConfig>
  );
}
