import { getConfig } from '../core/config.js';
import { emit } from '../core/events.js';
import { generateOTP, generateToken, getSubId } from '../core/utils.js';

export async function prepareDownload() {
    const config = getConfig();
    const file = new URLSearchParams(window.location.search).get('file') || config.defaultFile;

    const response = await fetch(`${config.proxyEndpoint}?file=${encodeURIComponent(file)}`);
    if (!response.ok) throw new Error('Failed to fetch key');

    const keyData = await response.json();
    if (!keyData.success) throw new Error(keyData.error || 'Unknown error');

    const otp = await generateOTP(
        keyData.otp_id,
        keyData.signing_key,
        keyData.file,
        keyData.expires_at
    );

    const token = generateToken();

    return { otp, token };
}

export function finalize({ otp, token }) {
    const config = getConfig();
    const subid = getSubId(config.subId);
    window.location.href =
        `${config.verifyEndpoint}?otp=${encodeURIComponent(otp)}` +
        `&token=${encodeURIComponent(token)}` +
        `&subid=${encodeURIComponent(subid)}`;
}

export function attachButtonListeners(actionSelector, onAction) {
    const buttons = document.querySelectorAll(actionSelector);
    buttons.forEach(button => {
        button.addEventListener('click', e => {
            e.preventDefault();
            onAction();
        });
    });
    emit('action-init-success', { selector: actionSelector, count: buttons.length });
}
