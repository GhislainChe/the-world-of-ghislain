import type { ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utilities/cn";

export type ButtonVariant = "primary" | "secondary" | "quiet";
export type ButtonSize = "small" | "medium" | "large";

export type ButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "size"
> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({
  className,
  variant = "primary",
  size = "medium",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn("ui-button", className)}
      data-size={size}
      data-variant={variant}
      type={type}
      {...props}
    />
  );
}
