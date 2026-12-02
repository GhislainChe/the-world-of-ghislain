import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utilities/cn";

export type TextVariant = "body" | "supporting" | "label" | "technical";

export type TextProps = HTMLAttributes<HTMLParagraphElement> & {
  variant?: TextVariant;
};

export function Text({ className, variant = "body", ...props }: TextProps) {
  return (
    <p
      className={cn("type-text", className)}
      data-variant={variant}
      {...props}
    />
  );
}
