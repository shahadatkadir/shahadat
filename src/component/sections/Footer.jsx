import { FaArrowUp, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import profile from "@/data/profile";
import SocialLinks from "@/component/ui/SocialLinks";

export default function Footer() {
  const year = new Date().getFullYear();

  const goTo = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative mt-10 border-t border-white/10 bg-ink/80 backdrop-blur-md">
      {/* Neon top line */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-neon-gradient opacity-80"
      />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        {/* Brand */}
        <div>
          <a
            href="#home"
            onClick={(e) => goTo(e, "home")}
            className="font-mono text-xl font-bold text-gradient drop-shadow-neon-violet"
          >
            <img className="w-16" src="/public/shahadat-logo.png" alt="" />
          </a>
          <p className="mt-3 max-w-xs text-sm text-muted">{profile.heroIntro}</p>
          <SocialLinks socials={profile.socials} className="mt-5" />
        </div>

        {/* Quick links */}
        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-snow">
            Quick Links
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {profile.navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => goTo(e, link.id)}
                  className="text-muted transition-colors hover:text-magenta"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-snow">
            Get in Touch
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li className="flex items-center gap-3">
              <FaEnvelope aria-hidden="true" className="shrink-0 text-magenta" />
              <a href={`mailto:${profile.email}`} className="break-all hover:text-snow">
                {profile.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <FaMapMarkerAlt aria-hidden="true" className="shrink-0 text-magenta" />
              <span>{profile.location}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-5 text-sm text-muted sm:flex-row sm:px-6">
          <p>
            &copy; {year} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono text-xs">{profile.footerText}</p>
          <button
            type="button"
            onClick={toTop}
            aria-label="Back to top"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-snow transition-all hover:-translate-y-1 hover:border-magenta hover:text-magenta hover:shadow-neon-magenta"
          >
            <FaArrowUp aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}