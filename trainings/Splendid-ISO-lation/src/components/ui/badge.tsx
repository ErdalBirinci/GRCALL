import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-white shadow-sm text-[#323639] hover:bg-[#FAF8F5]",
        secondary:
          "border-transparent bg-[#EFECE5] text-[#757779] hover:bg-[#E8E6E1]",
        destructive:
          "border border-rose-500/20 bg-rose-500/10 text-rose-500 shadow hover:bg-rose-500/20",
        outline: "text-[#323639] border-[#E8E6E1]",
        success:
          "border border-emerald-500/20 bg-emerald-500/10 text-emerald-500 shadow hover:bg-emerald-500/20",
        warning:
          "border border-amber-500/20 bg-amber-500/10 text-amber-500 shadow hover:bg-amber-500/20",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps {
  className?: string;
  variant?:
    | "default"
    | "secondary"
    | "destructive"
    | "outline"
    | "success"
    | "warning"
    | null
    | undefined;
  children?: React.ReactNode;
}

function Badge({
  className,
  variant,
  ...props
}: BadgeProps & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
