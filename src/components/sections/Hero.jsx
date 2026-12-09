import { motion } from "framer-motion";
import { ArrowDownRight, Download } from "lucide-react";
import { heroLabels, siteConfig } from "@/lib/data";
import { cn } from "@/lib/utils";
import heroImage from "@/assets/images/me.png";

const EASE = [0.2, 0.7, 0.2, 1];

const fade = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.9, ease: EASE } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.5 } },
};

/* Square button: mono label + 34px filled icon box. Inverts on hover. */
const HeroButton = ({ href, download, label, icon, className = "" }) => {
  const Icon = icon;
  return (
  <a
    href={href}
    download={download}
    className={cn(
      "group/btn inline-flex items-center gap-4 border border-hero-ink/60 p-1 pl-4 text-hero-ink transition-colors duration-300 ease-editorial hover:bg-hero-ink hover:text-background focus-visible:bg-hero-ink focus-visible:text-background",
      className
    )}
  >
    <span className="label-mono whitespace-nowrap">{label}</span>
    <span
      aria-hidden="true"
      className="flex size-[34px] shrink-0 items-center justify-center bg-hero-ink text-background transition-colors duration-300 ease-editorial group-hover/btn:bg-background group-hover/btn:text-hero-ink group-focus-visible/btn:bg-background group-focus-visible/btn:text-hero-ink"
    >
      <Icon size={14} strokeWidth={1.5} />
    </span>
  </a>
  );
};

const Hero = () => {
  return (
    <section
      id="hero"
      className="group relative h-[100svh] min-h-[620px] overflow-hidden text-hero-ink [background:var(--hero-bg)]"
    >
      {/* ── Photo: bottom-centred, edges melt into the wall ── */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex h-[76%] max-h-[680px] justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, ease: EASE }}
          className="hero-photo-mask h-full aspect-[746/1294]"
        >
          <img
            src={heroImage}
            alt={heroLabels.photoAlt}
            width={746}
            height={1294}
            fetchPriority="high"
            className="block h-full w-full origin-bottom object-contain object-bottom transition-transform duration-[1400ms] ease-[ease] group-hover:scale-[1.015] motion-reduce:group-hover:scale-100"
          />
        </motion.div>
      </div>

      {/* ── Name: always in front of the photo. On phones it starts below the
            hanging lamp; from 640px up, 8.5vw keeps it clear of the shade. ── */}
      <div className="pointer-events-none absolute inset-x-0 top-[calc(var(--nav-h)+128px)] z-20 flex flex-col items-center px-4 text-center sm:top-[calc(var(--nav-h)+clamp(20px,4vh,48px))]">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.6, ease: EASE }}
          className="label-mono mb-3 md:mb-5"
        >
          {heroLabels.subtitle}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: "0.35em" }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: EASE }}
          // Dark-mode shadow keeps the name >= 3:1 where it meets the bright wall behind the head
          className="font-condensed text-[clamp(44px,8.5vw,156px)] font-normal uppercase leading-[0.92] tracking-[-0.045em] dark:[text-shadow:0_2px_32px_rgba(22,26,25,0.55)]"
        >
          {siteConfig.heroName.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </motion.h1>
      </div>

      {/* ── Corner & edge labels ── */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="pointer-events-none absolute inset-0 z-30 mx-auto max-w-[1400px]"
      >
        {/* Top corners sit below the hanging lamp so the shade never covers them */}
        <motion.p
          variants={fade}
          className="label-mono absolute left-10 top-[calc(var(--nav-h)+190px)] hidden lg:block"
        >
          {heroLabels.topLeft}
        </motion.p>

        <motion.p
          variants={fade}
          className="label-mono absolute right-10 top-[calc(var(--nav-h)+190px)] hidden items-center gap-2.5 lg:flex"
        >
          <span
            aria-hidden="true"
            className="size-2 shrink-0 rounded-full bg-ember animate-pulse-slow"
          />
          {heroLabels.topRight}
        </motion.p>

        {/* Centre-right tagline */}
        <motion.div
          variants={fade}
          className="label-mono absolute right-6 top-[46%] hidden text-right leading-[1.9] md:block md:right-10"
        >
          {heroLabels.centerRight.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </motion.div>

        {/* Bottom-left lines (from lg: at tablet width they would run into the
            photo's bright motion-blur edge and lose contrast) */}
        <motion.div
          variants={fade}
          className="label-mono absolute bottom-[14%] left-10 hidden max-w-[260px] leading-[1.9] lg:block"
        >
          {heroLabels.bottomLeft.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </motion.div>

        {/* Bottom-right: stack + buttons */}
        <motion.div
          variants={fade}
          className="pointer-events-auto absolute bottom-[10%] right-6 hidden flex-col items-end gap-3 md:flex md:right-10"
        >
          <div className="label-mono mb-2 text-right leading-[1.9]">
            <span className="block opacity-80">{heroLabels.stackLabel}</span>
            {heroLabels.stackItems.map((item) => (
              <span key={item} className="block">
                {item}
              </span>
            ))}
          </div>
          <HeroButton
            href={heroLabels.cta.href}
            label={heroLabels.cta.text}
            icon={ArrowDownRight}
          />
          <HeroButton
            href={heroLabels.cv.href}
            download
            label={heroLabels.cv.text}
            icon={Download}
          />
        </motion.div>

        {/* Mobile buttons: on a backing so they stay legible over the photo */}
        <motion.div
          variants={fade}
          className="pointer-events-auto absolute inset-x-4 bottom-[3%] flex flex-col items-stretch gap-2 sm:flex-row sm:justify-center md:hidden"
        >
          <HeroButton
            href={heroLabels.cta.href}
            label={heroLabels.cta.text}
            icon={ArrowDownRight}
            className="justify-between bg-background/80 backdrop-blur-sm"
          />
          <HeroButton
            href={heroLabels.cv.mobileHref}
            download
            label={heroLabels.cv.text}
            icon={Download}
            className="justify-between bg-background/80 backdrop-blur-sm"
          />
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          variants={fade}
          className="absolute bottom-[4%] left-6 hidden flex-col items-center gap-2 md:flex md:left-10"
          aria-hidden="true"
        >
          <span className="label-mono text-[10px]">{heroLabels.scroll}</span>
          <motion.span
            className="block h-9 w-px bg-hero-ink/70"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: EASE }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
