import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig, sectionCopy } from "@/lib/data";
import AccentHeading from "@/components/ui/AccentHeading";

const copy = sectionCopy.contact;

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
      className="contact-sage"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={staggerContainer}
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-10 px-5 pb-12 pt-[120px] sm:px-10">
        <motion.p variants={fadeInUp} className="label-mono m-0">
          {copy.eyebrow}
        </motion.p>
        {/* Ember fails contrast on sage, so the accent word stays ink */}
        <motion.div variants={fadeInUp}>
          <AccentHeading
            id="contact-heading"
            parts={copy.heading}
            accentClassName="text-ink"
            className="text-[clamp(64px,11vw,176px)] leading-[0.9]"
          />
        </motion.div>

        {/* Email + socials */}
        <motion.div
          variants={fadeInUp}
          className="flex flex-wrap items-center justify-between gap-6 border-t border-ink/25 pt-7"
        >
          <a
            href={`mailto:${siteConfig.email}`}
            aria-label={`${copy.emailLabel}: ${siteConfig.email}`}
            className="group/mail inline-flex max-w-full items-center gap-3.5 border border-ink py-2 pl-[26px] pr-2 text-lg font-medium text-ink no-underline transition-colors duration-300 ease-editorial hover:bg-ink hover:text-[#ECE8E1] max-sm:text-[15px] max-sm:pl-4"
          >
            <span className="truncate">{siteConfig.email}</span>
            <span
              aria-hidden="true"
              className="flex size-[42px] shrink-0 items-center justify-center bg-ink text-[#ECE8E1] transition-colors duration-300 ease-editorial group-hover/mail:bg-[#ECE8E1] group-hover/mail:text-ink"
            >
              <ArrowRight size={16} strokeWidth={1.5} />
            </span>
          </a>
          <ul className="m-0 flex list-none flex-wrap gap-x-7 p-0 text-[15px] font-medium">
            {Object.keys(copy.socials).map((key) => (
              <li key={key}>
                <a
                  href={siteConfig.socials[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-ink"
                >
                  {copy.socials[key]}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

          {/* Form */}
          <motion.form
            variants={fadeInUp}
            className="flex max-w-3xl flex-col gap-6 pt-6"
            aria-labelledby="contact-form-title"
            onSubmit={handleSubmit}
          >
            <p id="contact-form-title" className="label-mono m-0">{copy.formTitle}</p>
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
    </motion.section>
  );
};

export default Contact;
