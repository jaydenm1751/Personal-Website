import type { Project } from "../../data/project.types";

export default function ProjectIntro({ project }: { project: Project }) {
  return (
    <header className="project-intro">
      <p className="eyebrow">{project.category}</p>
      <h1>{project.title}</h1>
      {/*<p>{project.description}</p> */}
      {project.date && <p>{project.date}</p>}
      <ul className="project-tags" aria-label="Technologies">
        {project.technologies.map((technology) => (
          <li className="project-tag" key={technology}>{technology}</li>
        ))}
      </ul>
      {project.status === "Public" && project.repositoryUrl && (
        <a
          href={project.repositoryUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-log={`project-detail:github:${project.slug}`}
        >
          View repository on GitHub ↗
        </a>
      )}
    </header>
  );
}
