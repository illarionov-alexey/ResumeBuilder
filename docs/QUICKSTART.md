# Quickstart Guide - One-Page Resume Builder

**Version**: 1.0 | **Date**: 2025-10-01

## Quick Start (5 Minutes)

### 1. Launch
Open `src/index.html` in a modern browser (Chrome, Firefox, Safari, Edge)

### 2. Customize Layout
**"Layout & Areas" tab** (default active)
- Set Main = 70%, Side = 30% using sliders
- Toggle side placement to "Left" to see live reflow
- Change separator style to "Dashed" and pick a color

### 3. Adjust Typography
**"Typography & Colors" tab**
- Select font: "Georgia, serif"
- Adjust title size to 28px
- Adjust body size to 16px
- Pick custom text and background colors

### 4. Manage Sections
**"Sections" tab**
- Reorder sections with ↑↓ buttons
- Click "Add Optional Section" → Select "Certifications"
- Remove optional section with ✕ button

### 5. Upload Photo (Optional)
**"Photo" tab**
- Upload JPEG/PNG/WebP (≤2MB)
- Choose circle or square shape
- Photo appears at top of side area

### 6. Edit Content
**Click any text in the resume preview**
- Edit your name, title, experience, education
- Edit contact information in side area
- Edit skills and bullet points
- Press Escape to cancel, click outside to save

### 7. Print
**"Print & Export" tab** OR fixed button (bottom-right)
- Click "Print Resume"
- Save as PDF or print to paper
- Verify A4 portrait, 0mm margins

### 8. Save Settings
- Click "Export Configuration" to download JSON
- Reload page and "Import Configuration" to restore
- **Note**: Only saves settings, not text content

## Feature Reference

### Control Tabs

#### Layout & Areas
- **Side Placement**: Left or Right (default: Right)
- **Main Width**: 60-80% (default: 70%)
- **Side Width**: 20-40% (default: 30%) - Always complementary
- **Separator**: Style (solid/dashed) and color

#### Typography & Colors
- **Font**: Arial, Georgia, Times New Roman, Courier New, Verdana
- **Title Size**: 10-48px (default: 24px)
- **Body Size**: 8-32px (default: 14px)
- **Colors**: Text (main/headings/side), Backgrounds (main/side)

#### Sections
- **Mandatory** (cannot remove): Title, Experience, Education, Contacts, Skills
- **Optional** (add/remove): Photo, Certifications, Publications
- **Reorder**: Use ↑↓ buttons within same area

#### Photo
- **Upload**: Max 2MB, JPEG/PNG/WebP only
- **Shape**: Circle or square
- **Position**: Top of side area (fixed)

#### Print & Export
- **Print**: A4 portrait, 0mm margins, fit-to-page
- **Export**: Save configuration as JSON
- **Import**: Restore configuration from JSON

### Resume Sections

**Main Area:**
- Title (name + professional title)
- Experience (job title, company, dates, bullets)
- Education (degree, institution, dates, honors)
- Publications (optional: title, outlet, date, link)

**Side Area:**
- Contacts (email, phone, location, LinkedIn, website)
- Skills (grouped: technical, languages)
- Photo (optional: profile picture)
- Certifications (optional: name, issuer, date)

### Keyboard Shortcuts

**Navigation:**
- Tab / Shift+Tab: Move through controls
- Arrow Left/Right: Switch tabs
- Home/End: First/last tab

**Editing:**
- Click: Start editing
- Escape: Cancel editing
- Enter: Submit single-line fields
- Ctrl/Cmd+V: Paste as plain text

**Controls:**
- Arrow Up/Down: Adjust sliders
- PageUp/PageDown: Large adjustments
- Home/End: Min/max values
- Enter/Space: Activate buttons

## Tips & Troubleshooting

### Best Practices
✅ Keep content concise (one page)
✅ Use bullet points for readability
✅ Maintain good color contrast (4.5:1 minimum)
✅ Test print before final version
✅ Export configuration regularly

### Common Issues

**Photo won't upload:**
- Ensure file is ≤2MB and JPEG/PNG/WebP
- Use TinyPNG or similar to compress

**Content cut off when printing:**
- Reduce font sizes or remove optional sections
- Check print preview before saving

**Colors don't print:**
- Enable "Background graphics" in print dialog

**Sections not reordering:**
- Ensure clicking correct ↑↓ buttons
- Refresh page if issues persist

**Import fails:**
- Ensure JSON is from this application
- Check file isn't corrupted

## Advanced Usage

### Color Scheme Examples

**Professional (Conservative):**
```
Text Main: #2c3e50, Headings: #1a252f, Side: #34495e
Background Main: #ffffff, Side: #ecf0f1
```

**Modern (Vibrant):**
```
Text Main: #212121, Headings: #000000, Side: #424242  
Background Main: #ffffff, Side: #e3f2fd
```

### Multiple Resume Versions

1. Create base resume with all content
2. Export as "base-resume.json"
3. Customize for specific job
4. Export as "job-title-company.json"
5. Import appropriate version when needed

## Documentation

- **Full Manual**: `/docs/`
- **Accessibility**: `/docs/ACCESSIBILITY-REPORT.md` (WCAG 2.1 AA compliant)
- **Performance**: `/docs/PERFORMANCE-REPORT.md` (76KB JS, 28KB CSS)
- **Browser Support**: `/docs/BROWSER-COMPATIBILITY.md` (Chrome, Firefox, Safari, Edge)
- **Manual Tests**: `/tests/manual/accessibility.md`, `/tests/manual/print-checklist.md`

---

*For detailed technical documentation, see `/specs/001-the-application-is/`*

