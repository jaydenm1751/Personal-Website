import type { ProjectHeading } from "../../data/project.types";

interface ProjectTOCProps {
  headings: ProjectHeading[];
}

export default function ProjectTOC({ headings }: ProjectTOCProps) {
  return (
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
  );
}
