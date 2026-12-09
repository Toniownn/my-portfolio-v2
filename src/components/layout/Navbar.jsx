import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/data";
import Logo from "@/components/ui/Logo";
import LampToggle from "@/components/ui/LampToggle";

const navLinks = siteConfig.navLinks;
const EASE = [0.2, 0.7, 0.2, 1];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav aria-label="Main" className="fixed inset-x-0 top-0 z-50 text-foreground">
      {/* Background on its own layer: a backdrop-filter on <nav> itself would
          trap the fixed mobile overlay inside the bar. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 border-b border-border bg-nav-bg backdrop-blur-md"
      />

      <div className="relative mx-auto flex h-(--nav-h) max-w-[1400px] items-center justify-between px-4 sm:px-6 md:px-10">
        <a
          href="#"
          aria-label={siteConfig.menuLabels.home}
          className="flex min-h-11 items-center"
        >
          <Logo size={28} />
        </a>

        {/* Centre links */}
        <ul className="hidden items-center gap-10 lg:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="link-underline label-mono inline-flex min-h-11 items-center text-muted-foreground hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="label-mono hidden min-h-11 items-center gap-2 border border-foreground/40 px-5 transition-colors duration-300 ease-editorial hover:bg-foreground hover:text-background lg:inline-flex"
          >
            {siteConfig.navCta}
            <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
          </a>

          <button
            type="button"
            className="flex size-11 items-center justify-center lg:hidden"
            onClick={() => setIsOpen(true)}
            aria-label={siteConfig.menuLabels.open}
            aria-expanded={isOpen}
          >
            <Menu size={22} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <LampToggle />

      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background"
          >
            <button
              type="button"
              className="absolute right-4 top-2 flex size-11 items-center justify-center text-foreground sm:right-6"
              onClick={() => setIsOpen(false)}
              aria-label={siteConfig.menuLabels.close}
            >
              <X size={22} strokeWidth={1.5} />
            </button>
            <ul className="flex flex-col items-center gap-6">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, ease: EASE }}
                >
                  <a
                    href={link.href}
                    className="font-condensed text-4xl uppercase tracking-[-0.04em] text-foreground transition-colors hover:text-ember"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.06, ease: EASE }}
                className="mt-4"
              >
                <a
                  href="#contact"
                  className="label-mono inline-flex min-h-11 items-center gap-2 border border-foreground/40 px-6 transition-colors hover:bg-foreground hover:text-background"
                  onClick={() => setIsOpen(false)}
                >
                  {siteConfig.navCta}
                  <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
