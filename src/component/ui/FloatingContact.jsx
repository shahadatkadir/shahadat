import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaRobot, FaTelegramPlane, FaTimes, FaWhatsapp } from "react-icons/fa";
import profile from "@/data/profile";
import ChatWidget from "./ChatWidget";

const base =
  "grid h-12 w-12 place-items-center rounded-full border text-xl text-white shadow-lg transition-shadow sm:h-14 sm:w-14 sm:text-2xl";

export default function FloatingContact() {
  const [chatOpen, setChatOpen] = useState(false);

  const whatsappUrl = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(
    profile.whatsappMessage
  )}`;
  const telegramUrl = `https://t.me/${profile.telegram}`;

  return (
    <>
      <AnimatePresence>
        {chatOpen && <ChatWidget onClose={() => setChatOpen(false)} />}
      </AnimatePresence>

      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-center gap-3">
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="WhatsApp"
          whileHover={{ scale: 1.1, y: -3 }}
          whileTap={{ scale: 0.95 }}
          className={`${base} border-green-400/50 bg-green-500 hover:shadow-[0_0_22px_rgb(34_197_94/0.7)]`}
        >
          <FaWhatsapp aria-hidden="true" />
        </motion.a>

        <motion.a
          href={telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message on Telegram"
          title="Telegram"
          whileHover={{ scale: 1.1, y: -3 }}
          whileTap={{ scale: 0.95 }}
          className={`${base} border-sky-300/50 bg-sky-500 hover:shadow-[0_0_22px_rgb(14_165_233/0.7)]`}
        >
          <FaTelegramPlane aria-hidden="true" />
        </motion.a>

        <motion.button
          type="button"
          onClick={() => setChatOpen((v) => !v)}
          aria-label={chatOpen ? "Close AI assistant" : "Open AI assistant"}
          aria-expanded={chatOpen}
          title="AI Assistant"
          whileHover={{ scale: 1.1, y: -3 }}
          whileTap={{ scale: 0.95 }}
          className={`${base} relative border-white/20 bg-neon-gradient shadow-neon-magenta`}
        >
          {!chatOpen && (
            <span
              aria-hidden="true"
              className="absolute inset-0 -z-10 animate-ping rounded-full bg-magenta/50"
            />
          )}
          {chatOpen ? <FaTimes aria-hidden="true" /> : <FaRobot aria-hidden="true" />}
        </motion.button>
      </div>
    </>
  );
}