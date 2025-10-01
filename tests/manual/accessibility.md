# Accessibility Manual Test Checklist

**Testing Standard**: WCAG 2.1 Level AA  
**Date**: 2025-10-01  
**Application**: One-Page Resume Builder

## Test Environment
- [ ] Browser: _______________ Version: _______________
- [ ] Screen Reader: _______________ Version: _______________
- [ ] Operating System: _______________ Version: _______________
- [ ] Zoom Level: 100%, 200%, 400%

---

## 1. Perceivable - Information and UI must be presentable to users

### 1.1 Text Alternatives (Level A)
- [ ] **1.1.1**: All images have appropriate alt text
- [ ] Photo upload has descriptive label and help text
- [ ] Icon-only buttons have aria-label attributes

### 1.2 Time-based Media (Level A)
- [ ] N/A - No audio or video content

### 1.3 Adaptable (Level A)
- [ ] **1.3.1**: Content structure uses semantic HTML (header, nav, main, aside, footer)
- [ ] **1.3.1**: Form controls have associated labels
- [ ] **1.3.1**: Headings create logical document outline (h1, h2, h3)
- [ ] **1.3.2**: Reading order is logical without CSS
- [ ] **1.3.3**: Instructions don't rely solely on shape, size, or position

### 1.4 Distinguishable (Level AA)
- [ ] **1.4.1**: Color is not the only means of conveying information
- [ ] **1.4.2**: Audio control available (N/A - no audio)
- [ ] **1.4.3**: Contrast ratio of at least 4.5:1 for normal text
- [ ] **1.4.3**: Contrast ratio of at least 3:1 for large text (18pt+)
- [ ] **1.4.3**: Test with default colors (black #000 on white #fff)
- [ ] **1.4.3**: Test with user-selected colors
- [ ] **1.4.4**: Text can be resized up to 200% without loss of functionality
- [ ] **1.4.5**: No images of text (except logo/brand)
- [ ] **1.4.10**: Content reflows for 400% zoom without horizontal scrolling
- [ ] **1.4.11**: UI components have 3:1 contrast against adjacent colors
- [ ] **1.4.12**: Text spacing can be adjusted without loss of content
- [ ] **1.4.13**: Hover/focus content is dismissible, hoverable, and persistent

---

## 2. Operable - UI components and navigation must be operable

### 2.1 Keyboard Accessible (Level A)
- [ ] **2.1.1**: All functionality available via keyboard
- [ ] **2.1.1**: Tab through all interactive controls (buttons, inputs, tabs)
- [ ] **2.1.1**: Test Enter/Space on buttons
- [ ] **2.1.1**: Test arrow keys on tabs
- [ ] **2.1.1**: Test Escape to dismiss modals/dialogs
- [ ] **2.1.2**: No keyboard trap - can navigate away from all controls
- [ ] **2.1.4**: Keyboard shortcuts don't conflict with browser/AT shortcuts

### 2.2 Enough Time (Level A)
- [ ] **2.2.1**: No time limits on tasks (N/A - no time limits)
- [ ] **2.2.2**: No moving, blinking, scrolling content

### 2.3 Seizures (Level A)
- [ ] **2.3.1**: No flashing content more than 3 times per second

### 2.4 Navigable (Level AA)
- [ ] **2.4.1**: Skip links or landmarks for keyboard navigation
- [ ] **2.4.2**: Page has descriptive title
- [ ] **2.4.3**: Focus order is logical and intuitive
- [ ] **2.4.4**: Link purpose is clear from text or context
- [ ] **2.4.5**: Multiple ways to navigate (N/A - single page app)
- [ ] **2.4.6**: Headings and labels are descriptive
- [ ] **2.4.7**: Focus indicator is visible and has sufficient contrast

### 2.5 Input Modalities (Level A/AA)
- [ ] **2.5.1**: Complex gestures not required (N/A - desktop focus)
- [ ] **2.5.2**: Touch/pointer cancellation (up-event)
- [ ] **2.5.3**: Labels match accessible names
- [ ] **2.5.4**: Motion actuation alternatives (N/A - no motion)

---

## 3. Understandable - Information and operation must be understandable

### 3.1 Readable (Level A/AA)
- [ ] **3.1.1**: Page language is set (lang="en")
- [ ] **3.1.2**: Language of parts marked if different from page language

### 3.2 Predictable (Level A/AA)
- [ ] **3.2.1**: Focus doesn't cause unexpected context changes
- [ ] **3.2.2**: Input doesn't cause unexpected context changes
- [ ] **3.2.3**: Navigation is consistent across interface
- [ ] **3.2.4**: Components with same functionality are labeled consistently

### 3.3 Input Assistance (Level A/AA)
- [ ] **3.3.1**: Error messages identify the error clearly
- [ ] **3.3.2**: Labels and instructions provided for user input
- [ ] **3.3.3**: Error suggestions provided when errors are detected
- [ ] **3.3.4**: Submissions can be reversed, checked, or confirmed (JSON import)

---

## 4. Robust - Content must be robust enough for assistive technologies

### 4.1 Compatible (Level A/AA)
- [ ] **4.1.1**: HTML validates with no parsing errors
- [ ] **4.1.2**: Name, role, value available for all UI components
- [ ] **4.1.3**: Status messages can be determined by AT

---

## Screen Reader Testing

### NVDA/JAWS (Windows) or VoiceOver (Mac)
- [ ] Page title is announced
- [ ] Landmarks are properly announced (banner, navigation, main, complementary, contentinfo)
- [ ] Tab navigation announces control type and state
- [ ] Form labels are associated and announced
- [ ] Buttons announce their purpose clearly
- [ ] Range sliders announce min, max, and current value
- [ ] Tab panels announce when switching
- [ ] Color pickers announce color values
- [ ] File upload announces file name after selection
- [ ] Contenteditable areas are identified as editable

### Forms Mode Testing
- [ ] Tab key moves between form controls
- [ ] Arrow keys work within select dropdowns
- [ ] Radio button groups navigate with arrow keys
- [ ] Slider values change with arrow keys
- [ ] Labels are read when focusing inputs

### Virtual Cursor Testing
- [ ] Can navigate through all content
- [ ] Headings can be navigated with h key
- [ ] Landmarks can be navigated with d key
- [ ] Forms can be navigated with f key
- [ ] Buttons can be navigated with b key

---

## Keyboard Navigation Testing

### Tab Order
1. [ ] Tab enters control panel
2. [ ] Tab navigates through all tab buttons
3. [ ] Tab navigates through all form controls in active tab panel
4. [ ] Tab reaches A4 preview container
5. [ ] Tab navigates through editable sections
6. [ ] Tab reaches fixed print button
7. [ ] Shift+Tab reverses order correctly

### Tab Interface
- [ ] Arrow Left/Right switches between tabs
- [ ] Arrow keys wrap around from last to first tab
- [ ] Tab key enters the active tab panel
- [ ] Selected tab has aria-selected="true"
- [ ] Non-selected tabs have aria-selected="false"
- [ ] Tab panels have proper aria-labelledby

### Interactive Controls
- [ ] Enter/Space activates buttons
- [ ] Enter submits forms (if applicable)
- [ ] Arrow keys adjust range sliders
- [ ] PageUp/PageDown make larger slider adjustments
- [ ] Home/End move slider to min/max values
- [ ] Escape clears focus from contenteditable

---

## Color Contrast Testing

### Tool Recommendations
- Use WebAIM Contrast Checker: https://webaim.org/resources/contrastchecker/
- Use browser DevTools Accessibility panel
- Use axe DevTools browser extension

### Test Cases
- [ ] Text color on main area background: ____:1 (need 4.5:1)
- [ ] Text color on side area background: ____:1 (need 4.5:1)
- [ ] Heading color on backgrounds: ____:1 (need 4.5:1)
- [ ] Button text on button background: ____:1 (need 4.5:1)
- [ ] Link color on background: ____:1 (need 4.5:1)
- [ ] Focus indicator on background: ____:1 (need 3:1)
- [ ] Separator line on backgrounds: ____:1 (need 3:1)
- [ ] Tab selected state indicator: ____:1 (need 3:1)

### User Color Selections
- [ ] Test all color combinations user can select
- [ ] Warn user if they select low-contrast combinations
- [ ] Provide contrast ratio feedback in real-time

---

## Zoom and Reflow Testing

### 200% Zoom
- [ ] All content remains visible
- [ ] No horizontal scrolling required
- [ ] Text remains readable
- [ ] Controls remain usable
- [ ] Focus indicator remains visible

### 400% Zoom
- [ ] Content reflows to single column
- [ ] No horizontal scrolling required
- [ ] All functionality remains available
- [ ] Text spacing is maintained

### Browser Zoom
- [ ] Test Chrome zoom (Ctrl/Cmd +)
- [ ] Test Firefox zoom
- [ ] Test Safari zoom
- [ ] Test Edge zoom

---

## Print Accessibility

- [ ] Print preview shows all content
- [ ] Semantic structure maintained in print
- [ ] Text contrast sufficient for print
- [ ] No interactive elements in print output
- [ ] Print fits on single A4 page
- [ ] No content cut off or hidden

---

## Touch/Pointer Targets

- [ ] All clickable targets at least 44×44 CSS pixels
- [ ] Adequate spacing between adjacent targets
- [ ] Touch targets don't overlap
- [ ] Drag and drop has keyboard alternative

---

## Test Results Summary

**Total Tests**: _____  
**Passed**: _____  
**Failed**: _____  
**N/A**: _____

### Critical Issues
_(List any WCAG Level A or AA failures that must be fixed)_

1. 
2. 
3. 

### Recommendations
_(List any improvements that would enhance accessibility)_

1. 
2. 
3. 

### Tested By
**Name**: _______________ **Date**: _______________  
**Screen Reader Proficiency**: □ Beginner □ Intermediate □ Expert

---

## Automated Testing Supplement

While manual testing is essential, supplement with these automated tools:

- [ ] axe DevTools browser extension
- [ ] WAVE browser extension
- [ ] Lighthouse accessibility audit
- [ ] HTML validator (W3C)
- [ ] Color contrast analyzer

**Note**: Automated tools catch ~30% of accessibility issues. Manual testing is required for WCAG compliance.

