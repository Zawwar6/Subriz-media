import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const ringPos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let mouse = { x: ringPos.x, y: ringPos.y };

    const move = (e) => {
      mouse = { x: e.clientX, y: e.clientY };
      gsap.set(dot, { x: mouse.x, y: mouse.y });
    };

    const ticker = gsap.ticker.add(() => {
      ringPos.x += (mouse.x - ringPos.x) * 0.18;
      ringPos.y += (mouse.y - ringPos.y) * 0.18;
      gsap.set(ring, { x: ringPos.x, y: ringPos.y });
    });

    const isInteractive = (el) =>
      el.closest("a, button, [data-cursor='hover'], input, textarea");
    const isDark = (el) => el.closest("[data-cursor='dark']");

    const over = (e) => {
      if (isInteractive(e.target)) ring.classList.add("cursor-hover");
      if (isDark(e.target)) ring.classList.add("cursor-dark");
    };
    const out = (e) => {
      if (isInteractive(e.target)) ring.classList.remove("cursor-hover");
      if (isDark(e.target)) ring.classList.remove("cursor-dark");
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", over);
    document.addEventListener("mouseout", out);

    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseout", out);
      gsap.ticker.remove(ticker);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot hidden lg:block" />
      <div ref={ringRef} className="cursor-ring hidden lg:block" />
    </>
  );
}
