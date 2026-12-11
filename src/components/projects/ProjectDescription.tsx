import Markdown from "react-markdown";

export default function ProjectDescription({ markdown }: { markdown: string }) {
  return (
    <section className="project-desc">
      <Markdown>{markdown}</Markdown>
    </section>
  );
}
