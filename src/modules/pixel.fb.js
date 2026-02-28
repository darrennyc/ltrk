import { emit } from '../core/events.js';

export async function sendFbPixel(eventName, params = {}) {
    try {
        const urlParams = new URLSearchParams(window.location.search);
        const pixelId = urlParams.get('pixel')
            || urlParams.get('pid')
            || urlParams.get('pixel_id');

        if (!pixelId) {
            emit('pixel-error', { error: 'No pixel ID found in URL' });
            return;
        }

        if (!eventName) {
            emit('pixel-error', { error: 'Event name is required' });
            return;
        }

        // Load FB pixel script once
        if (!window.fbq) {
            (function (f, b, e, v, n, t, s) {
                if (f.fbq) return;
                n = f.fbq = function () {
                    n.callMethod
                        ? n.callMethod.apply(n, arguments)
                        : n.queue.push(arguments);
                };
                if (!f._fbq) f._fbq = n;
                n.push = n;
                n.loaded = true;
                n.version = '2.0';
                n.queue = [];
                t = b.createElement(e);
                t.async = true;
                t.src = v;
                s = b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t, s);
            })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

            window.__fbPixelInited = false;
        }

        // Init pixel once
        if (!window.__fbPixelInited) {
            window.fbq('init', pixelId);
            window.__fbPixelInited = true;
        }

        window.fbq('track', eventName, params);
        emit('pixel-success', { eventName, params });
    } catch (e) {
        emit('pixel-error', { error: e.message });
    }
}
