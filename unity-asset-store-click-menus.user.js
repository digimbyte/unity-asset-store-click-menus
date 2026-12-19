// ==UserScript==
// @name         Unity Asset Store – Click to open menus
// @namespace    local.unity-asset-store
// @version      1.0.1
// @description  Highlight category labels on hover and open their panels only on click.
// @match        https://assetstore.unity.com/*
// @run-at       document-end
// @grant        none
// ==/UserScript==

(() => {
    'use strict';

    const item = 'header nav > ul > li[data-nav-id]';
    const label = `${item} > [role="presentation"] > div:first-child > a`;

    const style = document.createElement('style');
    style.textContent = `
        ${label}:hover {
            background-color: #282828 !important;
            color: #66baff !important;
        }
    `;
    document.head.appendChild(style);

    // Unity delegates mouseover to the list. CSS hover still works.
    document.addEventListener('mouseover', event => {
        if (event.target.closest(item)) event.stopPropagation();
    }, true);

    document.addEventListener('click', event => {
        if (event.button !== 0 || event.ctrlKey || event.metaKey ||
            event.shiftKey || event.altKey) return;

        const link = event.target.closest(label);
        const toggle = link?.nextElementSibling;
        if (!toggle?.matches('button[aria-controls][aria-expanded]')) return;

        event.preventDefault();
        event.stopPropagation();
        // Keeping focus inside the item lets Unity handle Escape and outside clicks.
        link.focus({ preventScroll: true });
        toggle.click();
    }, true);
})();
