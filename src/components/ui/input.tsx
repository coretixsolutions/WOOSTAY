import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "border-border bg-surface text-foreground placeholder:text-muted focus:ring-champagne/60 h-11 w-full rounded-xl border px-4 text-sm focus:ring-2 focus:outline-none",
      className
    )}
    {...props}
  />
));
Input.displayName = "Input";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "border-border bg-surface text-foreground placeholder:text-muted focus:ring-champagne/60 w-full rounded-xl border px-4 py-3 text-sm focus:ring-2 focus:outline-none",
      className
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";
