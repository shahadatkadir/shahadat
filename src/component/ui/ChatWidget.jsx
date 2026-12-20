
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaPaperPlane,
  FaRobot,
  FaTimes,
  FaQuestionCircle,
  FaChevronRight,
} from "react-icons/fa";
import profile from "@/data/profile";
import { faqs, findLocalAnswer } from "@/data/faq";

const MAX_LEN = 500;

export default function ChatWidget({ onClose }) {
  const [messages, setMessages] = useState([
    { role: "assistant", content: profile.chatbot.greeting },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showFaq, setShowFaq] = useState(true);

  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, loading]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        if (showFaq) {
          setShowFaq(false);
        } else {
          onClose();
        }
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, showFaq]);

  const add = (msg) => {
    setMessages((m) => [...m, msg]);
  };

  // FAQ question handler
  const askFaq = (faq) => {
    if (loading) return;

    setMessages((m) => [
      ...m,
      { role: "user", content: faq.question },
      { role: "assistant", content: faq.answer },
    ]);

    setShowFaq(false);
  };

  // Custom message handler
  const send = async (e) => {
    e.preventDefault();

    const text = input.trim().slice(0, MAX_LEN);

    if (!text || loading) return;

    const next = [
      ...messages,
      { role: "user", content: text },
    ];

    setMessages(next);
    setInput("");
    setLoading(true);
    setShowFaq(false);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: next.slice(-8),
        }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json();

      if (!data.reply) throw new Error("Empty reply");

      add({
        role: "assistant",
        content: data.reply,
      });
    } catch {
      add({
        role: "assistant",
        content: findLocalAnswer(text),
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      role="dialog"
      aria-label={profile.chatbot.title}
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 24, scale: 0.96 }}
      transition={{ duration: 0.22 }}
      className="fixed bottom-24 right-4 z-50 flex h-[32rem] max-h-[75vh] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-white/15 bg-ink/95 shadow-neon-violet backdrop-blur-xl sm:w-96"
    >
      {/* Header */}
      <div className="relative z-30 flex shrink-0 items-center gap-3 border-b border-white/10 bg-violet/10 px-4 py-3">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-neon-gradient text-white shadow-[0_0_18px_rgba(190,40,255,0.5)]">
          <FaRobot aria-hidden="true" />
        </span>

        <div className="min-w-0 flex-1">
          <p className="font-semibold leading-tight text-white">
            {profile.chatbot.title}
          </p>
          <p className="truncate text-xs text-muted">
            {profile.chatbot.subtitle}
          </p>
        </div>

        {/* Animated FAQ Button */}
        <motion.button
          type="button"
          onClick={() => setShowFaq((prev) => !prev)}
          aria-label="Toggle FAQ questions"
          aria-expanded={showFaq}
          title="Frequently Asked Questions"
          animate={{
            scale: [1, 1.12, 1],
            boxShadow: [
              "0 0 5px rgba(217,70,239,0.25)",
              "0 0 19px rgba(217,70,239,0.75)",
              "0 0 5px rgba(217,70,239,0.25)",
            ],
            backgroundColor: [
              "rgba(139,92,246,0.12)",
              "rgba(217,70,239,0.28)",
              "rgba(139,92,246,0.12)",
            ],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{ scale: 1.18 }}
          whileTap={{ scale: 0.9 }}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-magenta/40 text-magenta"
        >
          <FaQuestionCircle
            aria-hidden="true"
            className="text-lg"
          />
        </motion.button>

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted transition-all hover:bg-white/10 hover:text-white"
        >
          <FaTimes aria-hidden="true" />
        </button>
      </div>

      {/* Chat Messages */}
      <div
        role="log"
        aria-live="polite"
        className="relative z-0 flex-1 space-y-3 overflow-y-auto px-4 py-4"
      >
        {messages.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.25 }}
            className={`flex ${
              m.role === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            <motion.p
              whileHover={{ y: -2 }}
              className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-[0_5px_15px_rgba(0,0,0,0.18)] ${
                m.role === "user"
                  ? "rounded-br-sm bg-neon-gradient text-white"
                  : "rounded-bl-sm border border-white/10 bg-white/[0.06] text-snow"
              }`}
            >
              {m.content}
            </motion.p>
          </motion.div>
        ))}

        {/* Typing Animation */}
        {loading && (
          <div
            className="flex justify-start"
            aria-label="Assistant is typing"
          >
            <div className="flex gap-1 rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.06] px-4 py-3">
              {[0, 1, 2].map((d) => (
                <span
                  key={d}
                  className="h-2 w-2 animate-bounce rounded-full bg-magenta"
                  style={{
                    animationDelay: `${d * 0.15}s`,
                  }}
                />
              ))}
            </div>
          </div>
        )}

        <div ref={endRef} />
      </div>

      {/* FAQ Side Drawer */}
      <AnimatePresence>
        {showFaq && (
          <motion.aside
            initial={{ x: "105%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "105%", opacity: 0 }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
            }}
            aria-label="Frequently Asked Questions"
            className="absolute right-0 top-[4.5rem] z-20 flex w-[88%] max-w-[21rem] flex-col overflow-hidden rounded-l-2xl border border-violet/40 border-r-0 bg-[#10091F]/95 shadow-[-12px_0_35px_rgba(139,30,255,0.22)] backdrop-blur-2xl"
            style={{ bottom: "4.5rem" }}
          >
            {/* Drawer Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-white/10 bg-violet/10 px-4 py-3">
              <div>
                <p className="text-sm font-bold text-white">
                  Frequently Asked Questions
                </p>
                <p className="mt-1 text-[10px] text-muted">
                  Select a question to get an answer
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowFaq(false)}
                aria-label="Close FAQ panel"
                className="grid h-8 w-8 place-items-center rounded-full text-muted transition-colors hover:bg-white/10 hover:text-magenta"
              >
                <FaTimes />
              </button>
            </div>

            {/* FAQ List */}
            <div className="flex-1 space-y-2 overflow-y-auto p-3">
              {faqs.map((f, index) => (
                <motion.button
                  key={f.id}
                  type="button"
                  onClick={() => askFaq(f)}
                  disabled={loading}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: index * 0.045,
                    duration: 0.2,
                  }}
                  whileHover={{
                    x: -4,
                    y: -2,
                    scale: 1.015,
                  }}
                  whileTap={{ scale: 0.97 }}
                  className="group flex w-full items-center gap-2 rounded-xl border border-violet/40 bg-white/[0.025] px-3 py-3 text-left text-xs text-snow shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-all hover:border-magenta/80 hover:bg-magenta/10 hover:shadow-[0_0_15px_rgba(217,70,239,0.15)] disabled:opacity-40"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-violet/20 text-[10px] font-bold text-magenta transition-colors group-hover:bg-magenta group-hover:text-white">
                    {index + 1}
                  </span>

                  <span className="flex-1 font-medium leading-relaxed">
                    {f.question}
                  </span>

                  <FaChevronRight className="shrink-0 text-[10px] text-violet/70 transition-transform group-hover:translate-x-1 group-hover:text-magenta" />
                </motion.button>
              ))}
            </div>

            {/* Drawer Footer */}
            <div className="shrink-0 border-t border-white/10 px-3 py-2">
              <p className="text-center text-[10px] text-muted">
                Choose a question to continue the conversation
              </p>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Input */}
      <form
        onSubmit={send}
        className="relative z-30 flex shrink-0 items-center gap-2 border-t border-white/10 bg-ink/95 p-3"
      >
        <label htmlFor="chat-input" className="sr-only">
          Your question
        </label>

        <input
          id="chat-input"
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={MAX_LEN}
          placeholder={profile.chatbot.placeholder}
          autoComplete="off"
          className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm text-snow placeholder:text-muted/70 transition-all focus:border-magenta focus:shadow-[0_0_12px_rgba(217,70,239,0.15)] focus:outline-none"
        />

        <motion.button
          type="submit"
          disabled={loading || !input.trim()}
          aria-label="Send question"
          whileHover={{ scale: 1.08, y: -2 }}
          whileTap={{ scale: 0.92 }}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-neon-gradient text-white shadow-neon-violet transition-opacity disabled:opacity-40"
        >
          <FaPaperPlane aria-hidden="true" />
        </motion.button>
      </form>
    </motion.div>
  );
}
