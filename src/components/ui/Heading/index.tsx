import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
type HeadingVariant = "hero-name" | "section" | "plate" | "spread";

const variantClass: Record<HeadingVariant, string> = {
  "hero-name": "hero-name",
  "section":   "head-title",
  "plate":     "work-title",
  "spread":    "spread-title",
};

type HeadingProps = {
  level?: HeadingLevel;
  variant?: HeadingVariant;
  as?: ElementType;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<"h1">, "children">;

export function Heading({
  level = 2,
  variant = "plate",
  as,
  className,
  children,
  ...rest
}: HeadingProps) {
  const Tag = (as ?? (`h${level}` as ElementType)) as ElementType;
  return (
    <Tag className={cn(variantClass[variant], className)} {...rest}>
      {children}
    </Tag>
  );
}
