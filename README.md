# Sticky Molecules: Intermolecular Forces (CHEM 3A · 1A · 3B)

ItsDrDan study game on **intermolecular forces, phase changes and colligative properties** for CHEM 3A, 1A and 3B at Fresno City College.

Live at https://itsdrdan.github.io/IMF/

Current version: v33.2.1 (2026-12-31: feedback on two cysteines says the S–H bond is only slightly polar. v33.2: 2026-12-31: cysteine is nonpolar, to match the CHEM 3B textbook and lab manual; the side-chain tip, hint and feedback say to check for two –SH groups first. v33.1: 2026-12-18: review fixes. On desktop the empty left column goes away once a student starts a question, so the card uses the full width; the CO₂ liquefy answer says 31.0 °C like the rest of the game; the Vapor Escape badge counts in CHEM 3A too; "T shape" and "the C–N bond is polar" wording; the Calculator beside Hint shows only on questions with a number box; Hint / Show answer / Video wrap on 320 px phones; Sticky Sheet tables reachable by keyboard; two scrolls go through ddView. v33 (2026-12-16: "Shape decides it (harder)" topic for CHEM 3A and 1A: name the 3D shape, then polar or not with the reason, including expanded octets for 1A; v32: dispersion tips and hints in Dr. Dan's YouTube order: bigger molecule → more electrons → more polarizable (coin flip) → stronger dispersion, then molecular shape; v31: 📋 "How we solve it in class" method cards from the shared `games/brand/methods.v1.js` under every finished CHEM 3A and 1A answer; v30: CHEM 3A gets ion–dipole, polarizability and the Electron Coin-Flip lab, and vapor pressure, with new 3A questions from the lectures)

Desktop layout (2026-12-15): Desktop layout (1100 px and wider: laptops and desktops). The topic picker runs down the left and the play card sits beside it, so a question shows on the first screen (the card starts at about 300 px instead of 800 to 1,060). Skill Check Prep, "practice missed" and ?topic= links now scroll through the shared ddView helper, so they also move the page inside Canvas. Phones and tablets are unchanged.

- `index.html`: the whole game (standalone; no build step). It loads the brand kit (`games/brand/itsdrdan.css`, `icons.js`, `embed.js`) and `games/track.js` for anonymous stats, and reads its art from `assets/`.
- `?course=3A` (default), `?course=1A` or `?course=3B`. Topics and labs outside a course are hidden.
- 7 tiles: Spot the Forces, Boiling Point Battles, Liquids & Mixing, Phase Changes, Cells & Osmosis, Colligative Properties (1A), Biomolecules (3B). Modes: Learn, Practice, Challenge (10 mixed, no hints) and Daily 5.
- 9 predict-first labs: H-Bond Lab, Energy Well, Electron Coin-Flip, Mixing Beaker, Heating Curve Lab, Phase Diagram Explorer, Solutions Lab, Cell Lab, Protein Fold Lab. Their predictions also come up as practice questions, and the lab opens under the question.
- Direct links: `?mode=daily`, `?mode=challenge`, `?mode=lab`, `?mode=well`, `?mode=coin`, `?mode=mix`, `?mode=curve`, `?mode=diagram`, `?mode=solutions`, `?mode=cell`, `?mode=fold`.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | The game |
| `INSTRUCTORS.md` | Instructor notes: topics by course, labs, sources, values still to review, differences from the spec, slip catalog, how it was tested |
| `CONCEPT-MAP.md` | The design spec the game was built from |
| `AUDIT-2026-11-13.md` | The v16 audit: corrections, tests, scores and open questions |
| `tools/` | Scripts that check every question generator, the answer checking and the equation display (see `tools/README.md`) |
| `meta.json` | Study hub card text: topic label "Intermolecular Forces", fun name "Sticky Molecules" |
| `LICENSE` | All rights reserved |
| `docs/img/` | Concept map and water vapor-pressure chart images |
| `docs/ART-BRIEF.md`, `docs/ART-FIXES-ROUND-2.md` | Prompts used for the art (for future redos) |
| `assets/logo.png`, `assets/logo-full.png`, `assets/imf.webp` | Logo (512, 1024) and study hub icon |
| `assets/mascot/` | Ollie: idle, thinking, correct, oops, victory, heated, chilly |
| `assets/badges/png/`, `assets/badges/webp-256/` | 15 achievement badges |
| `assets/source-svg/` | Editable vector sources for every image |

Art notes are in [assets/ART-NOTES.md](assets/ART-NOTES.md).

- (2026-12-30): 🎬 **Watch It Happen** button (shared `games/brand/watch.v1.js`): vapor pressure and boiling, and dissolving. The animations live in the textbook repos; edit them there.

## Still to do

- Dr. Dan reviews the values listed under "Values that still need Dr. Dan's review" in `INSTRUCTORS.md`.
- Confirm the nightly question-bank build keeps working with `tools/samplers/IMF.js` in `ItsDrDan/questionbank`.

## Rules

- Working builds are named `sticky-molecules-vN.html` and stay local. A build becomes `index.html` only when Dr. Dan says to push.
- Chemistry must be correct. Check values against OpenStax Chemistry 2e and the course yellow sheet.

Game design and chemistry by ItsDrDan. Code written with AI assistance (Claude) and checked by the author. © ItsDrDan, all rights reserved; free to play, reuse by permission only (see LICENSE).
