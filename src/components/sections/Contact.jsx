import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { Mail, ArrowUpRight } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig, sectionCopy } from "@/lib/data";
import AccentHeading from "@/components/ui/AccentHeading";

const copy = sectionCopy.contact;

const socialIcons = {
  github:
    "M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z",
  linkedin:
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  twitter:
    "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
};

// Square, 1px ink border; overrides the shadcn defaults for the sage panel
const fieldClass =
  "rounded-none border-ink/40 bg-transparent dark:bg-transparent text-ink text-base placeholder:text-ink/60 focus-visible:border-ink focus-visible:ring-2 focus-visible:ring-ink";

const fields = [
  { name: "name", type: "text", autoComplete: "name" },
  { name: "email", type: "email", autoComplete: "email" },
  { name: "subject", type: "text", autoComplete: "off" },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(null);

    emailjs
      .send(
        "service_mo88jdb",
        "template_jemri4l",
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        "sz4YUbEzRDcgIzbfX"
      )
      .then(
        () => {
          setSuccess(true);
          setFormData({ name: "", email: "", subject: "", message: "" });
          setLoading(false);
        },
        () => {
          setSuccess(false);
          setLoading(false);
        }
      );
  };

  return (
    <motion.section
      id="contact"
      aria-labelledby="contact-heading"
      className="contact-sage py-28 md:py-36"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={staggerContainer}
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <motion.header variants={fadeInUp} className="mb-16 md:mb-20">
          <p className="label-mono mb-6">{copy.eyebrow}</p>
          {/* Ember fails contrast on sage, so the accent word stays ink */}
          <AccentHeading
            id="contact-heading"
            parts={copy.heading}
            accentClassName="text-ink"
            className="text-[clamp(3rem,9vw,8.5rem)] leading-[0.9]"
          />
        </motion.header>

        <div className="grid grid-cols-1 gap-14 border-t border-border pt-12 lg:grid-cols-12 lg:gap-16">
          {/* Email + socials */}
          <motion.div variants={fadeInUp} className="lg:col-span-5">
            <p className="label-mono mb-4">{copy.emailLabel}</p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="group/mail inline-flex max-w-full items-center gap-4 border border-ink p-1 pl-4 text-ink transition-colors duration-300 ease-editorial hover:bg-ink hover:text-sage"
            >
              <span className="truncate text-[15px] sm:text-base">{siteConfig.email}</span>
              <span
                aria-hidden="true"
                className="flex size-[34px] shrink-0 items-center justify-center bg-ink text-sage transition-colors duration-300 ease-editorial group-hover/mail:bg-sage group-hover/mail:text-ink"
              >
                <Mail size={14} strokeWidth={1.5} />
              </span>
            </a>

            <p className="label-mono mb-4 mt-12">{copy.socialsLabel}</p>
            <ul className="flex gap-2">
              {Object.entries(socialIcons).map(([key, d]) => (
                <li key={key}>
                  <a
                    href={siteConfig.socials[key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={copy.socials[key]}
                    className="flex size-11 items-center justify-center border border-ink/40 text-ink transition-colors duration-300 ease-editorial hover:bg-ink hover:text-sage"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d={d} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Form */}
          <motion.form
            variants={fadeInUp}
            className="flex flex-col gap-6 lg:col-span-7"
            onSubmit={handleSubmit}
          >
            <div className="grid gap-6 sm:grid-cols-2">
              {fields.map((field) => (
                <div
                  key={field.name}
                  className={field.name === "subject" ? "sm:col-span-2" : ""}
                >
                  <label htmlFor={`contact-${field.name}`} className="label-mono mb-2 block">
                    {copy.form[field.name]}
                  </label>
                  <Input
                    id={`contact-${field.name}`}
                    type={field.type}
                    name={field.name}
                    autoComplete={field.autoComplete}
                    value={formData[field.name]}
                    onChange={handleChange}
                    required
                    className={`h-12 ${fieldClass}`}
                  />
                </div>
              ))}
            </div>
            <div>
              <label htmlFor="contact-message" className="label-mono mb-2 block">
                {copy.form.message}
              </label>
              <Textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className={`min-h-36 resize-none ${fieldClass}`}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="label-mono inline-flex min-h-12 items-center gap-3 self-start border border-ink bg-ink px-6 text-sage transition-colors duration-300 ease-editorial hover:bg-transparent hover:text-ink disabled:opacity-60"
            >
              {loading ? copy.form.sending : copy.form.send}
              <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
            </button>

            <p role="status" aria-live="polite" className="label-mono min-h-5">
              {success === true && copy.form.success}
              {success === false && copy.form.error}
            </p>
          </motion.form>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
