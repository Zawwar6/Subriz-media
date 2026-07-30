import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiPlay } from "react-icons/fi";
import { portfolioItems } from "../utils/content";

const categories = ["All", "Photography", "Videos", "Ads", "Branding"];

export default function Portfolio() {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState(null);

  const filtered =
    active === "All"
      ? portfolioItems
      : portfolioItems.filter((p) => p.category === active);

  return (
    <section id="portfolio" className="relative bg-white px-6 py-28 sm:px-8 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.3em] text-black/40">
              Selected Work
            </span>
            <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Portfolio
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                data-cursor="hover"
                className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${
                  active === cat
                    ? "border-black bg-black text-white"
                    : "border-black/10 text-black/60 hover:border-black/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.button
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4 }}
                onClick={() => setLightbox(item)}
                data-cursor="hover"
                className="group relative aspect-[4/5] overflow-hidden rounded-[24px] text-left"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />

                {item.category === "Videos" && (
                  <span className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-black">
                    <FiPlay />
                  </span>
                )}

                <div className="absolute bottom-0 left-0 w-full translate-y-2 p-6 opacity-90 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#FFD400]">
                    {item.category}
                  </p>
                  <p className="mt-2 font-display text-lg font-semibold text-white">
                    {item.title}
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] w-full max-w-3xl overflow-hidden rounded-[24px]"
            >
              <img src={lightbox.img} alt={lightbox.title} className="w-full object-cover" />
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-[#FFD400]">{lightbox.category}</p>
                <p className="mt-1 font-display text-xl font-semibold text-white">{lightbox.title}</p>
              </div>
              <button
                onClick={() => setLightbox(null)}
                className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-black"
                data-cursor="hover"
              >
                <FiX />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
