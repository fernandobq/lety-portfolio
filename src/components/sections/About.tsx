import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";

export function About() {
  return (
    <section className="about">
      <Reveal as="figure" className="about-portrait">
        <Parallax intensity={0.10}>
          <div className="portrait-frame">
            <svg viewBox="0 0 600 800" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="pBg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#4d1f3d" />
                  <stop offset="0.7" stopColor="#7c2f3a" />
                  <stop offset="1" stopColor="#c5512a" />
                </linearGradient>
                <filter id="pBrush">
                  <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={2} seed={9} />
                  <feDisplacementMap in="SourceGraphic" scale={22} />
                </filter>
                <filter id="pGrain">
                  <feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves={2} />
                  <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.22 0" />
                </filter>
              </defs>
              <rect width="600" height="800" fill="url(#pBg)" />
              <g filter="url(#pBrush)">
                <ellipse cx={300} cy={280} rx={115} ry={140} fill="#1a0d18" />
                <path d="M 130 800 L 130 540 Q 180 420 300 410 Q 420 420 470 540 L 470 800 Z" fill="#1a0d18" />
                <path d="M 195 220 Q 200 140 300 140 Q 400 140 405 220 Q 420 280 380 320 L 220 320 Q 180 280 195 220 Z" fill="#0a0509" />
                <ellipse cx={370} cy={280} rx={22} ry={40} fill="#e8965a" opacity={0.35} />
                <path d="M 240 460 L 300 510 L 360 460" fill="none" stroke="#c89a3a" strokeWidth={6} opacity={0.55} />
              </g>
              <rect width="600" height="800" filter="url(#pGrain)" opacity={0.6} />
            </svg>
          </div>
        </Parallax>
        <figcaption className="portrait-cap">
          <span className="cap-num">Self-portrait, after a long studio day</span>
          <span className="cap-meta">oil on linen · 2025</span>
        </figcaption>
      </Reveal>

      <div className="about-text">
        <Reveal as="p" className="about-lead">
          <em>Leticia Villaverde Sicairos</em> is a background painter working between Guadalajara and Los Angeles.
        </Reveal>
        <Reveal as="p">
          She paints environments and concept art for animation, film, and games — the kind of pictures that disappear behind the story they&apos;re carrying. Her work has been part of festival shorts, mid-budget features, and an unannounced number of games she isn&apos;t allowed to talk about yet.
        </Reveal>
        <Reveal as="p">
          Trained in classical painting at La Esmeralda and informally everywhere else, she keeps a plein-air kit in the back of her car and an ongoing argument with herself about whether the sky should be warmer than the ground.
        </Reveal>
        <Reveal as="p" className="about-clients">
          <span className="clients-label">Selected clients</span>
          <span className="clients-list">
            Studio Marrow · Cradlewood Pictures · Penumbra Studios · Verano Animation · Halflight Games · Folio Magazine · the occasional restaurant mural
          </span>
        </Reveal>
      </div>
    </section>
  );
}
