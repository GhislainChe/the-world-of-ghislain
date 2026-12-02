import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utilities/cn";

export type SectionTheme = "light" | "dark";
export type SectionSpacing = "compact" | "default" | "loose";

export type SectionProps = HTMLAttributes<HTMLElement> & {
  theme?: SectionTheme;
  spacing?: SectionSpacing;
};

export function Section({
  className,
  theme,
  spacing = "default",
  ...props
}: SectionProps) {
  return (
    <section
      className={cn("layout-section", className)}
      data-spacing={spacing}
      data-theme={theme}
      {...props}
    />
  );
}
