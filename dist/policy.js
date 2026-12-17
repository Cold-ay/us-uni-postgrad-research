export const asOf = '2026-12-17';
export const scanType = 'initial_baseline+delta';
export const items = [
  {
    id: 'opt-fees-nprm-2026-10',
    title: 'DHS proposes $70,000 / $30,000 OPT recommendation fees on schools',
    summary: 'NPRM published 2026-10-08 (ICEB-2026-0100): SEVP-certified schools would pay $70,000 before first OPT recommendation of any type and $30,000 before each subsequent OPT (including STEM). CPT excluded. Comments due 2026-11-09. Not in effect.',
    sources: [
      'https://www.federalregister.gov/documents/2026/10/08/2026-20660/optional-practical-training-fees',
      'https://oiss.yale.edu/news/dhs-proposes-new-fees-for-optional-practical-training-opt',
    ],
    affected: ['F-1 students seeking OPT/STEM OPT', 'SEVP schools/DSOs', 'top CS/MBA ISSS offices'],
    slate_impact: 'High for Fall 2027 cohort post-grad OPT windows if finalized; current OPT rules remain until final rule.',
    school_specific: true,
    confidence: 'developing'
  },
  {
    id: 'baseline-sevis-visa-opt-fees',
    title: 'Current baseline: SEVIS $350, MRV $185, I-765 OPT track, entry/issuance windows',
    summary: 'I-901 SEVIS F/M $350; student visa application $185; F/M visas up to 365 days before start; entry ≤30 days before I-20 start; I-765 commonly $520 paper / $470 online; OPT/STEM premium $1,780 (G-1055 10/16/26).',
    sources: [
      'https://www.ice.gov/sevis/i901',
      'https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html',
      'https://www.uscis.gov/sites/default/files/document/forms/g-1055.pdf',
    ],
    affected: ['Prospective and current F-1 students', 'Fall 2027 applicants'],
    slate_impact: 'Operational cost and timeline baseline.',
    school_specific: false,
    confidence: 'confirmed'
  },
  {
    id: 'visa-wait-times-2026-09',
    title: 'F/M/J interview wait times vary sharply by post (State table 2026-09-17)',
    summary: 'Hong Kong <0.5 month; Shanghai 1; Guangzhou 2.5; Beijing 5.5; Mumbai 2.5; New Delhi 2; Vancouver 8. Estimates only; exclude administrative processing.',
    sources: [
      'https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/global-visa-wait-times.html',
    ],
    affected: ['F-1 visa applicants by consular post'],
    slate_impact: 'Start interviews early for Fall 2027 in longer-wait posts.',
    school_specific: false,
    confidence: 'confirmed'
  },
  {
    id: 'yale-oiss-opt-alert',
    title: 'Yale OISS publishes OPT fee NPRM guidance for students',
    summary: 'Yale OISS (2026-10-08) confirms NPRM is proposal only; current OPT/STEM processing continues; fee would be paid by school before I-20 OPT recommendation.',
    sources: ['https://oiss.yale.edu/news/dhs-proposes-new-fees-for-optional-practical-training-opt'],
    affected: ['Yale F-1 students', 'peer ISSS at top schools'],
    slate_impact: 'Template for how top-school ISSS may communicate; monitor peers.',
    school_specific: true,
    confidence: 'confirmed'
  },
  {
    id: 'isss-opt-nprm-wave-2026-10',
    title: 'Catalog-school ISSS offices publish OPT fee NPRM alerts (25 of 42 crawled)',
    summary: 'Deep ISSS crawl of unique Fall 2027 CS/MBA catalog universities: 25 public OPT-fee NPRM posts (proposal only; $70k/$30k school-paid fees; comments generally through 2026-11-09; current OPT continues). 12 confirmed no public OPT NPRM post on fetched pages (several still cover D/S injunction and/or CPT pauses). 5 fetch failed (Chicago, Emory, UVA, UCSB, UGA)—not no-alert. Schools with alerts include Yale, MIT, CMU, Berkeley, Cornell, Princeton, Georgia Tech, UW, Michigan, UCSD, Columbia (CF-blocked body), UCLA, Wisconsin–Madison, Penn, JHU, USC, Brown, Dartmouth, UCI, UNC, Vanderbilt, Indiana, UT Dallas, WashU, Rice. Several state they will oppose/comment or coordinate with associations. Not legal advice.',
    sources: [
      'https://www.cmu.edu/oie/news-and-events/2026-2027/october/opt-proposed-rule.html',
      'https://iso.mit.edu/news/dhs-proposed-rule-to-establish-new-f-1-optional-practical-training-fees/',
      'https://internationaloffice.berkeley.edu/immigration/policy-updates',
      'https://davisic.princeton.edu/immigration/current-students/optional-practical-training',
      'https://international.globallearning.cornell.edu/alerts/guidance-dhs-proposes-new-opt-fees',
      'https://isss.oie.gatech.edu/content/optional-practical-training',
      'https://iss.washington.edu/dhs-proposes-new-opt-fees/',
      'https://internationalcenter.umich.edu/about/news/opt-fee-proposal',
      'https://iseo.ucsd.edu/contact/news/updates.html',
      'https://isso.columbia.edu/news/dhs-proposes-new-fees-optional-practical-training-opt',
      'https://internationalcenter.ucla.edu/immigration-updates',
      'https://iss.wisc.edu/proposed-rule-change-to-collect-opt-stem-fees/',
      'https://global.upenn.edu/isss/news-articles/dhs-proposes-new-opt-fees-current-requirements-unchanged/',
      'https://ois.jhu.edu/university-community-resources/legal/recent-federal-immigration-actions/',
      'https://ois.usc.edu/update-regarding-proposed-opt-fees/',
    ],
    affected: [
      'F-1 students at catalog schools',
      'Fall 2027 CS/MBA applicants watching OPT path',
      'ISSS/DSO offices',
    ],
    slate_impact: 'Shows broad top-school awareness and likely institutional pushback before Nov 9 comments; OPT rules unchanged until any final rule.',
    school_specific: true,
    confidence: 'confirmed'
  },
  {
    id: 'isss-opt-nprm-opposing-comments',
    title: 'Several top schools publicly plan opposing comments on OPT fee NPRM',
    summary: 'Public ISSS pages state institutional opposition or comment plans / association coordination, including: Cornell, Dartmouth, Michigan Ann Arbor, Penn, USC, University of Washington. Still proposal-only; no fee in effect.',
    sources: [
      'https://international.globallearning.cornell.edu/alerts/guidance-dhs-proposes-new-opt-fees',
      'https://iss.washington.edu/dhs-proposes-new-opt-fees/',
      'https://internationalcenter.umich.edu/about/news/opt-fee-proposal',
      'https://global.upenn.edu/isss/news-articles/dhs-proposes-new-opt-fees-current-requirements-unchanged/',
      'https://ois.usc.edu/update-regarding-proposed-opt-fees/',
      'https://ovis-intl.dartmouth.edu/taxes-legal/federal-immigration-law-and-policy-changes',
    ],
    affected: ['F-1 students at those schools', 'peers watching comment period'],
    slate_impact: 'Signal that elite ISSS offices expect advocacy/litigation path if rule finalizes; monitor comment docket through 2026-11-09.',
    school_specific: true,
    confidence: 'confirmed'
  },
  {
    id: 'i-765-opt-paper-filing-location-2026-10-07',
    title: 'USCIS changed Form I-765 paper filing locations (incl. F-1 OPT)',
    summary: 'Effective 2026-10-07, USCIS changed lockbox filing addresses for mailed Form I-765. Standalone paper I-765 for F-1 OPT categories (c)(3)(A) pre-completion, (c)(3)(B) post-completion, and (c)(3)(C) STEM OPT goes to USCIS Chicago Lockbox (USPS Attn I-765 C03, P.O. Box 805373, Chicago, IL 60680-5374; courier Attn I-765 C03 (Box 805373), 131 S. Dearborn, 3rd Floor, Chicago, IL 60603-5517). 30-day grace: forms postmarked on or before 2026-11-09 to any prior location still accepted. Wrong post-grace address may delay or risk rejection. Online filing and fee amounts unchanged by this alert. Same-day changes also hit I-539 and other forms. In effect for new mailings.',
    sources: [
      'https://www.uscis.gov/i-765-addresses',
      'https://www.uscis.gov/forms/us-citizenship-and-immigration-services-filing-locations-and-online-filing-options-updates',
      'https://www.uscis.gov/i-765',
    ],
    affected: ['current F-1 filing paper OPT/STEM OPT I-765', 'future OPT paper filers'],
    slate_impact: 'Low for Fall 2027 applicants now (OPT years away); material process risk for anyone mailing OPT I-765 before/after the 2026-11-09 grace end.',
    school_specific: false,
    confidence: 'confirmed'
  },
  {
    id: 'ead-auto-ext-final-2026-10',
    title: 'DHS finalizes removal of automatic EAD extensions (certain categories)',
    summary: 'Final rule 2026-20955 (91 FR 65306), effective 2026-10-14, reaffirms the Oct 30, 2025 IFR: for covered categories, a timely I-765 renewal filed on/after 2025-10-30 does not automatically extend an expired/expiring EAD (limited statutory/TPS exceptions). USCIS OPT page still states that a timely STEM OPT I-765 yields a separate 180-day employment-authorization bridge while pending. Northeastern OGS note (IFR-day) says the change does not impact F-1 STEM OPT extension 180-day bridge. Not legal advice; student-category edge cases developing.',
    sources: [
      'https://www.federalregister.gov/documents/2026/10/14/2026-20955/removal-of-automatic-extensions-for-certain-employment-authorization-documents',
      'https://www.uscis.gov/working-in-the-united-states/students-and-exchange-visitors/optional-practical-training-opt-for-f-1-students',
      'https://international.northeastern.edu/ogs/dhs-ends-automatic-ead-extensions-for-certain-applicants/',
    ],
    affected: [
      'EAD renewal filers in covered 274a.12(c) categories',
      'F-1 OPT/STEM applicants (STEM bridge appears intact per USCIS OPT page)',
    ],
    slate_impact: 'Fall 2027 post-grad OPT/STEM path: do not assume general auto-EAD extension; STEM 180-day bridge still described by USCIS.',
    school_specific: false,
    confidence: 'confirmed'
  },
  {
    id: 'deference-nprm-2026-10',
    title: 'USCIS proposes removing deference to prior eligibility determinations on extensions',
    summary: 'NPRM 2026-20941 published 2026-10-14 would remove 8 CFR 214.1(c)(5) deference when adjudicating requests to extend a petition for employment/stay (same facts). Comments due 2026-11-13. Not in effect. Primary path is employment-based I-129 extensions (e.g. H-1B), i.e. post-OPT pipeline, not F-1 study admission.',
    sources: [
      'https://www.federalregister.gov/documents/2026/10/14/2026-20941/removing-deference-to-prior-uscis-determinations-of-eligibility',
    ],
    affected: [
      'Nonimmigrant workers seeking petition/stay extensions',
      'F-1 alumni later on H-1B/other worker categories',
    ],
    slate_impact: 'Adjacent watch for Fall 2027 → OPT → H-1B path; could raise extension RFEs/denials if finalized. Not a current F-1 study-rule change.',
    school_specific: false,
    confidence: 'developing'
  },
  {
    id: 'sevp-cpt-broadcasts-stayed',
    title: 'SEVP issues BCM 2611-03 on the November 17 CPT stay and injunction',
    summary: 'On 20 November 2026 SEVP issued Broadcast Message 2611-03, ‘Preliminary Injunction and Stay Issued on Curricular Practical Training Broadcast Messages Disseminated on August 12, 2026, and August 24, 2026,’ to all SEVIS users. The message reports the 17 November 2026 D. Mass. preliminary injunction and stay in Association of American Universities v. DHS, No. 1:26-cv-14520, and quotes the party-specific Rule 65 injunction from ECF 36 p. 24 (defendants enjoined from carrying out the August 12 and August 24 interpretation of 8 C.F.R. § 214.2(f)(10)(i) as to the plaintiffs and each of their members, including employees and students, prospectively and as to pre-broadcast conduct and approvals). ICE has also added banner text on the SEVIS What\'s New and SEVIS home pages that the August 12 (BCM 2608-01) and August 24 (BCM 2608-02) broadcasts ‘are enjoined and stayed and should not be relied on or followed at this time.’ The underlying court posture is unchanged: ECF 36 remains operative, including the nationwide APA § 705 stay (broadcasts may not be enforced or applied pending judicial review) that BCM 2611-03 does not quote. No notice of appeal or stay pending appeal was found (last known filing still 17 November 2026; CourtListener last updated 22 November 2026, 6:08 a.m.). Study in the States is not yet updated. Already-denied CPT is not automatically restored; the BCM adds no rescission instruction. DSO authorization still applies. This remains preliminary relief, not a final judgment. Not legal advice.',
    sources: [
      'https://www.ice.gov/doclib/sevis/pdf/bcm261103.pdf',
      'https://www.ice.gov/sevis/whats-new',
      'https://www.ice.gov/sevis',
      'https://www.courtlistener.com/docket/74919449/association-of-american-universities-v-us-department-of-homeland/',
      'https://www.courtlistener.com/docket/74919449/36/association-of-american-universities-v-us-department-of-homeland/',
      'https://storage.courtlistener.com/recap/gov.uscourts.mad.307243/gov.uscourts.mad.307243.36.0_1.pdf',
    ],
    affected: ['applicants', 'current F-1', 'OPT'],
    slate_impact: 'Material for the entire Fall 2027 CS/MBA/MSF international slate, especially internship-heavy paths. Official SEVP guidance to all SEVIS users now reflects the 17 November stay and injunction; the August broadcasts had treated elective for-credit internships, co-ops, and practicums as ineligible for CPT. Call out MSF separately: many MSF/MFE/quant internships are elective or for-credit rather than required of every student in the degree. This is agency notice of existing preliminary relief, not a new substantive CPT rule and not automatic restoration of already-denied CPT. DSO authorization still applies. Subject to appeal. Study in the States is not yet updated. Not school-specific as a new ISSS policy.',
    school_specific: false,
    confidence: 'confirmed'
  },
  {
    id: 'dos-fixed-admission-enjoined',
    title: 'Senate rejects CRA bid (S.J.Res. 213) to overturn the fixed-admission rule; court vacatur still controls',
    summary: 'On 2 Dec 2026 the Senate rejected the motion to proceed to S.J.Res. 213 (Durbin), 46–52 (roll call vote 285). The resolution would have disapproved the DHS/ICE fixed-admission / end-of-duration-of-status final rule, 91 Fed. Reg. 44976 (July 17, 2026). This vote changes nothing for students. The rule stays vacated by D. Mass. (Presidents\' Alliance v. DHS, No. 1:26-cv-13799, ECF 73/74, 16 Nov 2026), it never took effect, and duration of status remains. ICE\'s SEVIS What\'s New and SEVIS home pages now announce the 16 Nov vacatur in a sitewide alert; this is an agency-page update, not a new court order or SEVP broadcast, and Study in the States still shows the stale July 17 banner (as of radar\'s 26 Nov scan). No stay or appeal of the vacatur found as of this scan. CA1 PI appeal 26-2112 is still in its 13 Nov 30-day abeyance. Not legal advice.',
    sources: [
      'https://www.senate.gov/legislative/LIS/roll_call_lists/vote_menu_119_2.htm',
      'https://www.congress.gov/bill/119th-congress/senate-joint-resolution/213/all-actions',
      'https://www.courtlistener.com/docket/74661796/presidents-alliance-on-higher-education-and-immigration-v-united-states/',
      'https://www.federalregister.gov/documents/2026/07/17/2026-14439/establishing-a-fixed-time-period-of-admission-and-an-extension-of-stay-procedure-for-nonimmigrant',
      'https://www.ice.gov/sevis/whats-new',
    ],
    affected: ['applicants', 'current F-1', 'OPT'],
    slate_impact: 'Low. No change for Fall 2027 CS/MBA/MSF applicants. D/S stays while the vacatur holds. The legislative backstop is closed, so the D/S outlook now depends on whether the government appeals or seeks a stay. MSF: same as CS/MBA.',
    school_specific: false,
    confidence: 'confirmed'
  },
  {
    id: 'eo-14442-visa-screening',
    title: 'EO 14442 directs consular officers to weigh listed conduct and views when adjudicating visas',
    summary: 'Executive Order 14442, \'Protecting Americans From Foreign Extremism\', was signed Dec 9, 2026 and published in the Federal Register on Dec 15, 2026 (91 FR 82959). Section 3(a) directs that, in adjudicating applications for visas to enter the United States, consular officers consider whether an applicant has engaged in, encouraged, advocated, endorsed, promoted, or expressed support for eight listed things, including false statements to obtain government benefits, a belief in entitlement to taxpayer-funded support, and hostility to Americans as a group. Section 3(b), on animus toward US citizens, culture, government, institutions, or founding principles, applies only to immigrant visas. The order sets no implementation date and does not itself create a new ground of ineligibility. A Dec 16 secondary report (The PIE News) says State confirmed F-1, M-1 and J-1 visas are affected and expects longer processing. That statement was not independently verified because travel.state.gov was blocked. Not legal advice.',
    sources: [
      'https://www.federalregister.gov/documents/2026/12/15/2026-25588/protecting-americans-from-foreign-extremism',
      'https://www.whitehouse.gov/presidential-actions/',
      'https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/visas-news-archive/announcement-of-expanded-screening-and-vetting-for-visa-applicants.html',
    ],
    affected: ['applicants', 'current F-1'],
    slate_impact: 'Moderate for Fall 2027 applicants across CS/MBA/MSF and the EE/ME/BioE/DS/AI/ML sets: added consular screening considerations on visa applications generally. Effect on interview or processing times is unknown until State issues operational guidance. MSF: same as CS/MBA.',
    school_specific: false,
    confidence: 'developing'
  },
  {
    id: 'uscis-premium-processing-timeframe-nprm',
    title: 'DHS proposes changes to premium-processing timeframes, including OPT/STEM OPT I-765',
    summary: 'On Dec 15, 2026 DHS published a proposed rule, \'Amending the Premium Processing Timeframe\' (FR Doc. 2026-25482, 91 FR 82691). Comments are due Feb 16, 2027. It proposes that the premium clock start only after all prerequisites are received, that the clock stop when biometrics or an interview are scheduled and restart afterward, that EB-1A/EB-1B timeframes go from 15 to 30 business days, and that USCIS may keep the premium fee in listed investigation or litigation cases. It discusses Form I-765 premium processing for F-1 OPT and STEM OPT. Nothing changes unless a final rule is issued. Not legal advice.',
    sources: [
      'https://www.federalregister.gov/documents/2026/12/15/2026-25482/amending-the-premium-processing-timeframe',
    ],
    affected: ['current F-1', 'OPT'],
    slate_impact: 'Low for now (proposal only). If finalized, OPT/STEM OPT premium processing could take longer when biometrics or interviews are required. MSF: same in kind; STEM-extension filings are less common for non-STEM MSF. STEM-heavy EE/ME/DS/AI/ML sets: STEM OPT extension premium filings more relevant.',
    school_specific: false,
    confidence: 'confirmed'
  },
];
