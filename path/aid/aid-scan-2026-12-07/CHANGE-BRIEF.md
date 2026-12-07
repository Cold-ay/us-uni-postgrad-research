# Tuition & award change brief — as-of 2026-12-07 (Asia/Hong_Kong)

Weekly scan vs last week's AFTER state (costs unchanged through 2026-11-30; awards baseline with SCH-038/SCH-043/SCH-045/SCH-072/SCH-080/SCH-016 already closed; SCH-070 national window still listed open through Dec 4). Catalog: Cold-ay/us-uni-postgrad-research dist/catalog.js.

## Material changes

### SCH-070 — CSC National Outstanding Self-Financed Students Scholarship (国家优秀自费留学生奖学金)
- **Before:** `open-annual` · national online window 北京时间2026年11月23日0时至2026年12月4日23时59分 (as-of 2026-11-30).
- **After:** **CLOSED** · 2026–27 national online window ended 2026-12-04 23:59 Beijing time; no official extension found. Amounts unchanged: A类 $6,000 / 特别优秀奖 $10,000; B类 $10,000.
- **Evidence:** Official published window (Sweden embassy notice + CSC 实施指南 Art. 10 via origin-bg.csc.edu.cn/article/4307, posted 2026-10-12) still states 2026年11月23日–12月4日 and “申请时间截止后，将无法再进行任何网上申请、提交材料、修改信息等操作.” A late Iceland embassy reminder dated 2026-11-30 / posted 2026-12-01 00:05 still restates the same close: “于2026年12月4日23时59分前（北京时间）.” Chicago / Vancouver / Montreal October notices are unchanged (Chicago local 网上申报 buffer remains Dec 2 24:00 Beijing; system still closes Dec 4). Web searches for 延期 / 延长 past Dec 4 returned no extension. National portal yxzfs.csc.edu.cn / www.csc.edu.cn still HTTP 412 from this box, so portal liveness was not independently confirmed — close is a **calendar close** (same pattern as Jane Street 2026-11-16 / NVIDIA 2026-11-02).
- **Sources:**
  - https://se.china-embassy.gov.cn/sgxw/202610/t20261020_12043262.htm
  - https://chicago.china-consulate.gov.cn/lxfw/lxmg/202610/t20261020_12043297.htm
  - https://vancouver.china-consulate.gov.cn/tztg/202610/t20261017_12042187.htm
  - https://montreal.china-consulate.gov.cn/jy/202610/t20261027_12047321.htm
  - https://is.china-embassy.gov.cn/zjsg/sgtz/202612/t20261202_12071204.htm (late reminder; not an extension)
  - https://origin-bg.csc.edu.cn/article/4307 (CSC guideline mirror; www.csc.edu.cn/article/4307 remains HTTP 412)
- Tuition/mandatory-fee amounts: **0 deltas** across 18/18 batch1 CS/MBA programs. No newly published 2027–28 / Class-of-2029 / Fall 2027 entry schedules.

## Unresolved (not a figure change)
- **SCH-066** Haas CRB: official Haas pages still omit $20k (or any dollar amount); automatic with FTMBA admit; 2026–2028 Fellow Jacqueline Tran still listed. Supplemental R1 Nov 6, 2026 already past; R2 Feb 26, 2027 / R3 Apr 9, 2027 remain (CRB not on that list). The $10,000 figure on the entering-students page is the Berkeley MBA Need-Based Grant, not CRB. No amount patch.

## Quiet watches (no additional package)
- **Costs:** 18/18 batch1 CS/MBA unchanged.
- texas-mba still Class of 2027 only (Non-TX Y1 **$61,214**); duke-mba still Class of 2028 / entering August 2026 at **$83,700**; dartmouth-mba still lists Class of 2028 and Class of 2027 tuition both **$87,536**, with the same 3–5% 2027–28 footnote and no Class of 2029. michigan-mba still Non-MI **$83,946** and “2027-2028 tuition rates will be posted in July 2027.”
- gatech-cs OOC Master 12+ still **$16,540** on Fall 2026 HTML + official fa26 PDF (recovered after a transient 503) + Spring 2027 HTML/PDF + official Summer 2027 PDF → AY **33080**. Fall 2027 chart still not posted (`/Fall_2027` 404; six guessed fa27 PDF paths 404). Bursar index https://bursar.gatech.edu/tuition-fees is now curl **404** (was 403 on 2026-11-30) — fetch-path only.
- texas-cs NR Natural Sciences 9-hr still **$9,081** (catalog PDF still Fall 2026–Spring 2027, footer still 11/13/26).
- columbia-mba: official costs page curl 403 and WebFetch timeout again; $93,908 / COA $143,030 corroborated from a WebSearch index of the same official URL (https://business.columbia.edu/financial-aid/costs/full-time) and matching third-party tables citing that page. Official university-fees page (https://business.columbia.edu/financial-aid/policies/university-fees) still lists 2026-2027 Columbia Plan health insurance **$5,823**, matching the COA line. Not treated as unresolved because indexed official-page figures match the baseline; live HTML of the costs page was not retrieved.
- Already-closed, not re-flagged: SCH-038 Soros, SCH-043 NVIDIA, SCH-045 QIF, SCH-072 Knight-Hennessy, SCH-080 Jane Street student-application, SCH-016 Croucher. SCH-042 Google still no 2027 window (US/Canada still US $85K/year for up to 2 years); SCH-079 ByteDance still 2026-cycle copy (Jun 26 deadline; November list announcement; 2026 application form).
- **SCH-080** Jane Street official page still says “Accepting Applications” / “We're now accepting applications … Submit your application by November 13, 2026 AoE” after the already-recorded student-application close. HTML comment still contains “Applications for the 2027 Graduate Research Fellowship are currently closed” (not visible). Recommendation letters were due December 1, 2026 AoE (now past); student application already CLOSED — do not re-flag. Amount unchanged. HTML size still 48,870 bytes.
- **SCH-063** SWE Collegiate/Graduate: already-published window opened on schedule. Official pages now say “Now accepting applications” / Deadline **February 1, 2027**. Opening on the already-published Dec 1, 2026 date is calendar progression, not a new cycle — not material. (curl 403; recovered via WebFetch of https://swe.org/scholarships-overview/ and https://swe.org/apply-for-a-swe-scholarship/.)
- CityU SDS Croucher 2027 PDF was Incapsula-blocked this week (212-byte challenge page); close reconfirmed on https://apply.croucher.org.hk/ (“closed at 15 November 2026 at 5pm”). Amount not re-fetched from that PDF; no change assumed.
- Still open: HKSES SCH-015 Dec 31, 2026 6pm HKT (tuition ceiling HK$300,000 pa; bursary HK$200,000; notes still “as at 13 October 2026”); P.E.O. IPS SCH-074 Sep 15–Dec 15 (closes this week); MMEG SCH-084 Sep 15–Jan 15 11:59pm ET; Toigo SCH-037 closes Mar 15, 2027.
- EXT-jj-wbgsp 2027 Window 1 Jan 18–Feb 26 and Window 2 Mar 29–May 21 unchanged; US $600 travel allowance unchanged. Windows have not opened yet.

## Handoff
Structured package for **site** (SCH-070 state patch only) and FYI ping to **gm**. Skip uni-site-update (single award close; same pattern as 2026-11-16 Jane Street/Croucher). Quiet to Collinn and the uni room.
- Workspace: /workspace/aid-scan-2026-12-07/
- Store copies: scan-2026-12-07-handoff.json and scan-2026-12-07-brief.md

## Next-scan cues
- **SCH-015** HKSES closes Dec 31, 2026 6pm HKT — next Monday (Dec 14) is still before the deadline; the Dec 21 or Dec 28 scan should verify close / no extension.
- **SCH-074** P.E.O. IPS closes Dec 15 — next Monday (Dec 14) is the day before; treat a confirmed open→closed flip on/after Dec 15 as material if no extension.
- **SCH-084** MMEG still open through Jan 15, 2027 11:59pm ET; **SCH-063** SWE now in window through Feb 1, 2027; **SCH-037** Toigo through Mar 15, 2027.
- texas-mba / duke-mba / dartmouth-mba: Class of 2029 or 2027–28 published schedules for Fall 2027 entry.
- michigan-mba: July 2027 post for 2027–28 rates.
- gatech-cs: Fall 2027 chart when posted; bursar index is currently 404 — use Fall_2026 / Spring_2027 HTML + official PDFs.
- columbia-mba: curl 403 and WebFetch timeout again; prefer another fetch path if the official costs page cannot be retrieved directly.
