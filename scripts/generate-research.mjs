import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { programs, checked } from '../dist/data.js';
import { curriculumReviewDate, curriculumScheduleNote } from '../dist/curricula.js';
import { rankingSources, rankingEdition, rankingCaveat, rankLabel, formatTuition } from '../dist/rankings.js';
import { programAreaByName } from '../dist/areas.js';
import { dossierSubjects, subjectDate, subjectFields, subjectModes, subjectRank, subjectRows, subjectSources } from '../dist/subject-research.js';
const root = path.resolve(import.meta.dirname, '..');
function financeRankLabel(p) {
  if (p.track === 'quant-mfe') return p.quantNetRank2026 == null ? 'Unranked' : `#${p.quantNetRank2026}`;
  return rankLabel(p);
}
function requirementLine(label, field) {
  if (!field) return '';
  const bits = [];
  if (field.status) bits.push(field.status);
  if (field.minScore != null && field.minScore !== '') bits.push(`min ${field.minScore}`);
  if (field.minimum != null && field.minimum !== '') bits.push(`minimum ${field.minimum}`);
  if (field.scale != null && field.scale !== '') bits.push(`scale ${field.scale}`);
  if (Number.isFinite(field.count)) bits.push(`count ${field.count}`);
  if (field.alsoKnownAs) bits.push(`also known as ${field.alsoKnownAs}`);
  if (field.detail) bits.push(field.detail);
  return bits.length ? `- ${label}: ${bits.join(' — ')}` : '';
}
function applicationRequirementsMarkdown(req) {
  if (!req) return '';
  const lines = ['## Application requirements', ''];
  if (req.as_of) lines.push(`As of ${req.as_of}.`, '');
  for (const line of [
    requirementLine('GRE', req.gre),
    requirementLine('GMAT', req.gmat),
    requirementLine('TOEFL', req.english?.toefl),
    requirementLine('IELTS', req.english?.ielts),
    req.english?.waiver ? `- English waiver: ${req.english.waiver}` : '',
    requirementLine('GPA', req.gpa),
    requirementLine('Letters of recommendation', req.lettersOfRecommendation),
    requirementLine('Statement of purpose', req.statementOfPurpose),
    requirementLine('Resume', req.resume),
    requirementLine('Transcripts', req.transcripts),
    requirementLine('Interview', req.interview),
  ]) if (line) lines.push(line);
  if (req.applicationFee) {
    const fee = req.applicationFee;
    const bits = [];
    if (typeof fee.amountUsd === 'number') bits.push(`$${fee.amountUsd}`);
    if (fee.waivers) bits.push(`waivers: ${fee.waivers}`);
    if (fee.detail) bits.push(fee.detail);
    if (bits.length) lines.push(`- Fee: ${bits.join(' — ')}`);
  }
  if (Array.isArray(req.other)) for (const item of req.other) if (item) lines.push(`- Other: ${item}`);
  if (req.advice) lines.push('', req.advice);
  if (Array.isArray(req.sources) && req.sources.length) lines.push('', ...req.sources.map(([label, url]) => `- [${label}](${url})`));
  lines.push('');
  return `${lines.join('\n')}\n`;
}
function curriculumMarkdown(c) {
  if (!c) return '';
  const lines = ['## Courses & curriculum', '', `${c.load} · ${c.basis}.`, ''];
  for (const group of c.groups) {
    lines.push(`### ${group.label}`, '', group.rule, '', ...group.courses.map(([code, subject]) => `- ${code} — ${subject}`), '');
  }
  lines.push('### Graduation options', '', c.completion, '', `Curriculum checked ${curriculumReviewDate}. ${curriculumScheduleNote}`, '',
    ...c.sources.map(([label, url]) => `- [${label}](${url})`), '', '');
  return lines.join('\n');
}
function subjectRankingNote(p) {
  const records = dossierSubjects.get(p.id);
  if (!records) return 'This additional university dossier is outside the five graduate subject selections.';
  return records.map(r => {
    const source = subjectSources[r.basis];
    return `The department is ${subjectRank(r)} in U.S. News 2026 ${source.title}. The ranking selects the university for ${subjectFields[r.field]}. [Published ranking table](${source.reproduction})`;
  }).join('\n\n');
}

async function writeCsv(name, columns, rows) {
  const quote = value => `"${String(value ?? '').replaceAll('"','""')}"`;
  const csv = [columns,...rows].map(row => row.map(quote).join(',')).join('\n');
  await writeFile(path.join(root,'dist',name),csv+'\n');
}
export async function generateResearch() {
  for (const p of programs) {
    const shownRank = p.track === 'quant-mfe' ? financeRankLabel(p) : rankLabel(p);
    const rankingBlock = !p.ranking ? subjectRankingNote(p) : p.area === 'Finance'
      ? `${shownRank} in ${p.ranking.category} (as of 2026-10-26).\n\n${p.ranking.note}\n\nRanking provenance: [${p.ranking.reproductionName}](${p.ranking.reproduction}).`
      : `${rankLabel(p)} in U.S. News ${p.ranking.category}, ${rankingEdition}.\n\n${p.ranking.note}\n\nRanking provenance: [${p.ranking.reproductionName}](${p.ranking.reproduction}). The publisher’s direct table was inaccessible; the position is secondary-source reported.`;
    const content = `# ${p.short} — ${p.kind}\n\nChecked: ${p.checked ?? checked}. Preliminary program research.\n\n## Ranking and degree route\n\n${rankingBlock}\n\nUniversity: ${p.university}\n\nDegree route: ${p.degree}\n\nApplication status: ${p.availability}\n\n## Academic direction\n\n${p.academic}\n\nOrientation: ${p.orientation}\n\nFaculty and supervision: ${p.faculty}\n\n${curriculumMarkdown(p.curriculum)}## Tuition and application timing\n\n${formatTuition(p.tuition)} — ${p.tuitionLabel}; ${p.period}.\n\n${p.costNote}\n\n${p.costDetail}\n\nApplication timing: ${p.deadline}. Confirm deadline time zone and personal requirements on the official page.\n\n${applicationRequirementsMarkdown(p.applicationRequirements)}## Internships\n\n${p.internship}\n\n## Funding\n\n${p.funding}\n\nShared scholarship IDs: ${p.scholarships.join(', ') || 'No verified award links yet'}. See the [scholarship library](${path.posix.relative(path.posix.dirname(p.note),'04-scholarships/README.md')}).\n\n## Sources\n\n${p.sources.map(([label,url]) => `- [${label}](${url})`).join('\n')}\n\n## Outstanding evidence\n\n- Fall 2027 tuition, mandatory fees and total degree budget\n- Individual faculty fit and availability for master’s supervision\n- Internship outcomes with cohort, denominator and international-student breakdown\n- Personal scholarship eligibility and deadlines\n- THE / QS comparison in the correct category\n`;
    await mkdir(path.dirname(path.join(root,p.note)), { recursive: true });
    await writeFile(path.join(root,p.note), content);
  }
  const rankingNote = `# U.S. News — April 2026 ranking record\n\nChecked: ${checked}. Target intake: Fall 2027.\n\n${rankingCaveat}\n\nThe cutoff is numeric rank 30, preserving all ties. MBA has 30 schools at ranks 1–29; the next rank is 31. CS has 33 departments at ranks 1–27; all seven tied at 27 are retained, and the next rank is 34. No artificial ranks 28–30 are assigned.\n\nThe CS list does not certify that every department offers an external standalone master’s. MIT and Caltech lack a standard external terminal route; Harvard’s CSE is a related alternative; Princeton has suspended Fall 2027 master’s intake. Washington PMP has visa restrictions. Maryland’s CSMS application must be distinguished from the CMSC PhD-en-route catalog entry.\n\n## Ranking sources\n\n${Object.entries(rankingSources).map(([area,r])=>area==='Finance'?`- [${r.category}](${r.original}) — TFE Times source`:`- [U.S. News: ${r.category}](${r.original}) — inaccessible directly\n- [${r.reproductionName} reproduction](${r.reproduction})`).join('\n')}\n- [U.S. News April 2026 release announcement](https://www.prnewswire.com/news-releases/us-news-unveils-2026-best-graduate-schools-302735056.html)\n\n## Selected university cross-checks\n\n- [Michigan Ross: MBA 13](https://michiganross.umich.edu/graduate/full-time-mba)\n- [USC Marshall: MBA 25](https://www.marshall.usc.edu/programs/graduate-programs/mba-programs/full-time-mba)\n- [Maryland May 2026 CS newsletter: CS 12](https://science.umd.edu/newsletters/cs/2026-05.html)\n- [UMass master’s page: CS 25](https://www.cics.umass.edu/academics/masters)\n- [Rice engineering facts: CS 27](https://engineering.rice.edu/about/facts-rankings)\n\nThese checks corroborate selected rows, not the entire reproduced lists. Tuition figures in ranking reproductions are not used because degree, year and billing basis may not match.\n\n## Full-time MBA\n\n| Rank | School | Research |\n| --- | --- | --- |\n${programs.filter(p=>p.area==='Business').map(p=>`| ${rankLabel(p)} | ${p.short} | [Dossier](../${p.note}) |`).join('\n')}\n\n## Graduate computer science\n\n| Rank | Department | Master’s route |\n| --- | --- | --- |\n${programs.filter(p=>p.area==='Computer science').map(p=>`| ${rankLabel(p)} | ${p.short} | [${p.degree}](../${p.note}) |`).join('\n')}\n\n## Master of Finance (MSF)\n\n| Rank | Program | Research |\n| --- | --- | --- |\n${programs.filter(p=>p.area==='Finance' && p.track!=='quant-mfe').map(p=>`| ${rankLabel(p)} | ${p.short} | [${p.degree}](../${p.note}) |`).join('\n')}\n\nPrimary TFE Times ranks stay 1–30. Unranked adds on that slate are not QuantNet ranks.\n\n## Quant / MFE (separate track · QuantNet 2026)\n\n| QuantNet | Program | Research |\n| --- | --- | --- |\n${programs.filter(p=>p.track==='quant-mfe').slice().sort((a,b)=>(a.quantNetRank2026??999)-(b.quantNetRank2026??999)||a.short.localeCompare(b.short)).map(p=>`| ${financeRankLabel(p)} | ${p.short} | [${p.degree}](../${p.note}) |`).join('\n')}\n\n_quant-mfe is not merged into the TFE rank spine. Every row has tfeRank2026 null. See [05-finance/README.md](../05-finance/README.md)._\n`;
  await writeFile(path.join(root,'01-sources/us-news-april-2026.md'),rankingNote);
  const columns = ['category','rank','tie','university','school','degree_route','application_status','tuition_usd','tuition_basis','tuition_year','academic_overview','deadline','program_source','ranking_reproduction','checked'];
  const rows = programs.map(p=>[programAreaByName(p.area)?.csvCategory ?? p.area,p.rank,p.tied,p.university,p.short,p.degree,p.availability,p.tuition,p.tuitionLabel,p.period,p.academic,p.deadline,p.programUrl,p.ranking?.reproduction,p.checked ?? checked]);
  await writeCsv('ranked-programs.csv',columns,rows);
  await writeCsv('subject-rankings.csv',[
    'field','us_news_graduate_subject','rank','tie','university','degree','route','curriculum','subject_examples','course_codes',
    'application_requirements','tuition_usd','billing_basis','rate_year','faculty','research_direction','internship','funding','award_ids',
    'degree_url','curriculum_urls','course_urls','admission_urls','tuition_url','tuition_scope_url','faculty_url','internship_url','funding_url',
    'publisher_url','ranking_table_url','checked',
  ], subjectRows.map(r => [
    subjectFields[r.field],subjectSources[r.basis].title,r.rank,r.tied,r.university,r.degree,subjectModes[r.mode],r.plan,
    r.topics.join(' | '),r.courses?.map(c=>c.code+' · '+c.topic).join(' | '),r.admission.items.join(' | '),
    r.tuition.amount,r.tuition.basis,r.tuition.year,r.faculty.name,r.faculty.area,r.internship.note,r.funding.note,r.funding.awards.join(' | '),
    r.url,r.courseSources.join(' | '),r.courses?.map(c=>c.url).join(' | '),r.admission.sources.join(' | '),r.tuition.url,r.tuition.scopeUrl,r.faculty.url,r.internship.url,r.funding.url,
    subjectSources[r.basis].publisher,subjectSources[r.basis].reproduction,subjectDate,
  ]));
}
