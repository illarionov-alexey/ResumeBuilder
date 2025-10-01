/**
 * State Management Module
 * 
 * Handles the resume configuration model, JSON import/export, and pure helper functions.
 * This module maintains the application state following immutability principles.
 */

/**
 * Creates a default state object with valid configuration
 * @returns {Object} Default state configuration
 */
function createDefaultState() {
    return {
        layout: {
            mainWidthPct: 70,
            sideWidthPct: 30,
            sidePlacement: 'right',
            separator: {
                style: 'solid',
                color: '#cccccc'
            },
            backgroundMain: '#ffffff',
            backgroundSide: '#f5f5f5'
        },
        typography: {
            fontFamily: 'Arial, sans-serif',
            titleSize: 24,
            bodySize: 14
        },
        colors: {
            textMain: '#333333',
            textHeadings: '#000000',
            textSide: '#555555'
        },
        sections: {
            main: ['Title', 'Experience', 'Education'],
            side: ['Contacts', 'Skills'],
            enabledOptional: []
        },
        print: {
            page: 'A4-portrait',
            margins: 0,
            scaling: 'fit-to-page'
        },
        photo: {
            enabled: false,
            src: null,
            shape: 'circle'
        }
    };
}

/**
 * Validates layout constraints
 * @param {Object} layout - Layout configuration
 * @throws {Error} If validation fails
 */
function validateLayout(layout) {
    if (layout.mainWidthPct + layout.sideWidthPct !== 100) {
        throw new Error('Main width + Side width must equal 100%');
    }

    if (layout.mainWidthPct < 60 || layout.mainWidthPct > 80) {
        throw new Error('Main width must be between 60% and 80%');
    }

    if (layout.sideWidthPct < 20 || layout.sideWidthPct > 40) {
        throw new Error('Side width must be between 20% and 40%');
    }

    if (!['left', 'right'].includes(layout.sidePlacement)) {
        throw new Error('Side placement must be "left" or "right"');
    }
}

/**
 * Validates typography settings
 * @param {Object} typography - Typography configuration
 * @throws {Error} If validation fails
 */
function validateTypography(typography) {
    if (typography.titleSize < 10 || typography.titleSize > 48) {
        throw new Error('Title size must be between 10 and 48 pixels');
    }

    if (typography.bodySize < 8 || typography.bodySize > 32) {
        throw new Error('Body size must be between 8 and 32 pixels');
    }
}

/**
 * Validates the entire state structure
 * @param {Object} state - State object to validate
 * @throws {Error} If validation fails
 */
function validateState(state) {
    // Check required top-level properties
    const requiredProps = ['layout', 'typography', 'colors', 'sections', 'print'];
    for (const prop of requiredProps) {
        if (!state[prop]) {
            throw new Error(`Invalid state: missing required property "${prop}"`);
        }
    }

    // Validate layout
    validateLayout(state.layout);

    // Validate typography
    validateTypography(state.typography);

    // Validate colors
    if (!state.colors.textMain || !state.colors.textHeadings || !state.colors.textSide) {
        throw new Error('Invalid state: missing required color properties');
    }

    // Validate print settings
    if (state.print.page !== 'A4-portrait') {
        throw new Error('Print page must be "A4-portrait"');
    }
    if (state.print.margins !== 0) {
        throw new Error('Print margins must be 0');
    }
    if (state.print.scaling !== 'fit-to-page') {
        throw new Error('Print scaling must be "fit-to-page"');
    }
}

/**
 * Deep merge utility function
 * @param {Object} target - Target object
 * @param {Object} source - Source object
 * @returns {Object} Merged object
 */
function deepMerge(target, source) {
    const result = { ...target };

    for (const key in source) {
        if (source.hasOwnProperty(key)) {
            if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
                result[key] = deepMerge(target[key] || {}, source[key]);
            } else {
                result[key] = source[key];
            }
        }
    }

    return result;
}

/**
 * Updates state with partial configuration (immutable)
 * @param {Object} currentState - Current state
 * @param {Object} updates - Partial updates to apply
 * @returns {Object} New state object
 * @throws {Error} If resulting state is invalid
 */
function updateState(currentState, updates) {
    // Deep merge current state with updates
    const newState = deepMerge(currentState, updates);

    // Validate the new state
    validateState(newState);

    return newState;
}

/**
 * Exports state to JSON string
 * @param {Object} state - State object to export
 * @returns {string} JSON string representation
 */
function exportStateToJSON(state) {
    return JSON.stringify(state, null, 2);
}

/**
 * Imports state from JSON string
 * @param {string} jsonString - JSON string to import
 * @returns {Object} Parsed and validated state object
 * @throws {Error} If JSON is invalid or state validation fails
 */
function importStateFromJSON(jsonString) {
    let parsed;

    try {
        parsed = JSON.parse(jsonString);
    } catch (e) {
        throw new Error(`Invalid JSON: ${e.message}`);
    }

    // Validate the imported state
    validateState(parsed);

    return parsed;
}

/**
 * Gets a specific property from state using dot notation
 * @param {Object} state - State object
 * @param {string} path - Dot-notation path (e.g., 'layout.mainWidthPct')
 * @returns {*} Value at path
 */
function getStateValue(state, path) {
    const keys = path.split('.');
    let value = state;

    for (const key of keys) {
        if (value && value.hasOwnProperty(key)) {
            value = value[key];
        } else {
            return undefined;
        }
    }

    return value;
}

/**
 * Sets a specific property in state using dot notation (immutable)
 * @param {Object} state - State object
 * @param {string} path - Dot-notation path (e.g., 'layout.mainWidthPct')
 * @param {*} value - Value to set
 * @returns {Object} New state object
 */
function setStateValue(state, path, value) {
    const keys = path.split('.');
    const updates = {};

    let current = updates;
    for (let i = 0; i < keys.length - 1; i++) {
        current[keys[i]] = {};
        current = current[keys[i]];
    }
    current[keys[keys.length - 1]] = value;

    return updateState(state, updates);
}

/**
 * Calculates complementary width for layout
 * @param {number} width - Main or side width percentage
 * @returns {number} Complementary width (100 - width)
 */
function calculateComplementaryWidth(width) {
    return 100 - width;
}

/**
 * Creates a state snapshot for undo/redo functionality
 * @param {Object} state - State object
 * @returns {string} Serialized state snapshot
 */
function createStateSnapshot(state) {
    return JSON.stringify(state);
}

/**
 * Restores state from snapshot
 * @param {string} snapshot - Serialized state snapshot
 * @returns {Object} Restored state object
 */
function restoreStateSnapshot(snapshot) {
    return importStateFromJSON(snapshot);
}

// Export functions for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    // Node.js environment
    module.exports = {
        createDefaultState,
        updateState,
        exportStateToJSON,
        importStateFromJSON,
        getStateValue,
        setStateValue,
        calculateComplementaryWidth,
        createStateSnapshot,
        restoreStateSnapshot,
        validateState,
        validateLayout,
        validateTypography
    };
}

