import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaDownload, FaBars, FaTimes } from "react-icons/fa";
import profile from "@/data/profile";
import Button from "@/component/ui/Button";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  // Blur background after scrolling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    const sections = profile.navLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const goTo = (e, id) => {
    e.preventDefault();
    // Unlock page scroll first, otherwise scrolling is blocked on mobile
    document.body.style.overflow = "";
    setOpen(false);
    // Wait one frame so the layout settles after the menu closes
    requestAnimationFrame(() => {
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-white/10 bg-ink/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => goTo(e, "home")}
          className="font-mono text-lg font-bold text-gradient drop-shadow-neon-violet"
        >
          <img className="w-16" src="/shahadat-logo.png" alt="logo" />
        </a>

        {/* Desktop menu */}
        <ul className="hidden items-center gap-1 lg:flex">
          {profile.navLinks.map((link) => {
            const isActive = active === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => goTo(e, link.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                    isActive ? "text-white" : "text-muted hover:text-snow"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-violet/25 shadow-neon-violet"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <Button
            href={profile.cvFile}
            download={profile.cvFileName}
            size="sm"
            icon={FaDownload}
            className="hidden sm:inline-flex"
          >
            Download CV
          </Button>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-lg lg:hidden"
          >
            {open ? (
              <FaTimes aria-hidden="true" />
            ) : (
              <FaBars aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-4 pb-6 pt-2">
              {profile.navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => goTo(e, link.id)}
                    className={`block rounded-xl px-4 py-3 font-medium ${
                      active === link.id
                        ? "bg-violet/25 text-white"
                        : "text-muted hover:bg-white/5 hover:text-snow"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-3">
                <Button
                  href={profile.cvFile}
                  download={profile.cvFileName}
                  icon={FaDownload}
                  className="w-full"
                >
                  Download CV
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
