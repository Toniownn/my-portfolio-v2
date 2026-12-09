import { cn } from "@/lib/utils";

/**
 * Inter Tight uppercase heading with one serif-italic accent word.
 * `parts` comes from data.js: { before, accent, after }.
 */
const AccentHeading = ({
  as = "h2",
  parts,
  className = "",
  accentClassName = "text-ember",
  id,
}) => {
  const Tag = as;
  return (
    <Tag
      id={id}
      className={cn(
        "font-condensed font-normal uppercase tracking-[-0.045em] leading-[0.95] text-[clamp(2.5rem,6vw,5.5rem)]",
        className
      )}
    >
      {parts.before}
      {parts.accent && (
        <em
          className={cn(
            "font-editorial italic font-normal normal-case tracking-[-0.01em]",
            accentClassName
          )}
        >
          {parts.accent}
        </em>
      )}
      {parts.after}
    </Tag>
  );
};

export default AccentHeading;
