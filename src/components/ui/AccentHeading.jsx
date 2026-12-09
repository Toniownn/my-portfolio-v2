import { cn } from "@/lib/utils";

/**
 * Inter Tight uppercase heading with one serif-italic accent word.
 * `parts` comes from data.js: { before, accent, after, breakBefore? }.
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
        "m-0 font-condensed font-normal uppercase tracking-[-0.045em] leading-[0.95] text-[clamp(44px,6vw,88px)]",
        className
      )}
    >
      {parts.before}
      {parts.accent && (
        <>
          {parts.breakBefore && <br />}
          <em
            className={cn(
              "font-editorial italic font-normal normal-case tracking-normal",
              accentClassName
            )}
          >
            {parts.accent}
          </em>
        </>
      )}
      {parts.after}
    </Tag>
  );
};

export default AccentHeading;
