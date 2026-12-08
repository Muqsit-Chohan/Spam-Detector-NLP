import { MotionConfig } from "framer-motion";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Detector from "./components/sections/Detector";
import HowItWorks from "./components/sections/HowItWorks";
import Models from "./components/sections/Models";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <Detector />
        <HowItWorks />
        <Models />
      </main>
      <Footer />
    </MotionConfig>
  );
}
