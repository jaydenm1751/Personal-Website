import Markdown from "react-markdown";
import getHeadings from "./getHeadings";

export default function ProjectDescription({ markdown }: { markdown: string }) {

  const headings = getHeadings(markdown)
    .filter(({ depth }) => depth === 2)
    .map(({ text }) => ({
      text,
      id: text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
    }));

  return (
    <section className="project-desc">
       {/* headings.length > 0 && (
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
      )*/}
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
