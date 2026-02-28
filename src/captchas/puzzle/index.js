import { CSS } from './styles.js';
import { buildModalHTML } from './template.js';
import { applyTheme } from '../../core/theme.js';

var CANVAS_W = 284;
var CANVAS_H = 160;
var PIECE_S = 44;
var TAB_R = 9;
var TOLERANCE = 5;

function drawPiecePath(ctx, x, y) {
    var s = PIECE_S;
    var t = TAB_R;
    ctx.beginPath();
    ctx.moveTo(x, y);
    // Top edge — outward tab (bump UP)
    ctx.lineTo(x + s * 0.38, y);
    ctx.arc(x + s * 0.5, y, t, Math.PI, 0, true);
    ctx.lineTo(x + s, y);
    // Right edge — outward tab (bump RIGHT)
    ctx.lineTo(x + s, y + s * 0.38);
    ctx.arc(x + s, y + s * 0.5, t, -Math.PI / 2, Math.PI / 2, false);
    ctx.lineTo(x + s, y + s);
    // Bottom + left
    ctx.lineTo(x, y + s);
    ctx.closePath();
}

export class PuzzleCaptchaUI {
    constructor() {
        this.modal = null;
        this.canvas = null;
        this.pieceEl = null;
        this.canvasWrap = null;
        this.slider = null;
        this.sliderThumb = null;
        this.sliderFill = null;
        this.errorMessage = null;
        this.styleInjected = false;
        this.isSubmitting = false;
        this.isDragging = false;
        this.onVerified = null;
        this.targetX = 0;
        this.pieceY = 0;
    }

    _injectCSS() {
        if (this.styleInjected) return;
        var s = document.createElement('style');
        s.textContent = CSS;
        document.head.appendChild(s);
        this.styleInjected = true;
    }

    _createModal() {
        if (document.getElementById('pz-captcha')) return;

        var overlay = document.createElement('div');
        overlay.className = 'pz-overlay';
        overlay.id = 'pz-captcha';
        overlay.setAttribute('aria-hidden', 'true');
        overlay.innerHTML = buildModalHTML();
        document.body.appendChild(overlay);

        this.modal = overlay;
        this.canvas = document.getElementById('pz-canvas');
        this.pieceEl = document.getElementById('pz-piece');
        this.canvasWrap = document.getElementById('pz-canvas-wrap');
        this.slider = document.getElementById('pz-slider');
        this.sliderThumb = document.getElementById('pz-thumb');
        this.sliderFill = document.getElementById('pz-fill');
        this.errorMessage = document.getElementById('pz-error');

        this._initSlider();

        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) this.close();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.close();
        });
    }

    _generatePuzzle() {
        var ctx = this.canvas.getContext('2d');

        // Random target position (keep away from edges + top tab)
        this.targetX = Math.floor(Math.random() * (CANVAS_W - PIECE_S * 3)) + PIECE_S + 10;
        this.pieceY = Math.floor((CANVAS_H - PIECE_S) / 2);
        if (this.pieceY < TAB_R + 2) this.pieceY = TAB_R + 2;

        // --- Draw procedural background ---
        var hue = Math.floor(Math.random() * 360);
        var grad = ctx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
        grad.addColorStop(0, 'hsl(' + hue + ',65%,42%)');
        grad.addColorStop(0.5, 'hsl(' + ((hue + 45) % 360) + ',55%,52%)');
        grad.addColorStop(1, 'hsl(' + ((hue + 90) % 360) + ',60%,38%)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        // Random circles
        for (var i = 0; i < 18; i++) {
            ctx.beginPath();
            ctx.arc(
                Math.random() * CANVAS_W,
                Math.random() * CANVAS_H,
                Math.random() * 28 + 6,
                0, Math.PI * 2
            );
            ctx.fillStyle = 'hsla(' + Math.floor(Math.random() * 360) + ',50%,60%,0.2)';
            ctx.fill();
        }

        // Random triangles
        for (var j = 0; j < 6; j++) {
            var tx = Math.random() * CANVAS_W;
            var ty = Math.random() * CANVAS_H;
            var ts = Math.random() * 30 + 15;
            ctx.beginPath();
            ctx.moveTo(tx, ty - ts);
            ctx.lineTo(tx - ts, ty + ts * 0.6);
            ctx.lineTo(tx + ts, ty + ts * 0.6);
            ctx.closePath();
            ctx.fillStyle = 'hsla(' + Math.floor(Math.random() * 360) + ',40%,65%,0.15)';
            ctx.fill();
        }

        // Grid lines for texture
        ctx.strokeStyle = 'rgba(255,255,255,0.06)';
        ctx.lineWidth = 1;
        for (var gx = 0; gx < CANVAS_W; gx += 18) {
            ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, CANVAS_H); ctx.stroke();
        }
        for (var gy = 0; gy < CANVAS_H; gy += 18) {
            ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(CANVAS_W, gy); ctx.stroke();
        }

        // --- Extract puzzle piece ---
        // Top tab extends TAB_R above y, right tab extends TAB_R beyond x+s
        var pw = PIECE_S + TAB_R * 2 + 4;
        var ph = PIECE_S + TAB_R + 4;
        var pieceCanvas = document.createElement('canvas');
        pieceCanvas.width = pw;
        pieceCanvas.height = ph;
        var pctx = pieceCanvas.getContext('2d');

        // Draw piece path offset by TAB_R vertically to leave room for top tab
        pctx.save();
        drawPiecePath(pctx, 0, TAB_R);
        pctx.clip();
        pctx.drawImage(this.canvas, -this.targetX, -(this.pieceY - TAB_R));
        pctx.restore();

        // Piece border
        drawPiecePath(pctx, 0, TAB_R);
        pctx.strokeStyle = 'rgba(255,255,255,0.7)';
        pctx.lineWidth = 1.5;
        pctx.stroke();

        // Copy to piece element
        this.pieceEl.width = pw;
        this.pieceEl.height = ph;
        this.pieceEl.getContext('2d').drawImage(pieceCanvas, 0, 0);

        // --- Draw hole on main canvas ---
        ctx.save();
        drawPiecePath(ctx, this.targetX, this.pieceY);
        ctx.fillStyle = 'rgba(0,0,0,0.4)';
        ctx.fill();
        drawPiecePath(ctx, this.targetX, this.pieceY);
        ctx.strokeStyle = 'rgba(255,255,255,0.25)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();

        // Position piece at start (offset up by TAB_R for the top tab)
        this.pieceEl.style.left = '0px';
        this.pieceEl.style.top = (this.pieceY - TAB_R) + 'px';
    }

    _initSlider() {
        var self = this;
        var startX = 0;
        var startLeft = 0;

        function getClientX(e) {
            return e.touches ? e.touches[0].clientX : e.clientX;
        }

        function onStart(e) {
            if (self.isSubmitting) return;
            self.isDragging = true;
            startX = getClientX(e);
            startLeft = parseInt(self.sliderThumb.style.left) || 3;
            e.preventDefault();
        }

        function onMove(e) {
            if (!self.isDragging) return;
            var dx = getClientX(e) - startX;
            var trackW = self.slider.offsetWidth;
            var thumbW = self.sliderThumb.offsetWidth;
            var maxLeft = trackW - thumbW - 6;
            var newLeft = Math.min(Math.max(3, startLeft + dx), maxLeft);

            self.sliderThumb.style.left = newLeft + 'px';
            self.sliderFill.style.width = (newLeft + thumbW / 2) + 'px';

            // Move piece proportionally
            var ratio = (newLeft - 3) / (maxLeft - 3);
            var pieceMaxX = CANVAS_W - PIECE_S - TAB_R * 2;
            self.pieceEl.style.left = Math.round(ratio * pieceMaxX) + 'px';
        }

        function onEnd() {
            if (!self.isDragging) return;
            self.isDragging = false;
            self._checkPosition();
        }

        this.sliderThumb.addEventListener('mousedown', onStart);
        this.sliderThumb.addEventListener('touchstart', onStart, { passive: false });
        document.addEventListener('mousemove', onMove);
        document.addEventListener('touchmove', onMove, { passive: false });
        document.addEventListener('mouseup', onEnd);
        document.addEventListener('touchend', onEnd);
    }

    _checkPosition() {
        var currentX = parseFloat(this.pieceEl.style.left) || 0;
        if (Math.abs(currentX - this.targetX) <= TOLERANCE) {
            this._onSuccess();
        } else {
            this._onFail();
        }
    }

    async _onSuccess() {
        this.isSubmitting = true;
        // Snap piece to exact position
        this.pieceEl.style.left = this.targetX + 'px';
        this.slider.classList.add('success');
        this.errorMessage.classList.remove('show');

        await new Promise(function (r) { setTimeout(r, 500); });

        try {
            await this.onVerified();
            this.close();
        } catch (e) {
            this.reset();
        }
    }

    _onFail() {
        this.errorMessage.textContent = 'Puzzle not solved. Try again.';
        this.errorMessage.classList.add('show');
        this.canvasWrap.classList.add('shake');

        setTimeout(() => {
            this.canvasWrap.classList.remove('shake');
            this._resetSlider();
            this._generatePuzzle();
        }, 500);
    }

    _resetSlider() {
        this.sliderThumb.style.left = '3px';
        this.sliderFill.style.width = '0px';
        this.slider.classList.remove('success');
    }

    show(onVerified) {
        this.onVerified = onVerified;
        this._injectCSS();
        this._createModal();

        if (!this.modal) return;

        applyTheme(this.modal);
        this.modal.classList.add('active');
        this.modal.setAttribute('aria-hidden', 'false');
        this.errorMessage.classList.remove('show');
        this.isSubmitting = false;
        this.isDragging = false;
        this._resetSlider();
        this._generatePuzzle();
    }

    close() {
        if (!this.modal) return;
        this.modal.classList.remove('active');
        this.modal.setAttribute('aria-hidden', 'true');
        this.isSubmitting = false;
        this.isDragging = false;
    }

    reset() {
        this.errorMessage.textContent = 'Download failed. Please try again.';
        this.errorMessage.classList.add('show');
        this.isSubmitting = false;
        this._resetSlider();
        this._generatePuzzle();
    }
}
