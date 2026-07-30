import {
  FiCamera,
  FiVideo,
  FiTarget,
  FiTrendingUp,
  FiUsers,
  FiFeather,
  FiEdit3,
  FiCompass,
} from "react-icons/fi";

export const stats = [
  { value: 250, suffix: "+", label: "Projects Delivered" },
  { value: 120, suffix: "+", label: "Happy Clients" },
  { value: 10, suffix: "M+", label: "Ad Reach" },
  { value: 5, suffix: "+", label: "Years Experience" },
];

export const services = [
  {
    icon: FiCamera,
    title: "Product Photography",
    desc: "Studio-grade imagery engineered to stop the scroll and sell the story behind your product.",
  },
  {
    icon: FiVideo,
    title: "Commercial Videography",
    desc: "Cinematic films and social-first video built for retention, not just runtime.",
  },
  {
    icon: FiTarget,
    title: "Meta Ads",
    desc: "Performance creative and media buying that turns attention into measurable revenue.",
  },
  {
    icon: FiTrendingUp,
    title: "Google Ads",
    desc: "Full-funnel search and shopping campaigns built on intent, not guesswork.",
  },
  {
    icon: FiUsers,
    title: "Social Media Management",
    desc: "Editorial calendars, community growth and platform-native storytelling, handled end to end.",
  },
  {
    icon: FiFeather,
    title: "Brand Identity",
    desc: "Logos, systems and guidelines that give your brand a voice worth remembering.",
  },
  {
    icon: FiEdit3,
    title: "Content Creation",
    desc: "High-output content engines — reels, ads, campaigns — built to move at platform speed.",
  },
  {
    icon: FiCompass,
    title: "Creative Strategy",
    desc: "The thinking behind the work: positioning, messaging and campaign architecture.",
  },
];

export const reasons = [
  {
    title: "Creative First",
    desc: "Every strategy starts with an idea worth stopping for.",
  },
  {
    title: "Performance Driven",
    desc: "Beautiful work is only good work if it converts.",
  },
  {
    title: "Data-Based Decisions",
    desc: "We test, measure and iterate — instinct backed by numbers.",
  },
  {
    title: "Fast Delivery",
    desc: "Momentum matters. We move at the speed of your market.",
  },
  {
    title: "ROI Focused",
    desc: "Every dollar spent is accountable to a result.",
  },
  {
    title: "Experienced Team",
    desc: "Specialists across photography, film, ads and brand — under one roof.",
  },
];

export const portfolioItems = [
  { id: 1, title: "Aurel Skincare — Product Series", category: "Photography", img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1200&auto=format&fit=crop" },
  { id: 2, title: "Nordic Coffee Co. — Brand Film", category: "Videos", img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop" },
  { id: 3, title: "Velocity Sneakers — Meta Campaign", category: "Ads", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop" },
  { id: 4, title: "Lumen Studio — Identity System", category: "Branding", img: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=1200&auto=format&fit=crop" },
  { id: 5, title: "Onyx Watches — Hero Shoot", category: "Photography", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop" },
  { id: 6, title: "Fable & Co — Launch Film", category: "Videos", img: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop" },
  { id: 7, title: "Halo Beauty — Performance Ads", category: "Ads", img: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=1200&auto=format&fit=crop" },
  { id: 8, title: "Root & Branch — Visual Identity", category: "Branding", img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1200&auto=format&fit=crop" },
];

export const processSteps = [
  { title: "Discovery", desc: "We dig into your brand, market and goals before a single frame is shot." },
  { title: "Planning", desc: "Strategy, storyboards and campaign architecture, mapped end to end." },
  { title: "Shoot", desc: "Photography and film production, directed with precision." },
  { title: "Editing", desc: "Color, cut and craft — where the story really comes together." },
  { title: "Launch", desc: "Deployed across the right channels, at the right moment." },
  { title: "Growth", desc: "Continuous optimization, reporting and scaling of what works." },
];

export const testimonials = [
  {
    name: "Amara Hassan",
    role: "Founder, Aurel Skincare",
    quote: "Subriz didn't just shoot our products — they gave our brand a completely new visual language. Sales followed within weeks.",
    rating: 5,
  },
  {
    name: "Daniel Reyes",
    role: "CMO, Velocity Sneakers",
    quote: "The performance creative from this team consistently outperforms every other agency we've worked with. ROAS speaks for itself.",
    rating: 5,
  },
  {
    name: "Priya Nandan",
    role: "CEO, Nordic Coffee Co.",
    quote: "Cinematic, sharp, and genuinely strategic. Every deliverable feels like it belongs on a much bigger budget.",
    rating: 5,
  },
  {
    name: "James Okafor",
    role: "Marketing Director, Lumen Studio",
    quote: "From identity to ads, Subriz built a system our whole team now builds around. Best creative partner we've had.",
    rating: 5,
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];
