import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { skills, skillCategories, alsoWorkedWith, sectionCopy } from "@/lib/data";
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
      className="group flex flex-col gap-3.5 border-b border-r border-border bg-card p-[22px] transition-colors duration-300 hover:bg-card-hover"
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2">
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
            <circle cx="6" cy="6" r="6" fill={skill.color} />
          </svg>
          <span className="label-mono text-xs text-muted-foreground">{skill.category}</span>
        </span>
        {!skill.noCount && (
          <span className="text-xs text-muted-foreground">
            {places} {places === 1 ? copy.placeSingular : copy.placePlural}
          </span>
        )}
      </div>

      <h3 className="m-0 font-condensed text-[30px] font-normal uppercase leading-none tracking-[-0.045em] transition-colors duration-300 group-hover:text-ember">
        {skill.name}
      </h3>

      <div className="flex flex-col gap-2">
        <span className="font-editorial text-[15px] italic text-muted-foreground">
          {copy.usedInLabel}
        </span>
        <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
          {skill.usedIn.map((place) => (
            <li
              key={place}
              className="border border-border px-2 py-1 font-mono text-[10.5px] uppercase tracking-[0.06em] text-body"
            >
              {place}
            </li>
          ))}
        </ul>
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
      className="border-y border-border bg-card"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={staggerContainer}
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-10 px-5 py-[110px] sm:px-10">
        <motion.header
          variants={fadeInUp}
          className="flex flex-wrap items-end justify-between gap-6"
        >
          <div className="flex flex-col gap-[18px]">
            <p className="label-mono m-0 text-muted-foreground">{copy.eyebrow}</p>
            <AccentHeading id="skills-heading" parts={copy.heading} />
          </div>
          <p className="m-0 max-w-[400px] text-base leading-relaxed text-body">
            {copy.intro.replace("{count}", skills.length)}
          </p>
        </motion.header>

        <motion.div
          variants={fadeInUp}
          role="tablist"
          aria-label={copy.filterLabel}
          className="flex flex-wrap gap-2.5"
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
                  "inline-flex min-h-11 cursor-pointer items-center gap-2.5 border border-foreground px-[18px] text-sm font-medium transition-colors duration-300 hover:bg-foreground hover:text-background",
                  selected ? "bg-foreground text-background" : "bg-transparent text-foreground"
                )}
              >
                {filter}
                <span className="text-xs opacity-70">{countFor(filter)}</span>
              </button>
            );
          })}
        </motion.div>

        {/* 1px gap over the hairline colour reads as one table */}
        <motion.ul
          id="skills-panel"
          role="tabpanel"
          aria-labelledby={tabId(active)}
          variants={fadeInUp}
          className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(250px,1fr))] border-l border-t border-border bg-card p-0"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((skill) => (
              <SkillCell key={skill.name} skill={skill} />
            ))}
          </AnimatePresence>
        </motion.ul>

        <motion.div
          variants={fadeInUp}
          className="flex flex-wrap items-baseline gap-x-4 gap-y-2.5 border-t border-border pt-2"
        >
          <span className="label-mono text-[13px] text-muted-foreground">{copy.alsoLabel}</span>
          <span className="text-[15px] leading-[1.8] text-body">{alsoWorkedWith.join(" · ")}</span>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Skills;
