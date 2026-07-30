import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { processSteps } from "../utils/content";

export default function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.5"],
  });
  const lineWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="process" className="relative bg-[#F5F5F5] px-6 py-28 sm:px-8 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-20 text-center">
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.3em] text-black/40">
            How We Work
          </span>
          <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Our Process
          </h2>
        </div>

        <div ref={ref} className="relative">
          <div className="absolute left-0 top-6 hidden h-px w-full bg-black/10 lg:block" />
          <motion.div
            style={{ width: lineWidth }}
            className="absolute left-0 top-6 hidden h-px bg-[#FFD400] lg:block"
          />

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="relative"
              >
                <div className="relative z-10 mb-6 flex h-12 w-12 items-center justify-center rounded-full border-2 border-black bg-[#F5F5F5] font-display text-sm font-semibold">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="font-display text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-black/55">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
