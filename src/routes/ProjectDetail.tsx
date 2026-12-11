import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";
import ProjectIntro from "../components/projects/ProjectIntro";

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
      <ProjectIntro project={project} />
    </main>
  );
}
