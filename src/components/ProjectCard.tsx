
import Link from "next/link";
import {
  getIssuesUrl,
  getProjectPath,
  getRepoDetails,
  helpTypeLabels,
  type Project,
} from "@/lib/projects";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { owner, displayLabel } = getRepoDetails(project.repoUrl);

  const helpLabelId = `${project.slug}-help-needed`;
  const topicsLabelId = `${project.slug}-topics`;

  const goodFirstIssuesUrl = getIssuesUrl(project);

  return (
    <article className="flex h-full flex-col rounded-lg border border-black/10 bg-white p-6 text-left shadow-sm transition-shadow focus-within:border-black/20 focus-within:shadow-md hover:border-black/20 hover:shadow-md motion-reduce:transition-none">
      <h2 className="text-lg font-semibold">
        <Link href={getProjectPath(project)} className="link">
          {project.name}
        </Link>
      </h2>
      {owner ? <p className="mt-1.5 text-sm text-black/70">By {owner}</p> : null}
      <p className="mt-3 flex-1 text-sm leading-relaxed text-black/85">{project.description}</p>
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
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-5 text-xs text-black/65">
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link break-all text-sm font-medium"
          >
            {displayLabel}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href={goodFirstIssuesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link text-sm font-medium"
          >
            Good first issues
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <time dateTime={project.addedOn}>Added {project.addedOn}</time>
      </div>
    </article>
  );
}
