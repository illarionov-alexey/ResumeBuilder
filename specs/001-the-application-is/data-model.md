# Data Model (Phase 1)

## Entities

### Resume
- areas: main, side
- sidePlacement: left | right
- sections: ordered list per area

### Section
- id, area (main|side), type (Title|Experience|Education|Contacts|Skills|Photo|Certifications|Publications)
- orderIndex

### ExperienceItem
- role, company, location, dates, bullets[]

### EducationItem
- institution, degree, field, dates, honors?

### Skill
- name, group?

### Certification
- name, issuer, date

### Publication
- title, outlet, date, link?

### Photo
- src, shape (circle|square), border?, position: top (fixed)
- constraints: allowedFormats = JPEG|PNG|WebP, maxSizeMB = 2, maxWidth = side area width

### LayoutSettings
- mainWidthPct (60–80), sideWidthPct (20–40), step = 1
- backgroundMain, backgroundSide
- separator: style (solid|dashed), color

### TypographySettings
- fontFamily, titleSize, bodySize

### ColorSettings
- textMain, textHeadings, textSide

### PrintSettings
- page: A4 portrait
- margins: 0 mm
- scaling: fit-to-page (auto)

## Relationships
- Resume has many Sections; Sections reference content items by type

## Validation Rules
- mainWidthPct + sideWidthPct = 100
- Photo width ≤ sideWidth
- Photo file type ∈ {JPEG, PNG, WebP} and size ≤ 2 MB
