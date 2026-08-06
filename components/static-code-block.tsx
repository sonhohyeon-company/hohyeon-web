const tokenPattern = /(<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|<\/?[A-Za-z][\w.:-]*|\/?>|@[A-Za-z_$][\w$]*|\b\d+(?:\.\d+)?\b|[A-Za-z_$][\w$-]*|===|!==|=>|==|!=|<=|>=|&&|\|\||\?\?|\+\+|--|[{}()[\].,;:?=+*/%!&|<>-])/g;

const keywords = new Set([
  "as", "async", "await", "break", "case", "catch", "class", "const", "continue",
  "default", "delete", "do", "else", "export", "extends", "false", "finally", "for",
  "from", "function", "if", "implements", "import", "in", "instanceof", "interface",
  "let", "new", "null", "private", "protected", "public", "readonly", "return", "static",
  "super", "switch", "this", "throw", "true", "try", "type", "typeof", "undefined",
  "var", "void", "while", "with", "yield",
]);

function tokenClass(token: string, inTag: boolean, source: string, end: number) {
  if (token.startsWith("//") || token.startsWith("/*") || token.startsWith("<!--")) return "comment";
  if (token.startsWith('"') || token.startsWith("'") || token.startsWith("`")) return "string";
  if (token.startsWith("<") && /^<\/?[A-Za-z]/.test(token)) return "tag";
  if (inTag && /^[A-Za-z_$]/.test(token)) return "attribute";
  if (token.startsWith("@")) return "decorator";
  if (/^\d/.test(token)) return "number";
  if (keywords.has(token)) return "keyword";
  if (/^[A-Z]/.test(token)) return "type";
  if (/^[A-Za-z_$]/.test(token) && /^\s*\(/.test(source.slice(end))) return "function";
  if (/^[A-Za-z_$]/.test(token)) return "identifier";
  return "punctuation";
}

export function StaticCodeBlock({ source, label }: { source: string; label: string }) {
  const nodes: React.ReactNode[] = [];
  let cursor = 0;
  let inTag = false;
  for (const match of source.matchAll(tokenPattern)) {
    const index = match.index ?? 0;
    if (index > cursor) nodes.push(source.slice(cursor, index));
    const token = match[0];
    const className = tokenClass(token, inTag, source, index + token.length);
    nodes.push(<span className={`code-token ${className}`} key={`${index}-${token}`}>{token}</span>);
    if (/^<\/?[A-Za-z]/.test(token)) inTag = true;
    if (inTag && (token === ">" || token === "/>")) inTag = false;
    cursor = index + match[0].length;
  }
  if (cursor < source.length) nodes.push(source.slice(cursor));

  return <pre className="framework-source" aria-label={label}><code>{nodes}</code></pre>;
}
