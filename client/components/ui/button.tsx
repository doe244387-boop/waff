import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground backdrop-blur-sm ring-1 ring-primary/40 shadow-sm hover:bg-primary/90 hover:ring-primary/60 hover:shadow-[0_0_12px_rgba(0,0,0,0.15)] dark:hover:shadow-[0_0_12px_rgba(0,0,0,0.5)]",
        destructive:
          "bg-destructive text-destructive-foreground backdrop-blur-sm ring-1 ring-destructive/40 shadow-sm hover:bg-destructive/90 hover:ring-destructive/60 hover:shadow-[0_0_12px_rgba(0,0,0,0.15)] dark:hover:shadow-[0_0_12px_rgba(0,0,0,0.5)]",
        outline:
          "border border-white/30 dark:border-white/10 bg-white/50 dark:bg-slate-900/40 backdrop-blur-sm hover:bg-white/70 dark:hover:bg-slate-900/60 shadow-none hover:shadow-sm",
        secondary:
          "bg-secondary text-secondary-foreground backdrop-blur-sm ring-1 ring-secondary/30 shadow-sm hover:bg-secondary/80 hover:ring-secondary/50 hover:shadow-[0_0_12px_rgba(0,0,0,0.15)] dark:hover:shadow-[0_0_12px_rgba(0,0,0,0.5)]",
        ghost: "hover:bg-white/40 dark:hover:bg-slate-900/40 hover:text-accent-foreground backdrop-blur-sm",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4",
        sm: "h-8 rounded-md px-3",
        lg: "h-10 rounded-md px-6",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
