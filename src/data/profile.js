// All personal content lives here. Edit freely.
const profile = {
  name: "Md Shahadat Ali",
  logoText: "<Shahadat/>",
  role: "Full-Stack Web Developer",
  location: "Rajshahi, Bangladesh",

  // Hero
  typingRoles: [
    "Frontend Developer",
    "Backend Developer",
    "Full-Stack Developer",
    "Laravel Developer",
    "React Developer",
    "CSS&Tailwindcss Expert",
    "Problem Solver",
  ],
  heroGreeting: "Hello, I'm",
  heroWelcome: "Welcome to my portfolio",
  heroIntro:
    "I build modern, responsive, and user-friendly web interfaces using React and Tailwind CSS. I also work with PHP, Laravel, and MySQL to develop functional web applications.",
  heroCtaPrimary: { label: "View Projects", href: "#projects" },
  heroCtaSecondary: { label: "Contact Me", href: "#contact" },

  // About
  bio: "I am a Full-Stack Web Developer from Rajshahi, Bangladesh. I work with HTML, CSS, JavaScript, Tailwind CSS, Sass, PHP, Laravel, Python and MySQL. I am strong in problem solving and love creating advanced, expert-level CSS and smooth animations.",
  photo: "profile.jpg",
  aboutHighlights: [
    { label: "Location", value: "Rajshahi, Bangladesh" },
    { label: "Focus", value: "Laravel + Advanced CSS" },
    { label: "Stack", value: "PHP, JS, Python, MySQL" },
  ],
  // 3D blocks orbiting the hero photo (label, glow color)
  heroTech: [
    { label: "PHP", color: "#8b2cff" },
    { label: "Laravel", color: "#ff2bd6" },
    { label: "MySQL", color: "#2d6bff" },
    { label: "React", color: "#6a5cff" },
    { label: "JS", color: "#ff5ce8" },
  ],
  aboutCards: [
    {
      id: "experience",
      title: "Experience",
      text: "Replace this with your work or freelance experience. Mention what you built and the technologies you used.",
    },
    {
      id: "skills",
      title: "What I Do",
      text: "I build full-stack web apps with Laravel and MySQL, and craft advanced CSS interfaces with smooth animations.",
    },
    {
      id: "awards",
      title: "Awards",
      text: "Replace this with your awards, certificates or competition results.",
    },
  ],
  stats: [
    { label: "Projects", value: 12, suffix: "+" },
    { label: "Technologies", value: 11, suffix: "" },
    { label: "Years Experience", value: 3, suffix: "+" },
    { label: "Awards", value: 2, suffix: "" },
  ],

  // Contact
  email: "shahadathahsan31300@email.com",
  whatsapp: "8801731958624",
  // Telegram username without @ (example: "shahadat_dev")
  telegram: "SH0SK",
  chatbot: {
    title: "AI Assistant",
    subtitle: "Ask about skills, projects or hiring",
    greeting:
      "Hi! I am Shahadat's AI assistant. Ask me about his skills, projects, pricing or how to hire him.",
    placeholder: "Type your question...",
  },
  whatsappMessage:
    "Hello Shahadat, I saw your portfolio and would like to talk.",
  contactIntro:
    "Send me a message by email or WhatsApp. I usually reply within 24 hours.",
  cvFile: "/public/shahadatCV.pdf",
  cvFileName: "ShahadatCV.pdf",
  socials: [
    { id: "github", label: "GitHub", href: "https://github.com/shahadatkadir" },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/shahadatkadirk",
    },
    {
      id: "email",
      label: "Email",
      href: "mailto:shahadathasan31300@gmail.com",
    },
  ],

  // Navbar (id must match the section id)
  navLinks: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "csslab", label: "CSS Lab" },
    { id: "projects", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ],

  // Section titles and subtitles
  sections: {
    about: {
      title: "About",
      subtitle: "A little about who I am and what I do.",
    },
    skills: {
      title: "Skills",
      subtitle: "Tools and technologies I work with every day.",
    },
    csslab: { title: "CSS_Lab", subtitle: "Live experiments in advanced CSS and Tailwind. Toggle code on any card." },
    projects: {
      title: "Projects",
      subtitle: "A selection of things I have built.",
    },
    education: { title: "Education", subtitle: "My learning journey so far." },
    contact: {
      title: "Contact",
      subtitle: "Have a project in mind? Let's talk.",
    },
  },

  footerText: "Designed & built by Md Shahadat Ali.",
};

export default profile;
