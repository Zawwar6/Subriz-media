import { motion } from "framer-motion";
import CountUp from "react-countup";
import { stats } from "../utils/content";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: "easeOut" },
  }),
};

export default function About() {
  return (
    <section id="about" className="relative bg-white px-6 py-28 sm:px-8 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Left: image collage */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="relative h-[420px] sm:h-[520px]"
          >
            <div className="absolute left-0 top-0 h-[70%] w-[62%] overflow-hidden rounded-[24px] shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop"
                alt="Subriz Media creative team at work"
                className="h-full w-full object-cover"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="absolute bottom-0 right-0 h-[55%] w-[48%] overflow-hidden rounded-[24px] border-4 border-white shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1000&auto=format&fit=crop"
                alt="Behind the scenes production"
                className="h-full w-full object-cover"
              />
            </motion.div>
            <div className="glass absolute right-4 top-4 rounded-2xl px-5 py-4 shadow-lg">
              <p className="font-display text-2xl font-semibold text-[#111]">5+ Yrs</p>
              <p className="text-xs text-black/50">Crafting brands</p>
            </div>
          </motion.div>

          {/* Right: copy + stats */}
          <div>
            <motion.span
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.3em] text-black/40"
            >
              Who We Are
            </motion.span>

            <motion.h2
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={1}
              className="font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
            >
              Subriz Media Production is a creative engine for ambitious brands.
            </motion.h2>

            <motion.p
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={2}
              className="mt-6 max-w-lg text-base leading-relaxed text-black/60 sm:text-lg"
            >
              We sit at the intersection of craft and performance — combining
              cinematic production with data-driven media buying. No templates,
              no guesswork. Just work built to move markets.
            </motion.p>

            <div className="mt-14 grid grid-cols-2 gap-8 sm:gap-10">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  custom={i + 1}
                >
                  <p className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                  {s.value}
                  {s.suffix}
                  </p>
                  <p className="mt-2 text-sm text-black/50">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
