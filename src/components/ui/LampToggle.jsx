import { useRef } from "react";
import { useAnimate, useReducedMotion } from "framer-motion";
import { useTheme } from "@/lib/ThemeContext";
import { lampCopy } from "@/lib/data";
import { cn } from "@/lib/utils";

const EASE = [0.2, 0.7, 0.2, 1];

/**
 * Pendant lamp that hangs from the bottom edge of the sticky nav.
 * Pulling the string (a real <button>) toggles the theme:
 * lights on = light mode, lights off = dark mode.
 */
const LampToggle = ({ className = "" }) => {
  const { theme, toggleTheme } = useTheme();
  const reduceMotion = useReducedMotion();
  // Imperative animations replay the swing and yank on every pull without
  // remounting the button (remounting would drop keyboard focus).
  const [scope, animate] = useAnimate();
  const yankRef = useRef(null);
  const isOn = theme === "light";

  const handlePull = () => {
    toggleTheme();
    if (reduceMotion) return;
    animate(
      scope.current,
      { rotate: [0, 4, -3, 1.2, 0] },
      { duration: 1.1, ease: EASE }
    );
    animate(
      yankRef.current,
      { y: [0, 22, -5, 0] },
      { duration: 0.55, ease: EASE }
    );
  };

  return (
    <div
      className={cn(
        "pointer-events-none absolute top-full right-[clamp(24px,9vw,160px)] w-[72px]",
        className
      )}
    >
      <div ref={scope} className="relative flex origin-top flex-col items-center">
        {/* Cord */}
        <span
          aria-hidden="true"
          className="block h-[30px] w-[1.5px] bg-foreground/70 md:h-[54px]"
        />

        {/* Shade + bulb */}
        <svg
          aria-hidden="true"
          width="72"
          height="52"
          viewBox="0 0 72 52"
          className="relative z-10 block overflow-visible"
        >
          <rect x="31" y="0" width="10" height="5" className="lamp-shade" strokeWidth="1" />
          <path
            d="M1.5 43.5 C1.5 20 16 5 36 5 C56 5 70.5 20 70.5 43.5 Z"
            className="lamp-shade"
            strokeWidth="1"
          />
          <ellipse cx="36" cy="46" rx="9" ry="5.5" className="lamp-bulb" />
        </svg>

        {/* Bulb glow + light cone (CSS fades them in for light mode only) */}
        <span
          aria-hidden="true"
          className="lamp-glow absolute left-1/2 top-[calc(100%-10px)] size-4 -translate-x-1/2 rounded-full md:top-[calc(100%-10px)]"
        />
        <span
          aria-hidden="true"
          className="lamp-beam absolute left-1/2 top-[calc(100%-4px)] h-[520px] w-[420px] -translate-x-1/2"
        />

        {/* Pull string: hangs from the right rim of the shade */}
        <button
          type="button"
          onClick={handlePull}
          aria-pressed={isOn}
          aria-label={isOn ? lampCopy.toDark : lampCopy.toLight}
          className="group/pull pointer-events-auto absolute left-[52px] top-[calc(100%-20px)] z-20 flex w-11 justify-center"
        >
          <span ref={yankRef} className="flex flex-col items-center">
            <span aria-hidden="true" className="block h-[64px] w-px bg-foreground/70" />
            <span
              aria-hidden="true"
              className="block h-[14px] w-[7px] rounded-[4px] bg-ember transition-transform duration-300 ease-editorial group-hover/pull:scale-110"
            />
          </span>

          {/* Hover / focus hint */}
          <span
            aria-hidden="true"
            className="label-mono pointer-events-none absolute right-full top-[56px] mr-1 whitespace-nowrap bg-nav-bg px-2 py-1 text-foreground opacity-0 backdrop-blur-sm transition-opacity duration-300 ease-editorial group-hover/pull:opacity-100 group-focus-visible/pull:opacity-100"
          >
            {isOn ? lampCopy.hintOff : lampCopy.hintOn}
          </span>
        </button>
      </div>
    </div>
  );
};

export default LampToggle;
