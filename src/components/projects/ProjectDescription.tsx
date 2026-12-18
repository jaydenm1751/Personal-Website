import Markdown from "react-markdown";
import type { ProjectHeading } from "../../data/project.types";

interface ProjectDescriptionProps {
  markdown: string;
  headings: ProjectHeading[];
}

export default function ProjectDescription({
  markdown,
  headings,
}: ProjectDescriptionProps) {

  return (
    <section className="project-desc">
      <div className="project-writeup">
        <Markdown
          components={{
            h2({ children }) {
              const heading = headings.find(({ text }) => text === children);
              return <h2 id={heading?.id}>{children}</h2>;
            },
          }}
        >
          {markdown}
        </Markdown>
      </div>
    </section>
  );
}
