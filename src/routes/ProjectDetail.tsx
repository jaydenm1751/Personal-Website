
import { Link, useParams } from "react-router-dom";
import projectsData from "../data/projects.json";
import type { Project } from "../data/project.types";

const projects: Project[] = projectsData.projects as Project[];

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((entry) => entry.slug === slug);

  if (!project) {
    return (
      <main className="project-detail-page">
        <p className="eyebrow">PROJECT NOT FOUND</p>
        <h1>That project doesn't exist.</h1>
        <Link to="/projects" data-log="project-detail:not-found-back">← Back to projects</Link>
      </main>
    );
  }

  return (
    <main className="project-detail-page">
      <Link className="back-link" to="/projects" data-log="project-detail:back-to-projects">
        ← All projects
      </Link>
      <p className="eyebrow">{project.category}</p>
      <h1>{project.title}</h1>
      <p>{project.description}</p>
      {project.date && <p>{project.date}</p>}
      <ul className="project-tags" aria-label="Technologies">
        {project.technologies.map((technology) => (
          <li className="project-tag" key={technology}>{technology}</li>
        ))}
      </ul>
    </main>
  );
}
