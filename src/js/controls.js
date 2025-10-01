/**
 * Controls Module
 * 
 * Wires up the control panel tabs and inputs to the state and render modules.
 * Handles user interactions with Layout & Areas, Typography & Colors, Sections, Photo, and Print & Export.
 */

// Application state
let appState = null;

/**
 * Initializes the controls module
 * @param {Object} initialState - Initial application state
 */
function initializeControls(initialState) {
    appState = initialState;

    // Initialize tab navigation
    initializeTabs();

    // Initialize control groups
    initializeLayoutControls();
    initializeTypographyControls();
    initializeColorControls();
    initializeSectionsControls();
    initializePhotoControls();
    initializeExportControls();
    initializePrintControls();
}

/**
 * Initializes tab navigation
 */
function initializeTabs() {
    const tabButtons = $$('button[role="tab"]');
    const tabPanels = $$('.tab-panel');

    tabButtons.forEach(button => {
        on(button, 'click', () => {
            switchTab(button);
        });

        // Keyboard navigation
        on(button, 'keydown', (e) => {
            handleTabKeyboard(e, tabButtons);
        });
    });
}

/**
 * Switches to a specific tab
 * @param {HTMLElement} selectedButton - Selected tab button
 */
function switchTab(selectedButton) {
    const tabButtons = $$('button[role="tab"]');
    const tabPanels = $$('.tab-panel');

    // Update button states
    tabButtons.forEach(btn => {
        const isSelected = btn === selectedButton;
        setAttributes(btn, { 'aria-selected': isSelected.toString() });
    });

    // Update panel visibility
    const targetPanelId = selectedButton.getAttribute('aria-controls');
    tabPanels.forEach(panel => {
        if (panel.id === targetPanelId) {
            removeClass(panel, 'active');
            hide(panel);
            // Small delay for smooth transition
            setTimeout(() => {
                show(panel);
                addClass(panel, 'active');
            }, 10);
        } else {
            removeClass(panel, 'active');
            hide(panel);
        }
    });
}

/**
 * Handles keyboard navigation for tabs
 * @param {KeyboardEvent} e - Keyboard event
 * @param {NodeList} tabButtons - All tab buttons
 */
function handleTabKeyboard(e, tabButtons) {
    const tabs = Array.from(tabButtons);
    const currentIndex = tabs.indexOf(e.target);

    let nextIndex = currentIndex;

    switch (e.key) {
        case 'ArrowLeft':
            nextIndex = currentIndex > 0 ? currentIndex - 1 : tabs.length - 1;
            e.preventDefault();
            break;
        case 'ArrowRight':
            nextIndex = currentIndex < tabs.length - 1 ? currentIndex + 1 : 0;
            e.preventDefault();
            break;
        case 'Home':
            nextIndex = 0;
            e.preventDefault();
            break;
        case 'End':
            nextIndex = tabs.length - 1;
            e.preventDefault();
            break;
        default:
            return;
    }

    tabs[nextIndex].focus();
    switchTab(tabs[nextIndex]);
}

/**
 * Initializes layout controls
 */
function initializeLayoutControls() {
    // Side placement
    const sidePlacement = byId('side-placement');
    if (sidePlacement) {
        sidePlacement.value = appState.layout.sidePlacement;
        on(sidePlacement, 'change', (e) => {
            appState = updateState(appState, {
                layout: { sidePlacement: e.target.value }
            });
            renderLayout(appState.layout);
        });
    }

    // Main width slider
    const mainWidth = byId('main-width');
    const mainWidthValue = byId('main-width-value');
    if (mainWidth) {
        mainWidth.value = appState.layout.mainWidthPct;
        if (mainWidthValue) {
            setText(mainWidthValue, appState.layout.mainWidthPct.toString());
        }

        on(mainWidth, 'input', debounce((e) => {
            const value = parseInt(e.target.value);
            const sideValue = calculateComplementaryWidth(value);

            if (mainWidthValue) {
                setText(mainWidthValue, value.toString());
            }

            // Update side width slider
            const sideWidth = byId('side-width');
            const sideWidthValue = byId('side-width-value');
            if (sideWidth) {
                sideWidth.value = sideValue;
            }
            if (sideWidthValue) {
                setText(sideWidthValue, sideValue.toString());
            }

            try {
                appState = updateState(appState, {
                    layout: {
                        mainWidthPct: value,
                        sideWidthPct: sideValue
                    }
                });
                renderLayout(appState.layout);
            } catch (error) {
                console.error('Invalid width configuration:', error);
            }
        }, 100));
    }

    // Side width slider
    const sideWidth = byId('side-width');
    const sideWidthValue = byId('side-width-value');
    if (sideWidth) {
        sideWidth.value = appState.layout.sideWidthPct;
        if (sideWidthValue) {
            setText(sideWidthValue, appState.layout.sideWidthPct.toString());
        }

        on(sideWidth, 'input', debounce((e) => {
            const value = parseInt(e.target.value);
            const mainValue = calculateComplementaryWidth(value);

            if (sideWidthValue) {
                setText(sideWidthValue, value.toString());
            }

            // Update main width slider
            const mainWidth = byId('main-width');
            const mainWidthValue = byId('main-width-value');
            if (mainWidth) {
                mainWidth.value = mainValue;
            }
            if (mainWidthValue) {
                setText(mainWidthValue, mainValue.toString());
            }

            try {
                appState = updateState(appState, {
                    layout: {
                        mainWidthPct: mainValue,
                        sideWidthPct: value
                    }
                });
                renderLayout(appState.layout);
            } catch (error) {
                console.error('Invalid width configuration:', error);
            }
        }, 100));
    }

    // Separator style
    const separatorStyle = byId('separator-style');
    if (separatorStyle) {
        separatorStyle.value = appState.layout.separator.style;
        on(separatorStyle, 'change', (e) => {
            appState = updateState(appState, {
                layout: {
                    separator: {
                        style: e.target.value,
                        color: appState.layout.separator.color
                    }
                }
            });
            renderLayout(appState.layout);
        });
    }

    // Separator color
    const separatorColor = byId('separator-color');
    if (separatorColor) {
        separatorColor.value = appState.layout.separator.color;
        on(separatorColor, 'input', debounce((e) => {
            appState = updateState(appState, {
                layout: {
                    separator: {
                        style: appState.layout.separator.style,
                        color: e.target.value
                    }
                }
            });
            renderLayout(appState.layout);
        }, 100));
    }
}

/**
 * Initializes typography controls
 */
function initializeTypographyControls() {
    // Font family
    const fontFamily = byId('font-family');
    if (fontFamily) {
        fontFamily.value = appState.typography.fontFamily;
        on(fontFamily, 'change', (e) => {
            appState = updateState(appState, {
                typography: { fontFamily: e.target.value }
            });
            renderTypography(appState.typography);
        });
    }

    // Title size
    const titleSize = byId('title-size');
    const titleSizeValue = byId('title-size-value');
    if (titleSize) {
        titleSize.value = appState.typography.titleSize;
        if (titleSizeValue) {
            setText(titleSizeValue, appState.typography.titleSize.toString());
        }

        on(titleSize, 'input', debounce((e) => {
            const value = parseInt(e.target.value);
            if (titleSizeValue) {
                setText(titleSizeValue, value.toString());
            }

            try {
                appState = updateState(appState, {
                    typography: { titleSize: value }
                });
                renderTypography(appState.typography);
            } catch (error) {
                console.error('Invalid title size:', error);
            }
        }, 100));
    }

    // Body size
    const bodySize = byId('body-size');
    const bodySizeValue = byId('body-size-value');
    if (bodySize) {
        bodySize.value = appState.typography.bodySize;
        if (bodySizeValue) {
            setText(bodySizeValue, appState.typography.bodySize.toString());
        }

        on(bodySize, 'input', debounce((e) => {
            const value = parseInt(e.target.value);
            if (bodySizeValue) {
                setText(bodySizeValue, value.toString());
            }

            try {
                appState = updateState(appState, {
                    typography: { bodySize: value }
                });
                renderTypography(appState.typography);
            } catch (error) {
                console.error('Invalid body size:', error);
            }
        }, 100));
    }
}

/**
 * Initializes color controls
 */
function initializeColorControls() {
    const colorControls = [
        { id: 'text-main', path: 'colors.textMain' },
        { id: 'text-headings', path: 'colors.textHeadings' },
        { id: 'text-side', path: 'colors.textSide' },
        { id: 'background-main', path: 'layout.backgroundMain' },
        { id: 'background-side', path: 'layout.backgroundSide' }
    ];

    colorControls.forEach(({ id, path }) => {
        const control = byId(id);
        if (!control) return;

        const value = getStateValue(appState, path);
        if (value) {
            control.value = value;
        }

        on(control, 'input', debounce((e) => {
            appState = setStateValue(appState, path, e.target.value);

            // Render appropriate section
            if (path.startsWith('colors')) {
                renderColors(appState.colors);
            } else if (path.startsWith('layout')) {
                renderLayout(appState.layout);
            }
        }, 100));
    });
}

/**
 * Initializes sections controls
 */
function initializeSectionsControls() {
    const sectionsManager = byId('sections-manager');
    if (!sectionsManager) return;

    // Initialize sections manager with current state
    if (typeof initializeSectionsManager === 'function') {
        initializeSectionsManager(appState, (newState) => {
            appState = newState;
        });
    } else {
        setText(sectionsManager, 'Sections manager not loaded. Please include sections-manager.js');
    }
}

/**
 * Initializes photo controls
 */
function initializePhotoControls() {
    const photoUpload = byId('photo-upload');
    const photoShape = byId('photo-shape');

    if (photoUpload) {
        on(photoUpload, 'change', handlePhotoUpload);
    }

    if (photoShape) {
        photoShape.value = appState.photo?.shape || 'circle';
        on(photoShape, 'change', (e) => {
            if (appState.photo) {
                appState.photo.shape = e.target.value;
                renderPhoto(appState.photo);
            }
        });
    }
}

/**
 * Handles photo file upload
 * @param {Event} e - Change event
 */
function handlePhotoUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
        alert('Please upload a JPEG, PNG, or WebP image.');
        e.target.value = '';
        return;
    }

    // Validate file size (2MB max)
    const maxSize = 2 * 1024 * 1024; // 2MB in bytes
    if (file.size > maxSize) {
        alert('Photo must be 2MB or smaller.');
        e.target.value = '';
        return;
    }

    // Read and display photo
    const reader = new FileReader();
    reader.onload = (event) => {
        // Create temporary image to check dimensions
        const img = new Image();
        img.onload = () => {
            // Check photo width against side area width
            const sideAreaWidth = getSideAreaPixelWidth();

            if (img.width > sideAreaWidth * 2) { // Allow 2x for retina displays
                const shouldContinue = confirm(
                    `Photo width (${img.width}px) is quite large for the side area (${Math.round(sideAreaWidth)}px). ` +
                    `The photo will be scaled down. Continue?`
                );

                if (!shouldContinue) {
                    e.target.value = '';
                    return;
                }
            }

            // Update state
            if (!appState.photo) {
                appState.photo = { enabled: false, src: null, shape: 'circle' };
            }

            appState.photo.enabled = true;
            appState.photo.src = event.target.result;

            renderPhoto(appState.photo);
        };
        img.src = event.target.result;
    };
    reader.readAsDataURL(file);
}

/**
 * Gets the pixel width of the side area
 * @returns {number} Side area width in pixels
 */
function getSideAreaPixelWidth() {
    const sideArea = $('.side-area');
    if (sideArea) {
        return sideArea.offsetWidth;
    }

    // Fallback calculation based on state
    const a4Width = parseInt(getCSSVariable('a4-width')) || 793;
    const sideWidthPct = appState.layout.sideWidthPct / 100;
    return a4Width * sideWidthPct;
}

/**
 * Initializes export controls
 */
function initializeExportControls() {
    const exportBtn = byId('export-json');
    const importBtn = byId('import-json');
    const importInput = byId('import-json-input');

    if (exportBtn) {
        on(exportBtn, 'click', handleExportJSON);
    }

    if (importBtn && importInput) {
        on(importBtn, 'click', () => {
            importInput.click();
        });

        on(importInput, 'change', handleImportJSON);
    }
}

/**
 * Handles JSON export
 */
function handleExportJSON() {
    try {
        const json = exportStateToJSON(appState);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);

        const a = createElement('a', {
            href: url,
            download: `resume-config-${Date.now()}.json`
        });

        a.click();
        URL.revokeObjectURL(url);

        console.log('Configuration exported successfully');
    } catch (error) {
        console.error('Export failed:', error);
        alert('Failed to export configuration.');
    }
}

/**
 * Handles JSON import
 * @param {Event} e - Change event
 */
function handleImportJSON(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const json = event.target.result;
            appState = importStateFromJSON(json);

            // Re-render entire resume
            renderResume(appState);

            // Update all controls to reflect new state
            updateControlsFromState();

            console.log('Configuration imported successfully');
            alert('Configuration imported successfully!');
        } catch (error) {
            console.error('Import failed:', error);
            alert(`Failed to import configuration: ${error.message}`);
        }
    };
    reader.readAsText(file);

    // Reset input
    e.target.value = '';
}

/**
 * Updates all controls to reflect current state
 */
function updateControlsFromState() {
    // Re-initialize all controls with new state
    const sidePlacement = byId('side-placement');
    if (sidePlacement) sidePlacement.value = appState.layout.sidePlacement;

    const mainWidth = byId('main-width');
    if (mainWidth) mainWidth.value = appState.layout.mainWidthPct;

    const sideWidth = byId('side-width');
    if (sideWidth) sideWidth.value = appState.layout.sideWidthPct;

    const fontFamily = byId('font-family');
    if (fontFamily) fontFamily.value = appState.typography.fontFamily;

    const titleSize = byId('title-size');
    if (titleSize) titleSize.value = appState.typography.titleSize;

    const bodySize = byId('body-size');
    if (bodySize) bodySize.value = appState.typography.bodySize;

    // Update color pickers
    const textMain = byId('text-main');
    if (textMain) textMain.value = appState.colors.textMain;

    const textHeadings = byId('text-headings');
    if (textHeadings) textHeadings.value = appState.colors.textHeadings;

    const textSide = byId('text-side');
    if (textSide) textSide.value = appState.colors.textSide;

    // Update value displays
    const mainWidthValue = byId('main-width-value');
    if (mainWidthValue) setText(mainWidthValue, appState.layout.mainWidthPct.toString());

    const sideWidthValue = byId('side-width-value');
    if (sideWidthValue) setText(sideWidthValue, appState.layout.sideWidthPct.toString());

    const titleSizeValue = byId('title-size-value');
    if (titleSizeValue) setText(titleSizeValue, appState.typography.titleSize.toString());

    const bodySizeValue = byId('body-size-value');
    if (bodySizeValue) setText(bodySizeValue, appState.typography.bodySize.toString());
}

/**
 * Initializes print controls
 */
function initializePrintControls() {
    const printBtn = byId('print-resume');
    const footerPrintBtn = byId('footer-print-btn');

    if (printBtn) {
        on(printBtn, 'click', handlePrint);
    }

    if (footerPrintBtn) {
        on(footerPrintBtn, 'click', handlePrint);
    }
}

/**
 * Handles print action
 */
function handlePrint() {
    // Check if content fits
    const { fits, overflowHeight } = checkPageFit();

    if (!fits) {
        const message = `Warning: Content exceeds A4 page by ${overflowHeight}px. Some content may be cut off. Continue printing?`;
        if (!confirm(message)) {
            return;
        }
    }

    // Trigger print
    window.print();
}

/**
 * Gets current application state
 * @returns {Object} Current state
 */
function getAppState() {
    return appState;
}

// Initialize on DOM ready
ready(() => {
    initializeResume().then(initialState => {
        initializeControls(initialState);
        console.log('Resume Builder initialized successfully');
    }).catch(error => {
        console.error('Failed to initialize Resume Builder:', error);
    });
});

// Export functions
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeControls,
        getAppState,
        handlePrint,
        handleExportJSON,
        handleImportJSON
    };
}

