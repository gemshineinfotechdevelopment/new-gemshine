import type { ReactNode } from "react";
import { EyebrowBadge, type BadgeTone } from "./Badge";
import { Reveal } from "./Reveal";

export interface SectionHeadingProps {
  eyebrow?: string;
  eyebrowIcon?: ReactNode;
  eyebrowTone?: BadgeTone;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  titleId?: string;
  reveal?: boolean;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
}

/**
 * Standardized enterprise section heading with eyebrow label, balanced display title,
 * and constrained lead copy.
 */
export function SectionHeading({
  eyebrow,
  eyebrowIcon,
  eyebrowTone = "cyan",
  title,
  description,
  align = "left",
  as: HeadingTag = "h2",
  titleId,
  reveal = true,
  className = "",
  titleClassName = "",
  descriptionClassName = "",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const headingScaleClass = HeadingTag === "h1" ? "display-1" : HeadingTag === "h3" ? "h3" : "h2";

  const body = (
    <div className={`${isCenter ? "mx-auto text-center" : ""} ${className}`}>
      {eyebrow && (
        <EyebrowBadge icon={eyebrowIcon} tone={eyebrowTone}>
          {eyebrow}
        </EyebrowBadge>
      )}
      <HeadingTag
        id={titleId}
        className={`${headingScaleClass} ${eyebrow ? "mt-4" : ""} ${isCenter ? "mx-auto max-w-4xl" : "max-w-3xl"} ${titleClassName}`}
      >
        {title}
      </HeadingTag>
      {description && (
        <p className={`lead mt-4 ${isCenter ? "mx-auto" : ""} ${descriptionClassName}`}>
          {description}
        </p>
      )}
    </div>
  );

  return reveal ? <Reveal>{body}</Reveal> : body;
}
