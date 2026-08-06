export const frameworkTracks = ["REACT", "VUE", "NEXTJS", "NUXTJS", "NESTJS"] as const;
export type FrameworkTrack = typeof frameworkTracks[number];

export function isFrameworkTrack(track: string): track is FrameworkTrack {
  return frameworkTracks.includes(track.trim().toUpperCase() as FrameworkTrack);
}

export function frameworkSourceMeta(track: FrameworkTrack, source = "") {
  const declared = source.match(/^(?:\/\/|<!--)\s*@file\s+(\/[^\s>]+).*$/m)?.[1];
  const path = declared ?? (track === "REACT" || track === "VUE"
    ? `/src/App.${track === "VUE" ? "vue" : "jsx"}`
    : track === "NEXTJS"
      ? "/app/page.jsx"
      : track === "NUXTJS"
        ? "/app.vue"
        : "/src/main.ts");
  const file = path.split("/").at(-1) ?? "source";
  const extension = file.split(".").at(-1)?.toLowerCase();
  const language = extension === "vue" ? "html" : extension === "ts" || extension === "tsx" ? "typescript" : "javascript";
  return { path, file, language } as const;
}
