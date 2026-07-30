import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import SplitType from "split-type";
import gsap from "gsap";
import useMagnetic from "../hooks/useMagnetic";

export default function Hero() {
  const headingRef = useRef(null);
  const sectionRef = useRef(null);
  const primaryBtn = useMagnetic(0.3);
  const secondaryBtn = useMagnetic(0.3);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });
  const parallaxX = useTransform(springX, [-0.5, 0.5], [-24, 24]);
  const parallaxY = useTransform(springY, [-0.5, 0.5], [-24, 24]);

  useEffect(() => {
    const split = new SplitType(headingRef.current, { types: "words" });
    gsap.fromTo(
      split.words,
      { yPercent: 120, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        stagger: 0.06,
        duration: 1.1,
        ease: "power4.out",
        delay: 0.2,
      }
    );
    return () => split.revert();
  }, []);

  useEffect(() => {
    const handleMove = (e) => {
      const rect = sectionRef.current.getBoundingClientRect();
      mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
      mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
    };
    const el = sectionRef.current;
    el.addEventListener("mousemove", handleMove);
    return () => el.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      data-cursor="dark"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#050505] text-white"
    >
      {/* Animated gradient blobs */}
      <motion.div
        className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-[#FFD400]/20 blur-[120px]"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute -right-32 bottom-0 h-[500px] w-[500px] rounded-full bg-white/10 blur-[140px]"
        animate={{ x: [0, -30, 0], y: [0, -40, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Particle field */}
      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 28 }).map((_, i) => (
          <span
            key={i}
            className="absolute h-[3px] w-[3px] rounded-full bg-white/30"
            style={{
              top: `${(i * 37) % 100}%`,
              left: `${(i * 53) % 100}%`,
              animation: `float ${6 + (i % 5)}s ease-in-out ${i * 0.2}s infinite alternate`,
            }}
          />
        ))}
      </div>
      <style>{`@keyframes float { from { transform: translateY(0); opacity:.2 } to { transform: translateY(-30px); opacity:.8 } }`}</style>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 px-6 pt-28 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:pt-20">
        {/* Left: copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium tracking-[0.2em] text-white/60"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#FFD400]" />
            CREATIVE &amp; PERFORMANCE AGENCY
          </motion.div>

          <h1
            ref={headingRef}
            className="font-display text-[13vw] font-semibold leading-[0.95] tracking-tight sm:text-[7vw] lg:text-[4.6vw]"
          >
            Your Brand Deserves More Than Marketing.
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="mt-8 max-w-lg text-base leading-relaxed text-white/60 sm:text-lg"
          >
            We create scroll-stopping content, product photography, Meta Ads,
            branding, and performance marketing that grows businesses.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.7 }}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <a
              ref={primaryBtn}
              href="#contact"
              data-cursor="hover"
              className="group inline-flex items-center gap-2 rounded-full bg-[#FFD400] px-7 py-4 text-sm font-semibold text-black transition-transform"
            >
              Start Your Project
              <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <a
              ref={secondaryBtn}
              href="#portfolio"
              data-cursor="hover"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-colors hover:border-white/50"
            >
              View Our Work
            </a>
          </motion.div>
        </div>

        {/* Right: floating mockups */}
        <motion.div
          style={{ x: parallaxX, y: parallaxY }}
          className="relative hidden h-[520px] lg:block"
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease: "easeOut" }}
            className="absolute right-0 top-0 h-72 w-56 overflow-hidden rounded-[24px] border border-white/10 shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&auto=format&fit=crop"
              alt="Product photography mockup"
              className="h-full w-full object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.9, ease: "easeOut" }}
            className="absolute left-6 top-40 h-64 w-48 overflow-hidden rounded-[24px] border border-white/10 shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800&auto=format&fit=crop"
              alt="Brand film mockup"
              className="h-full w-full object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.9, ease: "easeOut" }}
            className="glass-dark absolute bottom-0 right-10 flex h-40 w-44 flex-col justify-center rounded-[24px] p-5"
          >
            <span className="font-display text-3xl font-semibold text-[#FFD400]">+38%</span>
            <span className="mt-1 text-xs text-white/50">Avg. Client ROAS Growth</span>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        data-cursor="hover"
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-white/40"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-[10px] tracking-[0.3em]">SCROLL</span>
        <FiArrowDown />
      </motion.a>
    </section>
  );
}
