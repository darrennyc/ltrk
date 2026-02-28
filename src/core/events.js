/**
 * Simple pub/sub event bus.
 *
 * Supported events:
 *   postback-success, postback-error,
 *   check-success, check-error,
 *   pixel-success, pixel-error,
 *   prepare-download-success, prepare-download-error,
 *   captcha-opened, captcha-closed,
 *   action-init-success
 */

const listeners = {};

export function subscribe(event, callback) {
    if (!listeners[event]) listeners[event] = [];
    listeners[event].push(callback);
}

export function emit(event, data) {
    if (!listeners[event]) return;
    listeners[event].forEach(cb => {
        try {
            cb(data);
        } catch (e) {
            console.error(`[Captcha] event handler error [${event}]:`, e);
        }
    });
}
