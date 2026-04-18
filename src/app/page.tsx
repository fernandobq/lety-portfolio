const nav = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Home() {
  return (
    <div className="flex min-h-full flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <header className="sticky top-0 z-10 border-b border-zinc-200/80 bg-zinc-50/90 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/90">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-6 py-4">
          <a href="#" className="text-sm font-semibold tracking-tight">
            Lety
          </a>
          <nav aria-label="Primary">
            <ul className="flex gap-6 text-sm text-zinc-600 dark:text-zinc-400">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-50"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <section
          className="mx-auto max-w-3xl px-6 pb-24 pt-20 sm:pt-28"
          aria-labelledby="hero-heading"
        >
          <p className="text-sm font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-500">
            Portfolio
          </p>
          <h1
            id="hero-heading"
            className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl"
          >
            Hello, I&apos;m Lety.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            A short line about what you do and what makes your work distinct.
            Replace this with your own introduction.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#work"
              className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              View work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-zinc-300 px-6 py-3 text-sm font-medium transition hover:border-zinc-400 hover:bg-zinc-100/80 dark:border-zinc-700 dark:hover:border-zinc-600 dark:hover:bg-zinc-900/80"
            >
              Get in touch
            </a>
          </div>
        </section>

        <section
          id="work"
          className="border-t border-zinc-200 bg-white py-20 dark:border-zinc-800 dark:bg-zinc-900/40"
          aria-labelledby="work-heading"
        >
          <div className="mx-auto max-w-3xl px-6">
            <h2
              id="work-heading"
              className="text-2xl font-semibold tracking-tight"
            >
              Selected work
            </h2>
            <p className="mt-3 max-w-xl text-zinc-600 dark:text-zinc-400">
              Add project cards or case studies here. Each block can link to a
              detail page when you&apos;re ready.
            </p>
            <ul className="mt-12 grid gap-6 sm:grid-cols-2">
              {[1, 2, 3, 4].map((n) => (
                <li
                  key={n}
                  className="aspect-[4/3] rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-800/50"
                >
                  <div className="flex h-full flex-col justify-end p-5">
                    <span className="text-sm font-medium">Project {n}</span>
                    <span className="text-xs text-zinc-500 dark:text-zinc-500">
                      Role · Year
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="about"
          className="mx-auto max-w-3xl px-6 py-20"
          aria-labelledby="about-heading"
        >
          <h2
            id="about-heading"
            className="text-2xl font-semibold tracking-tight"
          >
            About
          </h2>
          <p className="mt-6 max-w-xl leading-relaxed text-zinc-600 dark:text-zinc-400">
            Share your background, tools you use, and what you care about in
            your practice. This section is easy to extend with a photo or
            timeline later.
          </p>
        </section>

        <section
          id="contact"
          className="border-t border-zinc-200 bg-white py-20 dark:border-zinc-800 dark:bg-zinc-900/40"
          aria-labelledby="contact-heading"
        >
          <div className="mx-auto max-w-3xl px-6">
            <h2
              id="contact-heading"
              className="text-2xl font-semibold tracking-tight"
            >
              Contact
            </h2>
            <p className="mt-3 max-w-xl text-zinc-600 dark:text-zinc-400">
              Swap this for an email link, form, or social profiles.
            </p>
            <p className="mt-8">
              <a
                href="mailto:hello@example.com"
                className="text-lg font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 transition hover:decoration-zinc-500 dark:text-zinc-50 dark:decoration-zinc-600 dark:hover:decoration-zinc-400"
              >
                hello@example.com
              </a>
            </p>
          </div>
        </section>
      </main>

      <footer className="mt-auto border-t border-zinc-200 py-8 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-500">
        <p>© {new Date().getFullYear()} Lety. All rights reserved.</p>
      </footer>
    </div>
  );
}
