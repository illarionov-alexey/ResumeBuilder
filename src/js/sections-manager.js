/**
 * Sections Manager Module
 * 
 * Manages resume sections: mandatory sections are fixed, optional can be added/removed,
 * sections can be reordered within their area.
 */

/**
 * Section definitions
 */
const SECTION_DEFINITIONS = {
    // Main area sections
    Title: { area: 'main', mandatory: true, label: 'Title & Name' },
    Experience: { area: 'main', mandatory: true, label: 'Professional Experience' },
    Education: { area: 'main', mandatory: true, label: 'Education' },
    Publications: { area: 'main', mandatory: false, label: 'Publications' },

    // Side area sections
    Contacts: { area: 'side', mandatory: true, label: 'Contact Information' },
    Skills: { area: 'side', mandatory: true, label: 'Skills' },
    Photo: { area: 'side', mandatory: false, label: 'Profile Photo' },
    Certifications: { area: 'side', mandatory: false, label: 'Certifications' }
};

/**
 * Initializes the sections manager UI
 * @param {Object} state - Current application state
 * @param {Function} onStateChange - Callback when state changes
 */
function initializeSectionsManager(state, onStateChange) {
    const container = byId('sections-manager');
    if (!container) return;

    empty(container);

    // Create sections for main and side areas
    const mainSections = createAreaSectionsUI('main', state, onStateChange);
    const sideSections = createAreaSectionsUI('side', state, onStateChange);

    container.appendChild(mainSections);
    container.appendChild(sideSections);
}

/**
 * Creates UI for managing sections in an area
 * @param {string} area - 'main' or 'side'
 * @param {Object} state - Current application state
 * @param {Function} onStateChange - Callback when state changes
 * @returns {HTMLElement} Area sections container
 */
function createAreaSectionsUI(area, state, onStateChange) {
    const areaContainer = createElement('div', { className: 'sections-area' });

    // Area header
    const header = createElement('h3', { className: 'sections-area-title' });
    setText(header, area === 'main' ? 'Main Area Sections' : 'Side Area Sections');
    areaContainer.appendChild(header);

    // Get sections for this area
    const areaSections = state.sections[area] || [];
    const enabledOptional = state.sections.enabledOptional || [];

    // Section list
    const sectionList = createElement('ul', {
        className: 'sections-list',
        'data-area': area
    });

    areaSections.forEach((sectionType, index) => {
        const def = SECTION_DEFINITIONS[sectionType];
        if (!def) return;

        const item = createSectionItem(sectionType, def, index, areaSections.length, area, state, onStateChange);
        sectionList.appendChild(item);
    });

    areaContainer.appendChild(sectionList);

    // Add optional sections button
    const optionalSections = getOptionalSectionsForArea(area, areaSections);
    if (optionalSections.length > 0) {
        const addButton = createElement('button', {
            className: 'btn-add-section',
            type: 'button'
        }, 'Add Optional Section');

        on(addButton, 'click', () => {
            showAddSectionDialog(area, optionalSections, state, onStateChange);
        });

        areaContainer.appendChild(addButton);
    }

    return areaContainer;
}

/**
 * Creates a section list item
 * @param {string} sectionType - Section type
 * @param {Object} def - Section definition
 * @param {number} index - Current index
 * @param {number} total - Total sections in area
 * @param {string} area - Area name
 * @param {Object} state - Current state
 * @param {Function} onStateChange - State change callback
 * @returns {HTMLElement} Section item
 */
function createSectionItem(sectionType, def, index, total, area, state, onStateChange) {
    const item = createElement('li', {
        className: 'section-item',
        'data-section-type': sectionType
    });

    // Section info
    const info = createElement('div', { className: 'section-info' });

    const label = createElement('span', { className: 'section-label' });
    setText(label, def.label);
    info.appendChild(label);

    if (def.mandatory) {
        const badge = createElement('span', { className: 'badge badge-mandatory' }, 'Required');
        info.appendChild(badge);
    }

    item.appendChild(info);

    // Controls
    const controls = createElement('div', { className: 'section-controls' });

    // Move up button
    if (index > 0) {
        const upBtn = createElement('button', {
            className: 'btn-icon',
            type: 'button',
            'aria-label': `Move ${def.label} up`,
            title: 'Move up'
        }, '↑');

        on(upBtn, 'click', () => {
            moveSectionUp(sectionType, area, state, onStateChange);
        });

        controls.appendChild(upBtn);
    }

    // Move down button
    if (index < total - 1) {
        const downBtn = createElement('button', {
            className: 'btn-icon',
            type: 'button',
            'aria-label': `Move ${def.label} down`,
            title: 'Move down'
        }, '↓');

        on(downBtn, 'click', () => {
            moveSectionDown(sectionType, area, state, onStateChange);
        });

        controls.appendChild(downBtn);
    }

    // Remove button (only for optional sections)
    if (!def.mandatory) {
        const removeBtn = createElement('button', {
            className: 'btn-icon btn-remove',
            type: 'button',
            'aria-label': `Remove ${def.label}`,
            title: 'Remove section'
        }, '✕');

        on(removeBtn, 'click', () => {
            removeSection(sectionType, area, state, onStateChange);
        });

        controls.appendChild(removeBtn);
    }

    item.appendChild(controls);

    return item;
}

/**
 * Gets optional sections that can be added to an area
 * @param {string} area - Area name
 * @param {Array} currentSections - Currently active sections
 * @returns {Array} Available optional sections
 */
function getOptionalSectionsForArea(area, currentSections) {
    const optional = [];

    for (const [type, def] of Object.entries(SECTION_DEFINITIONS)) {
        if (def.area === area && !def.mandatory && !currentSections.includes(type)) {
            optional.push({ type, def });
        }
    }

    return optional;
}

/**
 * Shows dialog to add an optional section
 * @param {string} area - Area name
 * @param {Array} optionalSections - Available sections
 * @param {Object} state - Current state
 * @param {Function} onStateChange - State change callback
 */
function showAddSectionDialog(area, optionalSections, state, onStateChange) {
    // Simple prompt-based selection (could be enhanced with a modal)
    const options = optionalSections.map((s, i) => `${i + 1}. ${s.def.label}`).join('\n');
    const message = `Select a section to add:\n\n${options}\n\nEnter number:`;

    const selection = prompt(message);
    if (!selection) return;

    const index = parseInt(selection) - 1;
    if (index >= 0 && index < optionalSections.length) {
        const sectionType = optionalSections[index].type;
        addSection(sectionType, area, state, onStateChange);
    } else {
        alert('Invalid selection');
    }
}

/**
 * Adds a section to an area
 * @param {string} sectionType - Section type to add
 * @param {string} area - Area name
 * @param {Object} state - Current state
 * @param {Function} onStateChange - State change callback
 */
function addSection(sectionType, area, state, onStateChange) {
    const newSections = { ...state.sections };

    // Add to area sections list
    newSections[area] = [...(newSections[area] || []), sectionType];

    // Add to enabled optional
    newSections.enabledOptional = [...(newSections.enabledOptional || []), sectionType];

    // Update state
    const newState = updateState(state, { sections: newSections });
    onStateChange(newState);

    // Re-render
    renderSections(newState.sections);
    initializeSectionsManager(newState, onStateChange);
}

/**
 * Removes a section from an area
 * @param {string} sectionType - Section type to remove
 * @param {string} area - Area name
 * @param {Object} state - Current state
 * @param {Function} onStateChange - State change callback
 */
function removeSection(sectionType, area, state, onStateChange) {
    if (!confirm(`Remove "${SECTION_DEFINITIONS[sectionType]?.label}" section?`)) {
        return;
    }

    const newSections = { ...state.sections };

    // Remove from area sections list
    newSections[area] = (newSections[area] || []).filter(t => t !== sectionType);

    // Remove from enabled optional
    newSections.enabledOptional = (newSections.enabledOptional || []).filter(t => t !== sectionType);

    // Update state
    const newState = updateState(state, { sections: newSections });
    onStateChange(newState);

    // Re-render
    renderSections(newState.sections);
    initializeSectionsManager(newState, onStateChange);
}

/**
 * Moves a section up in its area
 * @param {string} sectionType - Section type to move
 * @param {string} area - Area name
 * @param {Object} state - Current state
 * @param {Function} onStateChange - State change callback
 */
function moveSectionUp(sectionType, area, state, onStateChange) {
    const newSections = { ...state.sections };
    const sections = [...(newSections[area] || [])];
    const index = sections.indexOf(sectionType);

    if (index > 0) {
        // Swap with previous
        [sections[index - 1], sections[index]] = [sections[index], sections[index - 1]];
        newSections[area] = sections;

        // Update state
        const newState = updateState(state, { sections: newSections });
        onStateChange(newState);

        // Re-render
        animateLayoutChange(() => {
            renderSections(newState.sections);
        });
        initializeSectionsManager(newState, onStateChange);
    }
}

/**
 * Moves a section down in its area
 * @param {string} sectionType - Section type to move
 * @param {string} area - Area name
 * @param {Object} state - Current state
 * @param {Function} onStateChange - State change callback
 */
function moveSectionDown(sectionType, area, state, onStateChange) {
    const newSections = { ...state.sections };
    const sections = [...(newSections[area] || [])];
    const index = sections.indexOf(sectionType);

    if (index >= 0 && index < sections.length - 1) {
        // Swap with next
        [sections[index], sections[index + 1]] = [sections[index + 1], sections[index]];
        newSections[area] = sections;

        // Update state
        const newState = updateState(state, { sections: newSections });
        onStateChange(newState);

        // Re-render
        animateLayoutChange(() => {
            renderSections(newState.sections);
        });
        initializeSectionsManager(newState, onStateChange);
    }
}

/**
 * Resets sections to default configuration
 * @param {Object} state - Current state
 * @param {Function} onStateChange - State change callback
 */
function resetSections(state, onStateChange) {
    if (!confirm('Reset all sections to default configuration?')) {
        return;
    }

    const defaultState = createDefaultState();
    const newState = updateState(state, { sections: defaultState.sections });
    onStateChange(newState);

    renderSections(newState.sections);
    initializeSectionsManager(newState, onStateChange);
}

/**
 * Gets section visibility status
 * @param {string} sectionType - Section type
 * @param {Object} sections - Sections configuration
 * @returns {boolean} Whether section is visible
 */
function isSectionVisible(sectionType, sections) {
    const def = SECTION_DEFINITIONS[sectionType];
    if (!def) return false;

    if (def.mandatory) return true;

    return (sections.enabledOptional || []).includes(sectionType);
}

// Export functions
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        SECTION_DEFINITIONS,
        initializeSectionsManager,
        addSection,
        removeSection,
        moveSectionUp,
        moveSectionDown,
        resetSections,
        isSectionVisible
    };
}

