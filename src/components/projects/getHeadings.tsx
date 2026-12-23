import { unified } from "unified";
import remarkParse from "remark-parse";

export default function getHeadings(markdown: string){
  const tree = unified().use(remarkParse).parse(markdown);

  const headings: {
    depth: number;
    text: string;
  }[] = [];

  function visit(node: any){
    if (node.type === "heading"){
        const text = node.children
            .filter((child: any) => child.type === "text")
            .map((child: any) => child.value)
            .join("");
        

        headings.push({
            depth: node.depth,
            text,
        });
    }
    if (node.children){
        node.children.forEach(visit);
    }
  }
  visit(tree);
  return headings;
  
}