import { motion } from "framer-motion";
import { ArrowDownRight, Download } from "lucide-react";
import { heroLabels, siteConfig } from "@/lib/data";
import heroImage from "@/assets/images/me.png";

const EASE = [0.2, 0.7, 0.2, 1];

/* Square button: mono label + 34px filled icon box. Inverts on hover. */
const HeroButton = ({ href, download, label, icon }) => {
  const Icon = icon;
  return (
    <a
      href={href}
      download={download}
      className="group/btn inline-flex items-center gap-3.5 border border-hero-ink/60 py-1.5 pl-[22px] pr-1.5 text-hero-ink no-underline transition-colors max-sm:bg-background/80 max-sm:backdrop-blur-sm duration-300 ease-editorial hover:bg-hero-ink hover:text-background"
    >
      <span className="label-mono text-[13px]">{label}</span>
      <span
        aria-hidden="true"
        className="flex size-[34px] shrink-0 items-center justify-center bg-hero-ink text-background transition-colors duration-300 ease-editorial group-hover/btn:bg-background group-hover/btn:text-hero-ink"
      >
        <Icon size={15} strokeWidth={1.5} />
      </span>
    </a>
  );
};

const Hero = () => (
  <section
    id="top"
    className="group relative min-h-[860px] overflow-hidden text-hero-ink [background:var(--hero-bg)]"
  >
    {/* Name, in front of the photo */}
    {/* pt 104 (design: 72) so the name starts below the hanging lamp shade */}
    <div className="pointer-events-none relative z-[3] px-6 pt-[104px] text-center">
      <motion.h1
        initial={{ opacity: 0, y: "0.35em" }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: EASE }}
        // Dark-mode shadow keeps the name >= 3:1 where it meets the bright wall behind the head
        className="m-0 font-condensed text-[clamp(58px,10vw,156px)] font-normal uppercase leading-[0.92] tracking-[-0.01em] dark:[text-shadow:0_2px_32px_rgba(22,26,25,0.5)]"
      >
        {siteConfig.heroName.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </motion.h1>
      <p className="m-0 mt-2.5 font-condensed text-[clamp(20px,2.8vw,40px)] font-normal uppercase tracking-[0.04em]">
        {heroLabels.subtitle}
      </p>
    </div>

    {/* Photo: bottom-centred, edges melt into the wall */}
    <img
      src={heroImage}
      alt={heroLabels.photoAlt}
      width={746}
      height={1294}
      fetchPriority="high"
      className="hero-photo-mask absolute bottom-0 left-1/2 z-[2] block h-[76%] max-h-[680px] w-auto -translate-x-1/2 origin-bottom transition-transform duration-[1400ms] ease-editorial group-hover:scale-[1.015] motion-reduce:group-hover:scale-100"
    />

    {/* Corner and edge labels; hidden at 820px and below, as in the design */}
    <div className="pointer-events-none absolute inset-0 z-[3] mx-auto max-w-[1400px]">
      <span className="label-mono absolute left-10 top-[34px] max-[820px]:hidden">
        {heroLabels.topLeft}
      </span>
      {/* Sits just left of the lamp (which hangs at right: clamp(24px, 9vw, 160px)) */}
      <span className="label-mono absolute right-[calc(clamp(24px,9vw,160px)+96px)] top-[34px] inline-flex items-center gap-2 max-[820px]:hidden">
        <span aria-hidden="true" className="size-[7px] rounded-full bg-ember animate-pulse-slow" />
        {heroLabels.topRight}
      </span>
      <p className="absolute right-10 top-[52%] m-0 text-right font-editorial text-[17px] uppercase italic leading-[1.6] tracking-[0.05em] max-[820px]:hidden">
        {heroLabels.centerRight.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </p>
      <p className="absolute bottom-[88px] left-10 m-0 font-editorial text-[15px] uppercase italic leading-[1.8] tracking-[0.05em] max-[820px]:hidden">
        {heroLabels.bottomLeft.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </p>
      <div className="pointer-events-auto absolute bottom-10 right-6 flex flex-col items-end gap-3 sm:right-10">
        <HeroButton href={heroLabels.cta.href} label={heroLabels.cta.text} icon={ArrowDownRight} />
        <HeroButton href={heroLabels.cv.href} download label={heroLabels.cv.text} icon={Download} />
      </div>
    </div>
  </section>
);

export default Hero;
