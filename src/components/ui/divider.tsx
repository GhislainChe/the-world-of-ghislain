import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utilities/cn";

export type DividerProps = Omit<HTMLAttributes<HTMLHRElement>, "role">;

export function Divider({ className, ...props }: DividerProps) {
  return (
    <hr aria-hidden="true" className={cn("ui-divider", className)} {...props} />
  );
}
