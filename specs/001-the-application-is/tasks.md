# Tasks: One-Page Resume Builder

**Input**: Design documents from `/home/wert/Workspace/Projects/LexiGlow/ResumeBuilder/specs/001-the-application-is/`
**Prerequisites**: plan.md (required), research.md, data-model.md, contracts/

## Phase 3.1: Setup
- [X] T001 Create source structure in `src/` (html, css, js, templates, assets)
- [X] T002 Add `src/index.html` skeleton with semantic regions (header, main, aside, footer) and A4 preview container
- [X] T003 [P] Create base CSS files: `src/css/base.css`, `src/css/layout.css`, `src/css/components.css`, `src/css/print.css`

## Phase 3.2: Tests First (TDD)
- [X] T004 [P] Unit test for state management in `tests/unit/state.test.js`
- [X] T005 [P] Manual test checklist `tests/manual/accessibility.md` (WCAG 2.1 AA items)
- [X] T006 [P] Manual test checklist `tests/manual/print-checklist.md` (A4, 0mm, fit-to-page)

## Phase 3.3: Core Implementation
- [X] T007 Implement `src/js/state.js` (config model, JSON import/export; pure helpers)
- [X] T008 Implement `src/js/dom.js` (DOM query and utility helpers)
- [X] T009 Implement `src/js/render.js` (render two-column layout, sidePlacement, widths, separation line)
- [X] T010 Implement `src/js/controls.js` (tabs; Layout & Areas, Typography & Colors, Sections, Photo, Print & Export wiring)
- [X] T011 Implement `src/js/edit-inplace.js` (contenteditable setup, sanitization, change events)
- [X] T012 Create `src/templates/sections.html` with semantic sections (Title, Experience, Education, Contacts, Skills, Photo, Certifications, Publications)
- [X] T013 Style layout and components in `src/css/layout.css` and `src/css/components.css` (focus states, keyboard)
- [X] T014 Print stylesheet `src/css/print.css` enforcing A4, 0mm margins, fit-to-page

## Phase 3.4: Feature Details
- [X] T015 Photo constraints: top of side area, max-width side area; validate JPEG/PNG/WebP ≤ 2 MB
- [X] T016 Side area placement toggle (left/right) with live reflow
- [X] T017 Width sliders: Main 60–80%, Side 20–40%, step 1%, sum=100%
- [X] T018 Typography controls: fontFamily, titleSize, bodySize
- [X] T019 Color controls: textMain, textHeadings, textSide; backgroundMain/backgroundSide
- [X] T020 Sections manager: mandatory sections fixed; optional add/remove; reorder within area
- [X] T021 Print & Export: Print Resume button with A4 no-margins, fit-to-page; JSON export/import

## Phase 3.5: Polish
- [X] T022 [P] Accessibility sweep (labels, roles, landmarks, focus order, contrast)
- [X] T023 [P] Performance pass: CSS/JS size budgets (<50KB CSS, <100KB JS), avoid layout thrash
- [X] T024 [P] Cross-browser smoke test (Chromium, Firefox, Safari)
- [X] T025 [P] Docs: Update quickstart with screenshots and notes

## Dependencies
- Setup (T001–T003) before Tests and Core
- Tests (T004–T006) before Core Impl (T007–T014)
- Core Impl before Feature Details (T015–T021)
- Everything before Polish (T022–T025)

## Parallel Execution Examples
```
# Launch unit and manual test scaffolding in parallel:
T004, T005, T006

# Core modules can parallelize where files differ:
T007, T008, T012

# Polish parallel tasks:
T022, T023, T024, T025
```
