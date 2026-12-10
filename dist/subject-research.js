import schools from './subjects/schools.json' with { type: 'json' };
import ee from './subjects/EE.json' with { type: 'json' };
import me from './subjects/ME.json' with { type: 'json' };
import bioe from './subjects/BioE.json' with { type: 'json' };
import ds from './subjects/DS.json' with { type: 'json' };
import aiml from './subjects/AIML.json' with { type: 'json' };

export const subjectDate = '2026-12-10';
export const subjectFields = {EE:'EE', ME:'ME', BioE:'BioE', DS:'DS', AIML:'AI/ML'};
const rows = {EE:ee, ME:me, BioE:bioe, DS:ds, AIML:aiml};
const rankingSource = (title, family, publisher, reproduction) => ({
  title,
  publisher: 'https://www.usnews.com/best-graduate-schools/' + family + '/' + publisher + '-rankings',
  reproduction: 'https://www.forwardpathway.us/us-colleges-ranking/' + reproduction,
});
export const subjectSources = {
  EE:rankingSource('Electrical / Electronic / Communications Engineering','top-engineering-schools','electrical-engineering','engineering-grad-electrical-electronic-communications'),
  ME:rankingSource('Mechanical Engineering','top-engineering-schools','mechanical-engineering','engineering-grad-mechanical-engineering'),
  BioE:rankingSource('Biomedical Engineering / Bioengineering','top-engineering-schools','biomedical','engineering-grad-biomedical-engineering'),
  Statistics:rankingSource('Graduate Statistics','top-science-schools','statistics','science-grad-statistics'),
  AI:rankingSource('Graduate Artificial Intelligence specialty','top-science-schools','artificial-intelligence','computer-science-grad-artificial-intelligence'),
  CS:rankingSource('Graduate Computer Science','top-science-schools','computer-science','computer-science-grad'),
};
export const subjectModes = {
  campus:'On campus', online:'Online degree', hybrid:'Online with campus requirement',
  internal:'Internal pathway only', none:'Doctoral admission only', restricted:'Normally doctoral admission',
  sponsored:'External funding required', local:'Working professionals in Seattle', closed:'Fall 2027 intake suspended',
  deadline:'Fall 2027 deadline passed',
};
export const limitedModes = new Set(['internal','none','restricted','local','sponsored','closed','deadline']);
export const subjectRows = Object.entries(rows).flatMap(([field, entries]) => entries.map(row => ({
  ...row, field, id:'subject-' + field + '-' + row.school,
  university:schools[row.school][0], short:schools[row.school][1],
})));
export const subjectById = new Map(subjectRows.map(row => [row.id, row]));
export const subjectHref = r => '#rankings/' + r.field + '/' + r.school;
export const subjectRank = r => '#' + r.rank + (r.tied ? ' =' : '');
export const subjectBasis = r => r.basis === 'Statistics' ? 'Statistics · DS selection' : r.basis === 'CS' ? 'CS · supplemental' : r.basis === 'AI' ? 'AI specialty' : subjectFields[r.field];
export const subjectCounts = Object.fromEntries(Object.keys(rows).map(f => [f,rows[f].length]));
export const subjectNote = '#notes/' + encodeURIComponent('01-sources/graduate-subject-rankings-2026.md');
export const dossierSubjects = new Map();
for (const row of subjectRows) {
  if (!row.dossier) continue;
  if (!dossierSubjects.has(row.dossier)) dossierSubjects.set(row.dossier, []);
  dossierSubjects.get(row.dossier).push(row);
}
