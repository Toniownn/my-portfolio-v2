import { useRef } from "react";
import { useAnimate, useReducedMotion } from "framer-motion";
import { useTheme } from "@/lib/ThemeContext";
import { lampCopy } from "@/lib/data";

const EASE = [0.2, 0.7, 0.2, 1];

/**
 * Pendant lamp hanging from the bottom edge of the sticky header.
 * Pulling the string (a real <button>) toggles the theme:
 * lights on = light mode, lights off = dark mode.
 */
const LampToggle = () => {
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
    animate(scope.current, { rotate: [0, 4, -3, 1.2, 0] }, { duration: 1.1, ease: EASE });
    animate(yankRef.current, { y: [0, 22, -5, 0] }, { duration: 0.55, ease: EASE });
  };

  return (
    <div className="pointer-events-none absolute right-[clamp(24px,9vw,160px)] top-full z-[25] flex w-[72px] flex-col items-center">
      <div ref={scope} className="flex origin-top flex-col items-center">
        {/* Cord */}
        <span aria-hidden="true" className="block h-[54px] w-[1.5px] bg-muted-foreground" />

        {/* Shade, bulb, glow and light cone */}
        <div className="relative h-[44px] w-[72px]">
          <span
            aria-hidden="true"
            className="lamp-beam absolute left-1/2 top-9 h-[520px] w-[420px] -translate-x-1/2"
          />
          <svg
            width="72"
            height="44"
            viewBox="0 0 72 44"
            aria-hidden="true"
            className="relative block overflow-visible"
          >
            <circle className="lamp-glow" cx="36" cy="40" r="18" fill="#FFD9BD" fillOpacity="0.5" />
            <path d="M33 0 h6 v6 h-6 z" className="fill-muted-foreground" />
            <path
              d="M36 6 C18 8 8 22 6 38 L66 38 C64 22 54 8 36 6 Z"
              className="lamp-shade"
              strokeWidth="1"
            />
            <ellipse cx="36" cy="39" rx="9" ry="5" className="lamp-bulb" />
          </svg>
        </div>
      </div>

      {/* Pull string, hanging from the right rim of the shade */}
      <button
        type="button"
        onClick={handlePull}
        aria-pressed={isOn}
        aria-label={isOn ? lampCopy.toDark : lampCopy.toLight}
        className="group/pull pointer-events-auto absolute left-[44px] top-[96px] flex w-11 cursor-grab flex-col items-center active:cursor-grabbing"
      >
        <span ref={yankRef} className="flex flex-col items-center">
          <span aria-hidden="true" className="block h-[64px] w-px bg-muted-foreground" />
          <span
            aria-hidden="true"
            className="block h-[14px] w-[7px] rounded-[4px] border border-foreground bg-ember"
          />
        </span>
        <span
          aria-hidden="true"
          className="label-mono pointer-events-none absolute bottom-0 left-[calc(50%+14px)] -translate-x-1 whitespace-nowrap text-[10px] text-foreground opacity-0 transition-[opacity,transform] duration-300 group-hover/pull:translate-x-0 group-hover/pull:opacity-100 group-focus-visible/pull:translate-x-0 group-focus-visible/pull:opacity-100"
        >
          {isOn ? lampCopy.hintOff : lampCopy.hintOn}
        </span>
      </button>
    </div>
  );
};

export default LampToggle;
