import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";
import ProjectIntro from "../components/projects/ProjectIntro";
import ProjectDescription from "../components/projects/ProjectDescription";
import getHeadings from "../components/projects/getHeadings";
import ProjectTOC from "../components/projects/ProjectTOC";

const descriptions = import.meta.glob<string>("../content/projects/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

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

  const markdown = descriptions[`../content/projects/${project.slug}.md`];

  const headings = getHeadings(markdown ?? "")
    .filter(({ depth }) => depth === 2)
    .map(({ text }) => ({
      text,
      id: text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
    }));

  return (
    <main className="project-detail-page">
      <Link
        className="back-link"
        to="/projects"
        data-log="project-detail:back-to-projects"
      >
        ← All projects
      </Link>

      <div className="project-layout">
        {headings.length > 0 && (
          <ProjectTOC headings={headings} />
        )}

        <div className="project-content">
          <ProjectIntro project={project} />

          {markdown && (
            <ProjectDescription
              markdown={markdown}
              headings={headings}
            />
          )}
        </div>
      </div>
    </main>
  );
}
