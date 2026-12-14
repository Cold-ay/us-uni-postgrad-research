# Tuition & award change brief — as-of 2026-12-14 (Asia/Hong_Kong)

Weekly scan vs last week's AFTER state (2026-12-07 scan: costs unchanged through 2026-12-07; awards with SCH-038/SCH-043/SCH-045/SCH-072/SCH-080/SCH-016/SCH-070 already closed). Catalog: Cold-ay/us-uni-postgrad-research dist/catalog.js.

Method: copied the 2026-12-07 targets/URL lists (cost-urls.tsv, award-urls.tsv, cost-targets.json, baseline-costs.json, prev-awards.json, award-targets.prev.json) and reused fetch_all.py / extract_all.py (97 URLs incl. 2728 / Fall-2027 probes). Compared every raw text file with the 2026-12-07 raw text (normalized line diff). Added one supplemental official source this week: UCOP "Systemwide tuition and fees" (https://www.ucop.edu/operating-budget/fees-and-enrollments/), found via WebSearch.

## Material changes

### UC 2027–28 systemwide tuition and fee schedule (preliminary) — newly published; affects berkeley-cs, berkeley-mba, ucsd-cs
- **Before (as-of 2026-12-07):** No 2027–28 schedule published for any batch1 UC program. UCOP fee index listed only 2026–27 and earlier systemwide schedules (the 2026–27 systemwide PDF was already archived by 2025-12-02, so UCOP posts the next-year schedule in early December). Berkeley Registrar fee schedule still "2026-27"; UCSD graduate fees still 2026–27; UCSD `/2027-28/graduate.html` 404. Haas COA still "2026-27 Estimated Cost of Attendance".
- **After (as-of 2026-12-14):** UCOP now links a **"2027-28 Systemwide Tuition and Fee Levels PDF"** — PDF title "2027-28 Fee Schedule (Preliminary)", source line "Office of the President, Budget Analysis and Planning, 12/8/2026", PDF created 2026-12-09 06:28 HKT. Systemwide graduate charges for 2027–28 (annual):
  - Graduate Tuition **$14,334** (2026–27: $13,722; +$612, +4.46%); per semester $7,167 (2026–27 $6,861); per quarter $4,778 (2026–27 $4,574).
  - Graduate Student Services Fee **$1,404** (2026–27: $1,344; +$60); per semester $702 (2026–27 $693); per quarter $468 (2026–27 $448).
  - Graduate Academic NRST **$15,102** (unchanged); Graduate Professional NRST **$12,245** (unchanged).
  - PDST table still shows 2026–27 levels plus "Maximum Annual PDST Charges Approved for Outlying Years": Berkeley MEng resident 2026–27 $33,700 → 2027–28 max $33,700; Berkeley MEng nonresident 2026–27 $35,686 → 2027–28 max **$37,114**; Berkeley Business (Haas) $62,880 → 2027–28 max **$66,024** (resident and nonresident). These maxima were already printed in the June 2026 2026–27 schedule, so they are not new by themselves.
- **Program impact (systemwide components only; campus fees, SHIP and other campus charges for 2027–28 not yet published):**
  - **ucsd-cs** (graduate academic, nonresident): systemwide Tuition + SSF + NRST = 13,722 + 1,344 + 15,102 = **$30,168** (2026–27) → 14,334 + 1,404 + 15,102 = **$30,840** (2027–28 preliminary), +$672. UCSD campus charges for 2027–28 not posted. Baseline catalog figure (2026–27 nonresident annual total $38,087.17) is unchanged.
  - **berkeley-cs** (MEng, nonresident, continuing): per-semester systemwide Tuition + SSF + professional NRST = 6,861 + 693 + 6,122.50 = $13,676.50 (2026–27) → 7,167 + 702 + 6,122.50 = **$13,991.50** (2027–28 preliminary), +$315/semester. Adding the nonresident MEng PDST maximum ($37,114 / 2 = $18,557) gives $32,548.50 per semester before campus fees, IREF and SHIP. Baseline catalog figure (2026–27 nonresident continuing $36,883.25/semester; AY $73,766.50) is unchanged.
  - **berkeley-mba** (Haas FTMBA, nonresident): annual systemwide "Tuition" line (Tuition + SSF) = $15,066 (2026–27) → **$15,738** (2027–28 preliminary), +$672; professional NRST $12,245 unchanged; Haas PDST maximum for 2027–28 $66,024. Baseline catalog figure (2026–27 nonresident Tuition & Fees $92,755; COA $138,921) is unchanged.
- **Caveats:** The document is labelled preliminary; UCOP says figures "represent currently approved or proposed amounts and may not be final" and that the PDST amounts "will be updated in the summer when … finalized". Campus 2027–28 fee schedules (Berkeley Registrar, UCSD, Haas) are not yet posted. Recommendation: do **not** overwrite the catalog's 2026–27 tuition figures; record the 2027–28 preliminary systemwide schedule as a new note/field if the site tracks next-year rates. No complete 2027–28 program total can be computed yet.
- **Sources:**
  - https://www.ucop.edu/operating-budget/fees-and-enrollments/ (index; links "2027-28 Systemwide Tuition and Fee Levels PDF")
  - https://www.ucop.edu/operating-budget/_files/fees/202728/2027-28.pdf (2027–28 preliminary schedule)
  - https://www.ucop.edu/operating-budget/_files/fees/202627/2026-27.pdf (2026–27 schedule, for comparison)
  - Campus pages still 2026–27: https://registrar.berkeley.edu/tuition-fees/fee-schedule/ ; https://students.ucsd.edu/finances/fees/registration/2026-27/graduate.html ; https://haas.berkeley.edu/financial-aid/full-time-mba/cost/

### Other tuition/fees
- 15/18 non-affected programs: **0 deltas** in tuition/mandatory-fee amounts. No Class-of-2029 / Fall 2027 entry schedules published.
- **texas-mba (label change only, not material):** the program-cost table heading changed from "Full-Time MBA Class of 2027" to **"Full-Time MBA Class of 2028"** (Class of 2028 = entered Fall 2026). Amounts identical: Non-Texas Y1/Y2 **$61,214**, total $122,428; Texas $55,196/yr, total $110,392. COA section still "First Year Fall 2026 / Spring 2027" ($79,871 / $85,889). No Class of 2029. Loan-period text and rankings copy also refreshed. Source: https://www.mccombs.utexas.edu/graduate/mba/full-time-mba/tuition-financial-aid/
- **texas-cs:** catalog tuition-tables PDF regenerated (CreationDate 2026-12-11 05:49 HKT; footer "Tuition Tables 11/13/26" → "12/10/26"). Still "Fall 2026 - Spring 2027". Every numeric token identical except the footer date; NR Natural Sciences 9-hr still **$9,081**, 12-hr $10,970.

## Unresolved (not a figure change)
- **SCH-066** Haas CRB: official Haas pages still contain no dollar amount (CRB fellowship page and merit-based awards page have zero "$" figures); automatic consideration with FTMBA admission; "Current Fellows Jacqueline Tran MBA 28 / 2026-2028 CRB Fellow" still listed. Supplemental deadlines listed on the entering-students page: Nov 6, 2026 (past) / Feb 26, 2027 / Apr 9, 2027. The $10,000 on the entering-students page is the Berkeley MBA Need-Based Grant, not CRB. $20k remains third-party only. No amount patch.

## Quiet watches (no additional package)
- **Costs:** stanford-cs Engineering 11–18 units **$23,239**/quarter (2027–28 page 404); berkeley-cs MEng NR continuing **$36,883.25**/semester (2026–27 fee schedule); illinois-cs MCS intl **$26,964** tuition / fees $5,418 / total $53,184 (Cost Calculator) and Registrar Grainger Engineering intl $40,444 (26/27 page, via WebFetch); cornell-cs Tier 1 M.Eng **$36,973**/semester, $73,946/yr (bursar via WebFetch); gatech-cs OOC Master 12+ **$16,540** on Fall 2026 HTML + fa26 PDF + Spring 2027 HTML/PDF + Summer 2027 PDF; texas-cs **$9,081**; michigan-cs CoE NR 9+ **$34,019**/term (via WebFetch); ucsd-cs NR annual **$38,087.17**; columbia-cs **$2,822**/credit (bulletin) and SFS Graduate Engineering COA 2026–2027 $2,822/point (via WebFetch); maryland-cs NR **$1,916**/credit; columbia-mba **$93,908** / COA **$143,030** (WebSearch index of the official costs page); berkeley-mba NR **$92,755** / COA $138,921; yale-mba **$90,900**; dartmouth-mba Class of 2028 and Class of 2027 both **$87,536**, same 3–5% 2027–28 footnote, no Class of 2029; michigan-mba Non-MI **$83,946**, "2027-2028 tuition rates will be posted in July 2027" (via WebFetch); duke-mba Class of 2028 / entering August 2026 **83,700**; cmu-mba **$42,093**/semester, $84,186 AY; texas-mba **$61,214**.
- gatech-cs: bursar index https://bursar.gatech.edu/tuition-fees is curl **200** again (404 on 2026-12-07) and lists Fall 2026 / Spring 2027 / Summer 2027 only; fa26 PDF 200 (503 last week). Fall 2027 chart still not posted (`/Fall_2027` 404; fa27 PDF guesses 404; one guess gave a transient 503, 404 on retry). Fetch-path only.
- cornell-cs MS apply page: TOEFL Speaking minimum "5.5 or higher" → "6.5 or higher". Admissions requirement, not tuition — out of scope for this scan.
- Already-closed, not re-flagged: SCH-038 Soros, SCH-043 NVIDIA, SCH-045 QIF, SCH-072 Knight-Hennessy, SCH-080 Jane Street, SCH-016 Croucher, SCH-070 CSC.
  - SCH-080 Jane Street: the official page now visibly shows "Applications for the 2027 Graduate Research Fellowship are currently closed. If you'd like to be notified when 2028 applications open, click here." (was only in an HTML comment on 2026-12-07). Already recorded CLOSED 2026-11-16 — not re-flagged.
  - SCH-070 CSC: embassy/consulate notices unchanged (Chicago local buffer Dec 2 24:00; Sweden/Vancouver/Montreal system window 11月23日–12月4日). National portal yxzfs.csc.edu.cn / www.csc.edu.cn still HTTP 412. Closed.
  - SCH-016 Croucher: apply.croucher.org.hk still "2027 Study Awards closed at 15 November 2026 at 5pm"; CityU SDS PDF still Incapsula challenge (212 bytes).
- **SCH-074 / EXT-peo-ips** P.E.O. IPS: page byte-identical to 2026-12-07; "Applications are accepted September 15 - December 15 each year"; maximum $12,500. Today (Dec 14) is the day before the close, so **still open**; no closed notice or extension.
- **SCH-015** HKSES: byte-identical; deadline "by 6 pm on 31 December 2026"; tuition ceiling HK$300,000 pa; bursary HK$200,000; notes "as at 13 October 2026". Still open.
- **SCH-084** MMEG: byte-identical; US-Canada Sep 15–Jan 15 (11:59pm ET); up to US$18,000. Still open.
- **SCH-063** SWE Collegiate/Graduate: curl 403 on all three SWE URLs; WebFetch of https://swe.org/scholarships-overview/ and https://swe.org/apply-for-a-swe-scholarship/ shows "Now accepting applications" / "Deadline: February 1, 2027". Unchanged.
- **SCH-037** Toigo LIFE: "Application Closes March 15, 2027"; $50 fee. Unchanged. (Correct-spelling URL still 404.)
- **EXT-jj-wbgsp:** byte-identical; Window 1 Jan 18–Feb 26, 2027; Window 2 Mar 29–May 21, 2027; US $600 travel allowance. Not yet open.
- SCH-042 Google: "Applications are currently closed for the 2026 cycle"; no 2027 window. SCH-079 ByteDance: still 2026-cycle copy (June 26 deadline).

## Fetch notes
- curl 200 for most pages. curl 403: cornell-cs_0, michigan-cs_0/1/2728, michigan-mba_0/1, columbia-cs_2, columbia-mba_0/1/academics, SCH-063_0/1/apply.
  - Recovered via WebFetch: cornell bursar (Tier 1 $36,973 / $73,946), Michigan RO CoE table (NR 9+ $34,019), Michigan CSE MS page, Ross MBA ($78,586 / $83,946; 2027–28 posts July 2027), Columbia SFS Graduate Engineering COA ($2,822/point, 2026–2027), SWE overview + apply pages.
  - columbia-mba costs page: curl 403 and WebFetch timeout again; corroborated from the WebSearch index of the same official URL (2026–2027 budget: Tuition $93,908; Mandatory Fees $6,783; Health Insurance $5,823; First Year Total $143,030). Live HTML not retrieved.
- illinois-cs_1 (Registrar 26/27 graduate rates): curl returned HTTP 200 but a bot-check page ("One moment, please…", 12,006 bytes). Recovered via WebFetch: 2026–2027 table, Grainger Engineering intl $40,444.
- HTTP 412: SCH-070 CSC portal pages (same as before). HTTP 404: gatech Fall_2027 and fa27 PDF guesses, ucsd 2027–28, stanford 2027–28, illinois 2728, SCH-045_2, SCH-037_1 (same as before).

## Handoff
Structured package for **site** and FYI to **gm** (newly published preliminary UC 2027–28 systemwide schedule; no change to 2026–27 catalog figures). Skip uni-site-update unless gm decides the preliminary 2027–28 UC rates are worth a post. Quiet to Collinn and the uni room.
- Workspace: /workspace/aid-scan-2026-12-14/
- Store copies: scan-2026-12-14-handoff.json and scan-2026-12-14-brief.md

## Next-scan cues
- **UC 2027–28:** watch Berkeley Registrar fee schedule, UCSD 2027–28 graduate fees page, Haas COA for campus 2027–28 publication; UCOP says PDST is finalized/updated in summer. Do not re-flag the preliminary systemwide schedule unless figures change or campus totals publish.
- **SCH-074** P.E.O. IPS closes Dec 15, 2026 — the Dec 21 scan should verify close / no extension (open→closed is material if no extension).
- **SCH-015** HKSES closes Dec 31, 2026 6pm HKT — Dec 21 scan still before deadline; Jan 4, 2027 scan should verify close / no extension.
- **SCH-084** MMEG through Jan 15, 2027 11:59pm ET; **SCH-063** SWE through Feb 1, 2027; **SCH-037** Toigo through Mar 15, 2027; EXT-jj-wbgsp Window 1 opens Jan 18, 2027.
- texas-mba: heading now Class of 2028 (amounts unchanged); watch for Class of 2029 / Fall 2027 entry. duke-mba / dartmouth-mba: Class of 2029 or 2027–28 schedules.
- michigan-mba: July 2027 post for 2027–28 rates.
- gatech-cs: Fall 2027 chart when posted (bursar index, Fall_2026 / Spring_2027 HTML, official PDFs).
- columbia-mba: curl 403 and WebFetch timeout persist; use WebSearch index of the official costs page.
- illinois registrar 26/27 page: curl gets a bot-check page; use WebFetch.
