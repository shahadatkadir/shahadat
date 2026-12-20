import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedinIn,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaEnvelope,
  FaLink,
} from "react-icons/fa";

const icons = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  facebook: FaFacebookF,
  twitter: FaTwitter,
  instagram: FaInstagram,
  email: FaEnvelope,
};

export default function SocialLinks({ socials = [], className = "" }) {
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {socials.map(({ id, label, href }) => {
        const Icon = icons[id] ?? FaLink;
        const external = /^https?:\/\//.test(href);
        return (
          <li key={id}>
            <motion.a
              href={href}
              aria-label={label}
              title={label}
              onClick={(e) => href === "#" && e.preventDefault()}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              whileHover={{ y: -4, scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-lg text-snow transition-colors hover:border-magenta hover:text-magenta hover:shadow-neon-magenta"
            >
              <Icon aria-hidden="true" />
            </motion.a>
          </li>
        );
      })}
    </ul>
  );
}