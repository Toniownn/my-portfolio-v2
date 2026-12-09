import { sectionCopy } from "@/lib/data";
import Logo from "@/components/ui/Logo";

const copy = sectionCopy.footer;

/* Continues the sage Contact panel, as in the design */
const Footer = () => (
  <footer className="contact-sage">
    <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 px-5 pb-12 pt-10 text-[13px] sm:px-10">
      <span className="inline-flex items-center gap-3">
        <Logo size={18} />
        {copy.copyright}
      </span>
      <a href="#top" className="inline-flex min-h-11 items-center text-ink">
        {copy.backToTop}
      </a>
    </div>
  </footer>
);

export default Footer;
