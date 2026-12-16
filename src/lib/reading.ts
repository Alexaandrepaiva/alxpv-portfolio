export function readingMinutes(paragraphs: string[]) {
  return Math.ceil(paragraphs.join(" ").split(/\s+/).length / 220);
}
