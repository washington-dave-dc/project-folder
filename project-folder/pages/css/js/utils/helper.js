/* =========================================
   Performance Utilities
========================================= */

/**
 * Debounce function (used for search inputs)
 */
export function debounce(func, wait = 300) {
    let timeout;
    return function (...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
            func.apply(this, args);
        }, wait);
    };
}

/**
 * Throttle function (used for scroll events)
 */
export function throttle(func, limit = 300) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    };
}

/* =========================================
   Clipboard & ID Utilities
========================================= */

/**
 * Copy text to clipboard
 */
export async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (error) {
        console.error("Clipboard error:", error);
        return false;
    }
}

/**
 * Generate random ID
 */
export function generateId(length = 8) {
    return Math.random()
        .toString(36)
        .substring(2, length + 2);
}

/* =========================================
   Text & Price Utilities
========================================= */

/**
 * Truncate long text
 */
export function truncateText(text, maxLength = 100) {
    if (!text) return "";
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
}

/**
 * Calculate discount percentage
 */
export function calculateDiscount(originalPrice, salePrice) {
    if (!originalPrice || !salePrice) return 0;

    const discount =
        ((originalPrice - salePrice) / originalPrice) * 100;

    return Math.round(discount);
}

/**
 * Format phone number
 */
export function formatPhoneNumber(phone) {
    if (!phone) return "";

    const cleaned = phone.replace(/\D/g, "");
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);

    if (match) {
        return `(${match[1]}) ${match[2]}-${match[3]}`;
    }

    return phone;
}