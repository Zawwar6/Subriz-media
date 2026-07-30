import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { reasons } from "../utils/content";

export default function WhyChooseUs() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.4"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="why-us" className="relative bg-[#050505] px-6 py-28 text-white sm:px-8 lg:py-40">
      <div className="mx-auto max-w-6xl">
        <div className="mb-20 text-center">
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.3em] text-white/40">
            Why Choose Us
          </span>
          <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Craft you can see.
            <br /> Results you can measure.
          </h2>
        </div>

        <div ref={ref} className="relative mx-auto max-w-3xl">
          <div className="absolute left-[7px] top-0 h-full w-px bg-white/10 sm:left-1/2" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-[7px] top-0 w-px bg-[#FFD400] sm:left-1/2"
          />

          <div className="space-y-14">
            {reasons.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6 }}
                className={`relative flex items-start gap-6 sm:w-1/2 ${
                  i % 2 === 0
                    ? "sm:pr-12 sm:text-right"
                    : "sm:ml-auto sm:pl-12"
                }`}
              >
                <span className="absolute left-0 top-1 z-10 flex h-4 w-4 items-center justify-center rounded-full bg-[#FFD400] sm:left-auto sm:right-[-40px] sm:top-1" />
                <div className={`${i % 2 === 0 ? "sm:order-2" : ""}`}>
                  <p className="mb-2 font-display text-2xl font-semibold">
                    {String(i + 1).padStart(2, "0")} — {r.title}
                  </p>
                  <p className="text-white/55">{r.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
