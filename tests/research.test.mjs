import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { programs, scholarships, policy, filterPrograms } from '../dist/data.js';
import { notes } from '../dist/notes.js';
import { awardIsClosed } from '../dist/award-filters.js';
import { formatTuition, paginate } from '../dist/rankings.js';
import { awardTypeBadgeLabel } from '../dist/i18n.js';
test('top-30 cutoff retains all ties and separates ranking categories', () => {
  const mba = programs.filter(p=>p.area==='Business');
  const cs = programs.filter(p=>p.area==='Computer science');
  assert.equal(mba.length,30); assert.equal(cs.length,33);
  const finance = programs.filter(p=>p.area==='Finance');
  assert.equal(finance.length, 42);
  assert.equal(new Set(programs.map(p=>p.id)).size,115);
  assert.equal(mba.filter(p=>p.rank===29).length,2);
  assert.equal(cs.filter(p=>p.rank===27).length,7);
  assert.equal(cs.filter(p=>p.rank===1).length,3);
  for (const list of [mba,cs]) for (let i=0;i<list.length;i++) {
    assert.ok(list[i].rank<=30);
    if(i) assert.ok(list[i].rank>=list[i-1].rank);
    assert.equal(list[i].tied,list.filter(p=>p.rank===list[i].rank).length>1);
    if (!i || list[i].rank!==list[i-1].rank) assert.equal(list[i].rank,i+1);
  }
});
test('search combines names, academic topics and subject/status filters', () => {
  assert.deepEqual(filterPrograms('CARNEGIE','Computer science').map(p=>p.id),['cmu-mscs']);
  assert.deepEqual(filterPrograms('Carnegie','Business').map(p=>p.id),['cmu-mba']);
  assert.equal(filterPrograms('','Business').length,30);
  assert.equal(filterPrograms('unresearched school').length,0);
  assert.ok(filterPrograms('thesis','Computer science').length>5);
  assert.equal(filterPrograms('','All programs','With tuition reference').length,107);
});
test('restrictions remain visible and are not turned into open applications', () => {
  const restricted=filterPrograms('','Computer science','Restrictions & exceptions');
  for(const id of ['mit-cs','princeton-cs','caltech-cs','harvard-cs','washington-cs','maryland-cs']) assert.ok(restricted.some(p=>p.id===id));
  assert.equal(programs.find(p=>p.id==='princeton-cs').availabilityType,'closed');
  assert.match(programs.find(p=>p.id==='washington-cs').availability,/F-1/);
  assert.match(programs.find(p=>p.id==='harvard-cs').degree,/Related/);
});
test('unknown costs never render as zero and different billing bases persist', () => {
  for(const v of [null,undefined,NaN]) assert.equal(formatTuition(v),'Not verified');
  assert.equal(formatTuition(0),'$0');
  assert.equal(formatTuition(87970),'$87,970');
  assert.match(programs.find(p=>p.id==='mit-mba').tuitionLabel,/fee/);
  for(const p of programs.filter(p=>p.tuition!==null)) {
    assert.ok(/^2026–27/.test(p.period)); assert.ok(p.costNote.includes('2027'));
    assert.ok(p.sources.some(([name])=>/Tuition|tuition|budget/.test(name)));
  }
});
test('card pagination reaches every result with no duplication or omissions', () => {
  const seen=[]; const pages=paginate(programs).pages;
  for(let page=1;page<=pages;page++) seen.push(...paginate(programs,page).items.map(p=>p.id));
  assert.deepEqual(seen,programs.map(p=>p.id));
  assert.equal(paginate([],9).current,1);
  assert.equal(paginate(programs,999).current,pages);
  assert.equal(paginate(programs,-1).current,1);
});
test('program sources, funding and original notebook files resolve', async () => {
  for(const p of programs) {
    assert.ok(notes.some(n=>n.path===p.note));
    for(const id of p.scholarships) assert.ok(scholarships.some(s=>s.id===id));
    for(const [,url] of p.sources) assert.equal(new URL(url).protocol,'https:');
    assert.ok(p.sources.some(([,url])=>url===(p.ranking?.reproduction ?? p.programUrl)));
  }
  for(const s of scholarships) assert.ok(notes.some(n=>n.path===s.note));
  assert.equal(notes.filter(n=>n.path.includes('/programs/')).length,programs.length);
  for(const note of notes) assert.equal(note.body,await readFile(new URL('../'+note.path,import.meta.url),'utf8'));
  const csv=await readFile(new URL('../dist/ranked-programs.csv',import.meta.url),'utf8');
  assert.equal(csv.trim().split('\n').length,programs.length+1);
});
test('policy radar brief merges baseline and delta items by id on Fall 2027 context', () => {
  assert.equal(policy.scanType, 'initial_baseline+delta');
  assert.equal(policy.asOf, '2026-12-17');
  assert.equal(policy.items.length, 13);
  assert.equal(new Set(policy.items.map(i => i.id)).size, 13);
  for (const item of policy.items) {
    assert.ok(item.id && item.title && item.summary && item.slate_impact);
    assert.ok(['confirmed', 'developing'].includes(item.confidence));
    assert.ok(item.sources.length >= 1);
    for (const url of item.sources) assert.equal(new URL(url).protocol, 'https:');
  }
  assert.deepEqual(
    policy.items.filter(i => i.id.startsWith('isss-opt-nprm')).map(i => i.id).sort(),
    ['isss-opt-nprm-opposing-comments', 'isss-opt-nprm-wave-2026-10']
  );
  assert.equal(policy.items.filter(i => i.school_specific).length, 4);
  const byId = new Map(policy.items.map(i => [i.id, i]));
  assert.equal(byId.get('i-765-opt-paper-filing-location-2026-10-07')?.confidence, 'confirmed');
  assert.equal(byId.get('ead-auto-ext-final-2026-10')?.confidence, 'confirmed');
  assert.equal(byId.get('deference-nprm-2026-10')?.confidence, 'developing');
  const dos = byId.get('dos-fixed-admission-enjoined');
  assert.equal(dos.confidence, 'confirmed');
  assert.equal(dos.school_specific, false);
  assert.equal(typeof dos.school_specific, 'boolean');
  assert.match(`${dos.title}\n${dos.summary}`, /S\.J\.Res\. 213/);
  assert.match(dos.summary, /46–52/);
  assert.match(dos.title, /vacat/i);
  assert.match(dos.summary, /vacat/i);
  assert.match(dos.summary, /abeyance/i);
  assert.match(dos.summary, /sitewide alert/);
  assert.match(dos.summary, /Not legal advice\./);
  assert.ok(dos.sources.includes('https://www.ice.gov/sevis/whats-new'));
  assert.doesNotMatch(`${dos.title}\n${dos.summary}`, /enjoined|postponed/i);
  const cpt = byId.get('sevp-cpt-broadcasts-stayed');
  assert.equal(cpt.confidence, 'confirmed');
  assert.equal(cpt.school_specific, false);
  assert.equal(typeof cpt.school_specific, 'boolean');
  assert.match(cpt.title, /BCM 2611-03/);
  assert.match(cpt.title, /stay/i);
  assert.match(cpt.title, /injunction|enjoin/i);
  assert.match(cpt.summary, /preliminary/i);
  assert.match(cpt.summary, /stay|injunction/i);
  assert.match(cpt.summary, /party-specific Rule 65/);
  assert.match(cpt.summary, /nationwide APA § 705/);
  assert.match(cpt.summary, /BCM 2611-03 does not quote/);
  assert.match(cpt.summary, /Already-denied CPT is not automatically restored/);
  assert.match(cpt.summary, /no rescission instruction/);
  assert.match(cpt.summary, /DSO authorization still applies/);
  assert.match(cpt.summary, /preliminary relief, not a final judgment/);
  assert.match(cpt.summary, /Not legal advice\./);
  assert.doesNotMatch(cpt.summary, /vacat/i);
  assert.doesNotMatch(cpt.title, /vacat/i);
  assert.doesNotMatch(cpt.slate_impact, /vacat/i);
  assert.match(cpt.slate_impact, /agency notice of existing preliminary relief/);
  assert.match(cpt.slate_impact, /not a new substantive CPT rule/);
  assert.match(cpt.slate_impact, /not automatic restoration of already-denied CPT/);
  assert.match(cpt.slate_impact, /DSO authorization still applies/);
  assert.match(cpt.slate_impact, /MSF\/MFE\/quant/);
  assert.ok(cpt.sources.includes('https://www.ice.gov/doclib/sevis/pdf/bcm261103.pdf'));
  for (const id of [
    'opt-fees-nprm-2026-10',
    'baseline-sevis-visa-opt-fees',
    'visa-wait-times-2026-09',
    'yale-oiss-opt-alert',
    'isss-opt-nprm-wave-2026-10',
    'isss-opt-nprm-opposing-comments',
    'i-765-opt-paper-filing-location-2026-10-07',
    'ead-auto-ext-final-2026-10',
    'deference-nprm-2026-10',
    'sevp-cpt-broadcasts-stayed',
    'dos-fixed-admission-enjoined',
  ]) assert.ok(byId.has(id), id);
  const eo = byId.get('eo-14442-visa-screening');
  assert.equal(eo.confidence, 'developing');
  assert.equal(eo.school_specific, false);
  assert.equal(typeof eo.school_specific, 'boolean');
  assert.match(eo.summary, /Executive Order 14442/);
  assert.match(eo.summary, /signed Dec 9, 2026/);
  assert.match(eo.summary, /published in the Federal Register on Dec 15, 2026 \(91 FR 82959\)/);
  assert.match(eo.summary, /Section 3\(a\)/);
  assert.match(eo.summary, /visas to enter the United States/);
  assert.match(eo.summary, /Section 3\(b\).*applies only to immigrant visas/);
  assert.match(eo.summary, /no implementation date/);
  assert.match(eo.summary, /does not itself create a new ground of ineligibility/);
  assert.match(eo.summary, /A Dec 16 secondary report \(The PIE News\) says State confirmed F-1, M-1 and J-1 visas are affected and expects longer processing\. That statement was not independently verified/);
  assert.match(eo.summary, /Not legal advice\./);
  assert.ok(eo.sources.includes('https://www.federalregister.gov/documents/2026/12/15/2026-25588/protecting-americans-from-foreign-extremism'));
  assert.match(eo.slate_impact, /unknown until State issues operational guidance/);
  const pp = byId.get('uscis-premium-processing-timeframe-nprm');
  assert.equal(pp.confidence, 'confirmed');
  assert.equal(pp.school_specific, false);
  assert.equal(typeof pp.school_specific, 'boolean');
  assert.match(pp.summary, /proposed rule/);
  assert.match(pp.summary, /FR Doc\. 2026-25482, 91 FR 82691/);
  assert.match(pp.summary, /Comments are due Feb 16, 2027/);
  assert.match(pp.summary, /Form I-765 premium processing for F-1 OPT and STEM OPT/);
  assert.match(pp.summary, /Nothing changes unless a final rule is issued\. Not legal advice\./);
  assert.match(pp.slate_impact, /proposal only/);
  assert.ok(pp.sources.includes('https://www.federalregister.gov/documents/2026/12/15/2026-25482/amending-the-premium-processing-timeframe'));
});
test('shared scholarship records retain eligibility and expiry limits', () => {
  assert.equal(scholarships.find(s=>s.id==='SCH-002').state,'2027 application closed');
  assert.equal(scholarships.find(s=>s.id==='SCH-001').state,'Eligibility unverified');
  assert.ok(programs.find(p=>p.id==='stanford-cs').scholarships.includes('SCH-002'));
  assert.ok(!programs.find(p=>p.id==='harvard-cs').scholarships.includes('SCH-004'));
});
test('HK/TW scholarship batch rev2 + PRC batch1 + MSF batch1–4 + quant-mfe SCH-140–147: engineering SCH-155–157, eligibility updates, loan badge', () => {
  assert.equal(scholarships.length, 128);
  assert.ok(!scholarships.some(s => s.id === 'SCH-095'));
  assert.ok(!scholarships.some(s => s.id === 'SCH-105'));
  assert.ok(!scholarships.some(s => s.id === 'SCH-106'));
  assert.ok(!scholarships.some(s => s.id === 'SCH-108'));
  assert.ok(!scholarships.some(s => s.id === 'SCH-115'));
  assert.ok(!scholarships.some(s => {
    const n = Number(s.id.replace('SCH-', ''));
    return (n > 127 && n < 140) || (n > 147 && n < 155) || n > 157;
  }));
  for (const id of ['SCH-140', 'SCH-141', 'SCH-142', 'SCH-143', 'SCH-144', 'SCH-145', 'SCH-146', 'SCH-147']) {
    assert.ok(scholarships.some(s => s.id === id), id);
  }
  for (const id of ['SCH-148', 'SCH-149', 'SCH-150', 'SCH-151', 'SCH-152', 'SCH-153', 'SCH-154']) {
    assert.ok(!scholarships.some(s => s.id === id), id);
  }
  assert.equal(scholarships.find(s => s.id === 'SCH-142').scope, 'columbia-ieor-mfe');
  assert.notEqual(scholarships.find(s => s.id === 'SCH-127').scope, 'columbia-ieor-mfe');
  for (const id of ['SCH-116', 'SCH-118', 'SCH-120', 'SCH-121', 'SCH-123', 'SCH-125', 'SCH-126', 'SCH-127']) {
    assert.ok(scholarships.some(s => s.id === id), id);
  }
  for (const id of ['SCH-117', 'SCH-119', 'SCH-122', 'SCH-124']) {
    assert.ok(!scholarships.some(s => s.id === id), id);
  }
  assert.deepEqual(programs.find(p => p.id === 'lsu-msf').scholarships, []);
  assert.ok(!programs.find(p => p.id === 'chicago-booth-mif').scholarships.some(id => ['SCH-034', 'SCH-035', 'SCH-036', 'SCH-037'].includes(id)));
  assert.ok(!programs.find(p => p.id === 'columbia-msfe').scholarships.some(id => ['SCH-034', 'SCH-035', 'SCH-036', 'SCH-037'].includes(id)));
  for (const id of ['SCH-085', 'SCH-086', 'SCH-087', 'SCH-088', 'SCH-089', 'SCH-090', 'SCH-091', 'SCH-092', 'SCH-093', 'SCH-094']) {
    assert.ok(scholarships.some(s => s.id === id));
  }
  for (const id of ['SCH-096', 'SCH-097', 'SCH-098', 'SCH-099', 'SCH-100', 'SCH-101', 'SCH-102', 'SCH-103', 'SCH-104']) {
    assert.ok(scholarships.some(s => s.id === id));
  }
  for (const id of ['SCH-107', 'SCH-109', 'SCH-110', 'SCH-111', 'SCH-112', 'SCH-113', 'SCH-114']) {
    assert.ok(scholarships.some(s => s.id === id));
  }
  assert.ok(programs.find(p => p.id === 'bc-msf').scholarships.includes('SCH-107'));
  assert.ok(!programs.find(p => p.id === 'bc-msf').scholarships.includes('SCH-108'));
  assert.deepEqual(programs.find(p => p.id === 'ohio-msf').scholarships, ['SCH-111', 'SCH-112']);
  assert.ok(programs.find(p => p.id === 'ucsd-msf').scholarships.includes('SCH-114'));
  assert.ok(!programs.find(p => p.id === 'ucsd-msf').scholarships.includes('SCH-115'));
  assert.deepEqual(programs.find(p => p.id === 'tamu-msf').scholarships, []);
  assert.deepEqual(programs.find(p => p.id === 'tamu-qfin').scholarships, []);
  assert.ok(!scholarships.some(s => s.id === 'SCH-130'));
  assert.deepEqual(programs.find(p => p.id === 'auburn-msf').scholarships, []);
  assert.ok(programs.find(p => p.id === 'vanderbilt-msf').scholarships.includes('SCH-096'));
  assert.ok(!programs.find(p => p.id === 'vanderbilt-msf').scholarships.includes('SCH-051'));
  assert.ok(programs.find(p => p.id === 'mit-msf').scholarships.includes('SCH-085'));
  assert.ok(!programs.find(p => p.id === 'mit-msf').scholarships.includes('SCH-025'));
  assert.ok(scholarships.some(s => s.id === 'SCH-066'));
  for (const id of ['SCH-022', 'SCH-023', 'SCH-024', 'SCH-025', 'SCH-026', 'SCH-027', 'SCH-028', 'SCH-029', 'SCH-030', 'SCH-031']) {
    assert.equal(scholarships.find(s => s.id === id).hkEligible, 'yes');
    assert.equal(scholarships.find(s => s.id === id).twEligible, 'yes');
  }
  assert.equal(scholarships.find(s => s.id === 'SCH-032').hkEligible, 'unclear');
  assert.equal(scholarships.find(s => s.id === 'SCH-032').twEligible, 'unclear');
  assert.equal(scholarships.find(s => s.id === 'SCH-001').state, 'Eligibility unverified');
  assert.equal(scholarships.find(s => s.id === 'SCH-064').awardType, 'loan');
  assert.equal(awardTypeBadgeLabel('loan'), 'Loan');
  assert.equal(awardTypeBadgeLabel('loan', 'zh-Hant'), '貸款');
  assert.equal(awardTypeBadgeLabel('loan', 'zh-Hans'), '贷款');
  assert.equal(awardTypeBadgeLabel('scholarship'), null);
  assert.ok(programs.find(p => p.id === 'penn-mba').scholarships.includes('SCH-022'));
  assert.ok(programs.find(p => p.id === 'ucla-mba').scholarships.includes('SCH-046'));
  assert.ok(scholarships.some(s => s.id === 'SCH-084' && s.prcEligible === 'yes'));
  assert.ok(!scholarships.some(s => s.id === 'SCH-071'));
  assert.ok(programs.find(p => p.id === 'harvard-mba').scholarships.includes('SCH-075'));
});
test('SCH-070 CSC outstanding self-financed window is CLOSED as of 2026-12-07 with amounts unchanged', async () => {
  const sch = scholarships.find(s => s.id === 'SCH-070');
  const amount = 'Class A USD 6,000 (exceptional USD 10,000); Class B USD 10,000 — one-time';
  const state = 'CLOSED · 2026–27 national online window ended 2026-12-04 23:59 Beijing time; no extension found';
  const deadline = 'Online 2026-11-23 00:00 – 2026-12-04 23:59 Beijing time (system https://yxzfs.csc.edu.cn/) — window closed as of 2026-12-07; no extension published. Embassy/consulate first-round recommendations still due 2027-01-25.';
  assert.equal(sch.state, state);
  assert.equal(sch.tone, 'red');
  assert.equal(sch.asOf, '2026-12-07');
  assert.equal(sch.amount, amount);
  assert.equal(sch.deadline, deadline);
  assert.equal(awardIsClosed(sch), true);
  assert.equal(sch.note, '04-scholarships/opportunities/csc-outstanding-self-financed.md');

  const prc = JSON.parse(await readFile(new URL('../path/aid/prc-batch1/prc-awards.json', import.meta.url), 'utf8'));
  const raw = prc.awards.find(a => a.id === 'SCH-070');
  assert.equal(raw.state, state);
  assert.equal(raw.tone, 'red');
  assert.equal(raw.asOf, '2026-12-07');
  assert.equal(raw.amount, amount);
  assert.equal(raw.deadline, deadline);
  assert.match(raw.note, /Calendar close after the published Dec 4 23:59 Beijing deadline/);
  assert.match(raw.note, /portal liveness was not independently confirmed/);
  assert.match(raw.note, /Iceland embassy reminder dated 2026-11-30 \/ posted 2026-12-01/);
  assert.match(raw.note, /not an extension/);
  assert.deepEqual(raw.sources.map(s => s.url), [
    'https://se.china-embassy.gov.cn/sgxw/202610/t20261020_12043262.htm',
    'https://chicago.china-consulate.gov.cn/lxfw/lxmg/202610/t20261020_12043297.htm',
    'https://vancouver.china-consulate.gov.cn/tztg/202610/t20261017_12042187.htm',
    'https://montreal.china-consulate.gov.cn/jy/202610/t20261027_12047321.htm',
    'https://is.china-embassy.gov.cn/zjsg/sgtz/202612/t20261202_12071204.htm',
    'https://origin-bg.csc.edu.cn/article/4307',
  ]);

  const scan = JSON.parse(await readFile(new URL('../path/aid/aid-scan-2026-12-07/CHANGE-HANDOFF.json', import.meta.url), 'utf8'));
  assert.equal(scan.asOf, '2026-12-07');
  assert.deepEqual(scan.changedScholarshipIds, ['SCH-070']);
  assert.deepEqual(scan.changedProgramIds, []);
  assert.equal(scan.counts.costsChanged, 0);
  assert.equal(scan.counts.costsUnchanged, 18);

  const note = notes.find(n => n.path === sch.note);
  assert.match(note.body, /portal liveness was not independently confirmed/);
  assert.match(note.body, /not an extension/);
  assert.match(note.body, /first-round recommendations still due 2027-01-25/);
  assert.match(note.body, new RegExp(amount.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
});

test('SCH-074 P.E.O. IPS 2027–28 Eligibility Form window is CLOSED as of 2026-12-21 with amount and eligibility unchanged', () => {
  const sch = scholarships.find(s => s.id === 'SCH-074');
  const amount = 'Maximum USD 12,500; lesser amounts by need (verbatim IPS page)';
  const state = 'CLOSED · 2027–28 Eligibility Form window ended Dec 15, 2026; completed apps from filers due Feb 1 (enrolled) / Mar 15, 2027 (not yet enrolled)';
  const deadline = '2027–28 term: Eligibility Forms accepted Sep 15–Dec 15, 2026 (closed; no extension notice). Completed application materials from Eligibility Form filers due Feb 1, 2027 (already enrolled) or Mar 15, 2027 (not yet enrolled). Awards notified May 2027; acceptance by June 1, 2027.';
  assert.equal(sch.state, state);
  assert.equal(sch.tone, 'red');
  assert.equal(sch.asOf, '2026-12-21');
  assert.equal(sch.amount, amount);
  assert.equal(sch.deadline, deadline);
  assert.equal(sch.intlEligible, 'yes');
  assert.equal(sch.hkEligible, 'yes');
  assert.equal(sch.twEligible, 'yes');
  assert.equal(sch.prcEligible, 'yes');
  assert.equal(sch.url, 'https://www.peointernational.org/educational-support/international-peace-scholarship-fund/eligibility-and-application-process/');
  assert.equal(awardIsClosed(sch), true);
  assert.match(sch.state, /CLOSED/);
  assert.match(sch.state, /Dec 15, 2026/);
  assert.match(sch.deadline, /Dec 15, 2026/);
  assert.match(sch.deadline, /Feb 1, 2027/);
  assert.match(sch.deadline, /Mar 15, 2027/);
  assert.match(sch.deadline, /Eligibility Form filers/);
});

test('each researched field has comparable programs, official sources and a single shared DSAI dossier', () => {
  for (const area of ['Electrical engineering','Mechanical engineering','Bioengineering','Data science','AI & machine learning']) {
    const rows = filterPrograms('',area);
    assert.ok(new Set(rows.map(p=>p.university)).size >= 2,area);
    for (const p of rows) {
      assert.equal(p.rank,null);
      assert.equal(p.ranking,null);
      assert.ok(p.sources.some(([label])=>label==='Faculty research'));
      assert.equal(p.applicationRequirements.as_of,'2026-12-10');
    }
  }
  for (const area of ['Data science','AI & machine learning','All programs']) {
    assert.equal(filterPrograms('',area).filter(p=>p.id==='penn-ds').length,1);
  }
  assert.equal(programs.find(p=>p.id==='cmu-msml').availabilityType,'closed');
});
test('preliminary UC 2027-28 systemwide schedule is a note for berkeley-cs, berkeley-mba, and ucsd-cs only', () => {
  const catalogTuition = {
    'berkeley-cs': 73766.5,
    'berkeley-mba': 92755,
    'ucsd-cs': 38087.17,
  };
  const marker = /Preliminary UC 2027–28 systemwide tuition and fee schedule/;
  const noted = programs.filter(p => marker.test(p.costNote)).map(p => p.id).sort();
  assert.deepEqual(noted, Object.keys(catalogTuition).sort());
  const pdf = 'https://www.ucop.edu/operating-budget/_files/fees/202728/2027-28.pdf';
  for (const [id, tuition] of Object.entries(catalogTuition)) {
    const p = programs.find(row => row.id === id);
    assert.equal(p.tuition, tuition);
    assert.equal(p.period, '2026–27');
    assert.match(p.costNote, /may not be final/);
    assert.match(p.costNote, /not a complete 2027–28 program total/);
    assert.ok(p.sources.some(([, url]) => url === pdf));
    assert.ok(p.sources.some(([, url]) => url === 'https://www.ucop.edu/operating-budget/fees-and-enrollments/'));
    assert.ok(p.sources.some(([, url]) => url === 'https://www.ucop.edu/operating-budget/_files/fees/202627/2026-27.pdf'));
    assert.match(notes.find(n => n.path === p.note).body, marker);
  }
  assert.match(programs.find(p => p.id === 'ucsd-cs').costNote, /\$30,168 \(2026–27\) → \$30,840/);
  assert.match(programs.find(p => p.id === 'berkeley-cs').costNote, /\$13,676\.50 \(2026–27\) → \$13,991\.50/);
  assert.match(programs.find(p => p.id === 'berkeley-mba').costNote, /\$15,066 \(2026–27\) → \$15,738/);
  for (const id of ['ucla-cs', 'uci-cs', 'ucsb-cs', 'ucla-mba', 'uci-msf', 'ucsd-msf', 'berkeley-mfe']) {
    const p = programs.find(row => row.id === id);
    assert.ok(p, id);
    assert.doesNotMatch(p.costNote, marker);
    assert.ok(!p.sources.some(([, url]) => url.includes('/fees/202728/')));
  }
  assert.equal(
    scholarships.find(s => s.id === 'SCH-066').amount,
    '$20,000 (per indexed official Haas supplemental-scholarships page; direct fetch failed — re-verify)'
  );
  assert.ok(programs.find(p => p.id === 'berkeley-mba').scholarships.includes('SCH-066'));
});
test('course research links each listed subject to a degree, university source and published note', () => {
  const courses = filterPrograms('','All programs','With course research');
  assert.equal(courses.length,10);
  assert.equal(filterPrograms('','DS','With course research').length,2);
  for (const p of courses) {
    const {groups,sources,completion,basis} = p.curriculum;
    const {body} = notes.find(n=>n.path===p.note);
    for (const text of [completion,basis,'## Courses & curriculum']) assert.ok(body.includes(text),p.id);
    assert.ok(sources.length && groups.length >= 2,p.id);
    for (const [,url] of sources) {
      assert.match(new URL(url).hostname,/\.edu$/);
      assert.ok(body.includes(url),p.id);
    }
    for (const group of groups) {
      assert.ok(group.rule && group.courses.length,p.id);
      for (const [code,subject] of group.courses) assert.ok(body.includes(code+' — '+subject),p.id);
    }
  }
});
