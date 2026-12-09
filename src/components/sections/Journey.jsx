import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { experiences, sectionCopy } from "@/lib/data";
import AccentHeading from "@/components/ui/AccentHeading";

const copy = sectionCopy.journey;

const Journey = () => (
  <motion.section
    id="journey"
    aria-labelledby="journey-heading"
    // on-surface-2 swaps in a slightly deeper ember so small text keeps AA
    className="on-surface-2 bg-surface-2 text-foreground"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-100px" }}
    variants={staggerContainer}
  >
    <div className="mx-auto flex max-w-[1400px] flex-col gap-12 px-5 py-[120px] sm:px-10">
      <motion.header variants={fadeInUp} className="flex flex-col gap-[18px]">
        <p className="label-mono m-0 text-muted-foreground">{copy.eyebrow}</p>
        <AccentHeading id="journey-heading" parts={copy.heading} />
      </motion.header>

      <ol className="m-0 list-none border-t border-border p-0">
        {experiences.map((exp) => (
          <motion.li
            key={exp.role + exp.company}
            variants={fadeInUp}
            className="flex flex-wrap gap-x-12 gap-y-4 border-b border-border py-8"
          >
            <span className="flex-[0_0_220px] font-editorial text-lg italic text-muted-foreground">
              {exp.year}
            </span>
            <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-2.5">
              <h3 className="m-0 font-condensed text-[28px] font-normal uppercase leading-[1.1] tracking-[-0.045em]">
                {exp.role}
              </h3>
              <p className="m-0 text-[15px] text-ember">{exp.company}</p>
              <p className="m-0 max-w-[640px] text-[15px] leading-[1.65] text-body">
                {exp.highlight}
              </p>
            </div>
            <ul className="m-0 flex flex-[0_1_340px] list-none flex-wrap content-start gap-1.5 p-0 text-xs">
              {exp.tags.map((tag) => (
                <li key={tag} className="border border-foreground/25 px-2.5 py-1 text-foreground">
                  {tag}
                </li>
              ))}
            </ul>
          </motion.li>
        ))}
      </ol>
    </div>
  </motion.section>
);

export default Journey;
