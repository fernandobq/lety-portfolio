import Link from "next/link";
import { Heading, Text } from "@/components/ui";
import { getProjects } from "@/lib/projects";

const nav = [
  { href: "#work", label: "Work" },
  { href: "/projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Home() {
  const projects = getProjects();
  return (
    <div className="flex min-h-full flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <header className="sticky top-0 z-10 border-b border-zinc-200/80 bg-zinc-50/90 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/90">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-6 py-4">
          <Link href="/" className="text-sm font-semibold tracking-tight">
            Lety
          </Link>
          <nav aria-label="Primary">
            <ul className="flex flex-wrap gap-6 text-sm text-zinc-600 dark:text-zinc-400">
              {nav.map((item) => (
                <li key={item.href}>
                  {item.href.startsWith("/") ? (
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-50"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-50"
                    >
                      {item.label}
                    </a>
                  )}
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
          <Text variant="eyebrow">Portfolio</Text>
          <Heading level={1} id="hero-heading" className="mt-4">
            Hello, I&apos;m Lety.
          </Heading>
          <Text variant="lead" className="mt-6 max-w-xl">
            A short line about what you do and what makes your work distinct.
            Replace this with your own introduction.
          </Text>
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
            <Heading level={2} id="work-heading">
              Selected work
            </Heading>
            <Text variant="muted" className="mt-3 max-w-xl">
              Recent projects from the catalog. Open a card for the full case
              study, or browse everything on the projects page.
            </Text>
            <p className="mt-6">
              <Link
                href="/projects"
                className="text-sm font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 transition hover:decoration-zinc-500 dark:text-zinc-50 dark:decoration-zinc-600 dark:hover:decoration-zinc-400"
              >
                View all projects →
              </Link>
            </p>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2">
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400"
                  >
                    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 transition group-hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/40 dark:group-hover:border-zinc-700">
                      <div className="aspect-4/3 overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={project.thumbnail}
                          alt=""
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                        />
                      </div>
                      <div className="p-5">
                        <Text
                          as="span"
                          variant="small"
                          className="font-medium text-zinc-900 dark:text-zinc-50"
                        >
                          {project.name}
                        </Text>
                        <Text as="span" variant="caption" className="mt-1 block">
                          {project.collection} · {project.date}
                        </Text>
                      </div>
                    </div>
                  </Link>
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
          <Heading level={2} id="about-heading">
            About
          </Heading>
          <Text variant="muted" className="mt-6 max-w-xl">
            Share your background, tools you use, and what you care about in
            your practice. This section is easy to extend with a photo or
            timeline later.
          </Text>
        </section>

        <section
          id="contact"
          className="border-t border-zinc-200 bg-white py-20 dark:border-zinc-800 dark:bg-zinc-900/40"
          aria-labelledby="contact-heading"
        >
          <div className="mx-auto max-w-3xl px-6">
            <Heading level={2} id="contact-heading">
              Contact
            </Heading>
            <Text variant="muted" className="mt-3 max-w-xl">
              Swap this for an email link, form, or social profiles.
            </Text>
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
