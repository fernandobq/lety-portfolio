import type { ElementType, ReactNode, ComponentPropsWithoutRef } from "react";

type RevealProps<T extends ElementType = "div"> = {
  as?: T;
  delayMs?: number;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children">;

/**
 * Server component. Marks its child element with `data-reveal` and an optional
 * inline transitionDelay so RevealRoot's IntersectionObserver picks it up.
 */
export function Reveal<T extends ElementType = "div">({
  as,
  delayMs = 0,
  children,
  style,
  ...rest
}: RevealProps<T>) {
  const Tag = (as ?? "div") as ElementType;
  const merged = delayMs > 0 ? { ...style, transitionDelay: `${delayMs}ms` } : style;
  return (
    <Tag data-reveal="" style={merged} {...rest}>
      {children}
    </Tag>
  );
}
