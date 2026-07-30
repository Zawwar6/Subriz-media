import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { services } from "../utils/content";

export default function Services() {
  return (
    <section id="services" className="relative bg-[#F5F5F5] px-6 py-28 sm:px-8 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.3em] text-black/40">
              What We Do
            </span>
            <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Services built to move <br className="hidden sm:block" /> the needle.
            </h2>
          </div>
          <p className="max-w-sm text-black/55">
            From first frame to final click — a full-stack creative and
            performance capability under one roof.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
                whileHover={{ y: -8 }}
                data-cursor="hover"
                className="group relative overflow-hidden rounded-[24px] border border-black/5 bg-white p-7 shadow-sm transition-shadow hover:shadow-xl"
              >
                <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#FFD400]/0 transition-all duration-500 group-hover:bg-[#FFD400]/25" />

                <div className="relative mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-black text-white transition-colors duration-300 group-hover:bg-[#FFD400] group-hover:text-black">
                  <Icon size={20} />
                </div>

                <h3 className="relative font-display text-xl font-semibold tracking-tight">
                  {s.title}
                </h3>
                <p className="relative mt-3 text-sm leading-relaxed text-black/55">
                  {s.desc}
                </p>

                <div className="relative mt-6 flex items-center gap-1 text-sm font-medium text-black/0 transition-colors duration-300 group-hover:text-black">
                  Learn more
                  <FiArrowUpRight className="-translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
