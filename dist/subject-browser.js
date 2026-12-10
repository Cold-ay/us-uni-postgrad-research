import { createLocalizedSearch } from './i18n.js';
import {
  limitedModes, subjectBasis, subjectById, subjectCounts, subjectDate, subjectFields, subjectHref,
  subjectModes, subjectNote, subjectRank, subjectRows, subjectSources,
} from './subject-research.js';

const esc = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link = (label, url) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
const sources = (urls, label) => `<div class="source-links">${[...new Set(urls)].map((u,i) => link(i ? 'Additional university source' : label,u)).join('')}</div>`;
const marks = values => `<ul class="subject-topics">${values.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
const currency = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',minimumFractionDigits:0,maximumFractionDigits:2});
const formatCourses = r => r.courses?.length ? `<dl class="subject-courses">${r.courses.map(c => `<div><dt><a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer"><span lang="en" translate="no">${esc(c.code)}</span></a></dt><dd>${esc(c.topic)}</dd></div>`).join('')}</dl>` : '';
const rankMark = r => `<span class="rank-badge" translate="no">${subjectRank(r)}</span><small class="subject-basis">${esc(subjectBasis(r))}</small>`;
const access = r => `<span class="pill${limitedModes.has(r.mode) ? ' amber' : ''}">${subjectModes[r.mode]}</span>`;
const fee = r => r.tuition.amount == null ? esc(r.tuition.basis) : `<strong>${currency.format(r.tuition.amount)}</strong><small class="table-cost-basis">${esc(r.tuition.basis)} · ${esc(r.tuition.year)}</small>`;
const search = createLocalizedSearch(r => [r.university,r.short,r.school,r.degree,subjectFields[r.field],r.plan,...r.topics,...(r.courses||[]).flatMap(c=>[c.code,c.code.replaceAll(' ',''),c.topic]),r.faculty.name,r.faculty.area,subjectModes[r.mode],subjectBasis(r)].join(' '));
export function subjectMatches({field='', query='', mode='all'} = {}) {
  return search(subjectRows.filter(r => (!field || r.field===field) &&
    (mode==='all' || (mode==='limited' ? limitedModes.has(r.mode) : mode==='priced' ? r.tuition.amount!=null : r.mode===mode))), query);
}
const refs = (r,category) => sources(r[category].sources,'Admissions instructions');
const awardLabels = {
  'SCH-060':'Hong Kong · Chiang Chen Overseas Fellowship (engineering graduates)',
  'SCH-063':'SWE international scholarships (women in eligible engineering or computing programs)',
  'SCH-015':'Hong Kong · HKSES postgraduate award (residence conditions)',
  'SCH-019':'Taiwan · MOE overseas award (low-income category)',
  'SCH-002':'Stanford · Knight-Hennessy Scholars (2027 round closed)',
  'SCH-156':'Penn Engineering · US citizenship or permanent residency required',
};
export function subjectAwards(r) {
  return r.funding.awards.map(id => `<button class="requirements-link" data-award="${id}">${awardLabels[id]} ↗</button>`).join('');
}
export function subjectTable(list, selected) {
  return `<div class="table-wrap ranking-table subject-table"><table><caption class="sr-only">U.S. News graduate subject ranks and master’s routes</caption><thead><tr><th scope="col">Subject rank</th><th scope="col">School &amp; degree route</th><th scope="col">Study route</th><th scope="col">Tuition reference</th><th scope="col">Compare</th></tr></thead><tbody>${list.map((r,i)=>`
    ${i===0 || list[i-1].basis!==r.basis ? `<tr class="category-row"><th scope="colgroup" colspan="5">${esc(subjectSources[r.basis].title)} <small>· U.S. News 2026</small></th></tr>` : ''}
    <tr><td>${rankMark(r)}</td><th scope="row"><a class="school-link" href="${subjectHref(r)}">${esc(r.short)} ↗</a><p class="degree" lang="en" translate="no">${esc(r.degree)}</p></th><td>${access(r)}</td><td>${fee(r)}</td>
    <td><label class="compare-toggle"><input type="checkbox" data-compare="${r.id}" ${selected.has(r.id)?'checked':''}><span class="sr-only">Compare ${esc(r.short)} ${esc(subjectFields[r.field])}</span></label></td></tr>`).join('')}</tbody></table></div>`;
}
export function subjectCards(list, selected) {
  return `<div class="program-grid">${list.map(r=>`<article class="program-card"><div class="card-body">
    <div class="card-top">${rankMark(r)}${access(r)}</div><h3><a class="school-link" href="${subjectHref(r)}">${esc(r.short)} ↗</a></h3>
    <p class="degree" lang="en" translate="no">${esc(r.degree)}</p><p class="card-summary">${esc(r.plan)}</p>
    <div class="cost"><span class="cost-label">Tuition reference</span>${fee(r)}</div></div>
    <div class="card-footer"><label class="compare-toggle"><input type="checkbox" data-compare="${r.id}" ${selected.has(r.id)?'checked':''}> Compare<span class="sr-only"> ${esc(r.short)}</span></label>
    <a class="button small" href="${subjectHref(r)}">View research ↗</a></div></article>`).join('')}</div>`;
}
const explanations = {
  DS:'DS uses the graduate Statistics ranking to select universities. The degree column identifies the data science, applied statistics or statistics route researched at each school.',
  AIML:'The AI specialty lists 22 schools. Eleven additional schools come from the graduate CS ranking, including every tie at the cutoff. The two groups retain their published ranks.',
  EE:'Schools are ordered by the graduate Electrical / Electronic / Communications Engineering ranking. The degree column identifies the EE or ECE route at each school.',
  ME:'Schools are ordered by the graduate Mechanical Engineering ranking. The cutoff includes every school tied at rank 26.',
  BioE:'Schools are ordered by the graduate Biomedical Engineering / Bioengineering ranking. All three schools tied at rank 29 are included.',
};
let query='', mode='all', lastField='';
export function showSubjectBrowser(main, field, school, selected) {
  if (!Object.hasOwn(subjectFields,field)) field='EE';
  if (lastField!==field) { query=''; mode='all'; lastField=field; }
  const detail=subjectById.get('subject-'+field+'-'+school);
  if (detail) {main.innerHTML=subjectDetail(detail,selected);return;}
  const bases=field==='AIML'?['AI','CS']:[field==='DS'?'Statistics':field];
  main.innerHTML=`<header class="page-heading"><div class="eyebrow">U.S. NEWS · 2026</div><h1>Graduate subject rankings</h1><p class="intro">Compare master’s routes for Fall 2027 across five graduate subjects.</p></header>
    <nav class="subject-tabs" aria-label="Graduate research fields">${Object.entries(subjectFields).map(([key,name])=>`<a href="#rankings/${key}" ${key===field?'aria-current="page"':''}><b translate="no" lang="en">${name}</b><span>${subjectCounts[key]}</span></a>`).join('')}</nav>
    <section class="subject-scope"><h2>${subjectSources[bases[0]].title}</h2><p>${explanations[field]} <span>An equals sign (=) marks a published tie.</span></p><div class="subject-source-row">${bases.map(b=>`<span><b>${esc(b)}</b> · ${link('Publisher',subjectSources[b].publisher)} · ${link('Ranking table',subjectSources[b].reproduction)}</span>`).join('')}<a href="${subjectNote}">Ranking methodology ↗</a></div></section>
    <div class="toolbar subject-toolbar"><label class="search"><span aria-hidden="true">⌕</span><span class="sr-only">Search subject research</span><input id="subject-search" type="search" value="${esc(query)}" placeholder="School, subject or professor…"></label>
    <label class="filter-label">Study route <select class="filter-select" id="subject-mode">${[['all','All routes'],['campus','On campus'],['online','Online degree'],['hybrid','Online with campus requirement'],['limited','Restrictions & exceptions'],['priced','With tuition reference']].map(([id,text])=>`<option value="${id}" ${id===mode?'selected':''}>${text}</option>`).join('')}</select></label><a class="text-link" href="./subject-rankings.csv" download>Download all five fields (CSV) ↓</a></div>
    <div class="section-row"><h2>Ranked schools</h2><span id="subject-count" aria-live="polite"></span></div><div id="subject-results"></div>`;
  const draw=()=>{
    const matches=subjectMatches({field,query,mode});
    main.querySelector('#subject-count').textContent=`${matches.length} of ${subjectCounts[field]} entries`;
    main.querySelector('#subject-results').innerHTML=matches.length?subjectTable(matches,selected):'<div class="empty"><h3>No matching schools.</h3><button class="button secondary" id="clear-subject-search">Reset filters</button></div>';
    const reset=main.querySelector('#clear-subject-search');
    if(reset)reset.onclick=()=>{query='';mode='all';showSubjectBrowser(main,field,'',selected);main.querySelector('#subject-search').focus();};
  };
  main.querySelector('#subject-search').oninput=e=>{query=e.target.value;draw();};
  main.querySelector('#subject-mode').onchange=e=>{mode=e.target.value;draw();};
  draw();
}
function subjectDetail(r, selected) {
  const limited=['none','internal','restricted','closed'].includes(r.mode);
  return `<article class="subject-dossier"><a class="text-link" href="#rankings/${r.field}">← <span translate="no">${subjectFields[r.field]}</span> · Ranked schools</a>
  <header class="page-heading"><div class="eyebrow">U.S. NEWS 2026 · ${esc(subjectBasis(r))} · ${subjectRank(r)}</div><h1>${esc(r.short)}</h1><p class="intro" lang="en" translate="no">${esc(r.degree)}</p><div class="inline-actions">${access(r)}<label class="compare-toggle"><input type="checkbox" data-compare="${r.id}" ${selected.has(r.id)?'checked':''}> Compare</label>${r.dossier?`<button class="requirements-link" data-program="${esc(r.dossier)}">Detailed program dossier ↗</button>`:''}</div></header>
  <div class="subject-detail-grid">
  <section><h2>Courses &amp; curriculum</h2><p>${esc(r.plan)}</p>${marks(r.topics)}${formatCourses(r)}<p class="limit">Subject examples follow university catalogs. Confirm the Fall 2027 timetable and elective approval.</p>${sources([r.url,...r.courseSources],'Degree and curriculum')}</section>
  <section><h2>Application requirements</h2><p>${access(r)}</p>${limited?`<p>${esc(r.plan)}</p>`:`<p>Application items listed by the university</p>${marks(r.admission.items)}<p class="limit">Check the program checklist for required items, exemptions, deadlines and test policies for your background.</p>`}${refs(r,'admission')}${r.dossier?`<button class="requirements-link" data-requirements="${esc(r.dossier)}">View full requirements ↗</button>`:''}</section>
  <section><h2>Tuition reference</h2><div class="subject-fee">${fee(r)}</div>${sources([r.tuition.url,r.tuition.scopeUrl].filter(Boolean),'University tuition and fees')}</section>
  <section><h2>Faculty research</h2><p><strong lang="en" translate="no">${esc(r.faculty.name)}</strong></p><p>${esc(r.faculty.area)}</p><p class="limit">Supervision and lab openings require confirmation with the department.</p>${sources([r.faculty.url],'Faculty or research group')}</section>
  <section><h2>Internships &amp; career support</h2><p>${esc(r.internship.note)}</p>${sources([r.internship.url],'Internship or career evidence')}</section>
  <section><h2>Scholarships &amp; funding</h2><p>${esc(r.funding.note)}</p><div class="subject-awards">${subjectAwards(r)}</div>${r.funding.awards.length?'<p class="limit">A scholarship link opens its separate eligibility record. Check the application year and residence conditions.</p>':''}${sources([r.funding.url],'Funding and eligibility')}<a class="text-link" href="#scholarships">Browse scholarship library ↗</a></section></div>
  <footer class="subject-provenance"><span>Research checked · ${subjectDate}</span><div><b>${esc(subjectSources[r.basis].title)}</b> · ${link('Publisher',subjectSources[r.basis].publisher)} · ${link('Ranking table',subjectSources[r.basis].reproduction)}</div></footer></article>`;
}
export const subjectCompareFacts = r => ({
  'School & degree route':`<a class="text-link" href="${subjectHref(r)}">${esc(r.degree)} ↗</a>`, 'Study route':access(r),
  'Ranking & publisher':rankMark(r)+'U.S. News 2026', 'Courses & curriculum':esc(r.plan)+marks(r.topics),
  'Application requirements':marks(r.admission.items) + (r.admission.items.length ? '' : access(r))+refs(r,'admission'),
  'Tuition reference':fee(r)+sources([r.tuition.url,r.tuition.scopeUrl].filter(Boolean),'University tuition and fees'),
  'Faculty research':esc(r.faculty.name)+' · '+esc(r.faculty.area)+sources([r.faculty.url],'Faculty or research group'),
  'Internships & career support':esc(r.internship.note)+sources([r.internship.url],'Internship or career evidence'),
  'Scholarships & funding':esc(r.funding.note)+sources([r.funding.url],'Funding and eligibility'),
});
