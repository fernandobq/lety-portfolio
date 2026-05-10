import { Fragment } from "react";

/**
 * Splits text on `{{emphasis}}` markers and wraps matched spans in <em>.
 * Server component. Pure string transformation, no HTML injection.
 */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/\{\{([^}]+)\}\}/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <em key={i}>{part}</em>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
