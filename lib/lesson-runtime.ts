export const lessonRuntimeTypes = ["web", "static", "python", "java", "sql", "none"] as const;
export type LessonRuntime = typeof lessonRuntimeTypes[number];

const lessonRuntimeLabels: Record<LessonRuntime, string> = {
  web: "WEB",
  static: "정적 코드 결과",
  python: "PYTHON",
  java: "JAVA",
  sql: "SQL",
  none: "코드 없음",
};

export function lessonRuntimeLabel(runtime: LessonRuntime) {
  return lessonRuntimeLabels[runtime];
}

export function inferLessonRuntime(track: string): LessonRuntime {
  const normalized = track.trim().toLocaleLowerCase("en-US");
  if (normalized === "python" || normalized === "파이썬") return "python";
  if (normalized === "java" || normalized === "자바") return "java";
  if (normalized === "sql" || normalized === "sqlite" || normalized === "데이터베이스") return "sql";
  if (["react", "nextjs", "next.js", "vue", "nuxtjs", "nuxt.js", "nuxt", "nestjs", "nest.js", "nest"].includes(normalized)) return "static";
  if (["html", "css", "javascript", "js", "web", "웹"].includes(normalized)) return "web";
  return "none";
}
