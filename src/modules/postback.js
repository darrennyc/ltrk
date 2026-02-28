import { getConfig } from '../core/config.js';
import { emit } from '../core/events.js';

export async function sendPostback() {
    const config = getConfig();
    const host = window.location.origin;

    try {
        await fetch(
            `${host}/${config.postbackToken}/postback?subid=${encodeURIComponent(config.subId)}&status=lead`,
            { method: 'GET' }
        );
        emit('postback-success', {});
    } catch (e) {
        emit('postback-error', { error: e.message });
    }
}
