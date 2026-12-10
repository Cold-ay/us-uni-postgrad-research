import { dictionaries } from './translations.js';
import { areaFromCode, hasProgramArea, normalizeCourseQuery, programSearchText } from './program-search.js';
export const locales = ['en','zh-Hant','zh-Hans'];
const escapeRE = s => s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const keys = Object.keys(dictionaries['zh-Hant']).sort((a,b)=>b.length-a.length);
const pattern = new RegExp(keys.map(k=>`${/^[a-z]/i.test(k)?'(?<![A-Za-z])':''}${escapeRE(k)}${/[a-z]$/i.test(k)?'(?![A-Za-z])':''}`).join('|'),'g');
export function resolveLocale(search, saved) {
 const requested = new URLSearchParams(search).get('lang');
 return locales.includes(requested) ? requested : locales.includes(saved) ? saved : 'en';
}
export function awardTypeBadgeLabel(awardType, locale = 'en') {
  if (awardType === 'loan') return translate('Loan', locale);
  return null;
}
export function translate(text, locale = 'en') {
 if(locale==='en' || !dictionaries[locale]) return String(text);
 const value=String(text);
 if (dictionaries[locale][value]) return dictionaries[locale][value];
 const dynamic = value
   .replace(/(\d+) of (\d+) entries/g,'$1 / $2 項資料')
   .replace(/Page (\d+) of (\d+)/g,'第 $1 頁，共 $2 頁')
   .replace(/(\d+) PROGRAMS? SELECTED/g,'已選擇 $1 項課程')
   .replace(/(\d+) programs? selected for comparison/g,'已選擇 $1 項課程進行比較');
 const result=dynamic.replace(pattern,match=>dictionaries[locale][match]);
 return locale==='zh-Hans' ? result.replaceAll('項','项').replaceAll('資料','资料').replaceAll('頁','页').replaceAll('選擇','选择').replaceAll('課程','课程').replaceAll('進行','进行').replaceAll('比較','比较') : result;
}
// Records are immutable for the lifetime of this static catalog.
export function createLocalizedSearch(textFor) {
 const index = new WeakMap();
 return (items, query) => {
  const term = query.trim().toLocaleLowerCase();
  if (!term) return items;
  return items.filter(item => {
   if (!index.has(item)) {
    const text = textFor(item);
    index.set(item, locales.map(locale => translate(text, locale).toLocaleLowerCase()));
   }
   return index.get(item).some(text => text.includes(term));
  });
 };
}
const searchProgramText = createLocalizedSearch(programSearchText);
export function localizedSearch(items, query) {
 const area = areaFromCode(query);
 return area ? items.filter(p => hasProgramArea(p, area)) : searchProgramText(items, normalizeCourseQuery(query));
}

export function updatePageTitle() {
 const name = document.querySelector('[data-nav][aria-current="page"] .nav-name');
 if (name) document.title = `${name.textContent} — Fieldnotes`;
}

export function initLanguage() {
 let saved;try{saved=localStorage.getItem('fieldnotes-language');}catch{}
 let language=resolveLocale(location.search,saved);
 const originalText=new WeakMap(),originalAttributes=new WeakMap();
 const select=document.querySelector('#language');
 const excluded = 'script,style,[translate="no"],#language option';
 const attributes = ['placeholder', 'aria-label', 'title'];

 function visit(node) {
  if (node.nodeType === Node.TEXT_NODE) {
   if (!node.nodeValue.trim()) return;
   const previous=originalText.get(node);
   const original=previous&&node.nodeValue===previous.output?previous.input:node.nodeValue;
   const output=translate(original,language);
   originalText.set(node,{input:original,output});
   if(node.nodeValue!==output)node.nodeValue=output;
   return;
  }
  if (node.nodeType !== Node.ELEMENT_NODE || node.matches(excluded)) return;
  for (const attribute of attributes) {
    if(!node.hasAttribute(attribute))continue;
    const saved=originalAttributes.get(node)||{};
    const old=saved[attribute],value=node.getAttribute(attribute);
    const input=old&&old.output===value?old.input:value;
    const output=translate(input,language);
    saved[attribute]={input,output};
    originalAttributes.set(node,saved);
    if (value !== output) node.setAttribute(attribute,output);
  }
  for (let child=node.firstChild; child; child=child.nextSibling) visit(child);
 }

 const observer = new MutationObserver(translateChanges);
 function watch() {
  if (language !== 'en') observer.observe(document.body,{subtree:true,childList:true,characterData:true});
 }
 function translateChanges(records) {
  if (!records.length) return;
  const roots = new Set();
  for (const record of records) {
   if (record.type === 'characterData') roots.add(record.target);
   else for (const node of record.addedNodes) roots.add(node);
  }
  observer.disconnect();
  try {
   for (const node of roots) {
    if (!node.isConnected || node.parentElement?.closest(excluded)) continue;
    let parent = node.parentNode;
    while (parent && !roots.has(parent)) parent = parent.parentNode;
    if (!parent) visit(node);
   }
  } finally { watch(); }
 }
 function applyLanguage() {
  const restoreEnglish = document.documentElement.lang !== 'en';
  observer.disconnect();
  document.documentElement.lang=language;
  select.value=language;
  if (language !== 'en' || restoreEnglish) visit(document.body);
  updatePageTitle();
  document.querySelector('#original-language-note').hidden=language==='en';
  watch();
 }
 function setLanguage(value) {
  language=locales.includes(value)?value:'en';
  try{localStorage.setItem('fieldnotes-language',language);}catch{}
  const url=new URL(location.href);url.searchParams.set('lang',language);history.replaceState(history.state,'',url);
  applyLanguage();document.dispatchEvent(new CustomEvent('languagechange',{detail:language}));
 }
 select.addEventListener('change',()=>setLanguage(select.value));
 window.addEventListener('popstate',()=>{
  const next = resolveLocale(location.search, language);
  if (next !== language) {
   language = next;
   applyLanguage();
  }
 });
 applyLanguage();
 const flush = () => translateChanges(observer.takeRecords());
 return { get locale(){ return language; }, flush, apply: applyLanguage };
}
