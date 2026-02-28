const CF_SVG =
    '<svg class="cf-logo-icon" viewBox="0 0 78 32" xmlns="http://www.w3.org/2000/svg">' +
    '<path d="M55.9 16.6l-.3-1.4c-.3-1.1-.9-2.1-2.2-2.3-.2 0-.3-.1-.5-.1H31.6c-.2 0-.3.1-.4.2-.1.1-.1.3-.1.4.1.3.2.5.5.6h21c1 .1 1.9.8 2.3 1.7.3.7.3 1.5.1 2.2 0 .1 0 .2.1.3.1.1.2.1.3.1 2.5-.3 4.3-2.3 4.5-4.7 0-.1-.1-.2-.2-.3-.3-.1-.5-.2-.7-.2 0 0 0-.1 0-.1-.4-4.4-4.1-7.8-8.6-7.8-3.3 0-6.2 1.8-7.7 4.6-.7-.5-1.5-.8-2.4-.8-2.3 0-4.1 1.9-4.1 4.1 0 .4.1.8.2 1.2-3.3.1-5.9 2.7-6 6 0 .1 0 .2.1.3.1.1.2.1.3.1h24.6c.2 0 .4-.1.5-.3.1-.3.2-.6.2-1l.1-.7z" fill="#f6821f"/>' +
    '<path d="M58.5 12.2h-.2c-.2 0-.3.1-.4.3l-.3 1.4-.1.8c-.1.4-.1.7-.2 1 0 .1.1.2.1.3.1.1.2.1.3.1 1.4-.1 2.7.5 3.5 1.6.4.5.6 1.1.7 1.7 0 .2.2.3.4.3h2.3c.1 0 .2-.1.3-.1.1-.1.1-.2.1-.3-.3-3.3-3.2-5.9-6.5-6.1z" fill="#fad83d"/>' +
    '</svg>';

function rightBlock() {
    return (
        '<div class="cf-right"><div class="cf-logo">' + CF_SVG +
        '<span class="cf-logo-text">CLOUDFLARE</span></div>' +
        '<div class="cf-links">' +
        '<a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Privacy</a>' +
        '<span>&middot;</span>' +
        '<a href="https://www.cloudflare.com/website-terms/" target="_blank" rel="noopener">Help</a>' +
        '</div></div>'
    );
}

export function buildModalHTML() {
    return (
        '<div class="cf-turnstile-container" role="dialog" aria-modal="true">' +
        '<div class="cf-widget">' +

        '<div class="cf-main-row" id="cdl-verify-row">' +
        '<div class="cf-left">' +
        '<div class="cf-checkbox-wrap" id="cdl-checkbox" tabindex="0" role="checkbox" aria-checked="false">' +
        '<div class="cf-checkbox-inner">' +
        '<svg class="cf-check-icon" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>' +
        '<div class="cf-spin"></div>' +
        '</div></div>' +
        '<label class="cf-text" id="cdl-text">Verify you are human</label>' +
        '</div>' + rightBlock() + '</div>' +

        '<div class="cf-main-row cf-success-row" id="cdl-success-row">' +
        '<div class="cf-left">' +
        '<div class="cf-success-check"><svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg></div>' +
        '<span class="cf-success-text">Success!</span>' +
        '</div>' + rightBlock() + '</div>' +

        '</div></div>'
    );
}
