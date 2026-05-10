import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

type TextVariant = "body" | "muted" | "lead" | "eyebrow" | "small" | "caption";

const variantStyles: Record<TextVariant, string> = {
  body: "text-base leading-relaxed text-zinc-700 dark:text-zinc-300",
  muted: "text-base leading-relaxed text-zinc-600 dark:text-zinc-400",
  lead: "text-lg leading-relaxed text-zinc-600 dark:text-zinc-400",
  eyebrow:
    "text-sm font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-500",
  small: "text-sm text-zinc-600 dark:text-zinc-400",
  caption: "text-xs text-zinc-500 dark:text-zinc-500",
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
    <Tag className={cn(variantStyles[variant], className)} {...rest}>
      {children}
    </Tag>
  );
}
