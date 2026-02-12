import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground ring-1 ring-primary/40 hover:bg-primary/80 hover:ring-primary/60",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground ring-1 ring-secondary/30 hover:bg-secondary/80 hover:ring-secondary/50",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground ring-1 ring-destructive/40 hover:bg-destructive/80 hover:ring-destructive/60",
        outline: "text-foreground ring-1 ring-foreground/20",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
