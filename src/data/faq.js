// FAQ shown as quick-question chips. Edit answers with your real details.
// keywords are used for the offline fallback matching (English + Bangla words).
export const faqs = [
  {
    id: "services",
    question: "What services do you offer?",
    answer:
      "I build full-stack web applications with Laravel, PHP and MySQL, create modern responsive frontends with HTML, CSS, JavaScript and Tailwind, and design advanced CSS animations and interfaces.",
    keywords: ["service", "offer", "what do you do", "work", "সার্ভিস", "কি কাজ", "কাজ"],
  },
  {
    id: "tech",
    question: "Which technologies do you use?",
    answer:
      "Frontend: HTML5, CSS3, JavaScript, Tailwind CSS, Sass. Backend: PHP, Laravel, Python. Database: MySQL. I also work with REST APIs and Git/GitHub.",
    keywords: ["tech", "stack", "laravel", "php", "react", "python", "টেকনোলজি", "ল্যাঙ্গুয়েজ"],
  },
  {
    id: "price",
    question: "How much does a project cost?",
    answer:
      "The price depends on the size and features of the project. Please message me on WhatsApp or Telegram with your requirements and I will give you a clear quote.",
    keywords: ["price", "cost", "rate", "budget", "charge", "দাম", "খরচ", "টাকা", "বাজেট"],
  },
  {
    id: "time",
    question: "How long does a project take?",
    answer:
      "A simple website usually takes 1 to 2 weeks. A full-stack web application can take 3 to 8 weeks depending on the features. I will confirm the timeline after we discuss the details.",
    keywords: ["time", "long", "deadline", "delivery", "days", "weeks", "কতদিন", "সময়", "ডেলিভারি"],
  },
  {
    id: "hire",
    question: "How can I hire you?",
    answer:
      "Send me a message using the contact form, WhatsApp or Telegram. Tell me about your project and I will reply within 24 hours.",
    keywords: ["hire", "contact", "reach", "available", "freelance", "হায়ার", "যোগাযোগ", "কাজ করাতে"],
  },
  {
    id: "support",
    question: "Do you provide support after delivery?",
    answer:
      "Yes. I fix bugs related to my work after delivery and can help with updates or new features if needed.",
    keywords: ["support", "after", "maintenance", "bug", "সাপোর্ট", "মেইনটেন"],
  },
];

// Facts the AI may use. Keep it short and true. Edit freely.
export const assistantFacts = `
Owner: Md Shahadat Ali, Full-Stack Web Developer from Rajshahi, Bangladesh.
Skills: HTML5, CSS3 (expert), JavaScript, Tailwind CSS, Sass/SCSS, PHP, Laravel, Python, MySQL, REST API, Git and GitHub.
Strengths: problem solving, advanced expert-level CSS, smooth animations, Laravel backends.
Contact: contact form on this website, WhatsApp, Telegram. Replies within 24 hours.
`;

export const fallbackReply =
  "I am not sure about that one. Please message Shahadat directly on WhatsApp or Telegram and he will answer you personally.";

// Offline fallback: pick the FAQ whose keywords best match the text.
export function findLocalAnswer(text) {
  const t = text.toLowerCase();
  let best = null;
  let bestScore = 0;
  for (const f of faqs) {
    const score = f.keywords.reduce((n, k) => (t.includes(k.toLowerCase()) ? n + 1 : n), 0);
    if (score > bestScore) {
      best = f;
      bestScore = score;
    }
  }
  return best ? best.answer : fallbackReply;
}