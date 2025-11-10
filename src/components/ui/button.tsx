import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-[#7030A0] text-white hover:bg-[#7030A0]/90 shadow-lg hover:shadow-[0_0_30px_rgba(112,48,160,0.4)] hover:scale-105 active:scale-95",
        outline:
          "border-2 border-[#7030A0] text-[#7030A0] hover:bg-[#7030A0] hover:text-white",
        ghost: "hover:bg-[#F5F6FA] hover:text-[#181C20]",
        link: "text-[#7030A0] underline-offset-4 hover:underline",
        secondary: "bg-[#F5F6FA] text-[#181C20] hover:bg-[#E5E7EB]",
      },
      size: {
        default: "h-11 px-6 py-2.5",
        sm: "h-9 px-4 text-xs",
        lg: "h-14 px-8 text-base",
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
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
