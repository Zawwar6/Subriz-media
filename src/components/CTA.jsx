import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import useMagnetic from "../hooks/useMagnetic";

export default function CTA() {
  const btnRef = useMagnetic(0.3);

  return (
    <section
      id="contact"
      data-cursor="dark"
      className="relative overflow-hidden bg-black px-6 py-32 text-center text-white sm:px-8 lg:py-44"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFD400]/10 blur-[140px]" />

      <div className="relative mx-auto max-w-4xl">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-6 inline-block text-xs font-semibold uppercase tracking-[0.3em] text-white/40"
        >
          Let's Work Together
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        >
          Ready To Scale
          <br /> Your Brand?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-6 max-w-md text-white/55"
        >
          Tell us about your brand — we'll get back to you within one business
          day with a plan built for growth.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 flex justify-center"
        >
          <a
            ref={btnRef}
            href="mailto:hello@subrizmedia.com"
            data-cursor="hover"
            className="glow-btn group relative inline-flex items-center gap-2 rounded-full bg-[#FFD400] px-9 py-5 text-base font-semibold text-black"
          >
            Get In Touch
            <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </motion.div>
      </div>

      <style>{`
        .glow-btn {
          box-shadow: 0 0 0 0 rgba(255, 212, 0, 0.5);
          animation: glowPulse 2.4s ease-in-out infinite;
        }
        @keyframes glowPulse {
          0% { box-shadow: 0 0 0 0 rgba(255, 212, 0, 0.45); }
          70% { box-shadow: 0 0 0 22px rgba(255, 212, 0, 0); }
          100% { box-shadow: 0 0 0 0 rgba(255, 212, 0, 0); }
        }
      `}</style>
    </section>
  );
}
