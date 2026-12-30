import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-wide uppercase transition-colors",
  {
    variants: {
      variant: {
        default: "bg-surface-subtle text-ink-muted border border-hairline",
        accent: "bg-accent-soft text-accent border border-accent/20",
        spicy: "bg-red-500/12 text-red-700 dark:text-red-300 border border-red-500/20",
        vegan: "bg-emerald-600/12 text-emerald-800 dark:text-emerald-300 border border-emerald-600/20",
        glass: "bg-black/45 text-white/95 backdrop-blur-md border border-white/15",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
