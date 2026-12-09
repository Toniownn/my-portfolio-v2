import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import {
  skills,
  skillCategories,
  alsoWorkedWith,
  sectionCopy,
} from "@/lib/data";
import AccentHeading from "@/components/ui/AccentHeading";
import { cn } from "@/lib/utils";

const copy = sectionCopy.skills;
const EASE = [0.2, 0.7, 0.2, 1];
const ALL = copy.allLabel;
const filters = [ALL, ...skillCategories];

const countFor = (filter) =>
  filter === ALL ? skills.length : skills.filter((s) => s.category === filter).length;

const tabId = (filter) => `skills-tab-${filter.toLowerCase()}`;

const SkillCell = ({ skill }) => {
  const places = skill.usedIn.length;
  return (
    <motion.li
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EASE }}
      className="group flex flex-col border-b border-r border-border bg-card p-5 sm:min-h-[248px] sm:p-6transition-colors duration-300 ease-editorial hover:bg-card-hover"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="label-mono flex items-center gap-2 text-muted-foreground">
          <span
            aria-hidden="true"
            className="size-2 shrink-0 ring-1 ring-foreground/25"
            style={{ backgroundColor: skill.color }}
          />
          {skill.category}
        </span>
        <span className="label-mono text-muted-foreground">
          {places} {places === 1 ? copy.placeSingular : copy.placePlural}
        </span>
      </div>

      <h3 className="mt-6 sm:mt-10 font-condensed text-[30px] font-normal uppercase leading-none tracking-[-0.045em] text-foreground transition-colors duration-300 ease-editorial group-hover:text-ember">
        {skill.name}
      </h3>

      <div className="mt-auto pt-5 sm:pt-8">
        <p className="mb-2.5 font-editorial text-[15px] italic text-muted-foreground">
          {copy.usedInLabel}
        </p>
        {places > 0 ? (
          <ul className="flex flex-wrap gap-1.5">
            {skill.usedIn.map((place) => (
              <li key={place} className="chip">
                {place}
              </li>
            ))}
          </ul>
        ) : (
          <p className="label-mono text-muted-foreground">{copy.emptyUsedIn}</p>
        )}
      </div>
    </motion.li>
  );
};

const Skills = () => {
  const [active, setActive] = useState(ALL);
  const tabRefs = useRef([]);
  const visible = active === ALL ? skills : skills.filter((s) => s.category === active);

  // Arrow keys move between tabs (WAI-ARIA tabs pattern, automatic activation)
  const onTabKeyDown = (e, index) => {
    const last = filters.length - 1;
    let next = null;
    if (e.key === "ArrowRight") next = index === last ? 0 : index + 1;
    if (e.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    setActive(filters[next]);
    tabRefs.current[next]?.focus();
  };

  return (
    <motion.section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-border py-28 md:py-36"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={staggerContainer}
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <motion.header
          variants={fadeInUp}
          className="mb-12 grid gap-8 md:mb-14 md:grid-cols-12 md:items-end"
        >
          <div className="md:col-span-8">
            <p className="label-mono mb-6 text-muted-foreground">{copy.eyebrow}</p>
            <AccentHeading id="skills-heading" parts={copy.heading} />
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-body md:col-span-4 md:ml-auto">
            {copy.intro.replace("{count}", skills.length)}
          </p>
        </motion.header>

        {/* Filter row */}
        <motion.div
          variants={fadeInUp}
          role="tablist"
          aria-label={copy.filterLabel}
          className="mb-8 flex flex-wrap gap-2"
        >
          {filters.map((filter, i) => {
            const selected = filter === active;
            return (
              <button
                key={filter}
                ref={(el) => (tabRefs.current[i] = el)}
                id={tabId(filter)}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="skills-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(filter)}
                onKeyDown={(e) => onTabKeyDown(e, i)}
                className={cn(
                  "label-mono inline-flex min-h-11 items-center gap-2 border px-4 transition-colors duration-300 ease-editorial",
                  selected
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                )}
              >
                {filter}
                <span className={selected ? "opacity-70" : "opacity-80"}>
                  {String(countFor(filter)).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Hairline table: container draws top/left, cells draw right/bottom */}
        <motion.ul
          id="skills-panel"
          role="tabpanel"
          aria-labelledby={tabId(active)}
          variants={fadeInUp}
          className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] border-l border-t border-border"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((skill) => (
              <SkillCell key={skill.name} skill={skill} />
            ))}
          </AnimatePresence>
        </motion.ul>

        <motion.p
          variants={fadeInUp}
          className="mt-12 border-t border-border pt-6 text-[15px] leading-relaxed"
        >
          <span className="mr-2 font-editorial text-[17px] italic text-muted-foreground">
            {copy.alsoLabel}
          </span>
          <span className="label-mono text-body">{alsoWorkedWith.join(" · ")}</span>
        </motion.p>
      </div>
    </motion.section>
  );
};

export default Skills;
