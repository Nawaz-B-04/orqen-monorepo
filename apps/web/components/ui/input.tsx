import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// Adapted from shadcn/ui's MIT-licensed Input; see docs/THIRD-PARTY.md.
export function Input({
  className,
  type = "text",
  ...props
}: ComponentProps<"input">) {
  return (
    <input
      {...props}
      type={type}
      data-slot="input"
      className={cn(
        "h-control w-full min-w-0 rounded-ui border border-line bg-input-surface px-3 py-1 font-sans text-ui text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
    />
  );
}
