import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Heading, Text } from "@/components/ui";
import {
  getProjectBySlug,
  getProjectSlugs,
} from "@/lib/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project" };
  }
  return {
    title: project.name,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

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
                  className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-50"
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
        <article className="mx-auto max-w-3xl px-6 pb-24 pt-12 sm:pt-16">
          <nav aria-label="Breadcrumb" className="text-sm text-zinc-500">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link
                  href="/projects"
                  className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-50"
                >
                  Projects
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-zinc-700 dark:text-zinc-300">{project.name}</li>
            </ol>
          </nav>

          <Text variant="eyebrow" className="mt-8">
            {project.collection}
          </Text>
          <Heading level={1} className="mt-3">
            {project.name}
          </Heading>
          <Text variant="muted" className="mt-2">
            {project.date}
          </Text>

          <div className="mt-10 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/40">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.thumbnail}
              alt=""
              className="aspect-16/10 w-full object-cover sm:aspect-2/1"
            />
          </div>

          <Text variant="body" className="mt-10 max-w-xl">
            {project.description}
          </Text>

          <p className="mt-12">
            <Link
              href="/projects"
              className="text-sm font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 transition hover:decoration-zinc-500 dark:text-zinc-50 dark:decoration-zinc-600 dark:hover:decoration-zinc-400"
            >
              ← All projects
            </Link>
          </p>
        </article>
      </main>

      <footer className="mt-auto border-t border-zinc-200 py-8 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-500">
        <p>© {new Date().getFullYear()} Lety. All rights reserved.</p>
      </footer>
    </div>
  );
}
