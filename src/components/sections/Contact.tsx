import { Reveal } from "@/components/motion/Reveal";
import { Colophon } from "@/components/layout/Colophon";

export function Contact() {
  return (
    <section className="contact" id="contact">
      <Reveal as="div" className="contact-eyebrow">
        <span className="rule rule-x" />
        <span>§ IV — Get in touch</span>
      </Reveal>

      <Reveal as="h2" className="contact-prompt">
        <em>Would you</em> like<br />
        to make something<br />
        <em>together?</em>
      </Reveal>

      <div className="contact-grid">
        <Reveal as="a" className="contact-item contact-primary" href="mailto:leticia@villaverdesicairos.art">
          <span className="ci-label">Email</span>
          <span className="ci-value">leticia@villaverdesicairos.art</span>
          <span className="ci-arrow">↗</span>
        </Reveal>
        <Reveal as="a" className="contact-item" href="https://artstation.com/letyvs" target="_blank" rel="noopener">
          <span className="ci-label">Portfolio</span>
          <span className="ci-value">ArtStation / letyvs</span>
          <span className="ci-arrow">↗</span>
        </Reveal>
        <Reveal as="a" className="contact-item" href="https://instagram.com/lety.paints" target="_blank" rel="noopener">
          <span className="ci-label">Studio diary</span>
          <span className="ci-value">Instagram / @lety.paints</span>
          <span className="ci-arrow">↗</span>
        </Reveal>
      </div>

      <Colophon />
    </section>
  );
}
