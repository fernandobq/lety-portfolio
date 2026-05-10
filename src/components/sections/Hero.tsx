import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import type { Plate } from "@/types/project";

export function Hero({ heroPlate }: { heroPlate: Plate }) {
  return (
    <section className="hero">
      <div className="hero-grid">
        <Reveal as="div" className="hero-eyebrow">
          <span className="rule rule-x" />
          <span className="eyebrow-text">
            N<em>°</em> 01 — Background Painter at large
          </span>
        </Reveal>

        <Reveal as="h1" className="hero-name" aria-label="Leticia Villaverde Sicairos">
          <span className="name-line line-1"><em>Leticia</em></span>
          <span className="name-line line-2">Villaverde</span>
          <span className="name-line line-3"><em>Sicairos</em></span>
        </Reveal>

        <Reveal as="figure" className="hero-art">
          <Parallax intensity={heroPlate.parallax}>
            <div className="art-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={heroPlate.thumbnail}
                alt="Sunset forest with figure between two trees"
                loading="eager"
              />
            </div>
          </Parallax>
          <figcaption className="art-cap">
            <span className="cap-num">↳ Plate I</span>
            <span className="cap-title">
              <em>Cinder &amp; Bloom</em>, dawn study
            </span>
            <span className="cap-meta">gouache · digital · 2024</span>
          </figcaption>
        </Reveal>

        <Reveal as="p" className="hero-tagline">
          I paint the air <em>between</em> things —<br />
          atmospheric environments &amp; concept work for animation, film, and games.
        </Reveal>

        <Reveal as="div" className="hero-foot">
          <a className="scroll-cue" href="#works">
            <span className="cue-rule" />
            <span className="cue-label">Selected Works</span>
            <span className="cue-arrow">↓</span>
          </a>
          <span className="hero-foot-meta">
            Based in Guadalajara &amp; everywhere the light is good.
          </span>
        </Reveal>
      </div>
    </section>
  );
}
