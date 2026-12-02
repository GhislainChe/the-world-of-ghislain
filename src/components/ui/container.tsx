import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utilities/cn";

export type ContainerWidth = "narrow" | "content" | "wide" | "full";

export type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  width?: ContainerWidth;
};

export function Container({
  className,
  width = "wide",
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn("layout-container", className)}
      data-width={width}
      {...props}
    />
  );
}
