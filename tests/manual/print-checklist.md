# Print Manual Test Checklist

**Testing Focus**: A4 Portrait, 0mm margins, fit-to-page scaling  
**Date**: 2025-10-01  
**Application**: One-Page Resume Builder

## Test Environment
- [ ] Browser: _______________ Version: _______________
- [ ] Operating System: _______________ Version: _______________
- [ ] Printer/PDF: _______________ (Physical/Virtual)
- [ ] Paper Size: A4 (210mm × 297mm)

---

## Pre-Print Testing

### 1. Print Preview Validation
- [ ] Open print preview (Ctrl/Cmd + P)
- [ ] Verify page count shows exactly 1 page
- [ ] Verify orientation is Portrait
- [ ] Verify no headers or footers visible
- [ ] Verify no browser UI elements in preview
- [ ] Verify content fits entirely on one page

### 2. Visual Inspection in Preview
- [ ] All resume content is visible
- [ ] No content is cut off at edges
- [ ] No overflow scrollbars visible
- [ ] Two-column layout is preserved
- [ ] Side area placement (left/right) is correct
- [ ] Separator line between areas is visible
- [ ] All text is readable (not too small)
- [ ] Photo appears correctly (if enabled)
- [ ] No blank space or gaps

### 3. Print Dialog Settings Verification

#### Page Setup
- [ ] Paper size: A4 (210mm × 297mm)
- [ ] Orientation: Portrait
- [ ] Margins: None (0mm) or Minimum
- [ ] Scale: 100% or Fit to page
- [ ] Pages per sheet: 1

#### Options
- [ ] Background graphics: Enabled (to print colors)
- [ ] Headers and footers: Disabled
- [ ] Page numbers: Disabled

---

## Print to PDF Testing

### 1. Save as PDF
- [ ] Click "Print Resume" button
- [ ] Select "Save as PDF" or "Microsoft Print to PDF"
- [ ] Save with filename format: `resume-test-YYYYMMDD.pdf`

### 2. PDF Validation
- [ ] Open saved PDF
- [ ] Verify PDF page size is A4 (210mm × 297mm)
- [ ] Verify PDF page count is 1
- [ ] Verify no margins (content extends to edges)
- [ ] Measure PDF dimensions with Adobe Acrobat or similar

### 3. PDF Content Check
- [ ] All text is selectable (not rasterized)
- [ ] Colors are preserved correctly
- [ ] Text color matches preview
- [ ] Background colors render correctly
- [ ] Fonts are embedded or correctly substituted
- [ ] Photo renders with good quality (if present)
- [ ] No pixelation or artifacts

### 4. PDF Metadata
- [ ] PDF title is set appropriately
- [ ] PDF creator/producer information present
- [ ] File size is reasonable (<2 MB)

---

## Physical Print Testing

### 1. Print on Physical A4 Paper
- [ ] Load A4 paper in printer
- [ ] Print from browser print dialog
- [ ] Wait for print completion

### 2. Physical Print Validation
- [ ] Measure paper: 210mm × 297mm (±1mm tolerance)
- [ ] Content extends to all four edges
- [ ] No white margins visible
- [ ] Content is not cut off at any edge
- [ ] Text is crisp and readable
- [ ] Colors match screen preview (accounting for printer calibration)
- [ ] Photo prints clearly (if enabled)

### 3. Print Quality Check
- [ ] Text resolution is high (600 DPI or better)
- [ ] No banding or streaking
- [ ] Colors are vibrant (not washed out)
- [ ] Black text is truly black (not gray)
- [ ] No printer artifacts or smudges

---

## Fit-to-Page Testing

### Test Case 1: Standard Content
- [ ] Fill resume with typical amount of text
- [ ] Print preview shows all content on one page
- [ ] No vertical scrolling needed in preview
- [ ] Font sizes remain readable
- [ ] Minimum body text size: 10pt in print

### Test Case 2: Minimal Content
- [ ] Remove optional sections
- [ ] Print preview still shows well-proportioned layout
- [ ] No excessive white space
- [ ] Content is appropriately scaled

### Test Case 3: Maximum Content
- [ ] Fill all sections with maximum text
- [ ] Add multiple experience items
- [ ] Add multiple education items
- [ ] Add skills, certifications, publications
- [ ] Print preview confirms everything fits on one page
- [ ] Text is not scaled too small to read (check min 10pt)
- [ ] If content overflows, user should receive warning

---

## Layout Variations Testing

### Side Placement: Right
- [ ] Set side area to right
- [ ] Print preview shows side area on right
- [ ] Separator line appears between main and side
- [ ] Layout is balanced

### Side Placement: Left
- [ ] Set side area to left
- [ ] Print preview shows side area on left
- [ ] Separator line appears between side and main
- [ ] Layout is balanced

### Width Adjustments
- [ ] Main 60%, Side 40%: Print preview
- [ ] Main 70%, Side 30%: Print preview
- [ ] Main 80%, Side 20%: Print preview
- [ ] Verify widths are visually correct in print

---

## Color and Typography Testing

### Typography Print Test
- [ ] Font Family: Arial - Print test
- [ ] Font Family: Georgia - Print test
- [ ] Font Family: Times New Roman - Print test
- [ ] Font Family: Verdana - Print test
- [ ] Title size variations print correctly
- [ ] Body size variations print correctly

### Color Variations
- [ ] Default colors print correctly
- [ ] Dark text on light background: ✓ good contrast
- [ ] Light text on dark background: ✓ good contrast
- [ ] Custom colors preserve in print
- [ ] Background colors render (not removed)

### Grayscale Printing
- [ ] Print in grayscale mode
- [ ] Text remains readable
- [ ] Contrast is sufficient
- [ ] Headings are distinguishable

---

## Cross-Browser Print Testing

### Chrome/Chromium
- [ ] Print preview loads correctly
- [ ] Settings match expectations
- [ ] PDF export works
- [ ] Physical print matches preview

### Firefox
- [ ] Print preview loads correctly
- [ ] Settings match expectations
- [ ] PDF export works
- [ ] Physical print matches preview

### Safari (macOS)
- [ ] Print preview loads correctly
- [ ] Settings match expectations
- [ ] PDF export works
- [ ] Physical print matches preview

### Edge
- [ ] Print preview loads correctly
- [ ] Settings match expectations
- [ ] PDF export works
- [ ] Physical print matches preview

---

## Print CSS Validation

### CSS Media Query Check
- [ ] `@media print` rules are applied
- [ ] Control panel is hidden in print
- [ ] Fixed print button is hidden in print
- [ ] A4 page shadow is removed in print
- [ ] `@page` rule sets A4 portrait
- [ ] `@page` rule sets 0mm margins

### Element-Specific Print Rules
- [ ] `.control-panel { display: none; }` works
- [ ] `.footer-actions { display: none; }` works
- [ ] `.a4-page` fills entire page
- [ ] `.resume-content` fits within page
- [ ] Page breaks are avoided within sections
- [ ] Colors are preserved with `print-color-adjust: exact`

### Print-Only Styles
- [ ] No outlines or borders from interactive elements
- [ ] Contenteditable indicators removed
- [ ] Focus styles removed
- [ ] All decorative elements appropriate for print

---

## Edge Cases and Error Scenarios

### Browser Default Settings
- [ ] Test with default browser settings (no customization)
- [ ] Test with "Print backgrounds" unchecked
- [ ] Test with custom margins set in browser
- [ ] Test with different scaling percentages

### User Errors
- [ ] Attempt to print with wrong paper size: Warning shown?
- [ ] Attempt to print with margins: Content adjusts?
- [ ] Print with "Shrink to fit" vs "Fit to page": Results consistent?

### Photo Edge Cases
- [ ] Print without photo
- [ ] Print with small photo (<100KB)
- [ ] Print with large photo (>1MB)
- [ ] Print with max size photo (2MB)
- [ ] Verify photo resolution in print (minimum 150 DPI)

---

## Internationalization Print Testing

### Paper Size Alternatives
- [ ] If user's system default is Letter, warn about A4 requirement
- [ ] Verify print dialog shows A4 option available
- [ ] Document how user can change system default to A4

### Right-to-Left Languages (Future)
- [ ] Layout mirrors correctly (if RTL support added)
- [ ] Text alignment is correct
- [ ] Print respects text direction

---

## Performance and Optimization

### Print Speed
- [ ] Time from "Print Resume" click to print dialog: < 1 second
- [ ] Time to generate PDF: < 3 seconds
- [ ] No performance issues with maximum content

### Print File Size
- [ ] PDF without photo: < 100 KB
- [ ] PDF with photo (500 KB): < 600 KB
- [ ] PDF with photo (2 MB): < 2.2 MB
- [ ] No unnecessary data in PDF

---

## Test Results Summary

**Total Tests**: _____  
**Passed**: _____  
**Failed**: _____  
**N/A**: _____

### Critical Issues
_(List any failures that prevent proper A4/0mm/fit-to-page printing)_

1. 
2. 
3. 

### Browser-Specific Issues
_(Note any differences between browsers)_

| Browser | Issue | Severity |
|---------|-------|----------|
|         |       |          |

### Recommendations
_(List any improvements for print quality)_

1. 
2. 
3. 

### Tested By
**Name**: _______________ **Date**: _______________  
**Printer Used**: _______________

---

## Printer Compatibility Matrix

| Printer/PDF Tool | A4 Support | 0mm Margins | Colors | Quality | Pass/Fail |
|-----------------|------------|-------------|--------|---------|-----------|
| Chrome PDF      |            |             |        |         |           |
| Firefox PDF     |            |             |        |         |           |
| Safari PDF      |            |             |        |         |           |
| Adobe PDF       |            |             |        |         |           |
| Physical Printer 1 |         |             |        |         |           |
| Physical Printer 2 |         |             |        |         |           |

---

## Automated Print Testing (Future Enhancement)

While manual testing is required for print quality, consider these tools for automation:

- [ ] Puppeteer PDF generation tests
- [ ] PDF assertion libraries (pdf-lib, pdf-parse)
- [ ] Visual regression testing with Percy or similar
- [ ] Page dimension validation scripts

**Note**: Print testing is inherently manual due to printer variations and quality assessment requirements.

