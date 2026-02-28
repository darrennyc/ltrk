import { CSS } from './styles.js';
import { buildModalHTML } from './template.js';
import { applyTheme } from '../../core/theme.js';

export class MathCaptchaUI {
    constructor() {
        this.modal = null;
        this.questionEl = null;
        this.answerInput = null;
        this.submitButton = null;
        this.errorMessage = null;
        this.styleInjected = false;
        this.isSubmitting = false;
        this.currentAnswer = null;
        this.onVerified = null;
    }

    _injectCSS() {
        if (this.styleInjected) return;
        const s = document.createElement('style');
        s.textContent = CSS;
        document.head.appendChild(s);
        this.styleInjected = true;
    }

    _createModal() {
        if (document.getElementById('mc-captcha')) return;

        const overlay = document.createElement('div');
        overlay.className = 'mc-overlay';
        overlay.id = 'mc-captcha';
        overlay.setAttribute('aria-hidden', 'true');
        overlay.innerHTML = buildModalHTML();
        document.body.appendChild(overlay);

        this.modal = overlay;
        this.questionEl = document.getElementById('mc-question');
        this.answerInput = document.getElementById('mc-answer');
        this.submitButton = document.getElementById('mc-submit');
        this.errorMessage = document.getElementById('mc-error');

        this.submitButton.addEventListener('click', () => this._verify());
        this.answerInput.addEventListener('keydown', e => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this._verify();
            }
        });

        this.modal.addEventListener('click', e => {
            if (e.target === this.modal) this.close();
        });

        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') this.close();
        });
    }

    _generateChallenge() {
        if (!this.questionEl) return;
        const first = Math.floor(Math.random() * 9) + 1;
        const second = Math.floor(Math.random() * 9) + 1;
        const useSubtraction = Math.random() > 0.6;

        let left = first, right = second, ops = '+';
        if (useSubtraction) {
            ops = '-';
            if (right > left) { const tmp = left; left = right; right = tmp; }
            this.currentAnswer = left - right;
        } else {
            this.currentAnswer = left + right;
        }
        this.questionEl.textContent = `${left} ${ops} ${right} = ?`;
    }

    async _verify() {
        if (this.isSubmitting) return;

        const rawValue = this.answerInput.value.trim();
        if (rawValue === '') {
            this._showError('Enter a number to continue.');
            return;
        }

        const numericValue = Number(rawValue);
        if (!Number.isFinite(numericValue)) {
            this._showError('Digits only, please.');
            this.answerInput.value = '';
            return;
        }

        if (numericValue !== this.currentAnswer) {
            this._showError('Incorrect answer. Try again.');
            this.answerInput.value = '';
            this._generateChallenge();
            return;
        }

        this.isSubmitting = true;
        this.submitButton.disabled = true;
        this.submitButton.textContent = 'Verifying...';
        this.errorMessage.classList.remove('show');

        try {
            await this.onVerified();
            this.close();
        } catch (e) {
            this.reset();
        }
    }

    _showError(msg) {
        this.errorMessage.textContent = msg;
        this.errorMessage.classList.add('show');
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
        this.submitButton.disabled = false;
        this.submitButton.textContent = 'Verify & Download';
        this.answerInput.value = '';
        this.isSubmitting = false;
        this._generateChallenge();
        setTimeout(() => this.answerInput.focus(), 50);
    }

    close() {
        if (!this.modal) return;
        this.modal.classList.remove('active');
        this.modal.setAttribute('aria-hidden', 'true');
        this.isSubmitting = false;
    }

    reset() {
        this.errorMessage.textContent = 'Download failed. Please try again.';
        this.errorMessage.classList.add('show');
        this.submitButton.disabled = false;
        this.submitButton.textContent = 'Verify & Download';
        this.isSubmitting = false;
        this._generateChallenge();
    }
}
