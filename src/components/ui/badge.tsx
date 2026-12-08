import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "success" | "warning" | "muted";
}) {
  const variants = {
    default: "bg-surface-2 text-foreground",
    success: "bg-forest/10 text-forest",
    warning: "bg-champagne/20 text-champagne-2",
    muted: "bg-stone/40 text-charcoal",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
