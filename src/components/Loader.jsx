import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 1800;

    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          setTimeout(onFinish, 700);
        }, 250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-black text-white"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-display text-3xl sm:text-4xl tracking-tight"
          >
            SUBRIZ<span className="text-[#FFD400]">.</span>
          </motion.div>

          <div className="mt-8 h-[2px] w-56 overflow-hidden bg-white/10">
            <motion.div
              className="h-full bg-[#FFD400]"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-4 font-body text-xs tracking-[0.3em] text-white/40">
            {String(progress).padStart(2, "0")}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
