import { FiInstagram, FiFacebook, FiLinkedin, FiMessageCircle } from "react-icons/fi";
import { navLinks, services } from "../utils/content";

const socials = [
  { icon: FiInstagram, href: "https://instagram.com", label: "Instagram" },
  { icon: FiFacebook, href: "https://facebook.com", label: "Facebook" },
  { icon: FiLinkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: FiMessageCircle, href: "https://wa.me/10000000000", label: "WhatsApp" },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#050505] px-6 pt-20 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-16 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-2xl font-semibold">
              SUBRIZ<span className="text-[#FFD400]">.</span>
            </p>
            <p className="mt-4 max-w-xs text-sm text-white/50">
              A premium creative and performance agency for brands that refuse
              to be ordinary.
            </p>
          </div>

          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-white/40">
              Quick Links
            </p>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} data-cursor="hover" className="text-sm text-white/60 transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-white/40">
              Services
            </p>
            <ul className="space-y-3">
              {services.slice(0, 5).map((s) => (
                <li key={s.title} className="text-sm text-white/60">
                  {s.title}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-white/40">
              Contact
            </p>
            <ul className="space-y-3 text-sm text-white/60">
              <li>hello@subrizmedia.com</li>
              <li>+1 (000) 000-0000</li>
              <li>Remote &amp; On-Location</li>
            </ul>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    data-cursor="hover"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-[#FFD400] hover:text-[#FFD400]"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 py-8 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Subriz Media Production. All rights reserved.</p>
          <p>Designed &amp; built with intent.</p>
        </div>
      </div>
    </footer>
  );
}
