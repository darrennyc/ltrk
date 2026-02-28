import { subscribe, emit } from './core/events.js';
import { setConfig, getConfig } from './core/config.js';
import { prepareDownload, finalize } from './modules/loader.js';
import { attachButtonListeners } from './modules/loader.js';
import { sendPostback } from './modules/postback.js';
import { sendFbPixel } from './modules/pixel.fb.js';

/**
 * Factory that creates a Captcha instance wired to a specific UI implementation.
 *
 * Usage:
 *   const Captcha = createCaptcha(CloudCaptchaUI);
 *   window.Captcha = Captcha;
 *
 *   Captcha.init({ proxyEndpoint: '...', verifyEndpoint: '...' });
 *   Captcha.subscribe('check-success', data => console.log(data));
 */
export function createCaptcha(CaptchaUIClass) {
    const captchaUI = new CaptchaUIClass();

    // Fire PageView pixel on init
    subscribe('action-init-success', () => {
        sendFbPixel('PageView');
    });

    async function onVerified() {
        emit('check-success', {});
        try {
            var result = await prepareDownload();
            emit('prepare-download-success', result);

            // Wait for postback & pixel before redirect
            await Promise.allSettled([
                sendPostback(),
                sendFbPixel('Lead')
            ]);

            emit('captcha-closed', {});
            finalize(result);
        } catch (e) {
            emit('prepare-download-error', { error: e.message });
            emit('check-error', { error: e.message });
            captchaUI.reset();
            throw e;
        }
    }

    function openCaptcha() {
        captchaUI.show(onVerified);
        emit('captcha-opened', {});
    }

    function init(userConfig) {
        setConfig(userConfig);
        const config = getConfig();

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                attachButtonListeners(config.actionSelector, openCaptcha);
            });
        } else {
            attachButtonListeners(config.actionSelector, openCaptcha);
        }
    }

    return {
        init,
        subscribe,
        start: openCaptcha
    };
}
