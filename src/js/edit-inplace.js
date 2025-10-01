/**
 * Edit In-Place Module
 * 
 * Manages contenteditable functionality with sanitization and change events.
 * Provides safe in-place editing for resume sections.
 */

/**
 * Initializes in-place editing for all editable elements
 */
function initializeEditInPlace() {
    const editableElements = $$('.editable[contenteditable="true"]');

    editableElements.forEach(element => {
        setupEditableElement(element);
    });

    // Set up mutation observer for dynamically added editable elements
    setupMutationObserver();
}

/**
 * Sets up an individual editable element
 * @param {HTMLElement} element - Element to make editable
 */
function setupEditableElement(element) {
    // Store original content
    if (!element.dataset.originalContent) {
        element.dataset.originalContent = element.textContent;
    }

    // Input event for live changes
    on(element, 'input', debounce((e) => {
        handleInput(e.target);
    }, 300));

    // Blur event for validation
    on(element, 'blur', (e) => {
        handleBlur(e.target);
    });

    // Keydown for special keys
    on(element, 'keydown', (e) => {
        handleKeydown(e, e.target);
    });

    // Paste event for sanitization
    on(element, 'paste', (e) => {
        handlePaste(e, e.target);
    });

    // Focus event
    on(element, 'focus', (e) => {
        handleFocus(e.target);
    });
}

/**
 * Handles input changes
 * @param {HTMLElement} element - Editable element
 */
function handleInput(element) {
    // Sanitize content
    sanitizeElement(element);

    // Trigger custom change event
    trigger(element, 'contentchange', {
        value: element.textContent,
        html: element.innerHTML
    });

    // Check page fit
    checkAndWarnOverflow();
}

/**
 * Handles blur event (when element loses focus)
 * @param {HTMLElement} element - Editable element
 */
function handleBlur(element) {
    // Final sanitization
    sanitizeElement(element);

    // Trim whitespace
    const trimmed = element.textContent.trim();
    if (trimmed !== element.textContent) {
        setText(element, trimmed);
    }

    // Validate content
    validateElement(element);

    // Save to state if needed
    trigger(element, 'contentsaved', {
        value: element.textContent
    });
}

/**
 * Handles focus event
 * @param {HTMLElement} element - Editable element
 */
function handleFocus(element) {
    // Add focused class for styling
    addClass(element, 'editing');

    // Store current content for potential undo
    element.dataset.beforeEdit = element.textContent;
}

/**
 * Handles keydown events
 * @param {KeyboardEvent} e - Keyboard event
 * @param {HTMLElement} element - Editable element
 */
function handleKeydown(e, element) {
    // Escape key - cancel editing
    if (e.key === 'Escape') {
        e.preventDefault();
        cancelEdit(element);
        element.blur();
    }

    // Enter key behavior - depends on element type
    if (e.key === 'Enter') {
        // For single-line fields, prevent new line and blur
        if (!isMultilineElement(element)) {
            e.preventDefault();
            element.blur();
        }
    }

    // Ctrl/Cmd + Z for undo (browser default, but we can enhance)
    if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        // Let browser handle undo
        return;
    }
}

/**
 * Handles paste events with sanitization
 * @param {ClipboardEvent} e - Paste event
 * @param {HTMLElement} element - Editable element
 */
function handlePaste(e, element) {
    e.preventDefault();

    // Get plain text from clipboard
    const text = e.clipboardData.getData('text/plain');

    // For single-line elements, strip newlines
    const content = isMultilineElement(element)
        ? text
        : text.replace(/\n/g, ' ');

    // Insert text at cursor
    document.execCommand('insertText', false, content);

    // Sanitize after paste
    setTimeout(() => {
        sanitizeElement(element);
    }, 0);
}

/**
 * Sanitizes element content
 * @param {HTMLElement} element - Element to sanitize
 */
function sanitizeElement(element) {
    // Remove any injected HTML tags (except allowed ones)
    const allowedTags = ['br', 'strong', 'em', 'u'];

    // Get all child nodes
    const walker = document.createTreeWalker(
        element,
        NodeFilter.SHOW_ELEMENT,
        null,
        false
    );

    const nodesToRemove = [];
    let node;

    while (node = walker.nextNode()) {
        const tagName = node.tagName.toLowerCase();

        if (!allowedTags.includes(tagName)) {
            // Replace disallowed tags with their text content
            nodesToRemove.push(node);
        }

        // Remove dangerous attributes
        removeDangerousAttributes(node);
    }

    // Remove disallowed nodes
    nodesToRemove.forEach(node => {
        const textNode = document.createTextNode(node.textContent);
        node.parentNode.replaceChild(textNode, node);
    });

    // Remove inline styles
    element.removeAttribute('style');
}

/**
 * Removes dangerous attributes from element
 * @param {HTMLElement} element - Element to clean
 */
function removeDangerousAttributes(element) {
    const dangerousAttrs = [
        'onclick', 'onload', 'onerror', 'onmouseover',
        'style', 'class', 'id', 'data-*'
    ];

    dangerousAttrs.forEach(attr => {
        if (attr.endsWith('*')) {
            // Remove data attributes
            const prefix = attr.replace('*', '');
            Array.from(element.attributes).forEach(a => {
                if (a.name.startsWith(prefix)) {
                    element.removeAttribute(a.name);
                }
            });
        } else {
            element.removeAttribute(attr);
        }
    });
}

/**
 * Validates element content
 * @param {HTMLElement} element - Element to validate
 * @returns {boolean} Whether content is valid
 */
function validateElement(element) {
    const content = element.textContent.trim();

    // Check if empty (might be required field)
    if (content.length === 0) {
        const isRequired = hasClass(element, 'required');
        if (isRequired) {
            addClass(element, 'validation-error');
            return false;
        }
    }

    // Check maximum length
    const maxLength = element.dataset.maxLength;
    if (maxLength && content.length > parseInt(maxLength)) {
        addClass(element, 'validation-warning');
        console.warn(`Content exceeds maximum length of ${maxLength}`);
        return false;
    }

    // Remove error classes if valid
    removeClass(element, 'validation-error', 'validation-warning');
    return true;
}

/**
 * Cancels current edit and restores previous content
 * @param {HTMLElement} element - Element being edited
 */
function cancelEdit(element) {
    const beforeEdit = element.dataset.beforeEdit;

    if (beforeEdit !== undefined) {
        setText(element, beforeEdit);
        delete element.dataset.beforeEdit;
    }

    removeClass(element, 'editing');
}

/**
 * Checks if element should allow multiple lines
 * @param {HTMLElement} element - Element to check
 * @returns {boolean} Whether element is multiline
 */
function isMultilineElement(element) {
    // Lists and specific classes allow multiline
    return element.tagName === 'LI' ||
        element.tagName === 'P' ||
        hasClass(element, 'multiline') ||
        element.closest('ul, ol') !== null;
}

/**
 * Sets up mutation observer for dynamic content
 */
function setupMutationObserver() {
    const resumePreview = byId('resume-preview');
    if (!resumePreview) return;

    const observer = new MutationObserver((mutations) => {
        mutations.forEach(mutation => {
            mutation.addedNodes.forEach(node => {
                if (node.nodeType === Node.ELEMENT_NODE) {
                    // Check if node itself is editable
                    if (hasClass(node, 'editable') && getAttribute(node, 'contenteditable') === 'true') {
                        setupEditableElement(node);
                    }

                    // Check children
                    const editables = $$('.editable[contenteditable="true"]', node);
                    editables.forEach(el => setupEditableElement(el));
                }
            });
        });
    });

    observer.observe(resumePreview, {
        childList: true,
        subtree: true
    });
}

/**
 * Enables editing for an element
 * @param {HTMLElement} element - Element to enable editing
 */
function enableEditing(element) {
    if (!element) return;

    setAttributes(element, { contenteditable: 'true' });
    addClass(element, 'editable');
    setupEditableElement(element);
}

/**
 * Disables editing for an element
 * @param {HTMLElement} element - Element to disable editing
 */
function disableEditing(element) {
    if (!element) return;

    setAttributes(element, { contenteditable: 'false' });
    removeClass(element, 'editable', 'editing');
}

/**
 * Gets all editable content as structured data
 * @returns {Object} Structured content data
 */
function getEditableData() {
    return getEditableContent();
}

/**
 * Sets editable content from structured data
 * @param {Object} data - Structured content data
 */
function setEditableData(data) {
    setEditableContent(data);
}

/**
 * Adds a new editable item to a list
 * @param {HTMLElement} list - Parent list element
 * @param {string} template - HTML template for new item
 */
function addEditableItem(list, template) {
    if (!list) return null;

    const tempDiv = createElement('div');
    setHTML(tempDiv, template);

    const newItem = tempDiv.firstElementChild;
    if (!newItem) return null;

    // Set up editable elements in new item
    const editables = $$('.editable[contenteditable="true"]', newItem);
    editables.forEach(el => setupEditableElement(el));

    // Append to list
    list.appendChild(newItem);

    // Focus first editable element
    if (editables.length > 0) {
        editables[0].focus();
    }

    return newItem;
}

/**
 * Removes an editable item from a list
 * @param {HTMLElement} item - Item to remove
 */
function removeEditableItem(item) {
    if (!item) return;

    // Confirm removal
    if (confirm('Remove this item?')) {
        item.remove();
        checkAndWarnOverflow();
    }
}

/**
 * Formats selected text (bold, italic, underline)
 * @param {string} command - Format command ('bold', 'italic', 'underline')
 */
function formatText(command) {
    document.execCommand(command, false, null);
}

/**
 * Clears formatting from selected text
 */
function clearFormatting() {
    document.execCommand('removeFormat', false, null);
}

// Initialize on DOM ready
ready(() => {
    initializeEditInPlace();
    console.log('Edit in-place functionality initialized');
});

// Export functions
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeEditInPlace,
        setupEditableElement,
        enableEditing,
        disableEditing,
        getEditableData,
        setEditableData,
        addEditableItem,
        removeEditableItem,
        formatText,
        clearFormatting
    };
}

