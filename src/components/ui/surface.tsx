import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utilities/cn";

export type SurfaceVariant = "default" | "elevated" | "glass";

export type SurfaceProps = HTMLAttributes<HTMLDivElement> & {
  variant?: SurfaceVariant;
};

export function Surface({
  className,
  variant = "default",
  ...props
}: SurfaceProps) {
  return (
    <div
      className={cn("ui-surface", className)}
      data-variant={variant}
      {...props}
    />
  );
}
