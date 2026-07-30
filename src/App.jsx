import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import useLenis from "./hooks/useLenis";

import Loader from "./components/Loader";
import Cursor from "./components/Cursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import Portfolio from "./components/Portfolio";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import FloatingSocial from "./components/FloatingSocial";

export default function App() {
  const [loading, setLoading] = useState(true);
  useLenis();

  return (
    <>
      <div className="noise-overlay" />
      <Cursor />
      <AnimatePresence>
        {loading && <Loader onFinish={() => setLoading(false)} />}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.8 }}
      >
        <Navbar />
        <FloatingSocial />
        <main>
          <Hero />
          <Marquee />
          <About />
          <Services />
          <WhyChooseUs />
          <Portfolio />
          <Process />
          <Testimonials />
          <CTA />
        </main>
        <Footer />
      </motion.div>
    </>
  );
}
