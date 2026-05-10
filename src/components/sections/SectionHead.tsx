import type { ReactNode } from "react";

type Props = {
  id?: string;
  tag: string;
  /** Title with structured emphasis: e.g. ['Selected ', 'Works', ''] */
  before?: string;
  emphasis: string;
  after?: string;
  meta?: ReactNode;
};

export function SectionHead({ id, tag, before, emphasis, after, meta }: Props) {
  return (
    <section className="section-head" id={id}>
      <div className="head-grid">
        <span className="head-tag">{tag}</span>
        <h2 className="head-title">
          {before ?? ""}<em>{emphasis}</em>{after ?? ""}
        </h2>
        {meta ? <div className="head-meta">{meta}</div> : null}
      </div>
    </section>
  );
}
