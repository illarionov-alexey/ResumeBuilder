/**
 * Unit Tests for State Management (src/js/state.js)
 * 
 * Tests for the configuration model, JSON import/export, and pure helper functions.
 * Following TDD approach - tests written before implementation.
 * 
 * Test Framework: Native assertions (can be run with Node.js or browser)
 */

// Simple test runner for browser/node compatibility
const assert = (condition, message) => {
    if (!condition) {
        throw new Error(`Assertion failed: ${message}`);
    }
};

const assertEqual = (actual, expected, message) => {
    if (JSON.stringify(actual) !== JSON.stringify(expected)) {
        throw new Error(`Assertion failed: ${message}\nExpected: ${JSON.stringify(expected)}\nActual: ${JSON.stringify(actual)}`);
    }
};

// Test suite
const tests = {
    // Default State Tests
    'should create default state with valid configuration': () => {
        const state = createDefaultState();

        assert(state.layout, 'State should have layout property');
        assert(state.typography, 'State should have typography property');
        assert(state.colors, 'State should have colors property');
        assert(state.sections, 'State should have sections property');
        assert(state.print, 'State should have print property');
    },

    'should have valid default layout values': () => {
        const state = createDefaultState();

        assert(state.layout.mainWidthPct >= 60 && state.layout.mainWidthPct <= 80,
            'Main width should be between 60-80%');
        assert(state.layout.sideWidthPct >= 20 && state.layout.sideWidthPct <= 40,
            'Side width should be between 20-40%');
        assertEqual(state.layout.mainWidthPct + state.layout.sideWidthPct, 100,
            'Main + Side width should equal 100%');
        assert(['left', 'right'].includes(state.layout.sidePlacement),
            'Side placement should be left or right');
    },

    'should have valid default typography values': () => {
        const state = createDefaultState();

        assert(state.typography.fontFamily, 'Should have font family');
        assert(state.typography.titleSize >= 10 && state.typography.titleSize <= 48,
            'Title size should be between 10-48px');
        assert(state.typography.bodySize >= 8 && state.typography.bodySize <= 32,
            'Body size should be between 8-32px');
    },

    'should have valid default color values': () => {
        const state = createDefaultState();

        assert(state.colors.textMain, 'Should have textMain color');
        assert(state.colors.textHeadings, 'Should have textHeadings color');
        assert(state.colors.textSide, 'Should have textSide color');
    },

    'should have valid default print settings': () => {
        const state = createDefaultState();

        assertEqual(state.print.page, 'A4-portrait', 'Should use A4 portrait');
        assertEqual(state.print.margins, 0, 'Should have 0mm margins');
        assertEqual(state.print.scaling, 'fit-to-page', 'Should use fit-to-page scaling');
    },

    // State Update Tests
    'should update layout values correctly': () => {
        const state = createDefaultState();
        const newState = updateState(state, {
            layout: {
                mainWidthPct: 65,
                sideWidthPct: 35
            }
        });

        assertEqual(newState.layout.mainWidthPct, 65, 'Main width should be updated');
        assertEqual(newState.layout.sideWidthPct, 35, 'Side width should be updated');
    },

    'should validate main + side width equals 100': () => {
        const state = createDefaultState();

        try {
            updateState(state, {
                layout: {
                    mainWidthPct: 65,
                    sideWidthPct: 40
                }
            });
            assert(false, 'Should throw error when widths do not sum to 100');
        } catch (e) {
            assert(e.message.includes('100'), 'Error should mention width constraint');
        }
    },

    'should toggle side placement': () => {
        const state = createDefaultState();
        const newState = updateState(state, {
            layout: {
                sidePlacement: 'left'
            }
        });

        assertEqual(newState.layout.sidePlacement, 'left', 'Side placement should be left');
    },

    'should update typography settings': () => {
        const state = createDefaultState();
        const newState = updateState(state, {
            typography: {
                fontFamily: 'Georgia, serif',
                titleSize: 28,
                bodySize: 16
            }
        });

        assertEqual(newState.typography.fontFamily, 'Georgia, serif', 'Font family should be updated');
        assertEqual(newState.typography.titleSize, 28, 'Title size should be updated');
        assertEqual(newState.typography.bodySize, 16, 'Body size should be updated');
    },

    'should update color settings': () => {
        const state = createDefaultState();
        const newState = updateState(state, {
            colors: {
                textMain: '#000000',
                textHeadings: '#111111',
                textSide: '#222222'
            }
        });

        assertEqual(newState.colors.textMain, '#000000', 'Text main color should be updated');
        assertEqual(newState.colors.textHeadings, '#111111', 'Text headings color should be updated');
        assertEqual(newState.colors.textSide, '#222222', 'Text side color should be updated');
    },

    // JSON Export Tests
    'should export state to valid JSON string': () => {
        const state = createDefaultState();
        const json = exportStateToJSON(state);

        assert(typeof json === 'string', 'Export should return string');
        assert(json.length > 0, 'JSON should not be empty');

        // Verify it's valid JSON
        const parsed = JSON.parse(json);
        assert(parsed.layout, 'Parsed JSON should have layout');
        assert(parsed.typography, 'Parsed JSON should have typography');
        assert(parsed.colors, 'Parsed JSON should have colors');
    },

    'should export with proper formatting': () => {
        const state = createDefaultState();
        const json = exportStateToJSON(state);

        // Should be pretty-printed with indentation
        assert(json.includes('\n'), 'JSON should be formatted with newlines');
        assert(json.includes('  '), 'JSON should be indented');
    },

    // JSON Import Tests
    'should import valid JSON and restore state': () => {
        const originalState = createDefaultState();
        const json = exportStateToJSON(originalState);
        const importedState = importStateFromJSON(json);

        assertEqual(importedState.layout, originalState.layout, 'Layout should match');
        assertEqual(importedState.typography, originalState.typography, 'Typography should match');
        assertEqual(importedState.colors, originalState.colors, 'Colors should match');
    },

    'should reject invalid JSON': () => {
        try {
            importStateFromJSON('invalid json {');
            assert(false, 'Should throw error for invalid JSON');
        } catch (e) {
            assert(e.message.includes('JSON') || e.message.includes('parse'),
                'Error should mention JSON parsing');
        }
    },

    'should validate imported state structure': () => {
        const invalidState = JSON.stringify({ foo: 'bar' });

        try {
            importStateFromJSON(invalidState);
            assert(false, 'Should throw error for invalid state structure');
        } catch (e) {
            assert(e.message.includes('Invalid') || e.message.includes('schema'),
                'Error should mention validation');
        }
    },

    'should validate imported layout constraints': () => {
        const invalidState = JSON.stringify({
            layout: {
                mainWidthPct: 90,
                sideWidthPct: 20,
                sidePlacement: 'right',
                separator: { style: 'solid', color: '#ccc' }
            },
            typography: { fontFamily: 'Arial', titleSize: 24, bodySize: 14 },
            colors: { textMain: '#333', textHeadings: '#000', textSide: '#555' },
            sections: { main: [], side: [] },
            print: { page: 'A4-portrait', margins: 0, scaling: 'fit-to-page' }
        });

        try {
            importStateFromJSON(invalidState);
            assert(false, 'Should throw error when widths do not sum to 100');
        } catch (e) {
            assert(e.message.includes('100') || e.message.includes('width'),
                'Error should mention width constraint');
        }
    },

    // Immutability Tests
    'should not mutate original state on update': () => {
        const state = createDefaultState();
        const originalMain = state.layout.mainWidthPct;

        updateState(state, {
            layout: { mainWidthPct: 75, sideWidthPct: 25 }
        });

        assertEqual(state.layout.mainWidthPct, originalMain,
            'Original state should not be mutated');
    },

    // Deep Merge Tests
    'should deep merge partial updates': () => {
        const state = createDefaultState();
        const newState = updateState(state, {
            layout: { mainWidthPct: 75, sideWidthPct: 25 }
        });

        // Other properties should remain unchanged
        assertEqual(newState.typography, state.typography, 'Typography should be preserved');
        assertEqual(newState.colors, state.colors, 'Colors should be preserved');
    },

    'should merge nested properties': () => {
        const state = createDefaultState();
        const newState = updateState(state, {
            layout: { mainWidthPct: 75, sideWidthPct: 25 }
        });

        // Other layout properties should remain
        assertEqual(newState.layout.sidePlacement, state.layout.sidePlacement,
            'Side placement should be preserved');
        assert(newState.layout.separator, 'Separator should be preserved');
    }
};

// Test runner
function runTests() {
    console.log('Running State Management Unit Tests...\n');

    let passed = 0;
    let failed = 0;
    const failures = [];

    for (const [testName, testFn] of Object.entries(tests)) {
        try {
            testFn();
            console.log(`✓ ${testName}`);
            passed++;
        } catch (error) {
            console.error(`✗ ${testName}`);
            console.error(`  ${error.message}\n`);
            failed++;
            failures.push({ testName, error });
        }
    }

    console.log(`\n${passed} passed, ${failed} failed out of ${passed + failed} tests`);

    if (failed > 0) {
        console.log('\nFailed tests:');
        failures.forEach(({ testName, error }) => {
            console.log(`- ${testName}: ${error.message}`);
        });
        return false;
    }

    return true;
}

// Export for browser/node usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { tests, runTests };
}

// Auto-run in browser
if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', () => {
        // Wait for state.js to load
        if (typeof createDefaultState !== 'undefined') {
            runTests();
        } else {
            console.error('state.js not loaded. Please include it before state.test.js');
        }
    });
}

