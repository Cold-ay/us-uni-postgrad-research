import { PROGRAM_AREAS } from './areas.js';

const byCode = new Map(PROGRAM_AREAS.map(a => [a.tabShort.toLowerCase(), a.area]));
export function areaFromCode(query) {
  return byCode.get(query.trim().toLowerCase());
}
export function hasProgramArea(p, area) {
  return p.area === area || p.relatedAreas?.includes(area);
}
export function normalizeCourseQuery(query) {
  return query.trim().replace(/\b([a-z]{2,5})(\d{4})\b/gi, '$1 $2');
}
export function programSearchText(p) {
  const sections = [p.university, p.short, p.degree, p.area, ...(p.relatedAreas ?? []), p.kind, p.orientation, p.academic];
  if (p.curriculum) {
    for (const group of p.curriculum.groups) {
      sections.push(group.label, group.rule, ...group.courses.flat());
    }
    sections.push(p.curriculum.completion);
  }
  return sections.join(' ');
}
