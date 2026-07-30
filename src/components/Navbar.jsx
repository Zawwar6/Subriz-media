import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import { navLinks } from "../utils/content";
import useMagnetic from "../hooks/useMagnetic";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const magneticRef = useMagnetic(0.25);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      const max = document.body.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (y / max) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="fixed top-0 left-0 z-[60] h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-[#FFD400] transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <header
        className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
          scrolled ? "py-3" : "py-6"
        }`}
      >
        <nav
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-6 transition-all duration-500 sm:px-8 ${
            scrolled ? "glass py-3 shadow-[0_8px_30px_rgba(0,0,0,0.06)]" : "py-2"
          }`}
        >
          <a href="#" className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
            SUBRIZ<span className="text-[#FFD400]">.</span>
          </a>

          <ul className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  data-cursor="hover"
                  className={`relative text-sm font-medium tracking-wide transition-colors ${
                    active === link.href ? "text-black" : "text-black/50 hover:text-black"
                  }`}
                >
                  {link.label}
                  {active === link.href && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 h-[2px] w-full bg-[#FFD400]"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <a
            ref={magneticRef}
            href="#contact"
            data-cursor="hover"
            className="hidden rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#FFD400] hover:text-black lg:inline-block"
          >
            Start Your Project
          </a>

          <button
            className="lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            data-cursor="hover"
          >
            <FiMenu size={26} />
          </button>
        </nav>
      </header>

      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[70] flex flex-col bg-black text-white lg:hidden"
        >
          <div className="flex items-center justify-between px-6 py-6">
            <span className="font-display text-xl">SUBRIZ<span className="text-[#FFD400]">.</span></span>
            <button onClick={() => setOpen(false)} aria-label="Close menu">
              <FiX size={28} />
            </button>
          </div>
          <ul className="flex flex-1 flex-col items-start justify-center gap-6 px-8">
            {navLinks.map((link, i) => (
              <motion.li
                key={link.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i }}
              >
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-4xl font-semibold"
                >
                  {link.label}
                </a>
              </motion.li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="m-8 rounded-full bg-[#FFD400] px-6 py-4 text-center font-semibold text-black"
          >
            Start Your Project
          </a>
        </motion.div>
      )}
    </>
  );
}
