import { CSS } from './styles.js';
import { buildModalHTML } from './template.js';
import { applyTheme } from '../../core/theme.js';

export class CloudCaptchaUI {
    constructor() {
        this.modal = null;
        this.checkboxEl = null;
        this.successRow = null;
        this.verifyRow = null;
        this.styleInjected = false;
        this.isSubmitting = false;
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
        if (document.getElementById('cdl-captcha')) return;

        const overlay = document.createElement('div');
        overlay.className = 'cdl-overlay';
        overlay.id = 'cdl-captcha';
        overlay.setAttribute('aria-hidden', 'true');
        overlay.innerHTML = buildModalHTML();
        document.body.appendChild(overlay);

        this.modal = overlay;
        this.checkboxEl = document.getElementById('cdl-checkbox');
        this.verifyRow = document.getElementById('cdl-verify-row');
        this.successRow = document.getElementById('cdl-success-row');

        this.checkboxEl.addEventListener('click', () => this._onCheckboxClick());
        this.checkboxEl.addEventListener('keydown', e => {
            if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                this._onCheckboxClick();
            }
        });

        this.modal.addEventListener('click', e => {
            if (e.target === this.modal) this.close();
        });

        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') this.close();
        });
    }

    _onCheckboxClick() {
        if (!this.checkboxEl) return;
        if (this.checkboxEl.classList.contains('checking')) return;
        if (this.checkboxEl.classList.contains('checked')) return;
        if (this.isSubmitting) return;

        this.isSubmitting = true;
        this.checkboxEl.classList.add('checking');

        setTimeout(() => {
            this.checkboxEl.classList.remove('checking');
            this.checkboxEl.classList.add('checked');
            this.checkboxEl.setAttribute('aria-checked', 'true');
            this.verifyRow.style.display = 'none';
            this.successRow.classList.add('active');

            setTimeout(async () => {
                try {
                    await this.onVerified();
                    this.close();
                } catch (e) {
                    this.reset();
                }
            }, 600);
        }, 1200);
    }

    show(onVerified) {
        this.onVerified = onVerified;
        this._injectCSS();
        this._createModal();

        if (!this.modal || !this.checkboxEl) return;

        applyTheme(this.modal);
        this.modal.classList.add('active');
        this.modal.setAttribute('aria-hidden', 'false');
        this.checkboxEl.classList.remove('checking', 'checked');
        this.checkboxEl.setAttribute('aria-checked', 'false');
        this.verifyRow.style.display = '';
        this.successRow.classList.remove('active');
        this.isSubmitting = false;
    }

    close() {
        if (!this.modal) return;
        this.modal.classList.remove('active');
        this.modal.setAttribute('aria-hidden', 'true');
        if (this.checkboxEl) {
            this.checkboxEl.classList.remove('checking', 'checked');
        }
        this.isSubmitting = false;
    }

    reset() {
        if (this.verifyRow) this.verifyRow.style.display = '';
        if (this.successRow) this.successRow.classList.remove('active');
        if (this.checkboxEl) {
            this.checkboxEl.classList.remove('checked', 'checking');
            this.checkboxEl.setAttribute('aria-checked', 'false');
        }
        this.isSubmitting = false;
    }
}
