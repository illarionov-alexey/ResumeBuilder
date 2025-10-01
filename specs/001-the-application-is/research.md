# Research (Phase 0)

## Decisions
- A4 export: 0 mm margins, Fit to page (auto scale)
- Side area placement: user-selectable left/right
- Photo: top of side area; max width = side area; JPEG/PNG/WebP up to 2 MB
- Persistence: export/import JSON only (no auto-save)
- Editability: all text editable in place
- Narrow screens: out of scope (desktop/tablet focus)

## Rationale
- Print consistency requires explicit page size and margins for predictable PDFs.
- In-place editing reduces UI friction and supports progressive enhancement.
- Avoiding auto-persistence limits privacy concerns and keeps bundle small.

## Alternatives Considered
- Local storage auto-save → rejected for privacy/control and scope.
- Fixed side placement → rejected; user-configurable improves layout flexibility.
- Multiple page sizes → rejected; scope is one-page A4.
