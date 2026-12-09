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
      className="pb-[100px] pt-[120px]"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={staggerContainer}
    >
      <div className="mx-auto flex max-w-[1400px] flex-wrap gap-16 px-5 sm:px-10">
        <motion.div variants={fadeInUp} className="flex min-w-0 flex-[1_1_520px] flex-col gap-7">
          <p className="label-mono m-0 text-muted-foreground">{copy.eyebrow}</p>
          <AccentHeading
            id="about-heading"
            parts={copy.heading}
            className="text-[clamp(40px,5vw,68px)] leading-[1.02]"
          />
        </motion.div>

        <motion.div variants={fadeInUp} className="flex min-w-0 flex-[1_1_420px] flex-col gap-6 md:pt-11">
          <p className="m-0 text-[17px] leading-[1.7] text-body">{siteConfig.description}</p>

          <blockquote className="m-0 border-l-2 border-ember pl-5 font-editorial text-2xl italic leading-[1.35] text-foreground">
            &ldquo;{pullQuote}&rdquo;
          </blockquote>

          <dl className="m-0 mt-3 grid grid-cols-3 gap-4 border-t border-border pt-6">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse gap-2">
                <dt className="label-mono text-[13px] text-muted-foreground">{stat.label}</dt>
                <dd className="m-0 font-condensed text-[52px] font-normal leading-none tracking-[-0.045em] text-foreground">
                  <AnimatedNumber value={stat.number} />
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default About;
