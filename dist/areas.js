/**
 * Program area registry — CS, MBA, and MSF (Finance) families share one catalog pipeline.
 * MSF batches 1–4 (TFE Times 2026 ranks 1–30) plus unranked florida-msft, chicago-booth-mif, columbia-msfe, and tamu-qfin.
 * Quant/MFE is a separate quant-mfe track (QuantNet 2026). Those ids are Finance rows with tfeRank null.
 */

/** Locked quant-mfe catalog ids. Aliases (gatech-qcf, nyu-courant) are not rows. */
export const QUANT_MFE_CATALOG_IDS = [
  'berkeley-mfe',
  'cmu-mscf',
  'baruch-mfe',
  'columbia-ieor-mfe',
  'gt-qcf',
  'chicago-finmath',
  'nyu-courant-mf',
  'stanford-mcf',
];

export const additionalAreas = [
  ['Electrical engineering', '-ee', '06-engineering/electrical'],
  ['Mechanical engineering', '-me', '06-engineering/mechanical'],
  ['Bioengineering', '-bioe', '06-engineering/bioengineering'],
  ['Data science', '-ds', '07-data-science'],
  ['AI & machine learning', '-aiml', '08-ai-machine-learning'],
].map(([area, catalogIdSuffix, folder]) => ({
  area, catalogIdSuffix, folder, kind:'MS', tabShort:area, color:'sage',
  statTitle:area, statSubtitle:'University program research', csvCategory:area,
}));

export const PROGRAM_AREAS = [
  {
    area: 'Computer science',
    kind: 'MS',
    color: 'clay',
    folder: '02-computer-science',
    catalogIdSuffix: '-cs',
    tabShort: 'CS',
    statTitle: 'CS departments',
    statSubtitle: 'Top 30, with cutoff ties',
    tableSectionTitle: 'Graduate computer science departments',
    detailEyebrow: 'Computer science',
    csvCategory: 'Graduate CS department',
    sortOrder: 1,
  },
  {
    area: 'Business',
    kind: 'MBA',
    color: 'sage',
    folder: '03-business',
    catalogIdSuffix: '-mba',
    tabShort: 'MBA',
    statTitle: 'MBA schools',
    statSubtitle: 'Full-time ranking',
    tableSectionTitle: 'Full-time MBA',
    detailEyebrow: 'MBA',
    csvCategory: 'Full-time MBA',
    sortOrder: 2,
  },
  {
    area: 'Finance',
    kind: 'MSF',
    color: 'brass',
    folder: '05-finance',
    catalogIdSuffix: '-msf',
    tabShort: 'MSF',
    statTitle: 'MSF programs',
    statSubtitle: 'TFE Times 2026 · ranks 1–30 · QuantNet track separate',
    tableSectionTitle: 'Master of Finance (MSF) programs',
    detailEyebrow: 'MSF',
    csvCategory: 'Master of Finance (MSF)',
    sortOrder: 3,
  },
  ...additionalAreas,
];

/** Intended catalog id convention for future MSF ingest: `{school-key}-msf` (parallel to `-cs` / `-mba`). */
export const MSF_CATALOG_ID_SUFFIX = '-msf';

const byArea = new Map(PROGRAM_AREAS.map(a => [a.area, a]));

export function programAreaByName(area) {
  return byArea.get(area);
}

export function kindForArea(area) {
  return programAreaByName(area)?.kind ?? 'MS';
}

export function colorForArea(area) {
  return programAreaByName(area)?.color ?? 'clay';
}

export function folderForArea(area) {
  return programAreaByName(area)?.folder ?? '02-computer-science';
}

export function programAreaFilterTabs() {
  return ['All programs', ...PROGRAM_AREAS.map(a => a.area)];
}

export function rankingSourceShortLabel(area) {
  return programAreaByName(area)?.tabShort ?? area;
}

export function isCatalogProgramId(id) {
  if (!id || typeof id !== 'string') return false;
  return PROGRAM_AREAS.some(a => id.endsWith(a.catalogIdSuffix))
    || id === 'cmu-msml'
    || id.endsWith('-mscs')
    || id.endsWith('-msft')
    || id.endsWith('-mif')
    || id.endsWith('-msfe')
    || id.endsWith('-qfin')
    || QUANT_MFE_CATALOG_IDS.includes(id);
}

export function catalogIdArea(id) {
  if (!id) return null;
  if (id === 'cmu-msml') return 'AI & machine learning';
  if (id.endsWith('-mscs')) return 'Computer science';
  // Locked Finance ids that do not use the classic -msf suffix.
  if (id.endsWith('-msft') || id.endsWith('-mif') || id.endsWith('-msfe') || id.endsWith('-qfin')) return 'Finance';
  if (QUANT_MFE_CATALOG_IDS.includes(id)) return 'Finance';
  for (const a of PROGRAM_AREAS) {
    if (id.endsWith(a.catalogIdSuffix)) return a.area;
  }
  return null;
}
