export function buildModalHTML() {
    return (
        '<div class="puzzle-box" role="dialog" aria-modal="true">' +
        '<div class="puzzle-header"><h5>Security Check</h5></div>' +
        '<div class="puzzle-body">' +
        '<div class="puzzle-canvas-wrap" id="pz-canvas-wrap">' +
        '<canvas id="pz-canvas" width="284" height="160"></canvas>' +
        '<canvas id="pz-piece" class="puzzle-piece"></canvas>' +
        '</div>' +
        '<div class="puzzle-slider" id="pz-slider">' +
        '<div class="puzzle-slider-fill" id="pz-fill"></div>' +
        '<div class="puzzle-slider-thumb" id="pz-thumb">' +
        '<svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>' +
        '</div>' +
        '</div>' +
        '<p class="puzzle-hint">Drag to complete the puzzle</p>' +
        '<div class="puzzle-error" id="pz-error"></div>' +
        '</div>' +
        '<div class="puzzle-footer"><span>Secure Download Protection</span></div>' +
        '</div>'
    );
}
