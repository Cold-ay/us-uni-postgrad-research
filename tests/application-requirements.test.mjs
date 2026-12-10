import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { programs } from '../dist/data.js';
import { researchDetails } from '../dist/research-details.js';
import { rankedSchools } from '../dist/catalog.js';
import {
  applicationRequirementsSection,
  applicationRequirementLocaleKeys,
  applicationRequirementStatusLabels,
} from '../dist/application-requirements.js';
import { dictionaries } from '../dist/translations.js';

const FINANCE = [
  'mit-msf', 'princeton-msf', 'washu-msf', 'gsu-msf', 'usc-msf', 'brandeis-msf', 'utah-msf', 'texas-msf',
  'vanderbilt-msf', 'rochester-msf', 'florida-msf', 'asu-msf', 'uci-msf', 'villanova-msf', 'notredame-msf',
  'utd-msf', 'bc-msf', 'cgu-msf', 'illinois-msf', 'tamu-msf', 'ohio-msf', 'msu-msf', 'auburn-msf', 'ucsd-msf',
  'iit-msf', 'temple-msf', 'lsu-msf', 'santaclara-msf', 'rit-msf', 'arizona-msf', 'chicago-booth-mif',
  'columbia-msfe', 'florida-msft', 'tamu-qfin', 'berkeley-mfe', 'cmu-mscf', 'baruch-mfe', 'columbia-ieor-mfe',
  'gt-qcf', 'chicago-finmath', 'nyu-courant-mf', 'stanford-mcf',
];
const CS = [
  'berkeley-cs', 'brown-cs', 'caltech-cs', 'chicago-cs', 'cmu-mscs', 'columbia-cs', 'cornell-cs', 'duke-cs',
  'gatech-cs', 'harvard-cs', 'illinois-cs', 'jhu-cs', 'maryland-cs', 'michigan-cs', 'mit-cs', 'northwestern-cs',
  'nyu-cs', 'penn-cs', 'princeton-cs', 'purdue-cs', 'rice-cs', 'stanford-cs', 'texas-cs', 'uci-cs', 'ucla-cs',
  'ucsb-cs', 'ucsd-cs', 'umass-cs', 'unc-cs', 'usc-cs', 'washington-cs', 'wisconsin-cs', 'yale-cs',
];
const MBA = [
  'asu-mba', 'berkeley-mba', 'chicago-mba', 'cmu-mba', 'columbia-mba', 'cornell-mba', 'dartmouth-mba', 'duke-mba',
  'emory-mba', 'gatech-mba', 'georgia-mba', 'harvard-mba', 'indiana-mba', 'michigan-mba', 'mit-mba', 'northwestern-mba',
  'nyu-mba', 'penn-mba', 'rice-mba', 'stanford-mba', 'texas-mba', 'ucla-mba', 'unc-mba', 'usc-mba', 'utd-mba',
  'vanderbilt-mba', 'virginia-mba', 'washington-mba', 'washu-mba', 'yale-mba',
];
const EXPECTED = [...FINANCE, ...CS, ...MBA];
const handoff = new Map();
for (const name of ['appreq-batch1a', 'appreq-batch1b', 'appreq-batch1c', 'appreq-batch1d', 'appreq-batch2a', 'appreq-batch2b', 'appreq-batch2c', 'appreq-batch2d', 'appreq-batch3a', 'appreq-batch3b', 'appreq-batch3c', 'appreq-batch3d']) {
  const data = JSON.parse(readFileSync(new URL(`../brief/${name}.json`, import.meta.url), 'utf8'));
  for (const item of data.items) {
    if (handoff.has(item.id)) throw new Error(`duplicate handoff id ${item.id}`);
    handoff.set(item.id, item.applicationRequirements);
  }
}
const catalogIds = new Set(rankedSchools.map(row => row.id));

test('batch1, CS batch2, and MBA batch3 applicationRequirements copy onto 105 catalog ids and nowhere else', () => {
  assert.equal(FINANCE.length, 42);
  assert.equal(CS.length, 33);
  assert.equal(MBA.length, 30);
  assert.equal(handoff.size, 105);
  for (const id of EXPECTED) {
    assert.ok(catalogIds.has(id), id);
    assert.ok(researchDetails[id], id);
    assert.deepEqual(researchDetails[id].applicationRequirements, handoff.get(id));
    assert.deepEqual(programs.find(p => p.id === id).applicationRequirements, handoff.get(id));
    assert.equal(researchDetails[id].applicationRequirements.as_of, '2026-10-27');
  }
  const carriers = Object.entries(researchDetails).filter(([, detail]) => detail.applicationRequirements).map(([id]) => id);
  assert.deepEqual(carriers.sort(), [...EXPECTED].sort());
  assert.equal(programs.filter(p => p.applicationRequirements && handoff.has(p.id)).length, 105);
  for (const id of ['stanford-mba', 'harvard-mba']) {
    const program = programs.find(p => p.id === id);
    assert.equal(program.gre, undefined);
    assert.equal(program.gmat, undefined);
    assert.equal(Object.hasOwn(program, 'gre'), false);
    assert.equal(Object.hasOwn(program, 'gmat'), false);
  }
  assert.equal(programs.find(p => p.id === 'stanford-mba').tuition, 89187);
  assert.equal(programs.find(p => p.id === 'mit-mba').tuition, 91892);
  assert.equal(programs.find(p => p.id === 'asu-mba').tuition, null);
  assert.ok(programs.find(p => p.id === 'harvard-mba').scholarships.includes('SCH-075'));
  for (const id of MBA) assert.equal(researchDetails[id].accessRestricted, undefined);
  assert.equal(researchDetails['florida-msf'].accessRestricted, true);
  assert.equal(researchDetails['tamu-msf'].accessRestricted, true);
  assert.equal(researchDetails['florida-msft'].accessRestricted, false);
  assert.equal(researchDetails['tamu-qfin'].accessRestricted, false);
  const mit = researchDetails['mit-msf'];
  assert.equal(mit.applicationRequirements.gre.status, 'optional');
  assert.notEqual(mit.applicationRequirements.gre.status, 'waived');
  assert.equal(mit.tuition, 96884);
  assert.equal(researchDetails['arizona-msf'].applicationRequirements.gre.status, 'waived');
  assert.equal(researchDetails['arizona-msf'].applicationRequirements.gmat.status, 'waived');
  assert.equal(researchDetails['cmu-mscs'].applicationRequirements.gre.status, 'optional');
  assert.equal(researchDetails['cmu-mscs'].applicationRequirements.gmat.status, 'not_accepted');
  assert.equal(researchDetails['princeton-cs'].availabilityType, 'closed');
  assert.match(researchDetails['princeton-cs'].availability, /suspended/);
  assert.equal(researchDetails['mit-cs'].availabilityType, 'restricted');
  assert.match(researchDetails['mit-cs'].availability, /No external terminal/);
  assert.match(researchDetails['caltech-cs'].availability, /No standard terminal/);
  assert.equal(researchDetails['washington-cs'].availabilityType, 'restricted');
  assert.match(researchDetails['washington-cs'].availability, /F-1/);
  for (const id of ['princeton-cs', 'mit-cs', 'caltech-cs', 'washington-cs']) {
    assert.equal(researchDetails[id].accessRestricted, undefined);
  }
});

test('dossier section mounts for ingested rows, hides when absent, and still flags a schema fixture', () => {
  const mit = programs.find(p => p.id === 'mit-msf');
  const html = applicationRequirementsSection(mit);
  assert.match(html, /<section class="application-requirements"/);
  assert.match(html, /Application requirements/);
  assert.match(html, />Optional</);
  assert.match(html, /\$150/);
  assert.match(html, /Letter count 3/);
  assert.match(html, /2026-10-27/);
  assert.doesNotMatch(html, /SCHEMA FIXTURE/);
  assert.doesNotMatch(html, />Waived</);
  for (const label of ['GRE', 'GMAT', 'English', 'GPA', 'LoR', 'SOP', 'Resume', 'Transcripts', 'Interview', 'Fee', 'Advice', 'Sources']) {
    assert.match(html, new RegExp(`>${label}<`));
  }
  const washu = applicationRequirementsSection(programs.find(p => p.id === 'washu-msf'));
  assert.match(washu, /Min score 90/);
  const unknown = applicationRequirementsSection(programs.find(p => p.id === 'lsu-msf'));
  assert.match(unknown, />Unknown</);
  assert.match(unknown, /Gap: status is unknown\. This is not a published requirement\./);
  const arizona = applicationRequirementsSection(programs.find(p => p.id === 'arizona-msf'));
  assert.match(arizona, />Waived</);
  const cmu = applicationRequirementsSection(programs.find(p => p.id === 'cmu-mscs'));
  assert.match(cmu, />Optional</);
  assert.match(cmu, />Not accepted</);
  const stanfordMba = applicationRequirementsSection(programs.find(p => p.id === 'stanford-mba'));
  assert.match(stanfordMba, /<section class="application-requirements"/);
  assert.match(stanfordMba, /\$275/);
  assert.match(stanfordMba, />Required</);
  assert.match(stanfordMba, /2026-10-27/);
  const cornellMba = applicationRequirementsSection(programs.find(p => p.id === 'cornell-mba'));
  assert.match(cornellMba, />Optional</);
  const washuMba = applicationRequirementsSection(programs.find(p => p.id === 'washu-mba'));
  assert.match(washuMba, /\$0/);
  assert.equal(applicationRequirementsSection({}), '');
  assert.equal(applicationRequirementsSection({ applicationRequirements: null }), '');

  const fixture = applicationRequirementsSection({
    applicationRequirements: {
      gre: { status: 'unknown', detail: 'SCHEMA FIXTURE — replace with brief research' },
      advice: 'SCHEMA FIXTURE — replace with brief research',
      sources: [],
      as_of: '2026-10-27',
    },
  });
  assert.match(fixture, /SCHEMA FIXTURE — replace with brief research/);
  assert.match(fixture, /No sources recorded\./);
  assert.match(fixture, /Gap: status is unknown/);
});

test('optional stays distinct from waived, unknown still renders, and omitted gmat stays hidden', () => {
  assert.notEqual(applicationRequirementStatusLabels.optional, applicationRequirementStatusLabels.waived);
  const html = applicationRequirementsSection({
    applicationRequirements: {
      gre: { status: 'optional', detail: 'listed as optional' },
      as_of: '2026-10-27',
      sources: [['Example requirements', 'https://example.edu/reqs']],
    },
  });
  assert.match(html, />GRE</);
  assert.match(html, />Optional</);
  assert.doesNotMatch(html, /GMAT/);
  assert.doesNotMatch(html, /Waived/);
  assert.match(html, /https:\/\/example\.edu\/reqs/);
  assert.doesNotMatch(html, /SCHEMA FIXTURE/);

  const unknown = applicationRequirementsSection({
    applicationRequirements: { interview: { status: 'unknown', detail: '' } },
  });
  assert.match(unknown, />Interview</);
  assert.match(unknown, />Unknown</);
  assert.match(unknown, /Gap: status is unknown/);
});

test('locale keys cover application requirement labels in both Chinese dictionaries', () => {
  for (const locale of ['zh-Hant', 'zh-Hans']) {
    for (const key of applicationRequirementLocaleKeys) {
      assert.equal(typeof dictionaries[locale][key], 'string', `${locale} missing ${key}`);
    }
  }
  assert.notEqual(dictionaries['zh-Hant']['Application requirements'], 'Application requirements');
  assert.notEqual(dictionaries['zh-Hans']['Application requirements'], 'Application requirements');
  assert.notEqual(dictionaries['zh-Hant'].Optional, dictionaries['zh-Hant'].Waived);
});

test('compare view keeps requirements together in one comparison row', () => {
  const app = readFileSync(new URL('../dist/app.js', import.meta.url), 'utf8');
  const compare = app.slice(app.indexOf('function showCompare'), app.indexOf('function policySourceLabel'));
  assert.match(compare, /\['Application requirements',p=>applicationRequirementsSummary\(p\)\]/);
  assert.match(app, /applicationRequirementsSection\(p\)/);
});

test('every current program has one consolidated panel with expandable original research and a comparison summary', async()=>{
 const { applicationRequirementsSummary }=await import('../dist/application-requirements.js');
 for(const p of programs){
  const html=applicationRequirementsSection(p);
  assert.equal((html.match(/<section class="application-requirements"/g)||[]).length,1,p.id);
  assert.match(html,/class="req-list"/);
  assert.match(html,/class="req-detail"/);
  assert.match(html,/lang="en"/);
  assert.match(html,/Application deadline/);
  const summary=applicationRequirementsSummary(p);
  assert.ok(summary.includes(`data-requirements="${p.id}"`),p.id);
  assert.doesNotMatch(summary,/id="application-requirements-heading"/);
 }
 const fee=applicationRequirementsSection(programs.find(p=>p.id==='washu-mba'));
 assert.match(fee,/\$0/);
 const closed=applicationRequirementsSection(programs.find(p=>p.id==='princeton-cs'));
 assert.match(closed,/suspended/i);
});
