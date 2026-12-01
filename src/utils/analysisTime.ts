export function getAnalysisTime(markdownBody = ''): string {
  const words = markdownBody
    .replace(/[#*`>_~\-\[\]()]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min`;
}