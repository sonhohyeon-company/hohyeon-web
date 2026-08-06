import { marked, Renderer } from "marked";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character] ?? character);
}

function markdownHtml(markdown: string) {
  const renderer = new Renderer();
  renderer.html = ({ text }) => `<p>${escapeHtml(text)}</p>`;
  renderer.link = function ({ href, title, tokens }) {
    const text = this.parser.parseInline(tokens);
    const safe = /^(https?:|mailto:|\/|#)/i.test(href);
    if (!safe) return text;
    const titleAttribute = title ? ` title="${escapeHtml(title)}"` : "";
    const isExternal = /^https?:/i.test(href);
    const external = isExternal ? ' target="_blank" rel="noreferrer noopener"' : "";
    const newWindowNotice = isExternal ? '<span class="sr-only"> (새 창에서 열림)</span>' : "";
    return `<a href="${escapeHtml(href)}"${titleAttribute}${external}>${text}${newWindowNotice}</a>`;
  };
  renderer.image = ({ href, title, text }) => {
    if (!/^https?:/i.test(href)) return "";
    const titleAttribute = title ? ` title="${escapeHtml(title)}"` : "";
    return `<img src="${escapeHtml(href)}" alt="${escapeHtml(text)}"${titleAttribute} loading="lazy">`;
  };
  return marked.parse(markdown, { async: false, gfm: true, breaks: true, renderer }) as string;
}

export function MarkdownContent({ content, className = "" }: { content: string; className?: string }) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: markdownHtml(content) }}/>;
}
