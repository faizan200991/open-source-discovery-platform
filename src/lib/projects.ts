import projectsData from "@/data/projects.json";

export const helpTypes = ["code", "docs", "design", "testing"] as const;

export type HelpType = (typeof helpTypes)[number];

// Shared by the submit form and the project cards, so both use the same wording.
export const helpTypeLabels: Record<HelpType, string> = {
  code: "Code",
  docs: "Docs and writing",
  design: "Design and accessibility",
  testing: "Testing and review",
};

export interface Project {
  id: number;
  name: string;
  slug: string;
  repoUrl: string;
  description: string;
  addedOn: string;
  helpTypes: HelpType[];
  topics: string[];
}

// JSON imports type `helpTypes` as plain strings, so narrow them here.
// The site owner checks each listing's help types when adding it.
const allProjects = projectsData as Project[];

export function getProjects(items: readonly Project[] = allProjects): Project[] {
  return [...items].sort((a, b) => {
    const byDate = b.addedOn.localeCompare(a.addedOn);
    if (byDate !== 0) {
      return byDate;
    }
    return b.id - a.id;
  });
}

export function getProjectBySlug(
  slug: string,
  items: readonly Project[] = allProjects,
): Project | undefined {
  return items.find((project) => project.slug === slug);
}

export function getProjectPath(project: Pick<Project, "slug">): string {
  return `/projects/${project.slug}`;
}

export function getRepoDetails(repoUrl: string): {
  owner: string;
  displayLabel: string;
} {
  try {
    const parsed = new URL(repoUrl);
    const segments = parsed.pathname.split("/").filter(Boolean);
    const owner = segments[0] ?? "";
    const repo = (segments[1] ?? "").replace(/\.git$/i, "");

    if (owner && repo) {
      return {
        owner,
        displayLabel: `${parsed.hostname}/${owner}/${repo}`,
      };
    }

    return {
      owner,
      displayLabel: `${parsed.hostname}${parsed.pathname}`.replace(/\/+$/, ""),
    };
  } catch {
    return {
      owner: "",
      displayLabel: repoUrl.replace(/^https?:\/\//, ""),
    };
  }
}

export function getIssuesUrl(project: Pick<Project, "repoUrl">): string {
  return `${project.repoUrl.replace(/\/$/, "")}/issues?q=is%3Aopen+label%3A%22good+first+issue%22`;
}
