import type { Lesson } from "./lessons";
import { createFrameworkPreviewFragment } from "../lib/framework-static-preview";
import { isFrameworkTrack } from "../lib/framework-tracks";

export type FrameworkTopic = {
  group: string;
  title: string;
  description: string;
  explanation: string;
  details: [string, string];
  mistake: string;
  practice: string;
  code: string;
};

function slug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9가-힣]+/g, "-").replace(/^-|-$/g, "");
}

export function frameworkLessons(track: string, topics: FrameworkTopic[]): Lesson[] {
  const frameworkTrack = isFrameworkTrack(track) ? track : null;
  return topics.map((topic) => ({
    id: `${track.toLowerCase()}-${slug(topic.title)}`,
    track,
    group: topic.group,
    title: topic.title,
    description: topic.description,
    explanation: topic.explanation,
    details: topic.details,
    mistake: topic.mistake,
    practice: topic.practice,
    points: [topic.description, topic.details[0], `${topic.title} 코드와 미리 생성된 결과를 함께 확인합니다.`],
    html: frameworkTrack ? createFrameworkPreviewFragment(frameworkTrack, topic.code, topic.title, topic.description) : "",
    css: "",
    javascript: topic.code.trim(),
  }));
}
