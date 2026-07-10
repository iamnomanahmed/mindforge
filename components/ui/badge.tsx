import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium tracking-wide",
  {
    variants: {
      variant: {
        ember: "bg-ember-500/15 text-ember-300 border border-ember-500/30",
        blue: "bg-temper-blue/15 text-temper-blue border border-temper-blue/30",
        violet: "bg-temper-violet/15 text-temper-violet border border-temper-violet/30",
        neutral: "bg-forge-700 text-parchment-dim border border-forge-500",
      },
    },
    defaultVariants: { variant: "neutral" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
