import Link from "next/link";
import type { Metadata } from "next";
import { Heading, Text } from "@/components/ui";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected projects and case studies.",
};

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <div className="flex min-h-full flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <header className="sticky top-0 z-10 border-b border-zinc-200/80 bg-zinc-50/90 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/90">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-6 py-4">
          <Link
            href="/"
            className="text-sm font-semibold tracking-tight transition-colors hover:text-zinc-600 dark:hover:text-zinc-300"
          >
            Lety
          </Link>
          <nav aria-label="Primary">
            <ul className="flex gap-6 text-sm text-zinc-600 dark:text-zinc-400">
              <li>
                <Link
                  href="/projects"
                  className="font-medium text-zinc-900 dark:text-zinc-50"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/#about"
                  className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-50"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/#contact"
                  className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-50"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section
          className="mx-auto max-w-3xl px-6 pb-24 pt-16 sm:pt-20"
          aria-labelledby="projects-heading"
        >
          <Text variant="eyebrow">Work</Text>
          <Heading level={1} id="projects-heading" className="mt-4">
            Projects
          </Heading>
          <Text variant="muted" className="mt-4 max-w-xl">
            A curated list of case studies and experiments. Replace dummy copy
            with final narratives when ready.
          </Text>

          <ul className="mt-14 grid gap-8 sm:grid-cols-2">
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
        </section>
      </main>

      <footer className="mt-auto border-t border-zinc-200 py-8 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-500">
        <p>© {new Date().getFullYear()} Lety. All rights reserved.</p>
      </footer>
    </div>
  );
}
