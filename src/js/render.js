/**
 * Render Module
 * 
 * Handles rendering the resume preview based on state.
 * Pure-ish functions that take state and update the DOM.
 */

/**
 * Renders the complete resume preview
 * @param {Object} state - Application state
 */
function renderResume(state) {
    renderLayout(state.layout);
    renderTypography(state.typography);
    renderColors(state.colors);
    renderSections(state.sections);
    renderPhoto(state.photo);
}

/**
 * Renders layout configuration
 * @param {Object} layout - Layout configuration
 */
function renderLayout(layout) {
    const resumeContent = $('.resume-content');
    if (!resumeContent) return;

    // Set side placement
    if (layout.sidePlacement === 'left') {
        addClass(resumeContent, 'side-left');
    } else {
        removeClass(resumeContent, 'side-left');
    }

    // Set widths using CSS variables
    setCSSVariable('main-width', `${layout.mainWidthPct}%`);
    setCSSVariable('side-width', `${layout.sideWidthPct}%`);

    // Set separator style
    setCSSVariable('separator-style', layout.separator.style);
    setCSSVariable('separator-color', layout.separator.color);

    // Set background colors
    if (layout.backgroundMain) {
        setCSSVariable('background-main', layout.backgroundMain);
    }
    if (layout.backgroundSide) {
        setCSSVariable('background-side', layout.backgroundSide);
    }
}

/**
 * Renders typography configuration
 * @param {Object} typography - Typography configuration
 */
function renderTypography(typography) {
    setCSSVariable('font-family', typography.fontFamily);
    setCSSVariable('title-size', `${typography.titleSize}px`);
    setCSSVariable('body-size', `${typography.bodySize}px`);
}

/**
 * Renders color configuration
 * @param {Object} colors - Colors configuration
 */
function renderColors(colors) {
    setCSSVariable('text-main', colors.textMain);
    setCSSVariable('text-headings', colors.textHeadings);
    setCSSVariable('text-side', colors.textSide);
}

/**
 * Renders sections based on configuration
 * @param {Object} sections - Sections configuration
 */
function renderSections(sections) {
    const mainArea = $('.main-area');
    const sideArea = $('.side-area');

    if (!mainArea || !sideArea) return;

    // Clear existing sections (keep a reference to avoid re-rendering if not needed)
    // For now, we'll assume sections are already loaded from templates

    // Reorder sections based on configuration
    reorderSections(mainArea, sections.main);
    reorderSections(sideArea, sections.side);

    // Handle optional sections visibility
    handleOptionalSections(sections.enabledOptional);
}

/**
 * Reorders sections in an area
 * @param {HTMLElement} area - Area element (main or side)
 * @param {Array<string>} sectionOrder - Desired section order
 */
function reorderSections(area, sectionOrder) {
    if (!area || !sectionOrder || sectionOrder.length === 0) return;

    const sections = Array.from($$('.section', area));

    // Create a map of section type to element
    const sectionMap = new Map();
    sections.forEach(section => {
        const type = section.getAttribute('data-section-type');
        if (type) {
            sectionMap.set(type, section);
        }
    });

    // Reorder sections based on sectionOrder
    sectionOrder.forEach(type => {
        const section = sectionMap.get(type);
        if (section) {
            area.appendChild(section);
        }
    });
}

/**
 * Handles visibility of optional sections
 * @param {Array<string>} enabledOptional - Array of enabled optional section types
 */
function handleOptionalSections(enabledOptional) {
    const optionalSections = $$('.section[data-optional="true"]');

    optionalSections.forEach(section => {
        const type = section.getAttribute('data-section-type');

        if (enabledOptional.includes(type)) {
            show(section);
        } else {
            hide(section);
        }
    });
}

/**
 * Renders photo configuration
 * @param {Object} photo - Photo configuration
 */
function renderPhoto(photo) {
    const photoSection = $('.section-photo');
    const photoImg = byId('profile-photo-img');

    if (!photoSection) return;

    if (photo.enabled && photo.src) {
        if (photoImg) {
            photoImg.src = photo.src;
            photoImg.className = `profile-photo ${photo.shape}`;
        }
        show(photoSection);
    } else {
        hide(photoSection);
    }
}

/**
 * Loads section templates into the resume
 * @param {string} templatesHTML - HTML string containing section templates
 */
function loadSectionTemplates(templatesHTML) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(templatesHTML, 'text/html');

    const mainArea = $('.main-area');
    const sideArea = $('.side-area');

    if (!mainArea || !sideArea) return;

    // Clear existing content
    empty(mainArea);
    empty(sideArea);

    // Extract sections from templates
    const sections = doc.querySelectorAll('.section');

    sections.forEach(section => {
        const clonedSection = section.cloneNode(true);
        const area = clonedSection.getAttribute('data-section-area');

        if (area === 'main') {
            mainArea.appendChild(clonedSection);
        } else if (area === 'side') {
            sideArea.appendChild(clonedSection);
        }
    });
}

/**
 * Initializes the resume with templates
 * Loads templates and renders initial state
 */
async function initializeResume() {
    try {
        // Load section templates
        const response = await fetch('templates/sections.html');
        const templatesHTML = await response.text();

        loadSectionTemplates(templatesHTML);

        // Create default state and render
        const defaultState = createDefaultState();
        renderResume(defaultState);

        return defaultState;
    } catch (error) {
        console.error('Failed to initialize resume:', error);
        throw error;
    }
}

/**
 * Updates a specific part of the resume
 * @param {string} section - Section to update ('layout', 'typography', 'colors', 'sections', 'photo')
 * @param {Object} data - Data for the section
 */
function updateResumeSection(section, data) {
    switch (section) {
        case 'layout':
            renderLayout(data);
            break;
        case 'typography':
            renderTypography(data);
            break;
        case 'colors':
            renderColors(data);
            break;
        case 'sections':
            renderSections(data);
            break;
        case 'photo':
            renderPhoto(data);
            break;
        default:
            console.warn(`Unknown section: ${section}`);
    }
}

/**
 * Gets the current content of all editable fields
 * @returns {Object} Map of section types to their content
 */
function getEditableContent() {
    const content = {};
    const editableSections = $$('.section');

    editableSections.forEach(section => {
        const type = section.getAttribute('data-section-type');
        const editables = $$('.editable', section);

        content[type] = {};
        editables.forEach((el, index) => {
            const className = el.className.replace('editable', '').trim();
            const key = className || `field-${index}`;
            content[type][key] = el.textContent || el.innerText;
        });
    });

    return content;
}

/**
 * Sets the content of editable fields
 * @param {Object} content - Map of section types to their content
 */
function setEditableContent(content) {
    for (const [type, fields] of Object.entries(content)) {
        const section = $(`.section[data-section-type="${type}"]`);
        if (!section) continue;

        for (const [fieldClass, text] of Object.entries(fields)) {
            const element = $(`.${fieldClass}`, section);
            if (element) {
                setText(element, text);
            }
        }
    }
}

/**
 * Highlights sections for visual feedback
 * @param {HTMLElement} section - Section to highlight
 * @param {number} duration - Duration in milliseconds
 */
function highlightSection(section, duration = 1000) {
    if (!section) return;

    addClass(section, 'highlight');

    setTimeout(() => {
        removeClass(section, 'highlight');
    }, duration);
}

/**
 * Animates layout changes
 * @param {Function} callback - Function to execute during animation
 */
function animateLayoutChange(callback) {
    const resumeContent = $('.resume-content');
    if (!resumeContent) {
        callback();
        return;
    }

    // Add transitioning class
    addClass(resumeContent, 'transitioning');

    // Execute callback
    callback();

    // Remove transitioning class after animation
    setTimeout(() => {
        removeClass(resumeContent, 'transitioning');
    }, 300);
}

/**
 * Calculates if content fits on one A4 page
 * @returns {Object} Fit information { fits: boolean, overflowHeight: number }
 */
function checkPageFit() {
    const a4Page = $('.a4-page');
    if (!a4Page) return { fits: true, overflowHeight: 0 };

    const a4Height = parseInt(getCSSVariable('a4-height'));
    const contentHeight = a4Page.scrollHeight;

    const fits = contentHeight <= a4Height;
    const overflowHeight = Math.max(0, contentHeight - a4Height);

    return { fits, overflowHeight };
}

/**
 * Shows warning if content doesn't fit on one page
 */
function checkAndWarnOverflow() {
    const { fits, overflowHeight } = checkPageFit();

    if (!fits) {
        console.warn(`Content overflow: ${overflowHeight}px exceeds A4 page height`);
        // Could trigger a visual warning to the user here
        return false;
    }

    return true;
}

// Export functions
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        renderResume,
        renderLayout,
        renderTypography,
        renderColors,
        renderSections,
        renderPhoto,
        loadSectionTemplates,
        initializeResume,
        updateResumeSection,
        getEditableContent,
        setEditableContent,
        highlightSection,
        animateLayoutChange,
        checkPageFit,
        checkAndWarnOverflow
    };
}

