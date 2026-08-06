import { parse, type ParserOptions } from "@babel/parser";
import generate from "@babel/generator";
import postcss from "postcss";

const voidElements = new Set([
  "area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta",
  "param", "source", "track", "wbr",
]);

function htmlTokens(source: string) {
  const tokens: string[] = [];
  let index = 0;

  while (index < source.length) {
    if (source.startsWith("<!--", index)) {
      const end = source.indexOf("-->", index + 4);
      const next = end < 0 ? source.length : end + 3;
      tokens.push(source.slice(index, next));
      index = next;
      continue;
    }

    if (source[index] !== "<") {
      const next = source.indexOf("<", index);
      tokens.push(source.slice(index, next < 0 ? source.length : next));
      index = next < 0 ? source.length : next;
      continue;
    }

    let quote = "";
    let end = index + 1;
    for (; end < source.length; end += 1) {
      const character = source[end];
      if (quote) {
        if (character === quote) quote = "";
      } else if (character === '"' || character === "'") {
        quote = character;
      } else if (character === ">") {
        end += 1;
        break;
      }
    }
    tokens.push(source.slice(index, end));
    index = end;
  }

  return tokens;
}

export function formatHtml(source: string) {
  if (!source.trim()) return "";
  const lines: string[] = [];
  let depth = 0;

  for (const rawToken of htmlTokens(source)) {
    const token = rawToken.trim();
    if (!token) continue;
    const closing = /^<\//.test(token);
    const declaration = /^<!/.test(token);
    const name = token.match(/^<\/?\s*([^\s/>]+)/)?.[1]?.toLowerCase() ?? "";
    const selfClosing = declaration || /\/>$/.test(token) || voidElements.has(name);

    if (closing) depth = Math.max(0, depth - 1);
    lines.push(`${"  ".repeat(depth)}${token}`);
    if (!closing && !selfClosing && token.startsWith("<")) depth += 1;
  }

  return lines.join("\n");
}

export function formatCss(source: string) {
  if (!source.trim()) return "";
  try {
    const root = postcss.parse(source);
    root.cleanRaws();
    return root.toString().replace(/^( +)/gm, (spaces) => " ".repeat(Math.ceil(spaces.length / 2)));
  } catch {
    return source.trim();
  }
}

export function formatJavaScript(source: string) {
  if (!source.trim()) return "";
  try {
    const ast = parse(source, { sourceType: "script" });
    return generate(ast, { comments: true, compact: false, retainLines: false }).code;
  } catch {
    return source.trim();
  }
}

function formatScript(source: string, plugins: NonNullable<ParserOptions["plugins"]>) {
  if (!source.trim()) return "";
  try {
    const ast = parse(source, {
      sourceType: "unambiguous",
      allowAwaitOutsideFunction: true,
      plugins,
    });
    return generate(ast, { comments: true, compact: false, retainLines: false }).code;
  } catch {
    return source.replace(/\r\n?/g, "\n").trim();
  }
}

function formatJsxLayout(source: string) {
  const expanded = source
    .replace(/>(?=<\/?[A-Za-z]|<\/?>>)/g, ">\n")
    .replace(/(<[A-Za-z][^>]*>)(?=\{)/g, "$1\n")
    .replace(/(\/>|<\/[A-Za-z][^>]*>)(?=\{)/g, "$1\n")
    .replace(/\}(?=<\/?[A-Za-z])/g, "}\n");
  const lines = expanded.split("\n");
  let depth = 0;
  let baseIndent = 0;

  function tagsIn(line: string) {
    const tags: string[] = [];
    for (let index = 0; index < line.length; index += 1) {
      if (line[index] !== "<" || !/[A-Za-z/>]/.test(line[index + 1] ?? "")) continue;
      let braces = 0;
      let quote = "";
      let end = index + 1;
      for (; end < line.length; end += 1) {
        const character = line[end];
        if (quote) {
          if (character === quote && line[end - 1] !== "\\") quote = "";
        } else if (character === '"' || character === "'") {
          quote = character;
        } else if (character === "{") {
          braces += 1;
        } else if (character === "}") {
          braces = Math.max(0, braces - 1);
        } else if (character === ">" && braces === 0) {
          tags.push(line.slice(index, end + 1));
          index = end;
          break;
        }
      }
    }
    return tags;
  }

  return lines.map((rawLine) => {
    const content = rawLine.trimStart();
    const originalIndent = rawLine.length - content.length;
    const beginsWithClosingTag = /^<\//.test(content);
    if (beginsWithClosingTag) depth = Math.max(0, depth - 1);

    const line = originalIndent === 0 && (depth > 0 || beginsWithClosingTag)
      ? `${" ".repeat(baseIndent + depth * 2)}${content}`
      : rawLine;

    const tags = tagsIn(content);
    for (const tag of tags) {
      if (/^<\//.test(tag)) {
        if (!beginsWithClosingTag || tag !== tags[0]) depth = Math.max(0, depth - 1);
      } else if (!/\/>$/.test(tag)) {
        if (depth === 0) baseIndent = originalIndent;
        depth += 1;
      }
    }
    return line;
  }).join("\n");
}

function indentBlock(source: string, depth = 1) {
  const indentation = "  ".repeat(depth);
  return source.split("\n").map((line) => line ? `${indentation}${line}` : line).join("\n");
}

function formatVueSfc(source: string) {
  const directive = source.match(/^<!--\s*@file[^\n]*-->\s*/)?.[0].trim();
  const scriptMatch = source.match(/<script([^>]*)>([\s\S]*?)<\/script>/i);
  const templateMatch = source.match(/<template>([\s\S]*?)<\/template>/i);
  const styleMatch = source.match(/<style([^>]*)>([\s\S]*?)<\/style>/i);
  const parts: string[] = [];

  if (directive) parts.push(directive);
  if (scriptMatch) {
    const plugins: NonNullable<ParserOptions["plugins"]> = scriptMatch[1].includes("lang=\"ts\"") || scriptMatch[1].includes("lang='ts'")
      ? ["typescript", "decorators-legacy"]
      : ["jsx"];
    parts.push(`<script${scriptMatch[1]}>\n${formatScript(scriptMatch[2], plugins)}\n</script>`);
  }
  if (templateMatch) parts.push(`<template>\n${indentBlock(formatHtml(templateMatch[1]))}\n</template>`);
  if (styleMatch) parts.push(`<style${styleMatch[1]}>\n${formatCss(styleMatch[2])}\n</style>`);

  return parts.length ? parts.join("\n\n") : source.replace(/\r\n?/g, "\n").trim();
}

export function formatFrameworkCode(track: string, source: string) {
  const normalized = track.trim().toUpperCase();
  if ((normalized === "VUE" || normalized === "NUXTJS") && /<template[>\s]/i.test(source)) {
    return formatVueSfc(source);
  }

  const declaredPath = source.match(/^\/\/\s*@file\s+(\/[^\s]+)/m)?.[1] ?? "";
  const typescript = normalized === "NESTJS" || /\.tsx?$/.test(declaredPath);
  const jsx = normalized === "REACT" || normalized === "NEXTJS" || /\.tsx$/.test(declaredPath);
  const plugins: NonNullable<ParserOptions["plugins"]> = [
    ...(typescript ? ["typescript" as const, "decorators-legacy" as const] : []),
    ...(jsx ? ["jsx" as const] : []),
  ];
  const formatted = formatScript(source, plugins);
  return jsx ? formatJsxLayout(formatted) : formatted;
}
