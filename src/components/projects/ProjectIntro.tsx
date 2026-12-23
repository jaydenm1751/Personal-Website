import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "../../data/project.types";

interface ProjectIntroProps {
  project: Project;
}

export default function ProjectIntro({ project }: ProjectIntroProps) {
  const facts = [
    ["Date", project.date],
    ["Project type", project.projectType],
    ["Scope", project.scope],
    ["Stack", project.technologies.join(", ")],
    ["My role", project.role],
    ["Result", project.result],
  ].filter(([, value]) => value);

  const repository = project.status === "Public" && project.repositoryUrl;

  return (
    <header className="project-intro">
      <div className="project-intro-copy">
        <p className="eyebrow">{project.category}</p>
        <h1>{project.title}</h1>
        <p className="project-summary">{project.description}</p>
        {repository && (
          <a
            className="project-repository"
            href={repository}
            target="_blank"
            rel="noopener noreferrer"
            data-log={`project-detail:github:${project.slug}`}
          >
            <Github size={16} aria-hidden="true" />
            View repository on GitHub
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        )}
      </div>

      {facts.length > 0 && (
        <div className="project-facts">
          <dl>
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </header>
  );
}
