import { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  FaEnvelope,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";
import profile from "@/data/profile";
import SectionTitle from "@/component/ui/SectionTitle";
import RevealCard from "@/component/ui/RevealCard";
import GlowCard from "@/component/ui/GlowCard";
import SocialLinks from "@/component/ui/SocialLinks";
import Button from "@/component/ui/Button";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate({ name, email, message }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(email.trim()))
    errors.email = "Please enter a valid email address.";
  if (message.trim().length < 10)
    errors.message = "Message must be at least 10 characters.";
  return errors;
}

function InfoCard({ icon: Icon, label, value, href }) {
  const body = (
    <GlowCard className="p-4">
      <div className="flex items-center gap-4">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-violet/15 text-xl text-magenta">
          <Icon aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-wider text-muted">{label}</p>
          <p className="truncate font-medium">{value}</p>
        </div>
      </div>
    </GlowCard>
  );

  if (!href) return body;
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className="block"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {body}
    </a>
  );
}

const inputClass =
  "w-full rounded-xl border border-white/15 bg-ink/90 px-4 py-3 text-snow placeholder:text-muted/70 transition-colors focus:border-magenta focus:outline-none";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    company: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error | config

  const whatsappUrl = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(
    profile.whatsappMessage,
  )}`;

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;

    // Honeypot: real users never fill this hidden field
    if (form.company) {
      setStatus("success");
      return;
    }

    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("config");
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          time: new Date().toLocaleString("en-GB", {
            timeZone: "Asia/Dhaka",
            dateStyle: "medium",
            timeStyle: "short",
          }),
        },
        { publicKey },
      );
      setStatus("success");
      setForm({ name: "", email: "", message: "", company: "" });
    } catch (error) {
      console.error("EmailJS Error:", error);
      console.error("Error Status:", error.status);
      console.error("Error Text:", error.text);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section scroll-mt-16">
      <SectionTitle {...profile.sections.contact} />

      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Left: contact info */}
        <RevealCard direction="left" className="space-y-4">
          <p className="text-muted">{profile.contactIntro}</p>

          <InfoCard
            icon={FaEnvelope}
            label="Email"
            value={profile.email}
            href={`mailto:${profile.email}`}
          />
          <InfoCard
            icon={FaWhatsapp}
            label="WhatsApp"
            value={`+${profile.whatsapp}`}
            href={whatsappUrl}
          />
          <InfoCard
            icon={FaMapMarkerAlt}
            label="Location"
            value={profile.location}
          />

          <div className="pt-2">
            <Button href={whatsappUrl} icon={FaWhatsapp} variant="ghost">
              Chat on WhatsApp
            </Button>
          </div>

          <SocialLinks socials={profile.socials} className="pt-2" />
        </RevealCard>

        {/* Right: form */}
        <RevealCard direction="right" delay={0.1}>
          <GlowCard className="p-6 sm:p-8">
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={inputClass}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1 text-sm text-magenta">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={onChange}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={inputClass}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1 text-sm text-magenta">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={onChange}
                  placeholder="Tell me about your project..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "message-error" : undefined
                  }
                  className={`${inputClass} resize-y`}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1 text-sm text-magenta">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Honeypot (hidden from people) */}
              <div
                className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
                aria-hidden="true"
              >
                <label htmlFor="company">Company</label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.company}
                  onChange={onChange}
                />
              </div>

              <Button
                type="submit"
                icon={FaPaperPlane}
                className="w-full sm:w-auto"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending..." : "Send Message"}
              </Button>

              <div
                role="status"
                aria-live="polite"
                className="min-h-[1.5rem] text-sm"
              >
                {status === "success" && (
                  <p className="text-electric">
                    Thank you! Your message was sent. I will reply soon.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-magenta">
                    Something went wrong. Please try again or use WhatsApp.
                  </p>
                )}
                {status === "config" && (
                  <p className="text-magenta">
                    Email service is not configured yet. Please use WhatsApp for
                    now.
                  </p>
                )}
              </div>
            </form>
          </GlowCard>
        </RevealCard>
      </div>
    </section>
  );
}