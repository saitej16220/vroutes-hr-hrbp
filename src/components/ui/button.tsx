import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-all duration-200 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066FF] disabled:pointer-events-none disabled:opacity-50 cursor-pointer [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-1",
  {
    variants: {
      variant: {
        primary:
          "bg-[#0066FF] text-white shadow-sm shadow-[#0066FF]/20 hover:bg-[#0052CC] hover:shadow-md hover:shadow-[#0066FF]/30 active:translate-y-[0.5px]",
        secondary:
          "bg-[#EEF5FF] text-[#0066FF] hover:bg-[#DCEBFF] hover:shadow-sm border border-[#0066FF]/15",
        outline:
          "border border-slate-300 bg-white text-[#0B1220] hover:border-[#0066FF]/40 hover:bg-[#F4F8FF] hover:text-[#0066FF] hover:shadow-sm",
        ghost:
          "text-slate-700 hover:bg-[#F4F8FF] hover:text-[#0066FF]",
        white:
          "bg-white text-[#0066FF] shadow-sm hover:bg-[#F4F8FF] hover:shadow-md font-semibold",
        whiteOutline:
          "border border-white/40 bg-white/10 text-white hover:bg-white/20 hover:shadow-sm",
      },
      size: {
        sm: "h-9 px-4 text-xs",
        md: "h-11 px-5 text-sm",
        lg: "h-12 px-6 text-sm sm:text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
