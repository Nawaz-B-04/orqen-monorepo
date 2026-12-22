import type { ComponentPropsWithoutRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Adapted from shadcn/ui's MIT-licensed Button; see docs/THIRD-PARTY.md.
const buttonVariants = cva(
  "inline-flex h-control min-w-0 cursor-pointer items-center justify-center gap-2 rounded-ui border border-line px-3 font-sans text-label font-medium whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "border-primary bg-primary text-primary-foreground",
        secondary: "bg-input-surface text-foreground enabled:hover:bg-node",
      },
    },
    defaultVariants: { variant: "secondary" },
  },
);

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: NonNullable<VariantProps<typeof buttonVariants>["variant"]>;
};

export function Button({
  variant = "secondary",
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      data-slot="button"
      data-variant={variant}
      type={type}
      className={cn(buttonVariants({ variant }), className)}
    />
  );
}
