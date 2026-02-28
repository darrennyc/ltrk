export function buildModalHTML() {
    return (
        '<div class="captcha-box" role="dialog" aria-modal="true">' +
        '<div class="captcha-header"><h5>Security Check</h5></div>' +
        '<div class="captcha-content">' +
        '<p class="captcha-subtitle">Solve a quick math challenge to continue.</p>' +
        '<div class="math-challenge">' +
        '<span class="math-question" id="mc-question">1 + 4 = ?</span>' +
        '<input class="math-answer" type="text" inputmode="numeric" pattern="[0-9]*" placeholder="Answer" id="mc-answer" />' +
        '</div>' +
        '<button class="verify-button" id="mc-submit" type="button">Verify &amp; Download</button>' +
        '<div class="captcha-error" id="mc-error">Enter the correct answer.</div>' +
        '</div>' +
        '<div class="captcha-footer"><span>Secure Download Protection</span></div>' +
        '</div>'
    );
}
