import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TopBar } from "@/components/layout/TopBar";
import { PaperNoise } from "@/components/layout/PaperNoise";
import { Colophon } from "@/components/layout/Colophon";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { RichText } from "@/components/ui/RichText";
import { PlateTitle, plateTitleString } from "@/components/sections/PlateTitle";
import {
  getPlateBySlug,
  getPlateSlugs,
  getAdjacentPlates,
  getPlates,
} from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getPlateSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const plate = getPlateBySlug(slug);
  if (!plate) return { title: "Plate" };
  const title = plateTitleString(plate.title);
  return {
    title,
    description: plate.meta,
  };
}

export default async function PlatePage({ params }: Props) {
  const { slug } = await params;
  const plate = getPlateBySlug(slug);
  if (!plate) notFound();

  const adjacent = getAdjacentPlates(slug);
  const ordered = getPlates();
  const idx = ordered.findIndex((p) => p.slug === slug);

  return (
    <>
      <PaperNoise />
      <TopBar />
      <main id="top">
        <article className="spread">
          <Reveal as="figure" className="spread-art">
            <Parallax intensity={plate.parallax}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={plate.thumbnail} alt="" />
            </Parallax>
          </Reveal>

          <Reveal as="div" className="spread-text">
            <span className="spread-num">Plate {plate.number}</span>
            <h1 className="spread-title"><PlateTitle title={plate.title} /></h1>
            <p className="spread-meta">{plate.meta}</p>
            <div className="spread-notes">
              {plate.notes.map((p, i) => (
                <p key={i}><RichText text={p} /></p>
              ))}
            </div>

            {adjacent ? (
              <nav className="spread-nav" aria-label="Plate navigation">
                <Link className="spread-prev" href={`/projects/${adjacent.prev.slug}`}>
                  ← {plateTitleString(adjacent.prev.title)}
                </Link>
                <span className="spread-pager">
                  {String(idx + 1).padStart(2, "0")} / {String(ordered.length).padStart(2, "0")}
                </span>
                <Link className="spread-next" href={`/projects/${adjacent.next.slug}`}>
                  {plateTitleString(adjacent.next.title)} →
                </Link>
              </nav>
            ) : null}
          </Reveal>
        </article>

        <div className="contact">
          <Colophon />
        </div>
      </main>
    </>
  );
}
