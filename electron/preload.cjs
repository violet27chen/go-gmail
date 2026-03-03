// Preload script runs in a privileged context before the renderer.
// We expose nothing extra since we only use browser APIs (fetch, localStorage).
// contextIsolation is enabled, so this is the correct secure approach.
window.addEventListener('DOMContentLoaded', () => {
    // No custom APIs needed.
});
