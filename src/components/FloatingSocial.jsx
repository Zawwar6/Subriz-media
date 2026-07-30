import { FiInstagram, FiFacebook, FiLinkedin } from "react-icons/fi";

const socials = [
  { icon: FiInstagram, href: "https://instagram.com", label: "Instagram" },
  { icon: FiFacebook, href: "https://facebook.com", label: "Facebook" },
  { icon: FiLinkedin, href: "https://linkedin.com", label: "LinkedIn" },
];

export default function FloatingSocial() {
  return (
    <div className="fixed bottom-8 right-6 z-40 hidden flex-col items-center gap-4 lg:flex">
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
            className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/80 text-black/60 shadow-md backdrop-blur-md transition-all hover:-translate-y-1 hover:border-[#FFD400] hover:text-black"
          >
            <Icon size={16} />
          </a>
        );
      })}
      <div className="h-14 w-px bg-black/10" />
    </div>
  );
}
