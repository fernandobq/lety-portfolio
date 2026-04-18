import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
type HeadingSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

const sizeStyles: Record<HeadingSize, string> = {
  xs: "text-base font-semibold tracking-tight",
  sm: "text-lg font-semibold tracking-tight",
  md: "text-2xl font-semibold tracking-tight",
  lg: "text-3xl font-semibold tracking-tight",
  xl: "text-4xl font-semibold tracking-tight sm:text-5xl",
  "2xl": "text-5xl font-semibold tracking-tight sm:text-6xl",
};

const defaultSizeForLevel: Record<HeadingLevel, HeadingSize> = {
  1: "xl",
  2: "md",
  3: "sm",
  4: "sm",
  5: "xs",
  6: "xs",
};

type HeadingProps = {
  level?: HeadingLevel;
  size?: HeadingSize;
  as?: ElementType;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<"h1">, "children">;

export function Heading({
  level = 2,
  size,
  as,
  className,
  children,
  ...rest
}: HeadingProps) {
  const Tag = (as ?? (`h${level}` as ElementType)) as ElementType;
  const resolvedSize = size ?? defaultSizeForLevel[level];

  return (
    <Tag className={cn(sizeStyles[resolvedSize], className)} {...rest}>
      {children}
    </Tag>
  );
}
