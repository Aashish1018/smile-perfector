import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90 rounded-[12px]",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-[12px]",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground rounded-[12px]",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 rounded-[12px]",
        ghost: "hover:bg-accent/10 hover:text-accent-foreground rounded-[12px]",
        link: "text-primary underline-offset-4 hover:underline",
        accent: "accent-gradient text-primary-foreground hover:opacity-90 rounded-[12px] shadow-lg shadow-primary/25",
        "accent-outline": "border-2 border-primary text-primary hover:bg-primary/10 rounded-[12px]",
        "ghost-nav": "text-muted-foreground hover:text-foreground rounded-[12px]",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-9 rounded-[12px] px-4 text-xs",
        lg: "h-12 rounded-[12px] px-8 text-base",
        xl: "h-14 rounded-[12px] px-10 text-lg font-semibold",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
