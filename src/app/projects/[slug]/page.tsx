import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getIssuesUrl,
  getProjectBySlug,
  getProjectPath,
  getProjects,
  getRepoDetails,
  helpTypeLabels,
} from "@/lib/projects";
import { sharedOpenGraph, siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {};
  }

  const path = getProjectPath(project);

  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: path },
    openGraph: {
      ...sharedOpenGraph,
      url: path,
      title: project.name,
      description: project.description,
    },
  };
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const { owner } = getRepoDetails(project.repoUrl);
  const helpLabelId = project.slug + "-help-needed";
  const topicsLabelId = project.slug + "-topics";
  const addedDate = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(project.addedOn));

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Projects",
        item: `${siteUrl}/projects`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: project.name,
        item: `${siteUrl}${getProjectPath(project)}`,
      },
    ],
  };

  return (
    <div className="page text-left">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c"),
        }}
      />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/projects" className="link">
              Projects
            </Link>
          </li>
          <li aria-hidden="true">›</li>
          <li aria-current="page">{project.name}</li>
        </ol>
      </nav>
      <h1>{project.name}</h1>
      {owner ? <p className="text-black/70">By {owner}</p> : null}
      <p className="mt-4 max-w-2xl leading-relaxed">{project.description}</p>
      <div className="mt-4 flex flex-col gap-3 text-sm">
        <div>
          <p id={helpLabelId} className="mb-1.5 font-medium">
            Help needed
          </p>
          <ul className="chip-list" aria-labelledby={helpLabelId}>
            {project.helpTypes.map((helpType) => (
              <li key={helpType} className="chip">
                {helpTypeLabels[helpType]}
              </li>
            ))}
          </ul>
        </div>
        {project.topics.length > 0 ? (
          <div>
            <p id={topicsLabelId} className="mb-1.5 font-medium">
              Topics
            </p>
            <ul className="chip-list" aria-labelledby={topicsLabelId}>
              {project.topics.map((topic) => (
                <li key={topic} className="chip">
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
      <p className="mt-4 text-sm text-black/70">
        <time dateTime={project.addedOn}>Added {addedDate}</time>
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="link break-all font-medium"
        >
          View<span className="sr-only"> {project.name}</span> on GitHub
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a
          href={getIssuesUrl(project)}
          target="_blank"
          rel="noopener noreferrer"
          className="link font-medium"
        >
          Good first issues
          <span className="sr-only"> for {project.name} (opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
