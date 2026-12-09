import { useEffect, useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
  useReducedMotion,
} from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { siteConfig, sectionCopy, stats, pullQuote } from "@/lib/data";
import AccentHeading from "@/components/ui/AccentHeading";

const copy = sectionCopy.about;

const AnimatedNumber = ({ value }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const reduceMotion = useReducedMotion();
  const numericPart = parseInt(value.replace(/[^0-9]/g, ""), 10);
  const suffix = value.replace(/[0-9]/g, "");
  const motionVal = useMotionValue(0);
  const rounded = useTransform(motionVal, (latest) => Math.round(latest));

  useEffect(() => {
    if (!isInView) return;
    if (reduceMotion) {
      motionVal.set(numericPart);
      return;
    }
    animate(motionVal, numericPart, { duration: 1.6, ease: [0.2, 0.7, 0.2, 1] });
  }, [isInView, motionVal, numericPart, reduceMotion]);

  useEffect(() => {
    const unsubscribe = rounded.on("change", (v) => {
      if (ref.current) ref.current.textContent = `${v}${suffix}`;
    });
    return unsubscribe;
  }, [rounded, suffix]);

  return <span ref={ref}>0{suffix}</span>;
};

const About = () => {
  return (
    <motion.section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-border py-28 md:py-36 lg:py-44"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={staggerContainer}
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <motion.p variants={fadeInUp} className="label-mono mb-6 text-muted-foreground">
          {copy.eyebrow}
        </motion.p>

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <motion.div variants={fadeInUp} className="lg:col-span-7">
            <AccentHeading
              id="about-heading"
              parts={copy.heading}
              className="text-[clamp(2.25rem,5vw,4.5rem)]"
            />
          </motion.div>

          <motion.div variants={fadeInUp} className="lg:col-span-5 lg:pt-3">
            <p className="mb-10 max-w-md text-base leading-relaxed text-body">
              {siteConfig.description}
            </p>

            <blockquote className="mb-10 max-w-md border-l-2 border-ember pl-5 font-editorial text-2xl italic leading-snug text-foreground">
              &ldquo;{pullQuote}&rdquo;
            </blockquote>

            <a
              href="#contact"
              className="label-mono inline-flex min-h-11 items-center border border-foreground/50 px-6 transition-colors duration-300 ease-editorial hover:bg-foreground hover:text-background"
            >
              {copy.cta}
            </a>
          </motion.div>
        </div>

        {/* Stats: hairline row */}
        <motion.dl
          variants={fadeInUp}
          className="mt-20 grid grid-cols-3 border-t border-border md:mt-28"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col-reverse gap-2 pt-8 ${i > 0 ? "border-l border-border pl-4 md:pl-8" : ""}`}
            >
              <dt className="label-mono text-muted-foreground">{stat.label}</dt>
              <dd className="font-condensed text-[clamp(36px,5vw,52px)] font-normal leading-none tracking-[-0.045em] text-foreground">
                <AnimatedNumber value={stat.number} />
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </motion.section>
  );
};

export default About;
