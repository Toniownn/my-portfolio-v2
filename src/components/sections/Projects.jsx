import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { ArrowUpRight, ChevronLeft, ChevronRight, X, Code } from "lucide-react";
import { projects, sectionCopy, siteConfig } from "@/lib/data";
import AccentHeading from "@/components/ui/AccentHeading";

const copy = sectionCopy.projects;
const EASE = [0.2, 0.7, 0.2, 1];

const getImages = (project) =>
  project.images || (project.image ? [project.image] : []);

const pad2 = (n) => String(n).padStart(2, "0");

const metaLine = (index) => `${copy.projectLabel} ${pad2(index + 1)}`;

/* ── Carousel (detail modal) ── */
const ImageCarousel = ({ images, alt }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const intervalRef = useRef(null);
  const hasMultiple = images.length > 1;
  const d = copy.detail;

  const advanceNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, [images.length]);

  // Autoplay, but never under reduced motion
  const resetTimer = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (hasMultiple && !isPaused && !reduceMotion) {
      intervalRef.current = setInterval(advanceNext, 4000);
    }
  }, [hasMultiple, isPaused, reduceMotion, advanceNext]);

  useEffect(() => {
    resetTimer();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [resetTimer]);

  const goTo = (index) => {
    setCurrentIndex(index);
    resetTimer();
  };
  const goPrev = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    resetTimer();
  };
  const goNext = (e) => {
    e.stopPropagation();
    advanceNext();
    resetTimer();
  };

  const handleTouchStart = (e) => setTouchStart(e.touches[0].clientX);
  const handleTouchEnd = (e) => {
    if (touchStart === null) return;
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goNext(e);
      else goPrev(e);
    }
    setTouchStart(null);
  };

  const controlClass =
    "absolute top-1/2 flex size-11 -translate-y-1/2 items-center justify-center border border-border bg-background/80 text-foreground backdrop-blur-sm transition-colors hover:bg-foreground hover:text-background";

  return (
    <div
      className="group/carousel relative aspect-video overflow-hidden bg-card-hover"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          alt={`${alt} ${d.screenshot} ${currentIndex + 1} / ${images.length}`}
          className="h-full w-full object-cover"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        />
      </AnimatePresence>

      {hasMultiple && (
        <>
          <button type="button" onClick={goPrev} className={`${controlClass} left-3`} aria-label={d.previousImage}>
            <ChevronLeft size={18} strokeWidth={1.5} />
          </button>
          <button type="button" onClick={goNext} className={`${controlClass} right-3`} aria-label={d.nextImage}>
            <ChevronRight size={18} strokeWidth={1.5} />
          </button>

          <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2">
            {images.map((_, i) => (
              <button
                type="button"
                key={i}
                onClick={(e) => {
                  e.stopPropagation();
                  goTo(i);
                }}
                aria-label={`${d.goToImage} ${i + 1}`}
                aria-current={i === currentIndex}
                className="flex h-8 w-7 items-center justify-center"
              >
                <span
                  className={`block h-0.5 transition-all duration-300 ${
                    i === currentIndex ? "w-5 bg-foreground" : "w-3 bg-foreground/50"
                  }`}
                />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

/* ── Shared bits ── */
const TagList = ({ tags, size = "md" }) => (
  <ul
    className={`m-0 flex list-none flex-wrap p-0 ${size === "md" ? "gap-2 text-[13px]" : "gap-1.5 text-xs"}`}
  >
    {tags.map((tag) => (
      <li
        key={tag}
        className={`border border-foreground ${size === "md" ? "px-3 py-[5px]" : "px-2.5 py-1"}`}
      >
        {tag}
      </li>
    ))}
  </ul>
);

/* Square button: mono label + 32px filled icon box, inverts on hover */
const PillLink = ({ href, label }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="group/pill inline-flex items-center gap-3 border border-foreground py-1.5 pl-5 pr-1.5 text-foreground no-underline transition-colors duration-300 ease-editorial hover:bg-foreground hover:text-background"
  >
    <span className="label-mono text-[13px]">{label}</span>
    <span
      aria-hidden="true"
      className="flex size-8 items-center justify-center bg-foreground text-background transition-colors duration-300 group-hover/pill:bg-background group-hover/pill:text-foreground"
    >
      <ArrowUpRight size={14} strokeWidth={1.5} />
    </span>
  </a>
);

const TextLink = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex min-h-11 items-center hover:text-ember"
  >
    {children}
  </a>
);

/* Square 1px frame; the image opens the details (mouse only — the title
   button is the keyboard and screen-reader path, so this one is hidden). */
const ShotFrame = ({ project, onOpen, className = "" }) => {
  const images = getImages(project);
  return (
    <button
      type="button"
      tabIndex={-1}
      aria-hidden="true"
      onClick={onOpen}
      className={`relative block aspect-[16/10] w-full cursor-pointer overflow-hidden border border-border bg-card p-0 ${className}`}
    >
      {images.length > 0 ? (
        <img
          src={images[0]}
          alt=""
          loading="lazy"
          className="project-shot block h-full w-full object-cover object-top"
        />
      ) : (
        <span className="flex h-full w-full items-center justify-center">
          <Code size={40} className="text-muted-foreground/40" />
        </span>
      )}
    </button>
  );
};

const TitleButton = ({ project, onOpen, className }) => (
  <button
    type="button"
    onClick={onOpen}
    aria-label={`${copy.viewDetails}: ${project.name}`}
    className={`min-h-11 cursor-pointer bg-transparent p-0 text-left font-condensed font-normal uppercase tracking-[-0.045em] text-foreground transition-colors duration-300 group-hover:text-ember ${className}`}
  >
    {project.name}
  </button>
);

/* ── Featured (large) ── */
const FeaturedProject = ({ project, onOpen }) => (
  <motion.article variants={fadeInUp} className="group flex flex-wrap items-center gap-12">
    <div className="min-w-0 flex-[1.5_1_560px]">
      <ShotFrame project={project} onOpen={onOpen} />
    </div>
    <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-5">
      <span className="label-mono text-muted-foreground">
        {pad2(1)} — {project.meta}
      </span>
      <h3 className="m-0">
        <TitleButton project={project} onOpen={onOpen} className="text-[clamp(44px,5vw,64px)] leading-[0.95]" />
      </h3>
      <p className="m-0 text-base leading-[1.7] text-body">{project.summary}</p>
      <TagList tags={project.tags} />
      <div className="flex flex-wrap gap-3 pt-1.5">
        {project.live && <PillLink href={project.live} label={copy.liveSite} />}
        {project.github && <PillLink href={project.github} label={copy.github} />}
      </div>
    </div>
  </motion.article>
);

/* ── Grid card ── */
const ProjectCard = ({ project, index, onOpen }) => (
  <motion.article variants={fadeInUp} className="group flex flex-col gap-[18px]">
    <ShotFrame project={project} onOpen={onOpen} />
    <div className="flex items-baseline justify-between gap-3">
      <h3 className="m-0">
        <TitleButton project={project} onOpen={onOpen} className="text-[32px] leading-none" />
      </h3>
      <span className="label-mono text-[13px] text-muted-foreground">{pad2(index + 1)}</span>
    </div>
    <p className="m-0 text-[15px] leading-[1.65] text-body">{project.summary}</p>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <TagList tags={project.tags} size="sm" />
      <div className="flex gap-[18px] text-sm font-medium">
        {project.github && <TextLink href={project.github}>{copy.github} ↗</TextLink>}
        {project.live && <TextLink href={project.live}>{copy.liveShort} ↗</TextLink>}
      </div>
    </div>
  </motion.article>
);

/* ── Detail modal ── */
const ProjectDetailModal = ({ projectIndex, onClose, onNavigate }) => {
  const isOpen = projectIndex !== null;
  const project = isOpen ? projects[projectIndex] : null;
  const closeRef = useRef(null);
  const d = copy.detail;

  // Open/close only: lock scroll, focus the close button, restore focus after
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const opener = document.activeElement;
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && projectIndex > 0) onNavigate(projectIndex - 1);
      if (e.key === "ArrowRight" && projectIndex < projects.length - 1)
        onNavigate(projectIndex + 1);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, projectIndex, onClose, onNavigate]);

  const images = project ? getImages(project) : [];
  const squareBtn =
    "flex size-11 items-center justify-center border border-border text-muted-foreground transition-colors duration-300 hover:border-foreground hover:text-foreground disabled:cursor-not-allowed disabled:opacity-30";

  return (
    <AnimatePresence>
      {isOpen && project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE }}
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 32 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="h-full overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto max-w-5xl px-4 py-12 md:px-6 md:py-16">
              <div className="mb-10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => projectIndex > 0 && onNavigate(projectIndex - 1)}
                    disabled={projectIndex === 0}
                    className={squareBtn}
                    aria-label={d.previous}
                  >
                    <ChevronLeft size={18} strokeWidth={1.5} />
                  </button>
                  <span className="label-mono text-muted-foreground">
                    {pad2(projectIndex + 1)} / {pad2(projects.length)}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      projectIndex < projects.length - 1 && onNavigate(projectIndex + 1)
                    }
                    disabled={projectIndex === projects.length - 1}
                    className={squareBtn}
                    aria-label={d.next}
                  >
                    <ChevronRight size={18} strokeWidth={1.5} />
                  </button>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  className={squareBtn}
                  aria-label={d.close}
                >
                  <X size={18} strokeWidth={1.5} />
                </button>
              </div>

              <div className="mb-10">
                <p className="label-mono mb-4 text-muted-foreground">
                  {metaLine(projectIndex)}
                </p>
                <h2
                  id="project-detail-title"
                  className="font-condensed text-[clamp(40px,6vw,80px)] font-normal uppercase leading-[0.92] tracking-[-0.045em] text-foreground"
                >
                  {project.name}
                </h2>
              </div>

              {images.length > 0 && (
                <div className="mb-12 border border-border">
                  <ImageCarousel key={projectIndex} images={images} alt={project.name} />
                </div>
              )}

              <div className="grid grid-cols-1 gap-10 border-t border-border pt-10 md:grid-cols-12 md:gap-12">
                <div className="flex flex-col gap-8 md:col-span-4">
                  <div>
                    <p className="mb-3 font-editorial text-lg italic text-muted-foreground">
                      {d.technologies}
                    </p>
                    <TagList tags={project.tags} />
                  </div>
                  <div>
                    <p className="mb-1 font-editorial text-lg italic text-muted-foreground">
                      {d.links}
                    </p>
                    <div className="flex flex-wrap gap-3 pt-2">
                      {project.live && <PillLink href={project.live} label={copy.liveSite} />}
                      {project.github && <PillLink href={project.github} label={copy.github} />}
                    </div>
                  </div>
                </div>
                <div className="md:col-span-8">
                  <p className="mb-3 font-editorial text-lg italic text-muted-foreground">
                    {d.overview}
                  </p>
                  <p className="text-base leading-relaxed text-body md:text-lg">
                    {project.description}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Projects = () => {
  const [detailIndex, setDetailIndex] = useState(null);
  const [featured, ...rest] = projects;
  const closeDetail = useCallback(() => setDetailIndex(null), []);

  return (
    <>
      <motion.section
        id="projects"
        aria-labelledby="projects-heading"
        className="mx-auto flex max-w-[1400px] flex-col gap-14 px-5 py-[120px] sm:px-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <motion.header variants={fadeInUp} className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-[18px]">
            <p className="label-mono m-0 text-muted-foreground">{copy.eyebrow}</p>
            <AccentHeading id="projects-heading" parts={copy.heading} />
          </div>
          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-[15px] font-medium hover:text-ember"
          >
            {copy.allOnGithub}
          </a>
        </motion.header>

        <FeaturedProject project={featured} onOpen={() => setDetailIndex(0)} />

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] gap-x-10 gap-y-12">
          {rest.map((project, i) => (
            <ProjectCard
              key={project.name}
              project={project}
              index={i + 1}
              onOpen={() => setDetailIndex(i + 1)}
            />
          ))}
        </div>
      </motion.section>

      <ProjectDetailModal
        projectIndex={detailIndex}
        onClose={closeDetail}
        onNavigate={setDetailIndex}
      />
    </>
  );
};

export default Projects;
