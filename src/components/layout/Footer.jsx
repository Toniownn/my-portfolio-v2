import { ArrowUp } from "lucide-react";
import { sectionCopy } from "@/lib/data";
import Logo from "@/components/ui/Logo";

const copy = sectionCopy.footer;

const Footer = () => {
  const scrollToTop = () => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <footer className="border-t border-border bg-background text-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between md:px-6">
        <Logo size={24} />
        <p className="label-mono text-muted-foreground">{copy.copyright}</p>
        <button
          type="button"
          onClick={scrollToTop}
          className="link-underline label-mono inline-flex min-h-11 items-center gap-2 text-muted-foreground hover:text-foreground"
        >
          {copy.backToTop}
          <ArrowUp size={12} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
