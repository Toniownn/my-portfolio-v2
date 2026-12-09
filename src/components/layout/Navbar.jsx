import { siteConfig } from "@/lib/data";
import Logo from "@/components/ui/Logo";
import LampToggle from "@/components/ui/LampToggle";

/* Sticky header: logo + four links (they wrap on small screens, no menu),
   with the pendant lamp hanging from its bottom edge. */
const Navbar = () => (
  <header className="sticky top-0 z-40 border-b border-border bg-nav-bg text-foreground backdrop-blur-[10px]">
    <LampToggle />
    <nav
      aria-label="Main"
      className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-x-3 gap-y-1 px-5 py-2 sm:px-10 sm:py-3.5"
    >
      <a href="#top" aria-label={siteConfig.homeLabel} className="flex min-h-11 items-center">
        <Logo size={26} />
      </a>
      <ul className="m-0 flex list-none flex-wrap items-center gap-x-7 p-0 text-sm font-medium">
        {siteConfig.navLinks.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="link-underline inline-flex min-h-11 items-center hover:text-foreground"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  </header>
);

export default Navbar;
