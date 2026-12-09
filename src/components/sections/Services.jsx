import { motion } from "framer-motion";
import { Code, Palette, Smartphone, Globe, ArrowUpRight } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { services, sectionCopy } from "@/lib/data";
import AccentHeading from "@/components/ui/AccentHeading";

const copy = sectionCopy.services;
const iconMap = { Code, Palette, Smartphone, Globe };

const ServiceCell = ({ service }) => {
  const Icon = iconMap[service.icon] || Code;
  return (
    <motion.li
      variants={fadeInUp}
      className="group flex flex-col border-b border-r border-border bg-background p-6 transition-colors duration-300 ease-editorial hover:bg-card-hover md:p-8"
    >
      <div className="mb-12 flex items-center justify-between">
        <span className="label-mono text-muted-foreground">{service.number}</span>
        <Icon
          size={20}
          strokeWidth={1.25}
          aria-hidden="true"
          className="text-muted-foreground transition-colors duration-300 group-hover:text-ember"
        />
      </div>
      <h3 className="mb-4 font-condensed text-2xl font-normal uppercase leading-[1.05] tracking-[-0.04em] text-foreground transition-colors duration-300 group-hover:text-ember">
        {service.title}
      </h3>
      <p className="mb-8 text-[15px] leading-relaxed text-body">{service.description}</p>
      <a
        href="#contact"
        className="link-underline label-mono mt-auto inline-flex min-h-11 items-center gap-1.5 self-start text-foreground"
      >
        {copy.learnMore}
        <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
      </a>
    </motion.li>
  );
};

const Services = () => (
  <motion.section
    id="services"
    aria-labelledby="services-heading"
    className="border-t border-border py-[120px]"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-100px" }}
    variants={staggerContainer}
  >
    <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
      <motion.header variants={fadeInUp} className="mb-12 flex flex-col gap-[18px]">
        <p className="label-mono m-0 text-muted-foreground">{copy.eyebrow}</p>
        <AccentHeading id="services-heading" parts={copy.heading} />
      </motion.header>

      <ul className="grid grid-cols-1 border-l border-t border-border sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <ServiceCell key={service.number} service={service} />
        ))}
      </ul>
    </div>
  </motion.section>
);

export default Services;
