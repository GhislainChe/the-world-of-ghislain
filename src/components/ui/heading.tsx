import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utilities/cn";

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type HeadingVariant = "display" | "editorial" | "section" | "subsection";

export type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  level?: HeadingLevel;
  variant?: HeadingVariant;
};

export function Heading({
  className,
  level = 2,
  variant = "section",
  ...props
}: HeadingProps) {
  const Tag = `h${level}` as const;

  return (
    <Tag
      className={cn("type-heading", className)}
      data-variant={variant}
      {...props}
    />
  );
}
