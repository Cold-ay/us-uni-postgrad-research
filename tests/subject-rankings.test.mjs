import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { programs, scholarships } from '../dist/data.js';
import { programRanking } from '../dist/rankings.js';
import { subjectMatches } from '../dist/subject-browser.js';
import {
  dossierSubjects, limitedModes, subjectById, subjectCounts, subjectFields, subjectHref, subjectModes,
  subjectRows, subjectSources,
} from '../dist/subject-research.js';
import { dictionaries } from '../dist/translations.js';

test('the five graduate selections retain ties and the AI supplement keeps its CS ranks', () => {
  assert.deepEqual(subjectCounts,{EE:30,ME:30,BioE:31,DS:30,AIML:33});
  assert.equal(new Set(subjectRows.map(r=>r.school)).size,51);
  assert.equal(subjectById.size,154);
  for (const f of Object.keys(subjectFields)) {
    const rows=subjectRows.filter(r=>r.field===f);
    assert.equal(new Set(rows.map(r=>r.school)).size,rows.length);
    assert.ok(rows.every(r=>r.rank>=1 && r.rank<=30));
  }
  assert.deepEqual(subjectRows.filter(r=>r.field==='BioE' && r.rank===29).map(r=>r.school),['maryland','pitt','yale']);
  assert.equal(subjectRows.filter(r=>r.field==='ME' && r.rank===26 && r.tied).length,5);
  assert.ok(subjectRows.filter(r=>r.field==='DS').every(r=>r.basis==='Statistics'));
  assert.equal(subjectRows.filter(r=>r.basis==='AI').length,22);
  const supplement=subjectRows.filter(r=>r.basis==='CS');
  assert.equal(supplement.length,11);
  assert.ok(supplement.every(r=>r.field==='AIML' && !subjectRows.some(a=>a.basis==='AI' && a.school===r.school)));
  assert.deepEqual(supplement.map(r=>r.rank),[15,21,21,21,25,27,27,27,27,27,27]);
});

test('each degree links university evidence for every research dimension and resolves shared awards', () => {
  const awards=new Set(scholarships.map(s=>s.id));
  for (const r of subjectRows) {
    assert.ok(subjectModes[r.mode] && subjectSources[r.basis] && r.degree && r.plan,r.id);
    assert.ok(r.topics.length>=2 && r.courseSources.length && r.admission.sources.length,r.id);
    assert.ok(r.admission.items.length || limitedModes.has(r.mode),r.id);
    assert.ok(r.faculty.name && r.faculty.area && r.internship.note && r.funding.note,r.id);
    assert.ok(r.funding.awards.every(id=>awards.has(id)),r.id);
    for (const url of [r.url,...r.courseSources,...r.admission.sources,r.tuition.url,r.faculty.url,r.internship.url,r.funding.url,...(r.courses??[]).map(c=>c.url)]) {
      assert.match(new URL(url).hostname,/\.edu$/,r.id);
    }
    if (r.tuition.amount!==null) assert.ok(r.tuition.amount>0 && r.tuition.year && r.tuition.basis,r.id);
    assert.equal(subjectHref(r),'#rankings/'+r.field+'/'+r.school);
  }
  assert.equal(subjectById.get('subject-EE-mit').mode,'internal');
  assert.equal(subjectById.get('subject-AIML-princeton').mode,'closed');
  assert.equal(subjectById.get('subject-AIML-cornell').tuition.amount,null);
  assert.equal(subjectById.get('subject-DS-cornell').tuition.amount,73946);
  assert.equal(subjectById.get('subject-EE-washington').tuition.amount,40524);
  assert.match(subjectById.get('subject-AIML-chicago').tuition.year,/2027–28.*projected/);
});

test('Chinese narratives, admissions, local search and original dossier links use the same records', () => {
  for (const r of subjectRows) {
    for (const text of [r.short,r.plan,...r.topics,...(r.courses??[]).map(c=>c.topic),...r.admission.items,
      r.tuition.basis,r.faculty.area,r.internship.note,r.funding.note]) {
      for (const locale of ['zh-Hant','zh-Hans']) assert.ok(dictionaries[locale][text],r.id+' '+text+' '+locale);
    }
  }
  assert.deepEqual(dossierSubjects.get('penn-ds').map(r=>r.field),['DS','AIML']);
  assert.match(programRanking(programs.find(p=>p.id==='penn-ds')).title,/Statistics/);
  assert.ok(subjectMatches({field:'DS',query:'CIS5150'}).some(r=>r.school==='penn'));
  assert.ok(subjectMatches({field:'DS',query:'Hastie'}).some(r=>r.school==='stanford'));
  for(const name of ['芝加哥大學','芝加哥大学']) assert.ok(subjectMatches({field:'AIML',query:name}).some(r=>r.school==='chicago'));
  assert.ok(subjectMatches({field:'AIML',mode:'limited'}).some(r=>r.school==='princeton'));
  assert.ok(subjectMatches({field:'AIML',mode:'priced'}).every(r=>r.tuition.amount>0));
});

test('the subject CSV exports every record with an explicit ranking basis and evidence', async () => {
  const csv=await readFile(new URL('../dist/subject-rankings.csv',import.meta.url),'utf8');
  const [header,...rows]=csv.trimEnd().split('\n');
  for (const col of ['us_news_graduate_subject','application_requirements','rate_year','faculty_url','internship_url','funding_url','ranking_table_url']) assert.ok(header.includes('"'+col+'"'));
  assert.equal(rows.length,subjectRows.length);
  assert.equal(rows.filter(row=>row.startsWith('"DS","Graduate Statistics",')).length,30);
  assert.equal(rows.filter(row=>row.startsWith('"AI/ML","Graduate Computer Science",')).length,11);
});
