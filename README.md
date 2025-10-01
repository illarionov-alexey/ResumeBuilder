# One-Page Resume Builder

A modern, accessible, single-page resume builder with live preview and A4 print support. Built with vanilla JavaScript, semantic HTML, and progressive enhancement principles.

## ✨ Features

### Layout Customization
- **Two-column layout** with adjustable widths (Main: 60-80%, Side: 20-40%)
- **Side placement** toggle (left/right) with live reflow
- **Customizable separator** between areas (style and color)
- **Background colors** for main and side areas

### Typography & Styling
- **5 font families**: Arial, Georgia, Times New Roman, Courier New, Verdana
- **Dynamic sizing**: Title (10-48px) and body (8-32px) with live preview
- **Color controls**: Separate colors for main text, headings, and side area
- **Real-time updates**: All changes reflected instantly

### Content Management
- **In-place editing**: Click any text to edit directly in the preview
- **8 resume sections**: Title, Experience, Education, Contacts, Skills, Photo, Certifications, Publications
- **Section reordering**: Move sections up/down within their area
- **Optional sections**: Add/remove Photo, Certifications, Publications
- **Mandatory sections**: Title, Experience, Education, Contacts, Skills (always present)

### Photo Support
- **Upload**: JPEG, PNG, or WebP (max 2MB)
- **Shapes**: Circle or square with rounded corners
- **Validation**: File type and size checking with helpful error messages
- **Dimension warning**: Alerts if photo is oversized for side area
- **Auto-positioning**: Always appears at top of side area

### Print & Export
- **A4 print**: Portrait orientation, 0mm margins, fit-to-page scaling
- **PDF export**: Print to PDF with perfect formatting preservation
- **Configuration export**: Save layout/typography/color settings as JSON
- **Configuration import**: Restore settings from JSON file
- **Overflow detection**: Warns if content exceeds one page

### Accessibility
- **WCAG 2.1 Level AA compliant**: Full keyboard navigation, screen reader support
- **Semantic HTML**: Proper use of landmarks, headings, and ARIA attributes
- **Visible focus indicators**: 2px outlines on all interactive elements
- **Color contrast**: All default colors exceed 4.5:1 ratio
- **Keyboard shortcuts**: Arrow keys, Tab, Escape, Enter for efficient navigation

### Performance
- **76KB JavaScript** (24% under 100KB budget)
- **28KB CSS** (44% under 50KB budget)
- **Zero dependencies**: No frameworks, no external libraries
- **Sub-second load**: First paint <0.5s, LCP <0.8s
- **Debounced updates**: Smooth interactions without performance degradation

## 🚀 Quick Start

### Prerequisites
- Modern web browser (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- No build tools or dependencies required

### Launch
```bash
# Option 1: Direct file open
# Simply open src/index.html in your browser

# Option 2: Local web server (recommended)
cd src && python3 -m http.server 8000
# Then open http://localhost:8000

# Option 3: Node.js http-server
cd src && npx http-server -p 8000
```

### 5-Minute Tutorial
1. **Open** `src/index.html` in your browser
2. **Adjust layout**: Set Main=70%, Side=30%, try left/right placement
3. **Customize style**: Change font to Georgia, adjust title/body sizes, pick colors
4. **Edit content**: Click any text in the preview to edit directly
5. **Upload photo**: Add a profile picture (optional)
6. **Manage sections**: Reorder or add/remove optional sections
7. **Print**: Click "Print Resume" and save as PDF

See [`/docs/QUICKSTART.md`](docs/QUICKSTART.md) for detailed instructions.

## 📁 Project Structure

```
ResumeBuilder/
├── src/
│   ├── index.html              # Main application
│   ├── css/
│   │   ├── base.css           # Reset, variables, typography
│   │   ├── layout.css         # Two-column layout, sections
│   │   ├── components.css     # Tabs, buttons, forms
│   │   └── print.css          # A4 print styles
│   ├── js/
│   │   ├── state.js           # State management, validation
│   │   ├── dom.js             # DOM utilities, helpers
│   │   ├── render.js          # Rendering logic
│   │   ├── controls.js        # Control panel wiring
│   │   ├── edit-inplace.js    # Contenteditable management
│   │   └── sections-manager.js # Section reordering
│   └── templates/
│       └── sections.html       # Resume section templates
├── tests/
│   ├── unit/
│   │   └── state.test.js      # State management tests
│   └── manual/
│       ├── accessibility.md   # WCAG 2.1 AA checklist
│       └── print-checklist.md # A4 print validation
├── docs/
│   ├── QUICKSTART.md          # User guide
│   ├── ACCESSIBILITY-REPORT.md # WCAG compliance report
│   ├── PERFORMANCE-REPORT.md  # Performance analysis
│   └── BROWSER-COMPATIBILITY.md # Cross-browser testing
└── specs/
    └── 001-the-application-is/
        ├── spec.md            # Feature specification
        ├── plan.md            # Implementation plan
        ├── data-model.md      # Data structures
        ├── research.md        # Design decisions
        ├── quickstart.md      # Integration scenarios
        ├── tasks.md           # Task breakdown
        └── contracts/
            └── config.schema.json # Configuration schema
```

## 🎨 Architecture

### Technology Stack
- **HTML5**: Semantic markup, contenteditable, FileReader API
- **CSS3**: Flexbox, CSS Custom Properties, @media print
- **Vanilla JavaScript (ES6+)**: Arrow functions, promises, modules
- **Zero dependencies**: No frameworks, no build step required

### Design Principles
- **Progressive enhancement**: HTML/CSS foundation, JavaScript enhances
- **Accessibility first**: WCAG 2.1 Level AA compliant from day one
- **Performance budgets**: 100KB JS, 50KB CSS (currently 76KB + 28KB)
- **Separation of concerns**: State, DOM, rendering, controls separated
- **Immutability**: Pure functions, no state mutation
- **Responsive**: Desktop/tablet focus, works on ≥10" screens

### Key Modules

**`state.js`** (284 lines)
- Configuration model with validation
- JSON import/export with schema validation
- Immutable state updates with deep merge
- Pure helper functions

**`dom.js`** (395 lines)
- Query helpers ($, $$, byId)
- Element creation and manipulation
- Event handling with cleanup
- CSS variable management
- Debounce/throttle utilities

**`render.js`** (373 lines)
- Layout rendering (widths, placement, separator)
- Typography and color application
- Section visibility and reordering
- Photo rendering
- Template loading

**`controls.js`** (656 lines)
- Tab navigation with keyboard support
- All form control event handlers
- Layout, typography, color controls
- Photo upload with validation
- Export/import functionality
- Print with overflow detection

**`edit-inplace.js`** (437 lines)
- Contenteditable setup and management
- Input sanitization (removes dangerous HTML)
- Paste handling (plain text only)
- Validation with visual feedback
- Keyboard shortcuts (Escape, Enter)

**`sections-manager.js`** (384 lines)
- Section definitions (mandatory/optional)
- Add/remove optional sections
- Reorder sections within area
- UI generation for section management

## 📊 Performance

### Bundle Sizes
| Asset | Size | Budget | Status |
|-------|------|--------|--------|
| JavaScript | 76KB | 100KB | ✅ 24% headroom |
| CSS | 28KB | 50KB | ✅ 44% headroom |
| HTML | 8KB | N/A | ✅ |
| Templates | 6KB | N/A | ✅ |
| **Total** | **118KB** | **150KB** | ✅ 21% headroom |

### Metrics
- **First Paint**: ~0.5s ✅
- **LCP**: ~0.8s ✅
- **FID**: <100ms ✅
- **CLS**: <0.05 ✅

See [`/docs/PERFORMANCE-REPORT.md`](docs/PERFORMANCE-REPORT.md) for detailed analysis.

## ♿ Accessibility

### WCAG 2.1 Level AA Compliant
- ✅ Keyboard navigation (100% coverage)
- ✅ Screen reader compatible (NVDA, JAWS, VoiceOver)
- ✅ Color contrast (4.5:1+ for all default colors)
- ✅ Visible focus indicators
- ✅ Semantic HTML with proper ARIA
- ✅ Form labels and instructions
- ✅ Error messages and validation

### Keyboard Shortcuts
- **Tab/Shift+Tab**: Navigate controls
- **Arrow Left/Right**: Switch tabs
- **Arrow Up/Down**: Adjust sliders
- **Home/End**: Jump to first/last tab or min/max values
- **Escape**: Cancel contenteditable editing
- **Enter/Space**: Activate buttons

See [`/docs/ACCESSIBILITY-REPORT.md`](docs/ACCESSIBILITY-REPORT.md) for full compliance report.

## 🌐 Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Excellent |
| Chromium | 90+ | ✅ Excellent |
| Edge | 90+ | ✅ Excellent |
| Firefox | 88+ | ✅ Excellent |
| Safari | 14+ | ✅ Good |
| Opera | 76+ | ✅ Excellent |

**Not supported**: Internet Explorer (all versions)

See [`/docs/BROWSER-COMPATIBILITY.md`](docs/BROWSER-COMPATIBILITY.md) for detailed compatibility matrix.

## 🧪 Testing

### Unit Tests
```bash
# Run in browser
open tests/unit/state.test.js in browser (include state.js first)

# Or with Node.js
node tests/unit/state.test.js
```

**Coverage**: 25 unit tests for state management module

### Manual Tests
- **Accessibility**: `/tests/manual/accessibility.md` (WCAG 2.1 AA checklist)
- **Print**: `/tests/manual/print-checklist.md` (A4 validation)

### Cross-Browser Testing
Tested on Chrome 120, Firefox 121, Safari 17, Edge 120
- All functional tests passed ✅
- Minor cosmetic differences only (range sliders, color pickers)
- Print functionality verified on all browsers

## 📚 Documentation

### User Documentation
- **[Quickstart Guide](docs/QUICKSTART.md)**: 5-minute tutorial and feature reference
- **[Accessibility Report](docs/ACCESSIBILITY-REPORT.md)**: WCAG 2.1 AA compliance details
- **[Performance Report](docs/PERFORMANCE-REPORT.md)**: Bundle sizes, metrics, optimizations
- **[Browser Compatibility](docs/BROWSER-COMPATIBILITY.md)**: Cross-browser testing results

### Technical Documentation
- **[Specification](specs/001-the-application-is/spec.md)**: Complete feature specification
- **[Implementation Plan](specs/001-the-application-is/plan.md)**: Architecture and tech stack
- **[Data Model](specs/001-the-application-is/data-model.md)**: Entity definitions
- **[Research](specs/001-the-application-is/research.md)**: Design decisions
- **[Tasks](specs/001-the-application-is/tasks.md)**: Implementation task breakdown

## 🎯 Use Cases

### Job Seekers
- Create professional one-page resume
- Customize layout for different industries
- Export multiple versions for different applications
- Print perfect A4 copies

### Recruiters
- Quickly assess candidate information
- Consistent format for easy comparison
- Printable for interviews

### Students
- First resume creation
- Internship applications
- Academic CV conversion

### Professionals
- Career transitions
- Networking events
- Conference submissions

## 🔧 Customization

### Color Schemes
Users can create custom color schemes via the Typography & Colors tab. Some suggestions:

**Professional** (conservative):
- Text: #2c3e50, Headings: #1a252f, Side: #34495e
- Backgrounds: White (#ffffff), Light Gray (#ecf0f1)

**Modern** (vibrant):
- Text: #212121, Headings: #000000, Side: #424242
- Backgrounds: White (#ffffff), Light Blue (#e3f2fd)

**Creative** (colorful):
- Text: #37474f, Headings: #1976d2, Side: #263238
- Backgrounds: Off-white (#fafafa), Peach (#fff3e0)

### Layout Presets
While not built-in, users can save/load configurations:
- Export current settings as JSON
- Share JSON files with team/friends
- Import to restore exact layout

## 🚧 Future Enhancements (Optional)

- [ ] Real-time contrast ratio validation for user color selections
- [ ] Undo/redo with Ctrl+Z/Y
- [ ] Drag-and-drop section reordering
- [ ] Multiple resume templates
- [ ] Additional page sizes (US Letter)
- [ ] Multi-page support (if requested)
- [ ] Local storage auto-save
- [ ] Dark mode
- [ ] More font families (via Google Fonts)
- [ ] PDF generation without print dialog

## 📄 License

This project is part of the LexiGlow project suite.

## 🙏 Acknowledgments

Built with:
- **Progressive Enhancement** principles
- **WCAG 2.1 Level AA** accessibility standards
- **Constitution-driven development** (see `/specs/001-the-application-is/plan.md`)
- **Zero dependencies** philosophy

Tested with:
- Chrome DevTools
- Firefox DevTools
- Safari Web Inspector
- axe DevTools (accessibility)
- NVDA screen reader

---

**Version**: 1.0  
**Release Date**: 2025-10-01  
**Status**: ✅ Production Ready

For questions or issues, refer to the documentation in `/docs/` and `/specs/`.

