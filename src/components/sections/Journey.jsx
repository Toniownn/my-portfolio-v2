import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { experiences, sectionCopy } from "@/lib/data";
import AccentHeading from "@/components/ui/AccentHeading";

const copy = sectionCopy.journey;

const Journey = () => {
  return (
    <motion.section
      id="journey"
      aria-labelledby="journey-heading"
      // on-surface-2 swaps in a slightly deeper ember so small text keeps AA
      className="on-surface-2 border-t border-border bg-surface-2 py-28 text-foreground md:py-36"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={staggerContainer}
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <motion.header variants={fadeInUp} className="mb-14 md:mb-20">
          <p className="label-mono mb-6 text-muted-foreground">{copy.eyebrow}</p>
          <AccentHeading id="journey-heading" parts={copy.heading} className="text-foreground" />
        </motion.header>

        <ol className="border-t border-border">
          {experiences.map((exp) => {
            const [highlight, ...rest] = exp.bullets;
            return (
              <motion.li
                key={exp.role + exp.company}
                variants={fadeInUp}
                className="grid gap-4 border-b border-border py-10 md:grid-cols-12 md:gap-8"
              >
                <p className="font-editorial text-xl italic text-muted-foreground md:col-span-3">
                  {exp.year}
                </p>

                <div className="md:col-span-9">
                  <h3 className="font-condensed text-[clamp(22px,2.6vw,32px)] font-normal uppercase leading-[1.05] tracking-[-0.04em] text-foreground">
                    {exp.role}
                  </h3>
                  <p className="mt-2 text-[15px] text-ember">{exp.company}</p>

                  <p
                    className="mt-5 max-w-2xl text-[15px] leading-relaxed text-body [&_strong]:font-medium [&_strong]:text-foreground"
                    dangerouslySetInnerHTML={{ __html: highlight }}
                  />

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <li key={tag} className="chip">
                        {tag}
                      </li>
                    ))}
                  </ul>

                  {rest.length > 0 && (
                    <details className="group mt-5 max-w-2xl">
                      <summary className="label-mono inline-flex min-h-11 cursor-pointer list-none items-center gap-2 text-muted-foreground transition-colors hover:text-foreground [&::-webkit-details-marker]:hidden">
                        <Plus
                          size={12}
                          aria-hidden="true"
                          className="transition-transform duration-300 group-open:rotate-45"
                        />
                        {copy.moreLabel}
                      </summary>
                      <ul className="mt-2 space-y-2.5 border-l border-border pl-5">
                        {rest.map((bullet, i) => (
                          <li
                            key={i}
                            className="text-sm leading-relaxed text-body [&_strong]:font-medium [&_strong]:text-foreground"
                            dangerouslySetInnerHTML={{ __html: bullet }}
                          />
                        ))}
                      </ul>
                    </details>
                  )}
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </motion.section>
  );
};

export default Journey;
