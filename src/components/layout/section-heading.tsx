import * as React from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow && (
        <p className="text-champagne mb-3 text-xs tracking-[0.3em] uppercase">
          {eyebrow}
        </p>
      )}
      <Tag className="text-foreground font-serif text-3xl leading-tight md:text-5xl">
        {title}
      </Tag>
      {description && (
        <p className="text-muted mt-4 text-base leading-relaxed md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
