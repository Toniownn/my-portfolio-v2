import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { process, sectionCopy } from "@/lib/data";
import AccentHeading from "@/components/ui/AccentHeading";

const copy = sectionCopy.process;

const Process = () => (
  <motion.section
    id="process"
    aria-labelledby="process-heading"
    className="border-t border-border py-28 md:py-36"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-100px" }}
    variants={staggerContainer}
  >
    <div className="mx-auto max-w-7xl px-4 md:px-6">
      <motion.header variants={fadeInUp} className="mb-12 md:mb-16">
        <p className="label-mono mb-6 text-muted-foreground">{copy.eyebrow}</p>
        <AccentHeading id="process-heading" parts={copy.heading} />
      </motion.header>

      <ol className="grid grid-cols-1 border-l border-t border-border md:grid-cols-3">
        {process.map((step) => (
          <motion.li
            key={step.number}
            variants={fadeInUp}
            className="border-b border-r border-border p-6 md:p-8"
          >
            <span className="label-mono mb-12 block text-ember">{step.number}</span>
            <h3 className="mb-4 font-condensed text-2xl font-normal uppercase leading-[1.05] tracking-[-0.04em] text-foreground">
              {step.title}
            </h3>
            <p className="text-[15px] leading-relaxed text-body">{step.description}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  </motion.section>
);

export default Process;
