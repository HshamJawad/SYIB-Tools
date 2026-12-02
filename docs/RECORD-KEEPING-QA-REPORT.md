# Record Keeping module — QA, offline, regression and release-readiness report (Phase 8, v0.37.0)

Status: **ready for your review. It is not released.** The roadmap requires your approval before any public release.

Everything below was actually executed in headless Chrome (Playwright) against the local build, except where it is listed under "Not tested".

## How to run
- `python3 -m http.server 8123` at the repo root, then `node tests/run-all.js` (all 22 suites in order), or a single suite, e.g. `node tests/recordkeeping-qa-phase8.js`.
- New in Phase 8: `tests/recordkeeping-qa-phase8.js` (41 checks) and `tests/run-all.js`.

## What the Phase 8 suite covers (roadmap checklist)
| Roadmap item | How it was tested | Result |
|---|---|---|
| Arabic RTL and English LTR | Every one of the 9 sections in both languages: computed direction is rtl/ltr | Pass |
| Phone, tablet, desktop | 9 sections × 3 viewports (390, 820, 1280) × 2 languages = 54 views, plus the six end-of-manual tabs at phone width: no horizontal page scroll | Pass |
| Real offline | Service worker ready, network switched off, page reloaded: the module opens, all 9 sections render, data can still be saved, no local request fails | Pass |
| The ten forms, calculations, cases | Existing suites (Phase 3–6) re-run: forms, books, analysis, Laundry and Yusuf figures from the source | Pass |
| Import / export / PDF | Phase 7 suite (round trip, nine rejection cases, erase) plus a **real PDF download** in Arabic and English (valid `%PDF-` file, page object, EOF marker) | Pass |
| Arabic and Persian digits, zero, negative | `parseMoney` / `parseDate` / `fmt`: ١٢٣٫٥٠, ۱۲۳٫۵۰, ١٬٢٣٤٫٥, 0, 0.00, ٠, "-5", "(5)", "1e3", "1.234", impossible dates | Pass |
| Regression for all existing modules | `tests/run-all.js` (see results below) | See below |
| Empty, corrupt, invalid input | Seven stored-data cases (empty, corrupt JSON, array, foreign module id, future schema, null groups, wrong types everywhere): every section, the six practice tabs and the report render with no errors; unreadable data is kept as `.unreadable` | Pass |
| Accessibility and keyboard | Names for all controls in every view; no duplicate ids; no skipped heading levels; WAI-ARIA tab behaviour with arrows (RTL-aware), Home/End, Enter; focus-ring contrast ≥ 3:1; text colour pairs ≥ 4.5:1 | Pass after fixes |
| Attribution, content rights, brand | ILO / CC BY-SA 3.0 IGO / adaptation-not-endorsed line on the overview and every section page in both languages; preliminary-translation notice; no ILO emblem asset or `<img>`; no claim of ILO approval or certification; report and ten printable forms carry the source line; no remote fonts/scripts, no `eval`, no new library | Pass after fix |
| Packaging | All Record Keeping scripts registered (in order) and precached by the service worker; every precached file exists; CSS fully scoped to `.rk-` | Pass |

## Defects found and fixed in this phase
1. **Focus indicator too faint (accessibility, medium).** The existing outline `#24A8E066` (40 % opacity) is about 1.5:1 on white. Replaced for the Record Keeping module with a solid `#0B5F85` outline (≈ 7:1).
2. **Tabs on the end-of-manual page lacked keyboard support (accessibility, medium).** The buttons had `role="tab"` but no arrow-key behaviour. Added roving tabindex, arrows (direction-aware), Home/End and panel labelling. Focus now stays on the tab after activation.
3. **No source line on the Data & Report page (attribution, low).** Added the standard one-line credit like the other section pages.
4. **Test-only:** the Marketing suites raced the service-worker first-load reload after a version bump (fixed in Phase 7). The phase-8 layout sweep waits for the layout to settle before measuring (a transient shell overflow can be seen for a moment right after a viewport change).

No critical or high defects were found. Corrupt or malformed stored data never produced a page error.

## Regression results
Recorded from the last full `node tests/run-all.js`: see the end of this file ("Final run").

## Known limitations (stated, not hidden)
- **Not tested here:** screen readers (NVDA, JAWS, VoiceOver, TalkBack); physical printing and paper layout (the print path is tested up to `window.print()` and its cleanup); iOS Safari, Android Chrome, Firefox, Edge; real low-end devices and slow networks; an Arabic linguistic review.
- Arabic is a **preliminary translation** by the tool developer and needs professional language review before adoption. The Phase 2 assessments use "قائمة المركز المالي" for Balance Sheet while the later pages use the approved "الميزانية العمومية": a terminology pass is recommended.
- Money fields reject negative numbers by design (outflows go in OUT columns); losses and VAT owed appear only as bracketed results.
- Entries use the learner's own currency and period; the tool assumes no currency or tax rate.
- Restore replaces the whole module (no merge); storage is per browser and device, so clearing site data erases the learner's work unless a backup was exported.
- Customer payments are not auto-posted to the Basic Record Book (Phase 3 decision).
- The Yusuf exercise shows no Labour Costs column (the manual puts all wages in Overhead Expenses).
- Source ambiguities are listed per phase in `docs/RECORD-KEEPING-NOTES.md` (for example the "$123,1" misprint in answer 3e, read as $123.10).

## Release decisions that are yours
- Approval for any public release (roadmap exit condition).
- Clearance of the SIYB name/mark: the CC licence on the content does not grant trademark rights. The tool uses no ILO or SIYB logo.
- Arabic language review and sign-off; the terminology pass above.

## Final run
`node tests/run-all.js` on the final commit: **22/22 suites passed** (Record Keeping Phase 1–8, Help, Planning calc + QA phases 2–6, GYB, Marketing base, stages 2–4 and final). The first full run had four failures (Phase 1, 3, 4, 5 Record Keeping suites): the cause was my new focus-ring CSS rule using a selector form the Phase 1 "CSS is scoped" check rejects. It was rewritten and the suites passed on re-run and in the final full run.
