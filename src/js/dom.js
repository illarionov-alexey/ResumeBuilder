/**
 * DOM Utility Module
 * 
 * Provides DOM query helpers and utility functions.
 * Pure functions where possible for testability.
 */

/**
 * Query selector wrapper with error handling
 * @param {string} selector - CSS selector
 * @param {HTMLElement} context - Context element (defaults to document)
 * @returns {HTMLElement|null} Found element or null
 */
function $(selector, context = document) {
    try {
        return context.querySelector(selector);
    } catch (e) {
        console.error(`Invalid selector: ${selector}`, e);
        return null;
    }
}

/**
 * Query selector all wrapper with error handling
 * @param {string} selector - CSS selector
 * @param {HTMLElement} context - Context element (defaults to document)
 * @returns {NodeList} NodeList of found elements (empty if none)
 */
function $$(selector, context = document) {
    try {
        return context.querySelectorAll(selector);
    } catch (e) {
        console.error(`Invalid selector: ${selector}`, e);
        return [];
    }
}

/**
 * Gets element by ID
 * @param {string} id - Element ID
 * @returns {HTMLElement|null} Found element or null
 */
function byId(id) {
    return document.getElementById(id);
}

/**
 * Creates an element with optional attributes and children
 * @param {string} tag - HTML tag name
 * @param {Object} attrs - Attributes to set (optional)
 * @param {Array|string|HTMLElement} children - Children to append (optional)
 * @returns {HTMLElement} Created element
 */
function createElement(tag, attrs = {}, children = []) {
    const element = document.createElement(tag);

    // Set attributes
    for (const [key, value] of Object.entries(attrs)) {
        if (key === 'className') {
            element.className = value;
        } else if (key === 'dataset') {
            for (const [dataKey, dataValue] of Object.entries(value)) {
                element.dataset[dataKey] = dataValue;
            }
        } else if (key.startsWith('on') && typeof value === 'function') {
            const event = key.substring(2).toLowerCase();
            element.addEventListener(event, value);
        } else {
            element.setAttribute(key, value);
        }
    }

    // Append children
    const childArray = Array.isArray(children) ? children : [children];
    for (const child of childArray) {
        if (typeof child === 'string') {
            element.appendChild(document.createTextNode(child));
        } else if (child instanceof HTMLElement) {
            element.appendChild(child);
        }
    }

    return element;
}

/**
 * Adds class(es) to element
 * @param {HTMLElement} element - Target element
 * @param {...string} classNames - Class names to add
 */
function addClass(element, ...classNames) {
    if (element && element.classList) {
        element.classList.add(...classNames);
    }
}

/**
 * Removes class(es) from element
 * @param {HTMLElement} element - Target element
 * @param {...string} classNames - Class names to remove
 */
function removeClass(element, ...classNames) {
    if (element && element.classList) {
        element.classList.remove(...classNames);
    }
}

/**
 * Toggles class on element
 * @param {HTMLElement} element - Target element
 * @param {string} className - Class name to toggle
 * @param {boolean} force - Force add (true) or remove (false)
 * @returns {boolean} Whether class is present after toggle
 */
function toggleClass(element, className, force) {
    if (element && element.classList) {
        return element.classList.toggle(className, force);
    }
    return false;
}

/**
 * Checks if element has class
 * @param {HTMLElement} element - Target element
 * @param {string} className - Class name to check
 * @returns {boolean} Whether element has class
 */
function hasClass(element, className) {
    return element && element.classList && element.classList.contains(className);
}

/**
 * Sets multiple attributes on element
 * @param {HTMLElement} element - Target element
 * @param {Object} attrs - Attributes to set
 */
function setAttributes(element, attrs) {
    if (!element) return;

    for (const [key, value] of Object.entries(attrs)) {
        if (value === null || value === undefined) {
            element.removeAttribute(key);
        } else {
            element.setAttribute(key, value);
        }
    }
}

/**
 * Gets element's attribute value
 * @param {HTMLElement} element - Target element
 * @param {string} attr - Attribute name
 * @returns {string|null} Attribute value or null
 */
function getAttribute(element, attr) {
    return element ? element.getAttribute(attr) : null;
}

/**
 * Shows element (removes hidden attribute)
 * @param {HTMLElement} element - Target element
 */
function show(element) {
    if (element) {
        element.hidden = false;
        element.removeAttribute('hidden');
    }
}

/**
 * Hides element (adds hidden attribute)
 * @param {HTMLElement} element - Target element
 */
function hide(element) {
    if (element) {
        element.hidden = true;
        element.setAttribute('hidden', '');
    }
}

/**
 * Checks if element is visible
 * @param {HTMLElement} element - Target element
 * @returns {boolean} Whether element is visible
 */
function isVisible(element) {
    if (!element) return false;
    return !element.hidden && element.offsetParent !== null;
}

/**
 * Removes all children from element
 * @param {HTMLElement} element - Target element
 */
function empty(element) {
    if (element) {
        while (element.firstChild) {
            element.removeChild(element.firstChild);
        }
    }
}

/**
 * Sets text content of element
 * @param {HTMLElement} element - Target element
 * @param {string} text - Text content
 */
function setText(element, text) {
    if (element) {
        element.textContent = text;
    }
}

/**
 * Sets HTML content of element (use with caution)
 * @param {HTMLElement} element - Target element
 * @param {string} html - HTML content
 */
function setHTML(element, html) {
    if (element) {
        element.innerHTML = html;
    }
}

/**
 * Gets closest ancestor matching selector
 * @param {HTMLElement} element - Starting element
 * @param {string} selector - CSS selector
 * @returns {HTMLElement|null} Closest matching ancestor or null
 */
function closest(element, selector) {
    return element ? element.closest(selector) : null;
}

/**
 * Delegates event handling
 * @param {HTMLElement} parent - Parent element
 * @param {string} eventType - Event type (e.g., 'click')
 * @param {string} selector - CSS selector for target elements
 * @param {Function} handler - Event handler
 */
function delegate(parent, eventType, selector, handler) {
    if (!parent) return;

    parent.addEventListener(eventType, (event) => {
        const target = event.target.closest(selector);
        if (target && parent.contains(target)) {
            handler.call(target, event);
        }
    });
}

/**
 * Adds event listener with cleanup
 * @param {HTMLElement} element - Target element
 * @param {string} eventType - Event type
 * @param {Function} handler - Event handler
 * @param {Object} options - Event listener options
 * @returns {Function} Cleanup function
 */
function on(element, eventType, handler, options = {}) {
    if (!element) return () => { };

    element.addEventListener(eventType, handler, options);

    return () => {
        element.removeEventListener(eventType, handler, options);
    };
}

/**
 * Removes event listener
 * @param {HTMLElement} element - Target element
 * @param {string} eventType - Event type
 * @param {Function} handler - Event handler
 */
function off(element, eventType, handler) {
    if (element) {
        element.removeEventListener(eventType, handler);
    }
}

/**
 * Triggers custom event
 * @param {HTMLElement} element - Target element
 * @param {string} eventType - Event type
 * @param {*} detail - Event detail data
 */
function trigger(element, eventType, detail = null) {
    if (!element) return;

    const event = new CustomEvent(eventType, {
        bubbles: true,
        cancelable: true,
        detail
    });

    element.dispatchEvent(event);
}

/**
 * Gets form data as object
 * @param {HTMLFormElement} form - Form element
 * @returns {Object} Form data as key-value pairs
 */
function getFormData(form) {
    if (!form) return {};

    const formData = new FormData(form);
    const data = {};

    for (const [key, value] of formData.entries()) {
        data[key] = value;
    }

    return data;
}

/**
 * Sets CSS custom property (variable)
 * @param {string} property - Property name (with or without --)
 * @param {string} value - Property value
 * @param {HTMLElement} element - Target element (defaults to :root)
 */
function setCSSVariable(property, value, element = document.documentElement) {
    const prop = property.startsWith('--') ? property : `--${property}`;
    element.style.setProperty(prop, value);
}

/**
 * Gets CSS custom property value
 * @param {string} property - Property name (with or without --)
 * @param {HTMLElement} element - Target element (defaults to :root)
 * @returns {string} Property value
 */
function getCSSVariable(property, element = document.documentElement) {
    const prop = property.startsWith('--') ? property : `--${property}`;
    return getComputedStyle(element).getPropertyValue(prop).trim();
}

/**
 * Debounces a function
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(func, delay = 300) {
    let timeoutId;

    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

/**
 * Throttles a function
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} Throttled function
 */
function throttle(func, limit = 300) {
    let inThrottle;

    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Waits for DOM to be ready
 * @param {Function} callback - Callback function
 */
function ready(callback) {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', callback);
    } else {
        callback();
    }
}

// Export functions
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        $, $$, byId, createElement, addClass, removeClass, toggleClass, hasClass,
        setAttributes, getAttribute, show, hide, isVisible, empty, setText, setHTML,
        closest, delegate, on, off, trigger, getFormData, setCSSVariable, getCSSVariable,
        debounce, throttle, ready
    };
}

