import type { Project, ProjectHeading } from "../../data/project.types";

interface ProjecIntroProps {
  project: Project;
  headings: ProjectHeading[];
}

export default function ProjectIntro({ project, headings, }: ProjecIntroProps) {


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
      { headings.length > 0 && (
        <nav className="project-toc" aria-label="On this page">
          <p className="project-toc-title">On this page</p>
          <ul>
            {headings.map(({ id, text }) => (
              <li key={id}>
                <a href={`#${id}`}>{text}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
