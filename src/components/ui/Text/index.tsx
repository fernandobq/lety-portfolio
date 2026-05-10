import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type TextVariant =
  | "eyebrow"
  | "cap-num"
  | "work-meta"
  | "tagline"
  | "blurb"
  | "body"
  | "colophon"
  | "head-tag";

const variantClass: Record<TextVariant, string> = {
  "eyebrow":   "label",
  "cap-num":   "cap-num",
  "work-meta": "work-meta",
  "tagline":   "hero-tagline",
  "blurb":     "work-blurb",
  "body":      "spread-notes",
  "colophon":  "col-line",
  "head-tag":  "head-tag",
};

type TextProps<T extends ElementType = "p"> = {
  variant?: TextVariant;
  as?: T;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children">;

export function Text<T extends ElementType = "p">({
  variant = "body",
  as,
  className,
  children,
  ...rest
}: TextProps<T>) {
  const Tag = (as ?? "p") as ElementType;
  return (
    <Tag className={cn(variantClass[variant], className)} {...rest}>
      {children}
    </Tag>
  );
}
